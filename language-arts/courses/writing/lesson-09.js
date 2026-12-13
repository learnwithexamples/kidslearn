/* Writing · Step 9 · Narrative Writing: Stories & Personal Narratives. */
(function () {
    'use strict';

    // ── Dialogue engine: [speaker, verb, words (no end mark), kind q|x|s] ──
    const DLG = [
        ['Mia', 'asked', 'Is the pool open yet', 'q'], ['Leo', 'asked', 'Where are my soccer cleats', 'q'], ['Grandma', 'asked', 'Who wants another pancake', 'q'],
        ['Omar', 'asked', 'Can I borrow your red marker', 'q'], ['Coach Lee', 'asked', 'Are you ready for the big game', 'q'], ['Priya', 'asked', 'What time does the movie start', 'q'],
        ['Ben', 'wondered', 'How did the cat get on the roof', 'q'], ['Zoe', 'asked', 'Do you want to build a fort', 'q'], ['Mom', 'asked', 'Did you remember to feed the fish', 'q'],
        ['Kenji', 'asked', 'Why is the sky turning green', 'q'], ['Ava', 'asked', 'Have you seen my library book', 'q'], ['Carlos', 'asked', 'May I sit here', 'q'],
        ['Dad', 'yelled', 'Hurry up or we will miss the bus', 'x'], ['Jada', 'shouted', 'Look out for that puddle', 'x'], ['Eli', 'cried', 'I found the missing key', 'x'],
        ['Coach Lee', 'cheered', 'What an amazing catch', 'x'], ['Rosa', 'exclaimed', 'This is the best day ever', 'x'], ['Malik', 'shouted', 'The puppy is chewing my shoe', 'x'],
        ['Grandpa', 'yelled', 'Watch out for the bees', 'x'], ['Lily', 'shrieked', 'There is a spider in my boot', 'x'], ['Noah', 'cheered', 'We won the championship', 'x'],
        ['Hannah', 'exclaimed', 'I can finally ride without training wheels', 'x'],
        ['Leo', 'said', 'I left my lunch on the bus', 's'], ['Mom', 'said', 'Dinner will be ready in ten minutes', 's'], ['Sofia', 'whispered', 'The baby is finally asleep', 's'],
        ['Omar', 'explained', 'The volcano erupts when you add vinegar', 's'], ['Grandma', 'said', 'I used to walk to school in the snow', 's'], ['Priya', 'mumbled', 'I forgot my homework again', 's'],
        ['Dad', 'said', 'We are going camping this weekend', 's'], ['Ben', 'replied', 'I would love to come to your party', 's'], ['Amara', 'whispered', 'Follow me to the secret clubhouse', 's'],
        ['Kenji', 'announced', 'Our class is going to the aquarium', 's'], ['Zoe', 'said', 'My grandmother lives in Texas', 's'], ['Diego', 'admitted', 'I ate the last cookie', 's'],
        ['Mia', 'suggested', "Let's plant sunflowers this year", 's'], ['Carlos', 'said', 'Yes, I can help you carry the boxes', 's'], ['Ava', 'replied', 'No, thank you', 's'],
        ['Hannah', 'said', 'I think I hear thunder', 's'], ['Malik', 'explained', 'Bats sleep upside down', 's'], ['Rosa', 'said', 'The library opens at nine', 's'],
        ['Nadia', 'asked', 'Can we go to the beach tomorrow', 'q'], ['Theo', 'asked', 'Which way is the library', 'q'], ['Grandpa', 'asked', 'Would you like to help me fix the fence', 'q'],
        ['Ruby', 'wondered', 'Where did all the snow go', 'q'], ['Dad', 'asked', 'Who left the door open', 'q'], ['Sam', 'asked', 'How many marbles are in the jar', 'q'],
        ['Mia', 'shouted', 'The bus is here', 'x'], ['Coach Lee', 'yelled', 'Keep running', 'x'], ['Owen', 'exclaimed', 'I can see the ocean', 'x'],
        ['Ella', 'cried', 'My kite is stuck in the tree', 'x'], ['Grandma', 'exclaimed', 'What a beautiful rainbow', 'x'], ['Isla', 'yelled', 'Stop that dog', 'x'],
        ['Max', 'shouted', 'Catch the ball', 'x'], ['Theo', 'said', 'My birthday is next Tuesday', 's'], ['Nora', 'explained', 'Plants need sunlight to grow', 's'],
        ['Mom', 'called', 'Your library books are due today', 's'], ['Kai', 'whispered', 'I think the owl is watching us', 's'], ['Ms. Alvarez', 'announced', 'Recess will be inside today', 's'],
        ['Jada', 'said', 'I would like the blue one, please', 's'], ['Lucia', 'replied', 'Maybe we can play after lunch', 's'],
    ];
    const lowerStart = w => (/^I\b/.test(w) ? w : w.charAt(0).toLowerCase() + w.slice(1));
    /** All forms of one line of dialogue. form: 'after' ("…," said Mia.) or 'before' (Mia said, "….") ; order: 'vs' (said Mia) or 'sv' (Mia said).
     *  bad: [sentence, error key] — each has exactly one kind of mistake. */
    function dlg(e, form, order) {
        const [s, v, w, t] = e;
        const tag = order === 'vs' ? `${v} ${s}` : `${s} ${v}`;
        const pAfter = { q: ['?'], x: ['!', ','], s: [',', '!'] }[t];
        const pBefore = { q: ['?'], x: ['!', '.'], s: ['.', '!'] }[t];
        const capOK = /^I\b/.test(w);
        if (form === 'after') {
            const good = pAfter.map(p => `"${w}${p}" ${tag}.`);
            const bad = [[`"${w}"${pAfter[0]} ${tag}.`, 'INSIDE'], [`"${w}" ${tag}.`, 'MISSING'], [`"${w}${pAfter[0]} ${tag}."`, 'WRAP']];
            if (t === 's') bad.push([`"${w}." ${tag}.`, 'COMMA']);
            if (t === 'q') bad.push([`"${w}," ${tag}?`, 'QMARK'], [`"${w}." ${tag}.`, 'QMARK']);
            if (!capOK) bad.push([`"${lowerStart(w)}${pAfter[0]}" ${tag}.`, 'CAP']);
            return { good, bad, plain: `${lowerStart(w)} ${tag}`, tag };
        }
        const good = pBefore.map(p => `${tag}, "${w}${p}"`);
        const bad = [[`${tag} "${w}${pBefore[0]}"`, 'TAGCOMMA'], [`${tag}, "${w}"${pBefore[0]}`, 'INSIDE'], [`${tag}, ${w}${pBefore[0]}`, 'NOQUOTE']];
        if (!capOK) bad.push([`${tag}, "${lowerStart(w)}${pBefore[0]}"`, 'CAP']);
        return { good, bad, plain: `${tag} ${lowerStart(w)}`, tag };
    }
    const DLG_LABEL = {
        OK: 'It is correct as written.',
        INSIDE: 'The punctuation after the spoken words belongs INSIDE the quotation marks.',
        MISSING: 'Punctuation is missing between the spoken words and the tag.',
        WRAP: 'The quotation marks should go around only the spoken words.',
        COMMA: 'It needs a comma, not a period, before the tag.',
        QMARK: 'A question needs a question mark inside the quotation marks.',
        CAP: 'The first spoken word needs a capital letter.',
        TAGCOMMA: 'A comma is missing after the tag, before the quotation marks.',
        NOQUOTE: 'The quotation marks are missing.',
    };
    const DLG_ORDER = ['OK', 'INSIDE', 'MISSING', 'WRAP', 'COMMA', 'QMARK', 'TAGCOMMA', 'NOQUOTE', 'CAP'];
    const DLG_CONFLICT = [['INSIDE', 'MISSING'], ['TAGCOMMA', 'MISSING'], ['QMARK', 'INSIDE'], ['QMARK', 'COMMA'], ['QMARK', 'MISSING'], ['COMMA', 'MISSING']];
    const DLG_POOL = { after: t => ['INSIDE', 'MISSING', 'WRAP', 'CAP', ...(t === 's' ? ['COMMA'] : []), ...(t === 'q' ? ['QMARK'] : [])], before: () => ['INSIDE', 'TAGCOMMA', 'NOQUOTE', 'CAP'] };
    const DLG_WHY = {
        after: t => `The spoken words go inside quotation marks and start with a capital. ${t === 'q' ? 'The question mark goes inside the closing quotation mark.' : t === 'x' ? 'The exclamation point (or a comma) goes inside the closing quotation mark.' : 'A comma (not a period) goes inside the closing quotation mark, because the sentence keeps going.'} The tag ends with a period.`,
        before: t => `Put a comma after the tag, then open the quotation marks. The spoken words start with a capital, and the ${t === 'q' ? 'question mark' : t === 'x' ? 'exclamation point' : 'period'} goes inside the closing quotation mark.`,
    };

    // ── Banks ──
    const ELEM = {
        Character: ['Rosa was a shy girl who loved to draw dragons.', 'Captain Finn was a grumpy old pirate with a soft spot for parrots.', 'Milo was a curious young fox with one white ear.',
            'My cousin Theo is the bravest person I know, even though he is only seven.', 'Grandma Lou laughs so loudly that the dishes rattle.', 'Pip was the smallest robot in the factory, but he had the biggest ideas.',
            'Ms. Alvarez, the new librarian, wore a different silly hat every day.', 'Ollie the octopus was clever, friendly, and always hungry.', 'Kai was the fastest runner in the fourth grade.',
            'Princess Amara cared more about frogs than about crowns.', 'Benny was a nervous puppy who barked at his own shadow.', 'Our neighbor, Mr. Diaz, could fix anything with a paper clip.',
            'Lena was a quiet girl who noticed everything.', 'The giant was kind, clumsy, and afraid of mice.', 'Jamal loved jokes more than anything else in the world.'],
        Setting: ['The story takes place on a snowy mountain long ago.', 'It was a hot July afternoon in a tiny desert town.', 'Our adventure began at midnight in a dusty old museum.',
            'Deep under the sea, in a city made of coral, the fish were getting ready for a festival.', 'It was the first day of school at Maple Street Elementary.', 'The spaceship drifted silently past the rings of Saturn in the year 3025.',
            'Rain pounded on the roof of our cabin in the woods that night.', 'The village sat at the edge of a dark, quiet forest.', 'On a foggy morning, the fishing boats bobbed in the harbor.',
            'It was a busy Saturday at the county fair.', 'The castle stood on a hill above a sleepy kingdom.', 'Late one winter night, snow covered every rooftop in the city.',
            'It all happened in Grandpa\'s barn during the summer I turned nine.', 'The jungle was steamy and loud with the calls of parrots.', 'Our story begins in a small apartment above a bakery.'],
        Problem: ['On the morning of the race, Leo discovered that his bike had a flat tire.', 'The class hamster had escaped, and the principal was coming to visit in ten minutes.',
            'Halfway across the lake, the canoe sprang a leak.', 'Maya had practiced for weeks, but on the day of the recital, her violin string snapped.',
            'The dragon wanted to make friends, but every time he sneezed, he set something on fire.', 'A storm knocked out the power the night before Ana\'s big report was due.',
            'The kids realized they were lost, and the sun was starting to set.', 'Pip the robot could not find the missing part he needed to fly.', 'Our dog ran off after a squirrel and did not come back.',
            'The day before the bake sale, the oven broke.', 'Nobody showed up to Jamal\'s comedy show.', 'The key to the treasure chest had fallen down a deep well.',
            'Sam told a lie, and now his best friend would not talk to him.', 'The bridge to the village had washed away in the flood.', 'The giant\'s loud footsteps kept waking up the whole kingdom.'],
        Solution: ['Leo borrowed his sister\'s bike and reached the starting line just in time.', 'The kids made a trail of sunflower seeds that led the hamster right back to its cage.',
            'They used a water bottle to scoop out water and paddled quickly back to shore.', 'Maya borrowed her teacher\'s violin and played her piece perfectly.',
            'The dragon learned to sneeze into a bucket of water, and soon the villagers invited him everywhere.', 'Ana wrote her report by flashlight and turned it in on time.',
            'They followed the stream downhill until they found the ranger station.', 'Pip built a new part out of a spoon and a spring, and he finally soared into the sky.',
            'We put his favorite blanket on the porch, and he followed the smell home.', 'The class borrowed the cafeteria oven and baked the cookies there.',
            'Jamal performed his show on the playground, and soon a crowd was laughing.', 'They lowered a magnet on a string and pulled the key back up.',
            'Sam told his friend the truth and apologized, and they made up.', 'The villagers worked together to build a new bridge out of logs.',
            'The giant started wearing fuzzy slippers so he could walk quietly.'],
    };
    const ELEM_HINT = 'Is the sentence about WHO (character), WHERE and WHEN (setting), what goes WRONG (problem), or how it gets FIXED (solution)?';

    const POV = {
        'First person': ['I grabbed my backpack and raced to the bus stop. My heart pounded when I saw the bus pulling away.', 'We built a snow fort in the backyard. My sister insisted on being the queen of it.',
            'I had never seen a real owl before. Its yellow eyes stared right at me.', 'My dad and I fixed the old bike together. I painted it bright green.',
            'When the lights went out, I grabbed my flashlight. My little brother held my hand the whole time.', 'I took a deep breath and stepped onto the stage. My knees were shaking.',
            'Our team was losing by one point. I knew I had to make this shot.', 'I opened the box slowly. Inside was the puppy I had always wanted.',
            'My grandma taught me how to make dumplings. Mine looked like lumpy little pillows.', 'I found a strange key in the sand. Nobody on the beach knew where it came from.',
            'We waited in line for an hour to ride the roller coaster. I screamed the whole way down.', 'I was the new kid, and I did not know anyone. I ate my lunch alone that first day.',
            'My cat knocked my homework off the table again. I think she does it on purpose.', 'I tiptoed down the stairs to see if it was still snowing. It was!',
            'My best friend and I made a secret code. Nobody else could read our notes.', 'The wave knocked me off my feet. I came up sputtering and laughing.',
            'I forgot my lines in the class play. Then I saw my mom smiling, and I remembered.', 'We planted a tiny seed in a paper cup. I checked on it every single morning.',
            'I heard a scratching sound under my bed. My heart thumped as I lifted the blanket.', 'My uncle let me steer the boat. I felt like a real captain.',
            'I dropped my ice cream on the sidewalk. A seagull swooped down and grabbed the cone.', 'We got lost on the hiking trail. I remembered the red markers on the trees.',
            'I spotted a rainbow on the way to school. I begged my mom to pull over so I could take a picture.', 'My grandpa and I went fishing at dawn. I caught a fish no bigger than my thumb.',
            'I practiced my cartwheel all afternoon. By dinnertime, my hands were covered in grass stains.', 'We carved pumpkins on the back porch. Mine had a crooked, goofy grin.',
            'I heard the ice cream truck and grabbed my coins. By the time I got outside, it had turned the corner.', 'My friends and I built a raft out of sticks. It sank the moment we set it in the creek.',
            'I held the baby chick in my hands. It was as light as a cotton ball.', 'The museum guard told us not to touch the dinosaur bones. I kept my hands in my pockets the whole time.',
            'I tried to bake cookies by myself. I forgot the sugar, and they tasted like cardboard.', 'Our car broke down in the rain. Dad and I sang silly songs until the tow truck came.'],
        'Third person': ['Maya grabbed her backpack and raced to the bus stop. Her heart pounded when she saw the bus pulling away.', 'The twins built a snow fort in the backyard. They argued about who would be king.',
            'Leo had never seen a real owl before. Its yellow eyes stared right at him.', 'Grandpa and Jada fixed the old bike together. She painted it bright green.',
            'When the lights went out, Omar grabbed his flashlight. His little brother held his hand the whole time.', 'Priya took a deep breath and stepped onto the stage. Her knees were shaking.',
            'The team was losing by one point. Carlos knew he had to make this shot.', 'Zoe opened the box slowly. Inside was the puppy she had always wanted.',
            'The old fox crept through the tall grass. He was hunting for his dinner.', 'A little robot named Pip rolled into the kitchen. He beeped at the toaster.',
            'The princess climbed down the tower on a rope of bedsheets. She landed softly in the garden.', 'Ben was the new kid, and he did not know anyone. He ate his lunch alone that first day.',
            'The cat knocked Ava\'s homework off the table again. Ava was sure the cat did it on purpose.', 'Kenji tiptoed down the stairs to see if it was still snowing. It was!',
            'Lily and Rosa made a secret code. Nobody else could read their notes.', 'The wave knocked Eli off his feet. He came up sputtering and laughing.',
            'Hannah forgot her lines in the class play. Then she saw her mom smiling, and she remembered.', 'The class planted a tiny seed in a paper cup. They checked on it every single morning.',
            'Malik heard a scratching sound under his bed. His heart thumped as he lifted the blanket.', 'The dragon yawned and stretched his wings. Then he flew off to find breakfast.',
            'Diego dropped his ice cream on the sidewalk. A seagull swooped down and grabbed the cone.', 'The hikers got lost on the trail. Then Amara remembered the red markers on the trees.',
            'Nadia spotted a rainbow on the way to school. She begged her mom to pull over so she could take a picture.', 'Grandpa and Theo went fishing at dawn. Theo caught a fish no bigger than his thumb.',
            'The little goat climbed onto the roof of the shed. He bleated proudly at the farmer below.', 'Isabel practiced her cartwheel all afternoon. By dinnertime, her hands were covered in grass stains.',
            'The friends built a raft out of sticks. It sank the moment they set it in the creek.', 'Marcus heard the ice cream truck and grabbed his coins. By the time he got outside, it had turned the corner.',
            'The astronaut floated slowly toward the window. She could see the whole Earth glowing below her.', 'A tiny mouse named Pippa lived inside the old piano. Every night, she tapped out a song with her tail.',
            'Aiden tried to bake cookies by himself. He forgot the sugar, and they tasted like cardboard.', 'The two sisters carved pumpkins on the back porch. Both pumpkins had crooked, goofy grins.'],
    };

    // [topic, strong hook]
    const HOOKS = [
        ['the day my dog ate my homework', '"No, Biscuit, not my math worksheet!" I yelled, but it was too late.'],
        ['a camping trip in a storm', 'CRACK! Lightning split the sky, and our tent began to shake.'],
        ['finding a mysterious box', 'Have you ever found something that was not supposed to exist?'],
        ['my first day at a new school', 'My hands were sweaty, my stomach was doing flips, and I had not even walked through the door yet.'],
        ['learning to ride a bike', 'Wobble, wobble, CRASH — I landed in Mrs. Kim\'s rosebush for the third time that morning.'],
        ['a lost puppy', 'The tiny brown puppy was shivering under the slide, and it had no collar.'],
        ['the school talent show', 'What would you do if you forgot every word of your song in front of the whole school?'],
        ['a trip to the aquarium', 'The shark swam straight toward me, opened its jaws, and then turned away at the very last second.'],
        ['a snow day', 'When I opened the curtains, I could not even see our car — it had disappeared under a mountain of snow.'],
        ['a robot that wants to be funny', '"Knock, knock," said the robot. Nobody laughed. They never did.'],
        ['the day the power went out', 'Click. Every light in the house went dark at the same moment.'],
        ['my grandmother\'s secret recipe', 'Grandma\'s secret recipe was locked in a tin box, and she had finally handed me the key.'],
        ['a soccer championship', 'Three seconds were left on the clock, and the ball was rolling right toward my feet.'],
        ['a cloud that follows a girl home', 'Every day after school, a small gray cloud followed Rosa home and rained only on her.'],
        ['getting lost at the fair', 'One minute Dad was right beside me, and the next minute he was gone.'],
        ['a talking cat', '"You\'re late again," said my cat, and I nearly dropped my backpack.'],
        ['the science fair', 'Foam exploded out of my volcano and splattered all over the judge\'s shoes.'],
        ['a treehouse adventure', 'Halfway up the ladder to our treehouse, the third rung snapped.'],
        ['my baby brother\'s first word', 'Everyone expected my baby brother\'s first word to be "Mama." It was "pickle."'],
        ['a door in the library', 'Behind the dusty encyclopedias, there was a tiny door that had not been there yesterday.'],
        ['a broken window', 'SMASH! The baseball flew straight through Mr. Lopez\'s kitchen window.'],
        ['the first time I went swimming in the ocean', 'A cold, salty wave slapped my face, and I came up laughing and coughing.'],
        ['a missing birthday cake', 'The birthday cake was gone, and there were frosting paw prints all over the kitchen floor.'],
        ['a dragon who is afraid of the dark', 'For a fire-breathing dragon, Ember had one very embarrassing secret: he slept with a night-light.'],
        ['the day I met my best friend', '"Is that seat taken?" asked the girl with the purple backpack.'],
        ['a scary roller coaster ride', 'Click, click, click — the roller coaster crawled up the hill, and I gripped the bar until my knuckles turned white.'],
        ['a garden that grows overnight', 'When Leo woke up, the bean plant had grown right through his bedroom window.'],
        ['a lost tooth', 'My wiggly tooth flew out of my mouth and plopped right into my bowl of soup.'],
        ['a flood in the basement', 'Squish. My sock was soaking wet before I even reached the bottom of the basement stairs.'],
        ['a spelling bee', 'The word was "rhinoceros," and every eye in the gym was on me.'],
        ['a family road trip', 'Four hours into the road trip, the car made a loud BANG and rolled to a stop.'],
        ['a hamster escape', 'The cage door was wide open, and Peanut the hamster was nowhere to be found.'],
        ['a surprise party', 'I flipped on the light, and twenty people jumped out and screamed, "SURPRISE!"'],
        ['a hike to a waterfall', 'We heard the waterfall long before we saw it — a deep, steady roar through the trees.'],
        ['a backward wish', 'I wished to be taller, but the next morning I woke up three inches tall.'],
        ['the first time I cooked dinner', 'Smoke poured out of the oven, and the smoke alarm began to shriek.'],
        // ↓ write-hook topics (HOOKS.slice(36))
        ['a bee in the classroom', 'BZZZZ! A fat bumblebee zoomed through the open window and landed right on my teacher\'s nose.'],
        ['a sled race', 'Snow sprayed into my face as our sled shot down Thunder Hill faster than any sled had ever gone.'],
        ['a goat that eats everything', '"Get back here with my homework!" Mia shouted as the goat trotted away, chewing happily.'],
        ['a field trip to the zoo', 'Have you ever been stared at by a gorilla who looked like he knew all your secrets?'],
        ['a lost library book', 'The library book was due tomorrow, and I had looked everywhere except inside the refrigerator.'],
        ['a cooking contest', '"Thirty seconds left!" the judge called, and my cake was still in the oven.'],
        ['a whale-watching trip', 'The ocean in front of our boat exploded, and a humpback whale as big as a school bus leaped into the air.'],
        ['a skateboard trick', 'I pushed off, crouched low, and rolled toward the ramp that every kid on the block was afraid of.'],
        ['moving to a new house', 'Everything we owned fit into one orange moving truck, and I watched it pull away from the only home I had ever known.'],
        ['a magic pencil', 'Whatever I drew with the old yellow pencil came to life — and I had just drawn a lion.'],
        ['a soccer ball that flies over the fence', 'Thump! Our only soccer ball sailed over the fence and landed in Mrs. Grady\'s yard, right next to her very large dog.'],
        ['a hat that blows away', 'Whoosh! The wind grabbed my brand-new hat and carried it straight toward the duck pond.'],
        ['a baby bird that fell from its nest', 'A tiny bird was lying in the grass under the maple tree, peeping as loudly as it could.'],
        ['the first snowfall of the year', '"It\'s snowing! It\'s really snowing!" my little sister shrieked, pressing her nose against the window.'],
        ['a race against my big brother', 'Ready, set, GO! My big brother and I tore across the yard toward the old oak tree.'],
        ['a talking tree', '"Excuse me," said the oak tree, "but you are standing on my toes."'],
        ['a time machine in the garage', 'When Grandpa pulled the dusty sheet off the old machine in the garage, the dial was set to 1885.'],
        ['a parrot that tells secrets', '"Dad hid the presents in the closet!" squawked Polly, in front of the whole family.'],
        ['an ant invasion at a picnic', 'Just as I lifted my sandwich, I saw it: a long black line of ants marching straight across our picnic blanket.'],
        ['a school play with a missing costume', 'Ten minutes before the curtain went up, I opened my costume bag and found it completely empty.'],
        ['an invisible friend who becomes visible', 'For six years, nobody believed in my invisible friend — until the morning everyone could see him.'],
        ['the biggest pumpkin at the fair', 'Our pumpkin was so big that it took four grown-ups and a wagon to get it to the county fair.'],
        ['a snake in the mailbox', 'When Mrs. Patel opened her mailbox, the mail was not the only thing inside — something long and green was coiled on top.'],
        ['a puppy\'s first bath', 'Splash! The puppy leaped out of the tub, shook herself, and soaked everyone in the bathroom.'],
    ];
    const weakHooks = topic => [`This story is about ${topic}.`, `Hi, my name is Sam, and I am going to tell you about ${topic}.`, 'One day something happened.', `I am going to write about ${topic}.`];

    // [sentence with ___, best verb, two that do not fit]
    const TAGS = [
        ['"Shh, the baby is sleeping," ___ Mom.', 'whispered', 'shouted', 'cheered'], ['"Watch out for that car!" ___ Dad.', 'yelled', 'whispered', 'yawned'],
        ['"Where did you hide my shoes?" ___ Leo.', 'asked', 'giggled', 'announced'], ['"We won! We won!" ___ the team.', 'cheered', 'mumbled', 'sighed'],
        ['"I guess I have to clean my room now," ___ Ben.', 'sighed', 'cheered', 'shrieked'], ['"That tickles!" ___ the baby.', 'giggled', 'growled', 'sobbed'],
        ['"Help! I\'m stuck up here!" ___ the boy in the tree.', 'cried', 'yawned', 'murmured'], ['"I\'m so sleepy," ___ Grandpa.', 'yawned', 'shouted', 'cheered'],
        ['"Get off my lawn!" ___ the grumpy man.', 'snapped', 'giggled', 'whispered'], ['"Attention, everyone! Recess is canceled," ___ the principal.', 'announced', 'whispered', 'giggled'],
        ['"I broke the vase," ___ Mia quietly, looking at the floor.', 'admitted', 'cheered', 'bragged'], ['"I\'m the best player on the whole team," ___ Max.', 'bragged', 'sobbed', 'whispered'],
        ['"My hamster ran away," ___ Lily, tears rolling down her cheeks.', 'sobbed', 'laughed', 'cheered'], ['"Grrr, leave my bone alone," ___ the dog.', 'growled', 'giggled', 'sang'],
        ['"Happy birthday to you," ___ the whole class.', 'sang', 'growled', 'sobbed'], ['"Maybe we could try the other path," ___ Omar.', 'suggested', 'screamed', 'snored'],
        ['"Fine, you can have the last cookie," ___ Jada.', 'grumbled', 'cheered', 'sang'], ['"A spider! A huge spider!" ___ Hannah.', 'shrieked', 'yawned', 'murmured'],
        ['"Is anyone there?" ___ Eli into the dark cave.', 'called', 'mumbled', 'yawned'], ['"Of course I\'ll help you," ___ Grandma.', 'replied', 'screamed', 'snarled'],
        ['"Mmm, I don\'t know," ___ Noah, staring at his shoes.', 'mumbled', 'shouted', 'cheered'], ['"Stop! That\'s my seat!" ___ Ava.', 'shouted', 'whispered', 'yawned'],
        ['"Ha, ha! That joke was hilarious!" ___ Dad.', 'laughed', 'sobbed', 'growled'], ['"The volcano erupts when the gas builds up," ___ the scientist.', 'explained', 'giggled', 'snored'],
        ['"Please, please, can we keep the puppy?" ___ the kids.', 'begged', 'yawned', 'grumbled'], ['"I told you it would rain," ___ Rosa with a smug smile.', 'teased', 'sobbed', 'shrieked'],
        ['"Who ate the last slice of pizza?" ___ Mom.', 'demanded', 'giggled', 'yawned'], ['"Run! The bull is loose!" ___ the farmer.', 'hollered', 'murmured', 'sighed'],
        ['"I wonder what is inside the box," ___ Kenji.', 'wondered', 'screamed', 'growled'], ['"Okay, okay, I\'ll do my homework," ___ Carlos.', 'groaned', 'cheered', 'sang'],
        ['"Good night, sleep tight," ___ Mom softly.', 'murmured', 'hollered', 'shrieked'], ['"Is it time to go yet? Is it? Is it?" ___ my little sister.', 'pestered', 'snored', 'sobbed'],
        ['"Three, two, one — blast off!" ___ the astronaut.', 'shouted', 'murmured', 'yawned'], ['"I can\'t find my way home," ___ the lost boy.', 'whimpered', 'cheered', 'bragged'],
        ['"You did a wonderful job," ___ the teacher.', 'praised', 'snarled', 'whimpered'],
        ['"I can\'t hear you over the music!" ___ Grandpa.', 'shouted', 'whispered', 'sighed'], ['"Please don\'t tell anyone my secret," ___ Nora, leaning close.', 'whispered', 'hollered', 'cheered'],
        ['"Ugh, it\'s too cold to play outside," ___ Theo.', 'complained', 'cheered', 'sang'], ['"Ouch! I stubbed my toe!" ___ Maya.', 'yelped', 'murmured', 'yawned'],
        ['"I\'m sorry I broke your crayon," ___ Leo.', 'apologized', 'bragged', 'cheered'], ['"I bet I can beat you to the corner," ___ Kai with a grin.', 'challenged', 'sobbed', 'whimpered'],
        ['"Don\'t forget your lunch!" ___ Dad from the front porch.', 'called', 'murmured', 'snored'], ['"Hee, hee, you look so funny in that hat," ___ Ruby.', 'giggled', 'growled', 'sobbed'],
        ['"Hooray! School is canceled for snow!" ___ the kids.', 'cheered', 'sighed', 'whimpered'], ['"Stay back, or I\'ll sting you," ___ the bee.', 'buzzed', 'sang', 'yawned'],
        ['"Do you want to sit with us?" ___ Amara kindly.', 'asked', 'growled', 'snored'],
    ];

    const FOCUSED = ['The moment I caught my first fish', 'The night our tent blew away', 'The day I lost my first tooth at school', 'How I scored the winning goal',
        'The morning our puppy came home', 'The time I got lost at the zoo', 'My first ride on a roller coaster', 'The day I learned to swim without floaties',
        'The night the power went out during the storm', 'When my little sister was born', 'The time I burned the pancakes', 'Building a snow fort with my cousins',
        'The day I won the spelling bee', 'Finding a bird\'s nest in our mailbox', 'The day our class hamster escaped', 'My first piano recital',
        'The afternoon I fell off the monkey bars', 'Meeting my best friend on the first day of school', 'The surprise party for my grandpa', 'The day I found a twenty-dollar bill',
        'Getting stuck in the elevator', 'The time a seagull stole my sandwich', 'My first sleepover', 'The day I broke my arm on the trampoline',
        'Planting a tree with my dad', 'The morning I missed the bus', 'The time my dog ate my birthday cake', 'Seeing a whale on a boat trip',
        'The day I stood up for a friend', 'My first time on stage in the class play',
        'The day I rode a horse for the first time', 'The night I saw a shooting star', 'The time I got a hit in my first baseball game', 'The morning I found a frog in my boot',
        'The day our car broke down on the way to the beach', 'The afternoon I baked bread with my grandma', 'The time I helped a lost dog find its home', 'The day I got my first pair of glasses',
        'The night we camped in the backyard', 'The time I got stuck at the top of a tree', 'The day I tried out for the soccer team', 'The morning I rescued a turtle from the road'];
    const BROAD = ['My whole summer vacation', 'Everything I did last Saturday', 'All the pets I have ever had', 'My life so far', 'Every birthday party I have had',
        'All of third grade', 'All the sports I play', 'My whole family', 'Every trip we have ever taken', 'Everything about my school',
        'All my friends', 'My favorite things', 'Everything that happened this year', 'All the places I have lived', 'My week at camp, day by day',
        'All the holidays', 'Every game I played this season', 'Everything I know about dogs', 'My whole weekend from start to finish', 'All the books I have read',
        'Every time I went to the beach', 'All the things I am good at', 'My entire spring break', 'Everything in my neighborhood', 'My whole day, from waking up to bedtime',
        'All of my grandparents', 'Every movie I have seen', 'All my toys', 'All the foods I like', 'Every class I take'];

    // [name, setup, satisfying ending]
    const ENDS = [
        ['Leo', 'Leo\'s kite got stuck in a tall tree just before the kite contest.', 'Leo tied a tennis ball to a rope, tossed it over the branch, and shook the kite free — just in time to enter the contest.'],
        ['Maya', 'Maya\'s violin string snapped right before her recital.', 'Maya took a deep breath, borrowed her teacher\'s violin, and played her piece so well that the audience stood up and clapped.'],
        ['Omar', 'Omar\'s puppy slipped out of the gate and ran into the woods.', 'Omar remembered that the puppy loved squeaky toys. He squeaked one at the edge of the woods until the puppy came bounding back.'],
        ['Priya', 'Priya forgot her lines in the middle of the class play.', 'Priya spotted her friend mouthing the words from the front row, found her place, and finished the scene with a big smile.'],
        ['Ben', 'Ben broke his neighbor\'s window with a baseball.', 'Ben knocked on his neighbor\'s door, told the truth, and offered to do yard work until he paid for a new window.'],
        ['Zoe', 'Zoe got lost at the crowded county fair.', 'Zoe remembered her mom\'s rule, found a worker in a red vest, and soon she was hugging her mom by the Ferris wheel.'],
        ['Kenji', 'Kenji\'s team was losing the science quiz by two points.', 'Kenji remembered the chapter on volcanoes, answered the last question correctly, and his team won by one point.'],
        ['Rosa', 'Rosa was too scared to jump off the high dive.', 'Rosa counted to three, held her nose, and jumped. When she popped up, she was grinning and ready to go again.'],
        ['Malik', 'Rabbits kept eating Malik\'s vegetable garden.', 'Malik built a fence out of chicken wire and planted a patch of clover for the rabbits on the other side of the yard.'],
        ['Ava', 'Ava\'s best friend was angry because Ava had told a secret.', 'Ava apologized, explained that she had made a mistake, and promised to keep secrets from then on. Her friend forgave her.'],
        ['Carlos', 'Carlos was the new kid and had no one to sit with at lunch.', 'Carlos brought his chess set the next day. A boy named Eli asked to play, and by Friday they were best friends.'],
        ['Hannah', 'The oven broke the day before Hannah\'s bake sale.', 'Hannah asked the café owner next door if she could borrow his oven, and the bake sale was the biggest success ever.'],
        ['Diego', 'Diego\'s volcano cracked an hour before the science fair judging.', 'Diego patched the crack with clay and tape, painted over it, and explained his repair to the judges, who were impressed.'],
        ['Lily', 'A storm knocked out the power the night before Lily\'s report was due.', 'Lily finished her report by flashlight, wrote it out neatly by hand, and turned it in on time.'],
        ['Noah', 'Noah\'s family got a flat tire far from any town.', 'Noah helped his dad find the spare tire and the jack, and together they changed the tire before dark.'],
        ['Jada', 'Nobody was buying lemonade at Jada\'s stand on the quiet street.', 'Jada carried her stand to the park next to the soccer fields, where thirsty players bought every last cup.'],
        ['Eli', 'Eli\'s little brother was scared of the thunderstorm.', 'Eli built a blanket fort, turned on a flashlight, and told funny stories until his brother fell asleep.'],
        ['Amara', 'Amara wanted to join the soccer team, but she could not kick the ball very far.', 'Amara practiced kicking against the garage door every day for a month. At tryouts, her kick sailed across the field.'],
        ['Sam', 'Sam lost the library book he had borrowed.', 'Sam retraced his steps, checked under every seat on the bus, and found the book in the lost-and-found box.'],
        ['Sofia', 'Sofia\'s class garden was drying up during a hot week of summer vacation.', 'Sofia made a watering schedule, and her classmates took turns watering the plants until school started again.'],
        ['Theo', 'Theo\'s toy boat floated out into the middle of the pond.', 'Theo used a long branch to make waves that slowly pushed the boat back toward the shore.'],
        ['Mia', 'Mia accidentally broke her grandmother\'s favorite teacup.', 'Mia told her grandmother right away, glued the pieces together carefully, and they used it as a pencil cup.'],
        ['Luca', 'Luca\'s dog would not stop barking at night, and the neighbors were upset.', 'Luca noticed the dog barked at a squeaky gate. He oiled the gate, and the barking stopped.'],
        ['Kai', 'Kai\'s paper airplane kept crashing in the class contest.', 'Kai asked the winner from last year for tips, folded the wings a new way, and his plane glided across the whole gym.'],
        ['Nora', 'Nora was nervous about reading her poem at the assembly.', 'Nora practiced in front of her dog every night. At the assembly, she read loudly and clearly, and everyone clapped.'],
        ['Ruby', 'Ruby\'s friends kept arguing about which game to play at recess.', 'Ruby made a schedule so each friend got to choose the game one day of the week, and the arguing stopped.'],
        ['Owen', 'Owen\'s bike chain fell off halfway home.', 'Owen remembered how his uncle had fixed it, carefully looped the chain back on, and rode home with greasy, proud hands.'],
        ['Ella', 'Ella\'s cat climbed onto the roof and was too scared to come down.', 'Ella shook the cat\'s treat bag at the open attic window, and the cat crept inside to eat.'],
        ['Max', 'Max forgot to study for the big spelling test.', 'Max told his teacher the truth, studied hard that night, and asked to take the test the next day. He got every word right.'],
        ['Isla', 'The wind kept blowing Isla\'s sand castle away at the beach.', 'Isla built a wall of wet sand on the windy side, and her castle stood tall all afternoon.'],
        ['Aria', 'Aria\'s paper boat sank in the first minute of the class boat race.', 'Aria built a new boat from an empty milk carton, sealed the seams with tape, and it floated all the way across the water tub to win second place.'],
        ['Felix', 'Felix\'s new puppy chewed up one of his sneakers every night.', 'Felix gave the puppy a rope toy of its own and kept his sneakers in the closet. The next morning, both shoes were safe, and the puppy was happily chewing its rope.'],
        ['Grace', 'Grace\'s goldfish looked sick, and the water in its tank was cloudy.', 'Grace asked the pet store owner for advice, cleaned the tank carefully, and a few days later her goldfish was swimming happily again.'],
        ['Hugo', 'Hugo wanted a new skateboard, but he did not have enough money.', 'Hugo walked his neighbors\' dogs every afternoon for two months, saved every dollar, and proudly bought the skateboard himself.'],
        ['Iris', 'Iris was afraid of the dark and could not fall asleep at Grandma\'s house.', 'Iris and Grandma made a paper lantern together, and its soft glow helped Iris drift off to sleep with a smile.'],
        ['Jonah', 'Jonah\'s team needed one more player, or they would have to forfeit the game.', 'Jonah asked the new girl, Tess, who had been watching from the bench. She scored the winning goal, and Jonah was glad he had asked.'],
        // ↓ fix-ending setups (ENDS.slice(36)): samples model 3–5 sentences with a feeling
        ['Lucia', 'Lucia\'s little sister kept scribbling on Lucia\'s homework.', 'Lucia noticed that her sister only wanted to do "homework" like a big kid. So Lucia gave her a notebook and colored pencils of her own. Now they work side by side at the kitchen table every afternoon. Lucia\'s pages stay clean, and she feels proud of being a good big sister.'],
        ['Mateo', 'Mateo\'s soccer ball rolled into a deep, muddy ditch.', 'Mateo tried to reach the ball with his foot, but the ditch was too deep. Then he found a long rake in the garage, hooked the ball, and slowly pulled it out. He washed it off with the hose and ran back to his game, grinning from ear to ear.'],
        ['Nina', 'The class turtle would not eat, and Nina was in charge of feeding it that week.', 'Nina read a library book about turtles and learned that turtles stop eating when they are too cold. She checked the tank thermometer, and the water was chilly. Her teacher added a heat lamp, and by the next morning the turtle was munching happily. Nina felt like a real scientist.'],
        ['Oscar', 'Oscar spilled juice all over his best friend\'s favorite board game.', 'Oscar\'s stomach dropped, but he told his friend right away. Together they dried every card with paper towels, and Oscar saved his allowance to replace the ruined pieces. When he handed over the new pieces, his friend smiled and said it was the best apology ever. Oscar felt lighter than he had all week.'],
        ['Penny', 'Penny\'s tall sunflowers kept falling over in the wind.', 'Penny asked her grandpa what to do, and he showed her how to tie plants to stakes. She pushed a wooden stake next to each sunflower and tied the stems with soft yarn. By August, her sunflowers stood taller than the fence. Penny beamed every time a bee landed on one.'],
        ['Quinn', 'Quinn kept losing in the first round of the school chess tournament.', 'Quinn joined the chess club and practiced every lunch for a month. Quinn learned to think two moves ahead and to protect the queen. At the next tournament, Quinn made it all the way to the final round. Even without first place, Quinn was proud of every game.'],
        ['Rafael', 'Rafael kept forgetting his lines when he practiced for the class play.', 'Rafael wrote each of his lines on an index card. Every night, he practiced them with his grandfather, who read all the other parts in funny voices. On opening night, Rafael said every word perfectly. When the audience clapped, he felt ten feet tall.'],
        ['Stella', 'The family car was stuck in the snow, and Stella was going to be late for her recital.', 'Stella remembered that sand or kitty litter helps tires grip on snow. She and her dad sprinkled kitty litter from a bag in the trunk under the tires. Slowly, the car rolled free. Stella made it to her recital with five minutes to spare and played with a huge smile.'],
        ['Tariq', 'Tariq\'s model rocket kept flying sideways instead of straight up.', 'Tariq asked his science teacher for help, and she explained that the fins were too small to keep the rocket steady. Tariq made bigger fins and added a little clay to the nose. On launch day, the rocket shot straight up into the sky. Tariq cheered so loudly that his whole class joined in.'],
        ['Uma', 'Uma\'s best friend moved away, and Uma was lonely at recess.', 'Uma decided to write her friend a letter every week, and her friend wrote back. Uma also worked up the courage to join the jump-rope group at recess. Before long, she had two new friends to play with. She still missed her old friend, but she was not lonely anymore.'],
        ['Vera', 'Vera\'s grandmother could not hear the doorbell anymore and kept missing visitors.', 'Vera had an idea: what if the doorbell could be seen instead of heard? She and her dad set up a doorbell that flashes a light in every room. The first time it blinked, Grandma opened the door for her friend and laughed with delight. Vera felt proud that her idea worked.'],
        ['Wyatt', 'Wyatt\'s giant pumpkin was too heavy to carry to the fair.', 'Wyatt asked three friends to help. Together they rolled the pumpkin up a board onto a wagon and pulled it all the way to the fair. The pumpkin won a blue ribbon. Wyatt shared his prize money with his helpers, and they all celebrated with caramel apples.'],
        ['Yara', 'Yara\'s cupcakes for the class party came out flat and hard.', 'Yara read the recipe again, line by line, and discovered that she had forgotten the baking powder. She baked a fresh batch, checking off each ingredient as she added it. The new cupcakes came out light and fluffy. Yara smiled as her classmates asked for the recipe.'],
        ['Zane', 'A squirrel kept stealing the seeds from Zane\'s bird feeder.', 'First, Zane moved the feeder to a different branch, but the squirrel jumped right onto it. Then he hung the feeder from a thin wire far from the trees. The squirrel tried and tried, but it could not reach the seeds. Zane laughed as it gave up and went back to eating acorns.'],
        ['Bella', 'Bella kept missing the school bus because she overslept.', 'Bella set two alarms, one by her bed and one across the room, so she had to get up to turn it off. She also laid out her clothes and packed her backpack the night before. For the rest of the year, she was the first one at the bus stop. Bella felt proud and a lot less rushed.'],
    ];
    const BAD_END = name => [`Then ${name} woke up. It was all a dream.`, 'Suddenly, a magic fairy appeared and fixed everything.', 'The End.', `${name} gave up, went home, and went to bed.`];

    // Story events in order (problem → attempts → solution)
    const PLOTS = [
        ['Leo\'s kite got stuck high in an oak tree.', 'First, he tried to shake the trunk, but the kite did not move.', 'Next, he tried to reach it with a broom, but it was too short.', 'Then he tied a tennis ball to a string and tossed it over the branch.', 'The kite finally fluttered down, and Leo flew it all afternoon.'],
        ['The day before the bake sale, the oven broke.', 'First, Hannah called a repair person, but he could not come until next week.', 'Next, she asked her neighbor, who was going out of town.', 'Then she asked the café next door, and the owner said yes.', 'The cookies were ready on time, and the sale raised $200.'],
        ['Peanut the hamster escaped from his cage.', 'The class looked under every desk, but he was not there.', 'Someone heard scratching behind the bookshelf.', 'They made a trail of sunflower seeds leading back to the cage.', 'By lunchtime, Peanut was munching seeds in his cage again.'],
        ['Maya was too nervous to read her poem at the assembly.', 'She practiced in front of her mirror, but her voice still shook.', 'Next, she practiced in front of her family every night.', 'On the day of the assembly, she took three deep breaths before she began.', 'She read the whole poem loudly, and everyone clapped.'],
        ['Ben accidentally broke a window with his baseball.', 'At first, he hid behind the fence.', 'Then he felt guilty and decided to tell the truth.', 'He knocked on the door and offered to rake leaves to pay for the window.', 'His neighbor thanked him for being honest, and they became friends.'],
        ['Zoe got separated from her family at the fair.', 'She looked around but could not see anyone she knew.', 'She remembered her mom\'s rule to find a worker in a red vest.', 'The worker made an announcement over the loudspeaker.', 'A few minutes later, her parents came running to hug her.'],
        ['Rabbits kept eating the lettuce in Malik\'s garden.', 'First, he put up a scarecrow, but the rabbits ignored it.', 'Next, he sprinkled pepper around the plants, but the rain washed it away.', 'Then he built a fence out of chicken wire.', 'His lettuce grew big and green, and he shared a salad with his family.'],
        ['Carlos was the new kid and ate lunch alone.', 'On the second day, he tried to join a game of tag, but he felt too shy.', 'That night, he decided to bring his chess set to school.', 'At lunch, a boy named Eli asked if he could play.', 'By Friday, Carlos and Eli were best friends.'],
        ['The power went out during a storm the night before Lily\'s report was due.', 'She waited, but the lights did not come back on.', 'When the house stayed dark, she found a flashlight in the kitchen drawer.', 'She wrote the report by hand, page by page, by flashlight.', 'The next morning, she turned in her report on time.'],
        ['Omar\'s puppy ran into the woods after a squirrel.', 'Omar called the puppy\'s name, but it did not come back.', 'Next, he searched along the path until it started to get dark.', 'Then he remembered the puppy\'s favorite squeaky toy and squeaked it loudly.', 'The puppy came bounding out of the woods and licked his face.'],
        ['Amara could not kick the soccer ball very far.', 'She asked her coach for advice after practice.', 'Following the coach\'s advice, she practiced kicking against the garage door every day for a month.', 'At tryouts, she kicked the ball all the way across the field.', 'The coach smiled and handed her a team jersey.'],
        ['A storm washed away the bridge to the village.', 'The villagers could not get to the market across the river.', 'They held a meeting to share ideas.', 'Everyone worked together to build a new bridge out of logs.', 'A week later, they crossed the new bridge and celebrated with a feast.'],
        ['Diego\'s volcano model cracked an hour before the science fair.', 'He almost gave up and went home.', 'Then his sister brought him clay and tape.', 'Together they patched the crack and painted over it.', 'The judges were impressed with his repair, and he won second place.'],
        ['Pip the robot was missing a part he needed to fly.', 'He searched the whole factory, but the part was gone.', 'He found a spoon and a spring in the trash bin.', 'He built a new part out of the spoon and the spring.', 'Pip zoomed into the sky, beeping with joy.'],
        ['Rosa was afraid to jump off the high dive.', 'She climbed the ladder, looked down, and climbed back down.', 'Her friend told her to look straight ahead instead of down.', 'Rosa climbed up again, counted to three, and jumped.', 'She popped out of the water, grinning, and wanted to jump again.'],
        ['Theo\'s toy boat drifted to the middle of the pond.', 'First, he tried to reach it, but his arm was too short.', 'Next, he threw pebbles near it, but the boat only spun in circles.', 'Then he used a long branch to make waves behind the boat.', 'The waves pushed the boat slowly back to shore.'],
        ['The dragon\'s sneezes kept setting things on fire.', 'The villagers ran away whenever he came near.', 'He tried holding his nose, but he still sneezed and burned a fence.', 'Then he learned to sneeze into a big bucket of water.', 'The villagers cheered and invited him to their festival.'],
        ['Noah\'s family got a flat tire on a country road.', 'There was no gas station for miles.', 'Noah helped his dad find the spare tire and the jack in the trunk.', 'Together they changed the tire as the sun went down.', 'They drove on, singing songs all the way to Grandma\'s house.'],
        ['Kai\'s paper airplane kept nose-diving in the contest practice.', 'First, he added more paper clips, but it crashed even faster.', 'Next, he asked last year\'s winner for advice.', 'He folded the wings a new way, just like she showed him.', 'On contest day, his plane glided across the entire gym.'],
        ['Yara\'s cupcakes came out flat and hard the night before the class party.', 'She tasted one and frowned.', 'She read the recipe again and saw that she had forgotten the baking powder.', 'She baked a fresh batch, checking off each ingredient as she added it.', 'The new cupcakes were light and fluffy, and the class ate every one.'],
        ['A squirrel kept stealing seeds from Zane\'s bird feeder.', 'First, Zane moved the feeder to a different branch, but the squirrel jumped right onto it.', 'Next, he greased the pole, but the squirrel licked it clean.', 'Then he hung the feeder from a thin wire far from the trees.', 'The squirrel gave up, and the birds finally had the seeds to themselves.'],
        ['Hugo wanted a skateboard, but he did not have enough money.', 'He asked his parents, but they said he would have to earn it.', 'He made signs offering to walk his neighbors\' dogs.', 'For two months, he walked dogs every afternoon and saved every dollar.', 'At last, he counted his money and bought the skateboard himself.'],
        ['Tariq\'s model rocket kept flying sideways.', 'First, he tried launching it on a calmer day, but it still curved.', 'Then he asked his science teacher, who said the fins were too small.', 'He made bigger fins and added a little clay to the nose.', 'On launch day, the rocket shot straight up into the sky.'],
        ['Stella\'s family car got stuck in the snow on the way to her recital.', 'Dad pressed the gas, but the wheels just spun.', 'Stella remembered that kitty litter can help tires grip.', 'They sprinkled kitty litter from a bag in the trunk under the tires.', 'The car rolled free, and Stella made it to her recital just in time.'],
        ['Ella\'s cat climbed onto the roof and could not get down.', 'First, Ella called and called, but the cat only meowed.', 'Next, her dad brought a ladder, but it was too short.', 'Then Ella shook the cat\'s treat bag at the open attic window.', 'The cat crept inside, and Ella hugged her tight.'],
    ];

    // Story passages with questions. hook types: Sound, Dialogue, Question, Action.
    const HOOK_TYPES = ['A sound word', 'Someone talking (dialogue)', 'A question', 'An exciting action'];
    const STORIES = [
        {
            title: 'The Weekend Hamster', pov: 'First person', hook: 'A sound word',
            text: ['<i>Scritch, scritch, scritch.</i> I sat straight up in bed. It was Saturday night, and I was taking care of Peanut, our class hamster, for the weekend.',
                'I flicked on my lamp and looked at his cage. The little door was wide open, and the cage was empty!',
                'My heart dropped into my stomach. Ms. Rivera had trusted me. What would I tell the class on Monday?',
                'First, I checked under my bed. Nothing but dust and an old sock. Next, I peeked behind the bookshelf. No Peanut. Then I heard the scratching again — it was coming from inside my closet.',
                'I had an idea. I poured a trail of sunflower seeds from the closet door to an empty shoebox and leaned a ruler against it like a ramp. Then I turned off the light and waited.',
                'Ten minutes later, I heard a tiny <i>plop</i>. I switched on my flashlight. There was Peanut, sitting in the shoebox, his cheeks stuffed with seeds.',
                '"Gotcha," I whispered. I put him back in his cage and twisted the door shut tight. On Monday, I told the class the whole story, and Ms. Rivera called me "the best hamster detective in Room 12."'],
            problem: ['The class hamster escaped from his cage.', 'The narrator found an old sock under the bed.', 'The narrator did not like sunflower seeds.'],
            setting: ["The narrator's bedroom on a Saturday night", 'Room 12 on a Monday morning', 'A pet store at lunchtime'],
            solution: ['The narrator made a trail of seeds into a shoebox trap.', 'Ms. Rivera came over and found the hamster.', 'The hamster climbed back into the cage all by itself.'],
        },
        {
            title: "Jada's Lemonade Stand", pov: 'Third person', hook: 'Someone talking (dialogue)',
            text: ['"Lemonade! Fresh, cold lemonade! Fifty cents!" Jada called for the tenth time.',
                'Nobody answered. The only thing on Birch Street that afternoon was a sleepy cat lying in the shade. Jada had squeezed twenty lemons that morning, and now the ice in her pitcher was melting.',
                '"Maybe nobody is thirsty," said her little brother, Marcus.',
                '"Everybody is thirsty when it\'s ninety degrees," Jada replied. "They just aren\'t here."',
                'She thought for a minute. Where would people be on a hot Saturday? Then she snapped her fingers. "The soccer fields!"',
                'Jada and Marcus loaded the pitcher, the cups, and the folding table into their red wagon. They pulled it three blocks to the park, where two teams were finishing a sweaty game. Jada made a new sign that said, "Halftime Lemonade — Fifty Cents."',
                'When the whistle blew, players and parents lined up. In twenty minutes, every cup was gone. Jada counted her coins and grinned. "Next week," she told Marcus, "we bring two pitchers."'],
            problem: ['Nobody was buying lemonade on the quiet street.', 'Jada did not know how to squeeze lemons.', 'Marcus wanted to play soccer instead.'],
            setting: ['A hot Saturday on Birch Street and at a nearby park', 'A cold winter morning at school', 'A busy grocery store at night'],
            solution: ['Jada moved her stand to the park by the soccer fields.', 'A rainstorm made everyone thirsty.', 'Marcus bought all the lemonade himself.'],
        },
        {
            title: 'The Song I Almost Forgot', pov: 'First person', hook: 'A question',
            text: ['Have you ever forgotten every single word of a song in front of two hundred people? I have.',
                'It happened at the spring talent show. I had practiced "You Are My Sunshine" on my ukulele every night for a month. I knew it so well that I sang it in the shower and in my sleep.',
                'When Mr. Park called my name, I walked onto the stage. The lights were so bright that I could not see the audience, but I could hear them whispering. I strummed the first chord. Then I opened my mouth, and nothing came out. My mind was as blank as a fresh sheet of paper.',
                'My face burned. I wanted to run off the stage. Then I heard something small and soft from the front row. My best friend, Amara, was humming the tune.',
                'I closed my eyes and listened. The words started coming back, one at a time. I strummed again and sang, quietly at first and then louder.',
                'When I finished, the whole gym clapped. Afterward, I gave Amara the biggest hug of my life. I learned that even when you freeze, a good friend can help you find your way back.'],
            problem: ['The narrator forgot the words of the song on stage.', 'The narrator did not own a ukulele.', 'Amara was not allowed to come to the show.'],
            setting: ['The school talent show in the spring', 'A campfire in the summer', "The narrator's bedroom late at night"],
            solution: ['Amara hummed the tune, and the narrator remembered the words.', 'Mr. Park ended the talent show early.', 'The narrator ran off the stage and went home.'],
        },
        {
            title: 'The Blue Triangles', pov: 'Third person', hook: 'An exciting action',
            text: ['Leo sprinted up the rocky hill, the trail map flapping in his hand. "I\'ll find the way to the lookout!" he shouted to his family.',
                'At the top, a gust of wind ripped the map right out of his fingers. It sailed over the edge and disappeared into the trees below.',
                'Mom, Dad, and Leo\'s little sister, Nina, caught up, out of breath. They looked around. Three different trails led down the hill, and they all looked the same.',
                '"Which one goes back to the parking lot?" Nina asked in a small voice. The sun was already sinking behind the pine trees.',
                'Leo\'s stomach twisted. Losing the map was his fault. Then he remembered something. On the way up, he had noticed little blue triangles painted on the trees, one every few hundred steps.',
                '"Look for the blue triangles!" Leo said. The family split up to check each trail. Nina found the first triangle on a tree by the middle path.',
                'They followed the blue triangles all the way down the hill, and the parking lot came into view just as the stars came out. Dad ruffled Leo\'s hair. "Good thing one of us was paying attention," he said, and Leo smiled.'],
            problem: ['The family lost their map and did not know which trail led back.', 'Nina was too tired to climb the hill.', 'The parking lot was full.'],
            setting: ['A hiking trail on a hill near sunset', 'A busy city street at noon', 'A swimming pool in the morning'],
            solution: ['Leo remembered the blue triangles and the family followed them down.', 'A park ranger drove up and gave them a ride.', 'The wind blew the map back to Leo.'],
        },
        {
            title: 'The Cracked Volcano', pov: 'Third person', hook: 'An exciting action',
            text: ['Priya carried her volcano across the crowded gym, holding it with both hands as if it were made of glass.',
                'It was the morning of the science fair. For two weeks, she had shaped the clay mountain, painted it brown and green, and tested the baking-soda lava ten times.',
                'Just as she set the volcano on her table, a boy rushing past bumped her elbow. The volcano tipped, hit the floor, and cracked right down the middle.',
                'Priya stared at the two pieces. The judges would arrive in one hour. Her eyes filled with tears.',
                'Her older brother, Dev, knelt down beside her. "We can fix this," he said. "What do you have in your bag?"',
                'Priya found a roll of tape and a lump of extra clay. Together they pressed the halves together, wrapped tape around the inside, and smoothed clay over the crack. Priya painted over the patch with her brown paint.',
                'When the judges came, Priya told them exactly what had happened and how she fixed it. Then she poured in the vinegar, and red foam bubbled over the top. The judges laughed and wrote something on their clipboards. Later, Priya found a blue ribbon on her table that said, "Best Problem Solver."'],
            problem: ['Priya\'s volcano cracked an hour before judging.', 'Priya forgot to bring vinegar.', 'Dev did not want to go to the science fair.'],
            setting: ['The school gym on the morning of the science fair', "Priya's kitchen on a weekend", 'An art museum on a field trip'],
            solution: ['Priya and Dev patched the volcano with tape and clay.', 'The judges gave Priya a brand-new volcano.', 'Priya made a different project in five minutes.'],
        },
        {
            title: 'The Kite in the Oak Tree', pov: 'First person', hook: 'A sound word',
            text: ['<i>WHOOSH!</i> A gust of wind tore the kite string right out of my hands.',
                'My red dragon kite zigzagged across the park and crashed into the top of the tallest oak tree. Its long tail tangled around a branch, flapping like a flag.',
                'The kite contest started in one hour. I had spent all week building that kite with my grandpa, and now it was hopelessly stuck.',
                'First, I shook the tree trunk. The leaves rustled, but the kite did not move. Next, I tried to reach it with a long stick, but the stick was about ten feet too short.',
                'I sat down on the grass to think. Then I saw a tennis ball that someone had left near the fence. I tied the end of my kite string around the ball and threw it as hard as I could. On my third try, the ball sailed over the branch and dropped down on the other side.',
                'I pulled gently on both ends of the string. The branch bent and bounced, and the kite slid free and floated down into my arms.',
                'I made it to the contest just in time. My dragon kite didn\'t win first place, but it flew higher than any other kite that day, and Grandpa said that was even better.'],
            problem: ['The kite got stuck in the top of a tall tree.', 'The narrator lost a tennis ball.', 'Grandpa forgot to come to the contest.'],
            setting: ['A windy park on the day of a kite contest', 'A snowy backyard in winter', 'A classroom during a spelling test'],
            solution: ['The narrator threw a tennis ball tied to the string over the branch and pulled the kite free.', 'Grandpa climbed the tree and got the kite.', 'The wind blew the kite out of the tree all by itself.'],
        },
        {
            title: "Grandpa's Lettuce", pov: 'Third person', hook: 'Someone talking (dialogue)',
            text: ['"Those rabbits ate my lettuce again!" Grandpa grumbled, holding up a chewed stem.',
                'Malik looked at the garden. Every row of lettuce had been nibbled down to the dirt. Little paw prints dotted the soil.',
                '"Why don\'t we just chase them away?" Malik asked.',
                '"I\'ve tried," Grandpa sighed. "I put up a scarecrow, and they used it for shade."',
                'Malik spent the evening reading about rabbits in a library book. He learned that rabbits can\'t climb well and that they love to eat clover.',
                'The next morning, Malik and Grandpa unrolled a bundle of chicken wire. They built a fence around the garden and buried the bottom edge so the rabbits could not dig under it. Then Malik scattered clover seeds in a sunny patch at the far end of the yard.',
                'A few weeks later, the lettuce stood tall and green behind the fence, and three fat rabbits munched happily in the clover patch. "Everybody gets a salad," Grandpa laughed.'],
            problem: ['Rabbits kept eating the lettuce in Grandpa\'s garden.', 'Malik did not like salad.', 'The library was closed.'],
            setting: ["Grandpa's backyard garden", 'A farm in another country', 'A rabbit hole underground'],
            solution: ['Malik and Grandpa built a fence and planted clover for the rabbits somewhere else.', 'The rabbits moved away because of the scarecrow.', 'Grandpa stopped growing lettuce.'],
        },
        {
            title: 'The New Kid', pov: 'First person', hook: 'A question',
            text: ['What do you do when you don\'t know a single person in your whole school?',
                'That was my problem in September, when my family moved to Pine Ridge. On my first day, I sat alone at the end of a long lunch table. Everyone else was laughing with their friends. I stared at my sandwich and wished I were invisible.',
                'The second day was the same. I tried to join a game of four square, but I was too shy to ask. I just watched from the fence.',
                'That night, I told my mom. "Bring something you love," she said. "Something that might start a conversation."',
                'The next day, I brought my old wooden chess set to lunch. I set up the pieces and pretended to study them.',
                'After a few minutes, a boy with glasses slid onto the bench across from me. "Do you play?" he asked. "I\'m Eli."',
                '"I\'m Carlos," I said. "Want to?" We played until the bell rang. Eli beat me, but I beat him the next day. By Friday, four kids were crowding around our table to watch. Pine Ridge didn\'t feel so big anymore.'],
            problem: ['The narrator was new and did not have any friends at school.', 'The narrator forgot to pack a lunch.', 'Eli did not know how to play chess.'],
            setting: ['A new school in Pine Ridge in September', 'A chess tournament in the summer', 'The narrator\'s old school'],
            solution: ['The narrator brought a chess set to lunch, and Eli asked to play.', 'The teacher assigned the narrator a best friend.', 'The narrator\'s family moved back home.'],
        },
        {
            title: 'The Missing Trophy', pov: 'Third person', hook: 'An exciting action',
            text: ['Diego skidded around the corner of the hallway and froze. The glass trophy case was empty.',
                'The soccer team\'s championship trophy was supposed to be the star of the award ceremony that afternoon. Now there was nothing on the shelf but a ring of dust.',
                '"Someone stole it!" gasped his teammate Ruby.',
                '"Maybe," said Diego slowly. He bent down. On the floor below the case, something sparkled. It was a tiny pile of gold glitter. A few steps away, there was another sparkle, and then another.',
                'Diego and Ruby followed the glitter trail down the hall, around the library, and up to the door of the art room. They could hear giggling inside.',
                'Diego pushed open the door. The kindergarten class was gathered around a table, and in the middle sat the trophy, covered in paper stars and gold glitter.',
                '"Surprise!" said their teacher, Ms. Fox. "The kindergartners wanted to decorate it for the ceremony." Diego and Ruby burst out laughing. That afternoon, the team lifted the sparkliest trophy in school history.'],
            problem: ['The team\'s trophy was missing from the case.', 'Ruby lost her soccer cleats.', 'The art room was out of glitter.'],
            setting: ['The school hallways on the day of an award ceremony', 'A soccer field during a game', 'A toy store downtown'],
            solution: ['Diego followed a glitter trail to the art room and found the trophy.', 'The principal bought a new trophy.', 'The trophy appeared back in the case by magic.'],
        },
        {
            title: 'Party Parfaits', pov: 'First person', hook: 'A sound word',
            text: ['<i>Splat!</i> Twelve chocolate cupcakes hit the kitchen floor, frosting side down.',
                'I stood frozen, holding the empty tray. It was my little sister June\'s seventh birthday, and her friends would arrive in one hour. I had begged Mom to let me bake the cupcakes all by myself. Now they were a sticky brown mess on the tiles.',
                'My eyes stung. I wanted to hide in my room until the party was over. Instead, I knelt down and looked more closely. Most of the cupcakes had landed on their frosting, but the bottoms were still clean and fluffy.',
                'First, I scooped all the clean cake into a big bowl. Next, I found twelve clear plastic cups in the cupboard and a carton of strawberries in the fridge. Then I made layers in each cup: crumbled cake, a spoonful of whipped cream, and sliced strawberries, over and over, right up to the top.',
                '"What are those?" Mom asked when she walked in. She looked at the floor, then at the cups, and raised her eyebrows.',
                '"Party parfaits," I said. "They\'re a new invention."',
                'When June\'s friends arrived, they crowded around the table. June took one bite and shouted, "These are better than cupcakes!" Now she wants party parfaits every birthday, and I still haven\'t told her they started as an accident.'],
            problem: ['The narrator dropped the birthday cupcakes on the floor an hour before the party.', 'June did not like chocolate.', 'The store was out of strawberries.'],
            setting: ["The narrator's kitchen on June's birthday", 'A bakery downtown on a Monday', 'A school cafeteria at lunchtime'],
            solution: ['The narrator turned the clean cake into layered cups with whipped cream and strawberries.', 'Mom bought a new cake at the store.', 'June canceled her birthday party.'],
        },
        {
            title: 'The Quiet Drum', pov: 'Third person', hook: 'Someone talking (dialogue)',
            text: ['"Could you please stop that racket?" Mrs. Okafor called over the fence. She was standing on her porch in a bathrobe, rubbing her eyes.',
                'Tomás froze with his drumsticks in the air. The school band concert was only one week away, and he still had not mastered the long drum roll at the end of the song. He had been practicing in the garage every afternoon.',
                '"I\'m sorry," he said. "I didn\'t know I was bothering you."',
                '"I work at the hospital all night," Mrs. Okafor explained. "In the afternoon, I\'m trying to sleep."',
                'That evening, Tomás felt stuck. If he did not practice, he would mess up the drum roll. If he did practice, his neighbor could not sleep. He talked it over with his mom at dinner.',
                '"What if you practiced quietly in the afternoon," Mom suggested, "and loudly once Mrs. Okafor is awake?"',
                'The next day, Tomás folded a thick towel over his drum and tapped out the rhythm. He could still feel the beat, but the sound was only a soft <i>thup-thup-thup</i>. Then, at six o\'clock, when the light in Mrs. Okafor\'s kitchen came on, he took off the towel and practiced the real drum roll for twenty minutes.',
                'On the night of the concert, Tomás played the drum roll perfectly. When he looked out at the audience, he saw Mrs. Okafor in the third row. She had switched nights with another nurse so she could come, and she was clapping the loudest of all.'],
            problem: ['Tomás\'s drum practice was keeping his neighbor from sleeping.', 'Tomás lost his drumsticks.', 'The band concert was canceled.'],
            setting: ["Tomás's house and garage in the week before a band concert", 'A hospital at midnight', 'A music store on a snowy morning'],
            solution: ['Tomás practiced softly under a towel in the afternoon and loudly after his neighbor woke up.', 'Mrs. Okafor moved to a different house.', 'Tomás quit the band.'],
        },
        {
            title: 'The Beans That Would Not Grow', pov: 'First person', hook: 'A question',
            text: ['Have you ever planted a seed and waited, and waited, and waited for something to happen?',
                'In April, every student in my class got a small garden box behind the school. I planted six bean seeds in mine, watered them, and checked on them every morning. In two weeks, the other boxes were full of curly green sprouts. Mine was just dirt.',
                'At first, I thought my seeds were thirsty, so I gave them extra water. The next day, my box was a puddle of mud, and still nothing grew.',
                'Then I thought maybe the seeds were bad. I planted three new ones. A week later — nothing.',
                'Finally, I asked Mr. Bell, the school gardener, for help. He stood next to my box for a long time with his hands on his hips. Then he pointed up. "Look where the shadow falls," he said.',
                'I looked. The new storage shed blocked the sun from my box almost all day. Every other box sat in bright sunshine.',
                'Mr. Bell helped me lift my box onto a wagon, and we rolled it to a sunny spot by the fence. Five days later, I spotted a tiny green loop poking out of the soil. By June, my bean vines were climbing higher than my head. Now, before I plant anything, I look up first.'],
            problem: ["The narrator's bean seeds would not sprout.", 'Mr. Bell lost the key to the shed.', "Another student pulled up the narrator's beans."],
            setting: ['The school garden in the spring', 'A farm in the middle of winter', 'A grocery store at night'],
            solution: ['The narrator and Mr. Bell moved the garden box into the sun.', 'The narrator bought bean plants at a store.', 'Mr. Bell knocked down the shed.'],
        },
        {
            title: 'The Missing Piece', pov: 'Third person', hook: 'An exciting action',
            text: ['Mateo dove under the couch and swept his arm through a cloud of dust bunnies.',
                'For three weeks, his family had worked on a 1,000-piece puzzle of a lighthouse. It was a present for Grandma\'s birthday, and the party was tonight. Now the puzzle was finished — all except one piece, right in the middle of the lighthouse\'s red stripe.',
                '"It has to be somewhere," said his sister, Lucia. They checked under the table, inside the puzzle box, and in every pocket of every jacket. Mateo even looked inside the vacuum cleaner bag, which was disgusting. No piece.',
                'Mateo sat on the floor and thought hard. Who else had been near the table? Then he remembered something. Last night, their dog, Pretzel, had been sniffing around the puzzle with his tail wagging. Pretzel loved to chew cardboard.',
                'Mateo hurried to the dog bed in the corner of the laundry room and lifted Pretzel\'s blanket. Underneath lay a chewed-up sock, two tennis balls, a crayon — and one damp, slightly bent puzzle piece with a red stripe.',
                '"Pretzel!" Lucia groaned. The dog thumped his tail.',
                'Mateo dried the piece with a hair dryer and pressed it gently into place. That night, Grandma studied the puzzle and found the one bumpy piece. When Mateo told her the story, she laughed so hard that she had to wipe her eyes. "That one," she said, "is my favorite piece."'],
            problem: ['The last piece of the birthday puzzle was missing.', 'Grandma did not like lighthouses.', 'Pretzel ran away from home.'],
            setting: ["Mateo's house on the day of Grandma's birthday party", 'A lighthouse by the sea', 'A toy store on a rainy morning'],
            solution: ['Mateo remembered that Pretzel chews cardboard and found the piece in the dog bed.', 'Lucia bought a new puzzle at the store.', 'Grandma brought the missing piece with her.'],
        },
    ];

    const STORY_ORG = '<table class="la-organizer"><tr><th>Characters (who?)</th><th>Setting (where? when?)</th><th>Hook (first sentence)</th></tr><tr><td></td><td></td><td></td></tr></table>'
        + '<table class="la-organizer"><tr><th>Problem</th><th>Event 1 (a try)</th><th>Event 2 (another try)</th><th>Solution</th><th>Ending (feeling / lesson)</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>';

    const PROMPTS = [
        ['a personal narrative about a time you were brave even though your knees were shaking', 'My knees were shaking as I climbed the ladder to the high dive. From the top, the pool looked as small as a bathtub. "You can do it, Rosa!" my cousin called from below. I stepped to the edge and looked down, and my stomach flipped. I backed up. Then I remembered how proud I felt when I learned to swim. I took a deep breath, counted to three, and jumped. The water rushed up and swallowed me with a giant <i>SPLASH</i>. When I popped up, everyone was cheering. I climbed out and ran straight back to the ladder. Being brave doesn\'t mean you aren\'t scared — it means you jump anyway.'],
        ['a personal narrative about the first time you tried something new', 'The first time I tried sushi, I was sure I would hate it. "It\'s raw fish," I whispered to my dad. "Just one bite," he said with a grin. The waiter set down a plate of tiny rolls, each one wrapped in shiny green seaweed. I picked one up with my fingers, because chopsticks were too hard. It was cool and soft, and it tasted a little salty and a little sweet. I chewed slowly. Then I reached for another one. By the end of dinner, I had eaten six pieces and was trying to use chopsticks. Now sushi night is my favorite night of the month.'],
        ['a personal narrative about a time an animal made you laugh', '"Pepper, NO!" I shouted, but it was too late. My dog had grabbed the end of the toilet paper roll and was racing through the house. A long white ribbon unrolled behind her like a parade streamer. She zoomed through the kitchen, around the couch, and under the dining table. My little brother laughed so hard that he fell off his chair. When Mom came home, the whole first floor looked like it had been decorated for a party. Pepper sat proudly in the middle of it all, wagging her tail. We spent twenty minutes cleaning up, but we could not stop giggling. Now we keep the bathroom door closed.'],
        ['a personal narrative about a time you got lost or separated from your group', 'One minute Dad was right beside me at the fair, and the next minute he was gone. I spun around. All I could see were strangers, balloons, and the giant Ferris wheel. My throat felt tight. Then I remembered our family rule: stay where you are, and find a worker. I spotted a woman in a red vest selling tickets. "I can\'t find my dad," I told her, trying not to cry. She smiled and spoke into her radio. Five minutes later, Dad came running, holding a melting snow cone for me. He hugged me so tight that my feet left the ground. I learned that staying calm is the fastest way to be found.'],
        ['an imaginary story: your shadow decides to go on vacation without you', 'One sunny morning, Maya looked down and gasped. Her shadow was gone! On the sidewalk was a little note written in chalk: "Gone to the beach. Back Friday." Maya felt strange all day. When she waved, nothing waved back. At recess, the other kids\' shadows played tag, and hers was missing. "I have to get it back," she decided. After school, she rode the bus to the beach and searched the sand. There, under a striped umbrella, she saw a shadow lying in a tiny lounge chair. "Please come home," Maya said. "I\'ll take you to the beach every summer." The shadow thought about it, then stretched, stood up, and slid back under her feet. Maya kept her promise.'],
        ['an imaginary story: a dragon who wants to work at the fire station', '"I\'d like to apply for a job," said the dragon, squeezing his head through the fire station door. The firefighters stared at him. "But you breathe fire," said Chief Ruiz. "We put fires OUT." The dragon\'s ears drooped. Ember walked home sadly. Then, that night, a fire started in the old barn at the edge of town, and the fire truck got stuck in the mud. Ember had an idea. He flew to the lake, filled his huge mouth with water, and flew back over the barn. <i>WHOOSH!</i> He sprayed the flames until every spark was gone. The next morning, Chief Ruiz handed him a shiny red helmet. "Welcome to the team," she said. Ember never breathed fire again — only water.'],
        ['an imaginary story: you find a door in the library that was not there yesterday', 'Behind the dusty encyclopedias, Leo spotted a tiny green door no taller than his knee. It had not been there yesterday. He knelt down and turned the little brass knob. Inside was a whole library, shrunk down to the size of a dollhouse, and a mouse in reading glasses was sweeping the floor. "Finally!" squeaked the mouse. "Our books are all mixed up, and I can\'t reach the top shelves." Leo carefully used a pencil to slide each tiny book into its place, sorting them by author. When he finished, the mouse bowed. "You may visit any time," it said. Leo still checks out a tiny book every Tuesday — and he always returns it on time.'],
        ['an imaginary story: a robot who wants to learn to be funny', '"Knock, knock," said Bolt the robot. Nobody laughed. Bolt had told the same joke one hundred times, and nobody ever laughed. "What is funny?" he asked his friend Ava. "Funny is surprising," Ava said. "Try something unexpected." Bolt thought for three whole seconds. Then he balanced a spoon on his nose, spun in a circle, and said, "Beep boop, I am a fancy teapot!" Ava giggled. Then she laughed so hard that she snorted. Bolt\'s lights blinked happily. "Is that funny?" he asked. "That\'s very funny," Ava gasped. From then on, Bolt practiced a new silly trick every day, and he never told the knock-knock joke again.'],
        ['a personal narrative about your proudest moment this year', 'My proudest moment this year happened at the spelling bee. Only two of us were left: me and Jordan, the best speller in the fifth grade. "Your word is <i>rhinoceros</i>," said the judge. My mind went blank for a moment. Then I pictured the word on my flashcard, the way I had practiced every night. "R-H-I-N-O-C-E-R-O-S," I said slowly. "Correct!" The gym erupted in applause. Jordan missed the next word, and I spelled it right. I won! I held the trophy high, and my mom cried happy tears in the front row. All those nights of practice were worth it.'],
        ['an imaginary story: a map falls out of an old book', 'When Zoe opened the old book from Grandma\'s attic, a yellow map fluttered onto the floor. An X was marked next to a drawing of a crooked tree. "That\'s the apple tree in our backyard!" Zoe gasped. She grabbed a shovel and ran outside, counting ten steps north, just like the map said. She dug and dug until the shovel hit something hard — a rusty metal box. Inside were old photographs, a silver locket, and a letter. Grandma read it with shaky hands. "My mother buried this when I was a girl," she whispered. "I forgot all about it." That night, Grandma told stories about every photo, and Zoe realized the real treasure was the family history.'],
        ['a personal narrative about a time you helped someone who needed it', 'The new girl in our class, Hana, stood alone by the fence at recess, holding a jump rope. Nobody was playing with her. I remembered how lonely I had felt when I moved here last year. I walked over, even though my cheeks felt hot. "Do you want to turn the rope with me?" I asked. Hana\'s face lit up. "Yes!" she said. At first, we kept tangling the rope, and we laughed every time. Then two more girls came over and asked to jump. By the end of recess, a whole line of kids was waiting for a turn. Now Hana and I turn the rope together every day. I learned that one small question can change someone\'s whole day.'],
        ['a personal narrative about a time something went wrong at a family celebration', 'Our picnic for Grandpa\'s seventieth birthday started out perfectly. Then I heard a low rumble. Dark clouds rolled over the park, and fat raindrops began to splatter on the potato salad. "Everybody grab something!" Aunt Rosa shouted. I grabbed the cake and ran for the picnic shelter. Uncle Ben carried the cooler, and my cousins dragged the folding chairs. We squeezed under the little roof, soaked and giggling. Grandpa looked around at all of us dripping. Then he started to laugh. "This is the best birthday I\'ve had in years," he said. We sang to him while the rain drummed on the roof. Now, every year, someone brings an umbrella just to make Grandpa laugh.'],
        ['an imaginary story: your pet can talk for just one day', 'When I woke up on Saturday, my cat, Mango, was sitting on my chest. "Finally," she said. "We need to talk." I nearly fell out of bed. Mango explained that she could speak for only one day, and she had a list of complaints. First, she wanted the window shade open so she could watch the birds. Next, she said her food tasted "like old cardboard." Then she asked why I never played with her feather toy anymore. I felt terrible. I opened the shade, mixed a little tuna into her bowl, and played feather chase with her until we were both worn out. That night, Mango curled up next to me. "Thank you," she purred. On Sunday, she only meowed — but I knew exactly what she meant.'],
        ['an imaginary story: you shrink to the size of an ant', 'One second Theo was tying his shoe in the backyard, and the next second the grass was taller than a house. He had shrunk to the size of an ant! "Help!" he squeaked, but his voice was tiny. A raindrop crashed down beside him like a water balloon. Theo had to get inside before the storm, but the porch steps looked like cliffs. First, he tried to climb the first step, but he slid right back down. Then he spotted a line of ants marching toward the door. "Excuse me," he said to the biggest ant. "Could I have a ride?" The ant waved its feelers and let him climb on. They marched up the steps and under the door. The moment Theo touched the kitchen floor, POP — he was his normal size again. From then on, he always stepped carefully around anthills.'],
    ];

    // ── Three kinds of story idea ──
    const KIND_LIST = ['Realistic fiction', 'Historical fiction', 'Fantasy'];
    const KINDS = {
        'Realistic fiction': ['A girl practices all summer to make the swim team at her town pool.', 'Two brothers argue about who gets the top bunk in their new apartment.',
            'A boy loses his dog at a busy park and searches until dark.', 'A new student tries to make friends at a school where she is still learning the language.',
            'A girl runs a lemonade stand to raise money for the animal shelter.', 'A boy is nervous about his first piano recital.',
            'Best friends enter a science fair with a project that keeps failing.', 'A family\'s car breaks down on a road trip, and they must find help.',
            'A girl breaks her arm the week before the big soccer tournament.', 'A boy finds a wallet on the bus and must decide what to do with it.',
            'Twins compete against each other in the school spelling bee.', 'A girl and her grandmother plant a garden together after a hard year.'],
        'Historical fiction': ['A boy helps his family cross the prairie in a covered wagon in 1850.', 'A girl carries secret messages for the colonists during the American Revolution.',
            'A young bicycle-shop helper hopes to see the Wright brothers\' first flight in 1903.', 'A girl in ancient Egypt dreams of learning to write like a scribe.',
            'During the California Gold Rush, a boy and his father search a stream for gold.', 'A family struggles to keep their farm going during the dust storms of the 1930s.',
            'A girl rides one of the first trains across the country on the new railroad in 1869.', 'A boy in a castle long ago trains to become a knight\'s helper.',
            'A young sailor crosses the Atlantic Ocean on a wooden ship in the 1600s.', 'A girl watches the first moon landing on her family\'s black-and-white TV in 1969.',
            'A boy studies in a one-room schoolhouse in a frontier town in 1880.', 'A girl in ancient Rome watches the chariot races with her uncle.'],
        Fantasy: ['A dragon who is afraid of fire must save its village.', 'A girl discovers that her backpack can carry her anywhere in the world.',
            'A talking cat helps a boy find a lost crown.', 'A wizard\'s helper accidentally turns the whole school into jelly.',
            'A boy shrinks to the size of an ant and must cross his own backyard.', 'A mermaid wishes to walk on land for just one day.',
            'A giant who loves to bake lives on a cloud above a small town.', 'A girl\'s shadow runs away and starts a life of its own.',
            'A knight guards a castle made entirely of candy.', 'Two friends find a door in a tree that leads to a kingdom of talking animals.',
            'A boy gets a pencil that makes everything he draws come to life.', 'An owl who can see the future warns the forest about a flood.'],
    };
    const KIND_ITEMS = Object.entries(KINDS).flatMap(([k, list]) => list.map(s => [s, k]));
    const KIND_WHY = {
        'Realistic fiction': 'Made-up characters, but everything could really happen today.',
        'Historical fiction': 'A made-up story set in a real time in the past, with details from that time.',
        Fantasy: 'Something impossible happens: magic, talking animals or other made-up wonders.',
    };

    // ── Time words for narratives: [sentence with ___, right, two wrong] ──
    const TIMEW = [
        ['___ upon a time, a fox lived in a hollow log.', 'Once', ['Suddenly', 'Meanwhile']],
        ['We hiked uphill for hours. ___, we reached the top of the mountain.', 'At last', ['At first', 'Ever since']],
        ['The room was perfectly quiet. ___, the lights went out!', 'Suddenly', ['At last', 'Ever since']],
        ['Ella waited at the bus stop. ___, across town, her friend was still eating breakfast.', 'Meanwhile', ['At last', 'Once upon a time']],
        ['___, I did not like swimming. Now I swim every single day.', 'At first', ['At last', 'Meanwhile']],
        ['I found a stray kitten last winter. ___ that day, she has slept on my bed.', 'Ever since', ['At last', 'Suddenly']],
        ['___ that summer at the lake, I have loved the water.', 'Ever since', ['Meanwhile', 'Suddenly']],
        ['The puppy was shy and hid under the couch. ___, he crept out and sniffed my hand.', 'After a while', ['Once upon a time', 'Ever since']],
        ['___, the new kid sat alone. By Friday, he had five friends.', 'At first', ['At last', 'Ever since']],
        ['We searched the whole house for the keys. ___, Dad found them in the refrigerator!', 'At last', ['At first', 'Once upon a time']],
        ['Mom drove to the store. ___, at home, we decorated the cake for her surprise.', 'Meanwhile', ['Once upon a time', 'Ever since']],
        ['I was reading in bed. ___, something tapped on my window!', 'Suddenly', ['Ever since', 'At first']],
        ['___ upon a time, there lived a king who hated vegetables.', 'Once', ['At last', 'Meanwhile']],
        ['The seeds sat in the dirt for days. ___, tiny green shoots poked up.', 'After a while', ['Once upon a time', 'Ever since']],
        ['___, the hill looked easy to climb. Halfway up, my legs were burning.', 'At first', ['At last', 'Ever since']],
        ['The knight battled the storm all night. ___, the castle walls came into view.', 'At last', ['At first', 'Ever since']],
        ['Leo played the drums in the garage. ___, upstairs, the baby was trying to nap.', 'Meanwhile', ['Once upon a time', 'Ever since']],
        ['___ I learned to ride a bike, I have ridden to school every day.', 'Ever since', ['Meanwhile', 'At first']],
        ['We were eating our picnic lunch. ___, a gust of wind blew our napkins into the lake!', 'Suddenly', ['Ever since', 'At first']],
        ['The cookies baked in the oven. ___, the whole kitchen smelled like cinnamon.', 'After a while', ['Once upon a time', 'Ever since']],
        ['___, Grandpa\'s stories sounded too wild to be true. Then I saw his old photos.', 'At first', ['At last', 'Meanwhile']],
        ['After three tries, the rocket ___ zoomed into the sky.', 'at last', ['at first', 'ever since']],
        ['The hero searched the forest. ___, the dragon was sneaking into the village.', 'Meanwhile', ['At first', 'Ever since']],
        ['___ the day we met, Rosa and I have been best friends.', 'Ever since', ['Meanwhile', 'Suddenly']],
        ['The crowd was silent as the runner stretched. ___, the starting gun cracked!', 'Suddenly', ['Ever since', 'Once upon a time']],
        ['___ upon a time, a tiny snail wanted to win a race.', 'Once', ['Ever since', 'Meanwhile']],
    ];
    const TIMEW_MEANS = {
        once: 'begins a story set long ago', 'at last': 'means "finally, after a long time"', suddenly: 'shows that something happened all at once, by surprise',
        meanwhile: 'means "at the same time, somewhere else"', 'at first': 'tells how things were in the beginning, before they changed',
        'ever since': 'means "from that time until now"', 'after a while': 'shows that some time passed',
    };

    // ── Dialogue that does a job: [situation, speaker, strong line] ──
    const CRAFT = [
        ['Leo\'s kite is stuck in a tree right before the kite contest.', 'Leo', '"If I climb to that low branch, I can shake it loose," Leo said, already rolling up his sleeves.'],
        ['Mia hears a strange noise in the attic late at night.', 'Mia', '"Did you hear that scratching?" Mia whispered, gripping her brother\'s arm.'],
        ['Grandpa is teaching Kai to fish, and Kai keeps reeling in too fast.', 'Grandpa', '"Patience, Kai," Grandpa said. "The fish can tell when you\'re in a hurry."'],
        ['Rosa and her friend find a map tucked inside an old library book.', 'Rosa', '"Look — there\'s an X drawn right behind our school gym!" Rosa said.'],
        ['The coach talks to the team before the championship game.', 'Coach Lee', '"Pass the ball and trust each other," Coach Lee said. "That is how we beat them last time."'],
        ['Sam freezes on stage because he has forgotten his line in the play.', 'Nora', '"Psst — your line is \'The castle is on fire!\'" Nora hissed from behind the curtain.'],
        ['The family kitten is missing, and everyone is searching.', 'Mom', '"The back door was open all morning," Mom said. "She could be anywhere in the yard."'],
        ['Dad has burned the Sunday pancakes.', 'Dad', '"Who likes their pancakes extra crispy?" Dad asked with a sheepish grin.'],
        ['It is Ava\'s first day at a new school.', 'Ava', '"I just moved here from Texas, and I can\'t find the cafeteria," Ava admitted.'],
        ['A storm knocks out the power during dinner.', 'Grandma', '"Everyone stay calm. There is a flashlight in the kitchen drawer," Grandma said.'],
        ['Jada and her twin both reach for the last cookie.', 'Jada', '"You had the last one yesterday, so this one is mine," Jada said, folding her arms.'],
        ['Two friends are lost on a hiking trail as the sun goes down.', 'Omar', '"The sun sets in the west, so our camp must be that way," Omar said, pointing past the creek.'],
        ['A knight finally meets the dragon he was sent to fight.', 'The dragon', '"I don\'t want to fight," the dragon rumbled. "I just want my egg back."'],
        ['Priya finds a hurt bird under a bush.', 'Priya', '"Its wing is bent. We need a shoebox and a soft towel," Priya said.'],
        ['Ben\'s science fair volcano will not erupt.', 'Ben', '"We forgot the vinegar!" Ben groaned, smacking his forehead.'],
        ['Eli has reached the final word of the spelling bee.', 'Eli', '"Could you please use it in a sentence?" Eli asked, his voice shaking.'],
        ['A robot\'s battery is running out in the middle of a mission.', 'The robot', '"My battery is at two percent," the robot beeped. "Please find a plug — fast."'],
        ['Lucia\'s family is moving out of the only house she has ever lived in.', 'Lucia', '"I\'ll miss this room," Lucia said quietly, touching the height marks on the doorframe.'],
        ['A mysterious package arrives at Theo\'s door.', 'Theo', '"It\'s addressed to me, but there\'s no return address," Theo said, turning the box over.'],
        ['Isla is choosing a puppy at the animal shelter.', 'Isla', '"That one keeps following my finger. I think he picked me," Isla laughed.'],
        ['Malik and his friend missed the bus on the morning of a big test.', 'Malik', '"If we run, we can still make it before the bell," Malik panted.'],
        ['School has just been canceled because of snow.', 'Max', '"No school today! Grab your sled!" Max shouted up the stairs.'],
        ['The class hamster has escaped from its cage overnight.', 'Ms. Alvarez', '"Nobody move," Ms. Alvarez said. "I can see a tiny tail sticking out of the bookshelf."'],
        ['A girl must convince her parents to let her join the drama club.', 'Hana', '"I\'ll finish my homework before every practice. I promise," Hana said.'],
    ];
    const FILLER = n => [`"Hi," said ${n}.`, `"Okay," said ${n}.`, `"Hello. How are you?" asked ${n}.`, `"Yes," said ${n}.`, `"Um, well, okay," said ${n}.`, `"Hmm," said ${n}.`];

    // ── Endings that reflect (personal narratives): [what happened, reflecting ending] ──
    const REFLECT = [
        ['My friend Amy spent the whole afternoon helping me look for my lost kite.', 'A new kite is easy to find; a friend like Amy is not.'],
        ['I was afraid to jump off the high dive, but finally I did it.', 'Now I know that the scariest part of anything is the moment before you start.'],
        ['I forgot my lines in the class play, so I made up new ones on the spot.', 'I learned that a mistake is only a disaster if you stop.'],
        ['My grandma taught me how to make her famous bread.', 'Every time I smell fresh bread, I think of her floury hands guiding mine.'],
        ['I lost the big race after training for weeks.', 'I didn\'t win a medal, but I beat my own best time, and that felt like winning.'],
        ['My little brother broke my model plane, and I yelled at him.', 'Seeing his tears, I realized a plane can be glued, but hurt feelings take longer to fix.'],
        ['Our class spent a whole day picking up trash on the beach.', 'Looking at the clean sand, I felt proud that a few kids could make such a difference.'],
        ['On my first day at a new school, I sat alone at lunch.', 'That lonely day taught me to always save a seat for the new kid.'],
        ['I got lost at the county fair, and a police officer helped me find my family.', 'Ever since, I always pick a meeting spot before we go anywhere crowded.'],
        ['Our old dog could not run anymore, so we took slow walks together.', 'I learned that sometimes love means slowing down.'],
        ['I practiced my piano piece every day for a month before the recital.', 'When the last note rang out, I knew all those hours had been worth it.'],
        ['I told my parents the truth about breaking the window.', 'My stomach still flips when I remember it, but telling the truth made me feel lighter.'],
        ['I tried sushi even though I was sure I would hate it.', 'Now I try one new food every month, because you never know what you might love.'],
        ['My team lost the championship game by one point.', 'We lost the game, but we never stopped cheering for each other, and that is what I remember most.'],
        ['Every week, I helped my elderly neighbor carry her groceries.', 'I thought I was helping Mrs. Lee, but her stories helped me just as much.'],
        ['When I was five, my dad and I planted a tiny tree in our yard.', 'Now the tree is taller than our house, and it reminds me how much I have grown too.'],
        ['I saved my allowance for months to buy a new bike.', 'Riding it feels even better because I know exactly how hard I worked for it.'],
        ['I spent a rainy weekend building a cardboard castle with my cousin.', 'We never needed a fancy toy; a big box and a good friend were plenty.'],
        ['I finally finished the longest book I had ever read.', 'Closing that last page, I felt like I could read anything.'],
        ['I tried out for the school choir and did not make it.', 'I was sad for a week, but now I practice every day so I am ready next year.'],
        ['My best friend moved to another state last spring.', 'We live far apart now, but I learned that real friendship does not depend on distance.'],
        ['I taught my little sister how to tie her shoes.', 'When she ran off with perfect bows, I felt as proud as if I had learned it myself.'],
        ['Our family camped in the woods without phones for three days.', 'Without screens, I noticed things I had never noticed before, like how loud the frogs can sing.'],
        ['I was nervous to read my poem in front of the whole school.', 'When everyone clapped, I realized my voice was stronger than my fear.'],
    ];
    const FLAT_ENDS = ['Then we went home and ate dinner.', 'The end.', 'The next day was a Tuesday.', 'And that is my story about it.', 'Then I went to bed.'];

    // ── Switch the point of view: [from, to, name (for 1st → 3rd) or '' (3rd → 1st)] ──
    const SWITCH = [
        ['I hid the note in my shoe.', 'Dara hid the note in her shoe.', 'Dara'],
        ['I grabbed my umbrella and ran outside.', 'Leo grabbed his umbrella and ran outside.', 'Leo'],
        ['My heart pounded as I stepped onto the stage.', 'Maya\'s heart pounded as she stepped onto the stage.', 'Maya'],
        ['I wondered where my cat had gone.', 'Omar wondered where his cat had gone.', 'Omar'],
        ['I packed my lunch and waved to my mom.', 'Rosa packed her lunch and waved to her mom.', 'Rosa'],
        ['I told myself not to look down.', 'Kai told himself not to look down.', 'Kai'],
        ['I could not believe my eyes.', 'Nora could not believe her eyes.', 'Nora'],
        ['I tied my shoes tightly before the race.', 'Malik tied his shoes tightly before the race.', 'Malik'],
        ['My hands shook as I opened the letter.', 'Priya\'s hands shook as she opened the letter.', 'Priya'],
        ['I raised my hand, but the teacher did not see me.', 'Theo raised his hand, but the teacher did not see him.', 'Theo'],
        ['I hugged my puppy and buried my face in his fur.', 'Lily hugged her puppy and buried her face in his fur.', 'Lily'],
        ['I promised myself that I would try again tomorrow.', 'Eli promised himself that he would try again tomorrow.', 'Eli'],
        ['I wiped the mud off my face and laughed.', 'Zoe wiped the mud off her face and laughed.', 'Zoe'],
        ['I counted my coins and smiled.', 'Diego counted his coins and smiled.', 'Diego'],
        ['I dropped my tray, and everyone turned to look at me.', 'Ruby dropped her tray, and everyone turned to look at her.', 'Ruby'],
        ['I knew I had to find my little sister.', 'Max knew he had to find his little sister.', 'Max'],
        ['I set my alarm so that I would not be late.', 'Jamal set his alarm so that he would not be late.', 'Jamal'],
        ['I buttoned my coat and stepped into the snow.', 'Hana buttoned her coat and stepped into the snow.', 'Hana'],
        ['I waved goodbye to my friends from the bus window.', 'Aisha waved goodbye to her friends from the bus window.', 'Aisha'],
        ['I carried my bucket down to the water.', 'Luis carried his bucket down to the water.', 'Luis'],
        ['Mia put on her helmet and climbed onto her bike.', 'I put on my helmet and climbed onto my bike.', ''],
        ['Sam ate his sandwich and finished his homework.', 'I ate my sandwich and finished my homework.', ''],
        ['Jada looked at her watch and sighed.', 'I looked at my watch and sighed.', ''],
        ['Carlos told his sister that he was sorry.', 'I told my sister that I was sorry.', ''],
        ['Hannah could hear her heart pounding in her ears.', 'I could hear my heart pounding in my ears.', ''],
        ['Owen pulled his blanket over his head.', 'I pulled my blanket over my head.', ''],
        ['Ella wondered whether her friends would remember her birthday.', 'I wondered whether my friends would remember my birthday.', ''],
        ['Noah grabbed his bat and walked to home plate.', 'I grabbed my bat and walked to home plate.', ''],
        ['Isla packed her suitcase and zipped it shut.', 'I packed my suitcase and zipped it shut.', ''],
        ['Amara found her missing sock under her bed.', 'I found my missing sock under my bed.', ''],
        ['Leo pressed his face against the cold window.', 'I pressed my face against the cold window.', ''],
        ['Sofia shared her umbrella with her best friend.', 'I shared my umbrella with my best friend.', ''],
        ['Kenji took a deep breath and dove into the pool.', 'I took a deep breath and dove into the pool.', ''],
        ['Felix kicked off his boots and warmed his feet by the fire.', 'I kicked off my boots and warmed my feet by the fire.', ''],
        ['Tara stuffed her notebook into her backpack.', 'I stuffed my notebook into my backpack.', ''],
        ['Grandpa finally found his glasses on top of his head.', 'I finally found my glasses on top of my head.', ''],
        ['Lena ran her fingers over the smooth stone.', 'I ran my fingers over the smooth stone.', ''],
        ['Ben wished that his team had won the game.', 'I wished that my team had won the game.', ''],
    ];

    LA.register({
        course: 'writing',
        id: 9,
        goals: [
            'Know the parts of a narrative: <b>characters, setting, problem, events and solution</b> — and the difference between a personal narrative and a made-up story.',
            'Zoom in on <b>one event</b> instead of telling everything that happened in a day.',
            'Start with a <b>hook</b> and end with a <b>satisfying ending</b> where the character solves the problem.',
            'Write and punctuate <b>dialogue</b> correctly, with tag lines and a new paragraph for each speaker.',
            'Choose a <b>point of view</b> (first or third person) and stay with it.',
        ],
        reminder: 'Hook → characters & setting → problem → tries → solution → ending feeling. Dialogue: "Words," said Mia. / Mia asked, "Words?" — punctuation inside the quotation marks, and a new paragraph for each new speaker.',
        tutorial: [
            {
                h: 'What is a narrative?',
                html: `<p>A <b>narrative</b> tells a story — a series of events with a beginning, a middle and an end.</p>
                    <div class="la-cols">
                    <div><h4>Personal narrative (true)</h4><p>Something that really happened to <b>you</b>. It uses <i>I</i>, <i>me</i> and <i>my</i>.
                    It does not need to be amazing — a lost tooth or a burned pancake works great!</p></div>
                    <div><h4>Fictional story (made up)</h4><p>Characters, places and events you invent: a talking cat, a dragon firefighter,
                    a door that appears in the library.</p></div></div>
                    <table><tr><th>Story ingredient</th><th>Question it answers</th><th>Example</th></tr>
                    <tr><td><b>Characters</b></td><td>Who?</td><td>Leo, his sister Nina, Mom and Dad</td></tr>
                    <tr><td><b>Setting</b></td><td>Where and when?</td><td>A hiking trail, near sunset</td></tr>
                    <tr><td><b>Problem</b> (conflict)</td><td>What goes wrong?</td><td>The wind blows their map away.</td></tr>
                    <tr><td><b>Events</b></td><td>What do they try?</td><td>They look around; Leo thinks back.</td></tr>
                    <tr><td><b>Solution</b></td><td>How is it fixed?</td><td>They follow blue trail markers down.</td></tr></table>
                    <p>Made-up stories come in three popular kinds. Each needs its own kind of setting:</p>
                    <table><tr><th>Kind</th><th>Character</th><th>Setting</th><th>Problem</th></tr>
                    <tr><td><b>Realistic fiction</b> — could happen today</td><td>a girl who wants to make the swim team</td><td>the town pool, this summer</td><td>she is the slowest swimmer</td></tr>
                    <tr><td><b>Historical fiction</b> — a real time in the past</td><td>a boy traveling west</td><td>a covered wagon, 1850</td><td>the river is too high to cross</td></tr>
                    <tr><td><b>Fantasy</b> — something impossible</td><td>a dragon afraid of fire</td><td>a mountain village</td><td>the village needs a fire-breather</td></tr></table>`,
            },
            {
                h: 'Plan with a story map — and zoom in',
                html: `<p>Before you write, fill in a <b>story map</b>: Beginning (characters, setting) → Middle (problem and tries) →
                    End (solution and feelings).</p>
                    <div class="la-key"><b>Zoom in on ONE event.</b> A story about "my whole summer" turns into a list. A story about
                    "the night our tent blew away" has a real problem, real feelings and a real ending.</div>
                    <div class="la-warn"><b>Watch out for "bed-to-bed" stories:</b> "I woke up. I ate breakfast. I went to the park. I came home.
                    I went to bed." That is a list of everything, not a story. Pick the most exciting part and stretch it out.</div>
                    <div class="la-tip">In the middle, let your character <b>try</b> more than once. The first try fails, the second try fails,
                    and the third try works — just like real life, and much more exciting!</div>`,
            },
            {
                h: 'Hook your reader',
                html: `<p>The first sentence is a <b>hook</b>: it grabs the reader so they <i>have</i> to keep reading.</p>
                    <table><tr><th>Hook type</th><th>Example</th></tr>
                    <tr><td>A sound word</td><td><i>CRACK! Lightning split the sky, and our tent began to shake.</i></td></tr>
                    <tr><td>Dialogue</td><td><i>"No, Biscuit, not my math worksheet!" I yelled.</i></td></tr>
                    <tr><td>A question</td><td><i>Have you ever found something that was not supposed to exist?</i></td></tr>
                    <tr><td>An exciting action</td><td><i>Leo sprinted up the rocky hill, the map flapping in his hand.</i></td></tr>
                    <tr><td>A surprise</td><td><i>Everyone expected my baby brother's first word to be "Mama." It was "pickle."</i></td></tr></table>
                    <div class="la-warn"><b>Weak openings:</b> "This story is about…", "Hi, my name is…", "One day something happened." They
                    tell the reader nothing exciting.</div>`,
            },
            {
                h: 'Writing dialogue',
                html: `<p><b>Dialogue</b> is what characters say. It makes them sound real and moves the story along.</p>
                    <table><tr><th>Pattern</th><th>Example</th></tr>
                    <tr><td>Words first, then the tag</td><td>"I found the key<span class="hl2">,</span>" said Eli.</td></tr>
                    <tr><td>A question or exclamation first</td><td>"Is the pool open<span class="hl2">?</span>" asked Mia. &nbsp; "Watch out<span class="hl2">!</span>" yelled Dad.</td></tr>
                    <tr><td>The tag first</td><td>Mom said<span class="hl2">,</span> "Dinner is ready<span class="hl2">.</span>"</td></tr></table>
                    <div class="la-rule">Quotation marks go around the exact words. The first spoken word gets a capital. The punctuation
                    that ends the spoken words goes <b>inside</b> the closing quotation mark.</div>
                    <ul><li>When the tag comes after a statement, use a <b>comma</b>, not a period: "I'm hungry<b>,</b>" said Leo.</li>
                    <li>Start a <b>new paragraph</b> every time the speaker changes.</li>
                    <li>Use tag verbs that show <i>how</i> someone speaks: <i>whispered, shouted, mumbled, sobbed, giggled, begged</i>.</li></ul>
                    <div class="la-warn"><b>Common mistakes:</b> <s>"I'm hungry". said Leo</s> (punctuation outside) · <s>"I'm hungry." said Leo</s>
                    (period instead of comma) · <s>Leo said "I'm hungry."</s> (missing comma before the quote).</div>
                    <div class="la-tip">The first spoken word gets a capital even in the middle of a sentence: <i>Mom asked, "<b>W</b>here are the eggs?"</i></div>
                    <p><b>Make every line earn its place.</b> Good dialogue does at least one job:</p>
                    <ul><li><b>Shows character:</b> "<i>You had the last one yesterday, so this one is mine,</i>" Jada said. (She is bossy and keeps score!)</li>
                    <li><b>Moves the story:</b> "<i>Look — there's an X right behind our school gym!</i>"</li>
                    <li><b>Gives information:</b> "<i>The back door was open all morning.</i>"</li></ul>
                    <p>Add an <b>action beat</b> — what the speaker does while talking — so readers can picture the scene:
                    <i>"We forgot the vinegar!" Ben groaned, <b>smacking his forehead</b>.</i> And give each character their own way of talking:
                    a grandpa might be slow and wise, a little sister fast and excited.</p>
                    <div class="la-warn">Cut filler: <s>"Hi," said Sam. "Hi," said Mia. "How are you?" "Fine."</s> Real people say this, but readers skip it.</div>`,
            },
            {
                h: 'Point of view: who is telling the story?',
                html: `<table><tr><th>First person</th><th>Third person</th></tr>
                    <tr><td>The narrator is <b>in</b> the story: <i>I, me, my, we, our</i></td><td>The narrator is <b>outside</b> the story: <i>he, she, they, his, her</i> and names</td></tr>
                    <tr><td><i>I grabbed my backpack and raced to the bus stop.</i></td><td><i>Maya grabbed her backpack and raced to the bus stop.</i></td></tr></table>
                    <div class="la-tip">A personal narrative is almost always in <b>first person</b>. A made-up story can use either.</div>
                    <div class="la-warn"><b>Stay consistent.</b> Don't start with "I" and switch to "she" for the same narrator. And keep
                    the story in one tense — usually the past tense (<i>ran, said, laughed</i>).</div>
                    <p><b>Switching the point of view</b> means changing every pronoun for the narrator, not just the first one:</p>
                    <table><tr><th>First person</th><th>Third person</th></tr>
                    <tr><td>I hid the note in <b>my</b> shoe.</td><td>Dara hid the note in <b>her</b> shoe.</td></tr>
                    <tr><td>I told <b>myself</b> not to look down.</td><td>Kai told <b>himself</b> not to look down.</td></tr>
                    <tr><td>Everyone turned to look at <b>me</b>.</td><td>Everyone turned to look at <b>her</b>.</td></tr></table>
                    <p>Thoughts change too: <i>What if I fall?</i> becomes <i>Ruby wondered if she would fall.</i></p>`,
            },
            {
                h: 'Show feelings and slow down the big moment',
                html: `<p>Readers care about characters when they can <b>feel</b> what the characters feel. Show feelings with actions and body
                    clues (you practiced this in Steps 4 and 8):</p>
                    <div class="la-chips"><span>My knees were shaking.</span><span>My face burned.</span><span>She grinned from ear to ear.</span><span>His stomach twisted.</span></div>
                    <p>At the most exciting moment, <b>slow down</b>: describe a few seconds in several sentences. Use time-order words
                    (<i>first, next, then, suddenly, a few minutes later, finally</i>) to guide the reader through the events.</p>
                    <table><tr><th>Story time word</th><th>What it tells the reader</th></tr>
                    <tr><td>once (upon a time)</td><td>the story starts long ago</td></tr>
                    <tr><td>at first</td><td>how things were before they changed</td></tr>
                    <tr><td>after a while</td><td>some time has passed</td></tr>
                    <tr><td>suddenly</td><td>a surprise — all at once</td></tr>
                    <tr><td>meanwhile</td><td>at the same time, somewhere else</td></tr>
                    <tr><td>at last</td><td>finally, after a long wait</td></tr>
                    <tr><td>ever since</td><td>from then until now</td></tr></table>`,
            },
            {
                h: 'Write a satisfying ending',
                html: `<p>A good ending <b>solves the problem in a way that makes sense</b> — usually because the main character does something clever or brave.
                    Then it tells how the character feels or what they learned.</p>
                    <div class="la-model"><p>Leo followed the blue triangles all the way down the hill. Dad ruffled his hair. "Good thing one of us was paying attention,"
                    he said, and Leo smiled.</p></div>
                    <div class="la-warn"><b>Endings to avoid:</b> "Then I woke up. It was all a dream." · "Suddenly, a fairy fixed everything." ·
                    "The End." · "Then I went home and went to bed." The problem just disappears, so the reader feels cheated.</div>
                    <div class="la-tip">Strong endings can show a feeling, teach a lesson, make a joke, or circle back to the beginning.</div>
                    <p>In a <b>personal narrative</b>, the last sentence often <b>reflects</b>: it looks back and tells what the event meant to you.</p>
                    <div class="la-model">A new kite is easy to find; a friend like Amy is not.</div>
                    <div class="la-model">I learned that a mistake is only a disaster if you stop.</div>`,
            },
            {
                h: 'Putting it together',
                html: `<ol><li><b>Prewrite:</b> pick ONE event (true or made up). Fill a story map.</li>
                    <li><b>Hook:</b> start with a sound, dialogue, a question, an action or a surprise.</li>
                    <li><b>Beginning:</b> introduce the characters and setting quickly.</li>
                    <li><b>Middle:</b> the problem, then two or three tries. Slow down the big moment. Add dialogue.</li>
                    <li><b>End:</b> the character solves the problem; show the feeling or lesson.</li>
                    <li><b>Revise and proofread:</b> one point of view, past tense, dialogue punctuated, a new paragraph for each speaker.</li></ol>`,
            },
        ],
        summary: [
            { topic: 'Story parts', points: ['Characters, setting, problem, events, solution', 'Personal narrative = true, first person', 'Zoom in on ONE event — no bed-to-bed'] },
            { topic: 'Beginning & end', points: ['Hook: sound, dialogue, question, action, surprise', 'Ending: the character solves it, then a feeling or lesson', 'No "it was all a dream" or magic fixes'] },
            { topic: 'Dialogue', points: ['Every line shows character, moves the story or gives information; add action beats', '"Words," said Mia. / "Words?" asked Mia. / Mia said, "Words."', 'Punctuation inside the quotation marks', 'New speaker → new paragraph'] },
            { topic: 'Point of view & kinds', points: ['First person: I, me, my · Third person: he, she, they, names', 'Pick one and stay with it; to switch, change every pronoun', 'Realistic, historical or fantasy — the setting must fit'] },
        ],
        examples: [
            { title: 'Story element', q: 'Which story element is this? <i>On the day of the school play, Rosa woke up with no voice at all.</i>', steps: ['It mentions a character (Rosa) and a time (the day of the play), but what is the sentence mostly about?', 'Something has gone wrong right before the play.', 'Something going wrong is the problem.'], answer: '<b>Problem</b>' },
            { title: 'Pick the hook', q: 'Which is the best first sentence for a story about a camping trip in a storm? (A) This story is about a camping trip. (B) CRACK! Lightning split the sky, and our tent began to shake. (C) One day something happened.', steps: ['(A) just announces the topic.', '(C) tells the reader nothing.', '(B) starts with a sound word and an exciting action — the reader wants to know what happens next.'], answer: '<b>(B)</b>' },
            { title: 'Punctuate dialogue (tag after)', q: 'Add quotation marks, capitals and punctuation: <i>is the pool open yet asked Mia</i>', steps: ['The exact words Mia says are "Is the pool open yet." Put quotation marks around them and capitalize <i>Is</i>.', 'It is a question, so a question mark goes inside the closing quotation mark.', 'The tag <i>asked Mia</i> ends the sentence with a period.'], answer: '<b>"Is the pool open yet?" asked Mia.</b>' },
            { title: 'Punctuate dialogue (tag first)', q: 'Add quotation marks, capitals and punctuation: <i>Mom said dinner will be ready in ten minutes</i>', steps: ['The tag comes first: <i>Mom said</i>. Put a comma after it.', 'Open the quotation marks and capitalize the first spoken word: "Dinner…".', 'End the statement with a period inside the closing quotation mark.'], answer: '<b>Mom said, "Dinner will be ready in ten minutes."</b>' },
            { title: 'First or third person?', q: '<i>I grabbed my backpack and raced to the bus stop. My heart pounded when I saw the bus pulling away.</i>', steps: ['Look at the pronouns outside of any dialogue: <i>I, my</i>.', 'The narrator is a character in the story.', 'That is first-person point of view.'], answer: '<b>First person</b>' },
            { title: 'Focus on one event', q: 'Which topic is best for a personal narrative? (A) My whole summer vacation (B) The night our tent blew away (C) All the pets I have ever had', steps: ['(A) and (C) cover lots of events — they would turn into lists.', '(B) is one event with a clear problem.', 'Zoom in on one event.'], answer: '<b>(B)</b>' },
            { title: 'Satisfying ending', q: 'Leo\'s kite got stuck in a tall tree before the contest. Which ending is best? (A) Then Leo woke up. It was all a dream. (B) Leo tied a tennis ball to a rope, tossed it over the branch, and shook the kite free. (C) Suddenly, a magic fairy fixed everything.', steps: ['(A) erases the whole story — the reader feels cheated.', '(C) solves the problem by magic, not by the character.', '(B) Leo solves the problem himself in a way that makes sense.'], answer: '<b>(B)</b>' },
            { title: 'Switch the point of view', q: 'Rewrite in third person. The character\'s name is Dara: <i>I hid the note in my shoe.</i>', steps: ['Replace the first <i>I</i> with the name: <i>Dara hid…</i>', 'Change <i>my</i> to <i>her</i>.', 'Keep everything else the same.'], answer: '<b>Dara hid the note in her shoe.</b>' },
            { title: 'Dialogue that does a job', q: 'Ben\'s volcano will not erupt. Which line belongs in the story? (A) "Hi," said Ben. (B) "We forgot the vinegar!" Ben groaned, smacking his forehead.', steps: ['(A) tells us nothing new — it is filler.', '(B) gives information (why the volcano failed) and shows Ben\'s feeling.', 'The action beat, <i>smacking his forehead</i>, helps us picture him.'], answer: '<b>(B)</b>' },
        ],
        practice: [
            {
                id: 'story-element', name: 'Character, setting, problem or solution?', level: 1,
                directions: 'Read each sentence from a story. Circle the story element it tells about.',
                gen(rng) {
                    const kind = rng.pick(['Character', 'Setting', 'Problem', 'Solution']);
                    const s = rng.pick(ELEM[kind]);
                    return {
                        q: `<i>${s}</i>`,
                        ans: LA.mc(null, kind, ['Character', 'Setting', 'Problem', 'Solution'], { keepOrder: true, inline: true }),
                        hint: ELEM_HINT,
                        sol: { Character: 'It tells what a character is like — <b>who</b> the story is about.', Setting: 'It tells <b>where and when</b> the story happens.', Problem: 'It tells what goes <b>wrong</b> — the problem the character must face.', Solution: 'It tells how the problem gets <b>fixed</b> — the solution.' }[kind],
                    };
                },
            },
            {
                id: 'pov', name: 'First or third person?', level: 1,
                directions: 'Read each passage. Circle the point of view.',
                gen(rng) {
                    const kind = rng.pick(['First person', 'Third person']);
                    const s = rng.pick(POV[kind]);
                    return {
                        q: `<i>${s}</i>`,
                        ans: LA.mc(null, kind, ['First person', 'Third person'], { keepOrder: true, inline: true }),
                        hint: 'Who is telling the story? Look for I, me, my, we — or he, she, they and names.',
                        sol: kind === 'First person' ? 'The narrator uses <b>I, me, my or we</b>, so the narrator is part of the story: first person.' : 'The narrator uses <b>names and he, she, they</b> — the narrator is outside the story: third person.',
                    };
                },
            },
            {
                id: 'hook', name: 'Choose the best hook', level: 1,
                directions: 'Circle the best first sentence (hook) for each story.',
                gen(rng) {
                    const [topic, hook] = rng.pick(HOOKS.slice(0, 36));
                    return {
                        q: `A story about <b>${topic}</b> should begin with…`,
                        ans: LA.mc(rng, hook, rng.sample(weakHooks(topic), 2)),
                        hint: 'Which sentence makes you NEED to read the next one? Look for a sound, dialogue, a question, an action or a surprise.',
                        sol: 'The best hook pulls the reader into the action right away. "This story is about…", "Hi, my name is…" and "One day something happened" only announce.',
                    };
                },
            },
            {
                id: 'story-kind', name: 'Realistic, historical or fantasy?', level: 1,
                directions: 'What kind of story would each idea make? Circle the answer.',
                gen(rng) {
                    const [s, k] = rng.pick(KIND_ITEMS);
                    return {
                        q: s,
                        ans: LA.mc(null, k, KIND_LIST, { keepOrder: true }),
                        hint: 'Could it happen today? Is it set in a real time long ago? Or does something impossible happen?',
                        sol: `<b>${k}:</b> ${KIND_WHY[k]}`,
                    };
                },
            },
            {
                id: 'time-words', name: 'Time words for stories', level: 1,
                directions: 'Choose the time word or phrase that fits the blank. Circle the letter.',
                gen(rng) {
                    const [s, right, wrong] = rng.pick(TIMEW);
                    return {
                        q: s.replace('___', LA.blank),
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'Does the blank need a story beginning, a surprise, "finally," "at the same time," "in the beginning," "from then until now," or "some time later"?',
                        sol: `<b>${right}</b> ${TIMEW_MEANS[right.toLowerCase()]}: <i>${s.replace('___', right)}</i>`,
                    };
                },
            },
            {
                id: 'dialogue-check', name: 'Check the dialogue', level: 2,
                directions: 'Is the dialogue punctuated correctly? If not, circle what is wrong.',
                gen(rng) {
                    const e = rng.pick(DLG);
                    const form = rng.pick(['after', 'before']);
                    const d = dlg(e, form, form === 'after' ? rng.pick(['vs', 'sv']) : 'sv');
                    const [shown, key] = rng.bool(0.25) ? [d.good[0], 'OK'] : rng.pick(d.bad);
                    const clash = k => DLG_CONFLICT.some(([x, y]) => (x === key && y === k) || (y === key && x === k));
                    const pool = DLG_POOL[form](e[3]).filter(k => k !== key && !clash(k));
                    const pick = new Set([key, ...(key === 'OK' ? [] : ['OK']), ...rng.sample(pool, key === 'OK' ? 3 : 2)]);
                    const choices = DLG_ORDER.filter(k => pick.has(k)).map(k => DLG_LABEL[k]);
                    return {
                        q: shown,
                        ans: LA.mc(null, DLG_LABEL[key], choices, { keepOrder: true }),
                        hint: 'Check each rule: quotation marks around only the spoken words, a capital to start them, punctuation INSIDE the closing quotation mark, and a comma between the tag and the words.',
                        sol: (key === 'OK' ? 'Every rule is followed. ' : `Correct version: ${d.good[0]} `) + DLG_WHY[form](e[3]),
                    };
                },
            },
            {
                id: 'tag-verb', name: 'Choose the best tag verb', level: 2,
                directions: 'Circle the speaking verb that fits best.',
                gen(rng) {
                    const [s, right, w1, w2] = rng.pick(TAGS);
                    return {
                        q: s.replace('___', LA.blank),
                        ans: LA.mc(rng, right, [w1, w2], { inline: true }),
                        hint: 'Read the words in quotation marks. How would someone say them — softly, loudly, sadly, happily?',
                        sol: `<b>${right}</b> matches how the words would be spoken. The other verbs do not fit what the character is saying.`,
                    };
                },
            },
            {
                id: 'focus', name: 'Zoom in on one event', level: 2,
                directions: 'Circle the topic that is best for a story because it focuses on ONE event.',
                gen(rng) {
                    const good = rng.pick(FOCUSED);
                    return {
                        q: 'Which topic is best for a personal narrative?',
                        ans: LA.mc(rng, good, rng.sample(BROAD, 2)),
                        hint: 'Would the topic turn into a long list of events? Pick the one that is a single moment or event.',
                        sol: 'The best topic is <b>one event</b> with a clear beginning, middle and end. The others cover many events and would turn into a list.',
                    };
                },
            },
            {
                id: 'ending', name: 'Choose the satisfying ending', level: 2,
                directions: 'Read each story problem. Circle the most satisfying ending.',
                gen(rng) {
                    const [name, setup, good] = rng.pick(ENDS.slice(0, 36));
                    return {
                        q: `<i>${setup}</i> Which ending is best?`,
                        ans: LA.mc(rng, good, rng.sample(BAD_END(name), 2)),
                        hint: 'In a good ending, the character solves the problem in a way that makes sense.',
                        sol: `In the best ending, ${name} solves the problem by doing something smart or brave. Dreams, magic fixes, giving up and a bare "The End" leave the problem unsolved or make it simply vanish.`,
                    };
                },
            },
            {
                id: 'order-events', name: 'Put the story events in order', level: 2,
                directions: 'Write the letters in story order (problem → tries → solution), separated by commas.',
                gen(rng) {
                    const p = rng.pick(PLOTS);
                    const perm = rng.shuffle([0, 1, 2, 3, 4]);
                    const L = 'ABCDE';
                    const ans = [0, 1, 2, 3, 4].map(k => L[perm.indexOf(k)]);
                    return {
                        q: perm.map((k, j) => `<b>${L[j]}.</b> ${p[k]}`).join('<br>'),
                        ans: LA.seq(ans),
                        hint: 'Find the problem first. Which tries fail? Which one works? What happens at the very end?',
                        sol: `${ans.join(', ')}. The problem comes first (${ans[0]}: <i>${p[0]}</i>). Next come the tries in time order — words like <i>first, next, then</i> are clues. The story ends with how things turn out (${ans[4]}: <i>${p[4]}</i>).`,
                    };
                },
            },
            {
                id: 'dialogue-craft', name: 'Dialogue that does a job', level: 2,
                directions: 'Good dialogue shows what a character is like, moves the story forward, or gives the reader information. Circle the letter of the line that does a job.',
                gen(rng) {
                    const [sit, who, line] = rng.pick(CRAFT);
                    const name = /^The /.test(who) ? who.toLowerCase() : who;
                    return {
                        q: `<i>${sit}</i> Which line of dialogue belongs in the story?`,
                        ans: LA.mc(rng, line, rng.sample(FILLER(name), 2)),
                        hint: 'Which line tells you something new about the character or the problem? Which lines could be cut without losing anything?',
                        sol: 'The strong line moves the story or shows the character, and its action beat (what the speaker does) helps us picture the moment. Lines like "Hi" or "Okay" are filler — cut them.',
                    };
                },
            },
            {
                id: 'reflect-ending', name: 'An ending that reflects', level: 2,
                directions: 'Read what happened in each personal narrative. Circle the ending that tells what the writer learned or felt.',
                gen(rng) {
                    const [what, end] = rng.pick(REFLECT);
                    return {
                        q: `<i>${what}</i> Which is the best last sentence?`,
                        ans: LA.mc(rng, end, rng.sample(FLAT_ENDS, 2)),
                        hint: 'A strong last sentence looks back and tells why the event mattered to the writer.',
                        sol: `"${end}" tells what the writer learned or felt. The other endings just stop the story.`,
                    };
                },
            },
            {
                id: 'dialogue-punct', name: 'Punctuate the dialogue', level: 3,
                directions: 'Rewrite each sentence. Add quotation marks, commas, end marks and capital letters.',
                gen(rng) {
                    const e = rng.pick(DLG);
                    const form = rng.pick(['after', 'before']);
                    const d = dlg(e, form, form === 'after' ? rng.pick(['vs', 'sv']) : 'sv');
                    const what = { q: 'asks a question', x: 'exclaims', s: 'makes a statement' }[e[3]];
                    return {
                        q: `<i>${d.plain}</i>`,
                        ans: LA.rewrite(d.good[0], d.good),
                        hint: `Which words are spoken? ${e[0]} ${what}. Where does the tag (${d.tag}) go — before or after the spoken words?`,
                        sol: DLG_WHY[form](e[3]) + (e[3] === 'x' ? ` Also correct: <i>${d.good[1]}</i>` : ''),
                    };
                },
            },
            {
                id: 'switch-pov', name: 'Switch the point of view', level: 3,
                directions: 'Rewrite each sentence in the point of view the question asks for. Change the pronouns, and keep everything else the same.',
                gen(rng) {
                    const [from, to, name] = rng.pick(SWITCH);
                    return {
                        q: name ? `<i>${from}</i><br>Rewrite in <b>third person</b>. The character's name is <b>${name}</b>.` : `<i>${from}</i><br>Rewrite in <b>first person</b>, as if you were the character.`,
                        ans: LA.rewrite(to),
                        hint: name ? `Use the name for the first <i>I</i>, then he/she, his/her, him/her, himself/herself for the rest.` : 'Change the name to <i>I</i>, and his/her to <i>my</i>, he/she to <i>I</i>, him/her to <i>me</i>.',
                        sol: `<i>${to}</i> — every pronoun for the character changes; the action stays the same.`,
                    };
                },
            },
            {
                id: 'story', name: 'Read a story', level: 3, passage: true,
                directions: 'Read the story. Answer the questions about how the writer built it.',
                gen(rng) {
                    const st = rng.pick(STORIES);
                    return {
                        title: st.title,
                        passage: st.text.map(t => `<p>${t}</p>`).join(''),
                        items: [
                            { q: 'What is the main problem in the story?', ans: LA.mc(rng, st.problem[0], st.problem.slice(1)), hint: 'What goes wrong that the character has to fix?', sol: 'The problem is what goes wrong and drives the whole middle of the story. The other choices are small details or not in the story.' },
                            { q: 'What is the setting?', ans: LA.mc(rng, st.setting[0], st.setting.slice(1)), hint: 'Look for clues about WHERE and WHEN in the first paragraphs.', sol: 'The first paragraphs tell where and when the story happens.' },
                            { q: 'From what point of view is the story told?', ans: LA.mc(null, st.pov, ['First person', 'Third person'], { keepOrder: true, inline: true }), hint: 'Look at the pronouns outside the quotation marks: I and my, or he, she and names?', sol: st.pov === 'First person' ? 'The narrator says <b>I</b> and <b>my</b> — the narrator is in the story.' : 'The narrator uses names and <b>he, she, they</b> — the narrator is outside the story.' },
                            { q: 'How does the writer hook the reader in the first sentence?', ans: LA.mc(null, st.hook, HOOK_TYPES, { keepOrder: true }), hint: 'Reread the very first sentence. Is it a sound, someone talking, a question or an action?', sol: `The story opens with ${st.hook.toLowerCase()}, which pulls the reader right in.` },
                            { q: 'How is the problem solved?', ans: LA.mc(rng, st.solution[0], st.solution.slice(1)), hint: 'Reread the last two paragraphs. What does the main character DO?', sol: 'The main character solves the problem with a smart idea — a satisfying ending. The other choices did not happen.' },
                        ],
                    };
                },
            },
            {
                id: 'write-hook', name: 'Write a hook', level: 3,
                directions: 'Write a hook — an exciting first sentence — for each story idea.',
                gen(rng) {
                    const [topic, sample] = rng.pick(HOOKS.slice(36));
                    return {
                        q: `A story about <b>${topic}</b>`,
                        ans: LA.open(sample, ['Starts with a sound, dialogue, a question, an action or a surprise', 'Does NOT say "This story is about…" or "Hi, my name is…"', 'Fits the story idea', 'Makes the reader want to read the next sentence'], { lines: 2 }),
                        hint: 'Imagine the most exciting second of the story. Start right there.',
                        sol: 'Many hooks are possible. The sample drops the reader straight into the action with a sound, words, a question, an action or a surprise — instead of announcing the topic. Check yours against the checklist.',
                    };
                },
            },
            {
                id: 'fix-ending', name: 'Writing task: fix the ending', level: 3,
                directions: 'Writing task. The ending below is weak. Write a new ending in which the character solves the problem.',
                gen(rng) {
                    const [name, setup, good] = rng.pick(ENDS.slice(36));
                    const bad = rng.pick(BAD_END(name).slice(0, 2));
                    return {
                        q: `<i>${setup}</i> Ending: <i>${bad}</i><br>Write a better ending (3–5 sentences). Show how ${name} solves the problem and how ${name} feels at the end.`,
                        ans: LA.open(good, [`${name} solves the problem by doing something`, 'The solution makes sense — no dreams or magic', 'Shows how the character feels or what they learned', 'Written in the past tense and the same point of view'], { lines: 5 }),
                        hint: `What could ${name} try first? What would finally work?`,
                        sol: 'Your ending will be different. Check that the character, not luck or magic, solves the problem.',
                    };
                },
            },
            {
                id: 'write-story', name: 'Writing task: write a narrative', level: 3,
                directions: 'Writing task. Fill in the story map, then write your narrative (8–12 sentences) on the lines.',
                gen(rng) {
                    const [prompt, sample] = rng.pick(PROMPTS);
                    const personal = prompt.startsWith('a personal');
                    return {
                        q: `Write ${prompt}.`,
                        ans: LA.open(sample, [
                            personal ? 'Tells about ONE real event from your life, using I, me and my' : 'Builds the made-up idea in the prompt into a story with a problem the character must solve',
                            'Begins with a hook',
                            'Introduces the characters and setting',
                            'Has a clear problem and at least two events in time order',
                            'Includes at least one line of correctly punctuated dialogue',
                            'Ends with the character solving the problem, plus a feeling or lesson',
                            'Stays in one point of view and the past tense',
                        ], { lines: 12, organizer: STORY_ORG }),
                        hint: 'Fill in the story map first: who, where, the problem, two tries, the solution, the feeling.',
                        sol: 'Your story will be different. In the sample, find the hook, the problem, the tries, the dialogue and the ending feeling — then use the checklist to revise your own story.',
                    };
                },
            },
        ],
        assignment: [['story-element', 3], ['pov', 3], ['hook', 3], ['story-kind', 3], ['time-words', 2],
            ['dialogue-check', 3], ['tag-verb', 3], ['focus', 3], ['ending', 3], ['order-events', 2], ['dialogue-craft', 2], ['reflect-ending', 2],
            ['dialogue-punct', 4], ['switch-pov', 3], ['story', 1], ['write-hook', 2], ['fix-ending', 1], ['write-story', 1]],
    });
})();
