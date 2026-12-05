/* Reading · Step 10 · Author's Purpose, Fact & Opinion. */
(function () {
    'use strict';

    // ── Shared helpers (same shape in every reading lesson) ──
    function makeItem(rng, x) {
        let ans;
        if (x.open) ans = LA.open(x.open, x.check || [], { lines: x.lines || 3 });
        else if (x.text) ans = LA.text(x.text[0], x.text);
        else if (x.fixed) ans = LA.mc(null, x.a, x.fixed, { keepOrder: true, inline: true });
        else ans = LA.mc(rng, x.a, x.w);
        return { q: x.q, ans, hint: x.hint, sol: x.sol };
    }
    const passageGen = bank => rng => { const P = rng.pick(bank); return { title: P.title, passage: P.text, items: P.qs.map(x => makeItem(rng, x)) }; };
    /** Numbered paragraphs. */
    const paras = (list, start = 1) => list.map((t, i) => `<p><span class="pn">${i + start}</span> ${t}</p>`).join('');
    const np = t => `<p class="np">${t}</p>`;
    const q = s => `“${s}”`;

    const PIE = ['to persuade', 'to inform', 'to entertain'];
    const PIE_HINT = 'Ask: Is the author trying to get me to <b>do or believe</b> something? To <b>teach</b> me facts or how to do something? Or to tell a <b>story, poem or joke</b> for fun?';
    const PIE_WHY = {
        'to persuade': 'The author wants you to do or believe something',
        'to inform': 'The author is giving facts or teaching you something',
        'to entertain': 'The author is telling a made-up story, poem or joke for you to enjoy',
    };
    const FO = ['Fact', 'Opinion'];
    const FO_HINT = 'Ask: Could I <b>prove</b> this by checking, counting, measuring or looking it up? Or is it what someone <b>thinks or feels</b>?';
    const PURPOSE_OPEN_CHECK = ['Names the purpose (persuade, inform or entertain)', 'Quotes or points to a clue from the text', 'Explains how the clue shows the purpose'];

    // ════════════════════════════════════════════════════════════════════
    // Bank 1 — titles (Level 1).  [title, purpose, clue]
    // ════════════════════════════════════════════════════════════════════
    const TITLES = [
        ['How Volcanoes Form', 'to inform', 'It promises to explain how something in nature works.'],
        ['The Life Cycle of a Frog', 'to inform', 'It promises science facts about frogs.'],
        ['Facts About the Planet Mars', 'to inform', 'The word “Facts” tells you it will teach.'],
        ['How to Build a Birdhouse', 'to inform', '“How to” titles teach the steps for doing something.'],
        ['The History of the Bicycle', 'to inform', 'A history gives true information about the past.'],
        ['All About Sea Turtles', 'to inform', '“All About” promises information on a topic.'],
        ['Why Leaves Change Color', 'to inform', 'It promises to explain a real science question.'],
        ['The Water Cycle Explained', 'to inform', '“Explained” tells you it will teach.'],
        ['Harriet Tubman: A Biography', 'to inform', 'A biography gives true facts about a real person’s life.'],
        ['Insects of the Desert', 'to inform', 'It names a real topic to learn about.'],
        ['How Bridges Stay Up', 'to inform', 'It promises to explain how something works.'],
        ['A Timeline of Space Travel', 'to inform', 'A timeline lists real events in order.'],
        ['Weather Around the World', 'to inform', 'It names a real topic to learn about.'],
        ['A Beginner’s Guide to Knitting', 'to inform', 'A guide teaches you how to do something.'],
        ['What Do Whales Eat?', 'to inform', 'It asks a real question that the book will answer with facts.'],
        ['Why Our School Needs a Garden', 'to persuade', '“Needs” shows the author wants you to agree that something should happen.'],
        ['Ten Reasons to Adopt a Shelter Dog', 'to persuade', 'Giving “reasons to” do something is a way to convince you.'],
        ['Vote for Maya for Class President!', 'to persuade', 'It tells you what to do: vote for Maya.'],
        ['Turn Off the Screen and Go Outside!', 'to persuade', 'It is a command that tells you what to do.'],
        ['Please Save Our Town Library', 'to persuade', '“Please save” asks readers to take action.'],
        ['Why Every Kid Should Learn to Swim', 'to persuade', '“Should” is an opinion word that tries to convince.'],
        ['Buy Crunchy-O’s: The Breakfast Champions Eat!', 'to persuade', 'It tells you to buy something. That is an ad.'],
        ['Say No to Plastic Straws', 'to persuade', 'It tells readers what to do.'],
        ['Join the Spring Cleanup Crew!', 'to persuade', 'It asks readers to take action and join.'],
        ['Recess Should Be Longer', 'to persuade', '“Should” shows the author wants you to agree.'],
        ['Ride Your Bike to School: It’s Better for Everyone', 'to persuade', 'It tells you what to do and says it is “better.”'],
        ['Don’t Feed the Ducks Bread!', 'to persuade', 'It tells readers what not to do.'],
        ['Come See the Best Show in Town!', 'to persuade', 'It asks you to come and uses the opinion word “best.”'],
        ['Why You Should Read Every Day', 'to persuade', '“Should” shows the author wants to convince you.'],
        ['Kids Deserve a Skate Park', 'to persuade', '“Deserve” shows the author is arguing for something.'],
        ['The Dragon Who Was Afraid of the Dark', 'to entertain', 'A dragon with feelings is a made-up story.'],
        ['Grandma’s Runaway Pancake', 'to entertain', 'A pancake that runs away is a silly, made-up story.'],
        ['The Day My Dog Became Mayor', 'to entertain', 'A dog can’t be mayor, so this is a funny story.'],
        ['Silly Rhymes for Rainy Days', 'to entertain', 'Silly rhymes are poems written for fun.'],
        ['The Mystery of the Missing Cupcakes', 'to entertain', 'A mystery is a story meant to be enjoyed.'],
        ['Captain Comet and the Space Pickles', 'to entertain', 'Space pickles? A made-up adventure.'],
        ['The Giant Who Wanted a Friend', 'to entertain', 'Giants are make-believe, so this is a story.'],
        ['Knock-Knock! A Joke Book for Kids', 'to entertain', 'Jokes are written to make you laugh.'],
        ['The Princess and the Pet Robot', 'to entertain', 'It sounds like a made-up story with characters.'],
        ['Ollie the Octopus Learns to Juggle', 'to entertain', 'A juggling octopus is a funny, made-up story.'],
        ['Lost in the Land of Socks', 'to entertain', 'A land of socks is make-believe.'],
        ['Tales from the Tiny Toad Kingdom', 'to entertain', '“Tales” are stories told for fun.'],
        ['The Kitten Who Sailed to the Moon', 'to entertain', 'A kitten can’t sail to the moon, so this is a fantasy story.'],
        ['Poems About My Very Strange Family', 'to entertain', 'Funny poems are written for readers to enjoy.'],
        ['How Do Airplanes Fly?', 'to inform', 'It asks a real science question that the text will answer.'],
        ['Ten Amazing Facts About Octopuses', 'to inform', '“Facts” tells you it will teach. “Amazing” is only there to catch your interest.'],
        ['A Kid’s Guide to Growing Tomatoes', 'to inform', 'A guide teaches you how to do something.'],
        ['Inside the Human Brain', 'to inform', 'It promises to teach about a real part of the body.'],
        ['How Honey Gets from the Hive to Your Table', 'to inform', '“How” titles explain how something happens.'],
        ['Earthquakes: What Happens Underground', 'to inform', 'It promises to explain a real event in nature.'],
        ['The Inventions of Thomas Edison', 'to inform', 'It names a real person and real inventions to learn about.'],
        ['Why Our Town Should Plant More Trees', 'to persuade', '“Should” shows the author wants you to agree that something should happen.'],
        ['Five Reasons Cats Make the Best Pets', 'to persuade', '“Reasons” and the opinion word “best” show the author is trying to convince you.'],
        ['Stop Wasting Food at Lunch!', 'to persuade', 'It is a command that tells readers what to do.'],
        ['Choose Water Instead of Soda', 'to persuade', 'It tells readers what to choose.'],
        ['Every School Needs a Music Program', 'to persuade', '“Needs” shows the author is arguing for something.'],
        ['Sign Up for Summer Reading Today!', 'to persuade', 'It asks readers to take action and sign up.'],
        ['Keep Our Beaches Clean', 'to persuade', 'It tells readers what to do.'],
        ['The Pig Who Wanted to Fly', 'to entertain', 'A pig with wishes is a made-up story.'],
        ['Mr. Bumble’s Bouncing Bathtub', 'to entertain', 'A bouncing bathtub is silly and make-believe.'],
        ['Riddles to Tickle Your Brain', 'to entertain', 'Riddles are written for fun.'],
        ['The Secret of the Talking Treehouse', 'to entertain', 'A talking treehouse is make-believe, so this is a story.'],
        ['Penny and the Purple Pickle Parade', 'to entertain', 'A purple pickle parade sounds like a silly, made-up story.'],
        ['The Snowman Who Moved to Florida', 'to entertain', 'A snowman can’t move to Florida, so this is a funny story.'],
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 2 — fact or opinion (Level 1)
    // ════════════════════════════════════════════════════════════════════
    const FACTS = [
        ['Saturn has rings made of ice and rock.', 'You could check it in a science book about planets.'],
        ['Water freezes at 32 degrees Fahrenheit.', 'You could test it with a thermometer.'],
        ['A spider has eight legs.', 'You could count the legs in a photo.'],
        ['George Washington was the first president of the United States.', 'You could check it in a history book.'],
        ['The Pacific is the largest ocean on Earth.', 'You could check it in an atlas.'],
        ['Bats are mammals.', 'You could check it in a science book.'],
        ['There are seven days in a week.', 'You could count them on a calendar.'],
        ['Penguins cannot fly.', 'You could check it in an encyclopedia.'],
        ['People first walked on the moon in 1969.', 'You could check it in a history book.'],
        ['A soccer team has eleven players on the field at one time.', 'You could check the rule book or count the players.'],
        ['Honeybees make honey from the nectar of flowers.', 'You could check it in a science book.'],
        ['The Amazon rain forest is in South America.', 'You could check it on a map.'],
        ['Tadpoles grow into frogs.', 'You could watch tadpoles grow or check a science book.'],
        ['The human heart has four chambers.', 'You could check it in a book about the body.'],
        ['The Mississippi River flows into the Gulf of Mexico.', 'You could check it on a map.'],
        ['Abraham Lincoln was born in Kentucky.', 'You could check it in a biography.'],
        ['Earth travels once around the sun each year.', 'You could check it in a science book.'],
        ['Cheetahs can run faster than any other land animal.', 'Scientists have measured their speed; you could look it up.'],
        ['Basketball was invented by James Naismith in 1891.', 'You could check it in a history of sports.'],
        ['A caterpillar turns into a butterfly or a moth.', 'You could watch one change or check a science book.'],
        ['The Wright brothers flew the first successful airplane in 1903.', 'You could check it in a history book.'],
        ['An octopus has eight arms.', 'You could count them in a photo.'],
        ['Mercury is the planet closest to the sun.', 'You could check it in a book about space.'],
        ['Japan is made up of many islands.', 'You could check it on a map.'],
        ['A triangle has three sides.', 'You could count the sides.'],
        ['Our class has 24 students.', 'You could count the students.'],
        ['The library book is due back on Tuesday.', 'You could check the date stamped in the book.'],
        ['The bake sale raised $214 for the field trip.', 'You could count the money.'],
        ['Our town’s park has two playgrounds and a pond.', 'You could go to the park and look.'],
        ['The Statue of Liberty stands in New York Harbor.', 'You could check it on a map or in a book.'],
        ['Plants need light to make their own food.', 'You could test it with an experiment or check a science book.'],
        ['Ice melts when it gets warm.', 'You could watch an ice cube on a warm day.'],
        ['Sharks have lived in the oceans for millions of years.', 'Scientists have found shark fossils; you could look it up.'],
        ['The movie theater on Main Street opened in 2019.', 'You could check the town’s newspaper or records.'],
        ['Mount Everest is the tallest mountain above sea level.', 'You could check it in an atlas.'],
        ['Owls can turn their heads much farther than people can.', 'You could check it in a book about birds.'],
        ['Most of Earth’s surface is covered by water.', 'You could check it in a science book or on a globe.'],
        ['A dollar is worth one hundred cents.', 'You could count the coins.'],
        ['Kangaroos carry their babies in a pouch.', 'You could check it in a book about animals.'],
        ['Our school day starts at 8:15.', 'You could check the school schedule or a clock.'],
        ['Giraffes are the tallest animals on Earth.', 'Scientists have measured them; you could look it up.'],
        ['The first Ferris wheel was built for a fair in Chicago in 1893.', 'You could check it in a history book.'],
    ];
    const OPINIONS = [
        ['Saturn is the prettiest planet.', '“Prettiest” is a judgment. Someone else may think Earth or Jupiter is prettier.'],
        ['Summer is the best season of the year.', '“Best” tells a feeling. Others may love winter.'],
        ['Everyone should learn to play a musical instrument.', '“Should” tells what the writer believes people ought to do.'],
        ['Cats make better pets than dogs.', '“Better” is a judgment that people disagree about.'],
        ['Pizza is the most delicious food in the world.', '“Most delicious” is a matter of taste.'],
        ['Math is more fun than science.', '“More fun” tells a feeling.'],
        ['Our school should have a longer recess.', '“Should” tells what the writer wants.'],
        ['Soccer is the most exciting sport to watch.', '“Most exciting” is a feeling; others may prefer baseball.'],
        ['Spiders are creepy.', '“Creepy” is a feeling. Some people think spiders are cool.'],
        ['Rainy days are boring.', '“Boring” is a feeling. Some people love rainy days.'],
        ['The new playground looks wonderful.', '“Wonderful” is a judgment.'],
        ['Books are always better than the movies made from them.', '“Better” is a judgment people disagree about.'],
        ['Kids should not have homework on weekends.', '“Should not” tells what the writer believes.'],
        ['Penguins are the cutest birds.', '“Cutest” is a matter of taste.'],
        ['Learning to ride a bike is easy.', '“Easy” is a judgment; it is hard for some people.'],
        ['Mondays are the worst day of the week.', '“Worst” tells a feeling.'],
        ['Strawberry ice cream tastes better than chocolate.', '“Tastes better” is a matter of taste.'],
        ['That was the funniest movie ever made.', '“Funniest” is a judgment; others may disagree.'],
        ['Everyone ought to visit a national park at least once.', '“Ought to” tells what the writer believes.'],
        ['Hiking is a great way to spend a Saturday.', '“Great” is a judgment.'],
        ['Blue is the most beautiful color.', '“Most beautiful” is a matter of taste.'],
        ['Our town needs a skate park.', '“Needs” tells what the writer wants; others may disagree.'],
        ['Gardening is a relaxing hobby.', '“Relaxing” is a feeling; some people find gardening hard work.'],
        ['Snowy days are more fun than sunny days.', '“More fun” is a feeling.'],
        ['Chess is a boring game.', '“Boring” is a feeling; many people love chess.'],
        ['Every family should have a pet.', '“Should” tells what the writer believes.'],
        ['The mural on the school wall is beautiful.', '“Beautiful” is a judgment.'],
        ['Science fairs are a waste of time.', '“A waste of time” is a judgment people disagree about.'],
        ['Oatmeal is a terrible breakfast.', '“Terrible” is a matter of taste.'],
        ['Video games are better than board games.', '“Better” is a judgment.'],
        ['Lemons taste awful.', '“Awful” is a matter of taste.'],
        ['Kids should be allowed to choose their own bedtimes.', '“Should” tells what the writer believes.'],
        ['Thunderstorms are exciting to watch.', '“Exciting” is a feeling; some people find storms scary.'],
        ['Our bake sale had the best cookies in town.', '“Best” is a judgment.'],
        ['Wolves are the most interesting animals to study.', '“Most interesting” is a feeling.'],
        ['The library is the coziest place to read.', '“Coziest” is a feeling.'],
        ['Fall is the loveliest time of year.', '“Loveliest” is a judgment.'],
        ['Board games are more fun with a big family.', '“More fun” is a feeling.'],
        ['The ending of that book was silly.', '“Silly” is a judgment.'],
        ['Giraffes are the most graceful animals on Earth.', '“Most graceful” is a judgment; you cannot measure it.'],
        ['The first Ferris wheel was the greatest invention of the 1800s.', '“Greatest” is a judgment people would argue about.'],
        ['Owls are the most mysterious birds.', '“Most mysterious” is a feeling.'],
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 3 — the opinion word (Level 1).  [sentence, opinion word(s), three other words from the sentence]
    // ════════════════════════════════════════════════════════════════════
    const SIGNAL = [
        ['The museum has the most amazing dinosaur skeleton in the state.', 'amazing', ['museum', 'skeleton', 'state']],
        ['Our class planted a beautiful garden behind the gym.', 'beautiful', ['class', 'planted', 'gym']],
        ['Brussels sprouts are the worst vegetable on the planet.', 'worst', ['sprouts', 'vegetable', 'planet']],
        ['Grandma makes delicious soup every Sunday.', 'delicious', ['Grandma', 'soup', 'Sunday']],
        ['Families should visit the Grand Canyon in Arizona.', 'should', ['Families', 'visit', 'Arizona']],
        ['Our soccer team won six games and played wonderfully all season.', 'wonderfully', ['team', 'six', 'season']],
        ['The zoo’s new baby giraffe is adorable.', 'adorable', ['zoo’s', 'baby', 'giraffe']],
        ['Chess is a boring game that is played on 64 squares.', 'boring', ['Chess', 'played', 'squares']],
        ['The mural painted on Oak Street last May is gorgeous.', 'gorgeous', ['mural', 'painted', 'May']],
        ['Learning fractions is easy if you practice.', 'easy', ['fractions', 'practice', 'Learning']],
        ['My uncle tells the funniest jokes at dinner.', 'funniest', ['uncle', 'jokes', 'dinner']],
        ['Penguins are the cutest birds in Antarctica.', 'cutest', ['Penguins', 'birds', 'Antarctica']],
        ['Mrs. Lopez is a wonderful teacher who teaches third grade.', 'wonderful', ['teaches', 'third', 'grade']],
        ['Our town’s fireworks show is the greatest show of the summer.', 'greatest', ['town’s', 'fireworks', 'summer']],
        ['The yellow house on the corner is ugly.', 'ugly', ['yellow', 'house', 'corner']],
        ['Saturn is the prettiest planet in our solar system.', 'prettiest', ['Saturn', 'planet', 'solar system']],
        ['The 90-foot roller coaster at Fun Park is terrifying.', 'terrifying', ['90-foot', 'roller coaster', 'Fun Park']],
        ['Kids ought to read for twenty minutes every night.', 'ought to', ['read', 'twenty', 'night']],
        ['The gray kitten in the window is the sweetest pet in the shop.', 'sweetest', ['gray', 'kitten', 'window']],
        ['Hiking up Bear Mountain is a fantastic way to spend a day.', 'fantastic', ['Hiking', 'Bear Mountain', 'day']],
        ['I think the blue team will win the relay race.', 'I think', ['blue', 'team', 'relay race']],
        ['The bus ride to the aquarium was boring.', 'boring', ['bus', 'ride', 'aquarium']],
        ['Our principal gave a terrific speech at graduation.', 'terrific', ['principal', 'speech', 'graduation']],
        ['Strawberries picked in June are the most delicious fruit.', 'most delicious', ['Strawberries', 'picked', 'June']],
        ['The science fair was the most exciting night of the year.', 'most exciting', ['science fair', 'night', 'year']],
        ['Our school’s new lunch menu is awful.', 'awful', ['school’s', 'lunch', 'menu']],
        ['The tallest tree in the park is also the loveliest.', 'loveliest', ['tallest', 'tree', 'park']],
        ['The largest pumpkin at the fair weighed 900 pounds and was spectacular.', 'spectacular', ['largest', 'weighed', '900']],
        ['Swimming is the best exercise for your whole body.', 'best', ['Swimming', 'exercise', 'body']],
        ['The old stone bridge is the most charming spot in town.', 'most charming', ['old', 'stone', 'bridge']],
        ['My brother’s drawing of a horse is excellent.', 'excellent', ['brother’s', 'drawing', 'horse']],
        ['Fall is the nicest time of year to go camping.', 'nicest', ['Fall', 'camping', 'year']],
        ['The newest video game in the store is much too expensive.', 'too expensive', ['newest', 'video game', 'store']],
        ['Dad’s tomato soup is the yummiest lunch on a rainy day.', 'yummiest', ['tomato', 'soup', 'rainy']],
        ['The library’s book sale is a great way to find new books.', 'great', ['library’s', 'book sale', 'find']],
        ['Our state’s flag is the most beautiful flag in the country.', 'most beautiful', ['state’s', 'flag', 'country']],
        ['The longest river in Africa, the Nile, is also the most fascinating.', 'most fascinating', ['longest', 'river', 'Africa']],
        ['The fastest runner in our class has the coolest sneakers.', 'coolest', ['fastest', 'runner', 'sneakers']],
        ['Our neighbor’s rooster has the most annoying crow on the whole road.', 'most annoying', ['neighbor’s', 'rooster', 'road']],
        ['The heaviest backpack in our class belongs to Sam, and it is hideous.', 'hideous', ['heaviest', 'backpack', 'Sam']],
        ['The longest book on my shelf is also the dullest.', 'dullest', ['longest', 'book', 'shelf']],
        ['The blueberry muffins from the corner bakery are scrumptious.', 'scrumptious', ['blueberry', 'muffins', 'bakery']],
        ['Our team’s new orange uniforms look silly.', 'silly', ['team’s', 'orange', 'uniforms']],
        ['Swimming in a lake is more refreshing than swimming in a pool.', 'more refreshing', ['Swimming', 'lake', 'pool']],
        ['The oldest house on Elm Street is the creepiest house in town.', 'creepiest', ['oldest', 'Elm Street', 'town']],
        ['The fastest train in Japan gives the most relaxing ride.', 'most relaxing', ['fastest', 'train', 'Japan']],
        ['Our town’s winter parade is the most cheerful event of the year.', 'most cheerful', ['winter', 'parade', 'year']],
        ['The puppy sleeping by the fireplace is precious.', 'precious', ['puppy', 'sleeping', 'fireplace']],
        ['Jupiter, the biggest planet, has the most stunning storms.', 'most stunning', ['Jupiter', 'biggest', 'storms']],
        ['Our class should take a field trip to the planetarium in March.', 'should', ['class', 'planetarium', 'March']],
        ['The noisiest bird at the zoo is the parrot, and it is hilarious.', 'hilarious', ['noisiest', 'bird', 'parrot']],
        ['Grandpa’s homemade salsa is too spicy.', 'too spicy', ['Grandpa’s', 'homemade', 'salsa']],
        ['Mia’s science project about magnets was brilliant.', 'brilliant', ['Mia’s', 'project', 'magnets']],
        ['The new science teacher is very friendly.', 'friendly', ['new', 'science', 'teacher']],
        ['The tallest slide at Lakeside Park is the scariest one.', 'scariest', ['tallest', 'slide', 'Lakeside Park']],
        ['The red sweater that Aunt Rosa knitted is too itchy.', 'too itchy', ['red', 'sweater', 'knitted']],
        ['The class trip to the aquarium was a disaster.', 'disaster', ['class', 'trip', 'aquarium']],
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 4 — short paragraphs: what is the purpose? (Level 2)  [text, purpose, clue]
    // ════════════════════════════════════════════════════════════════════
    const PARAGRAPHS = [
        ['Crows are very smart birds. Scientists have watched some crows use sticks as tools to pull insects out of logs. Crows can also remember the faces of people who have treated them badly, sometimes for years.', 'to inform', 'It gives facts that scientists have observed.'],
        ['The Great Wall of China is not one single wall. It is many walls that were built over hundreds of years. Some parts are made of stone and brick, and others are made of packed earth.', 'to inform', 'It gives true information about a real place.'],
        ['To plant a bean seed, fill a cup with soil. Poke a hole about one inch deep with your finger. Drop in the seed, cover it, and water it. Put the cup in a sunny window. In about a week, a sprout should appear.', 'to inform', 'It teaches the steps for doing something (a how-to).'],
        ['Volcanoes form where melted rock, called magma, pushes up through cracks in Earth’s crust. When magma reaches the surface, it is called lava. As lava cools, it hardens into new rock.', 'to inform', 'It explains how something in nature works.'],
        ['Koalas live in eucalyptus forests in Australia. They eat eucalyptus leaves and sleep about 18 hours a day or more. Koalas are not bears. They are marsupials, which means mothers carry their babies in a pouch.', 'to inform', 'It gives facts about a real animal.'],
        ['The first Ferris wheel was built for a fair in Chicago in 1893. It was designed by an engineer named George Ferris. It was 264 feet tall, and each of its 36 cars could hold 60 people.', 'to inform', 'It gives facts, dates and numbers about a real invention.'],
        ['Your heart is a muscle about the size of your fist. It pumps blood through your body all day and all night. When you exercise, your heart beats faster to send more oxygen to your muscles.', 'to inform', 'It teaches facts about the body.'],
        ['Snowflakes form when water vapor freezes onto tiny bits of dust high in the clouds. Most snowflakes have six sides or six points. As they fall, they can stick together into big, fluffy clumps.', 'to inform', 'It explains how something in nature works.'],
        ['A leap year has 366 days instead of 365. The extra day, February 29, is added almost every four years. It keeps our calendar in step with Earth’s trip around the sun, which takes about 365 and one-quarter days.', 'to inform', 'It explains a real fact about the calendar.'],
        ['Honeybees do a “waggle dance” to tell other bees where to find flowers. The direction of the dance shows which way to fly. The length of the waggle shows how far away the flowers are.', 'to inform', 'It explains something real that bees do.'],
        ['Hurricanes are giant storms that form over warm ocean water. Their winds spin around a calm center called the eye. A storm’s winds must reach 74 miles per hour before it is called a hurricane.', 'to inform', 'It gives science facts about storms.'],
        ['Every student should bring a reusable water bottle to school. Plastic bottles pile up in landfills, and our school threw away more than 300 of them last month. A reusable bottle costs only a few dollars and lasts for years. Make the switch this week!', 'to persuade', '“Should” and “Make the switch this week!” tell readers what to do.'],
        ['Adopt a pet from the Hillside Animal Shelter! Our dogs and cats are friendly, healthy, and ready for a loving home. Every pet has had its shots. Visit us this Saturday—your new best friend is waiting.', 'to persuade', 'It asks readers to adopt and to visit on Saturday.'],
        ['Our town should build a bike path along the river. Right now, kids have to ride on busy roads to get to the park. A path would be safer, and it would get more people outside. Please tell the town council you support it.', 'to persuade', '“Should” and “Please tell the town council” show the author wants action.'],
        ['You should try learning a musical instrument. Playing music is fun, and it teaches you to practice and be patient. Our school band has room for twelve new players. Sign up before the deadline on Friday!', 'to persuade', 'It says “you should” and tells readers to sign up.'],
        ['Don’t miss the Fifth-Grade Science Fair! It’s the most exciting night of the year, with volcanoes, robots, and rockets. Bring your whole family to the gym on Thursday at 6:00.', 'to persuade', 'It tells readers to come and calls it “the most exciting night.”'],
        ['Kids need more time to play outside. Playing outdoors builds strong bodies and gives our brains a break from schoolwork. That’s why our school should add ten minutes to every recess.', 'to persuade', '“Should” shows the author wants the school to make a change.'],
        ['Vote for Leo Chang for student council! Leo has never missed a meeting of the Kindness Club, and he started the book swap in our library. He listens to everyone. A vote for Leo is a vote for a better school.', 'to persuade', 'It asks readers to vote for Leo.'],
        ['Please turn off the lights when you leave a room. It saves electricity, and it lowers your family’s energy bill. If everyone in our class did it, we could make a real difference. Start tonight!', 'to persuade', 'It asks readers to change what they do.'],
        ['Everyone should wear a helmet when they ride a bike. A helmet protects your head if you fall. It only takes a few seconds to buckle one on, so there’s no excuse. Be smart—helmet up!', 'to persuade', '“Should” and “Be smart—helmet up!” try to convince readers.'],
        ['Try Sunny Morning Oatmeal, the breakfast that keeps you going all day! It’s made with whole grains and tastes amazing with berries. Ask for it at your grocery store!', 'to persuade', 'It is an ad that wants you to buy something.'],
        ['Mr. Pickles was not an ordinary goldfish. Every night, after the family went to bed, he climbed out of his bowl, put on a tiny top hat, and played the piano. Nobody ever caught him—until the night he forgot to take off the hat.', 'to entertain', 'A goldfish playing piano is a funny, made-up story.'],
        ['Once upon a time, a cloud named Puff was afraid of heights. While the other clouds floated high in the sky, Puff stayed low, hiding behind hills. “What if I fall?” he worried. “Clouds don’t fall,” laughed the wind. “They rain!”', 'to entertain', '“Once upon a time” and a talking cloud show it is a story.'],
        ['My little brother tried to make breakfast for Mom’s birthday. He made toast—black toast. He made eggs—with shells. He made orange juice—with no oranges, just water and an orange slice floating on top. Mom said it was the best breakfast ever.', 'to entertain', 'It is a funny story meant to make readers smile.'],
        ['There once was a dog from Peru<br>who ate just one sock and one shoe.<br>When asked for the reason,<br>he said, “It’s the season—<br>and I’m saving the laces for stew!”', 'to entertain', 'It is a silly rhyming poem (a limerick).'],
        ['The dragon at the end of my street is very polite. He waves to the mail carrier, waters his flowers, and breathes fire only on Saturdays, when he roasts marshmallows for the whole neighborhood.', 'to entertain', 'A polite dragon is make-believe, told for fun.'],
        ['Tia’s pet snail, Zoom, entered the Great Garden Race. The other snails crawled toward the finish line. Zoom stopped to look at a flower. Then a leaf. Then a raindrop. He came in last place—but he was the only snail who saw the rainbow.', 'to entertain', 'It is a made-up story with a character and a funny twist.'],
        ['“Knock, knock.” “Who’s there?” “Lettuce.” “Lettuce who?” “Lettuce in, it’s cold out here!” Grandpa told that joke at every dinner for a year, and every time, Grandma laughed as if she had never heard it before.', 'to entertain', 'It tells a joke and a funny family story.'],
        ['The day the school’s copy machine came to life, it printed 600 pictures of cats, sang the alphabet backward, and refused to make worksheets. The students voted it Helper of the Month.', 'to entertain', 'A copy machine that sings is a silly, made-up story.'],
        ['Ten little penguins stood in a row,<br>slipping and sliding through the snow.<br>One fell down with a bump and a “Whee!”—<br>now there are nine, as happy as can be.', 'to entertain', 'It is a playful rhyming poem.'],
        ['Sir Reginald the knight was brave enough to face any dragon. But when a tiny mouse ran across the castle floor, he jumped on a chair and shrieked so loudly that the dragon next door came over to see if he was all right.', 'to entertain', 'A funny made-up story about a knight and a dragon.'],
        ['An octopus has three hearts and blue blood. Two of its hearts pump blood to the gills, and the third pumps blood to the rest of the body. The blood is blue because it uses copper, not iron, to carry oxygen.', 'to inform', 'It gives science facts about a real animal.'],
        ['To fold a paper airplane, fold a sheet of paper in half the long way and open it again. Fold the top two corners down to the center line. Fold the new slanted edges to the center once more. Then fold the plane in half and fold down each wing.', 'to inform', 'It teaches the steps for making something (a how-to).'],
        ['The Statue of Liberty was a gift from the people of France to the United States. It arrived in 1885 in 350 pieces, packed in more than 200 crates. Workers put it together on an island in New York Harbor, and it was opened to the public in 1886.', 'to inform', 'It gives dates, numbers and facts about a real place.'],
        ['A camel can go a week or more without drinking water. Its hump does not hold water, as many people think. The hump stores fat, which the camel’s body can use for energy when food is hard to find.', 'to inform', 'It explains facts about a real animal and corrects a mistaken idea.'],
        ['Thunder is the sound that lightning makes. A bolt of lightning heats the air around it so quickly that the air bursts outward with a boom. Light travels much faster than sound, so you see the flash before you hear the thunder.', 'to inform', 'It explains how something in nature works.'],
        ['Earthworms have no eyes, but they can sense light through their skin. As they tunnel, they loosen the soil so that air and water can reach plant roots. Their droppings, called castings, help make the soil rich.', 'to inform', 'It gives science facts about a real animal.'],
        ['A compass needle is a tiny magnet. Earth acts like a giant magnet too, so the needle swings until one end points north. Sailors and hikers have used compasses to find their way for hundreds of years.', 'to inform', 'It explains how a real tool works.'],
        ['Come to the Oakdale Library’s Summer Reading Kickoff! There will be free books, face painting, and a visit from a real author. Every kid who signs up gets a reading log and a coupon for free ice cream. Don’t miss the most fun day of June!', 'to persuade', 'It tells readers to come and calls it “the most fun day.”'],
        ['Our class should collect canned food for the food bank this month. Many families in our town need help buying groceries, and the food bank’s shelves are almost empty. If each of us brought just three cans, we would collect almost 80. Bring your cans on Monday!', 'to persuade', '“Should” and “Bring your cans on Monday!” ask readers to act.'],
        ['Please keep your dog on a leash at Riverside Park. Loose dogs can frighten small children and chase the ducks by the pond. The park already has a fenced dog run where dogs can play freely. Use it, and keep the rest of the park safe for everyone.', 'to persuade', '“Please” and “Use it” ask readers to change what they do.'],
        ['Get your tickets now for the Westfield School play, <i>The Wizard of Oz</i>! Our actors have rehearsed for two months, and the costumes are dazzling. Tickets are only $5, and the money goes to the art program. You won’t want to miss it!', 'to persuade', 'It tells readers to buy tickets and says they “won’t want to miss it.”'],
        ['Families should eat dinner together at least a few nights a week. Sharing a meal gives everyone a chance to talk about their day. It is also a great time to try new foods. Tonight, turn off the TV and pull up a chair!', 'to persuade', '“Should” and “Tonight, turn off the TV” tell readers what to do.'],
        ['Try FreshFizz, the sparkling water that tastes like real fruit! It has no added sugar and comes in six flavors. Thousands of families have already made the switch. Grab a pack at your store today!', 'to persuade', 'It is an ad that wants you to buy something.'],
        ['Our school should start a walking club before the morning bell. Walking is good exercise, and it wakes up your brain before class. The track behind the school sits empty every morning. Sign up at the front office by Friday!', 'to persuade', '“Should” and “Sign up” show the author wants readers to act.'],
        ['Gus the garden gnome was tired of standing still. One night he tiptoed to the pond, borrowed a lily pad, and paddled off to see the world. By morning he was back in his spot—sunburned, smiling, and holding a postcard from the duck pond across town.', 'to entertain', 'A garden gnome who goes on a trip is a made-up, funny story.'],
        ['I asked my cat to help with my homework. She sat on my math book, chewed my pencil, and batted my eraser under the couch. When my teacher asked why my work was so messy, I told the truth: “My cat helped.” Nobody believed me.', 'to entertain', 'It is a funny story meant to make readers laugh.'],
        ['A pickle sat in a jar on a shelf,<br>talking all day to his bumpy green self.<br>“I’m salty, I’m sour, I crunch when you bite—<br>I’m the fanciest pickle in town, and I’m right!”', 'to entertain', 'It is a silly rhyming poem about a talking pickle.'],
        ['When the town’s biggest snowman woke up, he asked for a scarf, a hat, and a cup of hot cocoa. Everyone gasped. “Not HOT cocoa!” they cried. The snowman shrugged. “Fine,” he said. “Make it cold cocoa—with extra ice.”', 'to entertain', 'A talking snowman is make-believe, and the ending is a joke.'],
        ['Princess Mara could slay dragons, climb castle walls, and win any sword fight. But she could not, no matter how hard she tried, make her bed. Every morning her blankets ended up in a lump the size of a sleeping bear.', 'to entertain', 'It is a funny made-up story about a princess.'],
        ['The day it rained spaghetti, nobody in Noodleton needed an umbrella. They just needed a fork. Kids slurped noodles off the slide, dogs chased meatballs down the sidewalk, and the mayor called it the most delicious storm in history.', 'to entertain', 'Raining spaghetti is a silly, made-up event.'],
        ['Grandma’s parrot, Pepper, learned to copy the sound of the doorbell. Now, every afternoon, Grandma hurries to the door, finds no one there, and hears a small voice behind her: “Gotcha!”', 'to entertain', 'It is a short, funny story with a joke at the end.'],
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 5 — find the opinion / the fact among four (Level 2)
    // ════════════════════════════════════════════════════════════════════
    const TOPICS = [
        { t: 'dogs', f: ['Dogs can hear sounds that people cannot hear.', 'A dog has a much stronger sense of smell than a person.', 'Puppies are born with their eyes closed.'], o: ['Dogs are the best pets in the world.', 'Small dogs are cuter than big dogs.', 'Everyone should own a dog.'] },
        { t: 'the moon', f: ['The moon travels around Earth.', 'Astronauts first walked on the moon in 1969.', 'The moon has no air to breathe.'], o: ['The full moon is the most beautiful sight in the night sky.', 'Going to the moon would be the greatest adventure ever.', 'The moon looks spooky on foggy nights.'] },
        { t: 'pizza', f: ['Pizza often has tomato sauce and cheese.', 'The word pizza comes from Italian.', 'Pizza is usually baked in an oven.'], o: ['Pizza is the tastiest food ever invented.', 'Pineapple does not belong on pizza.', 'Pizza should be served for school lunch every day.'] },
        { t: 'soccer', f: ['A soccer game starts with a kickoff.', 'Each soccer team has eleven players on the field at a time.', 'The men’s World Cup is held every four years.'], o: ['Soccer is the most exciting sport to watch.', 'Goalkeeper is the hardest position to play.', 'Every kid should join a soccer team.'] },
        { t: 'rain forests', f: ['Rain forests get a lot of rain each year.', 'Many kinds of plants and animals live in rain forests.', 'Some medicines come from rain forest plants.'], o: ['Rain forests are the most beautiful places on Earth.', 'A rain forest would be more fun to visit than a desert.', 'Every kid should learn about rain forests.'] },
        { t: 'winter', f: ['Water freezes at 32 degrees Fahrenheit.', 'Some animals hibernate during the winter.', 'In the United States, winter days are shorter than summer days.'], o: ['Winter is the best season of the year.', 'Shoveling snow is no fun.', 'Snow days are better than summer days.'] },
        { t: 'libraries', f: ['Public libraries lend books for free.', 'Many libraries have computers that people can use.', 'Many libraries sort nonfiction books by number.'], o: ['The library is the most peaceful place in town.', 'Reading on a rainy day is the coziest feeling.', 'Libraries should stay open until midnight.'] },
        { t: 'bicycles', f: ['A bicycle has two wheels.', 'Pedaling turns the chain, which turns the back wheel.', 'Many cities have bike lanes on their streets.'], o: ['Riding a bike is more fun than riding in a car.', 'Red bikes look the coolest.', 'Kids should ride their bikes to school every day.'] },
        { t: 'the ocean', f: ['Ocean water is salty.', 'Whales breathe air through blowholes.', 'The ocean covers most of Earth’s surface.'], o: ['The beach is the best place for a vacation.', 'Jellyfish are the strangest sea animals.', 'Swimming in the ocean is more fun than swimming in a pool.'] },
        { t: 'music', f: ['A standard piano has 88 keys.', 'Most guitars have six strings.', 'A drum makes sound when it is hit.'], o: ['The piano is the most beautiful instrument.', 'Rock music is better than country music.', 'Every school should have a band.'] },
        { t: 'apples', f: ['Apples grow on trees.', 'Apples can be red, green, or yellow.', 'An apple’s seeds are in its core.'], o: ['Green apples taste better than red apples.', 'Apple pie is the best dessert.', 'An apple is the perfect snack.'] },
        { t: 'planets', f: ['Jupiter is the largest planet in our solar system.', 'Mars is often called the Red Planet.', 'Earth is the third planet from the sun.'], o: ['Jupiter is the most interesting planet.', 'Studying the stars is the coolest hobby.', 'People should build a city on Mars.'] },
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 6 — how could you check this fact? (Level 2)
    // ════════════════════════════════════════════════════════════════════
    const METHOD = {
        measure: 'Measure it with a ruler.', count: 'Count them.', calendar: 'Look at a calendar.', thermo: 'Read a thermometer.',
        scale: 'Weigh it on a scale.', map: 'Look at a map.', dictionary: 'Look it up in a dictionary.', clock: 'Time it with a stopwatch.',
        ref: 'Look it up in an encyclopedia.', watch: 'Watch it for a week.',
    };
    const NOPROOF = ['Take a vote of your class.', 'Ask your friends how they feel about it.', 'Decide whether you like it.', 'Guess.', 'Ask someone who disagrees.'];
    // [fact, best way to check, methods that would ALSO work (never offered as wrong choices), why]
    const CHECKS = [
        ['The classroom door is 7 feet tall.', 'Measure it with a tape measure.', ['measure'], 'Height is a size, and a tape measure shows sizes.'],
        ['There are 26 letters in the English alphabet.', 'Count the letters.', ['count', 'dictionary', 'ref'], 'It is a number of things, so counting proves it.'],
        ['Thanksgiving in the United States is always on a Thursday.', 'Look at a calendar.', ['calendar', 'ref', 'dictionary'], 'It is about days and dates, and a calendar shows them.'],
        ['At sea level, water boils at 212 degrees Fahrenheit.', 'Heat water and check it with a thermometer.', ['thermo', 'ref', 'watch'], 'It is a temperature, and a thermometer measures temperature.'],
        ['The new puppy weighs 12 pounds.', 'Weigh it on a scale.', ['scale'], 'It is a weight, and a scale measures weight.'],
        ['Ohio is north of Kentucky.', 'Look at a map.', ['map', 'ref'], 'It is about where places are, and a map shows that.'],
        ['The word <i>enormous</i> means “very large.”', 'Look it up in a dictionary.', ['dictionary', 'ref'], 'It is the meaning of a word, and a dictionary gives meanings.'],
        ['It takes 3 minutes to walk from our classroom to the gym.', 'Time the walk with a stopwatch.', ['clock'], 'It is an amount of time, and a stopwatch measures time.'],
        ['It is 85 degrees outside right now.', 'Read a thermometer.', ['thermo'], 'It is a temperature, and a thermometer measures temperature.'],
        ['Our class has 14 girls and 12 boys.', 'Count the students.', ['count'], 'It is a number of people, so counting proves it.'],
        ['The Tigers won last night’s game 4 to 2.', 'Check the sports page of the newspaper.', ['ref'], 'A past game’s score is written down in newspaper records.'],
        ['Blue whales are the largest animals that have ever lived.', 'Look it up in an encyclopedia or science book.', ['ref'], 'You can’t measure a whale yourself, but scientists have, and their findings are in reference books.'],
        ['A spider has eight legs.', 'Count the legs in a close-up photo of a spider.', ['count', 'ref', 'watch'], 'It is a number of legs, so counting proves it.'],
        ['Ice melts faster in the sun than in the shade.', 'Put one ice cube in the sun and one in the shade, and watch.', ['watch', 'clock', 'ref', 'thermo'], 'It is something that happens, so a fair test you can watch proves it.'],
        ['The Pacific Ocean is the largest ocean on Earth.', 'Look it up in an atlas or encyclopedia.', ['map', 'ref'], 'Oceans are too big to measure yourself, but an atlas gives their sizes.'],
        ['My backpack weighs more than my lunch box.', 'Weigh both on a scale.', ['scale'], 'It compares weights, and a scale measures weight.'],
        ['The school’s spring concert is on May 14.', 'Check the school calendar or newsletter.', ['calendar'], 'It is a date for a school event, and the school calendar lists it.'],
        ['Abraham Lincoln was the 16th president of the United States.', 'Look it up in a history book or encyclopedia.', ['ref'], 'It is a fact about history, and history books record it.'],
        ['The sunflower in our garden is 6 feet tall.', 'Measure it with a tape measure.', ['measure'], 'Height is a size, and a tape measure shows sizes.'],
        ['Chicago is a city in Illinois.', 'Look at a map.', ['map', 'ref'], 'It is about where a place is, and a map shows that.'],
        ['Our town library has three floors.', 'Visit the library and count the floors.', ['count', 'watch'], 'It is a number of things you can see, so counting proves it.'],
        ['Plants grow toward light.', 'Put a plant near a window and watch it for a week.', ['watch', 'ref'], 'It is something that happens slowly, so watching over time proves it.'],
        ['The word <i>giraffe</i> is spelled with two f’s.', 'Look it up in a dictionary.', ['dictionary', 'ref', 'count'], 'It is about how a word is spelled, and a dictionary shows spellings.'],
        ['Our lunch period is 30 minutes long.', 'Time it with a clock.', ['clock', 'calendar'], 'It is an amount of time, and a clock measures time.'],
        ['There are more red cars than blue cars in the school parking lot.', 'Count the red cars and the blue cars.', ['count', 'watch'], 'It compares numbers of things, so counting proves it.'],
        ['Snow fell on 12 days last January.', 'Check the weather records for last January.', ['ref', 'calendar', 'watch'], 'It already happened, so you need records that were written down at the time.'],
        ['Mount Everest is the tallest mountain above sea level.', 'Look it up in an atlas or encyclopedia.', ['map', 'ref', 'measure'], 'You can’t measure a mountain yourself, but scientists have, and an atlas records it.'],
        ['The bridge over Mill Creek was built in 1932.', 'Check the town’s records or the sign on the bridge.', ['ref', 'calendar'], 'It is a date in the past, and town records show it.'],
        ['A cup of water weighs about half a pound.', 'Weigh a cup of water on a kitchen scale.', ['scale', 'ref'], 'It is a weight, and a scale measures weight.'],
        ['Our school has 32 windows on the front side.', 'Count the windows.', ['count', 'watch'], 'It is a number of things you can see, so counting proves it.'],
        ['Our classroom is 30 feet long.', 'Measure it with a tape measure.', ['measure'], 'Length is a size, and a tape measure shows sizes.'],
        ['The watermelon from our garden weighs 15 pounds.', 'Weigh it on a scale.', ['scale'], 'It is a weight, and a scale measures weight.'],
        ['This carton has 12 eggs in it.', 'Open the carton and count the eggs.', ['count', 'watch'], 'It is a number of things, so counting proves it.'],
        ['Halloween is on October 31 every year.', 'Look at a calendar.', ['calendar', 'ref', 'dictionary'], 'It is a date, and a calendar shows dates.'],
        ['The word <i>timid</i> means “shy.”', 'Look it up in a dictionary.', ['dictionary', 'ref'], 'It is the meaning of a word, and a dictionary gives meanings.'],
        ['Denver is west of Kansas City.', 'Look at a map.', ['map', 'ref'], 'It is about where places are, and a map shows that.'],
        ['The water in our fish tank is 76 degrees.', 'Put a thermometer in the tank and read it.', ['thermo'], 'It is a temperature, and a thermometer measures temperature.'],
        ['It takes Mia 45 seconds to run once around the track.', 'Time her with a stopwatch.', ['clock'], 'It is an amount of time, and a stopwatch measures time.'],
        ['Jupiter has dozens of moons.', 'Look it up in a science book about planets.', ['ref', 'count', 'watch'], 'You can’t see most of Jupiter’s moons yourself, but scientists have found them, and science books record it.'],
        ['Amelia Earhart flew alone across the Atlantic Ocean in 1932.', 'Look it up in a biography or encyclopedia.', ['ref', 'calendar'], 'It is a fact about history, and a biography records it.'],
        ['There are 24 seats on our school bus.', 'Count the seats.', ['count', 'watch'], 'It is a number of things you can see, so counting proves it.'],
        ['Our dog sleeps more than 12 hours a day.', 'Watch the dog for a whole day and time its naps.', ['watch', 'clock'], 'It is an amount of time something happens, so watching and timing proves it.'],
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 7 — true fact, false fact, or opinion (Level 3)
    // ════════════════════════════════════════════════════════════════════
    const TFO = ['True fact', 'False fact', 'Opinion'];
    const TRUE_F = [
        ['The sun is a star.', 'The sun is a medium-sized star; any science book can confirm it.'],
        ['Spiders are not insects.', 'Spiders are arachnids: they have eight legs, and insects have six.'],
        ['A year has twelve months.', 'You can count them on a calendar.'],
        ['Frogs are amphibians.', 'Frogs begin life in water and later live on land, like other amphibians.'],
        ['Whales breathe air.', 'Whales are mammals and come up to breathe through blowholes.'],
        ['The Nile is a river in Africa.', 'A map shows the Nile in northeastern Africa.'],
        ['Ice is frozen water.', 'You can watch ice melt back into water.'],
        ['The moon reflects light from the sun.', 'The moon makes no light of its own; it shines with reflected sunlight.'],
        ['Bamboo is a kind of grass.', 'Science books classify bamboo as a giant grass.'],
        ['Sound cannot travel through outer space.', 'Sound needs air or another material to travel through, and space is nearly empty.'],
        ['Dolphins are mammals.', 'Dolphins breathe air and feed their babies milk.'],
        ['Hawaii is made up of islands.', 'A map shows Hawaii as a chain of islands.'],
        ['Penguins live mostly in the Southern Hemisphere.', 'Almost all wild penguins live south of the equator; a map of where they live shows it.'],
        ['A spider spins silk to make its web.', 'Science books and close-up photos show it.'],
        ['Lightning is a giant spark of electricity.', 'Scientists have measured it; you can look it up.'],
        ['Seeds need water to sprout.', 'You can test it: seeds kept dry do not sprout.'],
    ];
    const FALSE_F = [
        ['The sun moves around Earth.', 'It can be checked—and it is wrong: Earth moves around the sun.'],
        ['Spiders are insects.', 'It can be checked—and it is wrong: spiders have eight legs and are arachnids.'],
        ['A year has ten months.', 'It can be checked on a calendar—and it is wrong: there are twelve.'],
        ['Whales are fish.', 'It can be checked—and it is wrong: whales are mammals that breathe air.'],
        ['Wild penguins live at the North Pole.', 'It can be checked—and it is wrong: wild penguins live in the Southern Hemisphere.'],
        ['Chicago is the capital of the United States.', 'It can be checked—and it is wrong: the capital is Washington, D.C.'],
        ['The moon makes its own light.', 'It can be checked—and it is wrong: the moon reflects sunlight.'],
        ['Bats are birds.', 'It can be checked—and it is wrong: bats are mammals with fur.'],
        ['A triangle has four sides.', 'It can be checked by counting—and it is wrong: a triangle has three.'],
        ['Frogs are mammals.', 'It can be checked—and it is wrong: frogs are amphibians.'],
        ['Mars is the planet closest to the sun.', 'It can be checked—and it is wrong: Mercury is closest.'],
        ['Water freezes at 100 degrees Fahrenheit.', 'It can be checked with a thermometer—and it is wrong: water freezes at 32°F.'],
        ['George Washington was the third president of the United States.', 'It can be checked—and it is wrong: he was the first.'],
        ['Sharks are mammals.', 'It can be checked—and it is wrong: sharks are fish.'],
        ['Most of Earth’s surface is covered by land.', 'It can be checked—and it is wrong: most of it is water.'],
        ['Seeds sprout best when they are kept completely dry.', 'It can be tested—and it is wrong: seeds need water to sprout.'],
    ];
    const OPIN_F = [
        ['Bats are creepy.', '“Creepy” is a feeling; some people think bats are cute.'],
        ['Spiders are the most interesting animals.', '“Most interesting” is a judgment.'],
        ['Math is the best subject.', '“Best” is a judgment.'],
        ['Thunderstorms are exciting.', '“Exciting” is a feeling.'],
        ['Hawaii is the best place for a vacation.', '“Best” is a judgment.'],
        ['Frogs are cute.', '“Cute” is a matter of taste.'],
        ['Abraham Lincoln was the greatest president.', '“Greatest” is a judgment people argue about.'],
        ['Penguins are funnier than seals.', '“Funnier” is a feeling.'],
        ['Whales are more amazing than sharks.', '“More amazing” is a judgment.'],
        ['Winter is the coziest season.', '“Coziest” is a feeling.'],
        ['Chicago is the most fun city to visit.', '“Most fun” is a judgment.'],
        ['Summer vacation is too short.', '“Too short” is a judgment; you can measure its length, but not whether it is “too” short.'],
        ['The moon is prettier than the stars.', '“Prettier” is a matter of taste.'],
        ['Frogs make the best pets.', '“Best” is a judgment.'],
        ['Dolphins are the smartest and nicest sea animals.', '“Nicest” is a judgment no one can prove.'],
        ['Science class should last all afternoon.', '“Should” tells what the writer wants.'],
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 8 — sentences with a fact part and an opinion part (Level 3)
    // [part 1, part 2, index of the opinion part]
    // ════════════════════════════════════════════════════════════════════
    const MIXED = [
        ['The Grand Canyon is in Arizona,', 'and it is the most breathtaking place on Earth.', 1],
        ['Our class read 140 books this month,', 'which is the most impressive thing we have done all year.', 1],
        ['The movie is two hours long,', 'and it is the most exciting two hours you will ever spend.', 1],
        ['Penguins cannot fly,', 'but they are the most graceful swimmers in the sea.', 1],
        ['The bake sale raised $214,', 'and our lemon bars were the tastiest treats there.', 1],
        ['Jupiter is the largest planet,', 'and it is also the most fascinating one.', 1],
        ['Ms. Park has taught at our school for ten years,', 'and she is the kindest teacher in the building.', 1],
        ['The new playground opened on Saturday,', 'and it is way more fun than the old one.', 1],
        ['Our town’s river is 40 miles long,', 'and it is the prettiest river in the state.', 1],
        ['Honey is made by bees,', 'and it is the most delicious topping for toast.', 1],
        ['The museum is open until 5:00,', 'but that is not nearly enough time to enjoy it.', 1],
        ['Cheetahs can run faster than 60 miles per hour,', 'which makes them the coolest animals in Africa.', 1],
        ['The library book sale starts on Friday,', 'and it is the best chance all year to find great books.', 1],
        ['Tomatoes are a fruit,', 'but they taste terrible in a fruit salad.', 1],
        ['My dog, Max, is five years old,', 'and he is the smartest dog on our street.', 1],
        ['The concert starts at 7:00,', 'and it will be the most amazing show of the year.', 1],
        ['Our garden grew 30 pumpkins this year,', 'and they were the best-looking pumpkins in town.', 1],
        ['The trail to the waterfall is three miles long,', 'and it is the most beautiful hike in the park.', 1],
        ['The Wright brothers first flew their airplane in 1903,', 'which was the most important day in history.', 1],
        ['Rosa scored two goals in the game,', 'so she is clearly the best player on the team.', 1],
        ['Our class pet is a bearded dragon named Spike,', 'and he is the most charming lizard you will ever meet.', 1],
        ['The art show is in the gym this Thursday,', 'and everyone should go.', 1],
        ['A standard piano has 88 keys,', 'and it is the most beautiful instrument ever made.', 1],
        ['I think the best part of the zoo is the penguin house,', 'which opened in 2015.', 0],
        ['Fall is the most colorful season,', 'and the leaves of many maple trees turn red or orange.', 0],
        ['The nicest spot in our town is Pine Park,', 'which has two ponds and a playground.', 0],
        ['Everyone should try the pancakes at Rosie’s Diner,', 'which opened in 1985.', 0],
        ['Science is the most interesting subject,', 'and our class has science on Tuesdays and Thursdays.', 0],
        ['Mount Rushmore is the most impressive monument in America,', 'and it shows the faces of four presidents.', 0],
        ['Recess is the best part of the day,', 'and ours lasts 25 minutes.', 0],
        ['Chess is the greatest game ever invented,', 'and each player starts with sixteen pieces.', 0],
        ['Owls are the most mysterious birds,', 'and most of them hunt at night.', 0],
        ['Kids should eat more vegetables,', 'which contain vitamins the body needs.', 0],
        ['Dad’s chili is the best in the world,', 'and it has three kinds of beans in it.', 0],
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 9 — why did the author include this sentence? (Level 3)
    // ════════════════════════════════════════════════════════════════════
    const PARTS = [
        { p: 'A blue whale is the largest animal on Earth. <u>Its heart alone is about as big as a bumper car.</u> A blue whale can be longer than two school buses parked end to end.', a: 'to help readers picture how huge a blue whale is', w: ['to persuade readers to protect whales', 'to explain how bumper cars work', 'to tell a funny story about a whale'], sol: 'Comparing the heart to something readers know helps them imagine the size. The whole paragraph is about how big the whale is.' },
        { p: 'Our school should start a recycling club. <u>Last year our cafeteria threw away more than 5,000 plastic bottles.</u> A club could collect them and help our planet.', a: 'to give a fact that supports the writer’s opinion', w: ['to entertain readers with a surprising story', 'to show that the writer is against recycling', 'to explain how plastic bottles are made'], sol: 'The writer’s opinion is that the school should start a club. The number of bottles is a fact that backs it up.' },
        { p: 'Animals at the Pine Hill Shelter need homes. Many of them have waited months for a family. <u>Visit the shelter this Saturday and meet your new best friend!</u>', a: 'to tell readers what action to take', w: ['to give a fact about how long animals wait', 'to describe what the animals look like', 'to explain how the shelter cares for animals'], sol: 'The last sentence is a call to action: it tells readers exactly what to do (visit on Saturday).' },
        { p: 'Max searched everywhere for his homework. He checked under the bed, in his backpack, and behind the couch. <u>Then he saw his dog, Biscuit, wagging her tail with paper crumbs on her nose.</u>', a: 'to surprise readers with a funny answer to the mystery', w: ['to inform readers about what dogs eat', 'to persuade readers to keep their homework safe', 'to give an opinion about dogs'], sol: 'The sentence solves the mystery with a funny twist. That entertains readers.' },
        { p: 'Many animals hibernate in winter. <u>To hibernate means to go into a long, deep sleep that saves energy.</u> Bats, ground squirrels, and some frogs hibernate when food is hard to find.', a: 'to explain the meaning of an important word', w: ['to persuade readers that animals are lazy', 'to tell a story about a sleepy bat', 'to give the writer’s opinion of winter'], sol: 'The sentence defines “hibernate” so readers understand the rest of the paragraph.' },
        { p: 'Students should be allowed to bring water bottles to class. <u>Some teachers worry that bottles will spill on desks and books.</u> But bottles with screw-on lids rarely leak, and they could stay on the floor.', a: 'to show the other side’s worry before answering it', w: ['to prove that water bottles are a bad idea', 'to give a fact about desks', 'to entertain readers with a joke about spills'], sol: 'Good persuasive writers admit what the other side thinks, then answer it. The next sentence (“But…”) gives the answer.' },
        { p: 'Lightning is extremely hot. <u>“A bolt of lightning is about five times hotter than the surface of the sun,” says weather scientist Dr. Amy Lin.</u> That heat makes the air around it expand with a boom—thunder.', a: 'to share a fact from an expert so readers will trust it', w: ['to give the writer’s opinion about the sun', 'to tell the story of a scientist’s life', 'to persuade readers to become scientists'], sol: 'Quoting an expert gives readers a reason to believe the fact.' },
        { p: 'The old house at the end of the lane was silent. <u>Dust covered every chair, and cobwebs hung from the ceiling like gray curtains.</u> Nina took a deep breath and stepped inside.', a: 'to help readers picture the setting and feel that no one has lived there for a long time', w: ['to teach readers how to clean a house', 'to persuade readers never to enter old houses', 'to give facts about how spiders spin webs'], sol: 'The details paint a picture of the setting and build a mood. This is part of telling a story.' },
        { p: 'To make a paper boat, start with a rectangle of paper. Fold it in half from top to bottom. <u>Be careful to press each fold flat, or the boat will not float well.</u> Next, fold the top corners down to the middle.', a: 'to warn readers about a mistake that could ruin the project', w: ['to explain why paper is made from trees', 'to tell a funny story about a sinking boat', 'to persuade readers to buy colored paper'], sol: 'In how-to writing, a warning helps readers avoid a common mistake.' },
        { p: 'SnackRight Fruit Bars are made with real strawberries. <u>“My kids ask for them every single day!” says Ms. Rivera, a mom from Tulsa.</u> Pick up a box today!', a: 'to make readers think other families love the product so they will buy it', w: ['to give a scientific fact about strawberries', 'to tell readers where Tulsa is', 'to explain how fruit bars are made'], sol: 'Ads use happy customers’ words to persuade. Ms. Rivera’s words prove nothing about the bars.' },
        { p: 'Hummingbirds are tiny birds. <u>Some kinds weigh less than a penny.</u> Their wings beat so fast that they make a humming sound.', a: 'to help readers understand just how small hummingbirds are', w: ['to persuade readers to collect pennies', 'to explain how hummingbirds got their name', 'to give the writer’s opinion of hummingbirds'], sol: 'Comparing the bird to a penny helps readers imagine its size. (The NEXT sentence explains the name, not this one.)' },
        { p: 'Grandpa held up the giant zucchini from his garden. <u>“I grew a zucchini so big we’ll need a truck to carry it home!” he joked.</u> Everyone at the picnic laughed.', a: 'to show Grandpa’s sense of humor and entertain readers', w: ['to give a fact about how big zucchini can grow', 'to persuade readers to buy a truck', 'to explain how to plant zucchini'], sol: 'Grandpa is exaggerating to be funny (“he joked”). It entertains.' },
        { p: 'Please don’t leave trash at Lake Morris. <u>Last summer, a young duck got tangled in a plastic six-pack ring and could not swim.</u> One piece of trash can hurt an animal.', a: 'to make readers care about the problem by sharing a real example', w: ['to entertain readers with a happy story about a duck', 'to explain how six-pack rings are made', 'to give the writer’s opinion about ducks'], sol: 'A true example that makes readers feel sorry for the duck helps persuade them not to litter.' },
        { p: '<u>Have you ever wondered why the sky is blue?</u> Sunlight is made of many colors. The air scatters blue light more than the other colors, so we see blue all around us.', a: 'to hook readers with a question that the paragraph will answer', w: ['to give the writer’s opinion about the sky', 'to persuade readers to look up more often', 'to tell a story about a sunny day'], sol: 'Opening with a question is a hook: it makes readers want to read on to find the answer.' },
        { p: 'Every kid should learn to swim. <u>Safety experts say swimming lessons help keep young children safer in the water.</u> Lessons at the town pool are free in June.', a: 'to support the opinion with information from experts', w: ['to entertain readers with a story about a pool', 'to describe what the town pool looks like', 'to argue that swimming is too dangerous'], sol: 'The writer’s opinion is that every kid should learn to swim. Experts’ advice is evidence for it.' },
        { p: 'No flight school in the United States would teach Bessie Coleman to fly. <u>So she learned French and moved to France to take flying lessons.</u> In 1921, she became the first African American woman to earn a pilot’s license.', a: 'to show how determined she was to reach her goal', w: ['to teach readers how to speak French', 'to persuade readers to move to France', 'to give an opinion about airplanes'], sol: 'Learning a new language and moving to another country shows how hard she worked to reach her dream.' },
        { p: 'Lena packed sandwiches, sunscreen, and a beach ball. <u>She did not notice the dark clouds piling up over the hills.</u> “Perfect beach day!” she sang.', a: 'to hint that the beach day may not go as planned', w: ['to explain how clouds form', 'to show that Lena is very careful', 'to give a fact about hills'], sol: 'Readers notice the clouds even though Lena doesn’t. The author is hinting at trouble ahead.' },
        { p: 'Some animals use camouflage to hide. <u>For example, an arctic fox’s white winter fur blends in with the snow.</u> This makes it hard for other animals to spot it.', a: 'to give an example that makes the main idea clearer', w: ['to persuade readers to visit the Arctic', 'to tell a story about a fox family', 'to give the writer’s opinion of foxes'], sol: '“For example” signals an example of the main idea (camouflage).' },
        { p: 'The Maple Street crosswalk needs a crossing guard. Cars speed past every morning. <u>Last week, two students were almost hit by a car.</u> Please, City Council, hire a guard before someone gets hurt.', a: 'to show readers that the problem is real and serious', w: ['to entertain readers with an exciting story', 'to explain how crosswalks are painted', 'to show that the writer is not worried'], sol: 'A real close call is evidence that supports the writer’s request.' },
        { p: 'Bees carry pollen from flower to flower. This helps plants make fruits and seeds. <u>Without bees, many of the foods we eat would be much harder to grow.</u>', a: 'to show readers why bees matter', w: ['to tell a funny story about bees', 'to give directions for keeping bees', 'to show that bees are dangerous'], sol: 'The closing sentence explains why the facts are important to readers.' },
        { p: 'The new movie <i>Space Pups</i> has catchy songs and silly jokes. <u>It is rated G and is 88 minutes long.</u> I think every family should see it this weekend.', a: 'to give readers useful facts about the movie', w: ['to share the writer’s opinion of the songs', 'to tell readers what happens at the end', 'to argue that the movie is too long'], sol: 'The rating and length are facts readers can check. They help families decide.' },
        { p: 'Sea otters often hold paws while they sleep. <u>This keeps them from drifting apart in the water.</u> A group of resting otters is called a raft.', a: 'to explain the reason for the behavior', w: ['to give the writer’s opinion that otters are cute', 'to persuade readers to visit the sea', 'to tell what a group of otters is called'], sol: 'The sentence answers “why do they hold paws?” (The NEXT sentence names the group.)' },
        { p: 'Some people believe goldfish can remember things for only a few seconds. <u>But scientists have trained goldfish to push a lever for food, and the fish remembered the trick for months.</u>', a: 'to correct a mistaken belief with evidence', w: ['to persuade readers to buy goldfish', 'to tell a story about a pet goldfish', 'to agree that goldfish forget quickly'], sol: '“But” signals that the author is showing the common belief is wrong, using an experiment as proof.' },
        { p: 'The Great Wall of China is incredibly long. <u>If you walked 20 miles every day, it would take you more than a year to walk all of its sections.</u> Some parts were built over 2,000 years ago.', a: 'to help readers understand how long the wall is', w: ['to persuade readers to walk 20 miles a day', 'to give an opinion about walking', 'to explain how the wall was built'], sol: 'Turning a huge length into days of walking helps readers imagine it.' },
        { p: '<u>What has eight arms, three hearts, and can squeeze through a hole the size of a coin?</u> An octopus! Because it has no bones, an octopus can fit through almost any opening bigger than its hard beak.', a: 'to hook readers with a riddle that the paragraph then answers', w: ['to give the writer’s opinion about octopuses', 'to persuade readers to keep an octopus as a pet', 'to explain how coins are made'], sol: 'A riddle at the start makes readers curious. The next sentences answer it with facts.' },
        { p: 'Many birds migrate each year. <u>To migrate means to move from one place to another when the seasons change.</u> Arctic terns migrate farther than any other bird, flying from the Arctic to Antarctica and back.', a: 'to explain the meaning of an important word', w: ['to persuade readers to go bird-watching', 'to tell a story about a lost bird', 'to give the writer’s opinion of winter'], sol: 'The sentence defines “migrate,” so readers can understand the fact about Arctic terns that follows.' },
        { p: 'Our school store should sell healthy snacks instead of candy. <u>Some students say they will stop buying snacks if the candy is gone.</u> But when Lincoln School switched to fruit cups and granola bars, its sales stayed about the same.', a: 'to show the other side’s worry before answering it', w: ['to prove that candy is the best snack', 'to tell readers the writer’s favorite snack', 'to tell a funny story about the school store'], sol: 'The writer admits what some students think, then answers it with “But…” and a fact about Lincoln School.' },
        { p: 'The playground at Cedar Park is old and broken. Two swings are missing, and the slide has a long crack. <u>Come to the town meeting on May 3 and ask for a new playground!</u>', a: 'to tell readers what action to take', w: ['to describe what the broken slide looks like', 'to give facts about the history of the park', 'to explain how slides are built'], sol: 'After describing the problem, the writer ends with a call to action: come to the meeting and ask.' },
        { p: 'The wind howled around the little cabin. <u>Snow piled up against the windows until Leo could no longer see the trees outside.</u> Then the lights flickered and went out.', a: 'to help readers feel that the cabin is snowed in and cut off', w: ['to teach readers how snow forms', 'to persuade readers to buy a cabin', 'to give facts about trees in winter'], sol: 'The detail builds the setting and a tense mood, getting readers ready for the lights going out.' },
        { p: 'Ava tied her new kite to the string with a quick, sloppy knot. <u>“It’ll hold,” she said, without checking it twice.</u> Then she ran across the field as the wind grew stronger.', a: 'to hint that the knot may come loose and cause trouble', w: ['to show that Ava is a very careful person', 'to teach readers how to tie a strong knot', 'to give a fact about the wind'], sol: 'Ava doesn’t check her sloppy knot, so readers suspect the kite may fly away. The author is hinting at what comes next.' },
        { p: 'Mount Everest is the tallest mountain above sea level. <u>It is about as tall as twenty Empire State Buildings stacked on top of one another.</u> Climbers often need about two months to reach the top.', a: 'to help readers picture how tall Mount Everest is', w: ['to persuade readers to visit New York City', 'to explain how tall buildings are built', 'to give the writer’s opinion about climbing'], sol: 'Comparing the mountain to a stack of famous buildings helps readers imagine a height that is hard to picture.' },
        { p: 'Sleep helps your brain do its job. <u>“Kids your age need nine to twelve hours of sleep each night to learn and remember well,” says Dr. Maya Ortiz, a children’s sleep doctor.</u> Turning off screens an hour before bed can help you fall asleep sooner.', a: 'to share information from an expert so readers will trust it', w: ['to tell the story of the doctor’s childhood', 'to give the writer’s opinion about screens', 'to entertain readers with a joke about sleep'], sol: 'Quoting a sleep doctor gives readers a reason to believe how much sleep kids need.' },
        { p: 'Some inventions happened by accident. <u>For example, Percy Spencer noticed that a candy bar in his pocket melted while he stood near a radar machine, and that led him to invent the microwave oven.</u> Sticky notes were an accident too.', a: 'to give an example that makes the main idea clearer', w: ['to persuade readers to buy a microwave oven', 'to explain how radar machines work', 'to give the writer’s opinion about candy'], sol: '“For example” signals an example of the main idea: some inventions happened by accident.' },
        { p: 'Bounce-a-Lot trampolines are built with extra-strong springs. <u>“Best birthday present ever!” says Kai, age 9.</u> Order yours today and get free shipping!', a: 'to make readers think kids love the product so they will want to buy it', w: ['to give a fact about how springs work', 'to tell readers when Kai’s birthday is', 'to explain how to set up a trampoline'], sol: 'A happy customer’s opinion is a common ad trick. Kai’s words prove nothing about the trampoline.' },
        { p: 'Wetlands soak up water like giant sponges. During heavy rains, they hold extra water and let it go slowly. <u>This helps protect nearby towns from flooding.</u>', a: 'to show readers why wetlands are important', w: ['to tell a story about a flood', 'to persuade readers to build houses in wetlands', 'to explain how sponges are made'], sol: 'After explaining what wetlands do, the last sentence tells why that matters to people.' },
        { p: 'Many people think bulls get angry when they see the color red. <u>But bulls cannot see red the way people do, and tests show they charge at a cape because it moves, not because of its color.</u>', a: 'to correct a mistaken belief with evidence', w: ['to agree that bulls hate the color red', 'to persuade readers to wear red clothes', 'to tell a story about a bullfighter'], sol: '“But” signals that the common belief is wrong, and the tests are the evidence.' },
        { p: 'The class had practiced the play for weeks. On opening night, the curtain rose and the lights came up. <u>Then the paper moon fell off its string and landed on top of Max, who was playing the wolf.</u> The audience roared with laughter.', a: 'to add a funny surprise that entertains readers', w: ['to warn readers that paper moons are dangerous', 'to give facts about stage lights', 'to persuade readers to try out for a play'], sol: 'The falling moon is an unexpected, funny moment—and the audience laughing shows it.' },
        { p: 'Our school should put in a water bottle refill station. <u>Right now, the two drinking fountains in our building serve more than 500 students.</u> A refill station is fast, clean, and easy to use.', a: 'to give a fact that shows the problem is real', w: ['to entertain readers with a surprising story', 'to show that the writer likes the old fountains', 'to explain how drinking fountains work'], sol: 'The writer’s opinion is that the school needs a refill station. The number of students per fountain is a fact that supports it.' },
        { p: 'The bake sale table was almost empty when a little boy walked up holding only a dime. <u>Maya looked at the last cookie, then at the boy, and quietly wrapped it in a napkin for him.</u>', a: 'to show that Maya is kind and generous', w: ['to give a fact about how much cookies cost', 'to persuade readers to hold a bake sale', 'to explain how to wrap a cookie'], sol: 'Maya’s action shows her character: she gives the boy the cookie even though he can’t pay for it.' },
        { p: 'To make a baking-soda volcano, put two spoonfuls of baking soda into a plastic bottle. <u>Do this outside or over a tray, because the foam will spill everywhere.</u> Then pour in half a cup of vinegar and watch it bubble over.', a: 'to warn readers so they can avoid a big mess', w: ['to explain why vinegar tastes sour', 'to tell a funny story about a messy kitchen', 'to persuade readers to enter the science fair'], sol: 'In how-to writing, a warning helps readers avoid a problem before it happens.' },
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 10 — rewrite an opinion as a fact (Level 3, open)
    // ════════════════════════════════════════════════════════════════════
    const TO_FACT = [
        ['Pizza is the best food in the world.', 'Pizza is usually made with dough, tomato sauce, and cheese.'],
        ['Dogs are the greatest pets.', 'Dogs can learn to follow commands like “sit” and “stay.”'],
        ['Summer is the most fun season.', 'In the United States, summer starts in June.'],
        ['Basketball is an exciting sport.', 'A basketball team has five players on the court at a time.'],
        ['Snow is beautiful.', 'Snow forms when water vapor freezes high in the clouds.'],
        ['Owls are the coolest birds.', 'Most owls hunt at night.'],
        ['Math class is boring.', 'Our math class meets every morning at 9:00.'],
        ['The Statue of Liberty is amazing.', 'The Statue of Liberty stands in New York Harbor.'],
        ['Bicycles are better than scooters.', 'A bicycle has two wheels and two pedals.'],
        ['Mountains are the prettiest places to visit.', 'Mount Everest is the tallest mountain above sea level.'],
        ['Rainy days are gloomy.', 'Rain is water that falls from clouds.'],
        ['Elephants are the most interesting animals.', 'Elephants use their trunks to drink water and pick up food.'],
        ['The beach is the best vacation spot.', 'Ocean water is salty.'],
        ['Chocolate chip cookies are delicious.', 'Chocolate chip cookies are made with flour, butter, sugar, and chocolate chips.'],
        ['Spiders are scary.', 'Spiders have eight legs.'],
        ['Thunderstorms are the most exciting weather.', 'Thunder is the sound made by lightning.'],
        ['Our school library is wonderful.', 'Our school library is open every day from 8:00 to 3:30.'],
        ['Soccer is better than baseball.', 'A soccer team has eleven players on the field.'],
    ];

    // ════════════════════════════════════════════════════════════════════
    // Bank 11 — write a short persuasive paragraph (Level 3, open)
    // ════════════════════════════════════════════════════════════════════
    const ORG = '<table class="la-organizer"><tr><th>My opinion</th><th>Fact or reason 1</th><th>Fact or reason 2</th><th>What readers should do</th></tr><tr><td style="height:70px"></td><td></td><td></td><td></td></tr></table>';
    const WRITE = [
        ['Should your school make recess longer?', 'Our school should add ten minutes to recess. Right now, recess lasts only 20 minutes, and many kids spend half of it waiting for a turn on the swings. Running and playing give our bodies exercise and our brains a break, so we can focus better in class. Please ask the principal to try a longer recess for one month!'],
        ['Should your class get a class pet?', 'Our class should get a pet fish. A small tank with a filter costs about $35, and fish food lasts for weeks. Taking turns feeding a fish would teach us to be responsible. Fish are also quiet, so they would not distract us. Let’s vote for a class fish this Friday!'],
        ['Should your school plant a garden?', 'Our school needs a garden. The empty lot behind the gym gets sun all day, so plants would grow well there. In a garden, we could learn how seeds sprout and where food comes from. Fresh vegetables could even go to the cafeteria. Please help us ask the principal for a garden this spring!'],
        ['Should every kid learn to swim?', 'Every kid should learn to swim. Knowing how to swim helps keep you safe near pools, lakes, and the ocean. Swimming is also great exercise for your whole body. Our town pool offers free lessons in June, so sign up today!'],
        ['Where should your class go on a field trip?', 'Our class should take a field trip to the science museum. It has a planetarium, a real fossil collection, and hands-on experiments. We are studying space and rocks this year, so we would see what we are learning. Please choose the science museum for our spring trip!'],
        ['Should kids help cook dinner at home?', 'Kids should help cook dinner at least once a week. Cooking teaches you to measure, follow steps, and stay safe in the kitchen. It also gives families time to talk together. Ask your family if you can help make dinner this weekend!'],
        ['Should your town build a skate park?', 'Our town should build a skate park. Right now, skaters ride in parking lots, where cars come and go. A skate park would give them a safe place to practice. Other towns nearby have skate parks that are busy every weekend. Please come to the town meeting and speak up for a skate park!'],
        ['Should kids read before bed?', 'Kids should read for twenty minutes before bed. Reading every day builds your vocabulary and makes you a stronger reader. A book is also a calm way to end the day instead of a bright screen. Tonight, pick a book and give it a try!'],
        ['Should every classroom have a recycling bin?', 'Every classroom should have a recycling bin. Our class throws away lots of paper every week, and most of it could be recycled. Recycling paper saves trees and keeps trash out of landfills. Ask your teacher to set up a recycling bin this week!'],
        ['Should kids always wear a bike helmet?', 'Kids should always wear a helmet when they ride a bike. A helmet protects your head if you fall. It only takes a few seconds to buckle one on. Before your next ride, grab your helmet and click it on!'],
        ['Should your school plant more trees?', 'Our school should plant more trees on the playground. Trees give shade, so the playground would be cooler on hot days. Trees also give birds and squirrels a home. Let’s ask our families to help at a tree-planting day this spring!'],
        ['Should your school have a reading day with pajamas?', 'Our school should have a pajama reading day. Kids would be excited to come to school and read their favorite books. Studies of readers show that kids read more when they get to choose their own books. Please, Principal Ruiz, let us have a pajama reading day next month!'],
    ];

    // ════════════════════════════════════════════════════════════════════
    // PASSAGES — Bank A: stories and poems
    // ════════════════════════════════════════════════════════════════════
    const FICTION = [
        {
            title: 'The Great Lemonade War',
            text: paras([
                'On the first hot Saturday of June, Priya set up a lemonade stand at the end of Maple Street. Twenty minutes later, her best friend Theo set up a stand right across the road.',
                '“This street isn’t big enough for two lemonade stands,” Priya called.',
                '“Then may the best lemonade win!” Theo called back. He taped up a giant sign: <b>THE BEST LEMONADE IN THE UNIVERSE! SO GOOD IT WILL MAKE YOU DANCE!</b>',
                'Priya thought for a moment. Then she made her own sign: <b>Fresh lemons squeezed this morning. 50 cents a cup. Ice included.</b>',
                'At first, people laughed at Theo’s sign and walked over to his table. But then Mr. Ortiz, the mail carrier, asked, “Is your lemonade made with real lemons?” Theo looked down at his can of powder mix and turned pink. Mr. Ortiz crossed the street and bought two cups from Priya.',
                'By noon, Priya had sold nineteen cups. Theo had sold six. He trudged across the street with his pitcher.',
                '“Your sign told people things they could check,” he admitted. “Mine just told them what I thought.”',
                '“Your sign was funnier, though,” Priya said. “What if we put both signs on one stand?”',
                'That afternoon, a new sign hung over one big table: <b>Fresh lemons squeezed this morning. 50 cents a cup. SO GOOD IT WILL MAKE YOU DANCE!</b> They sold out by three o’clock.',
            ]),
            qs: [
                { q: 'The author most likely wrote this story to —', a: 'entertain readers with a story about two friends and their lemonade stands', w: ['inform readers about how lemonade is made', 'persuade readers to buy lemonade from a stand', 'teach readers the history of lemonade stands'], hint: 'Is this a made-up story with characters, a problem and a funny ending?', sol: 'It is a made-up story with characters, a problem and a happy, funny ending. Stories like this are written to entertain.' },
                { q: 'Which words from the signs are an OPINION?', a: 'THE BEST LEMONADE IN THE UNIVERSE!', w: ['Fresh lemons squeezed this morning.', '50 cents a cup.', 'Ice included.'], hint: 'Which words tell what someone thinks and cannot be checked?', sol: '“Best” is a judgment. No one can prove which lemonade is best. The other choices can be checked.' },
                { q: 'Why did Mr. Ortiz buy lemonade from Priya instead of Theo?', a: 'He learned that Theo’s lemonade was made from powder, not real lemons.', w: ['Theo’s stand had run out of cups.', 'Priya’s lemonade was cheaper than Theo’s.', 'He did not think Theo’s sign was funny.'], hint: 'Reread paragraph 5. What did Mr. Ortiz ask, and what did Theo look at?', sol: 'Mr. Ortiz asked about real lemons. Theo’s powder mix showed the answer was no, so he bought from Priya. The other choices are not in the story.' },
                { q: 'What does Theo learn in paragraph 7?', a: 'Facts people can check are more convincing than opinions alone.', w: ['Funny signs always sell more lemonade.', 'Lemonade made from powder tastes better.', 'Running a lemonade stand is too much work.'], hint: 'What does Theo say about his sign compared with Priya’s?', sol: 'Theo says Priya’s sign “told people things they could check,” but his only told “what I thought.” Facts convinced more customers.' },
                { q: 'Why did the author include the new sign in paragraph 9?', a: 'to show that the friends combined facts and fun, and it worked', w: ['to prove that Theo’s sign was useless all along', 'to list the prices of many different drinks', 'to persuade readers to start a lemonade stand'], hint: 'Look at what is on the new sign. Whose words are on it?', sol: 'The new sign has Priya’s facts AND Theo’s funny line, and they sold out. It wraps up the story by showing the two ideas working together.' },
                { q: 'Copy one OPINION and one FACT from the signs. Explain how you can tell which is which.', open: 'Opinion: “THE BEST LEMONADE IN THE UNIVERSE!” — “best” is a judgment, and no one can prove it. Fact: “50 cents a cup.” — you can check the price by paying or asking.', check: ['Copies one opinion from the signs', 'Copies one fact from the signs', 'Explains that a fact can be checked and an opinion tells what someone thinks'], lines: 3, hint: 'One sign mostly gives facts. The other mostly gives opinions.', sol: 'Any opinion from Theo’s first sign and any fact from Priya’s sign works, if you explain the “can it be checked?” test.' },
            ],
        },
        {
            title: 'The Best Season (A Poem in Four Voices)',
            text: np('<b>1</b><br>“Spring is the best,” said Rosa with cheer.<br>“The robins come back at this time of year.<br>The tulips push up through the soft, muddy ground—<br>the loveliest sight that could ever be found!”') +
                np('<b>2</b><br>“No, summer,” said Ben, “is the season for me!<br>School’s out for vacation, and swimming is free<br>at the pool on Elm Street from noon until four.<br>There’s no better feeling—who could ask for more?”') +
                np('<b>3</b><br>“It’s autumn,” said Kai, “when the maple trees glow;<br>their leaves turn bright orange, then drift down below.<br>Crisp apples get picked in the orchards near town.<br>The world’s coziest season is autumn, hands down!”') +
                np('<b>4</b><br>“Brr—winter!” laughed June. “When the cold north winds blow,<br>the pond in the park freezes over, you know.<br>We skate in our mittens, then cocoa—hooray!<br>The best of the seasons? It’s winter, I say!”') +
                np('<b>5</b><br>They argued till supper, and then the four found<br>one fact they agreed on: the year goes around.<br>Each season comes back, so there’s no need to fight—<br>in a way, every one of the friends was right.'),
            qs: [
                { q: 'Which line from the poem states a FACT?', a: 'The robins come back at this time of year.', w: ['the loveliest sight that could ever be found!', 'The world’s coziest season is autumn, hands down!', 'There’s no better feeling—who could ask for more?'], hint: 'Which line tells something you could watch for or look up?', sol: 'You can check when robins return. “Loveliest,” “coziest” and “no better feeling” are opinions.' },
                { q: 'Which line from the poem is an OPINION?', a: 'The best of the seasons? It’s winter, I say!', w: ['the pond in the park freezes over, you know.', 'Crisp apples get picked in the orchards near town.', 'School’s out for vacation'], hint: 'Look for a judgment word like best, worst or loveliest.', sol: '“Best” is a judgment—Rosa, Ben and Kai all disagree with June! The other lines can be checked.' },
                { q: 'In stanza 2, which words show that Ben is giving an opinion?', a: 'There’s no better feeling', w: ['School’s out for vacation', 'from noon until four', 'at the pool on Elm Street'], hint: 'Which words tell how Ben feels, not something you could check?', sol: '“No better feeling” tells Ben’s feeling. The pool’s place and hours are facts you could check.' },
                { q: 'What do the four friends agree on at the end?', a: 'The seasons come back every year.', w: ['Winter is the best season.', 'Spring has the prettiest flowers.', 'Summer is better than autumn.'], hint: 'Reread stanza 5. What is the “one fact they agreed on”?', sol: 'Stanza 5 says they agreed that “the year goes around” and each season comes back. The other choices are opinions only one friend holds.' },
                { q: 'The poet most likely wrote this poem to —', a: 'entertain readers with a playful argument about the seasons', w: ['persuade readers that winter is the best season', 'inform readers about when leaves change color', 'explain how to ice-skate safely'], hint: 'Does the poem take one side, or does it have fun with all four?', sol: 'The poem is a fun, rhyming argument that ends with everyone being “right.” It does not take one side (that choice is too narrow).' },
                { q: 'Pick one friend from the poem. Write one FACT and one OPINION that friend says about their season.', open: 'Kai — Fact: “Crisp apples get picked in the orchards near town.” Opinion: “The world’s coziest season is autumn, hands down!”', check: ['Names one friend', 'Gives a fact that friend says (something that can be checked)', 'Gives an opinion that friend says (a feeling or judgment)'], lines: 3, hint: 'Each stanza has both kinds of lines. Look for the judgment word for the opinion.', sol: 'Every friend says at least one fact (robins, the pool, apples, the frozen pond) and one opinion (best, loveliest, coziest).' },
            ],
        },
        {
            title: 'The Rooster Who Sold the Sunrise',
            text: paras([
                'Every morning, Rufus the rooster flew to the top of the fence and crowed. And every morning, the sun came up.',
                '“Did you see that?” Rufus said to the other farm animals. “My crowing makes the sun rise. Without me, this farm would stay dark forever.”',
                'The sheep believed him. The pigs believed him. Even the old cow, who was usually hard to fool, began to wonder. So Rufus started asking for payment. “One ear of corn a day,” he said, “or tomorrow I might not crow.” Every animal paid.',
                'Only Hazel the hen had doubts. “Your crowing is a lovely sound,” she told Rufus. “That is my opinion. But whether it moves the sun is something we can check.”',
                'That night, Hazel quietly asked the farmer’s daughter, Lin, to keep the barn door shut until noon. Rufus, warm in the dark barn, slept late.',
                'When he finally stumbled outside, the sun was high in the sky. The animals stared at him. Then they stared at the sun.',
                '“It came up without you,” said the cow slowly.',
                'Rufus fluffed his feathers. “Well… I crowed extra loudly yesterday. It probably lasted two days.”',
                'Nobody paid Rufus corn again. But they still let him crow every morning, because, as Hazel said, it really was a lovely sound.',
            ]),
            qs: [
                { q: 'Rufus says, “My crowing makes the sun rise.” What kind of statement is this?', a: 'A statement that can be checked—and it turns out to be false', w: ['An opinion, because it is about how Rufus feels', 'A true fact, because the sun rose every time he crowed', 'An opinion, because Hazel did not agree with it'], hint: 'Could anyone test it? What happened when they did?', sol: 'Hazel tested it, and the sun rose without him. A statement that can be checked but is wrong is a FALSE fact, not an opinion.' },
                { q: 'Which sentence from the story is an OPINION?', a: '“Your crowing is a lovely sound.”', w: ['“It came up without you.”', 'Every morning, Rufus the rooster flew to the top of the fence and crowed.', 'Rufus, warm in the dark barn, slept late.'], hint: 'Hazel even tells you which of her ideas is an opinion.', sol: '“Lovely” is a judgment, and Hazel says, “That is my opinion.” The other sentences tell things that happened and could be seen.' },
                { q: 'Why did the animals believe Rufus at first?', a: 'Every morning, the sun came up right after he crowed.', w: ['Rufus showed them a book about the sun.', 'The farmer told them it was true.', 'The sun had never risen before Rufus came.'], hint: 'Reread paragraph 1. What happened every single morning?', sol: 'The crowing always came just before the sunrise, so it LOOKED like one caused the other. The other choices are not in the story.' },
                { q: 'How did Hazel test Rufus’s claim?', a: 'She had the barn door kept shut so Rufus slept late, then everyone watched the sky.', w: ['She asked the other animals what they thought.', 'She crowed louder than Rufus did.', 'She stopped paying Rufus corn.'], hint: 'Reread paragraph 5.', sol: 'Keeping Rufus from crowing let everyone see whether the sun still rose. Asking what others think could never prove it.' },
                { q: 'What lesson does the author most want readers to learn?', a: 'Check whether a claim is true before you believe it.', w: ['Roosters are the most important animals on a farm.', 'Always wake up early.', 'Never pay for anything.'], hint: 'Which character does the smart thing, and what does she do?', sol: 'Hazel checks the claim instead of just believing it, and she is proved right. That is the lesson.' },
                { q: 'The author’s main purpose for writing this story is to —', a: 'entertain readers with a fable that also teaches a lesson', w: ['inform readers about how roosters live', 'persuade readers to feed corn to chickens', 'explain why the sun rises each morning'], hint: 'Talking animals, a funny ending, and a lesson… what kind of writing is this?', sol: 'Talking animals tell you it is a made-up tale (a fable). It entertains while teaching a lesson. It does not explain the science of sunrise.' },
                { q: 'Hazel says one thing is her opinion and another thing is something “we can check.” Explain the difference, using the story.', open: 'Hazel’s opinion is that Rufus’s crowing is a lovely sound. That can’t be proved; it is how she feels. But whether the crowing moves the sun can be checked, so it is a fact statement. They checked by keeping Rufus inside, and the sun rose anyway.', check: ['Names Hazel’s opinion (the crowing is lovely)', 'Names the statement that can be checked (crowing makes the sun rise)', 'Explains how it was checked and what happened'], lines: 3, hint: 'Reread paragraph 4 and then paragraphs 5–7.', sol: 'An opinion tells a feeling or judgment; a fact statement can be tested—and this one failed the test.' },
            ],
        },
        {
            title: 'Dear Principal Hayes',
            text: paras([
                'Marcus had a plan. The empty lot behind Lincoln Elementary was full of weeds and broken bottles, and he wanted to turn it into a garden. All he had to do was convince Principal Hayes.',
                'His first letter said: <i>Dear Principal Hayes, Gardens are awesome. Everybody loves them. Weeds are ugly. Please let us build a garden. Sincerely, Marcus.</i>',
                'He showed it to his teacher, Ms. Adeyemi. She read it twice. “Almost every sentence here is an opinion,” she said gently. “Principal Hayes might have different opinions. What facts could you add?”',
                'Marcus spent the week finding out. He measured the lot with a long tape: 30 feet by 40 feet. He learned that Bright’s Hardware on Fifth Street gives free seeds to schools. He asked his classmates, and 22 of the 26 said they would help water plants over the summer.',
                'His new letter said: <i>Dear Principal Hayes, The lot behind our school is 30 feet by 40 feet—big enough for twelve garden beds. Bright’s Hardware will donate seeds for free. Twenty-two students have promised to water the plants. I think a garden would make our school a better place. Will you meet with our class on Friday to talk about it?</i>',
                'On Friday, Principal Hayes came to Room 12 holding the letter. “You did your homework,” she said with a smile. “Let’s start digging in April.”',
            ]),
            qs: [
                { q: 'What is the main purpose of Marcus’s SECOND letter?', a: 'to persuade the principal to allow a school garden', w: ['to entertain the principal with a funny story', 'to inform the principal about kinds of seeds', 'to thank the principal for building a garden'], hint: 'What does Marcus want Principal Hayes to do?', sol: 'Marcus wants the principal to say yes to a garden. Writing that tries to get someone to agree or act is persuasive.' },
                { q: 'Why did Ms. Adeyemi suggest that Marcus revise his first letter?', a: 'It was almost all opinions, with no facts to support them.', w: ['It had too many spelling mistakes.', 'It was much too long.', 'It asked for the wrong thing.'], hint: 'Reread what Ms. Adeyemi says in paragraph 3.', sol: 'She says almost every sentence is an opinion and asks, “What facts could you add?”' },
                { q: 'Which sentence from the SECOND letter is an OPINION?', a: 'I think a garden would make our school a better place.', w: ['Bright’s Hardware will donate seeds for free.', 'Twenty-two students have promised to water the plants.', 'The lot behind our school is 30 feet by 40 feet.'], hint: 'Look for the signal words “I think.”', sol: '“I think” and “better” show a belief. The other three can be checked by measuring, calling the store, or counting students.' },
                { q: 'How did Marcus find out how big the lot was?', a: 'He measured it with a long tape.', w: ['He asked his classmates.', 'He looked at a map of the town.', 'He asked the hardware store.'], hint: 'Reread paragraph 4.', sol: 'Paragraph 4 says he measured the lot with a long tape. Measuring is one way to prove a fact.' },
                { q: 'At the end of the second letter, what does Marcus ask the principal to DO?', a: 'meet with the class on Friday', w: ['buy seeds from the hardware store', 'water the plants over the summer', 'write a letter to Ms. Adeyemi'], hint: 'Look at the last sentence of the second letter.', sol: 'He ends with a clear request: “Will you meet with our class on Friday?” That is his call to action.' },
                { q: 'The author of this STORY most likely wrote it to —', a: 'entertain readers while showing how facts make writing more convincing', w: ['persuade readers to build a garden at their own school', 'inform readers how to measure a lot', 'list the steps for planting seeds'], hint: 'The story is about a letter, but what is the story itself?', sol: 'The STORY has characters and a happy ending, so it entertains. Inside it, Marcus’s LETTER persuades—don’t mix up the two.' },
                { q: 'Why did the second letter work better than the first? Use two details from the story.', open: 'The first letter only gave opinions like “Gardens are awesome.” The second letter gave facts the principal could check: the lot is 30 feet by 40 feet, the hardware store will donate seeds, and 22 students will water the plants. The facts showed the garden could really work, so the principal said yes.', check: ['Explains that the first letter had only opinions', 'Gives at least two facts from the second letter', 'Connects the facts to the principal saying yes'], lines: 4, hint: 'Compare paragraph 2 with paragraph 5.', sol: 'Facts give the reader reasons to agree. Opinions alone are easy to disagree with.' },
            ],
        },
        {
            title: 'Grandpa’s Fish Story',
            text: paras([
                'Every summer, Grandpa told the story of the fish he almost caught at Pine Lake.',
                '“It was the biggest fish in the whole state of Minnesota,” he would say, stretching his arms as wide as they could go. “It pulled my boat halfway across the lake!”',
                'This year, my cousin Dani and I decided to investigate. We were staying at the lake cabin anyway, and Dani had brought a notebook.',
                'First we asked Grandma. “Your grandfather did hook a big fish that summer,” she said. “It was July of 1987. I was in the boat.” “How big was it?” Dani asked. Grandma smiled. “I never saw it. The line snapped.”',
                'Next we walked to the bait shop. A sign on the wall listed the biggest fish ever caught in Pine Lake. The top one was a 31-pound muskie, caught in 1994.',
                'Dani wrote in her notebook: <b>FACT</b>—Grandpa hooked a fish in July 1987. <b>FACT</b>—The line snapped. <b>NOT PROVEN</b>—How big the fish was. <b>NOT PROVEN</b>—The boat moved halfway across the lake.',
                'That night at the campfire, Grandpa started his story again. “It was the biggest fish in the whole state—”',
                '“Grandpa,” Dani said, holding up her notebook, “nobody ever actually saw it.”',
                'Grandpa leaned back and laughed until his eyes watered. “That,” he said, “is what makes it a great story.”',
            ]),
            qs: [
                { q: 'Which statement is a FACT the cousins were able to check?', a: 'Grandpa hooked a fish in July 1987.', w: ['It was the biggest fish in the whole state.', 'It pulled the boat halfway across the lake.', 'It makes a great story.'], hint: 'Look at Dani’s notebook in paragraph 6.', sol: 'Grandma was in the boat, so she could confirm the date and that he hooked a fish. The size and the boat ride were never proven.' },
                { q: 'How did the cousins check Grandpa’s story?', a: 'They asked Grandma, who was in the boat, and visited the bait shop.', w: ['They went fishing to catch the same fish.', 'They looked up the fish in a library book.', 'They measured Grandpa’s boat.'], hint: 'Reread paragraphs 4 and 5.', sol: 'They asked a witness (Grandma) and checked the bait shop’s list—two good ways to check facts.' },
                { q: 'Why does Dani write “NOT PROVEN” next to the size of the fish?', a: 'No one ever saw the fish, so its size cannot be checked.', w: ['Grandma said the fish was small.', 'The bait shop sign showed a bigger fish.', 'Grandpa admitted that he made it up.'], hint: 'What did Grandma say she saw?', sol: 'Grandma says, “I never saw it. The line snapped.” With no one who saw it, the size can’t be proved either way.' },
                { q: '“It pulled my boat halfway across the lake!” Grandpa’s words are an example of —', a: 'an exaggeration that makes the story more exciting', w: ['a fact that Grandma proved', 'a fact from the bait shop sign', 'a sentence that teaches how to fish'], hint: 'Could a fish really do this? Is anyone able to prove it?', sol: 'Grandpa stretches the truth to make the story exciting. Exaggerations can’t be proved and are not facts.' },
                { q: 'What does Grandpa mean when he says, “That is what makes it a great story”?', a: 'Part of the fun is that no one can prove how big the fish was.', w: ['He is angry that Dani checked his facts.', 'He wants Dani to write a book about fishing.', 'The fish really was the biggest in the state.'], hint: 'How does Grandpa react—angry or amused?', sol: 'Grandpa laughs. He knows the mystery (and the exaggeration) is what makes the story fun to tell.' },
                { q: 'Find one exaggeration Grandpa uses. Explain how you know it is not a proven fact.', open: 'Grandpa says the fish “was the biggest fish in the whole state of Minnesota.” This is not a proven fact because nobody ever saw the fish—Grandma said the line snapped—so no one could measure it.', check: ['Quotes or describes one exaggeration', 'Explains that no one saw or measured the fish', 'Uses a detail from the story as evidence'], lines: 3, hint: 'Reread paragraph 2 and Grandma’s answer in paragraph 4.', sol: 'Either exaggeration works (biggest fish in the state, or pulling the boat). The evidence is that nobody saw the fish.' },
            ],
        },
        {
            title: 'The Class Pet Vote',
            text: paras([
                'Room 9 had saved $60 for a class pet, and today they would vote. Two students had signed up to give speeches.',
                'Jada went first. “We should get a hamster,” she said. “Hamsters are the cutest animals in the world. A hamster cage costs about $40 at Pet Corner, and a bag of hamster food lasts about a month. Hamsters are awake mostly at night. And they are so soft that everyone will want to hold one!”',
                'Then Leo stood up. “A goldfish is the smartest choice,” he said. “A tank with a filter costs $35. With good care, goldfish can live ten years or more. Fish are the most relaxing pets to watch, and everyone will love our fish.”',
                'The class clapped for both speakers. Then Mr. Kim drew two columns on the board, labeled <b>Facts</b> and <b>Opinions</b>. “Before you vote,” he said, “let’s sort what we heard.”',
                'When the lists were done, Jada frowned at the board. “One of my own facts says hamsters are awake at night,” she said slowly. “That means our hamster would sleep all day—while we’re here.”',
                'The class voted 18 to 7 for a goldfish. They named him Captain Bubbles.',
            ]),
            qs: [
                { q: 'Which sentence from Jada’s speech is an OPINION?', a: 'Hamsters are the cutest animals in the world.', w: ['A hamster cage costs about $40 at Pet Corner.', 'A bag of hamster food lasts about a month.', 'Hamsters are awake mostly at night.'], hint: 'Which sentence uses a judgment word?', sol: '“Cutest” is a judgment. The cost, how long food lasts, and when hamsters are awake can all be checked.' },
                { q: 'Which sentence from Leo’s speech is a FACT?', a: 'A tank with a filter costs $35.', w: ['A goldfish is the smartest choice.', 'Fish are the most relaxing pets to watch.', 'Everyone will love our fish.'], hint: 'Which one could you check at a pet store?', sol: 'A price can be checked. “Smartest,” “most relaxing” and “everyone will love” are opinions.' },
                { q: 'What was the purpose of both speeches?', a: 'to persuade the class to vote for a certain pet', w: ['to inform the class about the history of pets', 'to entertain the class with jokes', 'to explain how to clean a fish tank'], hint: 'What did each speaker want classmates to do?', sol: 'Each speaker wanted classmates to vote their way. That is persuasion.' },
                { q: 'Why did Mr. Kim make two lists on the board?', a: 'to help the class see which statements could be proved before voting', w: ['to count the votes for each pet', 'to show which speech was longer', 'to list the pets the class could not have'], hint: 'Look at the labels on the two columns.', sol: 'Sorting facts from opinions helps voters decide based on things that are true, not just on who sounds exciting.' },
                { q: 'Why did Jada frown in paragraph 5?', a: 'She realized one of her own facts showed a hamster would sleep during school.', w: ['Leo’s speech was longer than hers.', 'Mr. Kim said her facts were wrong.', 'The class did not clap for her.'], hint: 'Reread what Jada says in paragraph 5.', sol: 'Her fact (hamsters are awake at night) meant a hamster would sleep while the class was there—a problem for a class pet.' },
                { q: 'If you were voting, which speech would convince you more? Use one FACT from that speech to explain.', open: 'Leo’s speech would convince me more. He said a tank with a filter costs $35, which is less than the $60 the class saved. He also said goldfish can live ten years or more with good care, so the class could enjoy the pet for a long time.', check: ['Chooses one speech', 'Uses at least one fact from that speech (not an opinion)', 'Explains why that fact matters for a class pet'], lines: 3, hint: 'Use a fact (a price, a number, a habit), not an opinion like “cutest.”', sol: 'Either speech can be chosen, as long as the reason is a fact from the speech.' },
            ],
        },
        {
            title: 'BX-9 Goes to a Birthday Party',
            text: paras([
                'BX-9 was the newest robot at Brightwater Elementary. It could answer any question about science, sort a thousand crayons by color in one minute, and spell <i>encyclopedia</i> backward. But BX-9 had one problem: it could only say facts.',
                'At Mila’s birthday party, Mila’s dad handed BX-9 a slice of chocolate cake. “What do you think of it?” he asked.',
                'BX-9’s lights blinked. “This cake contains four eggs, two cups of flour, and one cup of sugar. It is nine centimeters tall.”',
                'Everyone laughed, but Mila looked a little sad. “Don’t you like it?” she asked.',
                'BX-9’s lights blinked faster. “I cannot answer. Liking is not a fact.”',
                'After the party, Mila sat down with BX-9. “An opinion is what someone thinks or feels,” she explained. “It can’t be proved, but it can still be true for you. Like, ‘Chocolate is the best flavor.’ Try one.”',
                'BX-9 whirred for a long time. Then it said, “Mila is a kind friend.”',
                'Mila grinned. “That’s an opinion! And it’s a nice one.”',
                'The next day at lunch, BX-9 announced, “Today’s lunch is spaghetti. That is a fact. Spaghetti is the most delicious food in the universe. That is my opinion.” The whole table cheered.',
            ]),
            qs: [
                { q: 'What was BX-9’s problem at the beginning of the story?', a: 'It could say only facts, not opinions.', w: ['It could not answer science questions.', 'It did not like chocolate cake.', 'It could not spell long words.'], hint: 'Reread the last sentence of paragraph 1.', sol: 'Paragraph 1 says, “it could only say facts.” The story is about BX-9 learning to give an opinion.' },
                { q: 'Which sentence from the story is a FACT?', a: 'It is nine centimeters tall.', w: ['Mila is a kind friend.', 'Spaghetti is the most delicious food in the universe.', 'Chocolate is the best flavor.'], hint: 'Which one could you check with a ruler?', sol: 'You could measure the cake. The others are judgments (kind, most delicious, best).' },
                { q: 'Which statement from the story is an OPINION?', a: 'Mila is a kind friend.', w: ['This cake contains four eggs, two cups of flour, and one cup of sugar.', 'Today’s lunch is spaghetti.', 'It is nine centimeters tall.'], hint: 'Mila tells you which one is an opinion in paragraph 8.', sol: '“Kind” is a judgment about a person. The recipe, the lunch menu and the height can all be checked.' },
                { q: 'Why did Mila look sad in paragraph 4?', a: 'BX-9’s answer made her worry that it did not like her cake.', w: ['The cake fell on the floor.', 'BX-9 ate the last slice of cake.', 'Her dad laughed at her.'], hint: 'What did Mila ask BX-9 right after she looked sad?', sol: 'She asks, “Don’t you like it?” BX-9 gave only facts, so she couldn’t tell whether it liked the cake.' },
                { q: 'How does BX-9 change from the beginning to the end?', a: 'It learns to give opinions as well as facts.', w: ['It stops saying facts completely.', 'It learns how to bake cakes.', 'It becomes sad and quiet.'], hint: 'Compare what BX-9 says at the party with what it says at lunch.', sol: 'At lunch, BX-9 says a fact AND an opinion, and labels each one.' },
                { q: 'The author most likely wrote this story to —', a: 'entertain readers with a funny robot story that also shows the difference between facts and opinions', w: ['inform readers about how robots are built', 'persuade readers to eat spaghetti', 'explain the recipe for chocolate cake'], hint: 'Is this a made-up story? What does it make you think about?', sol: 'A talking robot at a party is a made-up, funny story. It entertains while teaching about facts and opinions.' },
                { q: 'Mila says an opinion “can’t be proved, but it can still be true for you.” Write one FACT and one OPINION of your own about your favorite food.', open: 'Fact: Tacos are usually made with a tortilla. Opinion: Tacos are the tastiest dinner ever.', check: ['Writes a fact that can be checked', 'Writes an opinion that tells a feeling or judgment', 'Both sentences are about the same food'], lines: 2, hint: 'For the fact, think: what is it made of, or where does it come from? For the opinion, use a word like best or tastiest.', sol: 'A fact can be checked; an opinion uses judgment words like best, tastiest or yummy.' },
            ],
        },
        {
            title: 'Facts and Feelings at the Ocean',
            text: np('<b>1</b><br>The ocean covers most of Earth—<br>that’s something you can measure.<br>But I think every wave that breaks<br>is full of hidden treasure.') +
                np('<b>2</b><br>The moon’s pull helps to make the tides—<br>a science book will show.<br>But I think waves that crash at night<br>are the loveliest sight I know.') +
                np('<b>3</b><br>A crab has ten legs, claws and all;<br>go count them, and you’ll see.<br>But I think it walks the funniest way<br>of anything in the sea.') +
                np('<b>4</b><br>So facts are things that we can check<br>with books, or rulers, or our eyes,<br>and feelings are the things we think—<br>and both of them help make us wise.'),
            qs: [
                { q: 'Which line from the poem states a FACT?', a: 'A crab has ten legs, claws and all', w: ['But I think it walks the funniest way', 'is full of hidden treasure', 'are the loveliest sight I know'], hint: 'Which line could you check by counting?', sol: 'You can count a crab’s legs. The other lines tell the speaker’s feelings.' },
                { q: 'How is each of the first three stanzas built?', a: 'The first two lines give a fact, and the last two lines give an opinion.', w: ['Every line gives an opinion.', 'The first two lines give an opinion, and the last two lines give a fact.', 'Each stanza tells the next step in a story.'], hint: 'Look at where “But I think” appears in each stanza.', sol: 'Each stanza starts with a fact and then turns to a feeling with “But I think.”' },
                { q: 'Which words in the poem are a clue that the speaker is giving an opinion?', a: 'I think', w: ['a science book will show', 'go count them', 'that’s something you can measure'], hint: 'Which words tell you that what comes next is a belief?', sol: '“I think” signals an opinion. The other phrases tell you how a FACT could be checked.' },
                { q: 'According to stanza 4, how can facts be checked?', a: 'with books, rulers, or our own eyes', w: ['by asking how someone feels', 'by taking a vote', 'Facts cannot be checked.'], hint: 'Reread the first two lines of stanza 4.', sol: 'The poem says facts can be checked “with books, or rulers, or our eyes.”' },
                { q: 'The poet’s main purpose is to —', a: 'entertain readers with a poem that puts facts and feelings side by side', w: ['persuade readers to take a trip to the ocean', 'inform readers about every animal in the ocean', 'explain how to measure the ocean'], hint: 'It is a rhyming poem. Does it give lots of facts, or does it play with facts and feelings?', sol: 'The poem is written to be enjoyed. It gives only a few facts, so “every animal” is far too broad, and it never asks you to visit.' },
                { q: 'Choose one stanza from 1–3. Copy its fact and its opinion, and explain how you can tell them apart.', open: 'Stanza 2. Fact: “The moon’s pull helps to make the tides.” Opinion: “waves that crash at night are the loveliest sight I know.” The fact can be checked in a science book, but “loveliest” is the speaker’s feeling.', check: ['Names a stanza', 'Copies its fact and its opinion', 'Explains that the fact can be checked and the opinion is a feeling'], lines: 3, hint: 'The fact is in the first two lines; the opinion starts with “But I think.”', sol: 'Any of the first three stanzas works.' },
            ],
        },
        {
            title: 'The Raccoon and the Blue Jay',
            text: paras([
                'Blue Jay had found half a cheese sandwich at the edge of the campground. She flew to the top of a tall pine to eat it in peace.',
                'Below, Raccoon looked up and licked his lips. He could not climb to that high branch fast enough, so he decided to use words instead.',
                '“Good morning, Blue Jay!” he called. “My, what beautiful blue feathers you have. They are the finest feathers in the whole forest.”',
                'Blue Jay fluffed up a little, but she held on to the sandwich.',
                '“And your voice!” Raccoon went on. “Everyone says you are the greatest singer in these woods. Please, sing me just one song.”',
                'Blue Jay opened her beak to sing—then stopped. She remembered something her grandmother had told her: <i>When someone fills your ears with opinions, ask what they want from you.</i>',
                'She set the sandwich down on the branch and put her foot on it. Then she sang, loudly and badly, while she held on tight.',
                'Raccoon covered his ears and waddled off, grumbling. Blue Jay ate every last crumb.',
                '<b>Moral:</b> Watch out for flattery—kind words are sometimes used to get something from you.',
            ]),
            qs: [
                { q: 'What does Raccoon really want?', a: 'Blue Jay’s sandwich', w: ['to hear a beautiful song', 'to learn how to climb trees', 'to become Blue Jay’s friend'], hint: 'Reread paragraph 2. What made him lick his lips?', sol: 'He licked his lips looking at the sandwich and “decided to use words instead” of climbing. His compliments were a trick.' },
                { q: 'Raccoon says Blue Jay’s feathers are “the finest feathers in the whole forest.” This statement is —', a: 'an opinion, because no one can prove which feathers are finest', w: ['a fact, because Blue Jay’s feathers really are blue', 'a fact, because Raccoon said it out loud', 'an opinion, because Raccoon is a raccoon'], hint: 'Can “finest” be measured or checked?', sol: '“Finest” is a judgment. Saying something out loud doesn’t make it a fact, and the feathers being blue is a different statement.' },
                { q: 'Why does Raccoon use kind words instead of climbing?', a: 'He cannot climb to the high branch fast enough.', w: ['He is too polite to climb.', 'He wants to sing with Blue Jay.', 'He is afraid of the campground.'], hint: 'Reread paragraph 2.', sol: 'Paragraph 2 says he could not climb that high branch fast enough.' },
                { q: 'What is the purpose of Raccoon’s kind words?', a: 'to persuade Blue Jay to open her beak and drop the sandwich', w: ['to inform Blue Jay about her feathers', 'to entertain the other animals', 'to warn Blue Jay about danger'], hint: 'If Blue Jay sang, what would happen to the sandwich in her beak?', sol: 'He wants her to sing so the sandwich falls. His words are meant to get her to do something—persuasion.' },
                { q: 'How does Blue Jay outsmart Raccoon?', a: 'She puts her foot on the sandwich before she sings.', w: ['She flies away to another tree.', 'She throws the sandwich at Raccoon.', 'She refuses to say anything.'], hint: 'Reread paragraph 7.', sol: 'With the sandwich under her foot, she can open her beak without losing it.' },
                { q: 'Which statement best gives the lesson of this fable?', a: 'Be careful when someone flatters you; they may want something.', w: ['Always share your food with others.', 'Blue jays are the best singers.', 'Never sing in front of other animals.'], hint: 'Look at the moral at the end.', sol: 'The moral warns about flattery—kind-sounding opinions used to get something from you.' },
                { q: 'Blue Jay’s grandmother said, “When someone fills your ears with opinions, ask what they want from you.” Explain what this means and how it helped Blue Jay.', open: 'It means that when someone says lots of nice opinions about you, they might be trying to get something. Blue Jay stopped and asked herself what Raccoon wanted. She realized he wanted her sandwich, so she put her foot on it before she sang.', check: ['Explains the saying in your own words', 'Says what Raccoon wanted', 'Tells what Blue Jay did because of the advice'], lines: 3, hint: 'Raccoon’s compliments are all opinions. Why was he saying them?', sol: 'Flattering opinions can be a persuasion trick. Asking “what do they want?” helped Blue Jay keep her lunch.' },
            ],
        },
        {
            title: 'For Sale: One Little Brother',
            text: np('<b>1</b><br>Step right up! Today’s best deal:<br>one little brother, almost new!<br>He’s forty inches tall (I checked),<br>and he’s missing just one shoe.') +
                np('<b>2</b><br>He wakes up every day at six<br>and sings the alphabet—<br>the loudest, most off-key song<br>that you have heard as yet!') +
                np('<b>3</b><br>He eats his peas one at a time<br>(it takes him half an hour).<br>He thinks that mud makes perfect soup,<br>and he runs from every shower.') +
                np('<b>4</b><br>So buy him now! The price is low:<br>one pack of gum will do.<br>This is the greatest deal on Earth—<br>I’d never lie to you!') +
                np('<b>5</b><br>But wait—he just came up to me<br>and gave a sticky hug.<br>Sorry, folks, the sale is off.<br>I’ll keep the little bug.'),
            qs: [
                { q: 'The poem is written like an advertisement. What is the poet’s MAIN purpose?', a: 'to entertain readers with a funny poem about a little brother', w: ['to persuade readers to buy a little brother', 'to inform readers about how tall children grow', 'to explain how to sing the alphabet'], hint: 'Could someone really sell a brother for a pack of gum? Why would a poet pretend to?', sol: 'Nobody can really sell a brother. The “ad” is a joke, so the poet’s purpose is to entertain. The SPEAKER pretends to persuade, but the POET is being funny.' },
                { q: 'Which line from the poem states a FACT that the speaker checked?', a: 'He’s forty inches tall (I checked),', w: ['the loudest, most off-key song', 'This is the greatest deal on Earth—', 'Step right up! Today’s best deal:'], hint: 'Which line could be proved with a tape measure?', sol: 'Height can be measured, and the speaker says “I checked.” The other lines are judgments (loudest off-key song, greatest, best).' },
                { q: 'Which line from the poem is an OPINION?', a: 'This is the greatest deal on Earth—', w: ['He wakes up every day at six', 'He eats his peas one at a time', '(it takes him half an hour).'], hint: 'Look for a judgment word.', sol: '“Greatest” is a judgment. When he wakes up and how he eats his peas could be watched and timed.' },
                { q: 'Why did the poet include the line “He thinks that mud makes perfect soup”?', a: 'to add a funny detail about the little brother', w: ['to give readers a recipe for soup', 'to persuade readers to cook with mud', 'to show that the brother is sick'], hint: 'How does this line make you feel when you read it?', sol: 'It is a silly detail that makes readers laugh—part of the poem’s fun.' },
                { q: 'What changes the speaker’s mind in stanza 5?', a: 'The little brother gives the speaker a sticky hug.', w: ['Nobody wants to buy him.', 'The brother runs away.', 'A parent tells the speaker to stop.'], hint: 'Reread the first two lines of stanza 5.', sol: 'After the hug, the speaker says, “the sale is off. I’ll keep the little bug.”' },
                { q: 'How does the speaker really feel about the little brother?', a: 'The speaker is annoyed by him sometimes but loves him.', w: ['The speaker truly wants to sell him.', 'The speaker is afraid of him.', 'The speaker has never met him.'], hint: 'Think about the complaints in stanzas 2–3 AND the ending.', sol: 'The speaker complains a lot, but one hug ends the “sale”—and “little bug” is a loving nickname.' },
                { q: 'Copy one FACT and one OPINION about the brother from the poem. Explain how you can tell which is which.', open: 'Fact: “He wakes up every day at six.” You could check it with a clock. Opinion: “the loudest, most off-key song that you have heard as yet!” Whether a song is the most off-key is a judgment that people could disagree about.', check: ['Copies one fact from the poem', 'Copies one opinion from the poem', 'Explains that the fact could be checked and the opinion is a judgment'], lines: 3, hint: 'Facts: height, wake-up time, how he eats his peas. Opinions: best, greatest, most off-key.', sol: 'Any fact (forty inches tall, wakes at six, peas one at a time) and any opinion (best deal, greatest deal, most off-key) works with a good explanation.' },
            ],
        },
        {
            title: 'Detective Dot and the Bakery Rumor',
            text: paras([
                'On Monday morning, a rumor raced around Willow Creek Elementary: the new bakery on Elm Street put crickets in its cookies.',
                '“It’s true,” said Marcus at the lunch table. “My cousin’s friend saw it. Those cookies are disgusting.”',
                'Dot Nakamura put down her sandwich and pulled a small notebook from her pocket. Everyone called her Detective Dot, because she never believed anything until she had checked it.',
                '“Did your cousin’s friend actually see crickets?” Dot asked. Marcus shrugged. “Well, he heard about it.” Dot wrote in her notebook: <i>Clue 1: Nobody has seen it with their own eyes.</i>',
                'After school, Dot and her little brother, Ken, walked to the bakery. A sign in the window said HONEY OAT COOKIES—BAKED FRESH DAILY. Dot asked the baker, Ms. Ferreira, for a list of the ingredients. Ms. Ferreira smiled and showed her a recipe card: flour, oats, butter, honey, eggs, raisins, salt.',
                '“No crickets,” Ken said. He sounded a little disappointed.',
                'Then Dot noticed a jar of raisins on the counter. She held one up to the light. It was small, dark, and wrinkly. “I think I know how the rumor started,” she said. “From far away, a raisin could look like a bug.”',
                'The next day, Dot read her notes to the lunch table. “Fact: the cookies are made with flour, oats, butter, honey, eggs, raisins, and salt. Fact: nobody we know saw a cricket. Opinion: the cookies are disgusting.” She smiled. “And I tried one. My opinion is that they’re delicious.”',
                'Marcus took a bite of the cookie Dot had saved for him. “Okay,” he admitted. “They’re pretty good.”',
            ]),
            qs: [
                { q: 'Why did Dot doubt the rumor?', a: 'No one who spread it had actually seen any crickets.', w: ['She had already eaten the cookies.', 'Ms. Ferreira was her aunt.', 'The bakery was closed on Mondays.'], hint: 'Reread paragraph 4. What did Marcus admit?', sol: 'Marcus admits his cousin’s friend only “heard about it.” Dot writes: “Nobody has seen it with their own eyes.”' },
                { q: 'How did Dot check the facts?', a: 'She asked the baker for the list of ingredients.', w: ['She took a vote at the lunch table.', 'She asked Marcus’s cousin’s friend.', 'She read a review in the newspaper.'], hint: 'Reread paragraph 5.', sol: 'Dot went to the bakery and looked at the recipe card. Going to the source is a good way to check a fact.' },
                { q: 'Which statement from the story is an OPINION?', a: 'Those cookies are disgusting.', w: ['The cookies are made with flour, oats, butter, honey, eggs, raisins, and salt.', 'A sign in the window said HONEY OAT COOKIES.', 'Nobody we know saw a cricket.'], hint: 'Dot labels it herself in paragraph 8.', sol: '“Disgusting” is a judgment about taste. The ingredients, the sign, and who saw what can all be checked.' },
                { q: 'What does Dot think started the rumor?', a: 'From far away, a raisin could look like a bug.', w: ['Ms. Ferreira told people the cookies had crickets.', 'Ken played a joke on the class.', 'A cricket really fell into the cookie dough.'], hint: 'Reread paragraph 7.', sol: 'Dot sees that a small, dark, wrinkly raisin might be mistaken for a bug.' },
                { q: 'Dot thinks the cookies are delicious, and Marcus first said they were disgusting. Which is true?', a: 'Both are opinions, so neither can be proved right or wrong.', w: ['Dot is right, because she tried one.', 'Marcus is right, because he spoke first.', 'Neither—the cookies have crickets in them.'], hint: 'Can taste be measured or proved?', sol: 'How something tastes is an opinion. People can honestly disagree—even Marcus changes his mind!' },
                { q: 'The author most likely wrote this story to —', a: 'entertain readers with a mystery that also shows how to check a rumor', w: ['inform readers about how cookies are baked', 'persuade readers to eat crickets', 'list the ingredients of oat cookies'], hint: 'It has a detective, a mystery and a fun ending. What kind of writing is that?', sol: 'It is a made-up mystery story, written to entertain while showing how to separate facts from opinions and rumors.' },
                { q: 'What makes Dot a good “detective”? Use two details from the story.', open: 'Dot does not believe things until she checks them. When Marcus repeats the rumor, she asks whether anyone actually saw crickets. Then she goes to the bakery and asks for the ingredient list, and she even figures out that a raisin could look like a bug.', check: ['Names a quality, such as careful or curious', 'Uses at least two details from the story', 'Explains how the details show the quality'], lines: 3, hint: 'Look at what Dot does in paragraphs 4, 5 and 7.', sol: 'Strong answers mention asking for evidence, going to the source, and noticing the raisins.' },
            ],
        },
        {
            title: 'Abuela’s Tomato Contest',
            text: paras([
                'Every August, the Clark County Fair holds a tomato contest, and every August, my abuela enters her Big Red tomatoes. This year, she let me help.',
                'For weeks, I watered the plants every morning before it got hot. I tied the vines to wooden stakes so the heavy tomatoes wouldn’t drag on the ground. Abuela told me, “Talk to them. Plants like company.” I wasn’t sure that was true, but I talked to them anyway.',
                'On contest day, we carried our three best tomatoes to the fair in an egg carton lined with a dish towel. The judges’ table had a scale, a cutting board, and a stack of paper plates.',
                'The contest had two prizes. The Heaviest Tomato prize went to whichever tomato weighed the most on the scale. The Best Taste prize was chosen by three judges, who each took a bite and gave a score from 1 to 10.',
                'Mr. Lund’s giant yellow tomato weighed 2 pounds, 6 ounces. Ours weighed 1 pound, 14 ounces. “Numbers don’t lie,” Mr. Lund said proudly as the judge pinned a blue ribbon to his table.',
                'Then came the tasting. The first judge said our tomato was “sweet as candy” and gave it a 10. The second judge gave it a 9. The third judge, a tall man in a straw hat, said it was too sweet and gave it a 6.',
                '“How can he say that?” I whispered.',
                'Abuela patted my arm. “The scale tells a fact, <i>mija</i>. A judge’s tongue tells an opinion. He is allowed to have his.”',
                'When the scores were added up, our tomato had 25 points—two more than any other. Abuela let me hold the Best Taste ribbon all the way home.',
            ]),
            qs: [
                { q: 'How was the Heaviest Tomato prize decided?', a: 'by weighing the tomatoes on a scale', w: ['by three judges tasting them', 'by measuring them with a ruler', 'by a vote of the fair visitors'], hint: 'Reread paragraph 4.', sol: 'The heaviest tomato on the scale won. Weight is a fact anyone can check.' },
                { q: 'Why did Mr. Lund say, “Numbers don’t lie”?', a: 'His prize was decided by weight, which can be measured and proved.', w: ['He thought the judges were lying.', 'He had counted the tomatoes on his plants.', 'He wanted the narrator to learn math.'], hint: 'What decided HIS prize?', sol: 'A scale gives a number that anyone can check, so the heaviest tomato is a fact, not an opinion.' },
                { q: 'Which statement from the story is a FACT?', a: 'Ours weighed 1 pound, 14 ounces.', w: ['It was sweet as candy.', 'It was too sweet.', 'Our tomato was the tastiest one at the fair.'], hint: 'Which could be checked on the scale?', sol: 'A weight can be measured. “Sweet as candy,” “too sweet” and “tastiest” are judgments about taste.' },
                { q: 'Why does Abuela say the third judge “is allowed to have his” opinion?', a: 'Taste is an opinion, and people can honestly disagree about it.', w: ['The third judge was in charge of the fair.', 'The scale showed that the tomato was too sweet.', 'The third judge gave the highest score.'], hint: 'Reread what Abuela says in paragraph 8.', sol: 'Abuela explains that the scale tells a fact but a judge’s tongue tells an opinion—and opinions can differ.' },
                { q: 'Why did the narrator tie the vines to wooden stakes?', a: 'so the heavy tomatoes wouldn’t drag on the ground', w: ['so the plants would get more sun', 'so the judges could find them', 'so Abuela could talk to them'], hint: 'Reread paragraph 2.', sol: 'Paragraph 2 says the stakes kept the heavy tomatoes off the ground.' },
                { q: 'The author most likely wrote this story to —', a: 'entertain readers with a family story that also shows the difference between facts and opinions', w: ['persuade readers to enter the Clark County Fair', 'inform readers about how to grow tomatoes', 'explain how to use a scale'], hint: 'Who are the characters? Is the story mainly teaching gardening, or telling about a day at the fair?', sol: 'It is a story about a girl and her grandmother, written to be enjoyed. The two prizes show facts (weight) and opinions (taste).' },
                { q: 'Explain the difference between the two prizes. Use the words <b>fact</b> and <b>opinion</b>.', open: 'The Heaviest Tomato prize was decided by a fact: the scale showed which tomato weighed the most, and anyone could check it. The Best Taste prize was decided by opinions: each judge tasted the tomato and decided how much they liked it, and the judges did not all agree.', check: ['Explains that the Heaviest Tomato prize was based on a fact (weight)', 'Explains that the Best Taste prize was based on opinions (taste)', 'Uses a detail from the story'], lines: 3, hint: 'One prize used a tool. The other used people’s tongues.', sol: 'Weight can be proved with a scale; taste is a judgment, so different judges gave different scores.' },
            ],
        },
    ];

    // ════════════════════════════════════════════════════════════════════
    // PASSAGES — Bank B: nonfiction (articles, letters, ads, reviews, how-to, biography)
    // ════════════════════════════════════════════════════════════════════
    const NONFICTION = [
        {
            title: 'The Monarchs’ Long Trip',
            text: paras([
                'Every fall, millions of monarch butterflies from the eastern United States and Canada do something amazing. They fly south to the mountains of central Mexico—a trip of up to 3,000 miles. Each butterfly weighs less than a paper clip.',
                'The monarchs that make this trip are special. Monarchs born in early summer live only about two to six weeks. But the monarchs born at the end of summer can live for eight months or more. They need that extra time to fly to Mexico, rest there all winter, and start the trip back north in spring.',
                'In Mexico, the butterflies gather on fir trees high in the mountains. So many monarchs cling to the branches that the trees look orange. The cool mountain air keeps the butterflies resting quietly until spring.',
                'Monarchs need one plant more than any other: milkweed. It is the only plant monarch caterpillars eat. When fields of milkweed are mowed or paved over, monarchs have fewer places to lay their eggs. Scientists who count the butterflies each winter say their numbers have dropped a lot since the 1990s.',
                'The good news is that people can help. Many families and schools now plant milkweed in their yards and gardens. A garden full of milkweed and monarchs is the most beautiful sight of summer.',
            ]),
            qs: [
                { q: 'The author’s main purpose for writing this article is to —', a: 'inform readers about the monarch butterfly’s long trip', w: ['entertain readers with a made-up story about a butterfly', 'persuade readers to take a vacation in Mexico', 'tell readers how to raise caterpillars at home'], hint: 'What does most of the article do: tell a story, give facts, or argue?', sol: 'Almost every sentence gives facts about monarchs and their trip, so the main purpose is to inform.' },
                { q: 'Which sentence from the article is an OPINION?', a: 'A garden full of milkweed and monarchs is the most beautiful sight of summer.', w: ['It is the only plant monarch caterpillars eat.', 'Each butterfly weighs less than a paper clip.', 'Many families and schools now plant milkweed in their yards and gardens.'], hint: 'Look for a judgment word.', sol: '“Most beautiful” is a judgment. The other sentences can be checked by scientists or by looking.' },
                { q: 'Why did the author include the fact that each butterfly weighs less than a paper clip?', a: 'to help readers see how amazing it is for something so small to fly so far', w: ['to persuade readers to weigh butterflies', 'to explain how paper clips are made', 'to show that monarchs are the smallest butterflies'], hint: 'Read the sentence before it. What is surprising about a tiny animal making that trip?', sol: 'Putting “3,000 miles” next to “less than a paper clip” makes the trip seem even more amazing.' },
                { q: 'According to paragraph 2, why do late-summer monarchs live so much longer?', a: 'They need time to fly to Mexico, spend the winter, and start back north.', w: ['They eat more milkweed than other monarchs.', 'The cold air in Mexico makes them grow bigger.', 'They never lay any eggs.'], hint: 'Reread the last sentence of paragraph 2.', sol: 'The article says they “need that extra time” for the long trip and the winter rest.' },
                { q: 'What is the purpose of paragraph 5?', a: 'to suggest a way readers can help monarchs', w: ['to explain how far monarchs fly', 'to describe the fir trees in Mexico', 'to tell a funny story about a garden'], hint: 'Paragraph 5 begins, “The good news is that people can help.”', sol: 'After explaining the problem (paragraph 4), the author ends with something readers can do: plant milkweed.' },
                { q: 'Is this sentence a fact or an opinion? Explain how it could be checked: “Scientists who count the butterflies each winter say their numbers have dropped a lot since the 1990s.”', open: 'It is a fact. You could check it by looking at the scientists’ butterfly counts in a science article or on a nature website and comparing the numbers from the 1990s with today.', check: ['Says it is a fact', 'Names a way to check it (counts, records, science source)'], lines: 2, hint: 'Is it about a feeling, or about numbers that scientists recorded?', sol: 'It reports counts that scientists recorded, so it can be checked—a fact.' },
            ],
        },
        {
            title: 'Keep Our Library Open on Saturdays',
            text: np('<i>To the Editor of the Riverside Gazette:</i>') + paras([
                'Last month, the town council voted to close the Riverside Public Library on Saturdays starting in September. I am in fifth grade, and I think this is a terrible mistake.',
                'Saturday is the busiest day at our library. According to the head librarian, about 400 people visit on an average Saturday, more than on any weekday. Many of them are kids like me, who are in school when the library is open during the week.',
                'The library also hosts Saturday Story Time for little kids and a free coding club for older kids. Fifty-five kids signed up for coding club this year. If the library closes on Saturdays, these programs will end.',
                'The council says that closing on Saturdays will save money. But a library is not just a building full of books. It is the best place in town to learn something new, and it is free for everyone.',
                'Please, council members, keep the library open on Saturdays. And readers, come to the council meeting on August 12 at 7:00 p.m. to speak up!',
            ]) + np('Sincerely,<br>Nadia Rahman, Grade 5'),
            qs: [
                { q: 'What is Nadia’s main purpose for writing this letter?', a: 'to persuade the council to keep the library open on Saturdays', w: ['to inform readers about the history of the library', 'to entertain readers with a story about a library', 'to explain how a town council votes'], hint: 'What does Nadia ask for in paragraph 5?', sol: 'She gives her opinion, supports it with facts, and asks the council to act. That is persuasive writing.' },
                { q: 'Which sentence is a FACT that supports Nadia’s opinion?', a: 'About 400 people visit on an average Saturday, more than on any weekday.', w: ['I think this is a terrible mistake.', 'It is the best place in town to learn something new.', 'Please, council members, keep the library open on Saturdays.'], hint: 'Which one could be checked by counting?', sol: 'The number of visitors can be checked. The others are opinions or a request.' },
                { q: 'Which sentence is an OPINION?', a: 'It is the best place in town to learn something new.', w: ['Fifty-five kids signed up for coding club this year.', 'Last month, the town council voted to close the Riverside Public Library on Saturdays starting in September.', 'The library also hosts Saturday Story Time for little kids and a free coding club for older kids.'], hint: 'Look for a judgment word.', sol: '“Best” is a judgment. The others can be checked in records.' },
                { q: 'What does Nadia want READERS of the newspaper to do?', a: 'come to the council meeting on August 12 to speak up', w: ['visit the library on a weekday', 'join the coding club', 'vote for new council members'], hint: 'Read the last sentence of paragraph 5.', sol: 'Her call to action for readers is to come to the meeting on August 12.' },
                { q: 'How could you check the fact in paragraph 2 about Saturday visitors?', a: 'Ask the head librarian or look at the library’s visitor counts.', w: ['Ask Nadia how she feels about Saturdays.', 'Read what the council thinks of the library.', 'Take a vote of the kids in your class.'], hint: 'Who gave Nadia this number?', sol: 'The number came from the head librarian, who can show the visitor records. Feelings and votes cannot prove a fact.' },
                { q: 'In paragraph 4, why does Nadia mention that the council wants to save money?', a: 'to show the other side’s reason before she answers it', w: ['to agree that the library should close', 'to give a fact about how much books cost', 'to make readers laugh'], hint: 'What word starts the next sentence?', sol: 'She states the council’s reason, then says “But…” and answers it. This makes her argument stronger.' },
                { q: 'Nadia uses facts AND opinions. Why do you think she includes facts instead of only saying what she feels?', open: 'Facts make her letter more convincing because the council can check them. Saying “400 people visit on Saturdays” and “55 kids signed up for coding club” shows that many people would be hurt by closing, while an opinion like “it is the best place in town” is easy to disagree with.', check: ['Explains that facts can be checked and are harder to argue with', 'Gives at least one fact from the letter as an example'], lines: 3, hint: 'Think about the council. Which would change their minds more—Nadia’s feelings, or numbers?', sol: 'Facts give readers proof; opinions alone are easy to disagree with.' },
            ],
        },
        {
            title: 'Make a Pinecone Bird Feeder',
            text: paras([
                'Winter can be a hard time for birds. Snow covers many of the seeds and insects that birds eat. A pinecone feeder is a simple way to give backyard birds a snack, and it takes about 20 minutes to make.',
            ]) + np('<b>What you need:</b> a large, open pinecone; a piece of string about 2 feet long; a butter knife; ¼ cup of vegetable shortening; birdseed; a paper plate') + paras([
                'First, tie the string tightly around the top of the pinecone. Leave a long loop so you can hang it later.',
                'Next, use the butter knife to spread shortening all over the pinecone. Push it deep into the spaces between the scales.',
                'Then pour birdseed onto the paper plate. Roll the pinecone in the seeds until it is completely covered.',
                'Finally, hang your feeder from a tree branch where you can see it from a window. Within a day or two, you may see chickadees, finches, or sparrows stopping by.',
                '<b>Safety note:</b> Many recipes use peanut butter, but shortening works just as well and is safer for anyone with a peanut allergy. Wash your hands when you are finished.',
                'Watching birds visit your feeder is the most relaxing way to spend a winter morning.',
            ], 2),
            qs: [
                { q: 'The author’s main purpose for writing this is to —', a: 'inform readers how to make a bird feeder', w: ['persuade readers to buy birdseed at a certain store', 'entertain readers with a story about a bird', 'describe what birds eat in the summer'], hint: 'Look at the list and the steps. What do they help you do?', sol: 'A how-to article teaches readers the steps for doing something. That is a kind of informing.' },
                { q: 'Why did the author include a list of what you need?', a: 'so readers can gather all the supplies before they start', w: ['to persuade readers to shop at a certain store', 'to show which birds will visit the feeder', 'to make the article funnier'], hint: 'Why is it helpful to know this before step 1?', sol: 'A supply list helps readers get everything ready so they don’t have to stop partway through.' },
                { q: 'Which sentence is an OPINION?', a: 'Watching birds visit your feeder is the most relaxing way to spend a winter morning.', w: ['A pinecone feeder takes about 20 minutes to make.', 'Many recipes use peanut butter.', 'Snow covers many of the seeds and insects that birds eat.'], hint: 'Which one uses “most” + a feeling word?', sol: '“Most relaxing” is a feeling. Someone else may find sledding more relaxing!' },
                { q: 'What should you do right after you spread shortening on the pinecone?', a: 'Roll it in birdseed.', w: ['Tie the string around the top.', 'Hang it from a branch.', 'Wash your hands.'], hint: 'Find the signal words First, Next, Then, Finally.', sol: 'Next = spread shortening; Then = roll it in birdseed.' },
                { q: 'Why did the author include the safety note?', a: 'to warn readers about peanut allergies and remind them to wash their hands', w: ['to persuade readers to stop feeding birds', 'to explain how pinecones grow', 'to tell which birds like shortening best'], hint: 'What does a safety note usually do?', sol: 'The note explains why the recipe uses shortening (peanut allergies) and reminds readers to wash up.' },
                { q: 'Write one FACT from the article. Then tell how you could check it.', open: 'Fact: “It takes about 20 minutes to make.” I could check it by timing myself with a clock while I make one.', check: ['Copies or restates a fact from the article (not the opinion in the last paragraph)', 'Names a real way to check it (time it, look it up, watch, measure)'], lines: 2, hint: 'Numbers and steps are good places to find facts.', sol: 'Many facts work: the 20 minutes, the 2-foot string, the birds that may visit (watch the feeder), the peanut allergy note.' },
            ],
        },
        {
            title: 'Garrett Morgan: An Inventor Who Kept People Safe',
            text: paras([
                'Garrett Morgan was born in Paris, Kentucky, in 1877. His parents had been enslaved before the Civil War. Morgan went to school only through the elementary grades, but he never stopped learning. As a teenager, he moved north to Ohio to find work.',
                'In Cleveland, Morgan got a job repairing sewing machines. He was curious about how machines worked, and soon he opened his own repair shop. Later he started other businesses too.',
                'In 1914, Morgan received a patent for a “safety hood.” It was a hood with a long tube that let a person breathe in places full of smoke. In 1916, an explosion trapped workers in a tunnel being dug under Lake Erie. Morgan and his brother put on safety hoods, went into the smoky tunnel, and carried men out.',
                'Morgan also saw a crash between a car and a horse-drawn carriage at a busy corner. At the time, many traffic signals had only two signals: stop and go. Morgan invented a signal with a third position that stopped traffic in every direction, giving the intersection time to clear. He received a patent for it in 1923.',
                'Garrett Morgan died in 1963. He was one of the most important inventors in American history, because his ideas have helped keep millions of people safe.',
            ]),
            qs: [
                { q: 'The author most likely wrote this passage to —', a: 'inform readers about Garrett Morgan’s life and inventions', w: ['entertain readers with a made-up adventure in a tunnel', 'persuade readers to become inventors', 'explain how to build a traffic signal'], hint: 'Is this about a real person? What does most of it give you?', sol: 'It is a short biography full of dates and real events. Its main purpose is to inform.' },
                { q: 'Which sentence is the author’s OPINION?', a: 'He was one of the most important inventors in American history.', w: ['Garrett Morgan was born in Paris, Kentucky, in 1877.', 'He received a patent for it in 1923.', 'Garrett Morgan died in 1963.'], hint: 'Which sentence uses a judgment word? Check the last paragraph.', sol: '“Most important” is a judgment people could argue about. Birth year, patent year and the year he died can be checked.' },
                { q: 'What gave Morgan the idea for his traffic signal?', a: 'He saw a crash between a car and a horse-drawn carriage.', w: ['He was trapped in a tunnel under Lake Erie.', 'He repaired a broken sewing machine.', 'His brother asked him to invent one.'], hint: 'Reread the first sentence of paragraph 4.', sol: 'Paragraph 4 says he saw the crash at a busy corner. The tunnel was about the safety hood.' },
                { q: 'Why did the author include the tunnel rescue in paragraph 3?', a: 'to show that Morgan’s safety hood really worked and saved lives', w: ['to entertain readers with a scary story', 'to explain how tunnels are dug', 'to persuade readers to visit Lake Erie'], hint: 'What invention is paragraph 3 about? What does the rescue prove?', sol: 'The rescue is evidence that the safety hood worked in a real emergency.' },
                { q: 'How could a reader check that Morgan received a patent in 1923?', a: 'Look it up in government patent records or a reliable encyclopedia.', w: ['Ask a friend if they think it is true.', 'Count the traffic lights in town.', 'Reread the author’s opinion in paragraph 5.'], hint: 'Where are facts about patents recorded?', sol: 'Patents are official records. Opinions and friends’ beliefs cannot prove a date.' },
                { q: 'The author gives an opinion in paragraph 5. Do the facts in the article support it? Explain using at least one fact.', open: 'Yes. The author says Morgan was one of the most important inventors because his ideas kept people safe. The facts support this: his safety hood was used to carry trapped workers out of a smoky tunnel in 1916, and his 1923 traffic signal helped stop crashes at busy corners.', check: ['States whether the facts support the opinion', 'Uses at least one fact from the article (the hood, the rescue, or the signal)', 'Explains how that fact connects to keeping people safe'], lines: 3, hint: 'The opinion says his ideas “kept millions of people safe.” Which facts show safety?', sol: 'Strong answers use the safety hood rescue and the traffic signal as evidence.' },
            ],
        },
        {
            title: 'Introducing the ZoomBoard 3000!',
            text: paras([
                'Are you tired of boring old scooters? Then get ready for the ride of your life—the ZoomBoard 3000!',
                'The ZoomBoard 3000 is the coolest skateboard ever made. Its deck is 31 inches long and made of seven layers of maple wood. The wheels light up in six different colors when they spin. The whole board weighs just 7 pounds, so it is easy to carry.',
                '<i>“It’s awesome! All my friends want one now!”</i> —Jake, age 11',
                'Kids everywhere agree: once you ride a ZoomBoard, you’ll never want to ride anything else. Every board comes with a one-year warranty. If it breaks, we fix it free.',
                'Only $89.99! Ask a parent to order yours today at your local Sports Barn store. Don’t be the only kid on your block without one!',
                '<i>Helmet and pads sold separately. Always wear a helmet when you ride.</i>',
            ]),
            qs: [
                { q: 'What is the main purpose of this ad?', a: 'to persuade readers to buy the ZoomBoard 3000', w: ['to inform readers about the history of skateboards', 'to entertain readers with a story about Jake', 'to teach readers how to skateboard'], hint: 'Ads have one big goal. What does this one ask you to do?', sol: 'An ad tries to get you to buy something. This one ends with “order yours today.”' },
                { q: 'Which sentence from the ad is a FACT?', a: 'Its deck is 31 inches long and made of seven layers of maple wood.', w: ['The ZoomBoard 3000 is the coolest skateboard ever made.', 'Once you ride a ZoomBoard, you’ll never want to ride anything else.', 'It’s awesome!'], hint: 'Which one could you check with a tape measure?', sol: 'You could measure the deck and count the layers. The others are opinions.' },
                { q: 'Why does the ad include Jake’s words?', a: 'to make readers think other kids love the board, so they will want one too', w: ['to give facts about how the board is built', 'to tell readers where to buy the board', 'to warn readers to wear a helmet'], hint: 'Are Jake’s words facts or feelings? How might they make you feel?', sol: 'Jake’s words are opinions from a happy customer. Ads use them to make you want the product.' },
                { q: 'The ad says, “Kids everywhere agree.” What is the problem with this claim?', a: 'It sounds like a fact, but the ad gives no proof that kids everywhere agree.', w: ['It is a fact that the ad proves with numbers.', 'It tells the price of the board.', 'It is a safety warning.'], hint: 'Did the ad ask kids everywhere? Is there any evidence?', sol: 'Ads often state opinions as if they were facts. Nothing in the ad proves what “kids everywhere” think.' },
                { q: 'Why did the writer include “Don’t be the only kid on your block without one!”?', a: 'to make readers worry about being left out so they will buy the board', w: ['to tell a fact about the neighborhood', 'to explain how to ride the board', 'to describe what the board looks like'], hint: 'How is that sentence supposed to make you feel?', sol: 'It plays on the fear of being left out—a common persuasion trick in ads.' },
                { q: 'Would you buy the ZoomBoard 3000 based on this ad? Use one FACT and one OPINION from the ad in your answer.', open: 'I might, but I would want more proof. A fact I like is that every board comes with a one-year warranty, so they will fix it if it breaks. But “the coolest skateboard ever made” is just an opinion, so I would want to read reviews or try one first.', check: ['Answers yes, no, or maybe', 'Uses one fact from the ad (size, weight, lights, warranty, price)', 'Uses one opinion from the ad and shows it is only an opinion'], lines: 3, hint: 'Facts in the ad: size, wood, lights, weight, warranty, price. Opinions: coolest, awesome, never want anything else.', sol: 'Any decision works if it uses a fact and recognizes an opinion.' },
            ],
        },
        {
            title: 'Why Do Cats Purr?',
            text: paras([
                'Pet a happy cat, and you will probably hear a soft, rumbling purr. But how do cats make that sound, and why do they do it?',
                'Scientists have learned that a cat purrs using muscles in its voice box. The muscles open and close a small space very quickly—about 25 to 150 times every second. Air rushing past makes the purring sound. A cat can purr while breathing in and while breathing out, which is why the sound seems to go on without stopping.',
                'Cats purr when they are content, such as when they are curled up in a lap. But cats also purr when they are hurt, frightened, or sick. Mother cats purr to their kittens, and kittens begin to purr when they are only a few days old.',
                'Because cats purr in so many situations, scientists think the purr may have more than one job. It might be a way to say “I’m okay,” or a way to ask for care. Some scientists even wonder whether purring helps cats heal, but this has not been proven.',
                'Not all cats purr the same way. Lions and tigers can roar, but they cannot purr the way house cats do. House cats, bobcats, and cheetahs can purr, but they cannot roar.',
                'Cats are the most fascinating pets a family could have.',
            ]),
            qs: [
                { q: 'The author’s main purpose for writing this article is to —', a: 'inform readers about how and why cats purr', w: ['tell a funny story about a cat named Whiskers', 'persuade readers to adopt a cat', 'compare cats and dogs as pets'], hint: 'What does almost every paragraph give you?', sol: 'Paragraphs 1–5 explain facts from scientists. One opinion at the end doesn’t change the main purpose: to inform.' },
                { q: 'Which sentence is an OPINION?', a: 'Cats are the most fascinating pets a family could have.', w: ['Kittens begin to purr when they are only a few days old.', 'House cats, bobcats, and cheetahs can purr, but they cannot roar.', 'Cats also purr when they are hurt, frightened, or sick.'], hint: 'Which one is a judgment?', sol: '“Most fascinating” is a judgment. The others report what scientists have observed.' },
                { q: 'The author says the idea that purring helps cats heal “has not been proven.” This means the idea is —', a: 'something scientists have not yet shown to be true', w: ['a fact that everyone agrees on', 'an opinion about which cats are best', 'something the author made up for fun'], hint: 'What does “proven” mean?', sol: 'It is an idea scientists are still testing—not yet a proven fact, but not a judgment either.' },
                { q: 'According to paragraph 2, why does a purr seem to go on without stopping?', a: 'Cats can purr while breathing in and while breathing out.', w: ['Cats hold their breath when they purr.', 'The muscles move only once a second.', 'Cats purr only when they are asleep.'], hint: 'Reread the last sentence of paragraph 2.', sol: 'Because a cat purrs in both directions of breathing, there is no break in the sound.' },
                { q: 'Why did the author include paragraph 5?', a: 'to show that not every kind of cat purrs the same way', w: ['to persuade readers to visit a zoo', 'to explain how cats heal', 'to tell a story about a lion'], hint: 'What new fact does paragraph 5 add?', sol: 'Paragraph 5 adds an interesting fact: big roaring cats can’t purr like house cats.' },
                { q: 'Why is “Cats purr when they are content” a fact, but “Cats are the most fascinating pets” an opinion?', open: '“Cats purr when they are content” can be proved by watching cats and by what scientists have observed. “The most fascinating pets” is a judgment—someone else may find dogs or fish more fascinating, and there is no way to prove it.', check: ['Explains that the first can be checked or observed', 'Explains that the second is a judgment people can disagree about', 'Points to the judgment words “most fascinating”'], lines: 3, hint: 'Could you prove each one by watching or reading science? Could people disagree?', sol: 'Facts can be observed and checked; opinions use judgment words and people can disagree.' },
            ],
        },
        {
            title: 'Recess Should Come Before Lunch',
            text: np('<i>From</i> The Oak Hill Owl, <i>our student newspaper. By Owen Park, Grade 6</i>') + paras([
                'At Oak Hill School, we eat lunch first and go out to recess after. I think we should switch the order. Here’s why.',
                'Right now, many students rush through lunch so they can get outside sooner. Last month, our Green Team weighed the food thrown away at lunch for one week. It added up to 210 pounds. That is a lot of wasted food.',
                'Last spring, our sister school, Maple Ridge, tried recess before lunch for six weeks. Their lunch staff reported that students threw away about one-third less food. Students also came to lunch already hungry from playing, and the cafeteria was calmer.',
                'Some teachers worry that kids will come inside too excited to eat. That is a fair point. But Maple Ridge solved it by giving students five quiet minutes to wash hands and line up before lunch.',
                'Recess before lunch is the smartest change our school could make this year. I hope Principal Diaz will try it for one month and see the results. Students, if you agree, sign the petition in the library by Friday.',
            ]),
            qs: [
                { q: 'What is Owen’s main purpose for writing this article?', a: 'to persuade readers that recess should come before lunch', w: ['to inform readers about what the cafeteria serves', 'to entertain readers with a story about recess', 'to explain how the Green Team weighs food'], hint: 'Look at the title and the first paragraph.', sol: 'Owen says “I think we should switch the order” and gives reasons. That is persuasive writing.' },
                { q: 'Which detail is a FACT that supports Owen’s opinion?', a: 'The food thrown away at lunch in one week added up to 210 pounds.', w: ['Recess before lunch is the smartest change our school could make.', 'I think we should switch the order.', 'That is a fair point.'], hint: 'Which one was measured?', sol: 'The Green Team weighed the food, so the 210 pounds can be checked. The others are opinions.' },
                { q: 'Which sentence is an OPINION?', a: 'Recess before lunch is the smartest change our school could make this year.', w: ['Last spring, our sister school, Maple Ridge, tried recess before lunch for six weeks.', 'At Oak Hill School, we eat lunch first and go out to recess after.', 'Their lunch staff reported that students threw away about one-third less food.'], hint: 'Look for “smartest.”', sol: '“Smartest” is a judgment. The others are events and reports that can be checked.' },
                { q: 'Why does Owen mention what some teachers worry about in paragraph 4?', a: 'to show he has thought about the other side and has an answer to it', w: ['to agree that recess should stay after lunch', 'to inform readers about what teachers eat', 'to entertain readers with a joke'], hint: 'What word starts the sentence after the worry?', sol: 'He admits the worry (“That is a fair point”), then answers it with “But…”. Answering the other side makes his argument stronger.' },
                { q: 'What does Owen want STUDENTS to do?', a: 'sign the petition in the library by Friday', w: ['eat their lunch faster', 'join the Green Team', 'visit Maple Ridge School'], hint: 'Read the last sentence.', sol: 'The call to action for students is to sign the petition by Friday.' },
                { q: 'Do you think Owen’s facts support his opinion well? Explain using one fact from the article.', open: 'Yes. Owen says recess before lunch would cut down on wasted food. His fact that Maple Ridge students threw away about one-third less food when they tried it shows the change really worked at another school.', check: ['Gives a clear yes or no', 'Uses one fact from the article (210 pounds, one-third less, six weeks, calmer cafeteria)', 'Explains how the fact connects to Owen’s opinion'], lines: 3, hint: 'Which facts are about wasted food? Which school tried the idea?', sol: 'The Maple Ridge results and the 210 pounds are Owen’s strongest facts.' },
            ],
        },
        {
            title: 'Book Review: The Secret of Whistler’s Cove',
            text: paras([
                '<i>The Secret of Whistler’s Cove</i> by Rosa Delgado is a 212-page mystery for readers ages 8 to 12. It came out last spring.',
                'The story follows twins Ana and Luis, who spend the summer at their aunt’s lighthouse on the coast of Maine. On their first night, they hear a strange whistling sound coming from a sea cave. The next morning, their aunt’s old map goes missing.',
                'I could not put this book down. The chapters are short, and almost every one ends with a surprise that made me gasp. Ana is the bravest, funniest character I have met in a book this year.',
                'The book is not perfect. The middle drags a little, when the twins spend three chapters searching the same beach. Some readers may also figure out the ending early.',
                'Still, this is one of the best mysteries for kids I have ever read. If you like puzzles, beaches, and brave heroes, borrow it from your library this weekend. I give it four stars out of five.',
            ]),
            qs: [
                { q: 'What is the main purpose of this review?', a: 'to tell readers what the reviewer thinks of the book and convince them to read it', w: ['to tell the whole story, including the ending', 'to inform readers about lighthouses in Maine', 'to entertain readers with a poem about the sea'], hint: 'A review shares the writer’s judgment. What does the last paragraph ask you to do?', sol: 'Reviews give an opinion and back it up. This one ends by telling readers to borrow the book.' },
                { q: 'Which sentence from the review is a FACT?', a: 'The Secret of Whistler’s Cove by Rosa Delgado is a 212-page mystery for readers ages 8 to 12.', w: ['I could not put this book down.', 'Ana is the bravest, funniest character I have met in a book this year.', 'This is one of the best mysteries for kids I have ever read.'], hint: 'Which could you check by looking at the book itself?', sol: 'The author, the page count and the age range can be checked. The others are the reviewer’s feelings.' },
                { q: 'Why did the reviewer include paragraph 4?', a: 'to be fair by pointing out the book’s weak spots too', w: ['to persuade readers not to read the book', 'to tell how the mystery ends', 'to give facts about the author’s life'], hint: 'Paragraph 4 begins, “The book is not perfect.”', sol: 'Mentioning weak spots makes the review honest and more believable. The reviewer still recommends the book.' },
                { q: 'Which paragraph mostly gives facts about the story without the reviewer’s opinions?', fixed: ['paragraph 2', 'paragraph 3', 'paragraph 4', 'paragraph 5'], a: 'paragraph 2', hint: 'Find the paragraph with no words like best, bravest, drags or perfect.', sol: 'Paragraph 2 tells what happens in the book. Paragraphs 3–5 are full of the reviewer’s judgments.' },
                { q: '“The middle drags a little.” What does <i>drags</i> mean here?', a: 'moves too slowly', w: ['is pulled along the ground', 'is very exciting', 'is too short'], hint: 'Read the rest of the sentence: the twins spend three chapters searching the same beach.', sol: 'Three chapters on the same search feels slow. Here “drags” means the story moves too slowly.' },
                { q: 'Write one fact and one opinion from the review, and tell how you know which is which.', open: 'Fact: “It came out last spring.” You could check the date printed in the book. Opinion: “Ana is the bravest, funniest character I have met in a book this year.” “Bravest” and “funniest” are the reviewer’s judgments, and another reader might disagree.', check: ['Copies one fact', 'Copies one opinion', 'Explains how each can or can’t be checked'], lines: 3, hint: 'Paragraphs 1 and 2 have facts. Paragraphs 3 and 5 have opinions.', sol: 'Facts can be checked in the book; opinions are judgments the reviewer makes.' },
            ],
        },
        {
            title: 'The Mystery of Brain Freeze',
            text: paras([
                'You take a big, happy bite of ice cream on a hot day. Suddenly—ouch! A sharp pain shoots across your forehead. You have just had a “brain freeze.” Doctors call it an ice-cream headache.',
                'Brain freeze does not actually freeze your brain. It starts in the roof of your mouth. When something very cold touches it, the tiny blood vessels there quickly shrink and then swell up again. Nerves sense this sudden change and send a pain message to your brain.',
                'Here is the strange part. The nerve that carries the message also carries feelings from your forehead. So your brain gets mixed up and feels the pain in your forehead instead of in your mouth.',
                'The good news is that brain freeze is harmless, and it usually goes away in less than a minute. To make it stop faster, press your tongue against the roof of your mouth or sip something warm. Best of all, eat cold treats slowly.',
                'Brain freeze may hurt, but it is the funniest kind of headache there is—just look at the face of someone who has one!',
            ]),
            qs: [
                { q: 'The author’s main purpose for writing this article is to —', a: 'inform readers about what causes brain freeze', w: ['entertain readers with a made-up story about an ice-cream shop', 'persuade readers never to eat ice cream', 'compare different flavors of ice cream'], hint: 'The beginning and ending are playful, but what do paragraphs 2–4 do?', sol: 'Most of the article explains the science of brain freeze. The jokes are there to keep you reading, but the MAIN purpose is to inform.' },
                { q: 'Why did the author begin with “You take a big, happy bite of ice cream on a hot day”?', a: 'to hook readers by putting them in a moment they know', w: ['to persuade readers to buy ice cream', 'to give a scientific fact about ice cream', 'to tell the ending of the article first'], hint: 'How does the first paragraph make you feel? Does it make you want to keep reading?', sol: 'Starting with a familiar moment grabs readers’ attention before the facts begin.' },
                { q: 'Which sentence is an OPINION?', a: 'It is the funniest kind of headache there is.', w: ['Brain freeze does not actually freeze your brain.', 'Brain freeze usually goes away in less than a minute.', 'Doctors call it an ice-cream headache.'], hint: 'Which one uses a judgment word?', sol: '“Funniest” is a judgment. The others can be checked with doctors or science books.' },
                { q: 'According to the article, why do you feel brain freeze in your forehead?', a: 'The nerve that carries the pain message also carries feelings from the forehead, so the brain gets mixed up.', w: ['The ice cream travels up into your forehead.', 'Your brain actually freezes.', 'Cold air from your mouth goes into your nose.'], hint: 'Reread paragraph 3.', sol: 'Paragraph 3 explains that the shared nerve makes the brain “feel” the pain in the wrong place.' },
                { q: 'Which is a piece of advice from the article?', a: 'Press your tongue against the roof of your mouth.', w: ['Eat ice cream as fast as you can.', 'Hold an ice cube against your forehead.', 'Drink a glass of ice water.'], hint: 'Reread paragraph 4.', sol: 'Paragraph 4 says to press your tongue to the roof of your mouth or sip something warm—and to eat slowly.' },
                { q: 'The author uses a playful beginning and ending. Explain why the article’s MAIN purpose is still to inform, not to entertain.', open: 'The beginning and ending are funny, but most of the article explains facts: that brain freeze starts in the roof of the mouth, that blood vessels shrink and swell, and that a nerve sends the pain to the forehead. Those facts teach readers, so the main purpose is to inform.', check: ['Says the main purpose is to inform', 'Gives at least one fact the article teaches', 'Explains that the jokes only grab attention'], lines: 3, hint: 'Count how many paragraphs give science facts.', sol: 'Writers often entertain a little to keep readers interested; the main purpose is what most of the text does.' },
            ],
        },
        {
            title: 'The Secret Life of Sloths',
            text: paras([
                'High in the rain forests of Central and South America, a furry animal hangs upside down from a branch, barely moving. It is a sloth, and moving slowly is its secret to staying alive.',
                'Sloths spend almost their whole lives in trees. They eat, sleep, and even give birth while hanging from branches. Their long, curved claws work like hooks, so they can hang for hours without using much energy.',
                'Why are sloths so slow? They eat mostly leaves, which do not give them much energy. To save energy, a sloth’s whole body works slowly. Digesting one meal can take a sloth weeks! On the ground, sloths are clumsy, so most climb down only about once a week—to go to the bathroom.',
                'Being slow has surprising benefits. Tiny green plants called algae grow in a sloth’s fur and help it blend in with the leaves. Harpy eagles and jaguars, which hunt by spotting movement, often pass right by a sloth that hardly moves.',
                'Sloths have another surprise: they are good swimmers. They can paddle across rivers, and they can hold their breath underwater for up to 40 minutes.',
                'There are two main kinds of sloths: two-toed sloths and three-toed sloths. Both kinds actually have three toes on their back feet. The names come from the number of claws on their front feet.',
                'Sloths may be slow, but they are the most lovable animals in the rain forest.',
            ]),
            qs: [
                { q: 'The author’s main purpose for writing this article is to —', a: 'inform readers about how sloths live', w: ['tell a funny made-up story about a sloth named Sid', 'persuade readers to adopt a pet sloth', 'compare sloths with monkeys'], hint: 'What do paragraphs 1–6 mostly give you?', sol: 'Six paragraphs of facts about sloths: the main purpose is to inform. One opinion at the end doesn’t change that.' },
                { q: 'Which sentence is an OPINION?', a: 'Sloths may be slow, but they are the most lovable animals in the rain forest.', w: ['They can hold their breath underwater for up to 40 minutes.', 'They eat mostly leaves, which do not give them much energy.', 'Both kinds actually have three toes on their back feet.'], hint: 'Look for a judgment word.', sol: '“Most lovable” is a judgment. The other sentences can be checked by scientists.' },
                { q: 'Why did the author include the detail about algae in paragraph 4?', a: 'to show one way that being slow and still helps sloths stay safe', w: ['to persuade readers to grow algae', 'to describe what sloths eat', 'to show that sloths are dirty animals'], hint: 'Read the first sentence of paragraph 4: “Being slow has surprising benefits.”', sol: 'Green algae help a slow sloth blend in, so hunters that watch for movement miss it.' },
                { q: 'According to paragraph 3, why do sloths move so slowly?', a: 'Their leafy food gives them little energy, so their bodies save energy.', w: ['Their claws are too heavy to lift.', 'They are always tired from swimming.', 'They are afraid of the ground.'], hint: 'Paragraph 3 asks “Why are sloths so slow?” Read the answer.', sol: 'Leaves give little energy, so a sloth’s body works slowly to save it.' },
                { q: 'How could a reader check the fact that sloths can hold their breath for up to 40 minutes?', a: 'Look it up in a science book or on a zoo’s website about sloths.', w: ['Ask friends whether they like sloths.', 'Watch a sloth for one minute.', 'Read the author’s opinion in paragraph 7.'], hint: 'Where do scientists share what they have measured?', sol: 'Science books and zoo websites report what scientists have observed. Feelings and opinions can’t prove a fact.' },
                { q: 'Why did the author include paragraph 6?', a: 'to clear up a surprising fact about the names of the two kinds of sloths', w: ['to persuade readers that three-toed sloths are better', 'to tell a story about a sloth’s family', 'to explain how sloths swim'], hint: 'What is surprising about the names?', sol: 'The names sound like they count toes, but they really count front claws. The author explains a common mix-up.' },
                { q: 'Explain why the author’s main purpose is to inform. Use two facts from the article.', open: 'Most of the article teaches facts. For example, it says sloths eat mostly leaves, which do not give them much energy, and that algae grow in their fur and help them blend in. These facts teach readers about sloths, so the main purpose is to inform.', check: ['Says the main purpose is to inform', 'Gives two facts from the article', 'Explains that the facts teach the reader'], lines: 3, hint: 'Choose two facts from different paragraphs.', sol: 'Any two facts from paragraphs 1–6 can support the answer.' },
            ],
        },
        {
            title: 'Vote for Ana Ruiz!',
            text: np('<i>A speech given to the fifth grade at Brookside School</i>') + paras([
                'Good morning, fifth graders! My name is Ana Ruiz, and I want to be your class president.',
                'Last year, I was the class treasurer. I helped run three bake sales, and together we raised $642 for our field trip to the science center. I also started the Recess Equipment Club, which now has 15 members who check out balls and jump ropes every day.',
                'If I am elected, I have three goals. First, I will ask the principal for a suggestion box outside the library, so every student has a voice. Second, I will organize a used-book swap in the spring. Third, I will work to get new basketball nets, because the old ones are torn.',
                'Some people say a class president can’t really change anything. I disagree. Last year, after students wrote letters to the principal, the broken water fountain on the second floor was fixed in two weeks. When students work together, things happen.',
                'I think I would be the best president our class has ever had. I am a good listener, and I always keep my promises.',
                'So on Friday, when you fill out your ballot, please vote for Ana Ruiz—the president who gets things done!',
            ]),
            qs: [
                { q: 'What is the main purpose of Ana’s speech?', a: 'to persuade classmates to vote for her', w: ['to inform classmates about how bake sales work', 'to entertain classmates with funny stories', 'to explain why the basketball nets are torn'], hint: 'Read the last paragraph.', sol: 'Ana asks the class to “vote for Ana Ruiz.” A speech that asks for votes is persuasive.' },
                { q: 'Which sentence is a FACT that supports Ana’s opinion that she should be president?', a: 'Together we raised $642 for our field trip to the science center.', w: ['I think I would be the best president our class has ever had.', 'I am a good listener, and I always keep my promises.', 'Vote for Ana Ruiz—the president who gets things done!'], hint: 'Which one could be checked in the bake sale records?', sol: 'The amount raised can be checked. The others are opinions or claims that can’t be proved.' },
                { q: 'Which sentence is an OPINION?', a: 'I think I would be the best president our class has ever had.', w: ['Last year, I was the class treasurer.', 'The Recess Equipment Club now has 15 members.', 'The broken water fountain on the second floor was fixed in two weeks.'], hint: 'Look for “I think” and “best.”', sol: '“I think” and “best” signal an opinion. The other sentences can be checked.' },
                { q: 'Why does Ana tell about the water fountain in paragraph 4?', a: 'to answer people who say a class president can’t change anything', w: ['to complain that the fountain is still broken', 'to inform listeners about how fountains work', 'to make listeners laugh'], hint: 'Read the first two sentences of paragraph 4.', sol: 'She states the other side (“can’t really change anything”), says “I disagree,” and gives the fountain as proof.' },
                { q: 'What does Ana want her listeners to do?', a: 'vote for her on Friday', w: ['join the Recess Equipment Club', 'write letters about the water fountain', 'bring books to the swap'], hint: 'Find her call to action.', sol: 'Her last sentence asks them to vote for her when they fill out their ballots on Friday.' },
                { q: 'How could a classmate check Ana’s claim that the bake sales raised $642?', a: 'Ask the teacher who kept the bake sale records.', w: ['Ask Ana’s best friend how she feels about Ana.', 'Count the basketball nets.', 'Take a vote at recess.'], hint: 'Who would have written the money down?', sol: 'Records kept by the teacher can prove an amount of money. Feelings and votes cannot.' },
                { q: 'Ana says, “I always keep my promises.” Is this a fact you can check, or a claim you have to trust? Explain.', open: 'It is a claim you have to trust. No one can check every promise Ana has ever made, and “always” is very hard to prove. Her facts, like raising $642 and starting a club with 15 members, are better evidence because they can be checked.', check: ['Says it is a claim or opinion that can’t easily be proved', 'Explains why (no way to check every promise; “always”)', 'Compares it with a fact from the speech that CAN be checked'], lines: 3, hint: 'Could anyone check every promise Ana has ever made?', sol: 'Claims about a person’s character are hard to prove; facts like amounts and dates can be checked.' },
            ],
        },
        {
            title: 'Fourth Graders Build a Little Free Library',
            text: paras([
                'MAPLEWOOD — A new wooden box on a post outside Maplewood Elementary is drawing a crowd. The box, painted bright blue with yellow stars, is a “little free library,” and it was built by Ms. Tran’s fourth-grade class.',
                'The idea is simple: anyone can take a book, and anyone can leave a book. There are no library cards and no due dates.',
                'The class spent six weeks on the project. Students measured and cut the wood with help from a parent volunteer, a carpenter named Mr. Daniels. They painted the box during indoor recess. A local hardware store donated the paint and the post.',
                'Since the library opened on April 3, students have counted more than 150 books taken and about 170 books left. “We were worried it would be empty,” said student Kayla Brooks, age 10. “Instead, it keeps filling up.”',
                'Principal Gomez called the project “the best thing to happen at this school all year.” Neighbors seem to agree. One family has left a basket of picture books every Saturday.',
                'The class plans to build a second box for the town park this fall. Anyone who wants to donate books can drop them in the box at any time.',
            ]),
            qs: [
                { q: 'What is the main purpose of this news article?', a: 'to inform readers about the class’s little free library', w: ['to persuade readers to become carpenters', 'to entertain readers with a made-up story about talking books', 'to compare two different libraries'], hint: 'A news article reports what happened: who, what, when, where, why.', sol: 'The article reports real facts about the project—who built it, how, when it opened, and how it is used.' },
                { q: 'Which words from the article express an OPINION?', a: '“the best thing to happen at this school all year”', w: ['The class spent six weeks on the project.', 'A local hardware store donated the paint and the post.', 'students have counted more than 150 books taken'], hint: 'Look for a judgment word like best.', sol: '“Best” is Principal Gomez’s judgment. The other choices can be checked.' },
                { q: 'Why did the reporter include Kayla Brooks’s words?', a: 'to show how a student felt about the library’s success', w: ['to give the number of books taken', 'to persuade readers to move to Maplewood', 'to explain how to cut wood'], hint: 'What does Kayla say they were worried about? What happened instead?', sol: 'Quotes let readers hear from real people. Kayla shows the class’s surprise that the box keeps filling up.' },
                { q: 'According to the article, how is a little free library different from a regular library?', a: 'There are no library cards and no due dates.', w: ['It has only picture books.', 'It is open only on Saturdays.', 'It is run by a carpenter.'], hint: 'Reread paragraph 2.', sol: 'Paragraph 2 says anyone can take or leave a book, with no cards and no due dates.' },
                { q: 'How could someone check the fact that the library opened on April 3?', a: 'Ask Ms. Tran or look in the school newsletter.', w: ['Ask the neighbors whether they like it.', 'Count the books in the box today.', 'Read Principal Gomez’s opinion.'], hint: 'Who would know the date for sure, or where would it be written down?', sol: 'The teacher or a school record can confirm a date. Liking the library or counting today’s books can’t.' },
                { q: 'Which detail supports the idea that “Neighbors seem to agree”?', a: 'One family has left a basket of picture books every Saturday.', w: ['The box is painted bright blue with yellow stars.', 'The class spent six weeks on the project.', 'The class plans to build a second box this fall.'], hint: 'Which detail shows neighbors using and supporting the library?', sol: 'A family giving books every week shows that neighbors value the library.' },
                { q: 'Principal Gomez’s words are an opinion. Is it a FACT that the principal said them? Explain the difference.', open: 'Yes, it is a fact that Principal Gomez said those words—a reporter heard them, and you could ask the principal. But what he said, that the library is “the best thing to happen at this school all year,” is his opinion, because “best” is a judgment other people might not share.', check: ['Says it is a fact that he said the words', 'Explains that the words themselves are an opinion', 'Points to the judgment word “best”'], lines: 3, hint: 'Think about two things: did he say it? And is what he said provable?', sol: 'A quotation can report an opinion. That someone said it is a fact; what they said may be an opinion.' },
            ],
        },
    ];

    // ── Topic tags: the sheet builder keeps two items about the same thing off one sheet ──
    const KEYS = ['spider', 'Pacific', 'Everest', 'Lincoln', 'Ferris', 'enguin', 'Saturn', 'Chicago', 'Mars', 'whale', 'Whale', 'frog', 'Frog', 'bat', 'Bat', 'owl', 'Owl', 'giraffe', 'Giraffe', 'pizza', 'Pizza', 'Grand Canyon', 'Wright'];
    const topicOf = s => { const k = KEYS.find(w => new RegExp('\\b' + w).test(s)); return k ? 'k-' + k.toLowerCase() : undefined; };

    LA.register({
        course: 'reading',
        id: 10,
        goals: [
            'Decide <b>why an author wrote</b> something: to <b>persuade</b>, to <b>inform</b>, or to <b>entertain</b> (PIE).',
            'Explain <b>why an author included</b> a detail, a quote, a warning, or an ending.',
            'Tell a <b>fact</b> (can be proved) from an <b>opinion</b> (what someone thinks or feels).',
            'Spot <b>opinion signal words</b>, and know that a false statement is a <b>wrong fact</b>, not an opinion.',
            'Judge persuasive writing: does the author support opinions with facts?',
        ],
        reminder: 'Author’s purpose = PIE: Persuade (do or believe something), Inform (teach facts), Entertain (story, poem, joke). A FACT can be proved; an OPINION tells what someone thinks or feels (best, should, beautiful, I think).',
        tutorial: [
            {
                h: 'Why did the author write this? Think PIE',
                html: `<p>Every author has a reason for writing. That reason is called the <b>author’s purpose</b>. Most writing has one of three big purposes. An easy way to remember them is <b>PIE</b>:</p>
                    <table><tr><th>Purpose</th><th>The author wants to…</th><th>You often find it in…</th><th>Clues</th></tr>
                    <tr><td><b>P</b>ersuade</td><td>get you to <b>do</b> or <b>believe</b> something</td><td>ads, letters to the editor, speeches, reviews, posters</td><td>should, must, best, please, “Vote for…”, “Buy…”, “Join…”</td></tr>
                    <tr><td><b>I</b>nform</td><td><b>teach</b> you facts or explain how to do something</td><td>science and history articles, biographies, how-to directions, news</td><td>facts, numbers, dates, steps, headings, diagrams</td></tr>
                    <tr><td><b>E</b>ntertain</td><td>give you something to <b>enjoy</b></td><td>stories, poems, jokes, comics, plays, fables</td><td>characters, a problem, made-up events, rhyme, humor</td></tr></table>
                    <div class="la-key">Ask yourself: <b>What does the author want ME to do or think after reading?</b> Agree and act → persuade. Know something new → inform. Enjoy it → entertain.</div>
                    <div class="la-tip"><b>Title test:</b> titles often give the purpose away. “How Volcanoes Form” (inform), “Why Our School Needs a Garden” (persuade), “The Dragon Who Was Afraid of the Dark” (entertain).</div>`,
            },
            {
                h: 'Finding the MAIN purpose',
                html: `<p>Many texts do more than one thing. A science article may start with a joke. A story may teach a lesson. An ad may give a few facts. So ask: <b>what does MOST of the text do?</b></p>
                    <ul><li>An article on brain freeze that opens with a funny moment but spends four paragraphs explaining nerves → <b>inform</b>.</li>
                    <li>A fable with talking animals that ends with a moral → <b>entertain</b> (and teach a lesson).</li>
                    <li>A letter with lots of facts that ends “Please keep the library open!” → <b>persuade</b>. The facts are there to <i>support</i> the opinion.</li></ul>
                    <div class="la-warn"><b>Common mistake:</b> choosing “entertain” just because an article is <i>interesting</i>. Interesting facts still <b>inform</b>. Entertain means a story, poem or joke written mainly for enjoyment.</div>
                    <div class="la-warn"><b>Another trap:</b> a story can <i>contain</i> a persuasive letter or speech. The <b>character’s</b> letter persuades, but the <b>author’s</b> story entertains. Read the question carefully: whose purpose is it asking about?</div>`,
            },
            {
                h: 'Why did the author include THIS part?',
                html: `<p>Test questions often ask about the purpose of one sentence, paragraph, picture or quote. Every part has a job. Here are the most common jobs:</p>
                    <table><tr><th>The part…</th><th>Its job is usually to…</th></tr>
                    <tr><td>opening question or exciting moment</td><td><b>hook</b> the reader</td></tr>
                    <tr><td>a number or comparison (“as big as a bumper car”)</td><td>help readers <b>picture</b> or understand something</td></tr>
                    <tr><td>“For example…”</td><td>make the main idea <b>clearer</b></td></tr>
                    <tr><td>a quote from an expert</td><td>make readers <b>trust</b> a fact</td></tr>
                    <tr><td>a fact in a persuasive piece</td><td><b>support</b> the writer’s opinion</td></tr>
                    <tr><td>“Some people worry that… But…”</td><td>answer the <b>other side</b></td></tr>
                    <tr><td>“Visit…”, “Sign…”, “Please…” at the end</td><td>a <b>call to action</b>: tell readers what to do</td></tr>
                    <tr><td>a safety note or warning</td><td>help readers <b>avoid a mistake</b> or stay safe</td></tr>
                    <tr><td>a funny twist or surprise ending</td><td><b>entertain</b> the reader</td></tr></table>
                    <div class="la-tip">Read the sentences <b>before and after</b> the part. The job of a part almost always connects to what is around it.</div>`,
            },
            {
                h: 'Fact or opinion?',
                html: `<div class="la-rule">A <b>fact</b> can be <b>proved</b>. An <b>opinion</b> tells what someone <b>thinks, feels or believes</b>.</div>
                    <div class="la-cols"><div><h4>Fact</h4><p>Saturn has rings made of ice and rock.</p><p>Our class has 24 students.</p><p>The bake sale raised $214.</p><p><i>Prove it by:</i> looking it up, counting, measuring, weighing, timing, or watching.</p></div>
                    <div><h4>Opinion</h4><p>Saturn is the prettiest planet.</p><p>Our class is the best class in the school.</p><p>The cookies were delicious.</p><p><i>Can’t be proved:</i> other people may feel differently—and they are not “wrong.”</p></div></div>
                    <div class="la-key"><b>The prove-it test:</b> ask “<b>How could I check this?</b>” If you can name a way (a ruler, a calendar, an encyclopedia, a map, a scale, a clock, your own eyes), it is a fact. If the only way is to ask people how they feel, it is an opinion.</div>
                    <p>Facts and opinions can be about the <b>same topic</b>. “Dogs can hear sounds people can’t hear” (fact). “Dogs are the best pets” (opinion).</p>`,
            },
            {
                h: 'Opinion signal words',
                html: `<p>Opinions often contain a <b>judgment word</b>—a word that shows how someone feels about something.</p>
                    <div class="la-chips"><span>best</span><span>worst</span><span>better</span><span>greatest</span><span>beautiful</span><span>ugly</span><span>delicious</span><span>awful</span><span>fun</span><span>boring</span><span>easy</span><span>hard</span><span>amazing</span><span>cute</span><span>creepy</span><span>should</span><span>ought to</span><span>must</span><span>I think</span><span>I believe</span><span>in my opinion</span><span>too (too long, too expensive)</span></div>
                    <p>One judgment word can turn a fact into an opinion:</p>
                    <ul><li>Fact: The museum has a dinosaur skeleton that is 40 feet long.</li>
                    <li>Opinion: The museum has the <span class="hl2">most amazing</span> dinosaur skeleton in the state.</li></ul>
                    <div class="la-warn"><b>Careful:</b> words like <i>tallest, largest, fastest, oldest</i> look like opinion words, but they can be <b>measured</b>. “Giraffes are the tallest animals” is a fact. “Giraffes are the most graceful animals” is an opinion.</div>`,
            },
            {
                h: 'Tricky cases',
                html: `<ol><li><b>A false statement is NOT an opinion.</b> “Spiders are insects” can be checked—and it is wrong (spiders have eight legs; insects have six). It is a <b>false fact</b>, sometimes called a wrong fact. An opinion can’t be checked at all.</li>
                    <li><b>A number doesn’t make it a fact.</b> “Ten is the best number” is still an opinion.</li>
                    <li><b>Agreeing doesn’t make it a fact.</b> Even if everyone you know thinks pizza is delicious, it is still an opinion.</li>
                    <li><b>One sentence can hold both.</b> “The Grand Canyon is in Arizona, <span class="hl2">and it is the most breathtaking place on Earth</span>.” The first part is a fact; the second is an opinion.</li>
                    <li><b>Exaggerations aren’t facts.</b> “The fish pulled my boat halfway across the lake!” can’t be proved. It is stretched to make a story fun.</li>
                    <li><b>Claims with no proof.</b> Ads say things like “Kids everywhere agree!” It <i>sounds</i> like a fact, but no one checked. Ask: where is the proof?</li></ol>
                    <div class="la-tip"><b>Not proven yet:</b> scientists sometimes say an idea “has not been proven.” That is an idea still being tested—not an opinion and not yet a fact.</div>`,
            },
            {
                h: 'Facts and opinions in persuasive writing',
                html: `<p>Good persuasive writers use <b>both</b>: an <b>opinion</b> (what they want you to believe) and <b>facts</b> (the reasons you should believe it).</p>
                    <div class="la-model"><span class="hl2">Our school should start a recycling club.</span> <span class="hl3">Last year, our cafeteria threw away more than 5,000 plastic bottles.</span> <span class="hl3">The city recycling center will pick up bottles for free.</span> Some people think a club would be too much work. But if each class takes one week, no one has to do it alone. <span class="hl1">Join us at our first meeting on Monday!</span></div>
                    <p><span class="hl2">Orange</span> = the opinion. <span class="hl3">Blue</span> = facts that support it. <span class="hl1">Green</span> = the call to action. The sentence that begins “Some people think…” answers the other side.</p>
                    <div class="la-warn"><b>Watch out for tricks.</b> Some persuasive writing uses only feelings: “Don’t be the only kid without one!” or a happy customer’s words. Ask: <b>Did the author give me facts I could check?</b> Opinions alone are easy to disagree with.</div>`,
            },
            {
                h: 'Putting it together: a reader’s checklist',
                html: `<ol><li><b>Preview:</b> read the title. Does it sound like a story, a set of facts, or an argument?</li>
                    <li><b>PIE:</b> as you read, ask what MOST of the text is doing. Look for clue words (should, please, buy; facts and dates; characters and rhyme).</li>
                    <li><b>Parts:</b> for any sentence or paragraph, ask “What job does this do here?” Check the sentences around it.</li>
                    <li><b>Fact or opinion:</b> use the prove-it test. Look for judgment words, but remember that <i>tallest</i> and <i>largest</i> can be measured.</li>
                    <li><b>Judge it:</b> in persuasive writing, find the opinion, then find the facts that support it. Are there enough?</li>
                    <li><b>Show your evidence:</b> when you answer, quote the words that prove your answer.</li></ol>
                    <div class="la-key">Remember: <b>PIE</b> for purpose, and the <b>prove-it test</b> for facts.</div>`,
            },
        ],
        summary: [
            { topic: 'Author’s purpose (PIE)', points: ['Persuade: get you to do or believe something (should, buy, vote, please)', 'Inform: teach facts or how to do something', 'Entertain: stories, poems and jokes to enjoy', 'Choose what MOST of the text does'] },
            { topic: 'Why include this part?', points: ['Hook, example, comparison, expert quote, warning', 'Facts support opinions; “But…” answers the other side', 'Call to action at the end tells you what to do'] },
            { topic: 'Fact vs. opinion', points: ['Fact = can be proved (count, measure, look it up)', 'Opinion = thinks, feels, believes (best, should, beautiful, I think)', 'A false statement is a wrong fact, not an opinion'] },
            { topic: 'Reading persuasion', points: ['Find the opinion and the facts that support it', 'Be careful of ads: “everyone agrees” with no proof', 'Opinions alone are easy to disagree with'] },
        ],
        examples: [
            {
                title: 'Purpose from a title',
                q: 'What is the author’s purpose for a book called <b>“Ten Reasons to Adopt a Shelter Dog”</b>?',
                steps: ['Think PIE: persuade, inform, or entertain?', '“Reasons to adopt” means the author wants readers to DO something: adopt a dog.', 'Getting readers to act is persuading.'],
                answer: '<b>To persuade</b>',
            },
            {
                title: 'Fact or opinion?',
                q: 'Fact or opinion? <b>“Penguins are the cutest birds.”</b> and <b>“Penguins cannot fly.”</b>',
                steps: ['Use the prove-it test: How could I check each one?', '“Penguins cannot fly”: you can look it up in a science book or watch penguins. → Fact.', '“Cutest” is a judgment. Someone else may think owls are cuter, and no one can prove it. → Opinion.'],
                answer: '“Penguins are the cutest birds” = <b>opinion</b>; “Penguins cannot fly” = <b>fact</b>',
            },
            {
                title: 'The opinion word',
                q: 'Which word turns this into an opinion? <b>“The tallest tree in the park is also the loveliest.”</b>',
                steps: ['“Tallest” looks like an opinion word, but height can be measured. That part is a fact.', '“Loveliest” is a judgment about beauty. It can’t be measured.', 'So the opinion word is “loveliest.”'],
                answer: '<b>loveliest</b>',
            },
            {
                title: 'False fact or opinion?',
                q: 'Is <b>“Spiders are insects”</b> a fact or an opinion?',
                steps: ['Can it be checked? Yes—a science book tells how many legs spiders and insects have.', 'When you check, it turns out to be wrong: spiders have eight legs and are arachnids.', 'A statement that can be checked and is wrong is a false fact. It is NOT an opinion.'],
                answer: 'A <b>false fact</b> (a statement of fact that is wrong), not an opinion',
            },
            {
                title: 'How could you prove it?',
                q: 'How could you check this fact? <b>“The new puppy weighs 12 pounds.”</b><br>(A) Ask your friends how they feel about it. (B) Look at a calendar. (C) Weigh it on a scale. (D) Look it up in an encyclopedia.',
                steps: ['What KIND of fact is it? “Weighs 12 pounds” is a weight.', 'Which tool measures weight? A scale.', 'Cross out the traps: feelings can never prove a fact, a calendar shows dates, and an encyclopedia can’t know about YOUR puppy.'],
                answer: '<b>(C) Weigh it on a scale.</b>',
            },
            {
                title: 'Fact part and opinion part',
                q: 'Which part is the opinion? <b>“The Grand Canyon is in Arizona, and it is the most breathtaking place on Earth.”</b>',
                steps: ['Split the sentence at the comma into two parts.', '“The Grand Canyon is in Arizona” can be checked on a map. → Fact.', '“It is the most breathtaking place on Earth” uses a judgment (“most breathtaking”). Someone else may love the ocean more. → Opinion.'],
                answer: 'The opinion is <b>“and it is the most breathtaking place on Earth.”</b>',
            },
            {
                title: 'Main purpose of a passage',
                passage: '<p>Brain freeze may feel scary, but it is harmless. When something very cold touches the roof of your mouth, tiny blood vessels shrink and then swell. A nerve sends a pain message, and your brain feels it in your forehead. Eat cold treats slowly, and it is the funniest headache there is!</p>',
                q: 'What is the author’s MAIN purpose?',
                steps: ['The last sentence is playful, so “entertain” is tempting.', 'But most sentences explain HOW brain freeze happens—blood vessels, nerves, the forehead.', 'Main purpose = what most of the text does.'],
                answer: '<b>To inform</b> readers about what causes brain freeze',
            },
            {
                title: 'Why include this sentence?',
                passage: '<p>Our school should start a recycling club. <u>Last year our cafeteria threw away more than 5,000 plastic bottles.</u> A club could collect them and help our planet.</p>',
                q: 'Why did the author include the underlined sentence?',
                steps: ['Find the author’s opinion: “Our school should start a recycling club.”', 'The underlined sentence gives a number that can be checked—a fact.', 'The fact shows there is a real problem, which supports the opinion.'],
                answer: 'To give a <b>fact that supports the author’s opinion</b>',
            },
            {
                title: 'Judge a persuasive paragraph',
                passage: '<p>Vote for Leo Chang for student council! Leo has never missed a meeting of the Kindness Club, and he started the book swap in our library. He listens to everyone. A vote for Leo is a vote for a better school.</p>',
                q: 'Find the opinion and two facts that support it.',
                steps: ['Purpose: “Vote for Leo” → persuade.', 'Opinion: “A vote for Leo is a vote for a better school” (“better” is a judgment).', 'Facts that can be checked: he never missed a Kindness Club meeting (attendance list); he started the book swap (ask the librarian).'],
                answer: 'Opinion: <b>a vote for Leo is a vote for a better school</b>. Facts: <b>he never missed a Kindness Club meeting; he started the library book swap</b>.',
            },
        ],
        practice: [
            {
                id: 'title-purpose', name: 'Purpose from the title', level: 1,
                directions: 'Read each title. Circle the author’s most likely purpose.',
                gen: LA.fromBank(TITLES, ([t, p, clue]) => ({
                    q: `What is the author’s most likely purpose for a book or article called <b>“${t}”</b>?`,
                    ans: LA.mc(null, p, PIE, { keepOrder: true, inline: true }),
                    hint: PIE_HINT,
                    sol: `<b>${LA.cap(p.replace('to ', ''))}.</b> ${clue}`,
                })),
            },
            {
                id: 'fact-opinion', name: 'Fact or opinion?', level: 1,
                directions: 'Read each sentence. Circle <b>Fact</b> if it can be proved, or <b>Opinion</b> if it tells what someone thinks or feels.',
                gen(rng) {
                    const isFact = rng.bool();
                    const [s, why] = rng.pick(isFact ? FACTS : OPINIONS);
                    return {
                        q: s, topic: topicOf(s),
                        ans: LA.choice2(isFact ? 'Fact' : 'Opinion', FO),
                        hint: FO_HINT,
                        sol: isFact ? `<b>Fact.</b> It can be proved. ${why}` : `<b>Opinion.</b> ${why}`,
                    };
                },
            },
            {
                id: 'signal-word', name: 'Find the opinion word', level: 1,
                directions: 'Each sentence is an opinion. Circle the word or words that make it an opinion.',
                gen: LA.fromBank(SIGNAL, ([s, word, others], rng) => ({
                    q: `Which word or words make this sentence an opinion? <i>${s}</i>`, topic: topicOf(s),
                    ans: LA.mc(rng, word, others, { inline: true }),
                    hint: 'Find the word that shows a judgment or feeling—something people could disagree about. Words like <i>tallest</i> or <i>largest</i> can be measured!',
                    sol: `“<b>${word}</b>” tells how someone feels about the thing, and people could disagree, so it can’t be proved. The other words (${others.map(o => `<i>${o}</i>`).join(', ')}) are not judgments: they name people, things, places, actions or details that could be checked.`,
                })),
            },
            {
                id: 'paragraph-purpose', name: 'Purpose of a short passage', level: 2,
                directions: 'Read each short passage. Circle the author’s main purpose.',
                gen(rng) {
                    const p = rng.pick(PIE);
                    const [t, , clue] = rng.pick(PARAGRAPHS.filter(x => x[1] === p));
                    return {
                        q: `What is the author’s main purpose?<div class="la-passage" style="margin:4px 0"><p class="np">${t}</p></div>`,
                        ans: LA.mc(null, p, PIE, { keepOrder: true, inline: true }),
                        hint: PIE_HINT,
                        sol: `<b>${LA.cap(p.replace('to ', ''))}.</b> ${PIE_WHY[p]}. Clue: ${clue}`,
                    };
                },
            },
            {
                id: 'fiction', name: 'Read a story or poem', level: 2, passage: true,
                directions: 'Read the story or poem. Then answer the questions. Look back at the text to find your evidence.',
                gen: passageGen(FICTION),
            },
            {
                id: 'nonfiction', name: 'Read an article, letter, ad or review', level: 2, passage: true,
                directions: 'Read the nonfiction text. Then answer the questions. Look back at the text to find your evidence.',
                gen: passageGen(NONFICTION),
            },
            {
                id: 'find-one', name: 'Find the fact or the opinion', level: 2,
                directions: 'Read all four sentences. Circle the one that the question asks for.',
                gen(rng) {
                    const T = rng.pick(TOPICS);
                    const wantOpinion = rng.bool();
                    const right = rng.pick(wantOpinion ? T.o : T.f);
                    const wrong = rng.sample(wantOpinion ? T.f : T.o, 3);
                    return {
                        topic: ['find-' + T.t, topicOf(T.t + ' ' + right)].filter(Boolean),
                        q: `These sentences are about <b>${T.t}</b>. Which one is ${wantOpinion ? 'an <b>OPINION</b>' : 'a <b>FACT</b>'}?`,
                        ans: LA.mc(rng, right, wrong),
                        hint: wantOpinion ? 'Three of these can be checked. Find the one that tells a feeling or judgment.' : 'Three of these are judgments. Find the one you could check by looking it up, counting or watching.',
                        sol: wantOpinion
                            ? `“${right}” is an opinion—people could disagree, and it can’t be proved. The other three can be checked.`
                            : `“${right}” is a fact—it can be checked. The other three tell what someone thinks or feels.`,
                    };
                },
            },
            {
                id: 'check-fact', name: 'How could you prove it?', level: 2,
                directions: 'Each sentence is a fact. Circle the best way to check that it is true.',
                gen: LA.fromBank(CHECKS, ([f, right, ok, why], rng) => {
                    const pool = Object.keys(METHOD).filter(k => !ok.includes(k)).map(k => METHOD[k]).filter(m => m !== right);
                    const wrong = [rng.pick(NOPROOF), ...rng.sample(pool, 2)];
                    return {
                        q: `How could you check this fact? <i>${f}</i>`, topic: [topicOf(f), 'chk-' + right].filter(Boolean),
                        ans: LA.mc(rng, right, wrong),
                        hint: 'What kind of fact is it—a size, a number, a date, a place, a weight, a temperature, a meaning, or something that happens? Pick a tool that measures that.',
                        sol: `${why} Asking people how they feel or taking a vote can never prove a fact.`,
                    };
                }),
            },
            {
                id: 'true-false-opinion', name: 'True fact, false fact, or opinion?', level: 3,
                directions: 'A <b>true fact</b> can be checked and is right. A <b>false fact</b> can be checked and is wrong. An <b>opinion</b> can’t be checked at all. Circle one.',
                gen(rng) {
                    const kind = rng.pick(TFO);
                    const [s, why] = rng.pick(kind === 'True fact' ? TRUE_F : kind === 'False fact' ? FALSE_F : OPIN_F);
                    return {
                        q: s, topic: topicOf(s),
                        ans: LA.mc(null, kind, TFO, { keepOrder: true, inline: true }),
                        hint: 'First ask: can it be checked at all? If yes, is it right or wrong? Remember: a wrong statement is not an opinion.',
                        sol: `<b>${kind}.</b> ${why}`,
                    };
                },
            },
            {
                id: 'mixed-sentence', name: 'Fact part and opinion part', level: 3,
                directions: 'Each sentence has a fact part and an opinion part. Circle the part the question asks for.',
                gen(rng) {
                    const [a, b, oi] = rng.pick(MIXED);
                    const trim = t => t.replace(/[,.]$/, '');
                    const parts = [a, b];
                    const askOpinion = rng.bool();
                    const right = askOpinion ? parts[oi] : parts[1 - oi];
                    const wrong = askOpinion ? parts[1 - oi] : parts[oi];
                    return {
                        topic: topicOf(a + ' ' + b),
                        q: `<i>${a} ${b}</i><br>Which part is ${askOpinion ? 'the <b>OPINION</b>' : 'the <b>FACT</b>'}?`,
                        ans: LA.mc(null, right, [a, b], { keepOrder: true }),
                        hint: 'Split the sentence at the comma. Use the prove-it test on each part.',
                        sol: `<b>Fact:</b> “${trim(parts[1 - oi])}” is something you could check by watching, counting, measuring or looking it up. <b>Opinion:</b> “${trim(parts[oi])}” is a judgment that people could disagree about.`,
                    };
                },
            },
            {
                id: 'why-include', name: 'Why did the author include it?', level: 3,
                directions: 'Read each short passage. Circle the reason the author included the underlined part.',
                gen: LA.fromBank(PARTS, (x, rng) => ({
                    q: `Why did the author include the underlined part?<div class="la-passage" style="margin:4px 0"><p class="np">${x.p}</p></div>`,
                    ans: LA.mc(rng, x.a, x.w),
                    hint: 'Read the sentences before and after the underlined part. Is it a hook, an example, a fact for support, a warning, a call to action, or a twist?',
                    sol: x.sol,
                })),
            },
            {
                id: 'to-fact', name: 'Turn an opinion into a fact', level: 3,
                directions: 'Rewrite each opinion as a FACT about the same topic. Your fact must be something that could be proved.',
                gen: LA.fromBank(TO_FACT, ([o, f]) => ({
                    q: `Opinion: <i>${o}</i><br>Write a fact about the same topic.`,
                    ans: LA.open(f, ['Is about the same topic', 'Could be proved (counted, measured, looked up or observed)', 'Has no judgment words like best, beautiful, boring or should'], { lines: 2 }),
                    hint: 'Drop the judgment word. Tell something about the topic that you could look up, count or measure.',
                    sol: 'Many facts work, as long as someone could check them and there is no judgment word.',
                })),
            },
            {
                id: 'write-persuade', name: 'Write to persuade', level: 3,
                directions: 'Write a short persuasive paragraph (4–5 sentences). Plan first in the chart: your opinion, two facts or reasons, and what readers should do.',
                gen: LA.fromBank(WRITE, ([prompt, sample]) => ({
                    q: `<b>${prompt}</b> Write a paragraph that states your opinion, supports it with at least two facts or reasons, and ends by telling readers what to do.`,
                    ans: LA.open(sample, ['Begins with a clear opinion', 'Gives at least two facts or reasons that support it', 'Uses at least one fact that could be checked', 'Ends with a call to action', 'Stays on one topic'], { lines: 6, organizer: ORG }),
                    hint: 'Start with “I think…” or “Our school should…”. Then ask: why? Give reasons with facts. End with “Please…” or a command.',
                    sol: 'Any opinion is fine. A strong paragraph backs it up with facts and ends with a call to action.',
                })),
            },
        ],
        assignment: [
            ['title-purpose', 4], ['fact-opinion', 6], ['signal-word', 4],
            ['fiction', 1], ['nonfiction', 1], ['paragraph-purpose', 4], ['find-one', 3], ['check-fact', 3],
            ['true-false-opinion', 3], ['mixed-sentence', 3], ['why-include', 3], ['to-fact', 1], ['write-persuade', 1],
        ],
    });
})();
