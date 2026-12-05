/* Reading · Step 5 · Cause & Effect (grades 3–5). */
(function () {
    'use strict';

    // ── Helpers ──
    // Capitalize the first letter, even when the text starts with a tag like <u>.
    const cap = s => s.replace(/^((?:<[^>]+>)*)([a-z])/, (m, t, ch) => t + ch.toUpperCase());
    const para = ps => ps.map((p, i) => `<p><span class="pn">${i + 1}</span> ${p}</p>`).join('');
    const EVIDENCE = ['I answered the question that was asked.', 'I used details from the text, not just my own ideas.', 'I connected the cause and the effect with a signal word like <b>because</b> or <b>so</b>.'];
    /** A passage question: [q, right, [wrong…], hint, sol] is multiple choice; {open, sample, check, hint, sol} is written. */
    function makeItem(rng, x) {
        if (!Array.isArray(x)) return { q: x.open, ans: LA.open(x.sample, x.check || EVIDENCE, { lines: x.lines || 3 }), hint: x.hint, sol: x.sol };
        const [q, right, wrong, hint, sol] = x;
        return { q, ans: LA.mc(rng, right, wrong), hint, sol };
    }
    const passageGen = bank => rng => {
        const p = rng.pick(bank);
        const body = p.poem ? p.paras.map((s, i) => `<p><span class="pn">${i + 1}</span> ${s.join('<br>')}</p>`).join('') : para(p.paras);
        return { title: p.title, passage: (p.tag ? `<p><i>${p.tag}</i></p>` : '') + body, items: p.qs.map(x => makeItem(rng, x)) };
    };

    // ── Cause-and-effect sentence bank: c = cause, e = effect (both full clauses).
    // p: the effect starts with a pronoun that points back to the cause, so the cause must come first.
    const CE = [
        { c: 'the bus had a flat tire', e: 'our class arrived late to the museum' },
        { c: 'the oven was too hot', e: 'the cookies burned on the bottom' },
        { c: 'the wind knocked down a power line', e: 'the lights went out on our street' },
        { c: 'Ana practiced her piano piece every day', e: 'she played it perfectly at the recital', p: 1 },
        { c: 'the gate was left open', e: 'the goats wandered into the garden' },
        { c: 'the library got new computers', e: 'more students visited the library after school' },
        { c: 'Grandpa added too much salt', e: 'the soup tasted terrible' },
        { c: 'Maya stayed up late reading', e: 'she was sleepy during math', p: 1 },
        { c: 'the ice on the lake was thin', e: 'the skating party was canceled' },
        { c: 'a tree fell across the road', e: 'the cars had to turn around' },
        { c: 'the team worked together', e: 'they finished the mural in one afternoon', p: 1 },
        { c: 'the store had a big sale', e: 'the parking lot was packed' },
        { c: 'the baby was napping', e: 'everyone whispered in the kitchen' },
        { c: 'the sun melted the snowman', e: 'only a carrot and a scarf were left on the lawn' },
        { c: 'the soccer field was muddy', e: 'the coach moved practice into the gym' },
        { c: 'the kitten was hungry', e: 'it meowed at its empty bowl', p: 1 },
        { c: 'the alarm clock did not go off', e: 'Dad overslept' },
        { c: 'the bridge was icy', e: 'the truck slid into the railing' },
        { c: 'the moon blocked the sun', e: 'the sky grew dark in the middle of the day' },
        { c: 'the beavers built a dam', e: 'a new pond formed behind it', p: 1 },
        { c: 'the farmer planted the seeds too late', e: 'the pumpkins were not ready by Halloween' },
        { c: 'the movie was sold out', e: 'we went to the park instead' },
        { c: 'the class raised two hundred dollars', e: 'the school bought new books for the library' },
        { c: 'the plant did not get enough sunlight', e: 'its leaves turned pale and weak', p: 1 },
        { c: 'the batter hit the ball very hard', e: 'it flew over the fence', p: 1 },
        { c: 'many people recycle their cans', e: 'less trash goes to the landfill' },
        { c: 'the trail was steep and rocky', e: 'the hikers walked slowly' },
        { c: 'the band played too loudly', e: 'the neighbors complained' },
        { c: 'Sofia wore sunscreen at the beach', e: 'she did not get a sunburn', p: 1 },
        { c: 'the milk was left out overnight', e: 'it turned sour', p: 1 },
        { c: 'a big storm was coming', e: 'the fishing boats stayed in the harbor' },
        { c: 'the printer ran out of ink', e: 'the posters came out blank' },
        { c: 'the dog heard thunder', e: 'it hid under the bed', p: 1 },
        { c: 'the road crew fixed the potholes', e: 'the ride to school was smooth' },
        { c: 'Ben shared his snack with the new student', e: 'the two boys became friends' },
        { c: 'the school bus broke down', e: 'parents drove the kids home' },
        { c: 'the lemonade was too sour', e: 'Mia added more sugar' },
        { c: 'the clouds were dark and heavy', e: 'Mom brought the laundry inside' },
        { c: 'the faucet dripped all month', e: 'the water bill was higher than usual' },
        { c: 'the actors rehearsed for weeks', e: 'the play went smoothly on opening night' },
        { c: 'the hikers ran out of water', e: 'they turned back early', p: 1 },
        { c: 'the birds ate all the seeds in the feeder', e: 'Kenji filled it again', p: 1 },
        { c: 'the volcano erupted', e: 'ash covered the nearby villages' },
        { c: 'the price of strawberries went up', e: 'the bakery made fewer strawberry pies' },
        { c: 'Lucy practiced her free throws', e: 'she made five baskets in the game', p: 1 },
        { c: 'the art room was being painted', e: 'art class met in the cafeteria' },
        { c: 'the cat knocked the vase off the shelf', e: 'water spilled all over the floor' },
        { c: 'the plants in the window got plenty of sunlight', e: 'they grew tall and green', p: 1 },
        { c: 'our flight was delayed', e: 'we missed the start of the wedding' },
        { c: 'the ground was frozen', e: 'the workers could not dig the new garden' },
        { c: 'the scientist cooled the water below freezing', e: 'the water turned to ice' },
        { c: 'the puppy chewed up the TV remote', e: 'nobody could change the channel' },
        { c: 'the museum offered free tickets on Saturday', e: 'a long line formed at the door' },
        { c: 'the car battery was dead', e: 'Mom called a tow truck' },
        { c: 'the new shoes were too tight', e: 'Rosa had sore feet after the walk' },
        { c: 'the soup was too hot to eat', e: 'Grandpa let it cool for a few minutes' },
        { c: 'the fire alarm went off', e: 'the students lined up outside' },
        { c: 'the strawberries were ripe', e: 'the family picked a whole basket' },
        { c: "Tia's pencil broke", e: 'she borrowed one from her friend', p: 1 },
        { c: 'the lake was calm', e: 'the canoe glided smoothly' },
        { c: 'the coach saw that the players were tired', e: 'she gave them a water break', p: 1 },
        { c: 'the road was closed for repairs', e: 'the bus took a longer route' },
        { c: 'Noah forgot to set his alarm', e: 'he was late for practice', p: 1 },
        { c: 'the bread was stale', e: 'Dad turned it into bread crumbs', p: 1 },
        { c: 'the computer froze', e: 'Ella lost the story she had not saved' },
        { c: 'the sidewalk was icy', e: 'the custodian spread salt on it', p: 1 },
        { c: 'the puppy was tired from playing', e: 'it fell asleep on the rug', p: 1 },
        { c: 'the farmers needed more water for their crops', e: 'they dug a new well', p: 1 },
        { c: 'the paint on the bench was still wet', e: 'the painter put up a sign' },
        { c: 'the music was too quiet', e: 'Ian turned up the volume' },
        { c: 'the chickens laid lots of eggs', e: 'Grandma sold the extra eggs at the market' },
        { c: 'the elevator was broken', e: 'everyone took the stairs' },
        { c: 'the sun set', e: 'the air grew cooler' },
        { c: 'the river was polluted', e: 'many fish could not survive in it', p: 1 },
        { c: 'the guests were arriving soon', e: 'the family hurried to clean the house' },
        { c: 'the wind changed direction', e: 'the sailboat turned around' },
        { c: 'Marcus told a funny joke', e: 'the whole class laughed' },
        { c: 'the mail carrier was sick', e: 'the letters arrived a day late' },
        { c: 'the zoo got a new baby panda', e: 'crowds lined up to see it', p: 1 },
        { c: 'the soil was rich and dark', e: 'the carrots grew long and sweet' },
        { c: 'the ice cream truck ran out of cones', e: 'the driver served the ice cream in cups' },
        { c: 'Ruby wore a helmet', e: 'she was not hurt when she fell off her bike', p: 1 },
        { c: 'the movie was very funny', e: 'the audience laughed out loud' },
        { c: 'the wind was too weak', e: 'the kite would not stay up', p: 0 },
        { c: 'the library stayed open later on weeknights', e: 'more students came to study in the evening' },
        { c: 'the pitcher threw a wild pitch', e: 'the runner on third base scored' },
        { c: 'the garden hose had a hole in it', e: 'water sprayed all over the patio' },
        { c: 'the teacher gave clear directions', e: 'everyone finished the project on time' },
        { c: 'Kayla left her crayons in the hot car', e: 'they melted into a puddle of wax', p: 1 },
        { c: 'the city planted trees along Main Street', e: 'the sidewalks were shady in the summer' },
        { c: 'Diego trained for months', e: 'he finished his first five-mile race', p: 1 },
        { c: 'the snowplow cleared the street', e: 'the buses could run on time' },
        { c: 'the heater on the field trip bus was broken', e: 'the students wore their coats the whole ride' },
        { c: 'a skunk sprayed our dog', e: 'Dad gave the dog a long bath' },
        { c: 'the battery in the smoke alarm was low', e: 'the alarm chirped every minute' },
        { c: 'Ms. Lee read the class an exciting mystery', e: 'the students begged her to read one more chapter' },
        { c: 'the bakery used fresh berries', e: 'its muffins sold out by nine o\'clock', p: 1 },
        { c: 'the tide came in', e: 'the waves washed away our sandcastle' },
        { c: 'the team\'s best player hurt her ankle', e: 'the coach changed the lineup' },
        { c: 'Ari spilled grape juice on the white rug', e: 'a purple stain spread across it', p: 1 },
        { c: 'the hikers followed the trail markers', e: 'they did not get lost in the woods', p: 1 },
        { c: 'the fog was very thick', e: 'the ferry waited at the dock' },
        { c: 'a rock flew up from the road', e: 'the windshield cracked' },
        { c: 'the cafeteria served pizza on Friday', e: 'the lunch line was extra long' },
        { c: 'Zoe left the freezer door open', e: 'the ice cream turned soft and runny' },
        { c: 'the river froze solid', e: 'the ferry could not cross' },
        { c: 'the class garden got plenty of rain', e: 'the beans grew quickly' },
        { c: 'Mr. Fox oiled the squeaky door', e: 'the hallway was finally quiet' },
        { c: 'the kids picked up litter in the park', e: 'the playground looked clean and bright' },
        { c: 'the toddler skipped his nap', e: 'he was cranky all evening', p: 1 },
        { c: 'the storm knocked over the fence', e: 'the neighbor\'s dog wandered into our yard' },
        { c: 'the soccer ball was flat', e: 'the kids pumped it up before the game', p: 1 },
        { c: 'Amir followed the recipe carefully', e: 'his bread came out perfectly', p: 1 },
        { c: 'the creek rose after the storm', e: 'the stepping stones were underwater' },
        { c: 'the restaurant ran out of eggs', e: 'the cook could not make omelets' },
        { c: 'the moon was full and bright', e: 'we could see the path without a flashlight' },
        { c: 'the zipper on Gabe\'s jacket broke', e: 'he had to hold his coat closed in the wind', p: 1 },
        { c: 'the gym was too dark for pictures', e: 'the photographer turned on more lights' },
        { c: 'the train was running late', e: 'Grandma waited an hour at the station' },
        { c: 'the orchestra practiced every week', e: 'its spring concert sounded wonderful', p: 1 },
        { c: 'the wind blew sand across the beach', e: 'our towels were covered in sand' },
        { c: 'the class turtle stopped eating', e: 'Ms. Okafor took it to the vet', p: 1 },
        { c: 'the tomato plants were not tied to stakes', e: 'they flopped over onto the ground', p: 1 },
        { c: 'the pool water was very cold', e: 'nobody wanted to swim' },
        { c: 'Lily wore her rain boots', e: 'her feet stayed dry in the slush', p: 1 },
    ];
    // Sentence frames. Signal word shown in the sentence.
    const FRAMES = {
        because1: { sig: 'Because', f: (c, e) => `Because ${c}, ${e}.` },
        because2: { sig: 'because', f: (c, e) => `${cap(e)} because ${c}.`, effectFirst: true },
        so: { sig: 'so', f: (c, e) => `${cap(c)}, so ${e}.` },
        since: { sig: 'Since', f: (c, e) => `Since ${c}, ${e}.` },
        result: { sig: 'As a result', f: (c, e) => `${cap(c)}. As a result, ${e}.` },
    };
    // All three sentence drills draw from the whole bank, each time with a random frame (never an
    // effect-first frame when the effect starts with a pronoun) and a random part to ask about.
    // The topic tag keeps the same cause/effect pair from appearing twice on one sheet.
    CE.forEach((x, i) => { x.keys = Object.keys(FRAMES).filter(k => !(x.p && FRAMES[k].effectFirst)); x.topic = 'ce' + i; });
    const pickCE = rng => { const x = rng.pick(CE); return [x, rng.pick(x.keys), rng.pick([0, 1])]; };
    const STOP = new Set(['because', 'since', 'result', 'therefore', 'their', 'there', 'they', 'were', 'with', 'from', 'that', 'this', 'into', 'than', 'your', 'have', 'every', 'more', 'less', 'only', 'very', 'many', 'much', 'over', 'what', 'when', 'then', 'went', 'were', 'after', 'could', 'would', 'should']);
    // Distractor words for the signal-word drill, written as they appear in the sentence (names keep their capital).
    const wordsOf = s => s.replace(/<[^>]+>/g, '').split(/[^A-Za-z']+/).filter(w => w.length >= 4 && !STOP.has(w.toLowerCase()));

    // ── "What is the most likely effect?" [cause, effect, wrong (opposite), wrong (happened before / a cause)] ──
    const LIKELY = [
        [`Marco left his ice cream cone in the hot sun.`, `The ice cream melted and dripped down the cone.`, `The ice cream froze harder.`, `Marco chose chocolate ice cream.`],
        [`The puppy tracked mud across the clean kitchen floor.`, `Dad had to mop the floor again.`, `The floor was cleaner than before.`, `The puppy played outside in the rain.`],
        [`Hana practiced her lines every night for a month.`, `Hana remembered every line in the play.`, `Hana forgot all her lines on stage.`, `Hana was chosen to be in the play.`],
        [`A big branch fell on the power line.`, `The houses on the street lost power.`, `The streetlights got brighter.`, `A storm blew through the town.`],
        [`The kids left the freezer door open all afternoon.`, `The ice cubes melted into water.`, `The ice cubes got bigger.`, `The kids wanted a snack.`],
        [`Jordan stayed up until midnight playing a video game.`, `Jordan felt tired the next morning.`, `Jordan woke up full of energy.`, `Jordan got the game for his birthday.`],
        [`Heavy rain fell for three days.`, `The river rose over its banks.`, `The river dried up.`, `Dark clouds covered the sky.`],
        [`Kira dropped her phone into the pool.`, `The phone stopped working.`, `The phone worked better than ever.`, `Kira was taking a picture by the pool.`],
        [`The baker forgot to set a timer.`, `The muffins burned.`, `The muffins came out perfectly.`, `The baker mixed the batter.`],
        [`Sam brushed and flossed his teeth every day.`, `Sam had no cavities at his checkup.`, `Sam had five cavities.`, `Sam bought a new toothbrush.`],
        [`The town built a safe new bike path.`, `More people rode bikes to work.`, `Fewer people rode bikes.`, `The town held a meeting about bikes.`],
        [`The cat knocked a glass of juice off the table.`, `Juice spilled across the floor.`, `The glass floated back onto the table.`, `The cat jumped onto the table.`],
        [`A snowstorm closed the airport.`, `Many flights were canceled.`, `More planes than usual landed.`, `The weather report predicted snow.`],
        [`The teacher announced a surprise pizza party.`, `The students cheered.`, `The students groaned and frowned.`, `The class read one hundred books.`],
        [`Ella wore shoes that were too small on a long hike.`, `Ella got blisters on her feet.`, `Ella's feet felt great.`, `Ella bought the shoes last year.`],
        [`The ice cream truck played its music on Elm Street.`, `Kids ran out to the curb.`, `Kids hid inside their houses.`, `The driver turned onto Elm Street.`],
        [`The wind blew over the trash cans.`, `Trash scattered across the yard.`, `The trash cans stood up straighter.`, `It was garbage day.`],
        [`The tomato plants got plenty of sun and water.`, `The tomatoes grew big and red.`, `The tomato plants wilted and died.`, `Grandpa planted the tomatoes in May.`],
        [`Ava's alarm did not go off.`, `Ava woke up late.`, `Ava woke up extra early.`, `Ava set her alarm the night before.`],
        [`The museum offered free tickets on Saturday.`, `The museum was crowded on Saturday.`, `The museum was empty on Saturday.`, `The museum got a new dinosaur exhibit.`],
        [`Liam left his crayons on the dashboard of a hot car.`, `The crayons melted.`, `The crayons froze solid.`, `Liam was drawing in the car.`],
        [`The pond froze solid.`, `Kids could skate on it.`, `Kids went swimming in it.`, `Winter weather arrived.`],
        [`Nadia studied hard for her math test.`, `Nadia did well on the test.`, `Nadia forgot everything on the test.`, `The teacher planned a math test.`],
        [`The dog was not fed breakfast.`, `The dog whined by its empty bowl.`, `The dog ignored its bowl all day.`, `The family overslept.`],
        [`A family of raccoons found the open trash can.`, `Trash was scattered all over the driveway.`, `The trash can was cleaner than ever.`, `The lid blew off in the wind.`],
        [`The sun came out after the storm.`, `The puddles began to dry up.`, `The puddles grew deeper.`, `Rain fell all morning.`],
        [`The class planted an oak tree in the schoolyard.`, `Years later, the tree shaded the playground.`, `The playground got hotter.`, `The class won a tree from a contest.`],
        [`The electricity went out during dinner.`, `The family ate by flashlight.`, `The lights got brighter.`, `A storm hit the town.`],
        [`Dad forgot the sunscreen at the beach.`, `Dad got a sunburn.`, `Dad's skin stayed pale.`, `Dad packed the beach bag.`],
        [`A frost hit the orange trees.`, `Many oranges were damaged.`, `The oranges grew sweeter overnight.`, `The weather turned cold.`],
        [`The road was covered with ice.`, `Cars drove slowly and carefully.`, `Cars drove faster than usual.`, `The temperature dropped below freezing.`],
        [`Emma's little brother scribbled all over her homework.`, `Emma had to redo her homework.`, `Emma's homework got neater.`, `Emma left her homework on the table.`],
        [`The price of movie tickets doubled.`, `Fewer people went to the movies.`, `More people went to the movies.`, `The theater bought new seats.`],
        [`The chef added too much pepper to the chili.`, `The chili tasted very spicy.`, `The chili tasted sweet.`, `The chef was cooking for a party.`],
        [`It did not snow at all this winter.`, `The ski hill could not open.`, `The ski hill had its busiest year.`, `The weather was warm.`],
        [`Kai left his library book out in the rain.`, `The pages got wet and wrinkled.`, `The pages became crisp and dry.`, `Kai borrowed the book on Monday.`],
        [`The class hamster's cage door was left open.`, `The hamster got out of its cage.`, `The hamster stayed inside and slept all week.`, `The class cleaned the cage.`],
        [`Our neighbor planted lots of flowers.`, `Bees and butterflies visited the yard.`, `Bees stayed away from the yard.`, `Our neighbor bought seeds.`],
        [`A huge wave crashed over the sandcastle.`, `The sandcastle washed away.`, `The sandcastle grew taller.`, `The children built the sandcastle.`],
        [`The coach canceled practice because of lightning.`, `The players went home early.`, `The players practiced two extra hours.`, `Dark clouds rolled in over the field.`],
        [`Sara spilled glue on her desk and did not wipe it up.`, `Her papers stuck to the desk.`, `Her desk got slippery and clean.`, `Sara opened a new bottle of glue.`],
        [`Omar forgot to put the lid back on the paint can.`, `The paint dried out and got hard.`, `The paint stayed fresh and wet for months.`, `Omar painted the fence blue.`],
        [`A strong wind blew all afternoon at the beach.`, `Sand blew onto everyone's towels and snacks.`, `The beach was calm and still.`, `The family packed snacks for the beach.`],
        [`Riley practiced typing for ten minutes every day.`, `Riley's typing got faster.`, `Riley typed more slowly than before.`, `Riley got a new keyboard.`],
        [`The farmer put up a tall fence around the cornfield.`, `The deer could no longer eat the corn.`, `The deer ate more corn than ever.`, `Deer had been eating the corn.`],
        [`Mom left the bananas on the counter for two weeks.`, `The bananas turned brown and mushy.`, `The bananas turned green and hard.`, `Mom bought the bananas at the market.`],
        [`The town put a stop sign at the busy corner.`, `Cars slowed down and stopped at the corner.`, `Cars sped through the corner faster.`, `Neighbors asked the town for a stop sign.`],
        [`The school added a second recess every day.`, `Students had more time to play outside.`, `Students had less time to play outside.`, `The principal read a report about recess.`],
        [`The baby birds grew strong flight feathers.`, `The young birds learned to fly.`, `The young birds could never leave the nest.`, `The mother bird built a nest.`],
        [`Jada's bike tire went flat far from home.`, `Jada had to walk her bike home.`, `Jada rode home faster than ever.`, `Jada rode over a sharp thorn.`],
        [`The team practiced passing every day.`, `The team made fewer passing mistakes in games.`, `The team made more passing mistakes in games.`, `The team got a new coach.`],
        [`The lake froze thick and solid for the first time in years.`, `People went ice skating on the lake.`, `People went swimming in the lake.`, `The temperature stayed below freezing for weeks.`],
        [`Sofia hung her wet swimsuit in the hot sun.`, `The swimsuit dried quickly.`, `The swimsuit got wetter.`, `Sofia swam in the pool.`],
        [`The new bakery gave away free cookies on opening day.`, `A crowd came to the bakery.`, `Nobody came to the bakery.`, `The baker painted a sign for the window.`],
        [`Gabe left his sandwich on the picnic table and walked away.`, `Ants crawled all over the sandwich.`, `The sandwich got fresher.`, `Gabe made a sandwich for the picnic.`],
    ];

    // ── "Why?" questions on short paragraphs: [paragraph, question, right, wrong…] ──
    const WHY = [
        [`Every evening, Ana's grandmother left a dish of water on the back step. In July the weather turned hot and dry, and the little stream behind the house dried up. Soon a family of rabbits began visiting the step each night.`, `Why did the rabbits most likely begin visiting the step?`, `The stream dried up, and they needed water.`, [`The weather turned cold.`, `Grandmother called them each night.`, `They wanted to chew on the dish.`], `The stream dried up in the hot, dry weather, so Grandmother's dish was the only water nearby. Thirsty rabbits came for it.`],
        [`The hikers had planned to reach the top of the mountain by noon. But dark clouds rolled in, and they heard thunder far away. The leader looked at the sky and told everyone to head back down to the cabin.`, `Why did the leader tell the hikers to head back?`, `A storm with thunder was coming.`, [`They reached the top too early.`, `The cabin was closing.`, `The hikers were tired of walking.`], `Dark clouds and thunder meant a storm was coming. A mountain is a dangerous place in a storm, so the leader turned back.`],
        [`Wes planted sunflower seeds in two pots. He put one pot in a sunny window and the other in a dark closet. After two weeks, the window pot had tall green sprouts, but the closet pot had only a few pale, thin stems.`, `Why did the plants in the closet grow pale and thin?`, `They did not get sunlight.`, [`Wes forgot to plant seeds in that pot.`, `The window was too cold.`, `They got too much sunlight.`], `The only difference between the pots was light. The closet pot got no sunlight, so its plants grew pale and thin.`],
        [`Rosa's team had lost every game. Then their new coach made a rule: everyone had to pass the ball at least twice before anyone could shoot. The players began working together, and by the end of the season the team had won four games in a row.`, `Why did the team start winning?`, `The players began working together and passing.`, [`They got new uniforms.`, `The other teams stopped playing.`, `They won four games in a row.`], `The passing rule made the players work together, and that is when they started winning. "Won four games in a row" is the effect, not the cause.`],
        [`The town of Brookfield had one small library. When the town grew, the library became so crowded that kids had to sit on the floor to read. Voters agreed to build a bigger library, which opened last fall.`, `Why did Brookfield build a bigger library?`, `The old library had become too crowded.`, [`The old library burned down.`, `Kids liked sitting on the floor.`, `The new library opened last fall.`], `The town grew, and the library got so crowded that kids sat on the floor, so voters agreed to build a bigger one. "Opened last fall" is what happened later.`],
        [`Monarch butterflies lay their eggs only on milkweed plants, because milkweed is the only food monarch caterpillars can eat. When fields of milkweed are mowed or sprayed, fewer monarchs survive. That is why many people now plant milkweed in their gardens.`, `Why do many people now plant milkweed?`, `Monarch caterpillars can eat only milkweed.`, [`Milkweed keeps caterpillars away.`, `Milkweed is the only plant that grows in gardens.`, `Monarchs lay their eggs on roses.`], `The paragraph says milkweed is the only food monarch caterpillars can eat, so planting it helps more monarchs survive.`],
        [`Penguins in Antarctica often huddle in a big, tight group. The penguins on the outside slowly shuffle toward the middle, and the ones in the middle move out. By sharing body heat this way, the whole group stays warm through the freezing winter.`, `Why do the penguins huddle together?`, `To share body heat and stay warm.`, [`To hide from the hot sun.`, `To catch more fish.`, `Because they are lost.`], `The last sentence says that by sharing body heat, the whole group stays warm.`],
        [`Kofi's science project was due Monday. He had planned to start early, but his family went camping all weekend. On Sunday night, he stayed up late to finish building his model.`, `Why did Kofi stay up late on Sunday?`, `He was camping all weekend, so his project was not finished.`, [`He finished the project early.`, `The project was due on Friday.`, `He wanted to go camping.`], `Kofi planned to start early, but camping all weekend left the project unfinished, so he had to stay up late.`],
        [`Camels can walk across hot deserts for days. Their humps store fat, not water. When food is hard to find, a camel's body uses that fat for energy, so the camel can keep going.`, `How does the hump help a camel keep going when food is hard to find?`, `The camel's body uses the stored fat for energy.`, [`The hump is full of water to drink.`, `The hump shades the camel's head.`, `The hump makes the camel walk faster.`], `The paragraph says the humps store fat, not water, and the camel's body uses that fat for energy.`],
        [`On the morning of the bake sale, Priya's oven would not turn on. She called her neighbor, Mr. Diaz, who let her use his kitchen. Her cookies were ready just in time.`, `Why did Priya bake at Mr. Diaz's house?`, `Her own oven would not turn on.`, [`Mr. Diaz wanted some cookies.`, `The bake sale was at his house.`, `His oven was bigger than hers.`], `Her oven would not turn on, so she needed another kitchen. The paragraph never says his oven was bigger.`],
        [`In the 1800s, many families in the eastern United States heard that there was rich, cheap farmland in Oregon. Thousands of them packed wagons and traveled the long Oregon Trail to start new farms in the West.`, `Why did these families travel the Oregon Trail?`, `They heard there was rich, cheap farmland in Oregon.`, [`They wanted to see the ocean.`, `There were no towns in the East.`, `Wagons were cheap in Oregon.`], `The families heard about rich, cheap farmland in Oregon, and they went west to start new farms there.`],
        [`Max's dog, Pepper, usually ran to the door when Max got home. Today Pepper stayed on her bed. She did not wag her tail, and she did not touch her food. Max's mom called the vet.`, `Why did Max's mom most likely call the vet?`, `Pepper was acting sick.`, [`Pepper ran to the door.`, `Pepper ate all of her food.`, `The vet called first.`], `Pepper stayed on her bed, did not wag her tail, and did not eat. Those are signs that a dog may be sick.`],
        [`Our class garden grew lots of lettuce but almost no tomatoes. Ms. Grant noticed that a big oak tree shaded the tomato bed all afternoon. The next spring, the class moved the tomatoes to the sunny side of the yard.`, `Why did the class move the tomatoes?`, `The oak tree shaded them, and they were not growing well.`, [`The tomatoes were too big for the bed.`, `Ms. Grant wanted to cut down the tree.`, `The lettuce grew lots of leaves.`], `The tree shaded the tomato bed and the tomatoes did poorly, so the class moved them to the sunny side.`],
        [`When Ellie's family moved to a new city, she did not know anyone. On the first day of school, she wore her T-shirt from the space museum. A girl named June pointed at it and said, "I love space too!" By lunch, they were sitting together.`, `What caused June to start talking to Ellie?`, `June saw Ellie's space museum T-shirt.`, [`They had met before.`, `The teacher made them partners.`, `They sat together at lunch.`], `June pointed at the T-shirt and said, "I love space too!" Sitting together at lunch came later, as an effect.`],
        [`Sloths move so slowly that tiny green plants called algae grow in their fur. The green color helps sloths blend in with the leaves, so eagles and other hunters have a harder time spotting them.`, `Why is it hard for hunters to spot sloths?`, `Green algae in their fur helps them blend in with the leaves.`, [`Sloths move very fast.`, `Sloths live underground.`, `Sloths are too big for eagles to see.`], `The algae make a sloth's fur green, so it blends in with the leaves and hunters have a harder time spotting it.`],
        [`The town pool closed early on Tuesday. A lifeguard had seen lightning in the distance, and the rules say everyone must leave the water when there is lightning nearby.`, `Why did the pool close early?`, `A lifeguard saw lightning nearby.`, [`The pool was too crowded.`, `The water was too cold.`, `The lifeguard wanted to go home.`], `The lifeguard saw lightning, and the rules say everyone must leave the water when lightning is nearby.`],
        [`Jasmine wanted to buy a new soccer ball that cost twenty dollars. She walked her neighbor's dog every day for two weeks and saved all the money she earned. On Saturday, she counted her money and headed to the store.`, `Why did Jasmine walk her neighbor's dog?`, `She was earning money to buy a soccer ball.`, [`She wanted to get a dog of her own.`, `She had lost her soccer ball at the park.`, `She went to the store on Saturday.`], `She wanted a twenty-dollar soccer ball, so she walked the dog and saved the money she earned.`],
        [`Long ago, sailors on long voyages often got sick with a disease called scurvy. Doctors later discovered that the sailors' food had no fresh fruit. When ships began carrying lemons and limes, the sailors stayed healthy.`, `What caused the sailors to get scurvy?`, `Their food had no fresh fruit.`, [`They ate too many lemons and limes.`, `The ocean water was too salty.`, `The voyages were too short.`], `Doctors found that the food had no fresh fruit, and the sailors stayed healthy once ships carried lemons and limes.`],
        [`Chef Ramos tasted his tomato soup and frowned. It was so thick that a spoon could almost stand up in it. He poured in a cup of broth and stirred until the soup was smooth.`, `Why did Chef Ramos add broth?`, `The soup was too thick.`, [`The soup was too thin.`, `The soup was too salty.`, `He had run out of tomatoes.`], `The soup was so thick that a spoon could almost stand up in it. Adding broth makes soup thinner.`],
        [`Geese often fly south in a V shape. Each goose flies a little behind and to the side of the one ahead, where the moving air makes flying easier. Because of this, the flock can travel much farther without stopping to rest.`, `Why can geese flying in a V travel farther?`, `The air moving off the bird ahead makes flying easier.`, [`They take turns sleeping in the air.`, `The leader carries the others.`, `They fly much lower than other birds.`], `Each goose flies where the air moving off the bird ahead makes flying easier, so the flock needs less rest.`],
        [`The school cafeteria started serving lunch on washable plates instead of paper plates. As a result, the school's trash bags were half as full each day, and the custodian had fewer bags to carry out.`, `Why were the trash bags half as full?`, `The cafeteria switched from paper plates to washable plates.`, [`Fewer students ate lunch.`, `The school bought bigger bags.`, `The custodian carried out more bags.`], `"As a result" comes right after the switch to washable plates. Fewer paper plates meant less trash.`],
        [`A hurricane's strong winds pushed ocean water onto the shore. The water flooded the streets near the beach, so the town told families on those streets to move to higher ground until the storm passed.`, `Why did the town tell families to move to higher ground?`, `Ocean water was flooding the streets near the beach.`, [`The storm had already passed.`, `The families wanted a vacation.`, `The streets were being repaved.`], `Ocean water was flooding the streets near the beach, so families moved to higher ground to stay safe.`],
        [`In the fall, squirrels bury acorns all over the yard to eat in winter. They do not dig up every one. Some of the forgotten acorns sprout in the spring and grow into new oak trees.`, `Why do some new oak trees grow in the yard?`, `Squirrels buried acorns and did not dig them all up.`, [`Squirrels planted the trees on purpose.`, `The squirrels ate every acorn.`, `The old oak trees fell down.`], `Squirrels do not dig up every acorn they bury, and the forgotten ones sprout into new trees.`],
        [`Emma's grandfather has trouble hearing. At family dinners, everyone used to talk at once, and he often missed the jokes. Now the family takes turns talking, and Grandpa laughs along with everyone.`, `Why does Grandpa now laugh along with everyone?`, `The family takes turns talking, so he can hear the jokes.`, [`Everyone talks at once.`, `He has stopped coming to dinner.`, `He tells all the jokes himself.`], `When everyone talked at once, Grandpa missed the jokes. Taking turns lets him hear them.`],
        [`Cactus plants have thick, waxy skin and few or no leaves. This helps them keep water inside, so they can survive in deserts where it may not rain for months.`, `Why can cactus plants survive in deserts?`, `Their thick, waxy skin and few leaves help them hold in water.`, [`Deserts get rain every day.`, `They have huge leaves that catch rain.`, `They drink from rivers.`], `Thick, waxy skin and few leaves help a cactus keep water inside during long dry spells.`],
        [`Hector's family adopted a shy cat from the shelter. For the first week, she hid under the bed. Hector sat quietly in the room every evening and read aloud. By the third week, the cat was curling up next to him.`, `Why did the cat most likely start curling up next to Hector?`, `He spent quiet time with her every evening, so she learned to trust him.`, [`She was still hiding under the bed.`, `Hector chased her out from under the bed.`, `The shelter told her to.`], `Hector sat quietly with the cat every evening. Over time the shy cat learned to trust him.`],
        [`Every winter, Ms. Ortiz's class feeds the birds. This year the feeder hung right next to a big classroom window. Several birds bumped into the glass, so the class moved the feeder to a tree far from the building.`, `Why did the class move the bird feeder?`, `Birds were bumping into the window near the feeder.`, [`The birds stopped eating the seeds.`, `The tree was closer to the classroom.`, `Winter was over.`], `The feeder was next to the window and birds kept hitting the glass, "so" the class moved it away from the building.`],
        [`Jamal's family drove to the beach early on Saturday. When they got there, the parking lot was already full. A sign at the gate said the water was warm and the waves were perfect for surfing.`, `Why was the parking lot most likely full so early?`, `Warm water and great waves brought lots of people to the beach.`, [`The beach was closed for the day.`, `Jamal's family parked in every space.`, `It was raining hard.`], `The sign says the water was warm and the waves were perfect, and that would draw a big, early crowd.`],
        [`Arctic foxes grow thick white fur in winter. In summer, their coats turn brown or gray. The change helps them blend in with the snow in winter and with rocks and dirt in summer, so they can sneak up on their prey.`, `Why does the arctic fox's coat change color?`, `To blend in with its surroundings in each season`, [`Because the fox gets dirty in summer`, `To stay cool in winter`, `Because all of its fur falls out in winter`], `White matches snow, and brown or gray matches rocks and dirt, so the fox stays hidden all year.`],
        [`Leah was the slowest reader in her book club. She started reading for twenty minutes every night before bed. By spring, she finished the club's books on time and even read ahead.`, `Why was Leah able to finish the books on time by spring?`, `She practiced reading every night.`, [`The books got shorter.`, `The book club met less often.`, `She stopped reading before bed.`], `Reading twenty minutes every night made her a faster reader. The paragraph never says the books or the club changed.`],
        [`In 1869, workers finished a railroad that crossed the United States. Before that, a trip from coast to coast took months by wagon. On the new railroad, the same trip took about a week. Soon many more people were traveling west.`, `Why did many more people begin traveling west?`, `The railroad made the trip much faster.`, [`Wagons became cheaper.`, `The trip took months.`, `The railroad stopped running.`], `A trip of months became a trip of about a week, so going west was much easier. "The trip took months" describes the time BEFORE the railroad.`],
        [`Owen's tomato plants had plenty of water and sunshine, but their leaves were turning yellow. His neighbor tested the soil and found that it had very few nutrients. Owen mixed compost into the soil, and two weeks later the leaves were green again.`, `Why did the leaves turn green again?`, `Owen added compost, which gave the soil more nutrients.`, [`Owen gave the plants more water.`, `Owen moved the plants into the sun.`, `The neighbor tested the soil again.`], `The plants already had water and sun. The problem was poor soil, and the compost fixed it.`],
        [`At the class picnic, Tariq's ice pop dripped down his arm within minutes. Bea kept her ice pop in the shade of the big oak tree, and it stayed frozen much longer.`, `Why did Bea's ice pop stay frozen longer?`, `She kept it in the shade.`, [`It was a different flavor.`, `She held it in the sun.`, `Tariq's ice pop was bigger.`], `Shade is cooler than sunshine, so the ice pop in the shade melted more slowly.`],
        [`Every year, salmon swim up rivers to the streams where they hatched. Some rivers now have dams blocking the way. To help, people built "fish ladders," small pools that step up beside a dam like stairs, so the salmon can jump from pool to pool and get past.`, `Why did people build fish ladders?`, `So salmon could get past the dams`, [`So people could climb the dams`, `To catch more salmon`, `To keep salmon out of the streams`], `Dams block the salmon's way upstream. The ladders let them jump past the dam, pool by pool.`],
        [`The Ramirez family's electric bill was very high last summer. They found out that their old air conditioner used much more electricity than newer ones. They replaced it, and this summer their bill was much lower.`, `Why was this summer's electric bill lower?`, `The family replaced the old air conditioner with one that uses less electricity.`, [`This summer was hotter.`, `The family used the old air conditioner more.`, `Last summer's bill was very high.`], `The old air conditioner used lots of electricity. The new one uses less, so the bill dropped.`],
        [`Mrs. Novak noticed that her students were restless every afternoon. She started taking them outside for a five-minute stretch break after lunch. After that, the class paid much better attention during math.`, `Why did the class most likely pay better attention during math?`, `The stretch break helped them settle down.`, [`Math class was canceled.`, `They were restless every afternoon.`, `Lunch was moved later.`], `The better attention began when the stretch breaks began, and the breaks were meant to fix the restlessness.`],
        [`Honeybees cannot fly well when it is cold. On chilly mornings, they stay inside the hive and huddle together. When the sun warms the air, they fly out to gather nectar.`, `Why do honeybees stay inside the hive on chilly mornings?`, `They cannot fly well when it is cold.`, [`They are waiting for rain.`, `There are no flowers in the morning.`, `The sun is too bright.`], `The first sentence gives the reason: bees cannot fly well in the cold, so they wait for warmer air.`],
        [`Wren wanted to win the class spelling bee. She wrote each hard word on a card, and her brother quizzed her every night. On the day of the bee, she spelled every word correctly and won.`, `What helped Wren win the spelling bee?`, `She practiced with word cards every night.`, [`Her brother was in the spelling bee too.`, `All the words were easy.`, `She skipped practice to rest.`], `Practicing with word cards every night prepared her to spell every word. Nothing says the words were easy.`],
        [`Long ago, people in Egypt farmed along the Nile River. Every summer the river flooded and spread a layer of rich, dark mud over the fields. When the water went down, farmers planted their crops in the mud, and the crops grew well.`, `Why did crops grow well along the Nile?`, `The flood left rich, dark mud on the fields.`, [`It never flooded there.`, `The farmers planted in the river.`, `The fields were covered with sand.`], `The yearly flood spread rich mud over the fields, and crops planted in that mud grew well.`],
    ];

    // ── Implied causes (no signal words): [paragraph, question, right, wrong…] ──
    const IMPLIED = [
        [`When Dad opened the garage door, birdseed was scattered across the floor. The big bag in the corner had a small hole chewed in the bottom, and tiny tracks led to a crack in the wall.`, `What most likely caused the mess?`, `A mouse chewed into the birdseed bag.`, [`Dad spilled the bag on purpose.`, `Birds flew in and opened the bag.`, `The bag was too full and burst at the top.`], `Clues: a small chewed hole and tiny tracks leading to a crack in the wall. Mice chew into bags and hide in cracks.`],
        [`Nia came in from recess with grass stains on both knees and a huge smile. She held up a blue ribbon that said FIRST PLACE.`, `What most likely caused Nia's smile?`, `She won a race or contest at recess.`, [`Recess was canceled.`, `She lost her ribbon.`, `She got grass stains on her knees.`], `Clues: a huge smile and a FIRST PLACE ribbon. Winning makes people happy. Grass stains do not.`],
        [`In the morning, the car windows were covered with a thin layer of white crystals. The kids' breath made little clouds as they waited for the bus.`, `What most likely caused the white crystals on the windows?`, `The night was cold enough for frost to form.`, [`Someone sprayed white paint on the car.`, `The night was very hot.`, `Someone spilled sugar on the car.`], `Clues: white crystals and breath making clouds. Both mean it was very cold, and frost forms on cold nights.`],
        [`Ben's sandcastle stood tall at two o'clock. By five o'clock, the waves were splashing where it had been, and only a smooth lump of sand was left.`, `What most likely happened to the sandcastle?`, `The tide came in, and the waves washed it away.`, [`The sun melted it.`, `Ben built a taller castle.`, `A strong wind froze it.`], `Clues: three hours passed, and now waves splash where the castle stood. The tide came in and washed it away.`],
        [`Lucy's tomatoes had big bites taken out of them. Hoofprints dotted the soft dirt in the garden, and part of the fence was knocked over.`, `What most likely got into Lucy's garden?`, `A deer`, [`A bird`, `A fish`, `A snail`], `Clues: hoofprints, big bites, and a knocked-over fence. Deer have hooves and are big enough to push over a fence.`],
        [`Everyone in the auditorium clapped and stood up. Mateo bowed, holding his violin, and his cheeks turned pink.`, `What most likely caused the audience to clap and stand?`, `Mateo had just played the violin very well.`, [`Mateo dropped his violin.`, `The concert was canceled.`, `The audience was cold.`], `Clues: he bows holding his violin and blushes. People clap and stand after a great performance.`],
        [`The plant on the windowsill leaned toward the glass. All of its leaves were turned toward the sunny window.`, `What most likely caused the plant to lean?`, `It was growing toward the sunlight.`, [`It was trying to get away from the light.`, `The wind blew it over.`, `It needed less water.`], `Clue: all the leaves face the sunny window. Plants grow toward light.`],
        [`Mr. Park's car would not start this morning. He saw that he had left the headlights on all night.`, `What most likely caused the car not to start?`, `The headlights used up the battery overnight.`, [`The car had too much gas.`, `The headlights were too dim.`, `The tires were too new.`], `Clue: the headlights were on all night. Lights use the battery, and a dead battery cannot start a car.`],
        [`Clara's balloon floated up off the porch and over the trees. Her little brother stood next to her holding a pair of scissors and looking guilty.`, `What most likely happened to the balloon?`, `Her brother cut its string.`, [`Clara popped it.`, `The balloon ran out of air.`, `Her brother tied it to the porch.`], `Clues: her brother is holding scissors and looks guilty. Cutting the string lets a balloon float away.`],
        [`Fallen branches and leaves covered the road. A trash can lay on its side down the street, and the neighbor's lawn chairs had landed in our yard.`, `What most likely happened during the night?`, `Strong winds blew through the neighborhood.`, [`There was a parade.`, `The neighbors moved away.`, `A heat wave began.`], `Clues: fallen branches, a tipped-over trash can, and chairs blown into the next yard. Strong winds move things like that.`],
        [`Andre's teeth chattered, and his lips were turning blue. He had been swimming in the cold lake for an hour.`, `What most likely caused Andre's teeth to chatter?`, `He was very cold from the lake water.`, [`He was too hot from the sun.`, `He was hungry for lunch.`, `He had just brushed his teeth.`], `Clues: blue lips and an hour in a cold lake. Chattering teeth are a sign of being very cold.`],
        [`At recess, the playground was covered with puddles. By lunchtime the puddles were gone. The sun had been shining all morning.`, `What most likely caused the puddles to disappear?`, `The sun dried them up.`, [`More rain fell.`, `The puddles froze.`, `Recess ended.`], `Clue: the sun shone all morning. Sunshine dries up puddles.`],
        [`Dmitri's tomato plants were covered with tiny green bugs called aphids. His aunt let a box of ladybugs go in the garden. A week later, most of the aphids were gone.`, `What most likely happened to the aphids?`, `The ladybugs ate them.`, [`The aphids ate the ladybugs.`, `The tomatoes grew bigger.`, `Dmitri's aunt took them home.`], `Clue: the ladybugs were set loose, and then most aphids were gone. Ladybugs eat aphids.`],
        [`Fresh muddy footprints led from the back door to the cookie jar. The lid was off, and crumbs were everywhere. Upstairs, Leo was hiding under his blanket with chocolate on his chin.`, `What most likely happened?`, `Leo came in from outside and ate the cookies.`, [`Mom baked a new batch of cookies.`, `Leo cleaned the kitchen floor.`, `The dog put the lid back on.`], `Clues: muddy footprints from the back door to the jar, crumbs everywhere, and chocolate on Leo's chin.`],
        [`A long line stretched out the door of the ice cream shop. People were fanning themselves, and the thermometer on the bank read 98 degrees.`, `What most likely caused the long line?`, `The hot weather made many people want something cold.`, [`It was snowing outside.`, `The shop was closed.`, `People wanted hot soup.`], `Clues: people fanning themselves and a temperature of 98 degrees. Hot weather makes people want something cold.`],
        [`A sign on the library door said, "Closed early today." A group of kids stood on the steps holding their books.`, `Why were the kids most likely standing outside?`, `The library had closed early, so they could not go in.`, [`They did not like the library.`, `The library was too crowded.`, `They were waiting to buy books.`], `Clues: the sign says the library closed early, and the kids are holding books, ready to go in.`],
        [`The bread dough sat on the counter for two hours but did not rise at all. Next to it was the yeast package, with a date from three years ago.`, `What most likely caused the dough not to rise?`, `The yeast was too old to work.`, [`The baker used too much fresh yeast.`, `The counter was too clean.`, `The dough rose too much.`], `Clue: the yeast is three years old. Old yeast may be dead, so it cannot make the gas that makes dough rise.`],
        [`Sophie sneezed again and again. Her eyes were itchy and red. Outside her window, the trees were covered with yellow pollen.`, `What most likely caused Sophie's sneezing?`, `She is allergic to the pollen.`, [`She broke her arm.`, `The trees were losing their leaves.`, `It was snowing.`], `Clues: sneezing, itchy red eyes, and pollen covering the trees are signs of a pollen allergy.`],
        [`The soccer field was full of deep puddles. A sign on the gate said, "Today's game moved to Sunday."`, `What most likely caused the game to be moved?`, `The field was too wet from rain.`, [`The field was too dry.`, `The sign fell down.`, `It was too sunny.`], `Clue: the field is full of deep puddles. A soaked field is not safe to play on, so the game was moved.`],
        [`Our cherry tree was covered with white blossoms. That night, the temperature dropped below freezing, and frost covered every branch. This summer, the tree had almost no cherries.`, `What most likely caused the tree to have almost no cherries?`, `The frost damaged the blossoms, so little fruit grew.`, [`The tree had too many blossoms.`, `Summer was too long.`, `Birds planted the tree.`], `Clues: the tree was in blossom, and then frost covered it. Cherries grow from blossoms, so damaged blossoms meant few cherries.`],
        [`Grandpa smiled as he opened the envelope. Inside was a drawing of him fishing, signed by all six of his grandchildren. Today was his birthday.`, `What most likely caused Grandpa to smile?`, `His grandchildren made him a birthday drawing.`, [`He caught a big fish.`, `He lost the envelope.`, `It was raining outside.`], `Clues: a drawing signed by his grandchildren, on his birthday. A loving gift makes people smile.`],
        [`The class was silent except for pencils scratching. Ms. Rivera walked around holding a timer. Kai kept glancing at the clock, erasing, and chewing his lip.`, `What most likely made Kai nervous?`, `He was taking a timed test.`, [`The room was very noisy.`, `It was time for recess.`, `Ms. Rivera was reading a story.`], `Clues: silence, a timer, and Kai glancing at the clock. A timed test makes many people nervous.`],
        [`The baby birds opened their beaks wide and chirped loudly. A moment later, the mother bird landed on the nest with a worm.`, `What most likely caused the baby birds to chirp?`, `They were hungry and saw their mother coming with food.`, [`The worm was singing to them.`, `The mother bird was leaving.`, `The nest was too warm.`], `Clue: right after they chirp, the mother lands with a worm. Hungry baby birds chirp to beg for food.`],
        [`Marcus's paper airplane flew straight and far all afternoon. Then he stepped on it by accident. After that, it spun and crashed every time he threw it.`, `What most likely caused the airplane to crash?`, `Stepping on it bent its shape.`, [`He threw it too gently all afternoon.`, `It flew straight and far.`, `The paper was brand new.`], `Clue: it flew well until he stepped on it. A bent paper airplane cannot fly straight.`],
        [`Every morning, the newspaper on the Lins' porch was torn and soggy, even on sunny days. One morning Mr. Lin looked out early and saw the puppy from next door trotting away with something in its mouth.`, `What most likely happened to the newspaper each morning?`, `The neighbor's puppy chewed it.`, [`The mail carrier ripped it.`, `Rain fell only on the paper.`, `Mr. Lin tore it himself.`], `Clues: a torn, soggy paper even on sunny days, and a puppy trotting away with something in its mouth. Puppies love to chew things.`],
        [`Halfway through the movie, the screen went black and the room went silent. Outside the window, the whole street was dark too, and Dad reached for a flashlight.`, `What most likely caused the screen to go black?`, `The power went out.`, [`The movie ended.`, `Someone turned down the volume.`, `The TV was too bright.`], `Clues: the room went silent, the whole street was dark, and Dad grabbed a flashlight. The power was out everywhere, not just the TV.`],
        [`When Eva came back to the kitchen, her ice cream sundae was a puddle in the bowl. She had left it on the sunny windowsill while she answered the door, and the mail carrier had needed her to sign for a big package.`, `What most likely turned the sundae into a puddle?`, `It sat in the warm sun while Eva was busy.`, [`The mail carrier ate it.`, `Eva put it in the freezer.`, `The package was cold.`], `Clues: a sunny windowsill and time away signing for a package. Ice cream melts in warm sunshine.`],
        [`Our class goldfish was swimming slowly near the top of the tank. Ms. Vega checked the filter and found it clogged and silent. After she cleaned it, the goldfish swam around happily again.`, `What most likely made the goldfish swim slowly?`, `The clogged filter was not keeping the water clean.`, [`The goldfish had just eaten.`, `Ms. Vega was in the room.`, `The tank was too clean.`], `Clue: once the filter was cleaned, the fish acted normal again. A clogged filter cannot keep the water clean and fresh.`],
        [`Felix's sneakers squished with every step. His socks were soaked, and his jeans were wet up to the knees. On the way home, he had taken the shortcut through the field by the creek.`, `What most likely happened on Felix's way home?`, `He waded through water by the creek.`, [`He rode home in a car.`, `The sun dried his clothes.`, `He walked on a dry sidewalk.`], `Clues: soaked socks, jeans wet up to the knees, and a shortcut by the creek. He walked through water.`],
        [`Mom opened the oven and frowned. The cake had a big dip in the middle. Riley admitted that he had opened the oven door three times to peek while it baked.`, `What most likely caused the dip in the cake?`, `Riley kept opening the oven door while it baked.`, [`Mom frowned at the cake.`, `The oven was off the whole time.`, `The cake cooled on the counter.`], `Clue: Riley admitted peeking three times. Opening the oven lets the heat escape, and that can make a cake sink.`],
        [`Hundreds of geese honked overhead in a long V. The trees had turned red and gold, and the mornings were getting chilly.`, `What most likely caused the geese to fly over?`, `They were flying south for the winter.`, [`They were lost in a storm.`, `Spring had just begun.`, `They were looking for snow.`], `Clues: red and gold leaves and chilly mornings mean it is fall. Many geese fly south in the fall before winter comes.`],
        [`When Paulo tried to answer, his voice came out as a croak. A foam finger from last night's basketball game stuck out of his backpack, and he whispered, "We won by one point!"`, `What most likely caused Paulo's croaky voice?`, `He cheered loudly at the basketball game.`, [`He forgot the answer.`, `He slept through the game.`, `He had a sandwich for lunch.`], `Clues: a foam finger and an exciting one-point win. Lots of loud cheering can make a voice hoarse.`],
        [`The tulips in the front yard were chewed down to the stems. Little holes had been dug in the dirt, and a fluffy gray tail disappeared up the oak tree.`, `What most likely chewed the tulips?`, `A squirrel`, [`A deer`, `A cat`, `A crow`], `Clues: little holes dug in the dirt and a fluffy gray tail running up a tree. Squirrels dig and climb trees. Deer cannot climb, and cats and crows do not eat tulips.`],
        [`At the end of the field trip, Ms. Brooks counted her students twice and frowned. Then she smiled as Jonah came running out of the gift shop, holding a bag.`, `What most likely made Ms. Brooks frown at first?`, `One student, Jonah, was missing from her count.`, [`She had too many students.`, `The gift shop was closed.`, `Jonah bought her a gift.`], `Clues: she counted twice, frowned, and smiled when Jonah arrived. She was one student short.`],
        [`Ella's white T-shirt came out of the wash bright pink. Her brand-new red socks were tangled in one sleeve.`, `What most likely turned the shirt pink?`, `Dye from the new red socks ran onto it in the wash.`, [`Ella colored it with markers.`, `The shirt was always pink.`, `The washing machine was empty.`], `Clue: new red socks were washed with a white shirt. Dye from new red clothes can run in the water.`],
        [`The baby kept rubbing her eyes and yawning. It was long past her usual nap time, and she had been at a busy party all afternoon.`, `What most likely caused the baby to rub her eyes and yawn?`, `She was tired because she had missed her nap.`, [`She had just woken up from a long nap.`, `She wanted more cake.`, `The party was very quiet.`], `Clues: yawning, rubbing her eyes, and long past nap time. Those are signs of a tired baby.`],
        [`The school hallway was covered with little sneaker-shaped puddles. The umbrella stand was full of dripping umbrellas, and kids were shaking water from their hair.`, `What most likely caused the puddles in the hallway?`, `Kids came in from the rain and tracked in water.`, [`A pipe burst in the ceiling.`, `It was a hot, dry day.`, `The custodian spilled a bucket.`], `Clues: dripping umbrellas, wet hair, and puddles shaped like sneakers. Kids walked in from the rain.`],
    ];

    // ── After does not always mean because: [first event, second event, caused?] ──
    const AFTER = [
        [`The wind blew hard across the field.`, `The kite rose high into the sky.`, true],
        [`Jake left his lunch at home.`, `Jake was hungry at noon.`, true],
        [`The sun shone on the snowman all day.`, `The snowman began to melt.`, true],
        [`Nina practiced the song every day for a month.`, `Nina sang the song without a mistake.`, true],
        [`The dog rolled in the mud.`, `The dog needed a bath.`, true],
        [`The power went out.`, `The refrigerator stopped humming.`, true],
        [`Leo left the bread uncovered on the counter for a week.`, `The bread grew mold.`, true],
        [`Dad turned on the heater.`, `The cold room got warm.`, true],
        [`The school bus broke down on the highway.`, `We were late to school.`, true],
        [`Omar set an ice cube in the hot sun.`, `The ice cube melted.`, true],
        [`A rock flew up and hit the windshield.`, `The glass cracked.`, true],
        [`Ella stepped on the cat's tail.`, `The cat yowled.`, true],
        [`The river flooded the road.`, `The road was closed.`, true],
        [`The batter hit the ball very hard.`, `The ball flew over the fence.`, true],
        [`The coach blew the whistle.`, `The players stopped running.`, true],
        [`Mia forgot to water her plant for a month.`, `The plant wilted.`, true],
        [`The baby dropped a cracker on the floor.`, `The dog gobbled up the cracker.`, true],
        [`Grandma added sugar to the sour lemonade.`, `The lemonade tasted sweeter.`, true],
        [`Theo left his bike out in the rain all week.`, `The bike chain got rusty.`, true],
        [`Leo ate a turkey sandwich.`, `It started to rain.`, false],
        [`I sneezed.`, `The phone rang.`, false],
        [`Ava got a haircut.`, `Ava got an A on her spelling test.`, false],
        [`The bell rang for lunch.`, `Raj's loose tooth fell out.`, false],
        [`Dad washed the car.`, `A bird flew over the house.`, false],
        [`We sang a song in the classroom.`, `The bus arrived outside.`, false],
        [`Grandma bought a new hat.`, `It snowed the next day.`, false],
        [`Tom walked under a ladder.`, `Tom tripped on his shoelace later that day.`, false],
        [`The class planted beans.`, `The principal bought a new car.`, false],
        [`I wore my lucky shirt.`, `I found a dollar on the sidewalk.`, false],
        [`Lily turned on the TV.`, `The doorbell rang.`, false],
        [`The cat yawned.`, `The lights flickered.`, false],
        [`Ben brushed his teeth.`, `His friend called him on the phone.`, false],
        [`The leaves turned orange.`, `Our school had a book fair.`, false],
        [`Kai drew a picture of a rainbow.`, `It rained the next day.`, false],
        [`We ate pancakes for breakfast.`, `Our team lost the game that afternoon.`, false],
        [`The baby clapped her hands.`, `An airplane flew overhead.`, false],
        [`Noah put on his new sneakers.`, `A squirrel ran up the tree.`, false],
        [`Sara opened her umbrella.`, `A car honked down the street.`, false],
        [`A gust of wind blew the door shut.`, `The door slammed with a bang.`, true],
        [`The puppy chewed on the TV remote.`, `The remote's buttons stopped working.`, true],
        [`Rain poured through the open window all night.`, `The carpet under the window was soaked.`, true],
        [`Aunt May forgot to set the oven timer.`, `The cookies burned.`, true],
        [`The crossing guard held up her stop sign.`, `The cars stopped at the crosswalk.`, true],
        [`The class hamster ran on its wheel.`, `The teacher handed out the spelling test.`, false],
        [`Uncle Ray put on a blue tie.`, `The baseball game went into extra innings.`, false],
        [`Lily stepped on a crack in the sidewalk.`, `Lily's mom had a backache that night.`, false],
        [`The cafeteria served tacos.`, `The fire drill started at one o'clock.`, false],
        [`Jayden found a four-leaf clover.`, `Jayden's team scored a goal.`, false],
        [`Mom planted roses in the yard.`, `The school held its spelling bee on Friday.`, false],
    ];

    // ── Chains, in true order (the tutorial's two chains are left out so practice never repeats them) ──
    const CHAINS = [
        [`Mira left her bike out in the rain for a week.`, `The bike chain got rusty.`, `The pedals got hard to turn.`, `Mira took her bike to the repair shop.`],
        [`The town built a new skate park.`, `Kids had a safe place to skate.`, `Fewer kids skated in the store parking lot.`, `The store owners stopped complaining about skateboards.`],
        [`A cold front moved in overnight.`, `The temperature dropped below freezing.`, `The puddles on the playground froze.`, `Kids slid on the ice at recess.`],
        [`Eli spilled water on his laptop.`, `The keyboard stopped working.`, `Eli could not type his report.`, `Eli wrote his report by hand.`],
        [`The class planted milkweed in the garden.`, `Monarch butterflies laid eggs on the milkweed.`, `Caterpillars hatched and ate the milkweed leaves.`, `The caterpillars turned into new butterflies.`],
        [`Grandma's car got a flat tire.`, `She had to wait for a tow truck.`, `She arrived at the recital late.`, `She missed Ava's piano solo.`],
        [`A big storm dumped rain on the hills.`, `Rainwater rushed down into the creek.`, `The creek overflowed its banks.`, `The trail along the creek was closed.`],
        [`The ice cream shop had a two-for-one sale.`, `Lots of customers came in.`, `The shop ran out of chocolate ice cream.`, `The owner ordered extra chocolate ice cream for next time.`],
        [`It rained for a whole week.`, `The river rose higher and higher.`, `The river flooded the road.`, `The school buses had to take a different route.`],
        [`A storm knocked down a power line.`, `The power went out.`, `The freezer stopped working.`, `The ice cream melted.`],
        [`Bees visited the apple blossoms.`, `The blossoms were pollinated.`, `Apples grew on the trees.`, `The farmer had a big harvest.`],
        [`Rosa practiced her free throws every day.`, `Her free throws got better.`, `She made the winning basket.`, `Her team won the championship.`],
        [`Hunters killed most of the sea otters.`, `Sea urchins multiplied.`, `The urchins ate the kelp.`, `Fish lost their kelp-forest homes.`],
        [`Max forgot to put the milk away.`, `The milk got warm.`, `The milk turned sour.`, `Max had no milk for his cereal.`],
        [`A tree fell across the road.`, `Cars could not get through.`, `Traffic backed up for miles.`, `Dad was late for work.`],
        [`It did not rain all summer.`, `The grass turned brown.`, `The cows had little grass to eat.`, `The farmer had to buy hay.`],
        [`Water seeped into a crack in the rock.`, `The water froze into ice.`, `The ice pushed the crack wider.`, `A chunk of rock broke off.`],
        [`Liam dropped his glasses.`, `One lens cracked.`, `Liam could not see the board clearly.`, `Liam moved to a seat in the front row.`],
        [`The baker forgot to set a timer.`, `The bread baked too long.`, `The bread burned.`, `The bakery had no bread to sell that morning.`],
        [`The class sold cookies at the fair.`, `The class raised two hundred dollars.`, `The class bought new books.`, `The classroom library had more books to read.`],
        [`Snow fell all night.`, `The roads were covered with snow.`, `School was canceled.`, `Kids went sledding on the hill.`],
        [`Ana spilled juice on her homework.`, `The ink smeared.`, `The teacher could not read it.`, `Ana had to copy it over.`],
        [`Wolves returned to the park.`, `The wolves hunted elk.`, `Fewer elk ate the young willow trees.`, `The willow trees grew taller.`],
        [`The puppy chewed through the charger cord.`, `The tablet could not be charged.`, `The tablet's battery died.`, `Nobody could watch the movie on the trip.`],
    ];

    // ── Explain the chain (open writing) ──
    const EXPLAIN = [
        { p: `Maple Street School started a "walk to school" day every Wednesday. On those days, fewer parents drove their kids to school, so there were fewer cars in the drop-off line. With less traffic, the crossing guard said the street felt much safer.`, q: `Explain how "walk to school" day made the street safer.`, s: `Because kids walked to school on Wednesdays, fewer parents drove them. As a result, there were fewer cars in the drop-off line, so there was less traffic and the street was safer.` },
        { p: `When Ivy's family got a puppy, Ivy walked him every day after school. The walks took her all around the neighborhood, so she started meeting neighbors she had never talked to. One of them, Mr. Yoon, invited her to help in the community garden.`, q: `Explain how getting a puppy led to Ivy helping in the community garden.`, s: `Because Ivy got a puppy, she walked him around the neighborhood every day. The walks helped her meet new neighbors, and one of them, Mr. Yoon, invited her to help in the garden.` },
        { p: `A beaver built a dam across a small stream. The water backed up behind the dam and formed a pond. Frogs and fish moved into the pond, and soon herons came to hunt them.`, q: `Explain how one beaver's dam brought herons to the area.`, s: `The beaver's dam blocked the stream, so a pond formed. Frogs and fish moved into the pond. Because there was food to hunt, herons came too.` },
        { p: `The town of Riverton put new lights in the park. Because the park was bright at night, families started taking evening walks there. With more people around, the ice cream stand stayed open later, and it sold twice as many cones.`, q: `Explain why the ice cream stand sold more cones.`, s: `The new lights made the park bright at night, so families started walking there in the evening. Because more people were around, the ice cream stand stayed open later and sold more cones.` },
        { p: `Carlos forgot to charge his tablet before a long car trip. The battery died after an hour. With nothing to watch, he looked out the window and spotted a hawk circling over a field. He was so curious that he asked for a bird book for his birthday.`, q: `Explain how a dead battery led to Carlos's birthday wish.`, s: `Carlos forgot to charge his tablet, so the battery died. Because he had nothing to watch, he looked out the window and saw a hawk. The hawk made him curious about birds, so he asked for a bird book.` },
        { p: `In spring, the snow high in the mountains melts. The melted water runs down into the rivers, so the rivers rise and flow faster. Rafting companies wait for this time of year, because fast water makes their rafting trips more exciting.`, q: `Explain how melting snow affects rafting companies.`, s: `When the mountain snow melts, the water runs into the rivers. As a result, the rivers rise and flow faster. Fast water makes rafting more exciting, so rafting companies are busy in spring.` },
        { p: `A big storm knocked down the old oak tree in the schoolyard. Without its shade, the playground got very hot in the afternoon. The students wrote letters to the principal, and the parents' group raised money to plant three new trees.`, q: `Explain how the storm led to three new trees.`, s: `The storm knocked down the oak tree, so the playground had no shade and got very hot. Because of the heat, students wrote letters, and the parents raised money to plant new trees.` },
        { p: `When Hana broke her arm, she could not play the piano for six weeks. She was bored, so her grandmother taught her to sing her favorite songs instead. Hana loved singing so much that she joined the school choir.`, q: `Explain how a broken arm led Hana to join the choir.`, s: `Because Hana broke her arm, she could not play the piano. She was bored, so her grandmother taught her to sing. Hana loved singing, so she joined the choir.` },
        { p: `For many years, factories in one city let thick smoke pour into the air. The dirty air made many people cough and have trouble breathing. Then the city passed a law that made factories clean their smoke. Within a few years, the sky was clearer and fewer people got sick.`, q: `Explain how the new law helped people.`, s: `The law made factories clean their smoke, so less smoke went into the air. As a result, the air became cleaner. Because the air was cleaner, fewer people coughed or got sick.` },
        { p: `Our class noticed that lots of paper was thrown away every day. We put a blue recycling bin in every classroom. Now the paper gets recycled instead of going to the landfill, and the school's trash bags are much lighter.`, q: `Explain how the blue bins changed the school's trash.`, s: `Because every classroom got a blue bin, paper went into the recycling instead of the trash. As a result, less paper went to the landfill and the trash bags were much lighter.` },
        { p: `Pedro's grandmother gave him her old camera. He started taking pictures of birds in the park every weekend. His photos got so good that the town newspaper printed one, and now neighbors ask Pedro to take pictures of their pets.`, q: `Explain how Grandma's gift led to neighbors asking Pedro for pictures.`, s: `Because Grandma gave Pedro a camera, he practiced taking bird pictures every weekend. His photos got so good that the newspaper printed one. People saw it, so now neighbors ask him to photograph their pets.` },
        { p: `The lake froze earlier than usual this winter. The ducks that usually stay all winter could not find open water to swim and feed in, so they flew south. Without the ducks, the park was much quieter.`, q: `Explain why the park was quieter this winter.`, s: `The lake froze early, so the ducks could not find open water. Because of that, they flew south. With the ducks gone, the park was much quieter.` },
    ];
    const CHAIN_CHECK = ['I started with the first cause.', 'I explained each link in the chain, in order.', 'I used signal words such as <b>because</b>, <b>so</b> or <b>as a result</b>.', 'I ended with the final effect the question asks about.'];

    // ── Fiction and poems ──
    const FICTION = [
        {
            title: 'The Kite That Got Away', tag: 'Realistic fiction',
            paras: [
                `Nora spent all Saturday morning building a kite from red paper and two thin sticks. When it was finished, she looked everywhere for the strong kite string her uncle had given her, but it was gone. Because she couldn't find it, she tied on a ball of thin sewing thread instead.`,
                `At the park, the kite climbed higher and higher. Nora laughed and let out more thread. Then a strong gust of wind roared across the field. The thin thread could not hold the kite, so it snapped with a loud <i>ping!</i>`,
                `The kite sailed over the fence and landed at the top of a tall maple tree in Mr. Ortiz's yard. Nora's shoulders slumped. She had never even talked to Mr. Ortiz, because he always seemed so grumpy.`,
                `She knocked on his door anyway. To her surprise, Mr. Ortiz smiled and pulled out a long ladder. "I used to fly kites when I was your age," he said as he climbed up and gently untangled the kite.`,
                `Then Mr. Ortiz handed Nora a spool of heavy fishing line. "This won't snap," he promised. The next Saturday, Nora's kite flew higher than ever, and Mr. Ortiz watched from his porch, waving.`,
            ],
            qs: [
                [`Why did Nora tie sewing thread to her kite?`, `She could not find her strong kite string.`, [`The sewing thread was stronger.`, `Mr. Ortiz gave her the thread.`, `She wanted the kite to fly higher.`], `Reread paragraph 1. Look for the word <b>because</b>.`, `Paragraph 1 says, "Because she couldn't find it, she tied on... thread." The missing string is the cause.`],
                [`What happened because of the strong gust of wind?`, `The thin thread snapped.`, [`Nora let out more thread.`, `The kite climbed higher and higher.`, `Nora knocked on Mr. Ortiz's door.`], `Find the gust of wind in paragraph 2. What came right after it, because of it?`, `The thread "could not hold the kite, so it snapped." Letting out thread happened before the gust, so it is not an effect of it.`],
                [`Which word in paragraph 2 signals an effect?`, `so`, [`then`, `more`, `across`], `Effect signal words include <b>so</b> and <b>as a result</b>.`, `"...so it snapped" — <b>so</b> introduces the effect. <b>Then</b> only tells time order.`],
                [`Why had Nora never talked to Mr. Ortiz?`, `He always seemed grumpy to her.`, [`He lived far away.`, `He had taken her kite.`, `He was always flying kites.`], `Reread the last sentence of paragraph 3.`, `"She had never even talked to Mr. Ortiz, because he always seemed so grumpy."`],
                [`What was an effect of Mr. Ortiz giving Nora the fishing line?`, `Her kite flew higher than ever the next Saturday.`, [`The kite landed in the maple tree.`, `Nora built a kite from red paper.`, `Mr. Ortiz climbed the ladder.`], `An effect happens AFTER and BECAUSE of the cause. Look at paragraph 5.`, `With strong line that would not snap, the kite could fly higher than ever. The other choices happened before he gave her the line.`],
                { open: `Explain the chain of events that led to Nora's kite landing in the tree. Use <b>because</b> or <b>so</b>.`, sample: `Nora could not find her strong string, so she used thin sewing thread. A strong gust of wind snapped the thin thread, so the kite blew over the fence and landed in Mr. Ortiz's tree.`, check: ['I started with the missing kite string.', 'I explained that the wind snapped the thin thread.', 'I ended with the kite landing in the tree.', 'I used <b>because</b> or <b>so</b>.'], hint: `Start in paragraph 1 and follow each "because" and "so" to paragraph 3.`, sol: `Missing string → thin thread → wind snaps it → kite lands in the tree.` },
            ],
        },
        {
            title: 'Too Sour to Sell', tag: 'Realistic fiction',
            paras: [
                `On the first hot day of summer, Jada set up a lemonade stand at the end of her driveway. She squeezed twelve lemons, poured in cold water, and added lots of ice. In her hurry, she forgot to add any sugar.`,
                `Her first customer was Mrs. Kim from next door. She took one sip, and her whole face puckered up. "My, that is... very lemony," she said politely. The next two customers made the same face, and one of them quietly poured his cup into the grass.`,
                `Finally Jada tasted a cup herself. "Yuck!" she cried. "No wonder!" She ran inside, stirred in a big scoop of sugar, and tasted it again. This time it was sweet and tangy.`,
                `By noon, the temperature had climbed to ninety-five degrees. Because it was so hot, people walking to the pool stopped for a cold drink. Soon six people were waiting in line. By two o'clock, the pitcher was empty and Jada's jar held eighteen dollars.`,
                `Jada already had a plan for the money. The animal shelter down the street needed blankets for its puppies, so she bought three soft ones and dropped them off that evening. The puppies curled up on them right away.`,
            ],
            qs: [
                [`Why did the first customers make faces?`, `The lemonade had no sugar, so it was very sour.`, [`The lemonade was too sweet.`, `The lemonade was too warm.`, `They did not like Jada.`], `What did Jada forget in paragraph 1?`, `Jada forgot the sugar, so the lemonade was sour. That caused the puckered faces.`],
                [`What caused Jada to run inside?`, `She tasted the lemonade and found out it was sour.`, [`It was ninety-five degrees.`, `She had sold all her lemonade.`, `Mrs. Kim asked her to make more.`], `Reread paragraph 3.`, `She tasted it, said "Yuck!", and ran in to add sugar. The heat came later, at noon.`],
                [`According to paragraph 4, why did people walking to the pool stop?`, `It was very hot, and they wanted a cold drink.`, [`The lemonade was free.`, `The pool was closed.`, `Jada was giving away blankets.`], `Find the word <b>because</b> in paragraph 4.`, `"Because it was so hot, people walking to the pool stopped for a cold drink."`],
                [`What was an effect of the long line of customers?`, `The pitcher was empty by two o'clock.`, [`Jada forgot the sugar.`, `The temperature climbed.`, `Mrs. Kim's face puckered.`], `What happened after many people bought lemonade?`, `Lots of customers emptied the pitcher. The other choices happened earlier or were causes, not effects.`],
                [`Why did Jada buy blankets?`, `The animal shelter needed blankets for its puppies.`, [`Her own puppy was cold.`, `The blankets were on sale.`, `Mrs. Kim asked her to.`], `Reread paragraph 5. Look for <b>so</b>.`, `"The animal shelter... needed blankets for its puppies, so she bought three." The need is the cause.`],
                { open: `Jada's stand earned eighteen dollars. Give TWO causes from the story that helped her sell so much lemonade.`, sample: `Jada added sugar, so the lemonade tasted sweet and tangy instead of sour. Also, it was ninety-five degrees, so people walking to the pool wanted a cold drink.`, check: ['I named fixing the lemonade with sugar.', 'I named the hot weather.', 'I used details from paragraphs 3 and 4.'], hint: `Look at paragraphs 3 and 4. What changed about the lemonade? What was the weather like?`, sol: `Two causes: the lemonade was fixed with sugar, and the hot day made people thirsty.` },
            ],
        },
        {
            title: 'The Best Snow Fort on Maple Street', tag: 'Realistic fiction',
            paras: [
                `All night, heavy snow fell on the town of Pine Hollow. By morning, more than a foot of snow covered the roads. As a result, the school district announced a snow day, and Theo and his sister Lina cheered so loudly that their dog started barking.`,
                `The two of them pulled on boots and coats and rushed outside to build a snow fort. Theo was so excited that he forgot his gloves. After twenty minutes of packing snow, his fingers were red and stinging with cold, so he had to go back inside.`,
                `While Theo warmed his hands, Lina kept working. She tried to make the walls taller, but the fresh snow was dry and powdery. It would not stick together, and the wall kept crumbling.`,
                `Theo had an idea. He remembered from science class that slightly wet snow packs better. They filled a bucket with snow, poured in a little water, and pressed the snow into bricks. The wet bricks held together, and the walls grew tall and strong.`,
                `When the neighbors saw the fort, four more kids came to help. By afternoon the fort had two rooms and a tunnel. Dad brought out mugs of hot cocoa, and everyone agreed it was the best snow day ever.`,
            ],
            qs: [
                [`What caused the snow day?`, `More than a foot of snow fell during the night.`, [`The dog started barking.`, `Theo and Lina cheered loudly.`, `The school's heater broke.`], `Reread paragraph 1. Look for <b>As a result</b>.`, `The heavy snow came first; "as a result," school was canceled. The cheering and barking were effects of the snow day.`],
                [`Why did Theo have to go back inside?`, `He forgot his gloves, and his fingers got too cold.`, [`Lina told him the fort was finished.`, `He wanted a mug of hot cocoa.`, `The neighbors came to help.`], `Reread paragraph 2.`, `No gloves → red, stinging fingers → "so he had to go back inside."`],
                [`Why did Lina's wall keep crumbling?`, `The fresh snow was dry and powdery, so it would not stick.`, [`The snow was too wet.`, `Theo knocked it over.`, `The dog jumped on it.`], `Reread paragraph 3.`, `Dry, powdery snow does not stick together. "Too wet" is the opposite of what the story says.`],
                [`What was the effect of adding a little water to the snow?`, `The snow bricks held together.`, [`The snow melted away.`, `Theo's fingers got cold.`, `School was canceled.`], `Reread paragraph 4.`, `Slightly wet snow packs better, so "the wet bricks held together" and the walls grew tall.`],
                [`Which sentence from the story shows a cause and its effect?`, `"His fingers were red and stinging with cold, so he had to go back inside."`, [`"Theo had an idea."`, `"By afternoon the fort had two rooms and a tunnel."`, `"Dad brought out mugs of hot cocoa."`], `Look for a sentence with a signal word that connects a reason and a result.`, `The cold fingers (cause) made him go inside (effect), joined by <b>so</b>.`],
                { open: `Why did four more kids come to help? What happened because they helped?`, sample: `Four more kids came because they saw the fort. Because they helped, the fort grew to have two rooms and a tunnel by afternoon.`, check: ['I told why the kids came (they saw the fort).', 'I told the effect (two rooms and a tunnel).', 'I used details from paragraph 5.'], hint: `Reread paragraph 5. Find a cause and an effect.`, sol: `Cause: they saw the fort. Effect of their help: two rooms and a tunnel.`, lines: 2 },
            ],
        },
        {
            title: 'The Shark Book', tag: 'Realistic fiction',
            paras: [
                `Ravi loved the library's book about sharks so much that he read it everywhere: at breakfast, in the car, and on the bus. One Tuesday he was reading it on the bus when his friend Sam waved from the sidewalk. Ravi set the book down on the seat, grabbed his backpack, and hurried off to see what Sam wanted.`,
                `That night, Ravi could not find the shark book anywhere. He checked under his bed, in the laundry basket, and even in the refrigerator. The book was due on Friday.`,
                `Friday came, and the book was still missing. Because the book was overdue, the librarian, Ms. Bell, explained that Ravi could not check out anything new until it was returned. Ravi felt terrible. He had been waiting all week for a new book about dinosaurs.`,
                `That night, Ravi thought back to Tuesday. He pictured himself on the bus, setting the book down on the seat. The next morning he asked Mr. Hale, the bus driver, about it. Mr. Hale opened a box marked LOST AND FOUND, and there was the shark book, safe and dry.`,
                `Ravi returned it that afternoon and checked out the dinosaur book. From then on he kept a cloth bag in his backpack just for library books, so he never left one behind again.`,
            ],
            qs: [
                [`Why did Ravi leave the book on the bus?`, `He set it down and hurried off to see Sam.`, [`He wanted Mr. Hale to read it.`, `The book was due on Friday.`, `He was tired of reading about sharks.`], `Reread the end of paragraph 1.`, `Sam waved, so Ravi put the book down and rushed off without it.`],
                [`What happened because the book was overdue?`, `Ravi could not check out a new book.`, [`Ravi read it at breakfast.`, `Mr. Hale opened the lost-and-found box.`, `Ravi got the dinosaur book.`], `Find <b>Because</b> in paragraph 3.`, `"Because the book was overdue... Ravi could not check out anything new."`],
                [`What helped Ravi finally figure out where the book was?`, `He thought back and pictured himself on the bus.`, [`Ms. Bell told him where it was.`, `Sam found it on the sidewalk.`, `He found it in the refrigerator.`], `Reread paragraph 4.`, `Thinking back to Tuesday made him remember the bus seat, so he asked the bus driver.`],
                [`How did Ravi feel when he could not check out the dinosaur book?`, `terrible`, [`proud`, `bored`, `excited`], `Reread paragraph 3. The overdue book caused a feeling.`, `"Ravi felt terrible." He had been waiting all week for that book.`],
                [`What was the effect of Ravi keeping a cloth bag for library books?`, `He never left a library book behind again.`, [`He lost the shark book.`, `The book became overdue.`, `He read the book on the bus.`], `Reread the last sentence.`, `"...so he never left one behind again." The bag is the cause; the other choices happened before it.`],
                { open: `Write the cause-and-effect chain in this story, from Ravi setting the book down to Ravi getting the dinosaur book. Include at least three links.`, sample: `Ravi set the book down on the bus, so he lost it. Because the book was overdue, he could not check out the dinosaur book. He remembered the bus, so he asked Mr. Hale, who found it in the lost and found. Because he returned it, he could check out the dinosaur book.`, check: CHAIN_CHECK, hint: `Each event causes the next one. Go paragraph by paragraph.`, sol: `Book left on bus → lost → overdue → can't borrow → remembers bus → found → returned → dinosaur book.`, lines: 4 },
            ],
        },
        {
            title: 'One Thing Led to Another', tag: 'Poem', poem: true,
            paras: [
                [`My alarm clock forgot how to ring,`, `So I slept till a quarter past eight.`, `I jumped out of bed in my pajamas —`, `I knew I was going to be late!`],
                [`I raced through the kitchen so quickly`, `I left my lunch box on the chair.`, `I dashed for the bus with no breakfast`, `And a terrible tangle of hair.`],
                [`At noon, when my stomach was grumbling,`, `I opened my backpack to eat.`, `No sandwich, no apple, no pretzels —`, `Not even a crumb of a treat!`],
                [`But Maddie, who sits right beside me,`, `Said, "Here, have half of my bread."`, `She shared all her grapes and her crackers,`, `And that's how this hungry kid fed.`],
                [`Tomorrow I'll set two alarm clocks`, `And pack up my lunch the night before.`, `But if I forget, I know someone`, `Who'll share, since she's kind to the core.`],
            ],
            qs: [
                [`Why did the speaker sleep until a quarter past eight?`, `The alarm clock did not ring.`, [`The speaker stayed up too late.`, `The speaker felt sick.`, `Maddie forgot to call.`], `Reread the first two lines of stanza 1.`, `"My alarm clock forgot how to ring, / So I slept till a quarter past eight."`],
                [`Which word in stanza 1 signals an effect?`, `So`, [`till`, `knew`, `late`], `Which word joins a reason to what happened because of it?`, `"...forgot how to ring, / <b>So</b> I slept..." — <b>so</b> introduces the effect.`],
                [`Why did the speaker leave the lunch box on the chair?`, `The speaker raced through the kitchen too quickly.`, [`The speaker was not hungry.`, `Maddie had an extra lunch.`, `The lunch box was broken.`], `Reread stanza 2.`, `Rushing ("raced... so quickly") caused the forgotten lunch box.`],
                [`What was the effect of forgetting the lunch box?`, `The speaker had nothing to eat at noon.`, [`The alarm clock did not ring.`, `The speaker missed the bus.`, `The speaker's hair was tangled.`], `Reread stanza 3.`, `At noon there was "no sandwich, no apple, no pretzels." The poem never says the bus was missed.`],
                [`What does the speaker plan to do because of what happened?`, `Set two alarm clocks and pack lunch the night before.`, [`Buy a new lunch box.`, `Sit next to someone else.`, `Skip breakfast every day.`], `Reread stanza 5.`, `The bad morning caused the speaker to make a better plan: two alarms and packing lunch early.`],
                { open: `How did Maddie solve the speaker's problem at lunch? Use words from stanza 4.`, sample: `Because the speaker had no lunch, Maddie shared half of her bread, her grapes, and her crackers.`, check: ['I named the problem (no lunch).', 'I told what Maddie shared.', 'I used words from stanza 4.'], hint: `Stanza 4 tells what Maddie did.`, sol: `Maddie shared her bread, grapes, and crackers, so the speaker got to eat.`, lines: 2 },
            ],
        },
        {
            title: 'The Volcano That Would Not Erupt', tag: 'Realistic fiction',
            paras: [
                `For the science fair, Mia built a volcano out of clay and painted it brown with orange streaks. At the top was a small cup. Her plan was simple: put baking soda in the cup, pour in vinegar, and watch the foam bubble over like lava.`,
                `On the morning of the fair, Mia set up her table next to Jonah's robot. When the judges arrived, she scooped baking soda into the cup and poured in the liquid from her bottle. Nothing happened. Not one bubble. The judges waited politely while Mia's cheeks turned pink.`,
                `"May I see your bottle?" asked one judge. Mia held it up, and her stomach dropped. The label said WATER. In her rush that morning, she had grabbed the wrong bottle from the kitchen counter. Baking soda and water do not foam, because the fizz comes from a reaction between baking soda and an acid such as vinegar.`,
                `Jonah leaned over. "My dad packed vinegar to clean my robot's wheels," he whispered, and he passed her the bottle. Mia poured it in. Instantly, foam bubbled up and spilled down the sides of the volcano. The crowd clapped.`,
                `Mia did not win first place, but the judges gave her a ribbon for "Best Problem Solving." That night she taped a note to the kitchen counter: CHECK THE LABEL!`,
            ],
            qs: [
                [`Why didn't the volcano erupt the first time?`, `Mia poured in water instead of vinegar.`, [`The cup was too small.`, `The judges were watching.`, `Jonah's robot was in the way.`], `Reread paragraph 3. What did the label say?`, `The bottle held water, and baking soda and water do not foam.`],
                [`Why had Mia grabbed the wrong bottle?`, `She was in a rush that morning.`, [`The bottles had no labels.`, `Jonah switched the bottles.`, `She wanted to try something new.`], `Reread paragraph 3.`, `"In her rush that morning, she had grabbed the wrong bottle." The bottle did have a label, so that choice is wrong.`],
                [`According to paragraph 3, what makes the foam?`, `A reaction between baking soda and an acid such as vinegar`, [`Mixing baking soda with water`, `Painting the clay orange`, `Shaking the bottle hard`], `Find <b>because</b> in the last sentence of paragraph 3.`, `"...the fizz comes from a reaction between baking soda and an acid such as vinegar."`],
                [`What was the effect of Jonah sharing his vinegar?`, `The volcano finally foamed over.`, [`Mia's cheeks turned pink.`, `Mia saw that the label said WATER.`, `Mia won first place.`], `Reread paragraph 4.`, `With vinegar, the reaction worked and foam spilled down the sides. Mia did not win first place.`],
                [`Why did the judges give Mia a ribbon?`, `She solved her problem right in front of them.`, [`Her volcano was the biggest.`, `She won first place.`, `Her robot worked the best.`], `Look at the name of the ribbon in paragraph 5.`, `The ribbon was for "Best Problem Solving," because she fixed her mistake.`],
                { open: `Why did Mia tape a note to the kitchen counter? Use a clue from the story.`, sample: `Mia taped up "CHECK THE LABEL!" because she grabbed the wrong bottle from that counter in a rush. She wants to remember to read labels next time.`, check: ['I explained the mistake with the bottle.', 'I used a clue from the story.', 'I used <b>because</b> or <b>so</b>.'], hint: `Where did Mia grab the wrong bottle?`, sol: `The mistake (wrong bottle from the counter) caused her to leave a reminder.`, lines: 2 },
            ],
        },
        {
            title: 'Rabbits in the Lettuce', tag: 'Realistic fiction',
            paras: [
                `Every spring, Grandma Rosa planted lettuce, carrots, and beans in the garden behind her house. This year, Eli helped her. They watered the rows every morning, and soon little green leaves poked out of the soil.`,
                `One morning, Eli ran outside and gasped. Half of the lettuce had been nibbled down to the stems. Tiny round droppings were scattered between the rows. "Rabbits," Grandma said, shaking her head.`,
                `Eli wanted to scare the rabbits away, so he made a scarecrow from an old shirt and a mop. The next morning, more lettuce was gone. The rabbits did not seem to care about the scarecrow at all. One was even sitting right under it!`,
                `Grandma had a better idea. She and Eli bought a roll of wire fence and buried the bottom edge a few inches deep, because rabbits can dig under a fence that just sits on top of the ground. They also planted marigolds around the edge, since Grandma said many rabbits dislike their strong smell.`,
                `After that, the lettuce grew back thick and green. By July, Grandma and Eli were picking so many vegetables that they had extra. They filled a basket for the neighbors, who brought back a blueberry pie.`,
            ],
            qs: [
                [`What caused half of the lettuce to disappear?`, `Rabbits nibbled it.`, [`Eli forgot to water it.`, `The marigolds crowded it out.`, `The scarecrow knocked it over.`], `Reread paragraph 2. What clues did Eli find?`, `The lettuce was nibbled, there were droppings, and Grandma said, "Rabbits."`],
                [`Why did Eli make a scarecrow?`, `He wanted to scare the rabbits away.`, [`Grandma asked him to decorate the garden.`, `He had an extra mop.`, `Crows were eating the beans.`], `Find <b>so</b> in paragraph 3.`, `"Eli wanted to scare the rabbits away, so he made a scarecrow."`],
                [`What was the effect of the scarecrow?`, `Nothing changed; the rabbits kept eating the lettuce.`, [`The rabbits ran away for good.`, `The lettuce grew back.`, `Grandma bought a fence.`], `Reread paragraph 3. Did the scarecrow work?`, `More lettuce was gone, and a rabbit sat right under it. Not every cause has the effect we hope for!`],
                [`Why did they bury the bottom of the fence?`, `Rabbits can dig under a fence that sits on top of the ground.`, [`To keep the fence from blowing away`, `To make room for the marigolds`, `Because Grandma liked how it looked`], `Find <b>because</b> in paragraph 4.`, `"...because rabbits can dig under a fence that just sits on top of the ground."`],
                [`What happened because the garden grew so many vegetables?`, `Grandma and Eli gave a basket to the neighbors.`, [`Rabbits ate the lettuce.`, `They bought a roll of fence.`, `Eli made a scarecrow.`], `Reread paragraph 5.`, `They had extra vegetables, so they shared them. The other choices happened earlier.`],
                { open: `The neighbors brought a blueberry pie. Explain the chain of causes that led to the pie, starting with the fence.`, sample: `The buried fence and marigolds kept the rabbits out, so the lettuce grew back. The garden grew so many vegetables that Grandma and Eli had extra, so they gave a basket to the neighbors. Because of the gift, the neighbors brought back a pie.`, check: CHAIN_CHECK, hint: `Fence → lettuce → extra vegetables → ? → pie.`, sol: `Fence keeps rabbits out → garden grows → extra vegetables → basket for neighbors → pie.`, lines: 4 },
            ],
        },
        {
            title: 'The Broken Window', tag: 'Realistic fiction',
            paras: [
                `Luis and his cousin Teresa were practicing soccer kicks in the backyard. "Watch this!" Luis shouted. He kicked the ball as hard as he could, but it curved to the left. CRASH! The ball smashed through the window of Mrs. Abebe's garage next door.`,
                `Teresa's eyes went wide. "Let's just go inside," she whispered. "Nobody saw." But Luis felt a heavy knot in his stomach. He knew Mrs. Abebe would find the broken glass, and she might think someone had broken in.`,
                `So Luis walked next door and rang the bell. His voice shook as he explained what had happened. Mrs. Abebe looked at the window and sighed. Then she said, "Thank you for telling me the truth. Because you were honest, I am not angry. But a new pane of glass costs money."`,
                `Luis offered to help pay. For the next three Saturdays, he raked leaves and swept Mrs. Abebe's porch. While they worked, she told him stories about growing up in Ethiopia and showed him how to measure a window for new glass.`,
                `On the last Saturday, Luis helped her put in the new pane. It fit perfectly. "You have a good eye," Mrs. Abebe said. Now Luis practices his kicks at the park, where there are no windows nearby, and he still visits Mrs. Abebe every week.`,
            ],
            qs: [
                [`What caused the garage window to break?`, `Luis's kick curved, and the ball hit it.`, [`Teresa threw the ball at it.`, `Someone broke into the garage.`, `Mrs. Abebe was fixing it.`], `Reread paragraph 1.`, `Luis kicked hard, the ball curved left, and it smashed the window.`],
                [`Why did Luis feel a heavy knot in his stomach?`, `He knew Mrs. Abebe would find the glass and might think someone broke in.`, [`He was hungry.`, `Teresa was angry at him.`, `He had kicked the ball too softly.`], `Reread paragraph 2.`, `Luis worried about what Mrs. Abebe would think. That worry caused the knot.`],
                [`According to Mrs. Abebe, why was she not angry?`, `Luis was honest with her.`, [`The window was already old.`, `Teresa paid for the glass.`, `She did not like that window.`], `Find <b>Because</b> in paragraph 3.`, `"Because you were honest, I am not angry."`],
                [`What was an effect of Luis working on Saturdays?`, `He helped pay for the glass and got to know Mrs. Abebe.`, [`The ball broke the window.`, `Teresa wanted to go inside.`, `Luis's voice shook.`], `Reread paragraphs 4 and 5.`, `Working helped pay for the glass, and while they worked she told him stories. The other choices happened before.`],
                [`Why does Luis practice at the park now?`, `There are no windows nearby to break.`, [`Mrs. Abebe will not let him visit.`, `Teresa practices there too.`, `His backyard has no grass.`], `Reread the last paragraph.`, `He practices "at the park, where there are no windows nearby," so he won't break another one.`],
                { open: `Copy the sentence from paragraph 3 that shows cause and effect. Then write the cause and the effect.`, sample: `"Because you were honest, I am not angry." Cause: Luis was honest. Effect: Mrs. Abebe is not angry.`, check: ['I copied the sentence with <b>Because</b>.', 'I named the cause: Luis was honest.', 'I named the effect: Mrs. Abebe is not angry.'], hint: `Look for a signal word in what Mrs. Abebe says.`, sol: `The sentence with "Because": honesty (cause) → not angry (effect).`, lines: 3 },
            ],
        },
        {
            title: 'Game Night by Lantern Light', tag: 'Realistic fiction',
            paras: [
                `The storm began just after dinner. Rain drummed on the roof, and thunder rumbled. Then a bright flash lit up the sky, there was a loud crack, and every light in the Chen family's apartment went dark. The refrigerator stopped humming, and the TV went silent.`,
                `"The storm must have knocked out the power," Dad said. Since the TV was off, nobody could finish the movie. Kevin's tablet battery was almost empty, too, so he couldn't play his game. "What are we supposed to do now?" he groaned.`,
                `Mom found a camping lantern and an old board game in the hall closet. The family sat around the table in the warm glow and played. Grandma, who usually went to bed early, stayed up late because she kept winning.`,
                `Soon everyone was laughing. Kevin's little sister, Amy, invented silly new rules, and Dad told stories about a blackout when he was a boy. Nobody even noticed the time until the lights suddenly flickered back on at ten o'clock.`,
                `Kevin looked at the bright kitchen and then at the game board. "Can we turn the lights back off?" he asked. Everyone laughed. From that night on, the Chen family has had a lantern game night every Friday, storm or no storm.`,
            ],
            qs: [
                [`What caused the lights to go out?`, `The storm knocked out the power.`, [`Kevin's tablet battery died.`, `Mom turned them off for game night.`, `The refrigerator stopped humming.`], `Reread paragraphs 1 and 2. What does Dad say?`, `Dad says the storm knocked out the power. The refrigerator stopping was an EFFECT of the power going out, not the cause.`],
                [`Why couldn't the family finish the movie?`, `The TV was off because there was no power.`, [`The movie was too long.`, `Grandma went to bed early.`, `They were playing a board game.`], `Find <b>Since</b> in paragraph 2.`, `"Since the TV was off, nobody could finish the movie." <b>Since</b> can mean "because."`],
                [`Why did Grandma stay up late?`, `She kept winning the game.`, [`She was afraid of the storm.`, `She was waiting for the lights.`, `Dad was telling stories.`], `Reread the end of paragraph 3.`, `"...stayed up late because she kept winning."`],
                [`What was an effect of the family playing together?`, `Everyone was laughing, and nobody noticed the time.`, [`The power went out.`, `The TV went silent.`, `Kevin's battery ran low.`], `Reread paragraph 4.`, `Playing together made everyone laugh and lose track of time. The other choices happened before the game.`],
                [`Why does the Chen family now have a game night every Friday?`, `They had so much fun playing during the blackout.`, [`The power goes out every Friday.`, `Their TV is still broken.`, `Grandma goes to bed early on Fridays.`], `Think about Kevin's question in paragraph 5.`, `Kevin even wanted the lights off again. The fun caused a new family tradition.`],
                { open: `Explain how a storm led to a new family tradition. Use at least two cause-and-effect links.`, sample: `The storm knocked out the power, so the family could not watch TV. Because they had nothing to do, they played a board game by lantern light. They had so much fun that they started a game night every Friday.`, check: CHAIN_CHECK, hint: `Storm → power out → ? → ? → game night.`, sol: `Storm → no power → no TV → board game → fun → weekly game night.`, lines: 4 },
            ],
        },
        {
            title: 'Where Is Biscuit?', tag: 'Realistic fiction',
            paras: [
                `Room 12 had a class hamster named Biscuit. Every Friday a different student took him home for the weekend. This week it was Ada's turn, but on Thursday afternoon, Biscuit's cage was empty.`,
                `The class searched everywhere: under desks, behind the bookshelf, and inside the costume box. Mr. Patel checked the cage. "Look," he said, pointing to the little door. "The latch didn't click all the way. Someone must have closed it in a hurry, and Biscuit pushed it open."`,
                `Hamsters are most active at night, so Mr. Patel had an idea. Before going home, he placed a few sunflower seeds in a line on the floor near the coat closet. He sprinkled a little flour beside them, so any tiny footprints would show.`,
                `On Friday morning, the seeds were gone, and tiny white footprints led straight into the coat closet. There was Biscuit, curled up asleep inside Ada's winter boot!`,
                `The class never wanted that to happen again. They wrote a Hamster Checklist and taped it to the cage: 1. Close the door. 2. Click the latch. 3. Pull gently to check. Ada took Biscuit home that afternoon, and she checked the latch three times.`,
            ],
            qs: [
                [`Why was Biscuit's cage empty?`, `The latch didn't click shut, so Biscuit pushed the door open.`, [`Ada took him home early.`, `Mr. Patel let him out to play.`, `The class put him in the costume box.`], `Reread what Mr. Patel says in paragraph 2.`, `Mr. Patel explains that the latch didn't click all the way, so Biscuit pushed the door open.`],
                [`Why did Mr. Patel put the seeds out at night?`, `Hamsters are most active at night, so Biscuit might come out to eat.`, [`The class wanted to plant sunflowers.`, `Biscuit only eats in the morning.`, `He wanted to feed the birds.`], `Reread the first sentence of paragraph 3.`, `"Hamsters are most active at night, so Mr. Patel had an idea."`],
                [`Why did Mr. Patel sprinkle flour beside the seeds?`, `So any tiny footprints would show.`, [`To make the floor slippery`, `To bake hamster treats`, `To clean the floor`], `Reread the last sentence of paragraph 3.`, `The flour would stick to Biscuit's feet and leave a trail.`],
                [`What was the effect of the flour?`, `White footprints led the class to Biscuit.`, [`Biscuit fell asleep in a boot.`, `The latch did not click.`, `Ada took Biscuit home.`], `Reread paragraph 4.`, `The flour made footprints that "led straight into the coat closet."`],
                [`Why did the class write a Hamster Checklist?`, `They did not want Biscuit to escape again.`, [`Mr. Patel lost his list.`, `Ada asked for more chores.`, `The cage was brand new.`], `Reread the first sentence of paragraph 5.`, `"The class never wanted that to happen again," so they made a checklist.`],
                { open: `Ada checked the latch three times. What caused her to be so careful? Use clues from the story.`, sample: `Ada was careful because Biscuit had escaped when the latch did not click all the way. The class checklist also says to click the latch and pull to check.`, check: EVIDENCE, hint: `Think about what went wrong in paragraph 2.`, sol: `The escape (caused by an unclicked latch) made Ada careful.`, lines: 2 },
            ],
        },
        {
            title: 'The Show Must Go On', tag: 'Realistic fiction',
            paras: [
                `Maya had the biggest part in Room 9's spring play, <i>The Moon Garden</i>. She was the narrator, so she had more lines than anyone else. For three weeks she practiced every afternoon with her best friend, Sam, who held the script and checked every word she said.`,
                `The night before the play, Maya's big brother had his championship basketball game. Maya cheered and shouted for two whole hours, and his team won by one point! But the next morning, when Maya tried to say "Good morning," only a scratchy whisper came out. All that shouting had strained her voice.`,
                `Maya's eyes filled with tears. Because she could only whisper, Ms. Grant said she could not be the narrator. Nobody else had learned the narrator's lines, except Sam. He had heard them so many times during practice that he knew every word by heart. Ms. Grant asked Sam to take Maya's place.`,
                `Maya still wanted to help. Since she could not talk, Ms. Grant gave her a job that needed no voice: running the sound effects. Maya rang a chime whenever the moon rose and shook a sheet of metal to make thunder. Because she knew the script so well, every sound came exactly on time.`,
                `At the end, the audience clapped and cheered. Sam pulled Maya onto the stage, and they bowed together. The next week, Ms. Grant made a new rule for every class play: each big part would have a backup actor, just in case.`,
            ],
            qs: [
                [`Why did Maya have more lines than anyone else?`, `She was the narrator.`, [`She practiced with Sam.`, `Her brother's team won.`, `She ran the sound effects.`], `Reread paragraph 1. Look for <b>so</b>.`, `"She was the narrator, so she had more lines than anyone else." Being the narrator is the cause.`],
                [`What caused Maya to lose her voice?`, `She cheered and shouted for two hours at her brother's game.`, [`She practiced her lines too much.`, `She caught a cold in the rain.`, `Ms. Grant told her not to talk.`], `Reread paragraph 2.`, `The last sentence of paragraph 2 says, "All that shouting had strained her voice." The story never mentions rain or a cold.`],
                [`Why was Sam able to take Maya's place?`, `He had heard her lines so many times in practice that he knew them by heart.`, [`He already had the biggest part.`, `He was the best singer in the class.`, `Ms. Grant gave him the script that morning.`], `Reread paragraph 3.`, `Helping Maya practice for three weeks caused Sam to learn every word of her part.`],
                [`What was the effect of Maya knowing the script so well?`, `Every sound effect came exactly on time.`, [`She lost her voice.`, `She got to be the narrator.`, `Sam forgot his lines.`], `Find <b>Because</b> in paragraph 4.`, `"Because she knew the script so well, every sound came exactly on time."`],
                [`Why did Ms. Grant add a backup actor for every big part?`, `She wanted the class to be ready if an actor suddenly could not perform.`, [`Sam asked for a bigger part.`, `The audience did not like the play.`, `Maya wanted to quit the play.`], `Reread the last sentence. What does "just in case" mean?`, `Maya's lost voice showed that an actor might suddenly be unable to perform, so Ms. Grant planned ahead.`],
                { open: `Helping Maya practice turned out to save the play. Explain the chain from Sam helping her practice to the play going on.`, sample: `Sam helped Maya practice every afternoon, so he heard the narrator's lines many times and learned them by heart. Because he knew them, he could take Maya's place when she lost her voice. As a result, the play could still go on.`, check: CHAIN_CHECK, hint: `Sam practices with Maya → he learns the lines → ? → ?`, sol: `Practice → Sam knows the lines → Maya loses her voice → Sam takes her place → the play goes on.`, lines: 4 },
            ],
        },
        {
            title: 'Found: One Puppy', tag: 'Realistic fiction',
            paras: [
                `On a rainy Monday, Isla spotted a small brown puppy shivering under the slide at the park. It wore a red collar, but there was no name tag on it. Isla wrapped the puppy in her jacket and carried it home, because she could not leave it alone in the cold rain.`,
                `Isla's dad looked the puppy over. It was hungry but healthy. "Somebody must be missing this little guy," he said. Since the collar had no tag, they had no way to call the owner. So Isla made ten FOUND PUPPY posters with a drawing of the puppy and her dad's phone number, and they taped them up around the neighborhood.`,
                `The next morning, Isla ran out to check the posters. The rain had soaked through the paper, and the marker ink had run into blurry streaks. Nobody could read the phone number! Isla's shoulders slumped. Then she had an idea. She made new posters and slipped each one into a clear plastic sleeve to keep the rain off.`,
                `Meanwhile, Dad took the puppy to the vet. Many pets have a microchip, a tiny chip under the skin with a number that leads to the owner. The vet scanned the puppy, but it did not have one, so the posters were still their best hope.`,
                `That afternoon, the phone rang. A boy named Cole had seen one of the new posters on his way home from school. When he came to the door, the puppy wiggled, barked, and licked his face. "Pickles!" Cole shouted. His family thanked Isla and promised to buy a name tag that very day. Cole even invited Isla to visit Pickles anytime.`,
            ],
            qs: [
                [`Why did Isla carry the puppy home?`, `She could not leave it alone in the cold rain.`, [`Its name tag had her address on it.`, `Her dad asked her to find a puppy.`, `Cole asked her to take care of it.`], `Find <b>because</b> in paragraph 1.`, `"...because she could not leave it alone in the cold rain." The collar had no tag at all.`],
                [`Why couldn't Isla and her dad call the owner right away?`, `The collar had no name tag.`, [`Their phone was broken.`, `The puppy was sick.`, `The posters were blurry.`], `Find <b>Since</b> in paragraph 2.`, `"Since the collar had no tag, they had no way to call the owner." The blurry posters came the next day.`],
                [`What made the phone number on the first posters unreadable?`, `Rain soaked the paper and made the ink run.`, [`Isla forgot to write the number.`, `Someone tore the posters down.`, `The marker was the wrong color.`], `Reread paragraph 3.`, `The rain soaked through the paper, so the marker ink ran into blurry streaks.`],
                [`Why did Isla put the new posters in plastic sleeves?`, `To keep the rain off them`, [`To make them look shiny`, `Because the vet gave her the sleeves`, `So they would be easier to tape up`], `Reread the end of paragraph 3.`, `Rain ruined the first posters, so she protected the new ones "to keep the rain off."`],
                [`What was the effect of Cole seeing one of the new posters?`, `He came and got his puppy back.`, [`The ink ran into streaks.`, `The vet scanned the puppy.`, `Isla found the puppy under the slide.`], `Reread paragraph 5.`, `Seeing the poster led Cole to call and come get Pickles. The other choices happened earlier.`],
                { open: `Cole's family promised to buy a name tag. How would a name tag have changed what happened in this story?`, sample: `If the puppy had a name tag, Isla and her dad could have called the owner right away. Because of that, they would not have needed to make posters, and Cole would have gotten Pickles back sooner.`, check: ['I explained what a name tag would let them do (call the owner).', 'I told at least one effect, such as no posters needed.', 'I used details from the story.'], hint: `Look at paragraph 2. What could they NOT do because there was no tag?`, sol: `No tag → no way to call → posters needed. A tag would have let them call the owner right away.`, lines: 3 },
            ],
        },
    ];

    // ── Nonfiction ──
    const NONFICTION = [
        {
            title: "Beavers: Nature's Engineers", tag: 'Science article',
            paras: [
                `A beaver is a large rodent with strong orange front teeth that never stop growing. Because the teeth keep growing, beavers must gnaw on wood almost every day to wear them down. Luckily, gnawing is exactly what a beaver needs to do to build its home.`,
                `Beavers cut down small trees and drag the branches into a stream. They pile up the branches and pack the cracks with mud and stones. The pile, called a dam, blocks the water. As a result, the water backs up behind the dam and forms a deep, still pond.`,
                `Why go to all this trouble? Beavers are slow and clumsy on land, where wolves and other predators can catch them. In deep water, they are fast, graceful swimmers. In the middle of the pond, beavers build a lodge of sticks and mud. Its entrances are underwater, so predators cannot easily get inside.`,
                `A beaver pond changes the land around it, too. The still water becomes a home for frogs, ducks, fish, and insects. Water soaks into the ground, so nearby plants stay green even during dry summers. Mud settles to the bottom of the pond instead of washing downstream, which keeps the water downstream cleaner.`,
                `Not everyone is happy about beavers, though. Sometimes their ponds flood roads or farm fields. Some towns now put special pipes through dams. The pipes let some water flow out, so the pond stays at a safe level and the beavers can stay.`,
            ],
            qs: [
                [`Why must beavers gnaw on wood almost every day?`, `Their front teeth never stop growing.`, [`Their front teeth are too short.`, `They need to sharpen their claws.`, `Wolves chase them away from trees.`], `Find <b>Because</b> in paragraph 1.`, `"Because the teeth keep growing, beavers must gnaw on wood... to wear them down."`],
                [`What is the effect of a beaver dam on a stream?`, `The water backs up and forms a deep, still pond.`, [`The stream flows faster.`, `The beaver's teeth wear down.`, `The stream dries up completely.`], `Find <b>As a result</b> in paragraph 2.`, `The dam blocks the water; "as a result," a pond forms behind it.`],
                [`Why do beavers want deep water?`, `They swim fast in water but are slow on land, where predators can catch them.`, [`They cannot breathe on land.`, `Deep water is always warmer.`, `They need deep water to drink.`], `Reread paragraph 3.`, `Deep water keeps beavers safe because they are fast there and clumsy on land.`],
                [`Why are the lodge's entrances underwater?`, `So predators cannot easily get inside`, [`So the beavers can catch fish`, `Because the lodge sank`, `So mud can get inside`], `Find <b>so</b> near the end of paragraph 3.`, `"Its entrances are underwater, so predators cannot easily get inside."`],
                [`Which effect of beaver ponds is a PROBLEM for people?`, `Ponds sometimes flood roads or fields.`, [`Frogs and ducks find homes.`, `Nearby plants stay green.`, `Water downstream stays cleaner.`], `Paragraph 4 gives good effects. Paragraph 5 gives a problem.`, `Flooding roads and fields is the problem. The other three are helpful effects.`],
                { open: `Paragraph 4 tells several effects of a beaver pond. Write TWO of them.`, sample: `The pond becomes a home for frogs, ducks, fish, and insects. Also, water soaks into the ground, so nearby plants stay green during dry summers.`, check: ['I named two different effects.', 'Both effects come from paragraph 4.', 'I wrote in complete sentences.'], hint: `Look for what the pond does to animals, plants, and the water downstream.`, sol: `Any two: homes for animals; nearby plants stay green; cleaner water downstream.`, lines: 3 },
            ],
        },
        {
            title: 'Why Leaves Change Color', tag: 'Science article',
            paras: [
                `In summer, most leaves are green. The green comes from chlorophyll, a substance that helps a plant use sunlight to make food. A leaf is packed with so much chlorophyll that its green color covers up other colors hidden inside it.`,
                `As fall arrives, the days get shorter and the nights get cooler. With less sunlight, trees begin to shut down their food-making for the winter. They stop making new chlorophyll, and the old chlorophyll breaks down. As a result, the green fades away.`,
                `Now the hidden colors can finally show. Yellow and orange were in the leaf all summer long, but the green was covering them. Red and purple are different. Some trees, such as many maples, make these colors in the fall, especially when days are sunny and nights are cool but not freezing.`,
                `Weather affects how bright the colors are. A very dry summer can cause leaves to turn brown and drop early. An early hard frost can kill leaves before they show their best colors. A fall with sunny days and cool nights usually brings the brightest show.`,
                `Finally, the tree grows a thin layer of cells where each leaf stem joins the branch. This layer slowly cuts the leaf off, so it falls to the ground. Dropping its leaves helps the tree save water through the cold, dry winter.`,
            ],
            qs: [
                [`What makes most leaves green in summer?`, `chlorophyll`, [`red and purple colors`, `cool nights`, `a thin layer of cells`], `Reread paragraph 1.`, `"The green comes from chlorophyll."`],
                [`What causes the green color to fade in the fall?`, `The tree stops making chlorophyll, and the old chlorophyll breaks down.`, [`Rain washes the green away.`, `The leaves fall to the ground.`, `Frost paints the leaves new colors.`], `Find <b>As a result</b> in paragraph 2. What comes just before it?`, `No new chlorophyll + old chlorophyll breaking down → "As a result, the green fades away."`],
                [`Why can we see yellow and orange leaves in the fall?`, `Those colors were there all along, and the green no longer covers them.`, [`Trees make them only after a frost.`, `Sunlight paints them onto the leaves.`, `They come up from the soil.`], `Reread the first two sentences of paragraph 3.`, `Yellow and orange "were in the leaf all summer long, but the green was covering them."`],
                [`According to paragraph 4, what can a very dry summer cause?`, `Leaves turn brown and drop early.`, [`Brighter red leaves`, `More chlorophyll`, `Leaves that stay green all winter`], `Reread paragraph 4. Look for <b>cause</b>.`, `"A very dry summer can cause leaves to turn brown and drop early."`],
                [`Why do trees drop their leaves?`, `To save water through the cold, dry winter`, [`Because the leaves turn red`, `Because animals eat them`, `To make more chlorophyll`], `Reread the last sentence.`, `"Dropping its leaves helps the tree save water through the cold, dry winter."`],
                { open: `Use paragraph 2 to explain the chain: what starts the change, and what finally happens to the green color?`, sample: `In fall, the days get shorter, so there is less sunlight. Because of this, trees stop making new chlorophyll and the old chlorophyll breaks down. As a result, the green fades away.`, check: CHAIN_CHECK, hint: `Shorter days → less sunlight → ? → green fades.`, sol: `Shorter days → less sunlight → no new chlorophyll → old chlorophyll breaks down → green fades.`, lines: 3 },
            ],
        },
        {
            title: 'The Dust Bowl', tag: 'History article',
            paras: [
                `In the early 1900s, many farmers moved onto the Great Plains of the United States. The land was covered with prairie grasses that had deep roots. Those roots held the soil in place, even during strong winds and dry spells.`,
                `Farmers plowed up millions of acres of grass to plant wheat. For a few years, there was plenty of rain and wheat sold for a good price, so farmers plowed even more land.`,
                `Then, in the 1930s, a long drought struck. Month after month, little rain fell, and the wheat crops died. With no grass roots and no crops to hold it down, the dry topsoil turned to loose dust. When strong winds blew across the plains, they lifted the dust into the air.`,
                `Giant dust storms, called "black blizzards," rolled across the land. Some were so thick that the sky turned dark in the middle of the afternoon. Dust buried fences, filled houses, and made people and animals sick. Because farmers could not grow crops, many lost their farms, and thousands of families moved west to look for work.`,
                `Farmers and the government learned from the disaster. They planted long rows of trees, called shelterbelts, to slow the wind. Farmers learned to plow along the curves of the land and to leave plant stubble in their fields so roots would hold the soil. These changes helped protect the plains from another Dust Bowl.`,
            ],
            qs: [
                [`Before farmers came, what held the Great Plains soil in place?`, `The deep roots of prairie grasses`, [`Long rows of trees`, `Fields of wheat`, `Heavy rain every day`], `Reread paragraph 1.`, `"Those roots held the soil in place."`],
                [`Why did farmers plow even more land?`, `There was plenty of rain, and wheat sold for a good price.`, [`The drought killed the grass.`, `Dust storms covered their fields.`, `The government told them to plant trees.`], `Find <b>so</b> in paragraph 2.`, `Good rain and good prices came first, "so farmers plowed even more land." The drought came later.`],
                [`What caused the topsoil to turn to loose dust?`, `The drought killed the crops, and no roots were left to hold the dry soil.`, [`The shelterbelts blocked the rain.`, `Too much rain washed it away.`, `The black blizzards dropped it there.`], `Reread paragraph 3.`, `No rain → crops died → nothing to hold the dry soil → loose dust. The black blizzards were an effect, not the cause.`],
                [`Which was an EFFECT of the black blizzards?`, `Dust buried fences and made people and animals sick.`, [`Farmers plowed up the grass.`, `Prairie grass held the soil.`, `A long drought began.`], `Reread paragraph 4.`, `The storms buried fences and made people sick. The other choices happened before the storms.`],
                [`Why did people plant shelterbelts?`, `To slow the wind`, [`To sell the wood`, `To grow more wheat`, `To make shade for houses`], `Reread paragraph 5.`, `Shelterbelts were planted "to slow the wind," so it could not blow the soil away.`],
                { open: `The Dust Bowl was a chain of causes and effects. Write the chain in at least three steps, beginning with "Farmers plowed up the prairie grass."`, sample: `Farmers plowed up the prairie grass, so its roots no longer held the soil. Then a drought killed the crops, so the dry soil turned to dust. Strong winds lifted the dust, and as a result, huge dust storms rolled across the land.`, check: CHAIN_CHECK, hint: `Plowing → no roots → drought → dust → wind → storms.`, sol: `Plowed grass → no roots holding soil → drought kills crops → dry dust → wind → black blizzards → lost farms.`, lines: 4 },
            ],
        },
        {
            title: 'Hic! Why Do We Get Hiccups?', tag: 'Science article',
            paras: [
                `Hic! Almost everyone has had the hiccups. They can be funny, annoying, or even a little embarrassing. But what is actually happening inside your body?`,
                `Below your lungs is a dome-shaped muscle called the diaphragm. Each time you breathe in, the diaphragm tightens and pulls down, so air rushes into your lungs. When it relaxes, the air flows back out. Usually this happens smoothly, without your even thinking about it.`,
                `Sometimes the diaphragm gets irritated and suddenly squeezes on its own. This quick jerk makes you suck in air very fast. A split second later, the opening between your vocal cords snaps shut. The rushing air hits the closed opening, and that causes the "hic" sound.`,
                `What irritates the diaphragm? Eating too fast, gulping air, drinking fizzy soda, and eating a very big meal can all stretch the stomach, which sits just under the diaphragm. Sudden excitement can also set off a case of hiccups.`,
                `Most hiccups stop by themselves within a few minutes. People try many tricks to stop them, such as sipping water slowly or holding their breath. Scientists are not sure why these tricks work for some people. If you get hiccups often, eating slowly and avoiding fizzy drinks may help.`,
            ],
            qs: [
                [`What happens when the diaphragm tightens and pulls down?`, `Air rushes into your lungs.`, [`Your vocal cords snap shut.`, `Air flows back out.`, `You hiccup every time.`], `Find <b>so</b> in paragraph 2.`, `"...the diaphragm tightens and pulls down, so air rushes into your lungs."`],
                [`What causes the "hic" sound?`, `Rushing air hits the closed opening between the vocal cords.`, [`The stomach growls.`, `The diaphragm relaxes smoothly.`, `Soda bubbles pop in the throat.`], `Reread the last sentence of paragraph 3.`, `"The rushing air hits the closed opening, and that causes the 'hic' sound."`],
                [`According to paragraph 4, how can eating a very big meal lead to hiccups?`, `It stretches the stomach, which sits just under the diaphragm.`, [`It makes the vocal cords tired.`, `It makes you breathe very slowly.`, `It cools the body down.`], `Reread paragraph 4. Where is the stomach?`, `A big meal stretches the stomach, which can irritate the diaphragm right above it.`],
                [`Which is NOT named in the passage as a cause of hiccups?`, `Sleeping too long`, [`Eating too fast`, `Drinking fizzy soda`, `Sudden excitement`], `Check each choice against paragraph 4.`, `Paragraph 4 lists eating fast, gulping air, soda, big meals, and excitement. Sleep is never mentioned.`],
                [`Why might eating slowly help prevent hiccups?`, `Eating fast and gulping air can irritate the diaphragm.`, [`Slow eaters have stronger lungs.`, `Holding your breath always works.`, `Food tastes better when you eat slowly.`], `Connect paragraph 5 to the causes in paragraph 4.`, `If eating fast is a cause, eating slowly removes that cause.`],
                { open: `In your own words, explain the chain of events in paragraph 3 that makes a hiccup.`, sample: `First, the irritated diaphragm suddenly squeezes, so you suck in air fast. Then the opening between your vocal cords snaps shut. The rushing air hits the closed opening, and that makes the "hic" sound.`, check: CHAIN_CHECK, hint: `Diaphragm squeezes → ? → ? → "hic."`, sol: `Diaphragm jerks → air rushes in → vocal cords snap shut → air hits them → "hic."`, lines: 3 },
            ],
        },
        {
            title: 'Busy Bees, Full Plates', tag: 'Science article',
            paras: [
                `Take a bite of an apple, a strawberry, or an almond, and you can thank a bee. About one out of every three bites of food we eat comes from plants that need animals, mostly bees, to help them make fruit and seeds.`,
                `Here is how it works. Bees visit flowers to drink sweet nectar and collect a yellow powder called pollen. As a bee crawls around inside a flower, pollen sticks to the tiny hairs on its body. When the bee flies to the next flower, some of that pollen rubs off. Moving pollen from flower to flower is called pollination. Once a flower is pollinated, it can grow into a fruit with seeds inside.`,
                `Without enough bees, many crops would be small or would not grow at all. Almond trees in California, for example, depend almost completely on bees. Farmers rent huge numbers of honeybee hives each spring so the almond blossoms get pollinated.`,
                `In recent years, bees have been in trouble. Many honeybee colonies have died. Scientists think several causes are working together: some bug sprays can harm bees, tiny pests called mites spread disease in hives, and in many places there are fewer wildflowers for bees to feed on.`,
                `Many people are helping. Gardeners plant flowers that bloom from spring until fall, so bees always have food. Some farmers use fewer sprays or spray when bees are not flying. Even a pot of flowers on a balcony can give a hungry bee a place to stop.`,
            ],
            qs: [
                [`How does pollen get from one flower to the next?`, `It sticks to the tiny hairs on a bee's body and rubs off on the next flower.`, [`The wind always carries it.`, `The flower throws it into the air.`, `The bee drinks it with the nectar.`], `Reread paragraph 2.`, `Pollen "sticks to the tiny hairs on its body," and "when the bee flies to the next flower, some of that pollen rubs off." The passage does not talk about wind.`],
                [`What is an effect of pollination?`, `The flower can grow into a fruit with seeds.`, [`The bee drinks nectar.`, `The flower closes up forever.`, `The bee loses its hairs.`], `Reread the last sentence of paragraph 2.`, `"Once a flower is pollinated, it can grow into a fruit with seeds inside." Drinking nectar happens before.`],
                [`Why do almond farmers rent beehives?`, `Almond trees depend on bees to pollinate their blossoms.`, [`They want to sell the honey.`, `Bees keep mites away from trees.`, `Bees eat the almonds.`], `Reread paragraph 3. Look for <b>so</b>.`, `They rent hives "so the almond blossoms get pollinated."`],
                [`According to paragraph 4, which is one cause of honeybee colonies dying?`, `Mites spreading disease in hives`, [`Too many wildflowers`, `Farmers renting hives`, `Bees collecting too much pollen`], `Paragraph 4 lists three causes.`, `The three causes are some bug sprays, mites, and fewer wildflowers. "Too many wildflowers" is the opposite.`],
                [`Why do gardeners plant flowers that bloom from spring until fall?`, `So bees always have food`, [`Because bees only like fall flowers`, `To keep mites away`, `To grow more almonds`], `Find <b>so</b> in paragraph 5.`, `"...flowers that bloom from spring until fall, so bees always have food."`],
                { open: `What would most likely happen to apple and almond crops if there were very few bees? Explain using the passage.`, sample: `The crops would be small or would not grow at all. Without bees, fewer flowers would be pollinated, so fewer flowers would grow into fruit and nuts.`, check: ['I predicted the effect (smaller or no crops).', 'I explained it with pollination.', 'I used details from paragraphs 2 and 3.'], hint: `Paragraph 3 starts with "Without enough bees..."`, sol: `Few bees → little pollination → little fruit, so crops would be small or fail.`, lines: 3 },
            ],
        },
        {
            title: 'The Pull of the Moon', tag: 'Science article',
            paras: [
                `If you spend a whole day at the beach, you may notice something strange. In the morning, the waves might reach all the way up to the dunes. By afternoon, the water has pulled back, leaving wide stretches of wet sand, shells, and tide pools. This regular rising and falling of the ocean is called the tide.`,
                `Tides are caused mostly by the moon. Everything in space pulls on everything else with a force called gravity. The moon's gravity tugs on Earth's oceans. The water on the side of Earth facing the moon is pulled toward it, so it bulges outward. That bulge is a high tide.`,
                `There is a second bulge of water on the opposite side of Earth. Earth spins once a day, so each beach passes through both bulges. That is why most beaches have two high tides and two low tides about every day.`,
                `The sun's gravity affects tides, too. Twice a month, at the new moon and the full moon, the sun, moon, and Earth line up. Their pulls add together, so high tides are extra high and low tides are extra low. These are called spring tides, even though they happen in every season.`,
                `Tides matter to living things. When the tide goes out, crabs, sea stars, and snails are left in tide pools, and shorebirds hurry in to feed. Fishing boats often wait for high tide so they have enough deep water to leave the harbor safely.`,
            ],
            qs: [
                [`What mostly causes the tides?`, `The pull of the moon's gravity`, [`Wind blowing the waves`, `Fishing boats moving the water`, `Rain filling the ocean`], `Reread the first sentence of paragraph 2.`, `"Tides are caused mostly by the moon" and its gravity.`],
                [`Why do most beaches have two high tides each day?`, `As Earth spins, each beach passes through two bulges of water.`, [`The moon goes around Earth twice a day.`, `The sun rises and sets.`, `The wind changes direction twice.`], `Reread paragraph 3.`, `There are two bulges, and Earth's daily spin carries each beach through both.`],
                [`What happens when the sun, moon, and Earth line up?`, `Their pulls add together, making extra-high and extra-low tides.`, [`The tides stop for a day.`, `Spring begins.`, `There is only one tide that day.`], `Reread paragraph 4.`, `"Their pulls add together, so high tides are extra high and low tides are extra low."`],
                [`Which is an effect of low tide?`, `Crabs and sea stars are left in tide pools.`, [`Waves reach up to the dunes.`, `The moon pulls harder.`, `Boats can leave the harbor easily.`], `Reread paragraph 5.`, `When the tide goes out, animals are left in tide pools. Waves at the dunes is high tide.`],
                [`Why do fishing boats often wait for high tide?`, `They need deep water to leave the harbor safely.`, [`Fish only bite at high tide.`, `The moon is brighter then.`, `The sun is lower in the sky.`], `Reread the last sentence.`, `"...so they have enough deep water to leave the harbor safely."`],
                { open: `Explain why the water on the side of Earth facing the moon bulges outward. Use the word <b>because</b>.`, sample: `The water bulges outward because the moon's gravity pulls on it. The side of Earth facing the moon gets pulled toward the moon, and that bulge is a high tide.`, check: ['I named gravity as the cause.', 'I said the water is pulled toward the moon.', 'I used <b>because</b>.'], hint: `Reread paragraph 2.`, sol: `Moon's gravity (cause) → water pulled toward it → bulge = high tide (effect).`, lines: 2 },
            ],
        },
        {
            title: 'The River That Carved a Canyon', tag: 'Science article',
            paras: [
                `The Grand Canyon in Arizona is about 277 miles long and, in places, more than a mile deep. Standing at the edge, visitors see layers of red, orange, and tan rock stretching down to a thin silver ribbon far below. That ribbon is the Colorado River, and it did most of the digging.`,
                `How can a river cut through solid rock? The answer is erosion, the slow wearing away of rock and soil by water, wind, and ice. The Colorado River flows fast and carries sand, pebbles, and even boulders. As the water rushes along, these pieces scrape the riverbed like sandpaper. Little by little, the river cuts deeper.`,
                `At the same time, the land in the area was slowly being pushed upward. As the land rose, the river kept cutting down, so the canyon grew deeper and deeper over millions of years.`,
                `The river is not the only force shaping the canyon. In winter, water seeps into cracks in the rock and freezes. Because water expands when it freezes, the ice pushes the cracks wider. Over time, chunks of rock break off and tumble down the slopes. Rainstorms then wash loose rock and soil down into the river, which carries it away. These forces made the canyon wider.`,
                `Erosion is still happening today. The canyon changes too slowly for us to notice in one lifetime, but a thousand years from now it will look a little different.`,
            ],
            qs: [
                [`What did most of the digging of the Grand Canyon?`, `The Colorado River`, [`Strong winds`, `Visitors' feet`, `Rainstorms`], `Reread the end of paragraph 1.`, `"That ribbon is the Colorado River, and it did most of the digging."`],
                [`How do sand and pebbles help the river cut rock?`, `They scrape the riverbed like sandpaper as the water rushes along.`, [`They make the river flow more slowly.`, `They fill up the canyon.`, `They melt the rock.`], `Reread paragraph 2.`, `The rushing water drags sand and pebbles, which "scrape the riverbed like sandpaper."`],
                [`What caused the canyon to grow deeper and deeper?`, `The land rose while the river kept cutting down.`, [`Ice pushed cracks wider.`, `Visitors dug new trails.`, `The river dried up.`], `Find <b>so</b> in paragraph 3.`, `"As the land rose, the river kept cutting down, so the canyon grew deeper." Ice made the canyon WIDER, not deeper.`],
                [`Why does ice push cracks in the rock wider?`, `Water expands when it freezes.`, [`Water shrinks when it freezes.`, `Ice is hotter than rock.`, `The sun pushes on the ice.`], `Find <b>Because</b> in paragraph 4.`, `"Because water expands when it freezes, the ice pushes the cracks wider."`],
                [`What was the effect of rock breaking off and washing into the river?`, `The canyon became wider.`, [`The land rose higher.`, `The river flowed backward.`, `The canyon became shallower.`], `Reread the last sentence of paragraph 4.`, `"These forces made the canyon wider."`],
                { open: `Paragraph 4 describes a cause-and-effect chain. Write it in order, from water in the cracks to the canyon getting wider.`, sample: `Water seeps into cracks and freezes. Because water expands when it freezes, the ice pushes the cracks wider, so chunks of rock break off. Rain washes the rock into the river, which carries it away. As a result, the canyon gets wider.`, check: CHAIN_CHECK, hint: `Water in cracks → freezes → ? → ? → wider canyon.`, sol: `Water in cracks → freezes and expands → cracks widen → rock breaks off → washed away → canyon wider.`, lines: 4 },
            ],
        },
        {
            title: 'Sea Otters Save a Forest', tag: 'Science article',
            paras: [
                `Off the coast of California grow underwater forests of kelp, a giant seaweed that can grow taller than a ten-story building. Kelp forests are home to fish, crabs, seals, and many other animals. They also have a furry guardian: the sea otter.`,
                `Sea otters eat many kinds of sea creatures, but one of their favorite foods is the sea urchin, a small spiny ball that crawls along the sea floor. Sea urchins eat kelp. When there are too many urchins, they chew through the bottoms of the kelp, and the giant plants float away. A thick forest can turn into a bare, rocky "urchin barren."`,
                `About two hundred years ago, hunters killed huge numbers of sea otters for their thick fur. In many places, the otters disappeared. Without otters to eat them, the sea urchins multiplied, and the kelp forests in those places shrank.`,
                `In 1911, several countries signed an agreement to protect sea otters from fur hunters. Slowly, otter numbers grew again. Where the otters returned, they ate the urchins, and the kelp forests grew back. Fish and other animals moved back, too.`,
                `Scientists call the sea otter a "keystone species." Just as a keystone holds a stone arch together, the sea otter holds its whole community together. Take it away, and the whole forest can fall apart.`,
            ],
            qs: [
                [`How can too many sea urchins harm a kelp forest?`, `They chew through the bottoms of the kelp, so it floats away.`, [`They eat all the sea otters.`, `They block out the sunlight.`, `They chase the fish away.`], `Reread paragraph 2.`, `"They chew through the bottoms of the kelp, and the giant plants float away."`],
                [`What happened because hunters killed so many otters?`, `Sea urchins multiplied, and the kelp forests shrank.`, [`The kelp grew taller than ever.`, `Countries signed an agreement to protect urchins.`, `Fish moved back to the forests.`], `Reread paragraph 3.`, `No otters to eat urchins → urchins multiplied → kelp shrank.`],
                [`What was the effect of the 1911 agreement?`, `Otter numbers slowly grew again.`, [`Hunters killed more otters.`, `Urchins took over the forests.`, `The kelp forests disappeared.`], `Reread paragraph 4.`, `Protection from hunters let otter numbers grow again.`],
                [`Which shows the chain in the right order?`, `More otters → fewer urchins → more kelp`, [`More otters → more urchins → less kelp`, `Fewer otters → fewer urchins → more kelp`, `More urchins → more kelp → more fish`], `Otters eat urchins. Urchins eat kelp.`, `When otters increase, they eat urchins, so fewer urchins eat kelp, and the kelp grows.`],
                [`Why do scientists call the sea otter a keystone species?`, `It holds its whole community together, the way a keystone holds an arch.`, [`It is the biggest animal in the kelp forest.`, `It lives on rocks.`, `It eats kelp.`], `Reread paragraph 5.`, `Removing the otter can make the whole forest "fall apart," like an arch without its keystone.`],
                { open: `Predict what might happen to a kelp forest if the sea otters there disappeared again. Explain using the chain from the passage.`, sample: `If the otters disappeared, nothing would eat the sea urchins, so the urchins would multiply. The urchins would chew through the kelp, so the forest would shrink, and the fish would lose their homes.`, check: CHAIN_CHECK, hint: `Use what happened about two hundred years ago (paragraph 3).`, sol: `No otters → more urchins → kelp eaten → forest shrinks → animals leave.`, lines: 4 },
            ],
        },
        {
            title: 'Why Bread Rises', tag: 'Science article',
            paras: [
                `A slice of fresh bread is soft and full of tiny holes. A cracker is flat and crunchy. Both are made mostly from flour and water, so why are they so different? For most breads, the answer is a tiny living thing called yeast.`,
                `Yeast is a kind of fungus so small that a teaspoon of dry yeast holds billions of them. When a baker mixes yeast with warm water, flour, and a little sugar, the yeast becomes active and begins to eat the sugars. As it eats, it gives off a gas called carbon dioxide.`,
                `Kneading the dough, or pushing, folding, and stretching it, builds stretchy strands called gluten. The gluten forms a net that traps the bubbles of gas. As more gas is made, the bubbles grow, and the whole dough puffs up, or rises.`,
                `Temperature matters. If the water is too cold, the yeast works very slowly, so the dough barely rises. If the water is too hot, it can kill the yeast, and the bread comes out flat and heavy. Bakers often use water that feels just warm on the inside of the wrist.`,
                `Finally, the dough goes into a hot oven. The heat makes the gas bubbles grow one last time, then bakes the dough firm around them. Those bubbles become the tiny holes you see in a slice of bread. Most crackers are made without yeast, so they stay flat.`,
            ],
            qs: [
                [`What does yeast give off as it eats sugar?`, `carbon dioxide gas`, [`flour`, `gluten`, `warm water`], `Reread the last sentence of paragraph 2.`, `"As it eats, it gives off a gas called carbon dioxide."`],
                [`Why does the dough rise?`, `Gas bubbles trapped in the gluten net grow bigger.`, [`The flour soaks up all the water.`, `The baker blows air into it.`, `The sugar melts.`], `Reread paragraph 3.`, `The gluten net traps the gas; "as more gas is made, the bubbles grow, and the whole dough puffs up."`],
                [`What happens if the water is too hot?`, `It can kill the yeast, so the bread comes out flat and heavy.`, [`The dough rises extra high.`, `The yeast works very slowly.`, `The gluten turns into gas.`], `Reread paragraph 4. Be careful: one choice describes water that is too COLD.`, `Too hot kills the yeast → flat, heavy bread. Working slowly is the effect of cold water.`],
                [`What causes the holes in a slice of bread?`, `Gas bubbles that the oven bakes into the dough`, [`The baker pokes them with a fork.`, `Too much kneading`, `Cold water`], `Reread paragraph 5.`, `"Those bubbles become the tiny holes you see in a slice of bread."`],
                [`Why do most crackers stay flat?`, `They are made without yeast.`, [`They are baked in a cold oven.`, `They have too much yeast.`, `They are kneaded for too long.`], `Reread the last sentence.`, `No yeast → no gas → no rising, so crackers stay flat.`],
                { open: `Ty's bread came out flat and heavy. Using the passage, give TWO possible causes.`, sample: `One cause could be that Ty used water that was too hot, so it killed the yeast. Another cause could be that he forgot the yeast, so no gas was made to make the dough rise.`, check: ['I gave two different causes.', 'Each cause comes from the passage.', 'I explained how each cause leads to flat bread.'], hint: `Paragraphs 4 and 5 tell what makes bread flat.`, sol: `Possible causes: water too hot (yeast killed), water too cold (barely rose), or no yeast.`, lines: 3 },
            ],
        },
        {
            title: 'Lightning and Thunder', tag: 'Science article',
            paras: [
                `During a summer storm, you see a jagged flash of lightning. A few seconds later, you hear a deep BOOM of thunder. Lightning and thunder always come together, because thunder is the sound that lightning makes.`,
                `Lightning begins inside tall storm clouds. Strong winds toss tiny pieces of ice and water up and down, and they bump into one another. The bumping builds up electric charges, a bit like the static you get from shuffling your socks on a carpet. When enough charge builds up, it jumps between the cloud and the ground, or between clouds, as a giant spark.`,
                `A lightning bolt is incredibly hot, about five times hotter than the surface of the sun. It heats the air around it in a split second. The heated air expands so fast that it pushes on the air around it in a huge burst, a bit like a balloon popping. That burst travels to your ears as thunder.`,
                `Why do you see the flash before you hear the boom? Light travels much faster than sound. The light reaches you almost instantly, but sound needs about five seconds to travel one mile. So if you count five seconds between the flash and the boom, the lightning was about a mile away.`,
                `Lightning can strike people who are outdoors, so remember this rule: "When thunder roars, go indoors." Wait thirty minutes after the last thunder before going back outside.`,
            ],
            qs: [
                [`What causes electric charges to build up in a storm cloud?`, `Pieces of ice and water bump into one another.`, [`Thunder shakes the cloud.`, `The sun heats the cloud.`, `Rain falls to the ground.`], `Reread paragraph 2.`, `"The bumping builds up electric charges."`],
                [`What causes the sound of thunder?`, `Air heated by lightning expands very fast.`, [`Two clouds crash together.`, `Raindrops hit the ground.`, `Light bounces off the clouds.`], `Reread paragraph 3.`, `The bolt heats the air, the air expands in a burst, and that burst is thunder.`],
                [`Why do we see lightning before we hear thunder?`, `Light travels much faster than sound.`, [`Sound travels faster than light.`, `Thunder happens first but is quiet.`, `Our eyes are closer to the storm than our ears.`], `Reread paragraph 4.`, `"Light travels much faster than sound." The second choice reverses this.`],
                [`If you count ten seconds between the flash and the boom, about how far away was the lightning?`, `about two miles`, [`about one mile`, `about five miles`, `about ten miles`], `Sound takes about five seconds to travel one mile.`, `Ten seconds ÷ five seconds per mile = about two miles.`],
                [`Why does the author give the rule "When thunder roars, go indoors"?`, `Lightning can strike people who are outdoors.`, [`Thunder can hurt your ears.`, `Rain makes people cold.`, `Every storm lasts thirty minutes.`], `Find <b>so</b> in paragraph 5.`, `"Lightning can strike people who are outdoors, so remember this rule."`],
                { open: `Use paragraph 3 to explain, step by step, how a lightning bolt causes thunder.`, sample: `The lightning bolt is very hot, so it heats the air around it in a split second. The heated air expands so fast that it makes a huge burst. That burst travels to our ears as thunder.`, check: CHAIN_CHECK, hint: `Hot bolt → ? → ? → thunder.`, sol: `Bolt heats air → air expands fast → burst of pressure → we hear thunder.`, lines: 3 },
            ],
        },
        {
            title: 'Wolves Return to Yellowstone', tag: 'Science and history article',
            paras: [
                `Wolves once lived all across what is now Yellowstone National Park. But by the 1920s, people had hunted and trapped them until none were left. For about seventy years, the park had no wolves at all.`,
                `Without wolves to hunt them, the elk population grew large. The elk spent long hours in the river valleys, munching on young willow and aspen trees. Few young trees grew tall, and in many places the riverbanks became bare.`,
                `In 1995, scientists brought wolves from Canada back to Yellowstone. The wolves hunted elk, so the number of elk went down. The elk also changed how they acted. They moved around more and spent less time standing in open valleys where wolves could catch them.`,
                `In some areas, willows and aspens began to grow taller again. Beavers use willows for food and for building dams, so more beavers made homes along the streams. Their ponds created places for fish, frogs, and birds. Ravens, eagles, and bears fed on what the wolves left behind.`,
                `Scientists still disagree about exactly how much of this the wolves caused, because weather, bears, and people also affect the park. But most agree that bringing back one missing animal set off changes across the whole park.`,
            ],
            qs: [
                [`Why did the elk population grow so large?`, `There were no wolves to hunt them.`, [`Scientists brought elk from Canada.`, `The willows grew tall.`, `Beavers built dams.`], `Reread the first sentence of paragraph 2.`, `"Without wolves to hunt them, the elk population grew large." The scientists brought wolves, not elk.`],
                [`What happened to young trees when there were many elk?`, `The elk ate them, so few grew tall.`, [`They grew taller than ever.`, `Beavers planted more of them.`, `Wolves knocked them down.`], `Reread paragraph 2.`, `The elk munched on young willows and aspens, so "few young trees grew tall."`],
                [`Which TWO effects came from the wolves returning?`, `There were fewer elk, and the elk moved around more.`, [`There were more elk and fewer trees.`, `There were fewer beavers and fewer birds.`, `Bears and eagles left the park.`], `Reread paragraph 3.`, `The wolves hunted elk, so there were fewer, and the elk moved around more to stay safe.`],
                [`Why did more beavers make homes along the streams?`, `More willows grew, and beavers use willows for food and dams.`, [`Wolves protected the beavers.`, `The elk dug new ponds.`, `The streams dried up.`], `Find <b>so</b> in paragraph 4.`, `"Beavers use willows for food and for building dams, so more beavers made homes along the streams."`],
                [`Why do scientists still disagree about the wolves' effects?`, `Other things, such as weather, bears, and people, also affect the park.`, [`Nobody has studied the wolves.`, `The wolves left the park again.`, `The elk all disappeared.`], `Find <b>because</b> in paragraph 5.`, `Many causes are mixed together, so it is hard to tell how much came from wolves alone.`],
                { open: `Write the chain of effects from "Wolves returned" to "More beavers made homes along the streams."`, sample: `Wolves returned, so they hunted the elk. There were fewer elk, and the elk moved around more, so they ate fewer young willows. The willows grew taller, and because beavers use willows for food and dams, more beavers made homes along the streams.`, check: CHAIN_CHECK, hint: `Wolves → elk → willows → beavers.`, sol: `Wolves → fewer, warier elk → less willow eating → taller willows → more beavers.`, lines: 4 },
            ],
        },
        {
            title: 'When Coral Turns White', tag: 'Science article',
            paras: [
                `Coral reefs look like underwater gardens full of color, but corals are actually animals. Each coral is made of many tiny animals called polyps. The polyps build hard skeletons of limestone, and over hundreds of years these skeletons pile up into reefs. Reefs cover less than one percent of the ocean floor, yet about one out of every four kinds of ocean animals lives on or around them.`,
                `Corals have a secret partner. Tiny algae live inside the polyps' bodies. Like other plants, the algae use sunlight to make food, and they share most of it with the coral. The algae also give corals much of their bright color. In return, the coral gives the algae a safe home in sunny, shallow water.`,
                `This partnership has a weakness: heat. When ocean water stays too warm for several weeks, the algae stop working properly. The stressed coral pushes the algae out of its body. Without the colorful algae, the clear polyps show the white skeleton underneath. This is called coral bleaching.`,
                `A bleached coral is not dead yet, but it is in danger. Since the algae made most of its food, the coral begins to starve. If the water cools down soon, new algae can move back in, and the coral can recover. If the water stays hot too long, the coral may die. Fish that depended on the reef for food and shelter then have to leave.`,
                `Scientists say ocean temperatures are rising, so bleaching is happening more often. People are working to help. Some scientists grow young corals in underwater "nurseries" and plant them on damaged reefs. Others search for kinds of coral that can handle warmer water.`,
            ],
            qs: [
                [`What builds a coral reef?`, `Tiny animals called polyps, whose limestone skeletons pile up over hundreds of years`, [`Algae that grow on rocks`, `Fish that live on the reef`, `Waves that pile up sand`], `Reread paragraph 1.`, `The polyps build hard skeletons, and over hundreds of years the skeletons pile up into reefs.`],
                [`According to paragraph 2, what does the coral get from the algae?`, `Food and much of its bright color`, [`A hard limestone skeleton`, `A safe home in shallow water`, `Cooler water`], `Reread paragraph 2. Be careful: one choice is what the ALGAE get.`, `The algae share their food and give the coral color. The safe home is what the coral gives the algae.`],
                [`What causes coral bleaching?`, `Water that stays too warm makes the coral push out its algae.`, [`Too much sun paints the skeleton white.`, `Fish eat all the algae.`, `The water gets too cold.`], `Reread paragraph 3.`, `Warm water for weeks → the algae stop working → the coral pushes them out → the white skeleton shows through.`],
                [`Why does a bleached coral begin to starve?`, `The algae that made most of its food are gone.`, [`Fish eat its food.`, `Its skeleton breaks apart.`, `The water is too cool.`], `Find <b>Since</b> in paragraph 4.`, `"Since the algae made most of its food, the coral begins to starve."`],
                [`What is one effect of a coral dying?`, `Fish that depended on the reef have to leave.`, [`The water cools down.`, `New algae move back in.`, `The reef grows bigger.`], `Reread the end of paragraph 4.`, `Without the reef, fish lose their food and shelter, so they leave. New algae move in only if the coral recovers.`],
                { open: `Explain why coral bleaching is happening more often, and describe ONE way people are trying to help. Use details from the article.`, sample: `Bleaching is happening more often because ocean temperatures are rising, and water that stays too warm makes corals push out their algae. To help, some scientists grow young corals in underwater nurseries and plant them on damaged reefs.`, check: ['I said rising ocean temperatures are the cause.', 'I described one way people are helping.', 'I used details from paragraphs 3 and 5.'], hint: `Find <b>so</b> in paragraph 5. Then read the last two sentences.`, sol: `Rising temperatures → more bleaching. People help by growing corals in nurseries or finding corals that can handle heat.`, lines: 3 },
            ],
        },
    ];

    LA.register({
        course: 'reading',
        id: 5,
        goals: [
            'Tell the <b>cause</b> (why it happened) from the <b>effect</b> (what happened).',
            'Use signal words such as <b>because</b>, <b>so</b>, <b>since</b> and <b>as a result</b> to find causes and effects, even when the effect comes first in the sentence.',
            'Remember that <b>after</b> does not always mean <b>because</b>.',
            'Follow a <b>cause-and-effect chain</b> from the first cause to the last effect.',
            'Figure out causes the author does not state, and back up every answer with evidence.',
        ],
        reminder: 'Cause = WHY it happened. Effect = WHAT happened. Look for because, since, so, as a result. Test it: "Did the first thing MAKE the second thing happen?" After does not always mean because.',
        tutorial: [
            {
                h: 'What are cause and effect?',
                html: `<p>Things happen for a reason. The <b>cause</b> is the reason something happens. The <b>effect</b> is what happens because of it.</p>
                    <div class="la-key"><b>Cause</b> = <b>WHY</b> it happened. &nbsp; <b>Effect</b> = <b>WHAT</b> happened.</div>
                    <p>Picture dropping a glass on a tile floor:</p>
                    <table><tr><th>Cause (why?)</th><th></th><th>Effect (what happened?)</th></tr>
                    <tr><td><span class="hl1">Jamal dropped the glass on the tile floor.</span></td><td>→</td><td><span class="hl2">The glass shattered.</span></td></tr>
                    <tr><td><span class="hl1">Heavy snow fell all night.</span></td><td>→</td><td><span class="hl2">School was closed.</span></td></tr>
                    <tr><td><span class="hl1">Priya studied her spelling words.</span></td><td>→</td><td><span class="hl2">She got every word right.</span></td></tr></table>
                    <p>In this lesson, <span class="hl1">green</span> marks a cause and <span class="hl2">orange</span> marks an effect.</p>
                    <div class="la-tip"><b>Two magic questions:</b> Ask <b>"Why did this happen?"</b> and the answer is the <b>cause</b>. Ask <b>"What happened because of this?"</b> and the answer is the <b>effect</b>.</div>`,
            },
            {
                h: 'Signal words: the clue words',
                html: `<p>Authors often use <b>signal words</b> that join a cause to its effect. Learn them, and causes and effects will jump out at you.</p>
                    <div class="la-cols"><div><h4>Before a CAUSE</h4><div class="la-chips"><span>because</span><span>since</span><span>due to</span><span>because of</span></div></div>
                    <div><h4>Before an EFFECT</h4><div class="la-chips"><span>so</span><span>as a result</span><span>therefore</span><span>that is why</span></div></div></div>
                    <p>Some verbs signal it too: <i>caused</i>, <i>led to</i>, <i>made</i>, <i>resulted in</i>. And <b>if… then</b> tells a possible effect: <i>If you water the seeds, then they will sprout.</i></p>
                    <ul><li><span class="hl1">The river flooded</span>, <b>so</b> <span class="hl2">the town closed the bridge</span>.</li>
                    <li><b>Since</b> <span class="hl1">the TV was off</span>, <span class="hl2">nobody could finish the movie</span>.</li>
                    <li><span class="hl1">It did not rain for two months</span>. <b>As a result</b>, <span class="hl2">the pond dried up</span>.</li></ul>
                    <div class="la-warn"><b>Time words are not cause words.</b> <i>First, then, next, after, later</i> tell only the ORDER things happened. "Then the bell rang" does not say WHY the bell rang.</div>`,
            },
            {
                h: 'The effect can come first',
                html: `<p>A sentence does not always tell the cause first. The word <b>because</b> often comes in the middle, with the effect <i>before</i> it:</p>
                    <div class="la-rule"><span class="hl2">The town closed the bridge</span> <b>because</b> <span class="hl1">the river flooded</span>.</div>
                    <p>The river flooded first, even though it is written second. The part right after <b>because</b> is always the cause.</p>
                    <table><tr><th>Sentence</th><th>Cause</th><th>Effect</th></tr>
                    <tr><td>Because Leo forgot his umbrella, he got soaked.</td><td>Leo forgot his umbrella.</td><td>He got soaked.</td></tr>
                    <tr><td>Leo got soaked because he forgot his umbrella.</td><td>He forgot his umbrella.</td><td>Leo got soaked.</td></tr></table>
                    <div class="la-warn"><b>Common mistake:</b> picking the first part of the sentence as the cause just because it comes first. Ask "Which part is the REASON?"</div>`,
            },
            {
                h: 'After does not always mean because',
                html: `<p>Just because one thing happened <b>after</b> another does not mean the first thing <b>caused</b> it.</p>
                    <div class="la-cols"><div><h4>Cause and effect ✔</h4><p>Kim dropped the egg. The egg cracked.</p><p>Dropping the egg <b>made</b> it crack.</p></div>
                    <div><h4>Only time order ✘</h4><p>Mia wore her red socks. Her team won the game.</p><p>The socks did <b>not</b> make the team win.</p></div></div>
                    <div class="la-key"><b>The "If not" test:</b> Ask, "If the first thing had NOT happened, would the second thing still have happened?" If yes, it is not cause and effect. (If Mia wore blue socks, the team could still win!)</div>
                    <div class="la-warn">The rooster crows, and then the sun comes up. Does the rooster make the sun rise? No! Order alone is not proof of a cause.</div>`,
            },
            {
                h: 'Cause-and-effect chains',
                html: `<p>Sometimes an effect becomes the cause of the <b>next</b> thing, like a row of dominoes. This is a <b>chain</b>.</p>
                    <div class="la-rule">Alarm doesn't ring → Jada wakes up late → She misses the bus → Mom drives her to school</div>
                    <p>Each arrow means "so" or "which caused." <i>Waking up late</i> is an effect of the alarm, but it is also the cause of missing the bus.</p>
                    <table class="la-organizer"><tr><th>Cause</th><th>→ Effect / Cause</th><th>→ Effect / Cause</th><th>→ Final effect</th></tr><tr><td>Alarm doesn't ring</td><td>Wakes up late</td><td>Misses the bus</td><td>Mom drives her</td></tr></table>
                    <div class="la-tip"><b>To order a chain:</b> find the event that starts everything (nothing in the list caused it). Then ask, "What did THAT cause?" and keep going.</div>
                    <div class="la-warn"><b>Common mistake:</b> stopping at the first link. If a question asks what FIRST caused something, follow the chain all the way back.</div>`,
            },
            {
                h: 'Hidden causes: when there are no signal words',
                html: `<p>Authors do not always say <i>because</i>. Sometimes you have to figure out the cause from clues plus what you already know.</p>
                    <div class="la-model">The kitchen smelled smoky. The smoke alarm was beeping, and Mom was waving a towel under it. On the stove sat a pan of black, crispy pancakes.</div>
                    <p>No signal word tells you why the alarm beeped, but the clues (<i>smoky</i>, <i>black, crispy pancakes</i>) plus what you know (burning food makes smoke) show the cause: <b>the pancakes burned</b>.</p>
                    <div class="la-tip">Also notice causes and effects in <b>stories</b>: a character's feelings and choices have causes too. Ravi felt terrible <b>because</b> he could not borrow a new book.</div>`,
            },
            {
                h: 'Watch out for trick answers',
                html: `<p>Test questions often include wrong answers built from common mistakes. Know them and you will not fall for them.</p>
                    <table><tr><th>Trick answer</th><th>Example (Why did the cookies burn?)</th></tr>
                    <tr><td><b>Backward</b>: gives the effect instead of the cause</td><td>"The cookies were black on the bottom."</td></tr>
                    <tr><td><b>Just happened before</b>: true and earlier, but not the reason</td><td>"Dad put on his apron."</td></tr>
                    <tr><td><b>Not in the text</b>: sounds possible, but the passage never says it</td><td>"The recipe was wrong."</td></tr>
                    <tr><td><b>Opposite</b>: says the reverse of the text</td><td>"The oven was too cold."</td></tr></table>
                    <p>The right answer must be stated or clearly shown <b>in the text</b>: "The oven was too hot."</p>`,
            },
            {
                h: 'Putting it together: a cause-and-effect checklist',
                html: `<ol><li>Read the question. Does it ask <b>why</b> (find the cause) or <b>what happened</b> (find the effect)?</li>
                    <li>Go back to the text. Look for <b>signal words</b>: because, since, so, as a result.</li>
                    <li>Remember: the part right after <b>because</b> is the cause, even in the middle of a sentence.</li>
                    <li>Use the <b>"If not" test</b> to be sure one event really caused the other.</li>
                    <li>Follow <b>chains</b> link by link.</li>
                    <li>No signal word? Use <b>clues + what you know</b>.</li>
                    <li>Prove it: point to the sentence that shows the cause and the effect.</li></ol>
                    <div class="la-key">Cause → Effect. WHY → WHAT. Always check it in the text!</div>`,
            },
        ],
        summary: [
            { topic: 'Cause and effect', points: ['Cause = WHY it happened', 'Effect = WHAT happened', 'Why? questions ask for a cause'] },
            { topic: 'Signal words', points: ['Before a cause: because, since, due to', 'Before an effect: so, as a result, therefore', 'The part after <b>because</b> is the cause, even mid-sentence'] },
            { topic: 'After ≠ because', points: ['Time words (then, after) show order, not cause', '"If not" test: would it still have happened?'] },
            { topic: 'Chains and hidden causes', points: ['An effect can cause the next event', 'Find the starting event first', 'No signal word? Clues + what you know'] },
        ],
        examples: [
            {
                title: 'Find the cause and the effect',
                q: 'In this sentence, what is the cause and what is the effect?<br>"The town closed the bridge because the river flooded."',
                steps: ['Find the signal word: <b>because</b>.', 'The part right after <i>because</i> is the cause: <span class="hl1">the river flooded</span>.', 'The other part is what happened, so it is the effect: <span class="hl2">the town closed the bridge</span>.', 'Check: Why did the town close the bridge? Because the river flooded. ✔'],
                answer: 'Cause: <b>the river flooded</b>. Effect: <b>the town closed the bridge</b>.',
            },
            {
                title: 'Which word is the signal?',
                q: 'Which word signals cause and effect?<br>"Omar left his bike in the rain, so the chain got rusty."',
                steps: ['Look for a word that joins a reason to a result.', '"Omar left his bike in the rain" is the reason; "the chain got rusty" is the result.', 'The word between them is <b>so</b>. It comes right before the effect.'],
                answer: '<b>so</b>',
            },
            {
                title: 'After or because?',
                q: 'Event 1: Mia wore her red socks. Event 2: Her team won the game. Did Event 1 cause Event 2?',
                steps: ['Event 2 happened after Event 1. But is that enough?', 'Use the "If not" test: if Mia wore blue socks, could the team still win? Yes.', 'So the socks did not make the team win. The events only happened in that order.'],
                answer: '<b>No</b>. After does not always mean because.',
            },
            {
                title: 'Most likely effect',
                q: 'Cause: Lena forgot to water her plant for two weeks. What is the most likely effect?<br>(A) The plant grew taller than ever. (B) Lena bought the plant at the store. (C) The plant’s leaves drooped and turned brown.',
                steps: ['An effect happens AFTER the cause and BECAUSE of it.', '(B) happened before. It cannot be an effect.', '(A) is the opposite of what happens to a plant with no water.', 'Plants need water, so without it the leaves droop and turn brown.'],
                answer: '<b>(C)</b>',
            },
            {
                title: 'Put a chain in order',
                q: 'Put the chain in order: (A) The goat ate the lettuce. (B) Theo left the gate open. (C) There was no salad for dinner. (D) The goat got out of its pen.',
                steps: ['Find the start: what did nothing else cause? Theo leaving the gate open (B).', 'What did that cause? The goat got out (D).', 'What did that cause? The goat ate the lettuce (A).', 'What did that cause? No salad (C).'],
                answer: '<b>B, D, A, C</b>',
            },
            {
                title: 'A hidden cause',
                q: 'Zara’s bike tire was flat. Stuck in the rubber was a sharp tack. What most likely caused the flat tire?',
                steps: ['There is no signal word, so look for clues.', 'Clue: a sharp tack was stuck in the tire.', 'What I know: sharp things poke holes, and air leaks out of a hole.', 'Clue + what I know = the tack made a hole.'],
                answer: '<b>The tack poked a hole in the tire.</b>',
            },
            {
                title: 'Use evidence from a passage',
                passage: '<p><span class="pn">1</span> Mia built a volcano for the science fair. When the judges came, she poured in the liquid from her bottle, but nothing happened. The label said WATER. In her rush, she had grabbed the wrong bottle. Baking soda and water do not foam, because the fizz comes from baking soda and an acid such as vinegar.</p>',
                q: 'Why didn’t Mia’s volcano foam? Write your answer with evidence.',
                steps: ['The question says <b>why</b>, so find a cause.', 'Clue: the label said WATER; she grabbed the wrong bottle.', 'Signal word: "do not foam, <b>because</b> the fizz comes from baking soda and an acid."', 'Put it together in a sentence with <b>because</b>.'],
                answer: 'It didn’t foam <b>because</b> Mia poured in water instead of vinegar, and baking soda only fizzes with an acid like vinegar.',
            },
        ],
        practice: [
            {
                id: 'cause-or-effect', name: 'Cause or effect?', level: 1,
                directions: 'Read the sentence. Is the underlined part the cause or the effect? Circle one.',
                gen(rng) {
                    const [x, k, flip] = pickCE(rng);
                    const which = flip ? 'e' : 'c';
                    const c = which === 'c' ? `<u>${x.c}</u>` : x.c;
                    const e = which === 'e' ? `<u>${x.e}</u>` : x.e;
                    const right = which === 'c' ? 'Cause' : 'Effect';
                    return {
                        topic: x.topic,
                        q: FRAMES[k].f(c, e),
                        ans: LA.choice2(right, ['Cause', 'Effect']),
                        hint: 'Ask: does the underlined part tell WHY something happened (cause) or WHAT happened (effect)?',
                        sol: which === 'c' ? `"${cap(x.c)}" is the reason. It tells WHY ${x.e}.` : `"${cap(x.e)}" is what happened because ${x.c}.`,
                    };
                },
            },
            {
                id: 'find-cause-effect', name: 'Find the cause or the effect', level: 1,
                directions: 'Read the sentence. Answer the question. Circle the letter.',
                gen(rng) {
                    const [x, k, flip] = pickCE(rng);
                    const ask = flip ? 'effect' : 'cause';
                    const other = rng.pick(CE.filter(y => y !== x && !y.p));
                    const right = cap(ask === 'cause' ? x.c : x.e);
                    const wrong = [cap(ask === 'cause' ? x.e : x.c), cap(ask === 'cause' ? other.c : other.e)];
                    return {
                        topic: x.topic,
                        q: `"${FRAMES[k].f(x.c, x.e)}"<br>What is the <b>${ask}</b>?`,
                        ans: LA.mc(rng, right, wrong),
                        hint: ask === 'cause' ? 'The cause tells WHY. Look for the part after <b>because</b> or <b>since</b>, or before <b>so</b>.' : 'The effect tells WHAT happened. Look for the part after <b>so</b> or <b>as a result</b>, or the other part of a <b>because</b> sentence.',
                        sol: `Cause: ${x.c}. Effect: ${x.e}. The signal word is <b>${FRAMES[k].sig}</b>.`,
                    };
                },
            },
            {
                id: 'signal-word', name: 'Spot the signal word', level: 1,
                directions: 'Which word or words in the sentence signal cause and effect? Circle the letter.',
                gen(rng) {
                    const [x, k] = pickCE(rng);
                    const s = FRAMES[k].f(x.c, x.e);
                    const sig = FRAMES[k].sig;
                    const words = [...new Map(wordsOf(x.c + ' ' + x.e).map(w => [w.toLowerCase(), w])).values()];
                    const wrong = rng.sample(words, 2);
                    return {
                        topic: x.topic,
                        q: `"${s}"`,
                        ans: LA.mc(rng, sig.toLowerCase(), wrong, { inline: true }),
                        hint: 'Signal words join a reason to a result: because, since, so, as a result…',
                        sol: `<b>${cap(sig)}</b> ${/because|since/i.test(sig) ? 'comes right before the cause' : 'comes right before the effect'}. Cause: ${x.c}. Effect: ${x.e}.`,
                    };
                },
            },
            {
                id: 'likely-effect', name: 'What is the most likely effect?', level: 2,
                directions: 'Read the cause. Circle the letter of the most likely effect.',
                gen(rng) {
                    const [c, e, opp, before] = rng.pick(LIKELY);
                    return {
                        q: `<b>Cause:</b> ${c}<br>What is the most likely <b>effect</b>?`,
                        ans: LA.mc(rng, e, [opp, before]),
                        hint: 'An effect happens AFTER the cause and BECAUSE of it. Cross out anything that happened before.',
                        sol: `This happens after the cause and because of it. "${before.replace(/\.$/, '')}" is not an effect: it came before the cause or is part of the reason. "${opp.replace(/\.$/, '')}" is the opposite of what would happen.`,
                    };
                },
            },
            {
                id: 'why', name: 'Answer the Why question', level: 2,
                directions: 'Read the paragraph. Answer the question. Circle the letter.',
                gen(rng) {
                    const [p, q, right, wrong, why] = rng.pick(WHY);
                    return {
                        q: `<div class="la-model">${p}</div>${q}`,
                        ans: LA.mc(rng, right, wrong),
                        hint: 'A Why question asks for a CAUSE. Find the event in the paragraph and look at what comes before it or after <b>because</b>.',
                        sol: why,
                    };
                },
            },
            {
                id: 'after-because', name: 'After or because?', level: 2,
                directions: 'Event 1 happened first. Did Event 1 CAUSE Event 2? Circle Yes or No.',
                gen(rng) {
                    const [a, b, yes] = rng.pick(AFTER);
                    return {
                        q: `<b>Event 1:</b> ${a}<br><b>Event 2:</b> ${b}`,
                        ans: LA.choice2(yes ? 'Yes' : 'No', ['Yes', 'No']),
                        hint: 'Use the "If not" test: if Event 1 had NOT happened, would Event 2 still happen?',
                        sol: yes ? `Yes. Event 1 made Event 2 happen. Without it, Event 2 would not have happened.` : `No. Event 2 just happened afterward. It could have happened even without Event 1. After does not always mean because.`,
                    };
                },
            },
            {
                id: 'fiction', name: 'Story or poem: causes and effects', level: 2, passage: true,
                directions: 'Read the story or poem. Answer the questions.',
                gen: passageGen(FICTION),
            },
            {
                id: 'nonfiction', name: 'Article: causes and effects', level: 3, passage: true,
                directions: 'Read the article. Answer the questions.',
                gen: passageGen(NONFICTION),
            },
            {
                id: 'chain-order', name: 'Put the chain in order', level: 3,
                directions: 'Put the cause-and-effect chain in order. Write the letters from first cause to last effect, separated by commas.',
                gen(rng) {
                    const ch = rng.pick(CHAINS);
                    let order;
                    do order = rng.shuffle([0, 1, 2, 3]); while (order.join('') === '0123');
                    const L = 'ABCD';
                    const listed = order.map((i, pos) => `(${L[pos]}) ${ch[i]}`).join('<br>');
                    const ansLetters = [0, 1, 2, 3].map(i => L[order.indexOf(i)]);
                    return {
                        q: listed,
                        ans: LA.seq(ansLetters),
                        hint: 'Find the event that starts everything (nothing else in the list caused it). Then ask, "What did that cause?"',
                        sol: `${ch.join(' → ')}`,
                    };
                },
            },
            {
                id: 'implied', name: 'Find the hidden cause', level: 3,
                directions: 'There are no signal words. Use the clues and what you know. Circle the letter.',
                gen(rng) {
                    const [p, q, right, wrong, why] = rng.pick(IMPLIED);
                    return {
                        q: `<div class="la-model">${p}</div>${q}`,
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Underline the clues. Then add what you already know: clues + what I know = the cause.',
                        sol: why,
                    };
                },
            },
            {
                id: 'explain-chain', name: 'Explain the chain', level: 3,
                directions: 'Read the paragraph. Answer in 2–3 sentences. Use because, so, or as a result.',
                gen(rng) {
                    const x = rng.pick(EXPLAIN);
                    return {
                        q: `<div class="la-model">${x.p}</div>${x.q}`,
                        ans: LA.open(x.s, CHAIN_CHECK, { lines: 4, organizer: '<table class="la-organizer"><tr><th>First cause</th><th>→ Next</th><th>→ Next</th><th>→ Final effect</th></tr><tr><td></td><td></td><td></td><td></td></tr></table>' }),
                        hint: 'Start with the first cause in the paragraph. Ask "What did that cause?" until you reach the effect in the question.',
                        sol: 'A good answer names every link in order and joins them with signal words.',
                    };
                },
            },
        ],
        assignment: [
            ['cause-or-effect', 5], ['find-cause-effect', 5], ['signal-word', 4],
            ['likely-effect', 4], ['why', 3], ['after-because', 4], ['fiction', 1],
            ['nonfiction', 1], ['chain-order', 2], ['implied', 3], ['explain-chain', 1],
        ],
    });
})();
