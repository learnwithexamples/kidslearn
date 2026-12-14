/* Reading · Step 7 · Inferences & Drawing Conclusions (grades 3–6). */
(function () {
    'use strict';

    // ── Helpers ──
    const para = arr => arr.map((t, i) => `<p><span class="pn">${i + 1}</span> ${t}</p>`).join('');
    const poem = stanzas => stanzas.map(s => `<p class="la-poem">${s.join('<br>')}</p>`).join('');
    /** One question from a compact spec: mc {a, w} · fixed-order mc {a, k} · open {o, c}. */
    function item(rng, x) {
        let ans;
        if (x.k) ans = LA.mc(null, x.a, x.k, { keepOrder: true });
        else if (x.w) ans = LA.mc(rng, x.a, x.w);
        else ans = LA.open(x.o, x.c || OPEN_CHECK, { lines: x.lines || 3 });
        return { q: x.q, ans, hint: x.h, sol: x.s || 'Compare your answer with the sample. A good answer names the inference AND the clue that proves it.' };
    }
    const OPEN_CHECK = ['States the inference in a complete sentence', 'Quotes or retells at least one clue from the text', 'Explains how the clue + what you know lead to the answer'];
    const passageGen = bank => rng => {
        const p = rng.pick(bank);
        return { title: p.title, passage: p.poem ? poem(p.poem) : para(p.paras), items: p.qs.map(x => item(rng, x)) };
    };
    const SAYS_ORG = '<table class="la-organizer"><tr><th>It Says (clue from the text)</th><th>I Say (what I know)</th><th>And So (my inference)</th></tr><tr><td></td><td></td><td></td></tr></table>';

    // ── Fiction passages (level 2) ──
    const STORY = [
        {
            title: 'The Tomato Thief',
            paras: [
                `Every morning that week, Grandpa Lou found something wrong in his garden. On Monday, two ripe tomatoes were missing. On Tuesday, three more were gone, and a half-eaten one lay in the dirt.`,
                `"Somebody is helping themselves," Grandpa grumbled, yanking his hat down hard. "When I find out who it is, they'll be sorry."`,
                `Nina, who was staying with him for the summer, decided to solve the mystery. She knelt by the tomato plants with a magnifying glass. In the soft soil she found small prints with five long toes, almost like tiny hands. Near the fence, the lid of the garbage can had been knocked onto the grass.`,
                `"Grandpa," Nina asked, "do you ever hear noises at night?"`,
                `"Only clattering by the garbage cans," he said. "I always figured it was the wind."`,
                `That evening Nina set her flashlight by the kitchen window and waited. Long after the crickets started singing, she heard a clang. She clicked on the light. Two shining eyes peered back at her from a furry face with a black mask. The visitor was holding a tomato in its front paws.`,
                `Nina laughed so loudly that Grandpa came shuffling out in his slippers. When he saw the guest, his frown slowly turned into a grin.`,
                `"Well," he said, "I guess I'll be building a taller fence tomorrow. And maybe planting a few extra tomatoes."`,
            ],
            qs: [
                { q: 'Who is the tomato thief?', a: 'a raccoon', w: ['a neighbor\'s child', 'a deer', 'Grandpa\'s dog'], h: 'Put together the clues in paragraphs 3 and 6: prints like tiny hands, a garbage can, a furry face with a black mask.', s: 'Raccoons have hand-like paws, raid garbage cans at night and have a black "mask." The story never says the word, but every clue points to a raccoon.' },
                { q: 'How does Grandpa feel in paragraph 2?', a: 'annoyed', w: ['frightened', 'proud', 'sleepy'], h: 'Look at what Grandpa says and how he moves his hat.', s: 'He "grumbled," yanked his hat down hard and said the thief would be sorry — all signs of being annoyed.' },
                { q: 'When does the thief visit the garden?', a: 'at night', w: ['at noon', 'right after breakfast', 'during a rainstorm'], h: 'When does Grandpa hear clattering? When does Nina finally see the thief?', s: 'Grandpa hears noises "at night," and Nina sees the visitor "long after the crickets started singing" in the dark.' },
                { q: 'Which sentence best shows that Nina is a careful detective?', a: '"She knelt by the tomato plants with a magnifying glass."', w: ['"Nina laughed so loudly that Grandpa came shuffling out in his slippers."', '"Nina, who was staying with him for the summer, decided to solve the mystery."', '"\'Only clattering by the garbage cans,\' he said."'], h: 'A careful detective looks closely for clues. Which sentence shows Nina doing that?', s: 'Looking at the soil with a magnifying glass is careful clue-hunting. Deciding to solve a mystery is not the same as doing it carefully.' },
                { q: 'How has Grandpa\'s feeling changed by the end of the story?', a: 'He goes from angry to amused.', w: ['He goes from amused to angry.', 'He goes from scared to brave.', 'His feeling does not change.'], h: 'Compare paragraph 2 with paragraph 7. What happens to his frown?', s: 'He grumbles at first, but "his frown slowly turned into a grin" when he sees the raccoon — he is amused.' },
                { q: 'Why do you think Grandpa says he may plant "a few extra tomatoes"? Use a clue from the story and what you know.', o: 'Grandpa is not angry anymore. Once he sees that the thief is just a hungry raccoon, his frown turns into a grin. I know people sometimes share with animals they find cute, so he plans extra tomatoes so there will be enough for him and the raccoon.', h: 'Reread paragraph 7. How does Grandpa feel once he knows who the thief is?' },
            ],
        },
        {
            title: 'A Seat at the End',
            paras: [
                `Jae stood in the cafeteria doorway holding his tray with both hands. The room was a roar of voices. At every table, kids were laughing at jokes he hadn't heard and saving seats for friends he didn't have.`,
                `He had moved from Seoul only two weeks ago. Back home, he had eaten lunch with the same three friends since first grade. Here, he still wasn't sure which hallway led to the music room.`,
                `Jae walked slowly past one table, then another, pretending to look for someone. Finally he sat at the very end of an empty table near the trash cans and stared at his noodles.`,
                `"Is this seat taken?" Jae looked up. A girl with a soccer ball under one arm was pointing at the bench across from him. She was in his math class — Priya, he remembered. She always finished the warm-up problems first.`,
                `Jae shook his head. Priya sat down and unwrapped a sandwich. "You solved that fraction puzzle on the board today," she said. "Nobody else got it. How did you do it?"`,
                `Jae began to explain, drawing pizza slices on his napkin. Before long, two more kids from math class wandered over to see what they were doing. One of them asked if Jae wanted to play soccer at recess.`,
                `When the bell rang, Jae tossed his tray and hurried outside. For the first time in two weeks, he didn't walk alone.`,
            ],
            qs: [
                { q: 'How does Jae feel in paragraphs 1–3?', a: 'lonely and out of place', w: ['bored and sleepy', 'angry at Priya', 'proud and excited'], h: 'Look at what Jae does: he holds his tray tightly, pretends to look for someone and sits alone.', s: 'He has no friends to sit with, pretends to look for someone and sits alone near the trash cans — he feels lonely and out of place.' },
                { q: 'Which sentence best shows that Jae feels uncomfortable?', a: '"Jae walked slowly past one table, then another, pretending to look for someone."', w: ['"She was in his math class — Priya, he remembered."', '"Priya sat down and unwrapped a sandwich."', '"Jae began to explain, drawing pizza slices on his napkin."'], h: 'Find the sentence about what Jae himself does when he has nowhere to sit.', s: 'Pretending to look for someone is what people do when they feel awkward and want to hide that they are alone.' },
                { q: 'What can you infer about Jae?', a: 'He is good at math.', w: ['He has many friends at his new school.', 'He does not like noodles.', 'He is the best soccer player in his class.'], h: 'What does Priya say Jae did in math class?', s: 'He solved the fraction puzzle that "nobody else got," so he must be good at math. The story says he has no friends yet, and nothing tells us about his soccer skill.' },
                { q: 'What can you infer about Priya?', a: 'She is friendly and welcoming.', w: ['She is shy and quiet.', 'She does not like math.', 'She wants Jae to leave the table.'], h: 'What does Priya choose to do when she sees Jae sitting alone?', s: 'She asks to sit with him and starts a friendly conversation. She also loves math (she finishes warm-ups first), so "does not like math" is wrong.' },
                { q: 'What does the last sentence suggest?', a: 'Jae has started to make friends.', w: ['Jae is late for class.', 'Jae still feels all alone.', 'Jae is walking home early.'], h: '"He didn\'t walk alone" — so who is with him?', s: 'He walks outside with the kids who invited him to play soccer. He is not alone anymore, so he is making friends.' },
                { q: 'How do Jae\'s feelings change from the beginning to the end of the story? Use one clue from the beginning and one from the end.', o: 'At the beginning Jae feels lonely, because he pretends to look for someone and sits by himself near the trash cans. By the end he feels happy and included: he hurries outside to play soccer, and "for the first time in two weeks, he didn\'t walk alone."', c: ['Tells how Jae feels at the beginning AND at the end', 'Gives a clue from the beginning', 'Gives a clue from the end'], h: 'Compare paragraph 3 with paragraph 7.' },
            ],
        },
        {
            title: 'Something Is Going On',
            paras: [
                `Marcus knew something strange was happening at his house. When he walked into the kitchen on Saturday morning, Mom and his big sister, Tasha, stopped whispering and jumped apart. Tasha quickly slid something behind the bread box.`,
                `"Morning, sweetie!" Mom said in a voice that was much too cheerful. "Why don't you spend the day at the park with Uncle Ray? He's on his way."`,
                `Marcus frowned. Uncle Ray never visited on Saturdays. He worked at the bakery all weekend.`,
                `At the park, Uncle Ray kept checking his phone. Every time it buzzed, he typed a quick message and smiled to himself. When Marcus asked who he was texting, Uncle Ray said, "Oh, nobody," and slipped the phone into his pocket.`,
                `By three o'clock Marcus was hungry. "Can we get a snack?" he asked.`,
                `"No snacks!" Uncle Ray said quickly. "You'll . . . um . . . spoil your dinner." He glanced at his phone one more time, then stood up. "Okay, time to go home."`,
                `As they walked up the driveway, Marcus noticed that all the curtains were closed, even though it was a sunny day. He spotted a blue balloon caught in the bushes by the porch. Then he remembered the date: June 12. He was turning ten.`,
                `Marcus grinned. He decided he would act surprised anyway.`,
            ],
            qs: [
                { q: 'What were Mom and Tasha most likely hiding?', a: 'something for Marcus\'s birthday party', w: ['a broken dish', 'bread for breakfast', 'a bad report card'], h: 'Read the whole story first. What does Marcus figure out in paragraph 7?', s: 'The secret is a surprise party for Marcus\'s tenth birthday, so the hidden thing was most likely part of it.' },
                { q: 'Why did Uncle Ray keep checking his phone?', a: 'He was getting messages about when to bring Marcus home.', w: ['He was playing a video game.', 'He was lost and needed a map.', 'He was ordering a pizza for lunch.'], h: 'When does Uncle Ray finally say it is time to go home?', s: 'He typed quick messages, hid who he was texting and stood up right after one last look at his phone — he was getting the "ready" signal.' },
                { q: 'Why did Uncle Ray say "No snacks!"?', a: 'He did not want Marcus to be full before the party food.', w: ['He had no money with him.', 'Snacks were not allowed in the park.', 'Marcus was not really hungry.'], h: 'He stops and says "um." What is he trying not to give away?', s: 'He was about to give away the secret. A party would have food and cake, so he did not want Marcus to spoil his appetite.' },
                { q: 'Which clue first tells Marcus that something unusual is happening?', a: 'Mom and Tasha stop whispering and jump apart when he walks in.', w: ['Marcus gets hungry at three o\'clock.', 'It is a sunny day at the park.', 'Uncle Ray works at a bakery.'], h: 'Look at paragraph 1. What do Mom and Tasha do when Marcus comes in?', s: 'People who stop whispering and jump apart are hiding something. Being hungry or the sunny weather are not clues to a secret.' },
                { q: 'What will most likely happen when Marcus opens the front door?', a: 'People will shout "Surprise!" and Marcus will pretend to be surprised.', w: ['Nobody will be home.', 'Marcus will be angry and go back to the park.', 'Uncle Ray will go to work at the bakery.'], h: 'Read the last sentence again.', s: 'The closed curtains and balloon point to a surprise party, and the last sentence says he "would act surprised anyway."' },
                { q: 'How did Marcus figure out the secret? Name at least two clues he noticed.', o: 'Marcus noticed that Mom and Tasha stopped whispering and hid something, and that Uncle Ray came on a Saturday when he usually works. At home he saw the curtains closed on a sunny day and a balloon in the bushes. Then he remembered it was his birthday, so he figured out there was a surprise party.', c: ['Names at least two clues from the story', 'Connects the clues to the birthday', 'States the inference: a surprise party'], h: 'Look at paragraphs 1, 3 and 7.' },
            ],
        },
        {
            title: 'Bounce, Bounce, Swish',
            paras: [
                `Every night after dinner, the same sound came from the Ortiz driveway: bounce, bounce, swish — or bounce, bounce, clang.`,
                `Leo had missed two free throws in the last game of the season, and his team had lost by one point. Afterward, Coach Hill patted his shoulder and said, "Shake it off. Everybody misses." But Leo couldn't shake it off. He kept seeing the ball bounce off the rim.`,
                `So he made a plan. He taped a piece of paper to the garage door and drew a chart with a box for each day. Every night he shot fifty free throws and wrote down how many went in. On the first night, the number was 19. A week later it was 26.`,
                `In January it snowed. Leo's little sister, Bea, found him shoveling the driveway in the dark, his breath puffing like a tiny steam engine. "You're nuts," she said. Then she went inside, came back out with a second shovel, and helped.`,
                `By March the chart was covered in numbers. The last one said 41.`,
                `In the first game of the new season, the score was tied with three seconds left when Leo was fouled. The gym went quiet. Leo stepped to the line. He bounced the ball twice, the way he did every night, and looked at the front of the rim.`,
                `Bounce, bounce, swish.`,
                `Bounce, bounce . . .`,
                `Up in the bleachers, Bea was already on her feet.`,
            ],
            qs: [
                { q: 'Which word best describes Leo?', a: 'determined', w: ['lazy', 'careless', 'bossy'], h: 'What does Leo do every night, even in the snow?', s: 'He practices fifty free throws every night for months and even shovels snow to keep going — he is determined.' },
                { q: 'Which sentence best supports the idea that Leo is determined?', a: '"Every night he shot fifty free throws and wrote down how many went in."', w: ['"Coach Hill patted his shoulder and said, \'Shake it off.\'"', '"In January it snowed."', '"The gym went quiet."'], h: 'Choose the sentence that shows what LEO does, over and over.', s: 'Practicing every single night is strong evidence of determination. The other sentences are about other people or the weather.' },
                { q: 'What can you infer from the numbers on Leo\'s chart (19, 26 … 41)?', a: 'Leo\'s free throws got better over time.', w: ['Leo got worse at free throws.', 'Leo stopped practicing in January.', 'Leo made every shot he took.'], h: 'Out of fifty shots, he made 19 at first and 41 at the end. Is that more or fewer?', s: 'The number of baskets went up from 19 to 41 out of 50, so his shooting improved. 41 is not 50, so he did not make every shot.' },
                { q: 'Why did Leo bounce the ball twice "the way he did every night"?', a: 'He was doing the same routine he had practiced so many times.', w: ['The ball was flat.', 'The referee told him to.', 'He was trying to waste time.'], h: 'Think about why someone repeats the exact same moves in a big moment.', s: 'Doing the routine he had practiced all winter helps him stay calm and focused, just like in his driveway.' },
                { q: 'What can you infer about Bea?', a: 'She teases her brother but really supports him.', w: ['She does not like basketball.', 'She is angry at Leo.', 'She is Leo\'s coach.'], h: 'What does Bea say in paragraph 4, and what does she do right after?', s: 'She calls him "nuts" but then helps him shovel, and at the game she jumps to her feet for him.' },
                { q: 'Why do you think missing two free throws bothered Leo so much? Use a clue from the story.', o: 'Leo\'s team lost by just one point, so he felt his missed free throws cost them the game. The story says he "couldn\'t shake it off" and kept seeing the ball bounce off the rim, so he practiced to make sure it would not happen again.', h: 'Reread paragraph 2. By how many points did the team lose?' },
            ],
        },
        {
            title: 'The Quiet Morning',
            paras: [
                `Ellie woke up and knew right away that something was different. Her room was filled with a strange, bright, bluish light, and the world outside was perfectly silent. No cars swished down the street. No dogs barked. Even the school bus, which usually rumbled past at 7:15, was nowhere to be heard.`,
                `She pulled on her fuzzy socks and padded downstairs. Dad was standing at the kitchen window holding his coffee and shaking his head. "Well," he said, "I won't be driving anywhere today."`,
                `The radio on the counter was reading a long list of names: "Lincoln Elementary, Maple Grove Middle School, Oak Street School . . ."`,
                `Ellie froze, listening. Oak Street School was her school.`,
                `She ran to the front door and tugged it open. A wall of white came up to her knees, and the cold air made her nose sting. The mailbox was just a lumpy white hill. Mr. Park from next door was already out with his shovel, puffing clouds of breath.`,
                `"Mom!" Ellie shouted up the stairs. "Where are my boots? And my sled?"`,
                `Mom appeared at the top of the steps in her robe, smiling. "In the garage," she said, "next to the hot cocoa mix. I have a feeling we'll need both."`,
            ],
            qs: [
                { q: 'What happened during the night?', a: 'A lot of snow fell.', w: ['It rained hard all night.', 'Someone stole the mailbox.', 'Dad\'s car broke down.'], h: 'Look at paragraph 5. What is the "wall of white"? What covered the mailbox?', s: 'Knee-deep white, a mailbox that is "a lumpy white hill," a neighbor with a shovel and a sled all point to a big snowfall.' },
                { q: 'Why was the radio reading a list of school names?', a: 'Those schools are closed because of the snow.', w: ['Those schools won a contest.', 'Those schools are starting early.', 'Those schools need new buses.'], h: 'The bus did not come, and Ellie asks for her sled. What does that tell you about school today?', s: 'The bus did not come and Ellie gets ready to play, so the list must be of schools that are closed for a snow day.' },
                { q: 'Why does Dad say, "I won\'t be driving anywhere today"?', a: 'The roads are covered with deep snow.', w: ['His car is too old to drive.', 'He forgot where his keys are.', 'He does not know how to drive.'], h: 'What does Dad see out the window?', s: 'With knee-deep snow and no cars on the street, the roads are not safe to drive on.' },
                { q: 'How does Ellie feel when she shouts for her boots and sled?', a: 'excited', w: ['disappointed', 'scared', 'bored'], h: 'What does she want to do right away?', s: 'She runs, shouts and asks for her sled — she is excited to play in the snow.' },
                { q: 'In paragraph 5, "a wall of white came up to her knees" means —', a: 'the snow was about knee-deep', w: ['someone built a white wall by the door', 'Ellie\'s knees were scraped', 'there was thick fog outside'], h: 'What is white, cold and piled up outside after a snowy night?', s: 'The "wall of white" is the snow piled up against the open door, as high as her knees.' },
                { q: 'Why do you think Mom mentions the hot cocoa mix? Use what you know.', o: 'Mom guesses that Ellie will play in the cold snow all morning. I know that after being outside in the cold, a warm drink feels good, so she plans to make hot cocoa when Ellie comes in.', h: 'What will Ellie be doing outside, and how will she feel afterward?' },
            ],
        },
        {
            title: 'Lemonade for Sale',
            paras: [
                `Theo and his cousin Marisol needed money for a new soccer ball. They set up a table at the end of the driveway, taped up a sign that said ICE-COLD LEMONADE — 50¢, and filled a big pitcher with lemonade and plenty of ice.`,
                `Then they waited.`,
                `A woman walked by with her hands stuffed deep in her coat pockets. She glanced at the sign, shivered and kept walking. A man raking leaves across the street waved but didn't come over. Two kids rode past on bikes, their scarves flapping behind them.`,
                `After an hour they had sold exactly one cup — to Theo's grandpa, who took one sip, said, "Brrr, very refreshing," and hurried back inside.`,
                `Marisol rubbed her red hands together and blew on her fingers. Theo zipped his jacket up to his chin. The ice in the pitcher hadn't melted one bit.`,
                `"I don't get it," Theo said. "Everybody loves lemonade."`,
                `Marisol looked at the bare trees, at the people in coats, and at her own breath floating in the air. Suddenly her eyes lit up. "Wait here," she said, and she raced into the house.`,
                `Twenty minutes later she came back carrying a big thermos and a stack of paper cups. She crossed out the word LEMONADE on the sign and wrote HOT COCOA above it.`,
                `By the end of the afternoon, the jar of coins was so heavy that Theo needed both hands to lift it.`,
            ],
            qs: [
                { q: 'Why weren\'t people buying lemonade?', a: 'It was too cold outside to want an ice-cold drink.', w: ['The lemonade cost too much.', 'Nobody walked past the stand.', 'The sign was too small to read.'], h: 'Look at what the people walking by are wearing and doing.', s: 'People wore coats and scarves and shivered. On a cold day, ice-cold lemonade does not sound good.' },
                { q: 'Which sentence is the best clue that the weather was cold?', a: '"Marisol rubbed her red hands together and blew on her fingers."', w: ['"They set up a table at the end of the driveway."', '"Theo and his cousin Marisol needed money for a new soccer ball."', '"Then they waited."'], h: 'Which sentence shows someone\'s body reacting to the temperature?', s: 'Red hands and blowing on your fingers are what people do when they are cold.' },
                { q: 'What did Grandpa most likely think of the lemonade?', a: 'It was too cold to enjoy, but he bought a cup to be kind.', w: ['It was the best drink he ever had.', 'It was much too sour.', 'He wanted to buy a second cup.'], h: 'Grandpa says "Brrr" and hurries inside after one sip.', s: '"Brrr" shows the drink made him cold, and he hurried inside. He bought it to support the kids, not because he wanted it.' },
                { q: 'What did Marisol figure out in paragraph 7?', a: 'People would rather buy a warm drink on a cold day.', w: ['The pitcher needed more ice.', 'They should move the table to the park.', 'They should give up and go inside.'], h: 'What does she sell when she comes back?', s: 'She noticed the bare trees, coats and her own breath, then came back with hot cocoa — she realized a warm drink would sell.' },
                { q: 'What can you infer from the last paragraph?', a: 'They sold a lot of hot cocoa.', w: ['They lost all their money.', 'The coin jar was empty.', 'Nobody bought the hot cocoa.'], h: 'Why would a jar of coins be heavy?', s: 'A jar full of coins is heavy, so many people must have bought hot cocoa.' },
                { q: 'Which word describes Marisol? Explain your answer with a clue from the story.', o: 'Marisol is clever. When the lemonade was not selling, she looked at the clues around her — the bare trees, the coats and her own breath — and figured out that people wanted something warm. She switched to hot cocoa and they sold a lot.', c: ['Names a trait (clever, smart, a good problem-solver…)', 'Gives a clue from the story', 'Explains how the clue shows the trait'], h: 'How did Marisol solve the problem?' },
            ],
        },
        {
            title: 'The Note in the Library Book',
            paras: [
                `Amara found the note while she was looking for a bookmark. It was tucked deep inside an old library book about horses, folded into a tiny square. The paper had turned the color of weak tea, and the ink was a little smudged.`,
                `She unfolded it carefully. The handwriting was loopy and neat: <i>"To whoever reads this next: I am eleven years old, and this is my favorite book in the whole library. Tonight my family is watching a man walk on the moon on our new television set. Daddy says nobody will ever forget this day. I hope you love this book as much as I do. — Ruth, Room 6"</i>`,
                `Amara read it three times. Then she flipped to the card pocket glued inside the back cover. Long ago, before computers, libraries stamped a date on a card each time a book was borrowed. This card was crowded with faded purple stamps. The first one said JUL 18 1969.`,
                `"Mr. Delgado," Amara whispered at the library desk, holding up the note. The school librarian put on his glasses and read it. A slow smile spread across his face.`,
                `"Room 6," he said. "That's still a classroom down the hall. And Ruth — I think that might be Mrs. Ruth Whitaker. She volunteers here every Thursday. She's been reading to the first graders for years."`,
                `Amara looked at the calendar on his desk. Today was Thursday.`,
            ],
            qs: [
                { q: 'When was Ruth\'s note most likely written?', a: 'in July 1969, on the night people first walked on the moon', w: ['last week', 'in the year 2020', 'before the school was built'], h: 'Look at the date stamped on the card and what Ruth says her family is watching.', s: 'The first stamp is JUL 18 1969, and the note says her family is watching "a man walk on the moon," which happened in July 1969.' },
                { q: 'Which clue shows that the note is very old?', a: '"The paper had turned the color of weak tea."', w: ['"It was tucked deep inside an old library book about horses."', '"The handwriting was loopy and neat."', '"Amara read it three times."'], h: 'Which detail describes what happens to paper over many years?', s: 'Paper turns yellow-brown with age. The book is old, but that does not tell us how old the note is.' },
                { q: 'What can you infer about Ruth when she was a child?', a: 'She loved reading about horses.', w: ['She did not like the library.', 'She had never seen a television.', 'She wanted to be a librarian.'], h: 'What kind of book was the note in, and what did Ruth call it?', s: 'She called this horse book her favorite in the whole library. She watched the moon walk on TV, so "never seen a television" is wrong, and nothing says she wanted to be a librarian.' },
                { q: 'What does the card "crowded with faded purple stamps" tell you?', a: 'Many people have borrowed the book over the years.', w: ['Nobody ever borrowed the book.', 'The book is brand-new.', 'Only Ruth ever borrowed the book.'], h: 'Read paragraph 3: what did one stamp mean?', s: 'Each stamp means one time the book was borrowed. A crowded card means many borrowers.' },
                { q: 'What will Amara most likely do next?', a: 'Try to meet Mrs. Whitaker today and show her the note.', w: ['Throw the note in the trash.', 'Go home early.', 'Write a report about the moon.'], h: 'Why does the author end by saying "Today was Thursday"?', s: 'Mrs. Whitaker volunteers on Thursdays, and today is Thursday, so Amara will probably look for her today.' },
                { q: 'Why do you think Mr. Delgado\'s smile spread "slowly"? Use clues from the story.', o: 'Mr. Delgado reads the note and slowly realizes who wrote it — Mrs. Whitaker, the volunteer he knows. I think he smiles because it is a happy surprise that the girl who wrote the note long ago still comes to the same library.', h: 'What does Mr. Delgado figure out while he reads?' },
            ],
        },
        {
            title: 'Dinner Is Served',
            paras: [
                `"Tonight," Dad announced, tying on Mom's flowered apron, "I am cooking a fancy dinner. Your mother deserves a night off."`,
                `Mom raised one eyebrow. My brother Sam and I looked at each other. The last time Dad cooked, we ate cereal for dinner.`,
                `Dad pulled a thick cookbook off the shelf and opened it to a picture of a golden roast chicken surrounded by tiny potatoes. "How hard can it be?" he said.`,
                `For the next hour, Sam and I did our homework at the kitchen table and listened. We heard chopping. We heard Dad mutter, "Was that a teaspoon or a tablespoon?" We heard a crash and a cheerful "I'm okay!"`,
                `Then a strange smell drifted through the house. It was a little like a campfire and a little like burned toast. Dad hurried to the oven and opened the door. A gray cloud rolled out.`,
                `BEEP! BEEP! BEEP! went the smoke alarm.`,
                `Sam ran to open the windows. I grabbed a dish towel and waved it under the alarm. Mom came in from the living room, took one look at the black lump on the pan, and calmly picked up her phone.`,
                `"Hello?" she said. "I'd like to order one large mushroom pizza, please. For delivery."`,
                `Dad took off the apron and sighed. Then he laughed. "Same time next week?" he asked.`,
                `"Maybe," Mom said, patting his arm, "we'll cook it together."`,
            ],
            qs: [
                { q: 'Why does Mom raise one eyebrow in paragraph 2?', a: 'She doubts that Dad can cook a fancy dinner.', w: ['She is angry that Dad is wearing her apron.', 'She wants to cook the dinner herself.', 'She has something in her eye.'], h: 'Read the next sentences in paragraph 2. What happened the last time Dad cooked?', s: 'A raised eyebrow often means "Really?" Since Dad\'s last meal was cereal, Mom doubts this will go well.' },
                { q: 'What can you infer from "The last time Dad cooked, we ate cereal for dinner"?', a: 'Dad\'s last try at cooking did not go well.', w: ['Cereal is Dad\'s favorite dinner.', 'The family eats cereal every night.', 'Dad cooks dinner every night.'], h: 'Would a family choose cereal for dinner if the cooking had worked?', s: 'They ate cereal because whatever Dad cooked did not work out.' },
                { q: 'What happened to the chicken?', a: 'It burned.', w: ['It came out perfect.', 'The dog ate it.', 'Dad forgot to buy it.'], h: 'Look at the smell, the gray cloud and what Mom sees on the pan.', s: 'Smoke, a smell like burned toast, the smoke alarm and a "black lump" all show the chicken burned.' },
                { q: 'Why does Mom order a pizza?', a: 'The dinner is ruined and the family still needs to eat.', w: ['Mom does not like chicken.', 'Dad asked her to order pizza.', 'The pizza place was having a sale.'], h: 'What does Mom see right before she picks up the phone?', s: 'She sees the burned "black lump," so there is no dinner. Nothing in the story says she dislikes chicken.' },
                { q: 'How does Mom react to the cooking disaster?', a: 'calmly, as if she expected it', w: ['angrily, by yelling at Dad', 'fearfully, by running outside', 'sadly, by crying'], h: 'Find the word that tells how Mom picks up her phone.', s: 'She "calmly" picks up her phone and orders pizza. She even pats Dad\'s arm — no yelling or crying.' },
                { q: 'What does Mom mean when she says, "Maybe we\'ll cook it together"? What does this show about her? Use a clue.', o: 'Mom means she will help Dad next time so the dinner turns out better. This shows she is kind and patient, because instead of getting angry she "calmly" ordered pizza and patted Dad\'s arm.', c: ['Explains what Mom means', 'Names what this shows about Mom (kind, patient, helpful…)', 'Uses a clue from the story'], h: 'Look at what Mom does while she says it.' },
            ],
        },
        {
            title: 'The Grumpiest House on Cherry Lane',
            paras: [
                `Everybody on Cherry Lane agreed that Mrs. Lindqvist was the grumpiest neighbor on the block. She yelled when kids cut across her lawn. She never came to the summer block party. Her front curtains were always closed, and her porch light was never on at Halloween.`,
                `So when Zoe's soccer ball sailed over Mrs. Lindqvist's back fence, Zoe's stomach sank.`,
                `She knocked on the front door. No answer. She walked around the side of the house, peeked over the gate — and stopped.`,
                `The backyard was nothing like the front. Dozens of bird feeders hung from the branches of an apple tree. There were birdbaths, little wooden birdhouses painted in bright colors, and a hand-lettered sign: WELCOME, FRIENDS. Mrs. Lindqvist sat on a bench in the middle of it all, perfectly still, with seeds in her open palm. A chickadee landed on her fingers, grabbed a seed and zipped away.`,
                `Zoe must have made a noise, because Mrs. Lindqvist looked up. Zoe waited for the yelling.`,
                `Instead, the old woman put a finger to her lips and patted the bench beside her. Zoe tiptoed in and sat down. Mrs. Lindqvist poured a few seeds into Zoe's hand and gently showed her how to hold it flat.`,
                `They sat for a long time without saying a word. Then a tiny bird with a black cap landed on Zoe's palm. She felt its feet, light as raindrops.`,
                `When Zoe finally left — holding her soccer ball — Mrs. Lindqvist said, "Come back Saturday. The cardinals come early."`,
                `Zoe smiled all the way home.`,
            ],
            qs: [
                { q: 'Why does Zoe\'s "stomach sink" when the ball goes over the fence?', a: 'She is worried that Mrs. Lindqvist will be angry.', w: ['She is very hungry.', 'She thinks she kicked the ball too softly.', 'She wants to leave the ball there.'], h: 'What does paragraph 1 say Mrs. Lindqvist does when kids come onto her lawn?', s: 'Mrs. Lindqvist is known for yelling at kids, so Zoe feels a sinking, worried feeling.' },
                { q: 'What does the backyard show about Mrs. Lindqvist?', a: 'She loves birds and spends a lot of time caring for them.', w: ['She does not like animals.', 'She is getting ready for a big party.', 'She is too busy to go outside.'], h: 'Look at everything in the backyard in paragraph 4.', s: 'Dozens of feeders, birdbaths, painted birdhouses and a bird eating from her hand show she loves and cares for birds.' },
                { q: 'Why does Mrs. Lindqvist put a finger to her lips?', a: 'She does not want any noise to scare the birds away.', w: ['She is angry at Zoe.', 'She has a sore throat.', 'She wants Zoe to leave quickly.'], h: 'What was Mrs. Lindqvist doing when Zoe arrived? What do birds do when they hear a noise?', s: '"Shh" keeps things quiet so the birds keep coming. She is not angry — she invites Zoe to sit.' },
                { q: 'Which sentence best shows that Mrs. Lindqvist is kinder than her neighbors think?', a: '"Mrs. Lindqvist poured a few seeds into Zoe\'s hand and gently showed her how to hold it flat."', w: ['"She yelled when kids cut across her lawn."', '"Her front curtains were always closed."', '"She never came to the summer block party."'], h: 'Three choices show why people THINK she is grumpy. Which one shows something different?', s: 'Gently sharing seeds and teaching Zoe is kind. The other three are the reasons neighbors think she is grumpy.' },
                { q: 'How does Zoe\'s view of Mrs. Lindqvist change?', a: 'She goes from fearing her to liking her.', w: ['She goes from liking her to fearing her.', 'She still thinks Mrs. Lindqvist is the grumpiest neighbor.', 'She decides never to play soccer again.'], h: 'Compare paragraph 2 with the last paragraph.', s: 'At first her stomach sinks with worry; at the end she "smiled all the way home."' },
                { q: 'Do you think Zoe will go back on Saturday? Explain using clues from the story.', o: 'Yes. Zoe loved having the bird land in her hand — its feet felt "light as raindrops" — and she "smiled all the way home." Mrs. Lindqvist invited her to see the cardinals, so Zoe will most likely go back.', c: ['Gives a clear yes or no', 'Uses at least one clue from the story', 'Explains how the clue supports the answer'], h: 'How does Zoe feel at the end, and what did Mrs. Lindqvist invite her to?' },
            ],
        },
        {
            title: 'Guess Who (a poem)',
            poem: [
                ['I have no hands, but I can push', 'the swing set when it\'s still.', 'I have no feet, but I can race', 'right up and over the hill.'],
                ['I hum through cracks beneath the door,', 'I whistle down the flue.', 'I tug the kites up toward the clouds', 'and steal the cap right off of you.'],
                ['You cannot see me, not at all,', 'yet you can see the things I do:', 'the bending grass, the dancing leaves,', 'the laundry flapping, dry and new.'],
                ['On summer days you thank me', 'when I cool your sunburned face.', 'In winter, though, you grumble', 'as I chase you every place.'],
            ],
            qs: [
                { q: 'Who or what is the speaker of the poem?', a: 'the wind', w: ['the sun', 'a bird', 'the rain'], h: 'What can push swings, fly kites, bend grass and flap laundry, but cannot be seen?', s: 'The wind is invisible, but it pushes, whistles, lifts kites and makes leaves "dance."' },
                { q: 'Which line is the best clue to who the speaker is?', a: '"I tug the kites up toward the clouds"', w: ['"I have no hands, but I can push"', '"You cannot see me, not at all,"', '"On summer days you thank me"'], h: 'Pick the line that describes something only one thing in nature can do.', s: 'Lifting kites is a job only the wind does. Many things have no hands or cannot be seen, so those lines are weaker clues.' },
                { q: 'What does "steal the cap right off of you" really mean?', a: 'The wind blows your cap off your head.', w: ['A thief takes your cap on purpose.', 'You lose your cap at the store.', 'The sun makes you take off your cap.'], h: 'The speaker is not a person. How could it take a cap?', s: 'The poem pretends the wind is a thief; really, a strong gust blows the cap away.' },
                { q: 'Why do people "thank" the speaker on summer days?', a: 'A breeze cools them off when it is hot.', w: ['It brings snow to play in.', 'It makes the days longer.', 'It waters the garden.'], h: 'Read the last stanza. What does it do to your sunburned face?', s: 'On a hot day, a breeze cools a warm, sunburned face.' },
                { q: 'Why do people "grumble" at the speaker in winter?', a: 'Cold wind makes them feel even colder.', w: ['It makes the day too hot.', 'It stops blowing completely.', 'It makes the leaves turn green.'], h: 'How does a wind feel on a winter day?', s: 'In winter the wind is icy and seems to "chase" you everywhere, so people complain.' },
                { q: 'Name two things the speaker does that you could see or feel. Explain how they helped you guess the speaker.', o: 'The speaker makes the grass bend and the laundry flap, and it cools your face on a hot day. I know that wind moves things and that you can feel a breeze even though you cannot see it, so the speaker must be the wind.', c: ['Names two actions from the poem', 'Explains what you know about those actions', 'Names the speaker'], h: 'Look at the third stanza.' },
            ],
        },
        {
            title: 'The Long Way Home',
            paras: [
                `Every day after school, Mateo turned left at the corner of Birch Street, even though their apartment was to the right. "I'm taking the long way," he told his little sister, Rosa. "You go ahead." Rosa noticed that he always had a newspaper rolled up under his arm.`,
                `On Thursday, Rosa decided to follow him. She stayed half a block behind, ducking behind mailboxes like a spy in a movie.`,
                `Mateo stopped at a small yellow house with a sagging porch. An old man sat in a rocking chair with a blanket over his knees. A white cane leaned against the railing, and his glasses were as thick as the bottoms of glass jars.`,
                `"Right on time," the man said, turning his face toward the sound of Mateo's sneakers on the steps. "What's the news today, young man?"`,
                `Mateo unrolled the newspaper and sat on the top step. He read the baseball scores first, and the old man slapped his knee when he heard that the Tigers had won. Then Mateo read about the new playground on Elm Street and the weather for the weekend.`,
                `Rosa crept closer. On a little table beside the rocking chair sat a big magnifying glass and a pile of letters that had never been opened.`,
                `When Mateo finished, the old man reached into his pocket and held out a peppermint. "Same time tomorrow, Mr. Kowalski," Mateo said.`,
                `On the walk home, Rosa fell into step beside her brother. He looked surprised, then a little embarrassed. "Don't tell anybody, okay?" he said.`,
                `Rosa thought about the pile of letters. "Can I come tomorrow?" she asked. "I'm a really good reader too."`,
            ],
            qs: [
                { q: 'Why does Mateo read the newspaper to Mr. Kowalski?', a: 'Mr. Kowalski cannot see well enough to read it himself.', w: ['Mr. Kowalski is too busy to read.', 'Mateo is paid to deliver newspapers.', 'Mr. Kowalski does not like baseball.'], h: 'Look at the clues in paragraphs 3 and 6: the cane, the glasses and the magnifying glass.', s: 'A white cane, very thick glasses and a big magnifying glass are clues that his eyesight is very poor. He slaps his knee about the Tigers, so he does like baseball.' },
                { q: 'What does Mr. Kowalski\'s greeting, "Right on time," tell you?', a: 'Mateo visits him at the same time every day.', w: ['Mateo is late today.', 'This is Mateo\'s first visit.', 'Mr. Kowalski is holding a clock.'], h: 'You can only be "right on time" for something that is expected. Also look at paragraph 1 and paragraph 7.', s: '"Right on time," "every day after school" and "Same time tomorrow" show the visits are a daily routine.' },
                { q: 'How does Mr. Kowalski know that Mateo has arrived?', a: 'He hears Mateo\'s footsteps on the steps.', w: ['He sees Mateo coming down the street.', 'Rosa calls out to him.', 'Mateo rings the doorbell.'], h: 'Reread paragraph 4. What does he turn his face toward?', s: 'He turns toward "the sound of Mateo\'s sneakers," so he uses his ears, not his eyes.' },
                { q: 'Why does Mr. Kowalski most likely have a pile of unopened letters?', a: 'He cannot read them without help.', w: ['He does not like getting mail.', 'The letters belong to Mateo.', 'He already knows what they say.'], h: 'Think about his eyesight. What would happen to letters he cannot read?', s: 'Someone who can barely see cannot read his mail, so the letters pile up until someone helps.' },
                { q: 'Why does Mateo look embarrassed and ask Rosa not to tell anybody?', a: 'He does not want to make a big deal about helping.', w: ['He is doing something he is not allowed to do.', 'He is afraid of Mr. Kowalski.', 'He wants Rosa to get in trouble.'], h: 'Is Mateo doing something bad? Think about how some people feel when others notice their good deeds.', s: 'Mateo is doing something kind, not something wrong, and he clearly likes Mr. Kowalski. Some people feel shy when others find out about the good things they do.' },
                { q: 'Why does Rosa think about the pile of letters before asking to come tomorrow? Use clues from the story.', o: 'Rosa realizes that Mr. Kowalski cannot read his letters because his eyes are so weak. She wants to help too, so she offers to come and read the letters to him. That is why she says, "I\'m a really good reader too."', h: 'What could Rosa read to Mr. Kowalski while Mateo reads the newspaper?' },
            ],
        },
        {
            title: 'Counting Days',
            paras: [
                `On the first night of summer camp, the cabin was full of giggles and flashlight beams. Lucy laughed along with everyone else. But after lights-out, she pulled her sleeping bag over her head and pressed her nose into an old gray sweatshirt. It still smelled like the laundry soap at home.`,
                `In the morning, Lucy ate only two bites of her pancakes. At the lake, she sat on the dock with her knees pulled up to her chin while the other girls splashed. At mail call, she watched the counselor's hands closely. When her name wasn't called, she looked away quickly.`,
                `That night Lucy drew a calendar on the back of her camp map. She made twelve boxes. Then she put a big X through the first one.`,
                `"What's that?" asked Rina from the top bunk. Rina had been coming to Camp Pinecone for three summers. She knew every trail and every campfire song.`,
                `Lucy shoved the paper under her pillow. "Nothing."`,
                `Rina climbed down and sat on the edge of Lucy's bunk. "My first year, I made one of those too," she said quietly. "Fourteen boxes. I cried every night until the fourth night."`,
                `Lucy stared at her. "What happened on the fourth night?"`,
                `"Canoe races," Rina said with a grin. "My canoe tipped over, and I laughed so hard I forgot to be sad. Tomorrow is canoe day, you know. Want to be my partner?"`,
                `Lucy hesitated. Then she nodded.`,
                `The next evening, Lucy came back to the cabin dripping wet, with lake weeds in her hair. She flopped onto her bunk, still laughing. It wasn't until she was almost asleep that she remembered she had forgotten to cross off a box.`,
            ],
            qs: [
                { q: 'How does Lucy feel during her first night and day at camp?', a: 'homesick', w: ['bored', 'angry', 'proud'], h: 'Look at what she holds at night and what she hopes for at mail call.', s: 'Hugging a sweatshirt that smells like home, hardly eating and hoping for a letter all show she misses home.' },
                { q: 'Why does Lucy press her nose into the old sweatshirt?', a: 'Its smell reminds her of home.', w: ['She wants to stay warm.', 'She is hiding it from Rina.', 'It is the only clean shirt she has.'], h: 'Reread the last sentence of paragraph 1.', s: 'The author points out that it "still smelled like the laundry soap at home," so the smell comforts her because it reminds her of home.' },
                { q: 'What are the twelve boxes most likely for?', a: 'counting the days until she goes home', w: ['planning which trails to hike', 'keeping score in a game', 'listing the friends she has made'], h: 'She crosses off one box each night. What is she waiting for?', s: 'A box for each day of camp, crossed off one at a time, is a way to count down the days until she can go home.' },
                { q: 'Why does Lucy look away quickly at mail call?', a: 'She is disappointed and does not want others to see.', w: ['She is glad she did not get any mail.', 'She is looking for Rina.', 'She did not hear the counselor.'], h: 'She watched the counselor\'s hands closely. What was she hoping for?', s: 'She was hoping for a letter from home. When none came, she looked away to hide her disappointment.' },
                { q: 'What can you infer about Rina?', a: 'She understands how Lucy feels because she once felt the same way.', w: ['She has never been homesick.', 'She wants Lucy to stay in the cabin.', 'She is new to camp this year.'], h: 'Reread paragraph 6. What did Rina do her first year?', s: 'Rina made her own countdown calendar and cried every night at first, so she knows exactly what Lucy is going through. She has been coming for three summers, so she is not new.' },
                { q: 'Why did Lucy forget to cross off a box? What does this show about how she has changed? Use clues from the story.', o: 'Lucy forgot because she was busy having fun. She came back from canoe day dripping wet and "still laughing." This shows she is not so homesick anymore — she was too happy to count the days until she could go home.', c: ['Explains why she forgot', 'Tells how Lucy has changed', 'Uses a clue from the end of the story'], h: 'Compare how Lucy acts in paragraph 2 with how she acts in the last paragraph.' },
            ],
        },
    ];

    // ── Nonfiction passages (level 3) ──
    const ARTICLE = [
        {
            title: 'Ships of the Desert',
            paras: [
                `For thousands of years, people have crossed the world's great deserts with the help of one animal: the camel. Travelers have called camels "the ships of the desert," and it is easy to see why.`,
                `A camel's hump is not filled with water, as many people believe. It is filled with fat. When food is hard to find, a camel's body can use this fat for energy. A camel that has gone a long time without much food has a hump that is small and floppy.`,
                `Camels are also experts at saving water. They can go a week or more without drinking. When they do find water, a very thirsty camel can gulp down about 30 gallons in just a few minutes.`,
                `A camel's body is built for sand and sun. It has two rows of long eyelashes and can close its nostrils almost all the way. Its wide, padded feet spread out with each step, a little like snowshoes. Tough, thick pads on its knees let it kneel down on burning-hot sand.`,
                `Even today, in some parts of Africa and Asia, families use camels to carry goods, to give milk, and to travel across land where there are no roads.`,
            ],
            qs: [
                { q: 'Why are camels called "the ships of the desert"?', a: 'They carry people and goods across the desert, the way ships carry them across the sea.', w: ['They are good swimmers.', 'Their bodies are shaped like boats.', 'They live near the ocean.'], h: 'What does a ship do? What do camels do for travelers in paragraphs 1 and 5?', s: 'Ships carry people and cargo across water; camels carry people and goods across the "sea" of sand.' },
                { q: 'How do the long eyelashes and closing nostrils most likely help a camel?', a: 'They keep blowing sand out of its eyes and nose.', w: ['They help it see in the dark.', 'They help it smell water far away.', 'They keep it warm at night.'], h: 'The author doesn\'t say. Think: what is the desert full of, and what happens on a windy day?', s: 'Deserts have blowing sand. Long lashes and closing nostrils block it. Closing your nostrils would not help you smell anything.' },
                { q: 'A camel has a small, floppy hump. What can you conclude?', a: 'It has not had much food for a while.', w: ['It just drank a lot of water.', 'It is very well fed.', 'It has stored extra fat.'], h: 'Reread the end of paragraph 2. What is the hump made of?', s: 'The hump stores fat. When the camel uses the fat because food is scarce, the hump shrinks and flops.' },
                { q: 'Why would feet that spread out "like snowshoes" help a camel?', a: 'They keep it from sinking into soft sand.', w: ['They help it run on ice.', 'They help it swim across rivers.', 'They help it climb trees.'], h: 'What do snowshoes do for a person walking on deep snow?', s: 'Snowshoes spread out a person\'s weight so they don\'t sink. Wide camel feet do the same on soft sand.' },
                { q: 'Based on paragraph 5, what can you infer about the places where families still travel by camel?', a: 'Cars and trucks cannot easily travel there.', w: ['They are big cities with many highways.', 'They have no deserts at all.', 'It rains there almost every day.'], h: 'The paragraph says there are no ____ in those places.', s: 'Without roads, cars and trucks have a hard time, so camels are still the best way to carry things.' },
                { q: 'The author says a camel\'s body is "built for sand and sun." Give two details that support this and explain how each one helps.', o: 'First, its thick knee pads let it kneel on burning-hot sand without getting hurt. Second, it can go a week or more without drinking, so it can cross dry places where water is hard to find. Its wide feet also keep it from sinking in sand.', c: ['Gives two details from the article', 'Explains how each detail helps the camel', 'Uses complete sentences'], h: 'Look at paragraphs 3 and 4.' },
            ],
        },
        {
            title: 'Always Busy: The Sea Otter',
            paras: [
                `Floating on its back in the cold waters of the northern Pacific Ocean, a sea otter looks as if it is relaxing in a pool. But a sea otter is almost always busy.`,
                `Unlike seals and whales, sea otters have no thick layer of blubber (fat) to keep them warm. Instead, they have the thickest fur of any animal on Earth — up to a million hairs in a single square inch. Sea otters spend hours every day grooming. They comb their fur with their paws and blow air into it. The tiny trapped air bubbles keep the icy water away from their skin.`,
                `Sea otters also need to eat a lot. An otter can eat about one-fourth of its body weight in food every day. It dives to the sea floor to grab crabs, clams and sea urchins. Some otters bring up a flat rock, too. Floating on its back, the otter rests the rock on its chest and bangs a clam against it until the shell cracks open.`,
                `When it is time to sleep, an otter often wraps itself in long strands of kelp, a giant seaweed that grows up from the sea floor. Groups of otters sometimes float together in a group called a raft. Mothers hold their pups on their bellies.`,
            ],
            qs: [
                { q: 'Why do sea otters spend so much time grooming?', a: 'Clean, fluffy fur traps air that keeps them warm, since they have no blubber.', w: ['They want to look nice for other otters.', 'Grooming helps them find food.', 'Their fur is very thin.'], h: 'Read paragraph 2. What keeps seals warm, and what keeps otters warm instead?', s: 'Otters have no blubber, so their fur — full of trapped air — is their only protection from the cold.' },
                { q: 'Why might an otter wrap itself in kelp while it sleeps?', a: 'to keep from floating away while it sleeps', w: ['to keep its fur dry', 'to find clams in the dark', 'to build a nest on land'], h: 'Kelp grows up from the sea floor. What would happen to a sleeping otter floating on the waves?', s: 'Kelp is anchored to the sea floor, so holding onto it keeps a sleeping otter from drifting off. Kelp is wet, so it cannot keep fur dry.' },
                { q: 'Why do you think a sea otter needs to eat so much?', a: 'Staying warm in cold water uses up a lot of energy.', w: ['Otters are bigger than whales.', 'Otters only eat once a week.', 'Otters share all their food with seals.'], h: 'The author does not say why. Think about where otters live and what keeps them warm.', s: 'Bodies burn food to make heat. An animal in icy water without blubber needs lots of food for energy.' },
                { q: 'What does an otter\'s use of a rock show?', a: 'Otters can use tools to solve a problem.', w: ['Otters eat rocks.', 'Otters cannot dive.', 'Otters do not like clams.'], h: 'What problem does the rock help the otter solve?', s: 'The otter uses the rock to crack a hard shell — that is using a tool.' },
                { q: 'Which detail best supports the idea that a sea otter is "almost always busy"?', a: 'Sea otters spend hours every day grooming.', w: ['Sea otters live in the northern Pacific Ocean.', 'Kelp is a giant seaweed.', 'Groups of otters are called rafts.'], h: 'Which choice describes something the otter DOES for a long time?', s: 'Hours of grooming each day (plus diving for lots of food) shows how busy otters are. The other choices are facts but not about being busy.' },
                { q: 'What do you think would happen to a sea otter whose fur got covered in oil? Use clues from the article.', o: 'The otter would probably get dangerously cold. The article says otters stay warm only because their clean fur traps air bubbles that keep the icy water away from their skin. Oily fur would clump together and could not trap air, so cold water would reach its skin.', h: 'Reread how the fur keeps an otter warm.' },
            ],
        },
        {
            title: 'The Pony Express',
            paras: [
                `In 1860, sending a letter from Missouri to California could take weeks or even months. Letters traveled by stagecoach or by ship. Then a company came up with a daring idea: the Pony Express.`,
                `The plan was simple but tough. Riders would carry the mail on fast horses across almost 2,000 miles of prairie, mountains and desert. Every 10 to 15 miles, a rider reached a station, jumped onto a fresh horse and galloped off again. After about 75 to 100 miles, a new rider took over. The mail moved day and night, in sun, rain and snow.`,
                `Riders had to be small and light. The mail was carried in a leather cover called a mochila that fit over the saddle, so it could be switched to a new horse in seconds.`,
                `With the Pony Express, a letter could cross the country in about ten days. People were amazed.`,
                `But in October 1861, workers finished the first telegraph line across the country. A telegraph sends messages along a wire as electric signals. Just two days later, the Pony Express announced it was closing. It had lasted only about a year and a half.`,
            ],
            qs: [
                { q: 'Why did riders switch to a fresh horse every 10 to 15 miles?', a: 'so the horses would not get too tired and the mail could keep moving fast', w: ['because the horses were afraid of the desert', 'so the riders could get new saddles', 'because the horses kept getting lost'], h: 'What happens to a horse that gallops for a long time?', s: 'A galloping horse tires quickly. Fresh horses kept the mail moving at top speed.' },
                { q: 'Why did riders most likely need to be small and light?', a: 'A lighter load lets a horse run faster and longer.', w: ['Small riders were better at reading maps.', 'Mochilas only came in small sizes.', 'Big riders were not allowed to ride at night.'], h: 'Think about carrying a heavy backpack while running.', s: 'The less weight a horse carries, the faster and farther it can run.' },
                { q: 'What can you infer about the riders\' job?', a: 'It was hard and sometimes dangerous.', w: ['It was easy and relaxing.', 'Riders worked only on sunny days.', 'Riders carried the mail by ship.'], h: 'Reread paragraph 2. Where did they ride, and when?', s: 'They rode across mountains and deserts, day and night, in rain and snow — a hard, risky job.' },
                { q: 'Why did people find a ten-day delivery "amazing"?', a: 'Before, a letter took weeks or even months.', w: ['Letters were free to send.', 'Riders were famous movie stars.', 'It was slower than a stagecoach.'], h: 'Compare paragraph 4 with paragraph 1.', s: 'Ten days was much faster than the weeks or months a letter used to take.' },
                { q: 'Why did the Pony Express most likely close?', a: 'The telegraph could send messages much faster than horses.', w: ['Riders refused to ride in the snow.', 'People stopped writing letters.', 'The company ran out of horses.'], h: 'What was finished just two days before the Pony Express closed? How fast are electric signals?', s: 'The article does not say "because," but the timing is the clue: once a telegraph could send a message in minutes, ten days by horse was too slow.' },
                { q: 'What does the story of the Pony Express suggest about what can happen when a faster invention comes along? Use evidence from the article.', o: 'It suggests that an older, slower way of doing things can be replaced very quickly. The Pony Express amazed people with ten-day delivery, but the telegraph sent messages in minutes, and the Pony Express closed just two days after the telegraph line was finished.', c: ['States what happens to the older way', 'Uses at least one fact from the article (dates, speed…)', 'Explains how the evidence supports the idea'], h: 'Reread paragraph 5. How long after the telegraph did the Pony Express close?' },
            ],
        },
        {
            title: 'The Dance of the Honeybees',
            paras: [
                `A honeybee that finds a good patch of flowers has a problem: how can it tell the other bees in its hive where the flowers are? Bees cannot talk or draw maps. Instead, they dance.`,
                `The bee returns to the hive and walks in a figure-eight pattern on the honeycomb. In the middle of each figure eight, it walks in a straight line while shaking its body from side to side. Scientists call this the waggle dance.`,
                `The dance is full of information. The direction of the straight "waggle run" shows which way to fly, compared with the position of the sun. The length of the waggle run shows how far away the flowers are: a longer waggle means a longer trip. The other bees crowd close, touching the dancer with their antennae and smelling the scent of the flowers on its body.`,
                `If the flowers are very close to the hive, bees do a simpler "round dance" instead, circling one way and then the other.`,
                `A scientist named Karl von Frisch spent years watching bees in hives with glass walls to crack the code of the dance. In 1973 he shared a Nobel Prize, one of the world's highest science awards, for his work.`,
            ],
            qs: [
                { q: 'Why do the other bees smell the dancing bee?', a: 'to learn what kind of flowers to look for', w: ['to clean the dancer', 'to tell the dancer to stop', 'to find out how old the dancer is'], h: 'What does the dancer have on its body after visiting flowers?', s: 'The dancer carries the scent of the flowers, so the other bees know which flowers to search for when they arrive.' },
                { q: 'Bee A does a long waggle run. Bee B does a short one. What can you infer?', a: 'Bee A found flowers that are farther away.', w: ['Bee A found flowers that are closer.', 'Bee B found more flowers.', 'Bee A is more tired than Bee B.'], h: 'Reread the sentence in paragraph 3 about the length of the waggle run.', s: 'A longer waggle means a longer trip, so Bee A\'s flowers are farther from the hive.' },
                { q: 'A bee comes home and does a round dance. What can you conclude?', a: 'It found flowers very close to the hive.', w: ['It found flowers very far away.', 'It did not find any flowers.', 'It is lost.'], h: 'Read paragraph 4.', s: 'Bees use the simpler round dance when the flowers are very close.' },
                { q: 'Why did von Frisch watch bees in hives with glass walls?', a: 'so he could see the dances inside the hive', w: ['so the bees could see outside', 'to keep the bees warm', 'to help the bees make honey faster'], h: 'Where do bees dance? Could you see it through a wooden wall?', s: 'The dance happens inside the hive on the honeycomb, so glass walls let him watch it.' },
                { q: 'What does von Frisch\'s Nobel Prize suggest about his discovery?', a: 'Scientists thought it was very important.', w: ['It was easy and quick to figure out.', 'The bees gave him the prize.', 'It was not true.'], h: 'The article calls it "one of the world\'s highest science awards." He also spent years on it.', s: 'Top prizes go to work that matters a lot. He studied bees for years — it was not quick or easy.' },
                { q: 'How does the waggle dance help the whole hive, not just the dancer? Explain using details.', o: 'The dance lets one bee share its discovery with many others. Because the dance shows the direction and distance and the bees can smell the flowers, lots of bees can fly straight to the food. That way the hive collects more nectar faster, so the whole colony has more food.', c: ['Explains that information is shared', 'Uses at least one detail about the dance', 'Tells how the hive benefits'], h: 'If only the first bee knew where the flowers were, how much food could it bring back alone?' },
            ],
        },
        {
            title: 'Fathers on the Ice',
            paras: [
                `Antarctica in winter is the coldest place on Earth. Temperatures can fall below minus 40 degrees, and winds can howl at more than 100 miles per hour. Almost every animal leaves. But emperor penguins stay — and the fathers have a very important job.`,
                `After a female emperor penguin lays her single egg, she carefully passes it to her mate. Then she walks across the ice to the sea to feed. She will be gone for about two months.`,
                `The father balances the egg on top of his feet and covers it with a warm fold of feathered skin called a brood pouch. For those two months, through the darkest part of winter, he does not eat at all.`,
                `To survive, the fathers crowd together in a huddle of hundreds or even thousands of birds. Inside the huddle, it is much warmer than in the open wind. The huddle slowly shuffles, so the penguins on the cold outside edge take turns moving into the warm middle.`,
                `By the time the chick hatches, the father may have lost almost half his body weight. Soon after, the mother returns with a belly full of fish, and the hungry father can finally walk to the sea to eat.`,
            ],
            qs: [
                { q: 'Why does the father keep the egg on his feet instead of setting it on the ice?', a: 'The ice is so cold that the egg would freeze.', w: ['The egg likes to see over the snow.', 'The egg is too heavy to put down.', 'The mother would not be able to find it.'], h: 'Reread how cold Antarctica gets. What would happen to an egg sitting on ice?', s: 'At minus 40 degrees, an egg on bare ice would freeze. His feet and brood pouch keep it warm.' },
                { q: 'Why doesn\'t the father eat for two months?', a: 'He cannot leave the egg to go to the sea for food.', w: ['He is never hungry in winter.', 'There are no fish in the sea in winter.', 'The mother eats his food.'], h: 'Where is the food? Where is the father, and what is on his feet?', s: 'The food is in the sea, far away. If he left, the egg would freeze, so he stays and goes hungry.' },
                { q: 'Why do the penguins take turns on the outside of the huddle?', a: 'so no penguin has to stay in the cold wind for too long', w: ['because the outside is the warmest spot', 'to watch for fish', 'because they are racing each other'], h: 'Paragraph 4 says where it is warmer. Who gets the coldest spot?', s: 'The middle is warm and the edge is cold. Shuffling shares the warm spot so every father survives.' },
                { q: 'How can a father survive two months without eating?', a: 'His body uses up its stored fat.', w: ['He eats snow for energy.', 'The egg feeds him.', 'He grows bigger feathers.'], h: 'Paragraph 5 says what happens to his weight.', s: 'Losing almost half his body weight shows that his body used its stored fat for energy.' },
                { q: 'Which detail best supports the idea that the fathers have "a very important job"?', a: 'For about two months he does not eat at all while keeping the egg warm.', w: ['Temperatures can fall below minus 40 degrees.', 'Almost every animal leaves Antarctica.', 'The mother walks to the sea to feed.'], h: 'Choose the detail about what the father DOES.', s: 'Going without food for two months to protect the egg shows how hard and important his job is. The other details are not about the father\'s job.' },
                { q: 'Why do you think the mother comes back with "a belly full of fish"? Use what you know and clues from the article.', o: 'I think she brings food for the new chick. The chick has just hatched and the father has not eaten in two months, so he has nothing to feed it. Birds often feed their babies food from their own bellies, so the mother returns full of fish to feed the chick.', h: 'Who has just hatched and needs food? Can the father feed it?' },
            ],
        },
        {
            title: 'The Mystery of the Sliding Rocks',
            paras: [
                `In a dry lake bed in Death Valley, California, there is a mystery that puzzled scientists for decades. Rocks — some heavier than a grown-up person — sit at the ends of long, curving trails in the flat, cracked mud. The trails show that the rocks have moved, sometimes hundreds of feet. But nobody had ever seen them move.`,
                `People had many ideas. Some guessed that strong winds blew the rocks along. But many rocks were too heavy for wind alone. Some guessed that people moved the rocks as a prank. But there were never any footprints near the trails.`,
                `In 2013 and 2014, a team of scientists set up a weather station and cameras and attached GPS trackers to some rocks. Then they waited. In winter, rain made a shallow pond on the lake bed. On cold nights, the top of the pond froze into a thin sheet of ice. On sunny mornings, the ice began to melt and break into large, thin panels. A light wind pushed the floating panels, and the panels pushed the rocks slowly across the soft mud underneath.`,
                `The rocks crept along at only a few inches per second. A person standing nearby might not even notice. When the water dried up, the trails were left behind in the mud like signatures.`,
            ],
            qs: [
                { q: 'Why had nobody ever seen the rocks move?', a: 'They move slowly and only when there is water, ice and wind together.', w: ['They only move when people are watching.', 'The rocks are too small to see.', 'Scientists never visited the lake bed.'], h: 'What three things are needed (paragraph 3)? How fast do the rocks go (paragraph 4)?', s: 'The rocks move only during rare winter conditions and very slowly, so it was easy to miss.' },
                { q: 'Why did the lack of footprints matter?', a: 'It showed that people probably did not move the rocks.', w: ['It proved that wind moved the rocks.', 'It showed that the rocks were very light.', 'It proved there was ice on the lake.'], h: 'Which idea in paragraph 2 do footprints test?', s: 'People pushing rocks would leave footprints in mud. No footprints = the prank idea is unlikely. It does not prove the wind idea.' },
                { q: 'What would most likely happen in a winter with no rain?', a: 'The rocks would probably not move.', w: ['The rocks would move faster.', 'The rocks would roll uphill.', 'New trails would appear every day.'], h: 'Rain makes the pond. What is the pond needed for?', s: 'No rain means no pond, no ice panels and soft mud, so nothing would push the rocks.' },
                { q: 'Why did the scientists use cameras and GPS trackers?', a: 'to collect evidence of how and when the rocks moved', w: ['to take photos for tourists', 'to stop the rocks from moving', 'to find water under the mud'], h: 'Before this study, people only had guesses. What did the scientists want instead?', s: 'Cameras and trackers record exactly when and how the rocks move, so scientists could prove the answer instead of guessing.' },
                { q: 'The trails are "like signatures." What does the author mean?', a: 'Each trail shows the path its own rock took, like a name it left behind.', w: ['The rocks write real words in the mud.', 'Visitors sign their names on the rocks.', 'The trails are hard to read.'], h: 'A signature is a mark that shows who was there. Who "signed" each trail?', s: 'Like a signature, each trail is a mark left by one rock, showing it was there and where it went.' },
                { q: 'The article says wind alone could not move the heavy rocks. Explain what else was needed and why.', o: 'Water and ice were also needed. Rain made a shallow pond, and thin sheets of ice formed on top. The wind pushed the big, floating ice panels, and the ice pushed the rocks across the slippery, soft mud. The ice gave the wind a big surface to push against.', c: ['Names water/ice (and soft mud) as what was needed', 'Explains the steps in order', 'Uses details from paragraph 3'], h: 'Reread paragraph 3 step by step.' },
            ],
        },
        {
            title: 'Giant of the Desert: The Saguaro',
            paras: [
                `The saguaro (suh-WAH-roh) cactus of the Sonoran Desert in Arizona and Mexico can grow as tall as a four-story building and live for more than 150 years. In a place where rain may fall only a few times a year, how does it survive?`,
                `The saguaro's roots are the first part of the answer. Most of them lie only a few inches below the ground, but they spread out in a wide circle, sometimes as far as the cactus is tall. When rain falls, the roots soak up water fast, before the hot sun can dry it up.`,
                `The stem of a saguaro is pleated, like the folds of an accordion. After a big rain, the pleats spread apart as the cactus swells with water. A large saguaro can store hundreds of gallons. In dry months, the pleats slowly squeeze back together.`,
                `The saguaro's sharp spines protect the water inside from thirsty animals. The spines also make a little shade on the cactus's skin.`,
                `Even so, many animals depend on saguaros. Gila woodpeckers peck holes in the stems to make nests. When the woodpeckers move out, elf owls and other birds move in. In late spring, the saguaro's white flowers feed bats, bees and birds.`,
            ],
            qs: [
                { q: 'You see a saguaro whose pleats are spread far apart. What can you infer?', a: 'It rained recently, and the cactus is full of water.', w: ['It has not rained in many months.', 'The cactus is very young.', 'An animal has drunk its water.'], h: 'Reread paragraph 3. When do the pleats spread apart?', s: 'The pleats spread apart as the cactus swells with water after a big rain.' },
                { q: 'Why would thirsty animals want to get inside a saguaro?', a: 'It stores a lot of water.', w: ['It is cool and dark inside.', 'It is soft and easy to chew.', 'It is full of seeds all year.'], h: 'What does a saguaro store in its stem?', s: 'A big saguaro holds hundreds of gallons — a treasure in a dry desert. That is why it needs spines.' },
                { q: 'What can you infer about elf owls?', a: 'They nest in holes that other birds have made.', w: ['They build nests on the ground.', 'They chase woodpeckers away.', 'They eat saguaro spines.'], h: 'When do the elf owls move in, according to paragraph 5?', s: 'Elf owls move in "when the woodpeckers move out," so they use old woodpecker holes instead of making their own.' },
                { q: 'What would most likely happen to some desert animals if a large saguaro were cut down?', a: 'They would lose a place to nest and a source of food.', w: ['They would have more water to drink.', 'Nothing would change for them.', 'More rain would fall on the desert.'], h: 'Reread paragraph 5. Which animals use the saguaro, and how?', s: 'Woodpeckers and owls nest in saguaros, and bats, bees and birds feed on its flowers.' },
                { q: 'What is the main conclusion the author wants readers to draw?', a: 'The saguaro has special features that help it live with very little water.', w: ['Saguaros need a lot of rain to grow.', 'Saguaros are dangerous to people.', 'Saguaros grow very quickly.'], h: 'Look at the question at the end of paragraph 1. The rest of the article answers it.', s: 'The article answers "how does it survive?" with its roots, pleats and spines. It needs little rain and grows slowly over 150 years.' },
                { q: 'Explain how two parts of the saguaro work together to help it survive a long dry season.', o: 'The wide, shallow roots quickly soak up rain before the sun dries it, and the pleated stem swells to store hundreds of gallons of that water. Then the spines protect the stored water from thirsty animals, so the cactus can use it slowly during the dry months.', c: ['Names two parts (roots, pleats/stem, spines)', 'Explains what each part does', 'Shows how they work together'], h: 'Which part collects the water? Which part stores it?' },
            ],
        },
        {
            title: 'What Owls Leave Behind',
            paras: [
                `Owls have an unusual way of eating. Most owls swallow small animals, such as mice and voles, whole or in large chunks. They cannot chew — owls do not have teeth.`,
                `The owl's stomach digests the soft parts of its meal. But bones, fur and feathers cannot be digested. They are squeezed together inside the owl into a tight little bundle. Several hours later, the owl coughs it up. This bundle is called a pellet.`,
                `Scientists love owl pellets. By gently pulling a pellet apart with tweezers, they can find tiny skulls, jawbones and leg bones. Each skull belongs to one animal the owl ate. By matching the bones to charts, scientists can tell which small animals live in an area and how many the owl caught.`,
                `Owl pellets are often found piled up under a tree or on the floor of an old barn. Farmers are usually glad to find them.`,
                `Many classrooms study owl pellets that have been cleaned and heated to kill germs. Students wear gloves and use tweezers, and they often find two or three tiny skulls in a single pellet.`,
            ],
            qs: [
                { q: 'You find a pile of owl pellets under a tall tree. What can you infer?', a: 'An owl probably rests in that tree often.', w: ['A mouse lives in the tree.', 'The tree is dying.', 'Someone dumped them there.'], h: 'Where does an owl cough up pellets? A pile means it happened many times.', s: 'An owl coughs up pellets where it perches, so a pile shows an owl comes back to that tree again and again.' },
                { q: 'Why are farmers usually glad to find owl pellets?', a: 'The pellets show that owls are eating mice that could harm crops and grain.', w: ['Farmers sell owl pellets for a lot of money.', 'Owl pellets are good for cows to eat.', 'The pellets mean the owls are leaving.'], h: 'What is inside a pellet? Why might a farmer not want those animals around?', s: 'Pellets are full of mouse bones. Mice eat crops and stored grain, so an owl nearby is a free helper.' },
                { q: 'A student finds three skulls in one pellet. What can she conclude?', a: 'The owl ate at least three small animals.', w: ['The owl ate one animal with three heads.', 'The owl has three heads.', 'The owl did not eat anything.'], h: 'Read paragraph 3: each skull belongs to ____.', s: 'Each skull belongs to one animal, so three skulls means at least three animals.' },
                { q: 'Why do scientists pull pellets apart "gently" with tweezers?', a: 'The tiny bones are small and break easily.', w: ['The pellets are very hot.', 'Tweezers make the bones bigger.', 'The fur is sharp.'], h: 'How big are a mouse\'s bones?', s: 'Mouse bones are tiny and delicate, so scientists work gently to keep them whole for matching to charts.' },
                { q: 'Why might pellets tell scientists more than watching an owl hunt?', a: 'Owls often hunt at night, and pellets show everything an owl ate.', w: ['Owls only hunt in the middle of the day.', 'Pellets are bigger than owls.', 'Owls hunt only one kind of animal.'], h: 'When do most owls hunt? Is that easy to watch?', s: 'Most owls hunt in the dark, which is hard to watch, but every meal ends up in a pellet.' },
                { q: 'What could a scientist learn by comparing owl pellets from two different forests? Explain.', o: 'A scientist could learn which small animals live in each forest and how many there are. For example, if pellets from one forest have many vole skulls and the other has mostly mouse skulls, the forests have different animals. That is because each skull shows one animal the owl caught there.', c: ['Names what could be learned (which animals, how many)', 'Gives an example', 'Uses a detail from the article'], h: 'Reread paragraph 3. What can bones tell about an area?' },
            ],
        },
        {
            title: 'Flashes in the Dark',
            paras: [
                `On warm summer nights in many parts of the United States, dark fields seem to twinkle. The tiny lights belong to fireflies, which are not flies at all. They are beetles.`,
                `A firefly makes light in the end of its body. Chemicals inside mix with oxygen and give off a glow. Almost none of the energy is wasted as heat, so it is called "cold light." An old-fashioned light bulb gets hot when it is on; a firefly's light does not.`,
                `Fireflies flash to find a mate. Each kind of firefly has its own flash pattern. One kind might flash once every five seconds, while another gives three quick flashes and then waits. Males usually flash as they fly. Females wait in the grass and flash back when they see the right pattern.`,
                `Some fireflies play tricks. Females of one kind copy the flash pattern of a different kind. When a male of that other kind flies down to meet her, she eats him.`,
                `Scientists have noticed fewer fireflies in some places. Bright lights from houses and streets, and the loss of fields and woods, make it harder for fireflies to find one another.`,
            ],
            qs: [
                { q: 'Why is it important that each kind of firefly has its own flash pattern?', a: 'so fireflies can find mates of their own kind', w: ['so the light lasts longer', 'so they stay warm at night', 'so all fireflies look the same'], h: 'Read paragraph 3. When does a female flash back?', s: 'A female answers only "the right pattern," so the pattern helps each firefly find its own kind.' },
                { q: 'Why might bright streetlights make it harder for fireflies to find one another?', a: 'Their small flashes are hard to see in bright light.', w: ['The lights make fireflies too hot.', 'Fireflies eat the lights.', 'The lights tell fireflies to sleep.'], h: 'Is a flashlight easier to see in a dark room or a bright one?', s: 'Tiny flashes stand out in the dark but get lost in bright light, so fireflies miss each other\'s signals.' },
                { q: 'Why doesn\'t a firefly burn itself with its own light?', a: 'Its light gives off almost no heat.', w: ['It only glows in winter.', 'It has fireproof wings.', 'Its light is outside its body.'], h: 'Reread paragraph 2. What is "cold light"?', s: 'Almost none of the energy becomes heat, so the glow stays cool.' },
                { q: 'What can you infer about the "tricky" females in paragraph 4?', a: 'They use fake flashes to catch food.', w: ['They are lost and need help.', 'They are trying to make friends.', 'They cannot make light.'], h: 'What happens to the male who answers the fake signal?', s: 'She copies another kind\'s pattern, and the male who comes gets eaten — the flashing is a trap for food. She can make light, since she flashes.' },
                { q: 'Based on the article, which action would most likely help fireflies?', a: 'turning off outdoor lights at night', w: ['adding more lights to yards', 'mowing every field very short', 'keeping fireflies in jars for weeks'], h: 'Reread paragraph 5. What two things are making it hard for fireflies?', s: 'Bright lights hide their flashes, so turning lights off helps. Removing fields hurts them.' },
                { q: 'A male firefly flashes his pattern again and again, but no female answers. Give two possible reasons, using clues from the article.', o: 'One reason could be that no female of his kind is nearby, because females only answer "the right pattern." Another reason could be that bright lights from houses or streets make his flashes hard to see, so the females never notice him.', c: ['Gives two different reasons', 'Each reason is based on the article', 'Explains each reason'], h: 'Look at paragraphs 3 and 5.' },
            ],
        },
        {
            title: 'Keepers of the Light',
            paras: [
                `Long before ships had radar or GPS, sailors at night had to watch out for rocky coasts, hidden reefs and sandbars. One of their most important helpers was the lighthouse — and the person who kept it shining.`,
                `A lighthouse keeper's work began before sunset. The keeper carried oil up dozens of steep, winding stairs to fill the lamp and trimmed the wick so it would burn brightly. Then the keeper polished the giant glass lens until it sparkled. Even a smudge could make the light dimmer.`,
                `All night long, the keeper had to stay awake. In many lighthouses, the light turned using heavy weights that slowly dropped, like the weights in an old clock. Every few hours, the keeper climbed back up to crank the weights to the top again. On foggy nights, the keeper also rang a loud bell or sounded a horn.`,
                `Many lighthouses stood on lonely islands or rocky points far from town. Supply boats might come only once a month — or less often in stormy seasons. Keepers wrote in a logbook every day: the weather, the ships that passed, and any problems.`,
                `Today, almost all lighthouses in the United States are automatic. Electric lights turn on by themselves, and no one has to climb the stairs at night. Many old lighthouses have become museums, where visitors can climb to the top and imagine a keeper's long night.`,
            ],
            qs: [
                { q: 'What might have happened if a keeper fell asleep all night?', a: 'The light could stop turning or go out, and a ship might crash.', w: ['Ships would sail faster.', 'The lighthouse would fall down.', 'The fog would go away.'], h: 'What did the keeper have to do every few hours?', s: 'The weights had to be cranked up every few hours. Without that, the light would stop turning, and ships could hit the rocks.' },
                { q: 'Why did keepers ring a bell or sound a horn on foggy nights?', a: 'Sailors could hear the warning even when they could not see the light.', w: ['to wake up people in town', 'to call the supply boat', 'to tell the keeper it was time for bed'], h: 'What happens to a light in thick fog?', s: 'Fog hides the light, but sound still travels, so ships could hear where the rocks were.' },
                { q: 'What can you infer about a keeper\'s life?', a: 'It could be lonely and tiring.', w: ['It was easy and relaxing.', 'Keepers lived in busy cities.', 'Keepers slept all night.'], h: 'Look at paragraphs 3 and 4: where did they live, and how much did they sleep?', s: 'They stayed awake all night, climbed stairs again and again, and lived far from town with few visitors.' },
                { q: 'Why did keepers most likely store extra food and oil?', a: 'Supply boats came rarely, especially in stormy seasons.', w: ['They liked to cook big meals.', 'They sold oil to passing ships.', 'They had many visitors every day.'], h: 'How often did the supply boats come?', s: 'If boats came only once a month or less, keepers needed enough supplies to last until the next one.' },
                { q: 'Why might the old logbooks be useful to people today?', a: 'They show what the weather and ship traffic were like long ago.', w: ['They explain how to bake bread.', 'They are maps of the ocean floor.', 'They tell how to fix computers.'], h: 'What did keepers write in the logbook every day?', s: 'Daily records of weather and passing ships are a window into the past for historians and scientists.' },
                { q: 'Explain why a lighthouse keeper\'s job was so important. Use two details from the article.', o: 'The keeper\'s job kept sailors alive. Ships at night had to avoid rocky coasts and hidden reefs, so the light had to stay bright and keep turning all night. The keeper polished the lens so it would not be dim and cranked the weights every few hours. On foggy nights, the keeper rang a bell so ships could hear the warning.', c: ['States why the job mattered (safety of ships)', 'Uses two details from the article', 'Explains how each detail connects'], h: 'Look at paragraphs 1–3.' },
            ],
        },
        {
            title: 'Where Do Fall Colors Come From?',
            paras: [
                `In many parts of North America, autumn turns whole hillsides red, orange and gold. People drive for hours just to see the colors. But where do the colors come from? Surprisingly, many of them were hiding in the leaves all summer.`,
                `A leaf is green because it is full of chlorophyll (KLOR-uh-fill). Chlorophyll is a chemical that captures energy from sunlight. The leaf uses that energy to turn water and air into sugar, which is the tree's food. All summer long, the leaf keeps making fresh chlorophyll. There is so much of it that its green color covers up everything else.`,
                `Leaves also contain yellow and orange chemicals. When the days get shorter and the nights get cooler in the fall, the tree stops making chlorophyll. The green slowly breaks down and fades, and the yellow and orange that were there all along finally show through.`,
                `Reds and purples are different. Some trees, such as red maples and sumacs, make brand-new red chemicals in the fall. They make the most red when the days are sunny and the nights are cool but not freezing.`,
                `Soon the tree seals off each leaf where its stem joins the branch, and the leaves drop to the ground. Leaves let water escape into the air. In winter the ground is often frozen, so water is hard to get, and a tree with bare branches loses much less of it. Pines and spruces keep their needles all winter. Their needles are narrow and covered with a waxy coating.`,
            ],
            qs: [
                { q: 'Why can\'t you see the yellow and orange colors in a leaf during the summer?', a: 'The green chlorophyll covers them up.', w: ['The yellow and orange are made only in the fall.', 'Summer sunshine washes them away.', 'They are in the branches, not the leaves.'], h: 'Reread the end of paragraph 2 and paragraph 3.', s: 'The yellow and orange "were there all along," but so much green chlorophyll covered them that they could not be seen. Only reds are made new in the fall.' },
                { q: 'One fall has many sunny days and cool, but not freezing, nights. What can you predict?', a: 'The red leaves will be especially bright.', w: ['The leaves will stay green all winter.', 'There will be no red leaves at all.', 'The trees will make extra chlorophyll.'], h: 'Reread the last sentence of paragraph 4.', s: 'Trees make the most red on sunny days with cool nights, so the reds should be extra bright.' },
                { q: 'Why is a leaf with no chlorophyll no longer useful to the tree?', a: 'It cannot capture sunlight to make food.', w: ['It cannot hold any water.', 'It is too heavy for the branch.', 'It makes the tree too warm.'], h: 'Reread paragraph 2. What job does chlorophyll do?', s: 'Chlorophyll captures sunlight to make the tree\'s sugar. Without it, the leaf cannot make food, so the tree can let it go.' },
                { q: 'Why is it helpful for a tree to drop its leaves before winter?', a: 'It saves water when frozen ground makes water hard to get.', w: ['It helps the tree grow taller in winter.', 'It keeps birds away from the branches.', 'It makes room for flowers in December.'], h: 'Reread paragraph 5. What do leaves let escape, and why is winter a problem?', s: 'Leaves let water escape, and in winter the frozen ground makes water hard to get, so bare branches help the tree save water.' },
                { q: 'What can you infer about the narrow, waxy needles of pines and spruces?', a: 'They let very little water escape, so the tree can keep them all winter.', w: ['They turn bright red in the fall.', 'They help the needles fall off faster.', 'They soak up water from the snow.'], h: 'Paragraph 5 is all about saving water in winter. Why could pines keep their needles when other trees cannot?', s: 'The paragraph explains that trees drop leaves to save water. Since pines keep their needles, the narrow, waxy needles must lose much less water — like a raincoat that keeps water in.' },
                { q: 'The author says many fall colors were "hiding in the leaves all summer." Explain what this means, and name the colors that were NOT hiding. Use details from the article.', o: 'It means the yellow and orange chemicals are in the leaf all summer, but so much green chlorophyll covers them that you cannot see them. In the fall the tree stops making chlorophyll, the green fades, and the yellow and orange show. The reds and purples were not hiding: trees like red maples make those colors new in the fall.', c: ['Explains that green covered the yellow and orange', 'Explains what happens in the fall', 'Names red/purple as the colors made new'], h: 'Compare paragraph 3 with paragraph 4.' },
            ],
        },
        {
            title: 'The Frog That Freezes',
            paras: [
                `When winter comes to the forests of Canada and Alaska, many frogs dive to the bottom of ponds, where the water does not freeze. But the wood frog has a stranger plan. It stays on land, tucks itself under a blanket of dead leaves — and freezes.`,
                `As the temperature drops below freezing, ice begins to form in the wood frog's skin and around its body. Soon about two-thirds of the water in its body has turned to ice. Its heart stops beating. It stops breathing. If you picked it up, it would feel as hard as a small stone.`,
                `Freezing usually destroys an animal's body. Sharp ice crystals form inside its cells and tear them apart. But as the wood frog begins to freeze, its liver quickly pours huge amounts of sugar into its blood. The sugar soaks into the frog's cells and keeps the insides of them from freezing.`,
                `A wood frog can stay frozen for weeks at a time. In spring, as the leaves above it warm up, the frog thaws. Within hours, its heart starts beating again and it takes its first breath. Soon it hops off to a pond to find a mate.`,
                `Scientists study wood frogs closely. Today, a donated human heart can be kept outside the body for only a few hours before doctors can no longer use it. If people could learn to freeze organs safely, the way the wood frog freezes, many more patients who need a new heart or kidney could get one.`,
            ],
            qs: [
                { q: 'Why does the wood frog hide under dead leaves for the winter?', a: 'The leaves shelter it from the wind and the very coldest air.', w: ['The leaves are its winter food.', 'The leaves keep it from freezing at all.', 'It is hiding from the hot sun.'], h: 'The article calls the leaves a "blanket." What does a blanket do for you?', s: 'Like a blanket, the leaves shelter the frog from wind and the coldest air. The frog still freezes, so the leaves do not stop freezing completely.' },
                { q: 'A hiker finds a hard, still wood frog under the leaves in January. What should she conclude?', a: 'The frog is probably frozen for the winter and will thaw in spring.', w: ['The frog is a toy someone dropped.', 'The frog is hunting for insects.', 'The frog is too hot.'], h: 'Reread paragraphs 2 and 4. How does a frozen wood frog feel, and what happens in spring?', s: 'A frozen wood frog feels "as hard as a small stone," and it thaws and comes back to life in spring. It only looks dead.' },
                { q: 'Why does the frog\'s liver pour sugar into its blood?', a: 'to keep ice from tearing apart the frog\'s cells', w: ['to give it energy to hop around all winter', 'to make it taste bad to hungry animals', 'to help it find a mate'], h: 'Reread paragraph 3. What usually happens to cells that freeze?', s: 'Ice crystals inside cells tear them apart. The sugar keeps the insides of the cells from freezing, so they are not destroyed.' },
                { q: 'Which sentence best supports the idea that the frog is truly frozen, not just cold?', a: '"If you picked it up, it would feel as hard as a small stone."', w: ['"It stays on land, tucks itself under a blanket of dead leaves."', '"Soon it hops off to a pond to find a mate."', '"Scientists study wood frogs closely."'], h: 'Which sentence describes what the frozen frog is actually like?', s: 'Only something frozen solid would feel as hard as a stone. The other sentences tell where it hides, what it does in spring and who studies it.' },
                { q: 'Why do scientists study wood frogs so closely?', a: 'Learning how the frogs freeze safely might help save people who need new organs.', w: ['They want to keep wood frogs as pets.', 'They want to stop wood frogs from freezing.', 'Wood frogs are the biggest frogs in the world.'], h: 'Reread paragraph 5. What problem do doctors have with donated hearts?', s: 'Donated organs last only a few hours outside the body. If doctors could freeze them safely like the wood frog does, they could save them longer and help more patients.' },
                { q: 'What would most likely happen to a wood frog whose liver could not make extra sugar? Explain using the article.', o: 'The frog would probably not survive the winter. The article says ice crystals usually form inside an animal\'s cells and tear them apart, and the sugar is what keeps the inside of the frog\'s cells from freezing. Without the sugar, the ice would destroy its cells, so it would not come back to life in spring.', c: ['Makes a clear prediction', 'Explains what the sugar normally does', 'Uses a detail from paragraph 3'], h: 'Reread paragraph 3. What does the sugar protect?' },
            ],
        },
    ];

    // ── Clue riddles (level 1): {t, q, a, w, s} ──
    const RIDDLE = [
        ['The trees are bending. Leaves are flying across the yard. Dad has to hold on to his hat.', 'What is the weather like?', 'windy', ['snowy', 'foggy', 'hot and still'], 'Bending trees, flying leaves and a hat that might blow away all mean wind.'],
        ['Dr. Patel wears a white coat. She looks in my ears and listens to my heart. Then she gives me a sticker.', 'Where am I?', 'at a doctor\'s checkup', ['at a restaurant', 'at a soccer game', 'at the bank'], 'Checking ears and listening to your heart are things done at a checkup.'],
        ['Sofia boiled the noodles and drained them. She poured red tomato sauce on top and sprinkled cheese over it.', 'What did Sofia make?', 'spaghetti', ['pancakes', 'a salad', 'a sandwich'], 'Noodles + red sauce + cheese = spaghetti.'],
        ['We hear waves crashing. Our feet sink into warm sand. A seagull grabs a chip right out of my bag.', 'Where are we?', 'at the beach', ['in a forest', 'on a farm', 'in a library'], 'Waves, sand and seagulls are found at the beach.'],
        ['The sky is turning orange and pink. Mom calls us in for dinner. The streetlights flicker on.', 'What time of day is it?', 'evening', ['early morning', 'noon', 'midnight'], 'Dinner time and streetlights turning on mean it is evening, so the colorful sky is a sunset.'],
        ['Everyone was whispering. Rows of shelves were full of books. A woman scanned my card and told me when to bring the books back.', 'Where am I?', 'a library', ['a gym', 'a grocery store', 'a zoo'], 'Whispering, shelves of books and a date to bring them back mean a library.'],
        ['Jamal snapped on his helmet and knee pads. He grabbed his board and rolled toward the ramps at the park.', 'What is Jamal going to do?', 'skateboard', ['swim', 'bake cookies', 'read a book'], 'A helmet, knee pads, a board that rolls and ramps all point to skateboarding.'],
        ['The tag on the present said "Happy 9th!" There were candles on the cake and balloons tied to every chair.', 'What is happening?', 'a birthday party', ['a wedding', 'a school play', 'a soccer game'], '"Happy 9th," candles and balloons are birthday clues.'],
        ['Kai\'s boots crunched on the white ground. His breath made little clouds. He packed a cold, wet ball and threw it at his brother.', 'What season is it?', 'winter', ['summer', 'spring', 'early fall'], 'Crunchy white ground, visible breath and packing a cold ball (a snowball) mean winter.'],
        ['The woman scanned my apples, took my money, gave me my change and put everything in a bag.', 'Who is the woman?', 'a cashier', ['a dentist', 'a pilot', 'a coach'], 'Scanning items and giving change is a cashier\'s job.'],
        ['The ground was covered with cracked mud. The corn plants were brown and droopy. The farmer looked up at the sky and sighed.', 'What has the weather been like?', 'It has not rained for a long time.', ['It has rained every day.', 'It has snowed a lot.', 'It has been foggy and cool.'], 'Cracked mud and droopy brown plants are signs of no rain. The farmer is hoping for rain.'],
        ['There was a loud crack and a bright flash. Rain pounded on the roof. Our dog crawled under the bed and shook.', 'What is happening outside?', 'a thunderstorm', ['a sunny day', 'a parade', 'a snowfall'], 'A crack (thunder), a flash (lightning) and pounding rain mean a thunderstorm.'],
        ['Lena pushed a cart down the aisles. She picked up milk, bread and bananas, then waited in line to pay.', 'Where is Lena?', 'a grocery store', ['a bank', 'a playground', 'a hospital'], 'A cart, aisles of food and paying in line mean a grocery store.'],
        ['The room smelled like paint. Dad had white spots on his shirt and in his hair, and the furniture was covered with old sheets.', 'What has Dad been doing?', 'painting a room', ['cooking dinner', 'washing the car', 'planting seeds'], 'The paint smell, white spots and covered furniture show he was painting.'],
        ['Ava\'s alarm buzzed. She yawned, rubbed her eyes and saw the sun just peeking over the hills.', 'What time of day is it?', 'early morning', ['late at night', 'lunchtime', 'late afternoon'], 'An alarm, yawning and the sun just coming up mean early morning (sunrise).'],
        ['Pedro\'s lips and tongue were purple. He held a sticky wooden stick and a wrapper that said "Grape."', 'What did Pedro just eat?', 'a grape ice pop', ['a slice of pizza', 'popcorn', 'a green apple'], 'A wooden stick, a wrapper and purple lips mean a grape ice pop.'],
        ['The man sat in the cockpit, checked the controls and said over the speaker, "Please fasten your seat belts."', 'Who is the man?', 'a pilot', ['a firefighter', 'a farmer', 'a baker'], 'The cockpit is where a pilot sits to fly a plane.'],
        ['Leaves were red, orange and yellow. Kids jumped into big piles of them, and pumpkins sat on every porch.', 'What season is it?', 'fall', ['spring', 'summer', 'winter'], 'Colorful falling leaves and pumpkins are signs of fall (autumn).'],
        ['Mia wiggled the gap in her smile with her tongue. Under her pillow was a tiny envelope.', 'What happened to Mia?', 'She lost a tooth.', ['She got a haircut.', 'She broke her arm.', 'She had a birthday.'], 'A gap in her smile and an envelope under her pillow mean she lost a tooth.'],
        ['Ms. Kim\'s room has sinks, smocks, jars of brushes, and wet paintings clipped to a string to dry.', 'What subject does Ms. Kim teach?', 'art', ['math', 'music', 'gym'], 'Brushes, smocks and paintings are art supplies.'],
        ['Water dripped from Leo\'s hair and coat, and his shoes squished with every step. He dropped a soaked umbrella by the door.', 'What is the weather like outside?', 'rainy', ['sunny and dry', 'hot and still', 'clear and starry'], 'A soaked umbrella and dripping clothes mean it is raining.'],
        ['The bus stopped. Kids climbed off with sleeping bags and flashlights. Wooden cabins stood among tall pine trees beside a lake.', 'Where are the kids?', 'at a summer camp', ['at a shopping mall', 'at the dentist', 'at a bank'], 'Sleeping bags, cabins, pine trees and a lake mean camp.'],
        ['Our teacher handed out pencils and said, "No talking. You have forty minutes. Turn your paper over when I say go."', 'What is happening?', 'a test', ['recess', 'lunch', 'a fire drill'], 'Quiet, a time limit and papers turned over mean a test.'],
        ['Grandma held up the cookie jar. It was empty. My little brother had crumbs on his shirt and chocolate on his cheek.', 'Who ate the cookies?', 'my little brother', ['Grandma', 'the mail carrier', 'nobody'], 'Crumbs and chocolate on his face are the evidence.'],
        ['The woman connected the hose, climbed back into the big red truck, and the siren began to wail.', 'Who is the woman?', 'a firefighter', ['a mail carrier', 'a gardener', 'a librarian'], 'A hose, a big red truck and a siren mean a firefighter.'],
        ['The puppy\'s tail thumped. It brought its leash, dropped it at my feet, and ran to the front door.', 'What does the puppy want?', 'to go for a walk', ['to eat dinner', 'to take a nap', 'to have a bath'], 'Bringing the leash and running to the door mean it wants a walk.'],
        ['Owen counted the coins in his piggy bank for the third time. Then he circled a skateboard in a store flyer.', 'What is Owen planning to do?', 'buy a skateboard', ['open a store', 'fix his piggy bank', 'give his money away'], 'He is counting his money and circling a skateboard, so he wants to buy it.'],
        ['The lights went down, people stopped talking, and the giant screen lit up. Mom passed me the popcorn.', 'Where are we?', 'a movie theater', ['a classroom', 'a car wash', 'a swimming pool'], 'Lights dimming, a giant screen and popcorn mean a movie theater.'],
        ['Mr. Diaz wiped his forehead. He pushed the lawn mower back and forth and drank a whole bottle of water.', 'What is the weather most likely like?', 'hot', ['freezing', 'snowy', 'icy'], 'Sweating and drinking lots of water while mowing show it is hot.'],
        ['Lockers lined the hall. A bell rang, and kids with backpacks hurried into their classrooms.', 'Where is this?', 'a school', ['a hospital', 'an airport', 'a zoo'], 'Lockers, bells and classrooms mean a school.'],
        ['The baby rubbed her eyes, yawned and laid her head on Dad\'s shoulder.', 'What does the baby need?', 'a nap', ['a bath', 'a toy', 'a walk'], 'Rubbing her eyes and yawning mean she is sleepy.'],
        ['The crowd waved flags and cheered as the runners crossed the line. A woman put medals around their necks.', 'What just happened?', 'a race ended', ['a movie started', 'a store opened', 'a storm began'], 'Runners crossing a line and medals mean a race just ended.'],
        ['Steam rose from the pot. Grandpa added carrots, potatoes and chicken, then stirred and tasted with a big spoon.', 'What is Grandpa making?', 'soup', ['ice cream', 'a sandwich', 'a fruit salad'], 'A steaming pot with vegetables and chicken that he stirs is soup.'],
        ['Mrs. Ito wore boots and gloves. She dug holes, dropped in seeds and patted the soil down gently.', 'What is Mrs. Ito doing?', 'planting a garden', ['building a snowman', 'washing dishes', 'fixing a car'], 'Digging holes and dropping in seeds means she is planting.'],
        ['The whistle blew. Players in shin guards ran across the field, kicking the black-and-white ball toward the net.', 'What sport are they playing?', 'soccer', ['basketball', 'baseball', 'tennis'], 'Shin guards, kicking a black-and-white ball and a net mean soccer.'],
        ['Zane\'s nose was red and runny. He had a box of tissues, a blanket and a cup of hot tea with honey.', 'What is wrong with Zane?', 'He has a cold.', ['He broke his leg.', 'He is very hungry.', 'He has a sunburn.'], 'A runny nose, tissues and hot tea with honey are signs of a cold.'],
        ['Nate pulled on his goggles and swim cap. He climbed onto the starting block at the edge of the pool and waited for the buzzer.', 'What is Nate about to do?', 'swim in a race', ['ride a bike', 'play the piano', 'take a nap'], 'Goggles, a swim cap and a starting block at a pool are used in a swimming race.'],
        ['The man wore a tall white hat. He tossed vegetables into a sizzling pan and called, "Table six, your order is ready!"', 'Who is the man?', 'a chef', ['a pilot', 'a mail carrier', 'a dentist'], 'Cooking in a tall white hat and making orders for tables is a chef\'s job in a restaurant.'],
        ['Dr. Ochoa looked at Rex\'s teeth, listened to his heartbeat and gave him a dog biscuit for being such a good boy.', 'Who is Dr. Ochoa?', 'a veterinarian (an animal doctor)', ['a teacher', 'a baker', 'a bus driver'], 'A doctor who checks a dog and gives him a dog biscuit is a veterinarian.'],
        ['Players in helmets and shoulder pads lined up across the white chalk lines on the field. The quarterback shouted, "Hike!"', 'What sport are they playing?', 'football', ['swimming', 'tennis', 'golf'], 'Helmets, shoulder pads and a quarterback shouting "Hike!" mean football.'],
        ['Frost covered the inside of the window. The thermometer outside said 5 degrees, and Dad\'s car would not start.', 'What is the weather like?', 'very cold', ['hot and sticky', 'warm and rainy', 'mild and breezy'], 'Frost inside the window and a temperature of 5 degrees mean it is very cold.'],
        ['Bright stars filled the black sky. Everyone in the house was asleep, and the only sound was an owl hooting.', 'What time is it most likely?', 'the middle of the night', ['noon', 'breakfast time', 'right after school'], 'A dark, starry sky, a sleeping family and a hooting owl mean it is the middle of the night.'],
        ['Rows of cages lined the walls. A worker filled water bowls while puppies yipped and kittens peeked out. Each cage had a card that said "Adopt Me!"', 'Where is this?', 'an animal shelter', ['a bakery', 'a post office', 'a movie theater'], 'Cages of puppies and kittens waiting to be adopted mean an animal shelter.'],
        ['Sawdust covered the garage floor. Mr. Hale measured a board, marked it with a pencil and picked up his saw.', 'What is Mr. Hale doing?', 'building something out of wood', ['baking bread', 'painting a picture', 'mowing the lawn'], 'Sawdust, a board, measuring and a saw are clues to woodworking.'],
        ['Tess laced up her skates and stepped onto the smooth, white surface. Her breath made puffs in the chilly air of the rink.', 'What is Tess going to do?', 'ice-skate', ['swim', 'play baseball', 'ride a horse'], 'Skates, a smooth white surface, cold air and a rink mean ice-skating.'],
        ['Ivy\'s backpack was stuffed with brand-new notebooks, sharp pencils and an unopened box of crayons. Mom took her picture on the front steps.', 'What day is it most likely?', 'the first day of school', ['the last day of school', 'a snow day', 'a Saturday at the beach'], 'Brand-new supplies and a special photo on the steps are what families do on the first day of school.'],
        ['The tent was zipped shut against the bugs. A campfire crackled nearby, and Dad was roasting marshmallows on a long stick.', 'What is the family doing?', 'camping', ['shopping', 'visiting the dentist', 'flying in a plane'], 'A tent, a campfire and roasted marshmallows mean camping.'],
        ['Big machines beeped as they backed up. Workers in orange vests and hard hats poured cement for the walls of a new building.', 'Where is this?', 'a construction site', ['a library', 'a hospital room', 'a swimming pool'], 'Hard hats, big machines and cement for a new building mean a construction site.'],
        ['The air smelled like hay. Cows mooed in the barn, chickens pecked in the yard and a rooster stood on the fence.', 'Where are we?', 'on a farm', ['in a big city', 'at the beach', 'in a library'], 'Hay, a barn, cows, chickens and a rooster mean a farm.'],
        ['The leaves on the trees were tiny and bright green. Baby birds peeped in a nest, and the first tulips were popping up in the garden.', 'What season is it?', 'spring', ['fall', 'winter', 'late summer'], 'New tiny leaves, baby birds and the first tulips are signs of spring.'],
        ['Rosie poured batter into the hot pan and flipped the round, golden circles with a spatula. Dad set out butter and a bottle of syrup.', 'What is Rosie making?', 'pancakes', ['soup', 'a salad', 'tacos'], 'Flipped golden circles of batter served with butter and syrup are pancakes.'],
        ['Hannah\'s nose and shoulders were pink and peeling. She winced when her backpack strap rubbed her skin. Yesterday she spent all day at the lake without a hat.', 'What happened to Hannah?', 'She got a sunburn.', ['She caught a cold.', 'She broke her arm.', 'She lost a tooth.'], 'Pink, peeling, sore skin after a whole day in the sun is a sunburn.'],
        ['Gabe gripped the club and swung. The little white ball soared down the long, green lawn toward a flag sticking out of a hole.', 'What sport is Gabe playing?', 'golf', ['basketball', 'soccer', 'hockey'], 'A club, a small white ball and a flag in a hole mean golf.'],
        ['The big chair tilted back, and a bright light shone in my face. "Open wide," said the woman in the mask, holding a tiny mirror on a stick.', 'Where am I?', 'at the dentist', ['at a barbershop', 'at a bakery', 'at a car wash'], '"Open wide," a tilting chair, a bright light and a tiny mirror mean a dentist is checking your teeth.'],
        ['Uma\'s fingertips were bright orange. A crinkly bag sat on her lap, and orange cheese dust was sprinkled down her shirt.', 'What has Uma been eating?', 'cheese puffs', ['an apple', 'a bowl of soup', 'a grape ice pop'], 'Orange cheese dust on her fingers and a crinkly snack bag mean cheese puffs.'],
        ['Little Mo kicked the back of the seat. Outside the car window, the same flat fields had been rolling by for hours. "Are we there yet?" he asked for the fifth time.', 'What is happening?', 'a long car trip', ['a quick walk to the corner', 'a spelling test', 'a birthday party'], 'Hours of the same fields and "Are we there yet?" again and again mean a long car trip.'],
        ['Thick gray mist hid the houses across the street. Cars crept along with their headlights on, even though it was morning.', 'What is the weather like?', 'foggy', ['windy', 'sunny', 'snowy'], 'A thick gray mist that hides things, so cars need headlights in the morning, is fog.'],
        ['The woman pushed a cart full of letters and packages up the sidewalk. She stopped at every house and slipped envelopes into the mailbox.', 'Who is the woman?', 'a mail carrier', ['a nurse', 'a chef', 'a pilot'], 'Delivering letters and packages to every mailbox is a mail carrier\'s job.'],
        ['The children sat on the rug. Mr. Banks held up a picture book, turned it so everyone could see and began, "Once upon a time…"', 'What is Mr. Banks doing?', 'reading a story aloud', ['teaching a math lesson', 'cooking lunch', 'coaching a game'], 'Holding up a picture book and starting "Once upon a time" means he is reading a story to the class.'],
        ['Sparks of red and gold burst over the lake. People sitting on blankets said "Ooooh!" as the booms echoed off the hills.', 'What are the people watching?', 'fireworks', ['a parade', 'a baseball game', 'a sunrise'], 'Bursts of colored sparks in the sky with loud booms are fireworks.'],
        ['Kim\'s dog had mud up to its belly and on both ears. A trail of muddy paw prints led from the back door to the couch.', 'What will Kim most likely need to do next?', 'give the dog a bath', ['feed the dog dinner', 'take the dog to school', 'buy the dog a new collar'], 'A dog covered in mud needs to be washed off.'],
        ['Tall green stalks waved high over Jen\'s head. She walked between the rows and twisted off an ear wrapped in green husks.', 'What is Jen picking?', 'corn', ['apples', 'strawberries', 'pumpkins'], 'Tall stalks in rows and ears in green husks mean corn.'],
        ['The room was full of mirrors and swivel chairs. Snip, snip went the scissors, and bits of hair fell onto the cape around Ollie\'s neck.', 'Where is Ollie?', 'getting a haircut', ['at the dentist', 'at a bakery', 'at the library'], 'Scissors snipping and hair falling on a cape mean Ollie is getting a haircut.'],
    ].map(([t, q, a, w, s]) => ({ t, q, a, w, s }));

    // ── Feelings from actions (level 1): [text, person, answer, wrong[], why] ──
    const FEEL = [
        ['Kenji\'s hands shook as he walked to the front of the class holding his poster.', 'Kenji', 'nervous', ['bored', 'angry', 'sleepy'], 'Shaking hands before speaking in front of the class show nervousness.'],
        ['Ella threw her arms in the air and jumped up and down when she saw her test score.', 'Ella', 'thrilled', ['disappointed', 'worried', 'bored'], 'Jumping and throwing your arms up are signs of great happiness.'],
        ['Tom stomped up the stairs and slammed his door.', 'Tom', 'angry', ['calm', 'proud', 'sleepy'], 'Stomping and slamming doors show anger.'],
        ['Ruby stared out the rainy window. Her best friend had moved away that morning.', 'Ruby', 'sad', ['excited', 'silly', 'proud'], 'Staring quietly after a best friend moves away shows sadness.'],
        ['Max yawned for the tenth time and rested his head on his desk.', 'Max', 'tired', ['excited', 'angry', 'scared'], 'Yawning and putting his head down mean he is tired.'],
        ['Lily stood a little taller as the principal pinned the award ribbon on her shirt.', 'Lily', 'proud', ['ashamed', 'bored', 'frightened'], 'Standing taller while getting an award shows pride.'],
        ['Ben\'s cheeks turned bright red when he realized he had just called his teacher "Mom."', 'Ben', 'embarrassed', ['proud', 'bored', 'angry'], 'Red cheeks after a silly mistake in front of others show embarrassment.'],
        ['Ana kept checking the clock and tapping her foot. The bus was twenty minutes late.', 'Ana', 'impatient', ['relaxed', 'sleepy', 'proud'], 'Checking the clock and tapping her foot while waiting show impatience.'],
        ['Dev\'s eyes grew wide. He held his breath as the floorboard creaked behind him in the dark.', 'Dev', 'scared', ['bored', 'proud', 'cheerful'], 'Wide eyes and holding his breath at a strange noise show fear.'],
        ['Grace hugged the puppy tightly and whispered, "You\'re finally ours!"', 'Grace', 'overjoyed', ['lonely', 'jealous', 'nervous'], 'Hugging and saying "finally ours" show great joy.'],
        ['Jun looked at the huge slice of cake his sister got, then at his own tiny slice. He crossed his arms and frowned.', 'Jun', 'jealous', ['grateful', 'proud', 'sleepy'], 'Comparing slices and frowning show he wants what she has — jealousy.'],
        ['Zara sat alone on the bench at recess, watching the other kids play tag. She kicked at a pebble.', 'Zara', 'lonely', ['excited', 'proud', 'angry'], 'Sitting alone while watching others play shows loneliness.'],
        ['Isla scratched her head and frowned at the map. "Is the library to the left or the right?" she asked.', 'Isla', 'confused', ['proud', 'sleepy', 'angry'], 'Scratching her head and not knowing which way to go show confusion.'],
        ['When the winning goal went in, Mia screamed and hugged everyone around her.', 'Mia', 'thrilled', ['worried', 'bored', 'lonely'], 'Screaming and hugging after a winning goal show excitement.'],
        ['Leo bit his lip and kept looking out the window. His mom was supposed to be home an hour ago.', 'Leo', 'worried', ['cheerful', 'bored', 'proud'], 'Biting his lip and watching for someone who is late show worry.'],
        ['Sam threw down the controller when the game froze right before the last level.', 'Sam', 'frustrated', ['calm', 'grateful', 'sleepy'], 'Throwing the controller after losing his progress shows frustration.'],
        ['Priya couldn\'t stop grinning. Tomorrow was the class trip to the aquarium!', 'Priya', 'excited', ['sad', 'angry', 'bored'], 'Grinning about tomorrow\'s trip shows excitement.'],
        ['Omar wrote "Thank you!" on a card and drew a big heart for the nurse who had helped him.', 'Omar', 'grateful', ['jealous', 'bored', 'angry'], 'Writing a thank-you card shows he is grateful.'],
        ['The twins giggled so hard at the funny video that they fell off the couch.', 'the twins', 'amused', ['sad', 'afraid', 'angry'], 'Giggling hard at a funny video shows they are amused.'],
        ['Rosa\'s lip trembled, and a tear rolled down her cheek when she saw her broken kite.', 'Rosa', 'upset', ['proud', 'thrilled', 'calm'], 'A trembling lip and tears over something broken show she is upset.'],
        ['Nadia slumped in her chair when the coach read the team list and her name wasn\'t on it.', 'Nadia', 'disappointed', ['proud', 'relieved', 'excited'], 'Slumping after not making the team shows disappointment.'],
        ['Kofi let out a long breath and smiled when he found his lost library book under the bed.', 'Kofi', 'relieved', ['furious', 'jealous', 'bored'], 'A long breath out and a smile after finding something lost show relief.'],
        ['Theo kept raising his hand, bouncing in his seat and saying, "Ooh, pick me! Pick me!"', 'Theo', 'eager', ['bored', 'sad', 'afraid'], 'Bouncing and begging to be picked show eagerness.'],
        ['Carlos shivered, pulled his hood tight and rubbed his hands together.', 'Carlos', 'cold', ['hot', 'proud', 'angry'], 'Shivering and rubbing his hands mean he is cold.'],
        ['Lucy\'s face lit up when she opened the box and saw the paint set she had wanted all year.', 'Lucy', 'delighted', ['disappointed', 'frightened', 'bored'], 'A face that "lights up" at a wished-for gift shows delight.'],
        ['Ahmed rolled his eyes and sighed when his sister told the same joke for the fifth time.', 'Ahmed', 'annoyed', ['thrilled', 'scared', 'proud'], 'Rolling his eyes and sighing at a joke he has heard too often show annoyance.'],
        ['Jada hid her face in her pillow after she tripped on stage in front of the whole school.', 'Jada', 'embarrassed', ['proud', 'excited', 'bored'], 'Hiding her face after a mistake in front of everyone shows embarrassment.'],
        ['Finn kept patting his pocket every few minutes to make sure the concert tickets were still there.', 'Finn', 'worried', ['bored', 'angry', 'sleepy'], 'Checking again and again shows he is worried something will go wrong.'],
        ['The class cheered "We did it!" as they finished building the giant model volcano.', 'the class', 'proud', ['ashamed', 'lonely', 'scared'], 'Cheering "We did it!" after finishing something big shows pride.'],
        ['Eli peeked out from behind his mom\'s legs at the big, noisy room full of strangers.', 'Eli', 'shy', ['bossy', 'bored', 'angry'], 'Hiding behind his mom from strangers shows he feels shy.'],
        ['Hana squeezed her eyes shut and crossed her fingers as the teacher began to read the names of the winners.', 'Hana', 'hopeful', ['bored', 'angry', 'sleepy'], 'Crossing her fingers while waiting to hear the winners shows she is hoping.'],
        ['Mr. Gray paced back and forth in the hospital hallway, checking his phone again and again as he waited for news about the new baby.', 'Mr. Gray', 'anxious', ['bored', 'sleepy', 'angry'], 'Pacing and checking his phone while waiting show he is anxious.'],
        ['Aiden gasped and covered his mouth when his friends jumped out and yelled, "Surprise!"', 'Aiden', 'surprised', ['bored', 'sleepy', 'jealous'], 'Gasping and covering his mouth show surprise.'],
        ['Mei pushed her plate away and held her stomach. "I can\'t eat another bite," she groaned.', 'Mei', 'full', ['hungry', 'lonely', 'scared'], 'Pushing the plate away and saying she can\'t eat more show she is full.'],
        ['Dad smiled and let out a happy sigh as he sank into his armchair with a good book after a long day.', 'Dad', 'relaxed', ['furious', 'nervous', 'jealous'], 'A happy sigh while settling into a chair shows he is relaxed.'],
        ['Kayla clenched her fists and her face turned red when her brother erased her drawing.', 'Kayla', 'angry', ['grateful', 'calm', 'sleepy'], 'Clenched fists and a red face show anger.'],
        ['Nico\'s mouth fell open when he saw the giant roller coaster. "No way am I riding that," he whispered, stepping back.', 'Nico', 'afraid', ['bored', 'proud', 'jealous'], 'Stepping back and refusing to ride show he is afraid.'],
        ['Amelia hummed a tune as she skipped down the sidewalk, swinging her lunch bag.', 'Amelia', 'cheerful', ['grumpy', 'scared', 'lonely'], 'Humming and skipping show a cheerful mood.'],
        ['Raj crossed his arms and turned away. "You promised I could go first," he muttered.', 'Raj', 'angry', ['delighted', 'sleepy', 'proud'], 'Crossed arms, turning away and muttering about a broken promise show anger.'],
        ['Lena\'s eyes filled with tears as she waved goodbye to her grandparents at the airport.', 'Lena', 'sad', ['relieved', 'excited', 'angry'], 'Tears while saying goodbye to people you love show sadness.'],
        ['Sophie checked her answer three times, but she still was not sure. She chewed on her pencil and erased the answer again.', 'Sophie', 'unsure', ['confident', 'furious', 'sleepy'], 'Checking again and again and erasing show she is unsure. A confident person would leave the answer.'],
        ['Marcus held his head high and smiled as he walked across the stage to get his diploma.', 'Marcus', 'proud', ['ashamed', 'frightened', 'bored'], 'Head held high and a smile while being honored show pride.'],
        ['When the judge said "Correct!", Ava let out the breath she had been holding, and her shoulders dropped.', 'Ava', 'relieved', ['angry', 'jealous', 'bored'], 'Letting out a held breath when a worry is over shows relief.'],
        ['Toby flopped onto the couch and sighed. "There\'s nothing to do," he groaned. "It\'s been raining all day."', 'Toby', 'bored', ['excited', 'scared', 'proud'], '"There\'s nothing to do," a sigh and a groan show boredom.'],
        ['Clara\'s knees wobbled as she climbed to the top of the high dive. She looked down at the water and gripped the rail tightly.', 'Clara', 'frightened', ['bored', 'jealous', 'relaxed'], 'Wobbly knees and gripping the rail high above the water show fear.'],
        ['Ezra could not sit still. Every few minutes he ran to the window to see if his cousins\' car had pulled into the driveway yet.', 'Ezra', 'excited', ['bored', 'sad', 'angry'], 'Not being able to sit still while waiting for visitors shows excitement.'],
        ['Nora put her hands on her hips and glared at the muddy footprints all over her clean kitchen floor.', 'Nora', 'annoyed', ['delighted', 'sleepy', 'scared'], 'Hands on hips and a glare at a mess on a clean floor show annoyance.'],
        ['On the walk home, Liam kept his head down. He had hidden his report card at the very bottom of his backpack.', 'Liam', 'worried', ['proud', 'thrilled', 'bored'], 'Hiding his report card and keeping his head down show he is worried about what his family will think.'],
        ['When his little sister fell off her bike, Jamal dropped his ball and ran to help her up. "Are you hurt?" he asked.', 'Jamal', 'concerned', ['amused', 'bored', 'jealous'], 'Running to help and asking "Are you hurt?" show concern.'],
        ['Ivy laughed so hard at her dad\'s silly dance that she had to hold her stomach.', 'Ivy', 'amused', ['angry', 'lonely', 'worried'], 'Laughing hard at something silly shows she is amused.'],
        ['Hugo stared at the blank page. Ten minutes later he still had not written a word, and he tugged at his hair.', 'Hugo', 'frustrated', ['delighted', 'relaxed', 'proud'], 'Being stuck for a long time and tugging at his hair show frustration.'],
        ['Abby\'s heart sank when she saw rain pouring down on the morning of the class picnic.', 'Abby', 'disappointed', ['relieved', 'proud', 'excited'], 'A sinking heart when rain spoils a plan shows disappointment.'],
        ['Ethan gave his friend a high five and grinned from ear to ear. "We finally beat level ten!"', 'Ethan', 'thrilled', ['ashamed', 'bored', 'nervous'], 'A high five, a big grin and "We finally" show he is thrilled.'],
        ['Maria wrapped her arms around herself and kept glancing back at the dark woods as the group walked along the trail at night.', 'Maria', 'uneasy', ['bored', 'proud', 'sleepy'], 'Hugging herself and glancing back into the dark show she feels uneasy (a little scared).'],
        ['Kai looked at the trophy on his brother\'s shelf, then at his own empty shelf, and frowned.', 'Kai', 'jealous', ['grateful', 'relieved', 'proud'], 'Comparing his empty shelf with his brother\'s trophy and frowning show jealousy.'],
        ['Grandpa wiped his eyes and smiled as he turned the pages of the photo album the kids had made for him.', 'Grandpa', 'touched', ['angry', 'bored', 'scared'], 'Happy tears and a smile over a gift made with love show he is touched (warmly moved).'],
        ['Sana stuck out her chin. "I can carry it myself," she said, lifting the heavy box with a grunt.', 'Sana', 'determined', ['lazy', 'frightened', 'bored'], 'Sticking out her chin and insisting on doing the hard job herself show determination.'],
        ['Leo\'s ears turned pink, and he stared at his shoes while the whole restaurant sang "Happy Birthday" to him.', 'Leo', 'embarrassed', ['angry', 'bored', 'frightened'], 'Pink ears and looking down while everyone watches show embarrassment.'],
        ['Pia squealed and clapped her hands when she saw the first snowflakes falling outside her window.', 'Pia', 'delighted', ['disappointed', 'angry', 'sleepy'], 'Squealing and clapping show delight.'],
        ['Felipe paced the hallway outside the principal\'s office, wondering why he had been called in.', 'Felipe', 'nervous', ['bored', 'proud', 'cheerful'], 'Pacing while wondering what will happen shows nervousness.'],
        ['Mom smiled and nodded as she read the thank-you note the neighbor had left on the door.', 'Mom', 'pleased', ['furious', 'frightened', 'lonely'], 'Smiling and nodding at a thank-you note show she is pleased.'],
        ['After the long hike, Dev dropped his pack, flopped onto his sleeping bag and was snoring in a minute.', 'Dev', 'exhausted', ['energetic', 'angry', 'jealous'], 'Flopping down and falling asleep right away show he is exhausted.'],
        ['Rita peeked through her fingers and grabbed her brother\'s arm when the dragon roared on the movie screen.', 'Rita', 'frightened', ['bored', 'proud', 'angry'], 'Peeking through her fingers and grabbing someone show fear.'],
    ];

    // ── Stated or inferred (level 2) ──
    const SIF = ['Stated — the text says it', 'Inferred — the clues suggest it', 'Not supported — no clues for it'];
    const SI_TEXT = [
        ['Jada pulled on her rain boots and grabbed the big umbrella. Puddles covered the sidewalk, and her little brother splashed in every one. "Hurry up," she called. "The school bell rings in five minutes."', [['Jada put on rain boots.', 0], ['It has been raining.', 1], ['Jada\'s favorite color is yellow.', 2]]],
        ['The shelves at Lee\'s Bakery were empty by nine o\'clock in the morning. A long line of customers stretched out the door, and Mr. Lee was already mixing another batch of dough.', [['Mr. Lee was mixing more dough.', 0], ['Lee\'s Bakery is popular.', 1], ['Mr. Lee opened his bakery ten years ago.', 2]]],
        ['Owen\'s team, the Hawks, was losing 2 to 5. Only one minute was left in the game. Owen kicked the dirt and pulled his cap down over his eyes.', [['The Hawks were losing 2 to 5.', 0], ['Owen is disappointed about the score.', 1], ['Owen is the best player on the team.', 2]]],
        ['Ms. Rivera\'s sunflowers were taller than her fence. Bees buzzed around neat rows of tomatoes and peppers, and a basket of fresh beans sat on the porch steps.', [['Bees buzzed around the plants.', 0], ['Ms. Rivera spends a lot of time caring for her garden.', 1], ['Ms. Rivera sells her vegetables at a market.', 2]]],
        ['When Mia came into the room, the dog by the fire thumped his tail twice. He was too stiff to get up, and his face had turned gray around the nose.', [['The dog thumped his tail.', 0], ['The dog is old.', 1], ['The dog\'s name is Buster.', 2]]],
        ['Amir set the table with the fancy plates. He folded napkins into swans and put a vase of roses in the middle. Then he peeked into the oven and smiled.', [['Amir folded the napkins into swans.', 0], ['Amir is getting ready for a special meal.', 1], ['Amir\'s guests are his grandparents.', 2]]],
        ['The sign at the pond said, "Thin Ice — Keep Off!" Two ducks were paddling in a small patch of open water near the middle.', [['There is a sign at the pond.', 0], ['The weather is cold enough for ice to form.', 1], ['Kids went skating on the pond yesterday.', 2]]],
        ['Lena\'s science project had a ribbon that said "First Place." Her poster about frogs was covered with neat drawings, charts and labels.', [['Lena\'s poster is about frogs.', 0], ['Lena worked hard on her project.', 1], ['Lena wants to be a scientist when she grows up.', 2]]],
        ['Carlos opened the fridge, sniffed the milk carton and wrinkled his nose. He poured the milk down the sink.', [['Carlos poured the milk down the sink.', 0], ['The milk had gone bad.', 1], ['Carlos is allergic to milk.', 2]]],
        ['The museum guard pointed at the sign with a picture of a crossed-out camera and shook his head. Ella quickly put her camera back in her bag.', [['Ella put her camera in her bag.', 0], ['Taking pictures is not allowed in the museum.', 1], ['Ella is visiting the museum with her class.', 2]]],
        ['Grandma\'s kitchen smelled of cinnamon. A tray of golden rolls sat cooling on the counter, and there was still flour on her apron.', [['The rolls were cooling on the counter.', 0], ['Grandma just baked the rolls.', 1], ['Grandma learned to bake from her mother.', 2]]],
        ['The players\' uniforms were covered in mud, and the field was full of puddles. The referee blew the whistle to start the second half.', [['The players\' uniforms were muddy.', 0], ['The game is about half over.', 1], ['The home team is winning.', 2]]],
        ['The library\'s lights were off and the door was locked. A sign on the door said, "Back Monday!" Toby sighed and turned his bike around.', [['The library door was locked.', 0], ['Toby wanted to go into the library.', 1], ['Toby wanted to return a book about sharks.', 2]]],
        ['Mr. Okoro\'s hands were covered in grease. The hood of the car was up, and tools were spread out on a towel beside the tire.', [['The hood of the car was up.', 0], ['Mr. Okoro is working on the car.', 1], ['Mr. Okoro\'s car is ten years old.', 2]]],
        ['The playground was empty, and the swings moved only when the wind blew. A heavy chain with a padlock was wrapped around the gate.', [['A chain was wrapped around the gate.', 0], ['The playground is closed right now.', 1], ['The playground is being repainted.', 2]]],
        ['Hana wiped her forehead and gulped down a whole bottle of water. Her soccer jersey was soaked with sweat, and her cheeks were bright red.', [['Hana drank a bottle of water.', 0], ['Hana has been exercising hard.', 1], ['Hana scored two goals.', 2]]],
        ['The cat sat beside her empty bowl and meowed loudly. Every few seconds she looked toward the door, where Mr. Lund was taking off his coat.', [['The cat\'s bowl was empty.', 0], ['The cat wants Mr. Lund to feed her.', 1], ['The cat is ten years old.', 2]]],
        ['Theo\'s backpack was zipped and waiting by the door. His shoes were already on, and he kept looking out the window at the corner where the school bus stops.', [['Theo\'s shoes were on.', 0], ['Theo is waiting for the school bus.', 1], ['Theo is going on a field trip today.', 2]]],
        ['The kitchen floor was wet and shiny, and a mop leaned against the wall. A yellow sign in the doorway showed a picture of a person slipping.', [['A mop leaned against the wall.', 0], ['Someone just mopped the floor.', 1], ['Someone had spilled grape juice on the floor.', 2]]],
    ];
    const SI = SI_TEXT.flatMap(([t, rows], i) => rows.map(([s, k]) => ({ t, s, k, topic: 'si-' + i })));

    // ── Best clue (level 2): [sentences[4], inference, correct index 0-3, why] ──
    const CLUE = [
        [['Lucas got up early on Saturday.', 'He pulled on his cleats and shin guards.', 'He ate a bowl of cereal.', 'He brushed his teeth.'], 'Lucas is going to play soccer.', 1, 'Cleats and shin guards are soccer gear. The other sentences could be true of any Saturday.'],
        [['Ava walked into the kitchen.', 'Her dad was reading the newspaper.', 'Black smoke was drifting out of the toaster.', 'She sat down at the table.'], 'The toast burned.', 2, 'Black smoke coming from the toaster is the clue that the toast burned.'],
        [['Ms. Chen put on her coat.', 'She grabbed her keys.', 'She picked up a bag of old bread crusts.', 'She walked out the door.'], 'Ms. Chen is going to feed the birds.', 2, 'A bag of bread crusts is what people bring to feed birds or ducks.'],
        [['The class lined up at the door.', 'Mr. Ford counted the students.', 'Everyone was holding a permission slip and a sack lunch.', 'The sun was shining.'], 'The class is going on a field trip.', 2, 'Permission slips and sack lunches are needed for a field trip.'],
        [['Nora\'s dog, Pepper, lay by the door all afternoon.', 'Nora came home from school.', 'Nora put down her backpack.', 'Pepper jumped up, wagged her tail and licked Nora\'s face.'], 'Pepper is happy to see Nora.', 3, 'Jumping up, wagging and licking show the dog\'s happiness when Nora arrives.'],
        [['Kim\'s grandma lives far away.', 'Kim packed her suitcase.', 'She put her ticket and her passport in her backpack.', 'She hugged her cat goodbye.'], 'Kim is going to travel to another country.', 2, 'A passport is needed to travel to another country. Packing a suitcase could be for any trip.'],
        [['The leaves were falling.', 'Juan raked them into a big pile.', 'He took off his jacket and wiped the sweat from his forehead.', 'Then he jumped into the pile.'], 'Raking made Juan hot.', 2, 'Taking off his jacket and wiping off sweat show he got hot from working.'],
        [['The crowd was quiet.', 'Lin bounced the ball twice.', 'She looked at the hoop and shot.', 'The crowd jumped up and roared.'], 'Lin made the shot.', 3, 'The crowd roaring right after the shot shows it went in.'],
        [['Dad came home carrying a big box.', 'Something inside the box scratched and squeaked.', 'He set it on the kitchen table.', 'My sister and I ran over.'], 'There is a small animal in the box.', 1, 'Scratching and squeaking are sounds a small animal makes.'],
        [['Mia\'s teacher handed back the spelling tests.', 'Mia turned hers over.', 'She grinned and hung it on the fridge as soon as she got home.', 'Her friend sat next to her.'], 'Mia did well on her test.', 2, 'People proudly hang up good work, not tests they did badly on.'],
        [['The wind howled all night.', 'In the morning, Ben looked outside.', 'A huge branch lay across the driveway.', 'He ate breakfast.'], 'The storm was strong enough to break trees.', 2, 'A fallen branch shows the wind broke part of a tree.'],
        [['Sara walked up to the counter.', 'She asked for a small cone with two scoops.', 'She paid with three dollars.', 'She sat on the bench outside.'], 'Sara bought ice cream.', 1, 'A cone with scoops is ice cream.'],
        [['Grace held up her hands.', 'They were covered with blue spots.', 'There were blue stripes on her jeans, too.', 'A wet painting of the ocean leaned against the easel.'], 'Grace just finished painting a picture.', 3, 'A WET painting on an easel shows she just painted a picture. Blue spots could come from many things.'],
        [['Felix stood at the top of the hill.', 'He held his sled tightly.', 'Snow covered the ground.', 'His heart pounded as he looked down the steep slope.'], 'Felix is nervous.', 3, 'A pounding heart while looking down a steep hill shows nervousness.'],
        [['Mrs. Lopez heard the doorbell.', 'Kids in costumes shouted, "Trick or treat!"', 'She held out a bowl.', 'The porch light was on.'], 'It is Halloween.', 1, 'Costumes and "Trick or treat!" happen on Halloween.'],
        [['The classroom was hot.', 'Ms. Park handed out report cards.', 'Kids cleaned out their desks.', 'Everyone said, "See you in September!"'], 'Summer vacation is starting.', 3, '"See you in September" means they won\'t be back until after summer.'],
        [['Jack had a napkin tucked into his collar.', 'The restaurant was noisy.', 'A waiter walked by.', 'In front of him sat an empty plate with only a few crumbs.'], 'Jack has finished eating.', 3, 'An empty plate with crumbs shows the food is gone.'],
        [['The baby bird opened its beak wide.', 'It sat in the nest.', 'Its mother landed with a worm in her beak.', 'The wind blew.'], 'The mother bird is going to feed the baby.', 2, 'The mother arriving with a worm shows she is bringing food.'],
        [['Mr. Hall\'s car would not start.', 'He looked at the dashboard.', 'The gas needle pointed to E.', 'He sighed and called a friend.'], 'The car is out of gas.', 2, 'The gas needle on E (empty) shows the tank is out of gas.'],
        [['Wen\'s mom looked at the weather on her phone.', 'She packed sunscreen and a wide hat.', 'She put a cooler in the trunk.', 'Wen grabbed a towel.'], 'They expect hot, sunny weather.', 1, 'Sunscreen and a sun hat are for bright, sunny weather.'],
        [['The fans wore green shirts.', 'They waved green flags.', 'The game started at noon.', 'When the Blue Team scored, they groaned.'], 'The fans do not want the Blue Team to win.', 3, 'Groaning when the Blue Team scores shows they are not cheering for them.'],
        [['Tina looked at the price tag.', 'She opened her wallet.', 'She counted her money twice.', 'She put the shoes back on the shelf.'], 'Tina did not have enough money for the shoes.', 3, 'Putting the shoes back after counting her money shows she could not afford them.'],
        [['Ruby\'s stomach growled loudly.', 'She walked into the kitchen.', 'She opened the cupboard.', 'She looked at the clock.'], 'Ruby is hungry.', 0, 'A growling stomach is a sign of hunger. People open cupboards for many reasons.'],
        [['Owen sat by the window.', 'Raindrops ran down the glass.', 'His soccer ball sat by the door.', 'He sighed and rested his chin in his hands.'], 'Owen is disappointed.', 3, 'Sighing with his chin in his hands shows disappointment. The rain and the ball explain why, but only sentence 4 shows how he feels.'],
        [['Mia carried a big bag to the car.', 'It held towels, sunscreen, a shovel and a pail.', 'Mom started the car.', 'Mia buckled her seat belt.'], 'Mia is going to the beach.', 1, 'Towels, sunscreen and a shovel and pail are things people pack for the beach.'],
        [['The phone rang.', 'Grandpa picked it up.', 'He listened, then shouted, "It\'s a boy! Seven pounds!"', 'He hugged everyone in the room.'], 'A baby was just born.', 2, '"It\'s a boy!" and a weight in pounds are what people say when a baby is born. Hugging could happen for many happy reasons.'],
        [['Tiny lights blinked on and off in the dark grass.', 'Ana held a glass jar.', 'She tiptoed across the lawn.', 'She put the lid on the jar.'], 'Ana is catching fireflies.', 0, 'Tiny blinking lights in the grass at night are fireflies.'],
        [['Mr. Dunn opened the classroom door.', 'The room was very quiet.', 'Every student was writing.', 'A sign on the board said, "Test in progress."'], 'The class is taking a test.', 3, 'The sign says a test is going on. A quiet room where students write could be many lessons.'],
        [['Jess woke up and looked out the window.', 'Everything outside was covered in white.', 'She ate a quick breakfast.', 'She grabbed her mittens.'], 'It snowed during the night.', 1, 'Everything covered in white in the morning shows snow fell in the night. Mittens alone just mean it is cold.'],
        [['Tim stepped up to the plate.', 'He swung the bat.', 'The ball sailed high over the outfield fence.', 'His teammates cheered.'], 'Tim hit a home run.', 2, 'A ball hit over the outfield fence is a home run. Teammates cheer for many good plays.'],
        [['The car was parked on the side of the road.', 'Dad scratched his head and frowned.', 'He drank some water.', 'He looked at the map again.'], 'Dad is confused.', 1, 'Scratching your head and frowning are signs of being confused.'],
        [['Ben let out a giant yawn.', 'He put on his pajamas.', 'He brushed his teeth.', 'He picked out a book.'], 'Ben is sleepy.', 0, 'Yawning shows he is sleepy. Pajamas and brushing teeth are bedtime habits, but they do not show how he feels.'],
        [['The lunch bell rang.', 'Rosa dug through her backpack, but her lunch bag was not there.', 'She walked into the cafeteria.', 'She sat down at a table.'], 'Rosa forgot her lunch.', 1, 'Searching her backpack and not finding her lunch bag shows she left it behind.'],
        [['Nina\'s family went to the pet store.', 'They looked at the fish tanks.', 'Nina picked out a fishbowl, colored gravel and a little castle.', 'They drove home.'], 'Nina is getting a pet fish.', 2, 'A fishbowl, gravel and a castle are things you buy for a pet fish. Looking at fish does not mean buying one.'],
        [['The audience took their seats.', 'The lights went down.', 'A man in a long cape walked onto the stage.', 'He pulled a rabbit out of an empty hat.'], 'The man is a magician.', 3, 'Pulling a rabbit out of an empty hat is a famous magic trick.'],
        [['Sam went to the park.', 'He brought his new kite.', 'He sat on a bench.', 'Leaves and paper cups were blowing across the grass.'], 'It is a windy day.', 3, 'Leaves and cups blowing around show the wind. Bringing a kite shows he HOPES it is windy, not that it is.'],
        [['Carmen opened her eyes.', 'Sunlight streamed through the curtains.', 'She stretched and rolled over.', 'The clock on her nightstand said 11:30.'], 'Carmen slept late.', 3, '11:30 is much later than most people wake up. Sunlight could mean any morning.'],
        [['The parking lot was full.', 'Fans wore team jerseys.', 'Inside, players dribbled up and down the court and shot at the hoops.', 'The crowd cheered.'], 'The people are watching a basketball game.', 2, 'Dribbling on a court and shooting at hoops is basketball. Jerseys and cheering fit any sport.'],
        [['Grandma came home from her trip.', 'She unpacked a bag full of seashells and a sandy beach towel.', 'She gave everyone a hug.', 'She sat down to rest.'], 'Grandma went to the beach.', 1, 'Seashells and a sandy beach towel come from the beach.'],
        [['Dina\'s cat would not come out from under the bed.', 'Dina put on her coat.', 'She took out the cat carrier.', 'A note on the fridge said, "Fluffy — vet checkup, 3:00."'], 'Dina is taking her cat to the vet.', 3, 'The note names a vet checkup for the cat. A carrier could be used for any trip.'],
    ];
    const CLUE_K = ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'];

    // ── Drawing conclusions (level 2): [text, conclusion, wrong[], why] ──
    const CONC = [
        ['Every spring, the Kims plant a garden. This year, a family of rabbits moved in under their shed. By June the lettuce was gone and the bean plants were nibbled bare. The tomatoes, which grew inside a wire cage, were fine.', 'The rabbits ate the plants that were not protected.', ['The Kims forgot to water the garden.', 'Rabbits do not eat vegetables.', 'The wire cage hurt the tomatoes.'], 'Only the caged tomatoes survived, and rabbits had moved in — so the rabbits ate what they could reach.'],
        ['When Leo got to the bus stop, nobody was there. He checked his watch: 8:15. The bus always came at 8:05. Far down the street, he saw a yellow bus full of kids turning the corner.', 'Leo missed the bus.', ['Leo was early for the bus.', 'The bus broke down.', 'There is no school today.'], 'He arrived ten minutes after the bus usually comes, and he sees it driving away full of kids.'],
        ['Maria put one bean plant on a dark closet shelf for two weeks. Its leaves turned pale and droopy. Her brother\'s plant, which sat on a sunny windowsill, grew three new leaves.', 'Plants need light to stay healthy.', ['Plants grow better in closets.', 'Maria\'s plant needed more darkness.', 'Plants do not need water.'], 'The plant in the dark got weak, and the plant in the sun grew — light makes the difference.'],
        ['The sign on the glass said, "Please do not tap on the glass." A boy tapped anyway, and the snake inside quickly slid under a rock to hide.', 'Tapping on the glass bothers the animals.', ['The snake wanted to play with the boy.', 'The snake enjoys loud noises.', 'The boy works at the zoo.'], 'The snake hid right after the tapping, which shows the noise upset it — that is why the sign is there.'],
        ['Jayden\'s soccer team practiced passing and shooting every day after school. At the start of the season, they lost every game. By the end, they had won five games in a row.', 'Practice helped the team get better.', ['The team never practiced.', 'The team lost more games at the end.', 'Jayden quit the team.'], 'They practiced every day and went from losing every game to winning five in a row.'],
        ['Ms. Ford\'s class read twenty books about bugs. They built an ant farm and kept a chart of the ants\' tunnels. On Friday, they invited parents to visit their "Insect Museum."', 'The class has been studying insects.', ['The class is afraid of bugs.', 'Ms. Ford teaches music.', 'The ants escaped.'], 'Books about bugs, an ant farm and an Insect Museum all show an insect study.'],
        ['Ellie opened her lunch bag and found a note: "Good luck today! Love, Mom." Inside was her favorite sandwich and a cookie shaped like a star.', 'Ellie has something important happening today.', ['Ellie\'s mom forgot to pack her lunch.', 'Ellie does not like cookies.', 'Ellie made her own lunch.'], '"Good luck today!" means something big is happening, like a test or a game.'],
        ['The "Fresh Bread" sign in the bakery window was turned off. The shelves were bare, and a worker was mopping the floor and stacking chairs on the tables.', 'The bakery is closing for the day.', ['The bakery just opened for the day.', 'The bakery has too much bread.', 'The worker is a customer.'], 'Bare shelves, a sign turned off, mopping and stacking chairs are what workers do at closing time.'],
        ['Penguins cannot fly, but their wings are shaped like stiff flippers. Penguins dive deep into icy water and can swim faster than most people can run.', 'Penguins use their wings to swim.', ['Penguins use their wings to fly.', 'Penguins do not like water.', 'Penguins live in hot deserts.'], 'Their wings are flippers and they are fast swimmers, so the wings help them swim.'],
        ['Dan\'s sneakers had holes at the toes. The laces had been knotted together where they broke, and his mom said the shoes were "held together by hope."', 'Dan needs new sneakers.', ['Dan just bought his sneakers.', 'Dan\'s sneakers are too big.', 'Dan never wears sneakers.'], 'Holes, broken laces and "held together by hope" show the shoes are worn out.'],
        ['Polar bears have thick fur and a layer of fat under their skin. Their paws are wide, with rough pads that grip the ice.', 'Polar bears are built for cold, icy places.', ['Polar bears live in rain forests.', 'Polar bears slip easily on ice.', 'Polar bears get cold easily.'], 'Thick fur, fat and paws that grip ice all help in a cold, icy home.'],
        ['The camp counselor blew her whistle three times. All the swimmers climbed out of the lake right away. Thunder rumbled in the distance.', 'Three whistles means "get out of the water."', ['The swimmers were tired of swimming.', 'The counselor was starting a race.', 'Thunder makes the lake warmer.'], 'Everyone left the water right after the signal, and thunder means swimming is unsafe.'],
        ['Before Mr. Okafor left for his vacation, he gave his neighbor a house key and asked her to water his plants, bring in his mail and feed his fish.', 'Mr. Okafor trusts his neighbor.', ['Mr. Okafor has no pets.', 'Mr. Okafor will be gone for only an hour.', 'Mr. Okafor does not like his neighbor.'], 'People only give a key and important jobs to someone they trust.'],
        ['In the old photo, Grandpa stood next to a car with big round headlights. A sign behind him showed that gas cost 30 cents a gallon.', 'The photo was taken a long time ago.', ['The photo was taken last week.', 'Grandpa never rode in a car.', 'Gas is cheaper today.'], 'Old-style cars and gas that cost 30 cents show the photo is from long ago.'],
        ['Hummingbirds beat their wings up to 80 times a second. To get enough energy, they must visit hundreds of flowers every day to sip nectar.', 'Flying takes a lot of energy for hummingbirds.', ['Hummingbirds rarely eat.', 'Hummingbirds fly slowly.', 'Hummingbirds eat only seeds.'], 'Their wings beat very fast, and they need hundreds of flowers a day for energy.'],
        ['The town pool usually has a long line on summer afternoons. Today the parking lot was empty, and a sign on the gate said, "Closed for Repairs."', 'Nobody can swim at the town pool today.', ['The pool is extra crowded today.', 'It is the middle of winter.', 'The pool will never open again.'], 'A "Closed" sign and an empty lot mean no swimming today. "Repairs" means it will reopen, not that it is closed forever.'],
        ['Nico checked out three books about volcanoes, built a model volcano for the science fair, and asked if the family could visit Hawaii to see real lava.', 'Nico is very interested in volcanoes.', ['Nico is afraid of volcanoes.', 'Nico does not like science.', 'Nico has already seen real lava.'], 'All his choices — books, project, trip — are about volcanoes.'],
        ['Each time the doorbell rang, Patches the cat ran and hid under the bed. When the guests left, she came out and curled up on the couch.', 'Patches is shy around visitors.', ['Patches loves meeting new people.', 'Patches is afraid of the couch.', 'Patches lives outside.'], 'She hides only when visitors come and comes out once they are gone.'],
        ['The old bridge had a sign: "Weight Limit 3 Tons." The huge cement truck stopped in front of it, turned around, and took the long way into town.', 'The truck was too heavy to cross the bridge.', ['The truck driver was afraid of water.', 'The bridge was closed for a parade.', 'The truck was out of gas.'], 'The driver turned back right at the weight-limit sign, so the truck was too heavy.'],
        ['When the power went out, the Garcias were not worried. They lit candles, found the flashlights in the hall closet right away, and played board games until the lights came back on.', 'The Garcias were prepared for a power outage.', ['The Garcias were scared of the dark.', 'The Garcias had no flashlights.', 'The power outage lasted for weeks.'], 'They knew where the flashlights were and stayed calm — they were ready.'],
        ['Mia pressed her face to the car window. Tall buildings rose on every side, taxis honked, and crowds of people hurried along the sidewalks.', 'Mia is in a big city.', ['Mia is on a farm.', 'Mia is in a small, quiet town.', 'Mia is at the beach.'], 'Tall buildings, taxis and crowds are signs of a big city.'],
        ['Cheetahs can run about 70 miles per hour, but only for short bursts. After a chase, a cheetah often has to rest for a while before it can even eat.', 'Running that fast tires a cheetah out.', ['Cheetahs can run fast all day long.', 'Cheetahs never chase their food.', 'Cheetahs are slow animals.'], 'They can sprint only briefly and must rest afterward, so it wears them out.'],
        ['Zoe\'s library book was due on Monday. On Sunday night she searched under her bed, in her backpack and behind the couch. Finally she found it in the dog\'s bed, a little chewed.', 'Zoe\'s dog had taken the book.', ['Zoe never looked for the book.', 'Zoe put the book in the dog bed on purpose.', 'The book was not a library book.'], 'The book was in the dog\'s bed with chew marks, so the dog took it.'],
        ['Every morning, Mr. Brown\'s rooster crowed loudly at 5 a.m. Last week, the family next door bought earplugs.', 'The rooster\'s crowing wakes up the neighbors.', ['The neighbors love the rooster\'s song.', 'The rooster crows only at night.', 'Mr. Brown does not have any animals.'], 'People buy earplugs to block noise, so the early crowing must be waking them.'],
        ['The library\'s new robot books were all checked out on the first day. Twelve students put their names on the waiting list, and the librarian ordered three more copies.', 'The robot books are very popular.', ['Nobody wants to read about robots.', 'The library has too many robot books.', 'The librarian does not like robots.'], 'Checked out right away, a long waiting list and extra copies ordered all show that many kids want these books.'],
        ['Kenji\'s puppy has chewed his sneaker, his baseball glove and the TV remote. Today Kenji found the puppy gnawing on a table leg.', 'The puppy likes to chew on things.', ['The puppy is afraid of shoes.', 'Kenji gave the puppy the remote to play with.', 'The puppy chews only its own toys.'], 'The puppy chews one thing after another, so chewing is a habit. Nothing says Kenji gave it the remote.'],
        ['Ari\'s tower of blocks fell over every time he built it taller than ten blocks. When he made the bottom four blocks wide, he built it twenty blocks high without a wobble.', 'A wider base makes a tower steadier.', ['Towers can never be taller than ten blocks.', 'The blocks were broken.', 'Narrow towers are the strongest.'], 'The only change was the wider bottom, and then the tall tower stood — so the wider base helped.'],
        ['The cookies on the top rack came out dark brown. The cookies on the bottom rack were pale and soft, even though both trays baked for the same amount of time.', 'The top of the oven was hotter than the bottom.', ['The bottom cookies baked longer.', 'Both racks were the same temperature.', 'The top cookies had no sugar.'], 'Same baking time but darker cookies on top means the top of the oven was hotter.'],
        ['Mr. Silva\'s fishing boat came back to the dock hours early. The sky had turned dark and greenish, the waves were tall and white, and the radio warned of strong winds.', 'Mr. Silva came back early because of dangerous weather.', ['Mr. Silva had caught too many fish.', 'Mr. Silva wanted to go swimming.', 'The weather was perfect for fishing.'], 'A dark sky, big waves and a wind warning are reasons to get off the water fast.'],
        ['On Monday the cafeteria served pizza, and almost nothing was left on the trays. On Tuesday it served fish sticks, and the trash cans were full of uneaten food.', 'Students liked the pizza more than the fish sticks.', ['Students ate every fish stick.', 'The fish sticks were the most popular lunch.', 'Nobody ate lunch on Monday.'], 'Little food was thrown away on pizza day and lots on fish-stick day, so students ate more of the pizza.'],
        ['Ella\'s bean plant leaned toward the window. She turned the pot around, and a few days later the plant had bent back toward the window again.', 'The plant grows toward the light.', ['The plant is trying to get away from the window.', 'Ella forgot to water the plant.', 'Plants cannot bend at all.'], 'No matter which way Ella turns it, the plant bends toward the window — where the sunlight comes in.'],
        ['Whenever Rosa\'s grandmother visits, she brings homemade tamales, asks to see Rosa\'s newest drawings and stays up late playing cards with her.', 'Rosa and her grandmother are close.', ['Rosa\'s grandmother does not like to cook.', 'Rosa\'s grandmother has visited only once.', 'Rosa does not enjoy her grandmother\'s visits.'], 'Cooking for Rosa, caring about her drawings and spending time with her on every visit show a close, loving bond.'],
        ['A sign at the campground said, "Bears are active in this area." Every campsite had a heavy metal box with a tricky latch for storing food.', 'The boxes keep bears from getting the campers\' food.', ['The boxes are for storing tents.', 'Bears like to sleep in metal boxes.', 'There are no bears near the campground.'], 'The bear warning plus a strong food box with a latch bears cannot open shows the boxes protect food from bears.'],
        ['Twelve-year-old Mai was chosen to play a solo at the orchestra\'s spring concert. She has played the violin since she was four and practices two hours every day.', 'Mai is a skilled violinist.', ['Mai just started playing the violin.', 'Mai does not like music.', 'Mai never practices.'], 'Eight years of playing, daily practice and being picked for a solo all show skill.'],
        ['At the museum, a long line stretched outside the dinosaur hall, while the rock and mineral room was almost empty. The gift shop sold out of dinosaur T-shirts by noon.', 'The dinosaur exhibit is the most popular part of the museum today.', ['Nobody visited the museum today.', 'The rock room is the most popular part.', 'The museum does not have any dinosaurs.'], 'A long line and sold-out dinosaur shirts, compared with an empty rock room, show the dinosaurs draw the biggest crowd.'],
        ['When Jamal\'s family got home, the kitchen trash can was tipped over and garbage was spread across the floor. Their dog, Biscuit, was asleep on the couch with a banana peel stuck to his ear.', 'Biscuit got into the trash.', ['Jamal tipped over the trash before he left.', 'Biscuit stayed off the couch all day.', 'The trash can fell over by itself.'], 'A banana peel on Biscuit\'s ear is evidence that he was in the garbage.'],
        ['Anteaters have no teeth. They have long, sticky tongues and strong, sharp claws for tearing open ant hills and termite mounds.', 'An anteater\'s body is built for eating ants and termites.', ['Anteaters chew their food carefully.', 'Anteaters eat mostly fruit.', 'Anteaters use their claws to crack nuts.'], 'Claws that tear open ant hills and a sticky tongue to scoop up insects are perfect tools for eating ants. With no teeth, they cannot chew.'],
        ['After the storm, the Ramirez family found roof shingles scattered across the yard. Water was dripping from the attic ceiling into a bucket.', 'The storm damaged the roof.', ['Someone left a faucet running in the attic.', 'The storm missed their house.', 'The shingles fell off years ago.'], 'Shingles blown into the yard and rain dripping inside right after the storm show the roof was damaged.'],
        ['Olivia\'s class planted sunflower seeds in twenty cups. Ten cups were watered every day, and ten were not watered at all. After two weeks, only the watered cups had sprouts.', 'Seeds need water to sprout.', ['Seeds sprout better without water.', 'Sunflowers sprout in two hours.', 'All the seeds were bad.'], 'The only difference between the cups was water, and only the watered seeds sprouted. The seeds were not all bad — half of them grew.'],
        ['Grandpa\'s old radio used to work only if he tapped the side of it. Last night it would not turn on at all, even after he tapped it, changed the batteries and tried a new outlet.', 'The radio is broken.', ['The radio is brand-new.', 'The batteries were the problem.', 'Tapping always fixes the radio.'], 'He tried taps, new batteries and a new outlet, and nothing worked — the radio itself is broken.'],
        ['A crowd on the sidewalk was looking up and pointing. A firefighter climbed a long ladder toward an oak tree, where a small orange cat clung to a high branch, meowing.', 'The cat is stuck in the tree.', ['The firefighter is picking acorns.', 'The crowd is waiting for a bus.', 'The cat is enjoying its nap.'], 'A meowing cat clinging to a high branch and a firefighter climbing toward it mean the cat cannot get down.'],
        ['Whenever Lucas walks past the bakery, he slows down, sniffs the air and gazes through the window at the cinnamon rolls. He has saved his allowance for two weeks.', 'Lucas wants to buy a cinnamon roll.', ['Lucas works at the bakery.', 'Lucas dislikes the smell of baking.', 'Lucas is always in a hurry.'], 'Slowing down, sniffing, staring at the rolls and saving money all point to wanting one.'],
        ['Baby sea turtles hatch on the beach at night and crawl toward the brightest light, which is usually the moon shining on the ocean. Some beach towns now ask people to turn off outdoor lights during hatching season.', 'Bright town lights can lead baby turtles the wrong way.', ['Baby turtles hatch in the daytime.', 'Baby turtles want to live on land.', 'The towns turn off lights so tourists can sleep.'], 'The turtles head for the brightest light. If a town is brighter than the moon on the water, they would crawl toward the town instead of the sea.'],
        ['Ms. Tran\'s students keep asking to stay in from recess to finish their comic books. Some even draw comics at home and bring them in to share.', 'The students enjoy making comic books.', ['The students do not like to draw.', 'Ms. Tran makes them stay in at recess.', 'Recess has been canceled.'], 'Giving up recess and drawing at home by choice show they love making comics. They ASK to stay in, so Ms. Tran is not making them.'],
        ['Geese and swallows fly south in the fall, when insects and plants begin to disappear in the north. They fly back north in the spring, when insects and plants are plentiful again.', 'These birds move to wherever they can find food.', ['These birds never come back north.', 'These birds prefer to eat snow.', 'These birds fly south to find colder weather.'], 'They leave when food runs low and return when food comes back, so they follow their food.'],
        ['The first time Ruby rode her bike without training wheels, she fell twice. She kept trying every afternoon, and by Saturday she was riding all the way around the block.', 'Ruby got better because she kept practicing.', ['Ruby gave up on riding.', 'Ruby never fell.', 'Ruby\'s bike was broken.'], 'She fell at first, practiced every day and then rode around the block — practice made her better.'],
        ['In one corner of the cornfield, the stalks were knocked flat in a wide path. Big hoofprints led from the flattened corn to a broken spot in the fence.', 'A large animal broke through the fence and trampled the corn.', ['The farmer cut the corn in that corner.', 'The corn grew flat on purpose.', 'A tornado flattened the whole farm.'], 'Hoofprints lead from the flattened corn to the broken fence, so a big hoofed animal came through.'],
        ['The class hamster, Peanut, stuffed sunflower seeds into his cheeks until they bulged. Then he scurried into his little wooden house and came back out with flat cheeks.', 'Peanut stores food inside his house.', ['Peanut swallowed all the seeds at once.', 'Peanut does not like sunflower seeds.', 'Peanut has a toothache.'], 'He carries seeds in his cheeks into the house and comes out without them, so he leaves them there.'],
        ['Every spring the creek behind the school floods after the snow melts. This year there was hardly any snow all winter, and the creek stayed inside its banks.', 'Melting snow is what usually makes the creek flood.', ['The creek floods every single year.', 'The creek dried up completely.', 'Snow keeps the creek from flooding.'], 'The creek floods when lots of snow melts. With almost no snow this year, it did not flood.'],
    ];

    // ── Predictions (level 2): [text, answer, wrong[], why] ──
    const PRED = [
        ['Dark clouds rolled in. The wind picked up, and Mom looked at the laundry hanging on the clothesline in the yard.', 'Mom will bring in the laundry before it rains.', ['Mom will hang up more laundry.', 'Mom will take a nap in the yard.', 'Mom will open all the windows.'], 'Dark clouds and wind mean rain is coming, and Mom is looking at the laundry she does not want to get wet.'],
        ['Jake\'s ice cream cone was dripping onto his hand. It was 95 degrees, and he was still talking instead of eating.', 'The ice cream will melt even more.', ['The ice cream will freeze harder.', 'Jake will put on a winter coat.', 'Jake will buy a hot drink.'], 'Ice cream melts fast at 95 degrees, and it is already dripping.'],
        ['Tia set her glass of juice at the very edge of the table. Her puppy was chasing its tail nearby, bumping into everything.', 'The puppy may knock over the juice.', ['The puppy will pour more juice.', 'The juice will move to the middle by itself.', 'The puppy will wash the glass.'], 'A wild puppy bumping into things near a glass on the edge will likely knock it over.'],
        ['Leo studied his spelling words every night for a week. When the test began, he knew every word by heart.', 'Leo will do well on the test.', ['Leo will forget every word.', 'Leo will skip the test.', 'Leo will fail the test.'], 'He studied all week and knows every word.'],
        ['The sign on the bench said "Wet Paint." Emma was reading her book as she walked, and she sat right down on the bench.', 'Emma will get paint on her clothes.', ['Emma will paint the bench.', 'Emma will read the sign out loud.', 'The paint will be dry already.'], 'She sat on wet paint without seeing the sign.'],
        ['The baby bird flapped its wings harder each day. Today it hopped to the edge of the nest and spread its wings wide.', 'The bird will try to fly.', ['The bird will build its own nest.', 'The bird will go back inside its egg.', 'The bird will swim away.'], 'It has been practicing flapping and is now at the edge with wings spread.'],
        ['Ravi\'s friends hid behind the couch in the dark. They heard footsteps and a key turning in the front door.', 'They will jump out and shout "Surprise!"', ['They will fall asleep.', 'They will climb out the window.', 'They will start cleaning the house.'], 'Hiding in the dark as someone arrives is how a surprise party starts.'],
        ['Marta forgot her umbrella. As she stepped off the bus, raindrops began to fall harder and harder.', 'Marta will get wet.', ['Marta will stay dry.', 'Marta will go sledding.', 'Marta will put on sunglasses.'], 'Heavy rain + no umbrella = wet.'],
        ['The candle inside the jar flickered. Ana had just screwed the lid on tight, so no new air could get in.', 'The flame will go out.', ['The flame will grow bigger.', 'The jar will fill with water.', 'The candle will grow taller.'], 'A flame needs air. With the lid sealed, it uses up the air and goes out.'],
        ['Kevin\'s kite climbed higher and higher. Then, with a snap, the string broke.', 'The kite will drift away.', ['The kite will fly back to Kevin\'s hand.', 'Kevin will float into the sky.', 'The string will fix itself.'], 'Without the string, nothing holds the kite, so the wind carries it off.'],
        ['Every time Rosa\'s cat hears the can opener, it races to the kitchen. Rosa just picked up the can opener.', 'The cat will run to the kitchen.', ['The cat will hide under the bed.', 'The cat will open the can.', 'The cat will go outside to play.'], 'The cat always comes when it hears the can opener — that pattern predicts what happens next.'],
        ['Mr. Kim\'s car had a flat tire. He opened the trunk and took out the spare tire and a jack.', 'He will change the tire.', ['He will sell the car.', 'He will wash the car.', 'He will drive on the flat tire all day.'], 'A spare tire and a jack are what you use to change a flat.'],
        ['The snowman had a carrot nose and coal eyes. The next morning, the sun came out and the temperature rose to 60 degrees.', 'The snowman will start to melt.', ['The snowman will grow bigger.', 'More snow will fall on it.', 'The carrot will turn into ice.'], 'Snow melts in warm sunshine.'],
        ['Grace looked at the long line for the roller coaster, then at her watch. The park closed in ten minutes.', 'Grace will not have time to ride the roller coaster.', ['Grace will ride it three times.', 'The park will stay open all night.', 'Grace will be first in line.'], 'A long line and only ten minutes left mean she will not get a turn.'],
        ['Sam planted a bean seed in a cup of soil, watered it, and set it on a sunny windowsill.', 'In a few days, a sprout will appear.', ['The seed will turn into a rock.', 'The cup will float away.', 'The soil will turn into water.'], 'Seeds with soil, water and sun sprout.'],
        ['The class had been working quietly all morning. Then the teacher said, "Put your books away and line up. Grab your jackets!"', 'The students will go outside.', ['The students will take a test.', 'The students will start a math lesson.', 'The students will go to sleep.'], 'Putting books away, lining up and grabbing jackets mean they are going outside.'],
        ['Fatima had saved $18. The book she wanted cost $20. Then her grandma handed her a birthday card with a five-dollar bill inside.', 'Fatima will be able to buy the book.', ['The book will cost more.', 'Fatima will give the book away.', 'Fatima will still be two dollars short.'], '$18 + $5 = $23, which is more than $20.'],
        ['Max\'s little sister built a tall tower of blocks. Max\'s big dog wagged its long tail as it walked right next to the tower.', 'The dog\'s tail may knock the tower over.', ['The tower will grow taller by itself.', 'The dog will build its own tower.', 'The blocks will stick together forever.'], 'A wagging tail swinging by a tall tower will likely knock it down.'],
        ['The bread dough sat in a warm spot under a towel. The recipe said, "Let the dough rise for one hour."', 'The dough will get bigger.', ['The dough will shrink to nothing.', 'The dough will turn into cookies.', 'The towel will bake.'], '"Rise" means the dough puffs up and grows bigger.'],
        ['Lucy dropped her phone on the sand near the water. A big wave was rushing up the beach toward it.', 'The wave may wash over the phone.', ['The wave will dry the phone.', 'The phone will call Lucy.', 'The wave will stop before it moves.'], 'The wave is heading straight for the phone lying in its path.'],
        ['The puppy hadn\'t been outside all afternoon. It whined, scratched at the back door and looked at Dad.', 'Dad will let the puppy outside.', ['Dad will give the puppy a bath.', 'The puppy will fall asleep at the door.', 'Dad will close all the doors.'], 'A puppy scratching at the door and whining wants to go out, and Dad is the one it is asking.'],
        ['The ice on the pond was cracking. A sign said "Danger: Thin Ice." Jonah stopped at the edge with his skates in his hand.', 'Jonah will not skate on the pond.', ['Jonah will skate to the middle.', 'The ice will get thicker right away.', 'Jonah will go swimming.'], 'He stopped at the edge after seeing cracking ice and a warning sign.'],
        ['Jada carried a tall stack of plates toward the kitchen. She was looking over the top of the stack and did not see the dog\'s toy on the floor in front of her.', 'Jada will trip and may drop the plates.', ['The plates will float in the air.', 'Jada will juggle the plates.', 'The dog will put the toy away.'], 'She cannot see the toy in her path, so she will probably trip, and a tall stack is easy to drop.'],
        ['Oscar left his chocolate bar on the car dashboard. It was a hot, sunny afternoon, and all the car windows were rolled up.', 'The chocolate will melt.', ['The chocolate will freeze.', 'The chocolate will get bigger.', 'The windows will roll down by themselves.'], 'A closed car in hot sun gets very hot inside, and chocolate melts in heat.'],
        ['The kitten crouched low and wiggled its back end. A ball of yarn rolled slowly across the floor in front of it.', 'The kitten will pounce on the yarn.', ['The kitten will fall asleep.', 'The kitten will knit a scarf.', 'The yarn will chase the kitten.'], 'Crouching low and wiggling is what a cat does right before it pounces.'],
        ['Ms. Lee\'s class needed just one more marble in the jar to earn a pizza party. Today everyone cleaned up quickly and quietly without being asked, and Ms. Lee smiled and reached for the bag of marbles.', 'The class will earn the last marble and get a pizza party.', ['The class will lose all their marbles.', 'Ms. Lee will take away the jar.', 'The class will have to wait until next year.'], 'They needed one marble, they behaved well, and Ms. Lee is reaching for the marbles.'],
        ['A squirrel ran back and forth along the fence, staring at the bird feeder hanging from a branch just a short jump away. It crouched and flicked its tail.', 'The squirrel will jump to the bird feeder.', ['The squirrel will fly away like a bird.', 'The squirrel will fill the feeder for the birds.', 'The squirrel will fall asleep on the fence.'], 'It keeps staring at the feeder, which is close, and crouches as if getting ready to leap.'],
        ['Ben\'s tablet battery showed 2%. He was in the middle of a long video call with his grandma, and his charger was in his other backpack at school.', 'The tablet will shut off soon.', ['The battery will fill up by itself.', 'The call will go on all night.', 'Ben will find a charger in his pocket.'], 'At 2% with no charger, the battery will run out very soon.'],
        ['Every day at noon, the ducks swim to the dock where Mrs. Oh tosses them duck food. It is 11:58, and Mrs. Oh is walking toward the dock with her bag of duck food.', 'The ducks will swim to the dock.', ['The ducks will fly south.', 'The ducks will hide in the reeds.', 'Mrs. Oh will eat the duck food herself.'], 'The ducks always come at noon, and it is almost noon — the pattern tells you what will happen.'],
        ['Lily blew up the balloon bigger and bigger. Its rubber stretched so thin you could almost see through it, and she took another deep breath.', 'The balloon will pop.', ['The balloon will shrink.', 'The balloon will turn into a kite.', 'The balloon will get thicker.'], 'A balloon stretched very thin will burst if more air is blown in.'],
        ['The sky was clear and the full moon was bright. Dad set up the telescope in the backyard and called, "Come look, everybody!"', 'The family will look at the moon through the telescope.', ['The family will go swimming.', 'Dad will put the telescope away without using it.', 'The family will watch the sunrise.'], 'A clear sky, a bright moon and Dad calling everyone to the telescope mean they will look through it.'],
        ['Aria planted tulip bulbs in the fall. Now it is spring, and green shoots with fat buds are poking up out of the soil.', 'The tulips will bloom soon.', ['The bulbs will turn into potatoes.', 'The shoots will sink back into the ground.', 'The buds will fall off before they open.'], 'Tulips planted in fall come up in spring, and fat buds are about to open into flowers.'],
        ['The teacher said, "Whoever cleans up first gets to feed the fish." Noah quickly put away his crayons, threw out his scraps and sat up straight before anyone else.', 'Noah will get to feed the fish.', ['Noah will lose his crayons.', 'The fish will feed Noah.', 'Nobody will feed the fish today.'], 'The first one cleaned up wins the job, and Noah finished before anyone else.'],
        ['The water in the pot was bubbling hard. Grandma picked up the box of spaghetti and tore it open.', 'Grandma will put the spaghetti into the boiling water.', ['Grandma will put the spaghetti in the freezer.', 'The water will turn into ice.', 'Grandma will plant the spaghetti.'], 'Spaghetti is cooked in boiling water, and the water is ready.'],
        ['The prize was a new bike. Lena\'s raffle ticket said 482. The announcer reached into the bucket, pulled out a ticket and began to read, "Four… eight… two!"', 'Lena will win the bike.', ['Lena will lose her ticket.', 'The announcer will read a different number.', 'Lena will give the bike to the announcer.'], 'The number read out matches Lena\'s ticket, 482.'],
        ['The store\'s windows were dark. A sign on the door said "Closed for the Holiday." Rex rattled the locked handle and sighed.', 'Rex will not be able to shop at the store today.', ['Rex will shop there in a minute.', 'The store will open early for Rex.', 'Rex will work at the store today.'], 'The store is closed for the holiday and the door is locked.'],
        ['Mo\'s little brother grabbed the last cookie on the plate. Mo, who had been waiting for it all afternoon, frowned and opened his mouth.', 'Mo will complain that he wanted the cookie.', ['Mo will thank his brother.', 'Mo will start to sing.', 'Mo will bake a cake right away.'], 'Mo wanted the cookie, is frowning and is about to speak, so he will most likely complain.'],
    ];

    // ── Valid generalizations (level 3): [text, valid, wrong[], why] ──
    const GEN = [
        ['Most birds can fly, but penguins, ostriches and emus cannot. Ostriches run fast instead, and penguins swim.', 'Some birds cannot fly.', ['All birds can fly.', 'No birds can swim.', 'Birds that cannot fly are always slow.'], 'The text names birds that cannot fly, so "some" is supported. "All," "no" and "always" are too strong — and ostriches run fast.'],
        ['In a survey of our class, 22 of 25 students said recess is their favorite part of the day. Two said lunch, and one said art.', 'Most students in our class like recess best.', ['Every student in our class likes recess best.', 'Nobody in our class likes art.', 'All kids everywhere like recess best.'], '22 of 25 is "most," not "every." One student chose art, and the survey was only one class.'],
        ['Many desert animals sleep during the hot day and come out at night when it is cooler. Kit foxes, owls and some lizards do this.', 'Many desert animals are active at night.', ['All desert animals sleep at night.', 'No desert animals come out at night.', 'Every lizard sleeps all day.'], 'The text says "many," and only "some" lizards. The other choices use all/no/every.'],
        ['Frogs, toads and salamanders are amphibians. Most amphibians lay their eggs in water.', 'Most amphibians lay their eggs in water.', ['All amphibians lay their eggs on land.', 'No frogs lay eggs in water.', 'Every animal that lays eggs is an amphibian.'], 'The text says "most," which matches. The others are overgeneralizations or contradict the text.'],
        ['Most spiders spin webs to catch food. Wolf spiders and jumping spiders, though, hunt by chasing or pouncing on insects.', 'Not all spiders use webs to catch food.', ['All spiders spin webs to catch food.', 'No spiders spin webs.', 'Wolf spiders catch their food in webs.'], 'Wolf spiders and jumping spiders hunt without webs, so not ALL spiders use webs.'],
        ['Our city\'s buses come every 10 minutes during the day, but only once an hour late at night.', 'It usually takes longer to catch a bus late at night.', ['Buses never run at night.', 'Buses always come every 10 minutes.', 'Nobody rides the bus during the day.'], 'Once an hour is much less often than every 10 minutes. "Never" and "always" are wrong.'],
        ['Many plants have flowers. Some, like ferns and mosses, never make flowers. Ferns spread by tiny spores instead of seeds.', 'Some plants do not make flowers.', ['All plants make flowers.', 'No plants make flowers.', 'Ferns grow the biggest flowers.'], 'Ferns and mosses have no flowers, so "some plants do not" is supported.'],
        ['This winter, mountain towns got several feet of snow. Towns in the valley got only a few inches.', 'The mountains got more snow than the valley this winter.', ['It never snows in the valley.', 'The valley got more snow than the mountains.', 'Mountain towns get several feet of snow every single day.'], 'Several feet is more than a few inches. The valley did get some snow, so "never" is wrong.'],
        ['Most mammals give birth to live babies. The platypus and the echidna are rare mammals that lay eggs.', 'Almost all mammals give birth to live babies.', ['All mammals lay eggs.', 'No mammals lay eggs.', 'Every animal that lays eggs is a mammal.'], 'Only a couple of rare mammals lay eggs, so "almost all" give birth to live babies.'],
        ['In our school garden, the tomatoes in the sunny beds grew big and red. The ones planted in the shade of the oak tree stayed small and green.', 'In our garden, the tomatoes grew better in the sun.', ['All plants grow better in the shade.', 'The oak tree made the tomatoes grow big.', 'Tomatoes in the shade grew the biggest.'], 'The sunny tomatoes did better — that is what the text shows, only about this garden.'],
        ['Most of the dogs at the shelter were adopted within a month. A few older dogs waited longer, but they found homes too.', 'Most dogs at the shelter found homes quickly.', ['Older dogs never get adopted.', 'Every dog was adopted within a week.', 'Nobody wants to adopt dogs.'], 'The text says "most" in a month, and the older dogs did find homes, so "never" is wrong.'],
        ['Many inventors fail again and again before they succeed. Thomas Edison tested thousands of materials before he found one that made a long-lasting light bulb.', 'Inventors often fail before they succeed.', ['Inventors always succeed on the first try.', 'Edison never made a mistake.', 'Every invention is a light bulb.'], 'The text says "many" inventors fail first, and Edison tested thousands of materials.'],
        ['In the Arctic, some animals — such as the arctic fox and the arctic hare — grow white fur in winter. White fur helps them blend in with the snow.', 'Some Arctic animals change color to hide in the snow.', ['All animals turn white in winter.', 'Arctic foxes are white all year long.', 'No Arctic animals can blend in.'], 'The text names some animals that grow white fur in winter. "All animals" is too broad, and "white in winter" means not all year.'],
        ['In our class, the students who read for 20 minutes every night raised their reading scores the most this year.', 'Reading every night seems to help reading skills.', ['Reading at night makes scores go down.', 'Students who read every night got every question right.', 'Nobody\'s reading score went up.'], 'The nightly readers improved the most, which supports this careful "seems to help." No one got a perfect score in the text.'],
        ['Many fruits, like apples, peaches and cherries, grow on trees. Others, like strawberries and watermelons, grow on plants close to the ground.', 'Fruits grow in different ways.', ['All fruits grow on trees.', 'No fruits grow on trees.', 'Strawberries grow on tall trees.'], 'Some grow on trees and some near the ground, so fruits grow in different ways.'],
        ['During the school food drive, most classes collected more than 50 cans. Room 12 collected 210 cans, the most of any class.', 'Most classes collected more than 50 cans.', ['Every class collected 210 cans.', 'Room 12 collected the fewest cans.', 'No class collected any cans.'], 'This repeats what the text says with "most." Room 12 collected the MOST, not the fewest.'],
        ['Most cats dislike getting wet. But a few kinds of cats, such as the Turkish Van, seem to enjoy swimming.', 'Not every cat dislikes water.', ['All cats love water.', 'All cats hate water.', 'Turkish Vans are afraid of water.'], 'Most cats dislike water, but some enjoy it, so "not every cat" is correct.'],
        ['Many of the oldest buildings in our town are made of brick. Many newer buildings are made of glass and steel.', 'The materials used for buildings in our town have changed over time.', ['Every building in town is made of brick.', 'No buildings in town are made of glass.', 'The brick buildings are the newest ones.'], 'Older buildings are brick and newer ones are glass and steel, so materials changed.'],
        ['Most volcanoes are found near the edges of the giant plates that make up Earth\'s crust. A few, like the ones in Hawaii, are in the middle of a plate.', 'Most volcanoes are near plate edges, but not all.', ['All volcanoes are near plate edges.', 'There are no volcanoes in Hawaii.', 'Volcanoes are never near plate edges.'], 'The text says "most" are near edges and gives Hawaii as an exception.'],
        ['Our town\'s summer reading club had 300 members this year. Most members said in a survey that the club was their favorite summer activity.', 'Most club members enjoyed the reading club.', ['Every kid in town joined the reading club.', 'No members enjoyed reading this summer.', 'All members said swimming was their favorite.'], 'The survey says "most members" liked it best. Nothing says every kid in town joined.'],
        ['Many people in our town ride bikes to work. Most of them say biking saves money and keeps them healthy. A few say they drive instead when it snows.', 'Many bike riders in our town think biking is good for them.', ['Everyone in town rides a bike to work.', 'Nobody in our town drives.', 'All bike riders drive when it rains.'], 'Most riders say biking keeps them healthy, so "many think it is good for them" is supported. Only a few drive, and only when it snows.'],
        ['Some trees, like maples and oaks, lose their leaves every fall. Others, like pines and spruces, keep their needles all year.', 'Not all trees lose their leaves in the fall.', ['All trees lose their leaves in the fall.', 'No trees lose their leaves.', 'Pine trees lose their needles every fall.'], 'Pines and spruces keep their needles, so not ALL trees lose their leaves.'],
        ['Most snakes are not dangerous to people. Only a small number of kinds have venom strong enough to cause harm.', 'Most snakes are harmless to people.', ['All snakes are dangerous.', 'No snakes have venom.', 'Every snake has strong venom.'], 'The text says "most" are not dangerous and only a few have strong venom.'],
        ['In Ms. Ali\'s class, 18 students walk to school, 6 ride the bus and 2 get rides from their parents.', 'Most students in Ms. Ali\'s class walk to school.', ['Every student in the class walks to school.', 'No one in the class rides the bus.', 'Most students in every school walk.'], '18 of 26 is most. Six ride the bus, and the numbers are only for one class, not every school.'],
        ['Most fish breathe through gills and spend their whole lives in water. A few, like the lungfish, can also gulp air.', 'Some fish can breathe air.', ['No fish can breathe air.', 'All fish breathe only air.', 'Every fish has lungs.'], 'The lungfish is one example, so "some" is right. "No," "all" and "every" are too strong.'],
        ['In a taste test at our school, 40 students tried two kinds of apples. Thirty-one liked the Honeycrisp better, and nine liked the Gala better.', 'Most students in the taste test liked Honeycrisp better.', ['Every student liked Honeycrisp better.', 'Nobody liked Gala apples.', 'All people everywhere prefer Honeycrisp.'], '31 of 40 is most. Nine liked Gala, and the test was only at one school.'],
        ['Many dogs love to play fetch. Some dogs, though, would rather play tug-of-war with a rope or just nap in the sun.', 'Not every dog likes playing fetch best.', ['All dogs love to play fetch.', 'No dogs play fetch.', 'Dogs never nap in the sun.'], 'Some dogs prefer tug-of-war or napping, so not every dog likes fetch best.'],
        ['Most of Earth\'s fresh water is frozen in glaciers and ice sheets. Only a small part is in lakes and rivers.', 'Most of Earth\'s fresh water is frozen.', ['All fresh water is in rivers.', 'Lakes hold most of Earth\'s fresh water.', 'None of Earth\'s water is frozen.'], 'The text says "most" fresh water is in glaciers and ice sheets, and only a small part is in lakes and rivers.'],
        ['Most of the students who tried out for the school play got a part. A few were asked to help build the sets instead.', 'Most students who tried out got a part in the play.', ['Every student who tried out got a part.', 'Nobody helped build the sets.', 'All the students in the school were in the play.'], 'The text says "most" got a part; a few built sets instead.'],
        ['Many kinds of bats eat insects. Some bats eat fruit, and a few kinds drink nectar from flowers.', 'Different kinds of bats eat different foods.', ['All bats eat only insects.', 'No bats eat fruit.', 'Every bat drinks nectar.'], 'Insects, fruit and nectar are all named, so bats eat different foods.'],
        ['On our street, most houses have a tree in the front yard. The Smiths and the Wongs have vegetable gardens there instead.', 'Most houses on our street have a front-yard tree.', ['Every house on the street has a tree in front.', 'No houses on the street have gardens.', 'All gardens have trees in them.'], 'The text says "most," and two houses have gardens instead.'],
        ['Almost every kind of bird builds some kind of nest. Emperor penguins, though, hold their egg on their feet instead.', 'Not all birds build nests.', ['All birds build nests.', 'No birds build nests.', 'Penguins always lay eggs in trees.'], 'Emperor penguins do not build nests, so "not all" is correct. "Almost every" means most still do, so "no birds" is wrong.'],
        ['Our town library is busiest on Saturdays. On weekdays it is usually quiet until school lets out.', 'The library usually has the most visitors on Saturdays.', ['Nobody visits the library on weekdays.', 'The library is always quiet.', 'The library is busiest on Monday mornings.'], 'The text says it is busiest on Saturdays. "Usually quiet until school lets out" means people do come on weekdays.'],
        ['Most planets in our solar system have at least one moon. Mercury and Venus have none.', 'Most planets in our solar system have moons.', ['Every planet has a moon.', 'No planets have moons.', 'Venus has the most moons.'], 'Six of the eight planets have moons. Mercury and Venus are the exceptions, so "every" is wrong.'],
        ['Many students in Room 4 bring their lunch from home. But on pizza Fridays, most of them buy lunch at school.', 'On Fridays, most Room 4 students buy lunch at school.', ['Room 4 students never buy lunch.', 'Every student brings lunch every day.', 'Nobody in Room 4 likes pizza.'], 'The text says most buy lunch on pizza Fridays. "Never" and "every day" are contradicted.'],
        ['Most cacti grow in hot, dry deserts. A few kinds grow in rain forests, where they hang from tree branches.', 'Most cacti grow in deserts, but some do not.', ['All cacti grow in deserts.', 'No cacti grow in deserts.', 'Cacti never grow on trees.'], 'The text says "most," and the rain-forest cacti are the exception.'],
        ['Picture books for young children usually have a picture on every page. Chapter books for older readers often have only a few pictures, or none at all.', 'Books for younger readers usually have more pictures.', ['All books have pictures on every page.', 'Chapter books always have more pictures.', 'No books have pictures.'], 'Picture books have a picture on almost every page, and chapter books have few or none.'],
        ['At the park on Saturday, most of the kids were playing soccer. A few were on the swings, and two were flying kites.', 'Most of the kids at the park on Saturday were playing soccer.', ['Every kid at the park was playing soccer.', 'Nobody at the park was flying kites.', 'Kids always play soccer at that park.'], 'The text says "most," and it is only about one Saturday — not "always."'],
    ];

    // ── It Says / I Say / And So (level 3, open): [text, question, sample] ──
    const SAYS = [
        ['Grace dragged her feet all the way to the dentist\'s office. In the waiting room she squeezed Dad\'s hand and kept asking, "Will it hurt?"', 'How does Grace feel about going to the dentist?', '<b>It says:</b> Grace dragged her feet, squeezed Dad\'s hand and kept asking, "Will it hurt?" <b>I say:</b> People drag their feet when they don\'t want to go somewhere, and they ask if something will hurt when they are afraid. <b>And so:</b> Grace is nervous and scared about the dentist.'],
        ['When Mr. Ruiz got home, the couch cushions were on the floor, a plant was tipped over and dirt was all over the rug. The new puppy wagged its tail. It had dirt on its nose.', 'What happened while Mr. Ruiz was away?', '<b>It says:</b> The cushions were on the floor, a plant was tipped over and the puppy had dirt on its nose. <b>I say:</b> Puppies get into things when they are left alone, and dirt on its nose means it was digging in the plant. <b>And so:</b> The puppy made the mess while Mr. Ruiz was gone.'],
        ['Hiro\'s grandmother squinted at the menu. She held it far from her face, then patted her pockets and her purse. "Now where did I put them?" she said.', 'What is Grandma looking for, and why?', '<b>It says:</b> She squinted, held the menu far away and patted her pockets, asking where she put "them." <b>I say:</b> People who need reading glasses squint and hold things far away to read. <b>And so:</b> Grandma is looking for her reading glasses so she can read the menu.'],
        ['The kids spread their towels on the sand, but nobody went into the water. A lifeguard stood next to a red flag and blew his whistle whenever anyone walked near the big, crashing waves.', 'Why didn\'t anyone go swimming?', '<b>It says:</b> A lifeguard stood by a red flag and blew his whistle when anyone went near the big, crashing waves. <b>I say:</b> A red flag at the beach is a warning, and lifeguards blow whistles to keep people out of danger. <b>And so:</b> The waves were too dangerous, so swimming was not allowed.'],
        ['Kayla gave her last granola bar to a new girl who had forgotten her snack. Later, she stayed to help Mr. Brown carry boxes even though her friends were waiting for her to play.', 'What kind of person is Kayla?', '<b>It says:</b> Kayla gave away her last granola bar and stayed to help carry boxes while her friends waited. <b>I say:</b> People who give up things they want to help others are kind and generous. <b>And so:</b> Kayla is kind, generous and helpful.'],
        ['The lights in the gym were off. Twenty kids crouched behind the bleachers, giggling and whispering, "Shhh!" Coach Ellis peeked through the door, gave a thumbs-up and opened it wide.', 'What is about to happen?', '<b>It says:</b> The lights are off, the kids are hiding and whispering "Shhh!" and Coach Ellis gives a thumbs-up before opening the door. <b>I say:</b> People hide quietly in the dark when they are planning a surprise. <b>And so:</b> Someone is about to walk in, and the kids will jump out to surprise them.'],
        ['The trail was muddy and covered with broken twigs. Several trees had fallen across the path, and the creek was so full that it spilled over its banks.', 'What happened here recently?', '<b>It says:</b> The trail is muddy, trees have fallen and the creek is spilling over its banks. <b>I say:</b> Heavy rain and strong winds make mud, knock down trees and fill up creeks. <b>And so:</b> A big storm passed through here recently.'],
        ['Diego opened his lunch bag and his face fell. Inside was a tiny peanut butter sandwich cut into a star and a juice box with a cartoon bunny on it. His little brother\'s bag, with DIEGO written on it, was nowhere to be found.', 'What happened to Diego\'s lunch?', '<b>It says:</b> Diego\'s bag had a tiny star sandwich and a bunny juice box, and the bag with his name on it was missing. <b>I say:</b> Star-shaped sandwiches and cartoon juice boxes are usually packed for little kids. <b>And so:</b> Diego and his little brother took each other\'s lunches by mistake.'],
        ['Every morning, Mrs. Abdi waits by her window. When the mail carrier comes, she hurries out and flips through the letters. Today she found an envelope covered in stamps from Kenya. She held it to her heart and smiled all day.', 'Why do you think the letter made Mrs. Abdi so happy?', '<b>It says:</b> She waits for the mail every day, and when she got a letter from Kenya she held it to her heart and smiled all day. <b>I say:</b> People wait eagerly for letters from family or friends who live far away. <b>And so:</b> The letter is probably from someone she loves who lives in Kenya, and she had been hoping to hear from them.'],
        ['Ben\'s science-fair volcano sat on the table, but no foam came out. He checked the recipe card, which said to add vinegar. Then he looked at the bottle in his hand. The label said WATER.', 'Why didn\'t Ben\'s volcano work?', '<b>It says:</b> The recipe card said to add vinegar, but the bottle in his hand said WATER. <b>I say:</b> Baking-soda volcanoes need vinegar to make the fizzy foam. <b>And so:</b> Ben poured in water instead of vinegar by mistake, so it didn\'t foam.'],
        ['The audience jumped to their feet. People clapped, whistled and shouted "Bravo!" Someone tossed a bunch of flowers onto the stage, and Ana bowed again and again.', 'How did Ana\'s performance go?', '<b>It says:</b> The audience stood up, clapped, whistled, shouted "Bravo!" and tossed flowers. <b>I say:</b> People give a standing ovation and flowers only when they loved a show. <b>And so:</b> Ana\'s performance was a big success.'],
        ['Felix put on two sweaters, a hat and thick mittens. He grabbed a shovel and went outside. An hour later he came back with bright red cheeks and said, "The driveway is clear!"', 'What was the weather like, and what did Felix do?', '<b>It says:</b> Felix bundled up, took a shovel, came back with red cheeks and said the driveway was clear. <b>I say:</b> People shovel driveways after it snows, and cold air makes cheeks red. <b>And so:</b> It was cold and snowy, and Felix shoveled snow off the driveway.'],
        ['Mom looked at the clock, then at the stairs. "Lily!" she called for the third time. Upstairs, Lily\'s alarm clock lay on the floor with its cord unplugged.', 'Why is Lily late?', '<b>It says:</b> Mom has called Lily three times, and Lily\'s alarm clock is on the floor, unplugged. <b>I say:</b> An unplugged alarm clock cannot ring. <b>And so:</b> Lily\'s alarm didn\'t go off, so she overslept.'],
        ['Tran\'s tomato plants were drooping. The soil around them was dry and cracked, and the watering can sat empty by the back door, covered in spiderwebs.', 'Why are Tran\'s plants drooping?', '<b>It says:</b> The soil is dry and cracked, and the watering can is empty and covered in spiderwebs. <b>I say:</b> Spiderwebs grow on things that haven\'t been used for a long time, and plants droop without water. <b>And so:</b> Tran hasn\'t watered the plants in a long time, so they are drooping.'],
        ['When Mrs. Long opened the classroom door, she gasped. Balloons covered the ceiling, a banner said "Happy Retirement!" and all her students shouted her name. On her desk was a card signed by thirty years of students.', 'Why are the students celebrating Mrs. Long?', '<b>It says:</b> The banner says "Happy Retirement!" and the card is signed by thirty years of students. <b>I say:</b> Retiring means stopping work after many years, and people throw parties to say thank you and goodbye. <b>And so:</b> Mrs. Long is retiring after teaching for a long time, and her students are celebrating her.'],
        ['Every time Arlo\'s family drives over the tall bridge, he squeezes his eyes shut and grips the seat. He doesn\'t open his eyes until the car reaches the other side.', 'How does Arlo feel about the bridge?', '<b>It says:</b> Arlo squeezes his eyes shut and grips the seat until they are across. <b>I say:</b> People shut their eyes and hold on tight when something scares them. <b>And so:</b> Arlo is afraid of crossing the tall bridge.'],
        ['Mia filled the bird feeder in the morning, but by lunch it was empty. Seed shells were scattered on the ground below, and a bushy gray tail was disappearing up the tree trunk.', 'What emptied the bird feeder?', '<b>It says:</b> The feeder emptied fast, shells were on the ground and a bushy gray tail went up the tree. <b>I say:</b> Squirrels have bushy gray tails, climb trees and love to raid bird feeders. <b>And so:</b> A squirrel ate the seeds from the bird feeder.'],
        ['Mr. Hart came back from winter break with his arm in a sling. When students asked what happened, he smiled and said, "Let\'s just say I won\'t be skiing down the big hill again."', 'What most likely happened to Mr. Hart?', '<b>It says:</b> Mr. Hart has a sling and says he won\'t be skiing down the big hill again. <b>I say:</b> People can fall and get hurt while skiing, and a sling is for an injured arm. <b>And so:</b> Mr. Hart hurt his arm in a skiing fall over winter break.'],
        ['At the team party, Coach handed Kofi a ribbon that said "Most Improved Player." Kofi remembered how, back in September, he had missed almost every pass.', 'How has Kofi changed this season?', '<b>It says:</b> Kofi won "Most Improved Player," and in September he missed almost every pass. <b>I say:</b> "Most improved" goes to the player who got better the most. <b>And so:</b> Kofi has become a much better player this season.'],
        ['The milk carton and the cereal box on the counter were both empty. Three bowls with soggy bits of cereal sat in the sink. Mom looked at the three boys at the table and sighed.', 'Why did Mom sigh?', '<b>It says:</b> The milk and cereal were empty, three dirty bowls were in the sink, and Mom looked at the three boys. <b>I say:</b> Parents sigh when they find a mess or find out the food is gone. <b>And so:</b> The boys ate all the cereal and milk and left their dishes, so Mom is annoyed.'],
        ['Wren\'s plant sat in a dark corner of the basement for a month. Its stems grew long and thin, and its leaves turned pale yellow. Her sister\'s plant on the sunny kitchen windowsill was bushy and green.', 'Why is Wren\'s plant pale and weak?', '<b>It says:</b> Wren\'s plant was in a dark basement corner, and the plant on the sunny windowsill stayed bushy and green. <b>I say:</b> Plants need sunlight to make food and stay healthy. <b>And so:</b> Wren\'s plant is weak because it did not get enough light.'],
        ['Sam crossed the finish line last, but he was smiling and pumping his fist in the air. Last year, he had not even been able to finish the race.', 'Why is Sam happy even though he came in last?', '<b>It says:</b> Sam is smiling and pumping his fist, and last year he could not finish the race. <b>I say:</b> People feel proud when they do something they could not do before. <b>And so:</b> Sam is happy because he finished the race this year, which is a big improvement for him.'],
        ['The house was very quiet. Dad was tiptoeing across the living room, and the TV was turned down so low you could barely hear it. On the couch, the baby was curled up under a blanket with her eyes closed.', 'Why is everyone being so quiet?', '<b>It says:</b> Dad is tiptoeing, the TV is almost silent and the baby is lying with her eyes closed under a blanket. <b>I say:</b> People stay quiet so they will not wake a sleeping baby. <b>And so:</b> Everyone is quiet because the baby is asleep.'],
        ['Nadia\'s room was spotless. Her bed was made, a sleeping bag was rolled out on the floor, and two toothbrushes sat by the sink. "When will Jess get here?" she asked for the third time.', 'What is Nadia getting ready for?', '<b>It says:</b> Nadia cleaned her room, put out a sleeping bag and an extra toothbrush, and keeps asking when Jess will arrive. <b>I say:</b> A guest who stays overnight needs a place to sleep and a toothbrush. <b>And so:</b> Nadia is getting ready for her friend Jess to sleep over.'],
        ['Every morning a newspaper lands on the Garcias\' porch. This week four newspapers were piled up by the door, the mailbox was overflowing, and the lawn had not been mowed.', 'What can you infer about the Garcias?', '<b>It says:</b> Four newspapers are piled up, the mailbox is overflowing and the lawn is not mowed. <b>I say:</b> When people are home, they pick up their papers and mail every day. <b>And so:</b> The Garcias are probably away on a trip.'],
    ];

    // ── Logic grids (levels 2 and 3): rule-built puzzles with exactly one answer ──
    // Each domain: things, and properties [key, holders, positive clue, negative clue]; n = name, p = his/her.
    const KIDS = [['Mia', 'her'], ['Theo', 'his'], ['Ada', 'her'], ['Omar', 'his'], ['Lena', 'her'], ['Jamal', 'his'], ['Priya', 'her'], ['Ben', 'his'], ['Rosa', 'her'], ['Kenji', 'his'], ['Zara', 'her'], ['Luis', 'his']];
    const GRID_DOMAINS = [
        {
            noun: 'pet', verb: ['have', 'has the'], things: ['dog', 'cat', 'goldfish', 'parakeet', 'lizard', 'rabbit', 'hamster'],
            props: [
                ['fur', ['dog', 'cat', 'rabbit', 'hamster'], (n, p) => `${n}’s pet is soft and furry.`, (n, p) => `${n} is allergic to fur.`],
                ['tank', ['goldfish', 'lizard'], (n, p) => `${n}’s pet lives in a glass tank.`, (n, p) => `${n}’s pet does not live in a tank.`],
                ['feathers', ['parakeet'], (n, p) => `${n}’s pet has feathers.`, (n, p) => `${n}’s pet has no feathers.`],
                ['scales', ['lizard', 'goldfish'], (n, p) => `${n}’s pet is covered in scales.`, (n, p) => `${n}’s pet has no scales.`],
                ['legs4', ['dog', 'cat', 'lizard', 'rabbit', 'hamster'], (n, p) => `${n}’s pet walks on four legs.`, (n, p) => `${n}’s pet does not have four legs.`],
                ['walk', ['dog'], (n, p) => `${n} takes ${p} pet for a walk on a leash every day.`, null],
                ['water', ['goldfish'], (n, p) => `${n}’s pet spends its whole life under water.`, (n, p) => `${n}’s pet breathes air.`],
                ['cage', ['parakeet', 'hamster'], (n, p) => `${n} keeps ${p} pet in a cage at night.`, null],
                ['ears', ['rabbit'], (n, p) => `${n}’s pet has long ears and hops.`, null],
                ['wheel', ['hamster'], (n, p) => `${n}’s pet runs on a little wheel at night.`, null],
                ['purr', ['cat'], (n, p) => `${n}’s pet purrs when it is happy.`, null],
            ],
        },
        {
            noun: 'sport', verb: ['choose', 'chose'], things: ['soccer', 'swimming', 'tennis', 'hockey', 'basketball', 'baseball', 'gymnastics'],
            props: [
                ['ball', ['soccer', 'tennis', 'basketball', 'baseball'], (n, p) => `${n}’s sport uses a ball.`, (n, p) => `${n}’s sport does not use a ball.`],
                ['water', ['swimming'], (n, p) => `${n} practices in a pool.`, null],
                ['racket', ['tennis'], (n, p) => `${n} carries a racket to practice.`, null],
                ['ice', ['hockey'], (n, p) => `${n} needs skates for ${p} sport.`, null],
                ['stick', ['hockey'], (n, p) => `${n} hits a puck with a stick.`, null],
                ['hoop', ['basketball'], (n, p) => `${n} shoots at a hoop.`, null],
                ['bat', ['baseball'], (n, p) => `${n} swings a bat.`, null],
                ['kick', ['soccer'], (n, p) => `${n} kicks a ball into a net.`, null],
                ['mat', ['gymnastics'], (n, p) => `${n} does flips and handstands on a mat.`, null],
            ],
        },
        {
            noun: 'instrument', verb: ['play', 'plays the'], things: ['violin', 'guitar', 'cello', 'drums', 'flute', 'trumpet'],
            props: [
                ['strings', ['violin', 'guitar', 'cello'], (n, p) => `${n}’s instrument has strings.`, (n, p) => `${n}’s instrument has no strings.`],
                ['bow', ['violin', 'cello'], (n, p) => `${n} plays with a bow.`, (n, p) => `${n} never uses a bow.`],
                ['blow', ['flute', 'trumpet'], (n, p) => `${n} blows into ${p} instrument.`, (n, p) => `${n} does not blow into ${p} instrument.`],
                ['sticks', ['drums'], (n, p) => `${n} plays with two sticks.`, null],
                ['chin', ['violin'], (n, p) => `${n} tucks ${p} instrument under ${p} chin.`, null],
                ['knees', ['cello'], (n, p) => `${n} sits and holds ${p} instrument between ${p} knees.`, null],
                ['sideways', ['flute'], (n, p) => `${n} holds ${p} instrument sideways, to the right of ${p} mouth.`, null],
                ['valves', ['trumpet'], (n, p) => `${n} presses three valves while playing.`, null],
                ['strum', ['guitar'], (n, p) => `${n} strums ${p} instrument with a pick.`, null],
            ],
        },
    ];
    function permutations(arr) {
        if (arr.length <= 1) return [arr.slice()];
        return arr.flatMap((x, i) => permutations([...arr.slice(0, i), ...arr.slice(i + 1)]).map(r => [x, ...r]));
    }
    function makeGrid(rng, size) {
        const dom = rng.pick(GRID_DOMAINS);
        const kids = rng.sample(KIDS, size);
        // Choose things so that every thing has at least one property no other chosen thing shares, or the puzzle gets dull.
        const things = rng.sample(dom.things, size);
        const sol = rng.shuffle(things);           // sol[i] belongs to kids[i]
        const has = (t, key) => dom.props.find(p => p[0] === key)[1].includes(t);
        // Candidate clues: [text, test(perm) → bool, kind]
        const cands = [];
        kids.forEach(([n, p], i) => {
            dom.props.forEach(([key, holders, pos, neg]) => {
                const inSet = things.filter(t => holders.includes(t)).length;
                if (inSet === 0 || inSet === size) return;          // tells nothing
                const kind = inSet === 1 ? 'unique' : 'prop';
                if (holders.includes(sol[i])) cands.push([pos(n, p), perm => holders.includes(perm[i]), kind]);
                else if (neg) cands.push([neg(n, p), perm => !holders.includes(perm[i]), kind]);
            });
            things.forEach(t => { if (t !== sol[i]) cands.push([dom.noun === 'sport' ? `${n} did not choose ${t}.` : `${n} does not ${dom.verb[0]} ${dom.verb[1].replace(/^\S+ ?/, '')}${dom.verb[1].includes(' ') ? ' ' : ''}${t}.`, perm => perm[i] !== t, 'not']); });
        });
        const perms = permutations(things);
        const fits = clues => perms.filter(perm => clues.every(c => c[1](perm)));
        // Property clues first (they need inference), direct "not" clues only if needed.
        // The big grid uses shared properties first, so the solver has to combine clues.
        const order = (size >= 4 || rng.bool(0.5))
            ? [...rng.shuffle(cands.filter(c => c[2] === 'prop')), ...rng.shuffle(cands.filter(c => c[2] === 'unique')), ...rng.shuffle(cands.filter(c => c[2] === 'not'))]
            : [...rng.shuffle(cands.filter(c => c[2] !== 'not')), ...rng.shuffle(cands.filter(c => c[2] === 'not'))];
        let clues = [];
        for (const c of order) {
            if (fits(clues).length === 1) break;
            const before = fits(clues).length;
            if (fits([...clues, c]).length < before) clues.push(c);
        }
        // Drop any clue the others make unnecessary.
        for (const c of clues.slice()) {
            const rest = clues.filter(x => x !== c);
            if (fits(rest).length === 1) clues = rest;
        }
        clues = rng.shuffle(clues);
        const names = kids.map(k => k[0]);
        const grid = `<table class="la-organizer"><tr><th></th>${things.map(t => `<th>${t}</th>`).join('')}</tr>${names.map(n => `<tr><th>${n}</th>${things.map(() => '<td></td>').join('')}</tr>`).join('')}</table>`;
        return {
            q: `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} each ${dom.noun === 'sport' ? 'chose' : dom.verb[0]} a different ${dom.noun}: ${things.slice(0, -1).join(', ')}${size > 2 ? ',' : ''} or ${things[things.length - 1]}.<br>${clues.map((c, i) => `${i + 1}. ${c[0]}`).join('<br>')}<br>Which ${dom.noun} ${dom.noun === 'sport' ? 'did each child choose' : 'does each child ' + dom.verb[0]}? Write the ${dom.noun}s in this order: <b>${names.join(', ')}</b>.${grid}`,
            ans: LA.seq(sol, { lines: 1 }),
            hint: `Use a grid: put an ✘ in every box a clue rules out. When a row or column has only one empty box left, that box is the answer.`,
            sol: `${names.map((n, i) => `${n} ${dom.verb[1]} ${sol[i]}`).join('; ')}. This is the only way that fits every clue — check each clue against it.`,
        };
    }

    // ── Who or where? Clues in special words (level 1) ──
    // [dialogue, question, answer, wrong[], why]
    const JARGON = [
        ['“Scalpel.” “Here, Doctor.” “Clamp. How is her pulse?” “Steady.”', 'Where are these people?', 'an operating room in a hospital', ['a restaurant kitchen', 'a car repair shop', 'a dentist’s waiting room'], 'A scalpel and a clamp are tools for surgery, and they are checking a pulse — this is an operating room.'],
        ['“Two scoops of mint chip in a waffle cone, please.” “Sprinkles on top?”', 'Where are these people?', 'an ice cream shop', ['a bakery', 'a pizza place', 'a candy factory'], 'Scoops, mint chip and a waffle cone are ice cream words.'],
        ['“Runner on second, two outs.” “Keep your eye on the ball and swing level!”', 'What are these people doing?', 'playing baseball', ['playing soccer', 'playing tennis', 'bowling'], 'A runner on second base, outs and swinging at the ball all belong to baseball.'],
        ['“Please fasten your seat belts and put your tray tables in the upright position. We will be landing shortly.”', 'Who is most likely speaking?', 'a flight attendant on an airplane', ['a bus driver', 'a teacher on a field trip', 'a race car driver'], 'Tray tables and landing tell you it is an airplane, and the flight attendant gives these instructions.'],
        ['“Open wide. Does it hurt when I tap here?” “A little.” “Looks like you need a small filling.”', 'Who is most likely speaking first?', 'a dentist', ['an eye doctor', 'a barber', 'a music teacher'], '“Open wide” and a filling are dentist words — fillings fix teeth.'],
        ['“I’d like to renew these two books.” “Sure. Scan your card. They’re due back in three weeks.”', 'Where are these people?', 'a library', ['a bookstore', 'a post office', 'a bank'], 'You renew books and have a due date only when you borrow them — at a library. A bookstore sells books.'],
        ['“Just a little off the sides, and leave it long on top.” “Sure. Want me to wash it first?”', 'Where are these people?', 'a hair salon or barbershop', ['a clothing store', 'a dentist’s office', 'a shoe store'], '“A little off the sides” and “long on top” are words people use about a haircut.'],
        ['“Tickets, please.” “Next stop, Union Station. Doors will open on the left.”', 'Who is most likely speaking?', 'a train conductor', ['an airplane pilot', 'a taxi driver', 'a ship’s captain'], 'Collecting tickets and announcing stops at a station are a train conductor’s job.'],
        ['“Mark the spot where you found the arrowhead, and brush the dirt away gently.” “Look — there’s a piece of a clay pot here too!”', 'Who are these people?', 'scientists digging up objects from long ago', ['gardeners planting seeds', 'builders pouring a sidewalk', 'miners looking for gold'], 'Gently brushing dirt off arrowheads and old pottery is what archaeologists do.'],
        ['“Line up for the vault. Chalk your hands, and point your toes when you land.”', 'What are these people doing?', 'a gymnastics practice', ['a swim meet', 'a soccer game', 'a piano lesson'], 'A vault, chalked hands and pointed toes on the landing are gymnastics words.'],
        ['“Quiet on the set!” “Lights, camera, action!” … “Cut! Let’s do that scene one more time.”', 'Where are these people?', 'on a movie set', ['in a movie theater audience', 'at a camera store', 'in a library'], '“Action,” “cut” and “scene” are what a film crew says while making a movie.'],
        ['“The tide is turning. Pull in the nets and check the lobster traps on the way back to the dock.”', 'Where are these people?', 'on a fishing boat', ['in a pet store', 'at a swimming pool', 'on a farm'], 'Tides, nets, lobster traps and a dock all point to a fishing boat.'],
        ['“Order up! Two burgers, no onions, and fries for table six!”', 'Where is the speaker?', 'in a restaurant kitchen', ['in a grocery store', 'at a picnic', 'in a school classroom'], '“Order up” and “table six” are how cooks call out finished food in a restaurant.'],
        ['“The X-ray shows the bone is broken in one place.” “How long will the cast stay on?” “About six weeks.”', 'Who is most likely giving the news?', 'a doctor', ['a coach', 'a dentist', 'a pharmacist'], 'Reading an X-ray of a broken bone and putting on a cast is a doctor’s job. A dentist does not put on casts.'],
        ['“Hold still while I trim her claws. Good girl. Now let me listen to her heart.”', 'Who is most likely speaking?', 'a veterinarian', ['a dog walker', 'a pet store clerk', 'a hair stylist'], 'Checking an animal’s heart is what an animal doctor — a veterinarian — does.'],
        ['“Please rise.” “You may be seated.” “Your Honor, I would like to call my first witness.”', 'Where are these people?', 'in a courtroom', ['in a classroom', 'in a theater', 'in a museum'], '“Your Honor” and calling a witness are words used in court.'],
        ['“All systems are go.” “T-minus ten seconds and counting… three, two, one — liftoff!”', 'What is happening?', 'a rocket launch', ['an airplane landing', 'a car race starting', 'a fireworks show'], 'A countdown to “liftoff” is how a rocket launch begins.'],
        ['“Put on your goggles. When I say go, push off the wall and kick, kick, kick!”', 'What are these people doing?', 'a swimming lesson', ['a science experiment', 'a ski lesson', 'a soccer practice'], 'Goggles alone could mean a lab or skiing, but pushing off the wall and kicking happens in a pool.'],
        ['“Measure 50 milliliters of vinegar. Add the baking soda slowly, then write what you see in your lab notebook.”', 'Where are these people?', 'in a science class', ['in a bakery', 'at a gas station', 'in a library'], 'Measuring in milliliters and writing results in a lab notebook point to a science experiment, not baking.'],
        ['“Did you water the tomatoes?” “Yes, and I pulled the weeds between the bean rows.”', 'Where have these people been working?', 'in a vegetable garden', ['in a flower shop', 'in a grocery store', 'in a kitchen'], 'Watering tomatoes and weeding bean rows is garden work.'],
        ['“This package should go first class.” “Sign here for the certified letter, please.”', 'Where are these people?', 'at a post office', ['at a bank', 'at a library', 'at a toy store'], 'Packages, first class mail and certified letters are post office words.'],
        ['“The ice is too thin past the red flags. Stay on this side, and keep your skates laced tight.”', 'Where are these people?', 'on a frozen pond', ['at an indoor ice rink', 'on a ski hill', 'at a swimming pool'], 'Thin ice that is marked with flags happens on a pond outdoors. An indoor rink’s ice is made thick and even.'],
        ['“Do you have a rewards card?” “Yes, here it is.” “Your total is $14.50. Would you like a bag?”', 'Where are these people?', 'at a store checkout', ['at a library desk', 'at a bank', 'at a doctor’s office'], 'Rewards cards, a total to pay and a bag point to a store. A library checks out books for free.'],
        ['“Hard hats on before you walk under the crane!” “The cement truck is backing in now.”', 'Where are these people?', 'at a construction site', ['at a playground', 'on a farm', 'at a zoo'], 'Hard hats, a crane and a cement truck are found where something is being built.'],
        ['“The lion cubs get their bottles at noon, and the giraffe yard needs fresh branches.”', 'Who is most likely speaking?', 'a zookeeper', ['a farmer', 'a park ranger', 'a pet store clerk'], 'Feeding lion cubs and giraffes is a job at a zoo.'],
        ['“Places, everyone! The curtain goes up in five minutes. Does everyone have their costume on?”', 'Where are these people?', 'backstage at a play', ['in a movie theater audience', 'in a clothing store', 'at a soccer game'], 'A curtain going up, places and costumes are words used backstage before a play.'],
        ['“Check the tire pressure, and I’ll put the car up on the lift to look at the brakes.”', 'Where are these people?', 'at a car repair shop', ['at a car wash', 'in a parking lot', 'at a toy store'], 'Putting a car on a lift and checking brakes is repair work.'],
        ['“Today’s special is tomato soup. Would you like a booth or a table by the window?”', 'Who is most likely speaking?', 'a restaurant host or server', ['a chef in a cooking class', 'a grocery store cashier', 'a school nurse'], 'Telling the special and asking where you want to sit is what a restaurant host or server does.'],
        ['“Fire on the second floor! Hook the hose to the hydrant and raise the ladder!”', 'Who is most likely speaking?', 'a firefighter', ['a police officer', 'a mail carrier', 'a painter'], 'Hoses, hydrants and raising the ladder to a fire are firefighter jobs.'],
        ['“The forecast calls for six inches of snow tonight, with strong winds from the north.”', 'Who is most likely speaking?', 'a weather forecaster', ['a ski instructor', 'a pilot', 'a snowplow driver'], 'A forecaster tells what the weather will do — “the forecast calls for…” is a weather report.'],
        ['“Remember, carry the one!” “So 47 plus 38 is… 85!” “Correct. Now try the next row.”', 'Where are these people?', 'in a math class', ['in a music class', 'in a store', 'at a basketball game'], '“Carry the one” and adding numbers happen in a math lesson.'],
        ['“Your boarding pass shows gate 22. Please place your shoes and laptop in the gray bin.”', 'Where are these people?', 'at an airport', ['at a train station', 'at a shoe store', 'at a school'], 'A boarding pass, a gate and putting shoes in a bin for the security check all happen at an airport.'],
        ['“Mix the red and yellow to get orange, and rinse your brush before you dip it in the blue.”', 'Where are these people?', 'in an art class', ['in a science lab', 'in a kitchen', 'at a car wash'], 'Mixing colors and rinsing a brush between colors is painting.'],
        ['“Two laps to go! Stay in your lane, and pass on the outside!”', 'What is happening?', 'a running race on a track', ['a swim lesson', 'a baseball game', 'a spelling bee'], 'Laps, lanes and passing on the outside describe a race around a track.'],
        ['“Take two of these pills with food each morning. Your refill will be ready on Friday.”', 'Who is most likely speaking?', 'a pharmacist', ['a chef', 'a dentist', 'a librarian'], 'Explaining how to take pills and getting refills ready is a pharmacist’s job.'],
        ['“Herd the cows into the barn before milking, and toss some hay to the goats.”', 'Where are these people?', 'on a dairy farm', ['at a zoo', 'at a pet store', 'in a grocery store'], 'Milking cows, a barn and hay point to a farm that produces milk.'],
        ['“Remember to cite your sources, and every paragraph needs a topic sentence.” “Can I use the encyclopedia?”', 'Where are these people?', 'in a classroom working on reports', ['at a newspaper stand', 'at a post office', 'at a bookstore checkout'], 'Topic sentences, citing sources and using an encyclopedia are what students do when they write reports.'],
        ['“Deposit this check into my savings account, please.” “Certainly. Would you like a receipt?”', 'Where are these people?', 'at a bank', ['at a grocery store', 'at a post office', 'at a library'], 'Depositing a check into a savings account is something you do at a bank.'],
        ['“Pitch the tent away from the creek, and hang the food bag high in a tree so the bears can’t reach it.”', 'Where are these people?', 'at a campsite in the woods', ['in a backyard', 'at a zoo', 'in a sporting goods store'], 'Pitching a tent and hanging food away from bears is what campers do in the wilderness.'],
    ];

    // ── Mini-mysteries (level 3): one clue does not fit a suspect’s story ──
    const MYSTERY = [
        {
            title: 'The Case of the Missing Pie',
            paras: [
                'Grandma set a pie on the windowsill to cool. When she came back an hour later, the pie was gone. The empty dish had been washed and left in the sink.',
                'Three suspects were home. Biscuit the dog was asleep on the rug. Leo had just come in from soccer practice, his cleats caked with mud. Nora was upstairs reading.',
                'Grandma gathered everyone in the kitchen. “Someone took my pie,” she said. Leo shrugged. “I just got home.” Nora folded her arms. “Well, I didn’t touch your blueberry pie. I’ve been in my room all afternoon.”',
                'Grandma raised an eyebrow. She had not told anyone what kind of pie it was.',
            ],
            qs: [
                { q: 'Who most likely took the pie?', a: 'Nora', w: ['Leo', 'Biscuit the dog', 'Grandma'], h: 'Whose words show they knew something only the thief would know?', s: 'Nora named the flavor — blueberry — even though Grandma never said it. Only someone who saw the pie would know.' },
                { q: 'Which clue shows that Nora’s story is not true?', a: 'She knew it was a blueberry pie, but no one had told her.', w: ['She was upstairs reading.', 'She folded her arms.', 'The dish was in the sink.'], h: 'Look at the last paragraph. What had Grandma NOT told anyone?', s: 'If Nora had been in her room all afternoon, she could not know the flavor.' },
                { q: 'Why is Biscuit the dog probably NOT the thief?', a: 'A dog could not wash the dish and put it in the sink.', w: ['Dogs do not like pie.', 'Biscuit was outside at soccer.', 'Grandma said so.'], h: 'Reread paragraph 1. What happened to the dish?', s: 'The dish was washed and left in the sink — something a person does, not a dog.' },
            ],
        },
        {
            title: 'Lights Out',
            paras: [
                'A thunderstorm knocked out the power on Maple Street at six o’clock. The lights did not come back on until ten.',
                'The next morning, Mom found that the last piece of birthday cake was gone. “It was there at seven,” she said. “I saw it when I lit the candles in the kitchen.”',
                'Uncle Sam said he had gone to bed at seven with a headache. Everyone had heard him snoring through the wall. Lily said she had played cards with Dad by candlelight all evening, and Dad nodded. Max said, “I was in the den watching my favorite TV show from seven until ten. I never left the couch.”',
            ],
            qs: [
                { q: 'Whose story does NOT hold up?', a: 'Max’s', w: ['Lily’s', 'Uncle Sam’s', 'Dad’s'], h: 'What was not working between six and ten?', s: 'The power was out from six to ten, so no one could watch TV then.' },
                { q: 'Which detail from paragraph 1 proves Max was not telling the truth?', a: 'The power was out from six o’clock until ten.', w: ['There was a thunderstorm.', 'The street is called Maple Street.', 'The lights came back on.'], h: 'What does a TV need in order to work?', s: 'A TV needs electricity, and the power was off the whole time Max said he was watching.' },
                { q: 'How do we know Lily’s story is probably true?', a: 'Dad agrees that she played cards with him.', w: ['Lily likes cake.', 'Candles were lit.', 'She was snoring.'], h: 'Does anyone back up what Lily says?', s: 'Dad nodded, so someone else confirms where Lily was.' },
            ],
        },
        {
            title: 'Fresh Snow',
            paras: [
                'Snow began falling at midnight and stopped at six in the morning. By then, a smooth white blanket covered every yard on Hill Road.',
                'At eight o’clock, Mr. Patel found that his snow shovel, which had been leaning against his porch, was missing. He followed a line of boot prints that led from his porch straight across the yard to one house.',
                'Ms. Green said she had not left her house since yesterday. Carlos said he had borrowed the shovel last week and returned it. The twins said they had been sledding since seven — and their sled tracks ran down the hill behind their own house, not near Mr. Patel’s porch.',
                'The boot prints ended at Ms. Green’s front steps.',
            ],
            qs: [
                { q: 'Who most likely took the shovel?', a: 'Ms. Green', w: ['Carlos', 'the twins', 'Mr. Patel'], h: 'Where do the boot prints end?', s: 'The fresh boot prints lead from Mr. Patel’s porch to Ms. Green’s steps.' },
                { q: 'Why does the time the snow stopped matter?', a: 'Any prints in the snow had to be made after six o’clock that morning.', w: ['It shows the twins went sledding.', 'It explains why Mr. Patel needed a shovel.', 'It shows Carlos returned the shovel.'], h: 'If prints had been made during the snowfall, what would have happened to them?', s: 'Prints made before six would have been covered. These prints are fresh, so someone walked there after six — but Ms. Green said she had not left her house since yesterday.' },
                { q: 'Explain how the snow proves Ms. Green’s story is false. Use It Says / I Say / And So.', o: 'It says the snow stopped at six and fresh boot prints lead from Mr. Patel’s porch to Ms. Green’s steps. I know prints made before six would be covered by new snow. And so someone walked from the porch to her house that morning, even though she said she had not left her house.', h: 'Use paragraph 1 and paragraph 4.' },
            ],
        },
        {
            title: 'The Wet Paint',
            paras: [
                'On Saturday morning, Mr. Lopez painted the school’s front bench bright yellow. He put up a sign: WET PAINT — DO NOT SIT.',
                'At noon, he found a big smudge on the seat and a handprint on the back of the bench. Someone had sat on it!',
                'Three students had been on the playground. Jada’s blue dress was spotless. Sam’s green jacket had a smear of brown mud from the playground. Kofi was wearing a white T-shirt and gray shorts with a wide yellow stripe across the back.',
                '“I was on the swings the whole time,” said Kofi. “I never went near the bench.”',
            ],
            qs: [
                { q: 'Who most likely sat on the bench?', a: 'Kofi', w: ['Jada', 'Sam', 'Mr. Lopez'], h: 'Whose clothes have a fresh yellow mark where you would touch a bench?', s: 'Kofi has a yellow stripe across the back of his shorts — right where you sit.' },
                { q: 'Why is the smear on Sam’s jacket NOT a clue about the bench?', a: 'It is brown mud, but the bench paint is yellow.', w: ['Sam’s jacket is green.', 'Mud is always on jackets.', 'Sam was on the swings.'], h: 'What color is the paint? What color is Sam’s smear?', s: 'Only yellow paint could come from the bench. Sam’s smear is brown playground mud.' },
                { q: 'Which detail shows Kofi’s story is not true?', a: 'His shorts have a yellow stripe across the back.', w: ['He was on the swings.', 'He wore a white T-shirt.', 'He talked to Mr. Lopez.'], h: 'Compare what Kofi says with what he is wearing.', s: 'If he had never gone near the bench, he would not have yellow paint across the back of his shorts.' },
            ],
        },
        {
            title: 'The Melted Ice',
            paras: [
                'It was the hottest day of the summer, and the class picnic started at noon. At one o’clock, Ms. Ford discovered that someone had eaten all the strawberries meant for dessert.',
                '“I just got here five minutes ago,” said Kayla, holding up a cup of lemonade. “My mom dropped me off late.”',
                'Ms. Ford looked at Kayla’s cup. The lemonade was warm, and the ice cubes the helpers had put in every cup at noon had melted away to nothing. Meanwhile, Diego had only just been handed his cup, and his ice cubes were still clinking.',
            ],
            qs: [
                { q: 'What does the melted ice suggest about Kayla?', a: 'She had been at the picnic much longer than five minutes.', w: ['She does not like cold drinks.', 'She is telling the truth.', 'She got her lemonade from home.'], h: 'How long does ice take to melt on a very hot day?', s: 'Ice cubes put in at noon would melt over an hour on a hot day. In five minutes they would still be there, like Diego’s.' },
                { q: 'Why does the author tell us about Diego’s cup?', a: 'To compare a cup that was just poured with Kayla’s cup.', w: ['To show Diego ate the strawberries.', 'To show Diego was thirsty.', 'To explain why lemonade is sweet.'], h: 'What is different between the two cups?', s: 'Diego’s fresh cup still has ice, so Kayla’s melted ice shows hers was poured long ago.' },
                { q: 'Is it fair to say Kayla definitely ate the strawberries? Explain.', o: 'Not definitely. The melted ice shows she lied about arriving five minutes ago, so she is a strong suspect. But no clue shows her eating strawberries, so we would need more evidence, like red juice on her fingers.', c: ['Says the ice shows she lied about when she came', 'Says lying about the time is not proof she ate them', 'Suggests what other evidence would help'], h: 'Lying about one thing is a clue, but is it proof?' },
            ],
        },
        {
            title: 'The Quiet Dog',
            paras: [
                'Rufus, the Okafors’ big dog, barks loudly at every stranger who walks up the driveway. He even barks at the mail carrier, who comes every morning.',
                'On Tuesday afternoon, someone left the garden gate open, and the family’s tomatoes were picked clean. Mrs. Okafor was inside all afternoon with the windows open, and she never heard Rufus bark once.',
                'A neighbor said she saw “a stranger in a red cap” walking down the street that afternoon. Cousin Ana, who visits every weekend and always brings Rufus treats, had stopped by to borrow a ladder.',
            ],
            qs: [
                { q: 'Who most likely picked the tomatoes?', a: 'Cousin Ana', w: ['the stranger in a red cap', 'the mail carrier', 'Mrs. Okafor'], h: 'Who would Rufus NOT bark at?', s: 'Rufus barks at strangers — even the mail carrier — but he knows Ana well, so he stayed quiet.' },
                { q: 'What is the most important clue?', a: 'Rufus did not bark at all that afternoon.', w: ['The tomatoes were red.', 'A stranger wore a red cap.', 'The windows were open.'], h: 'Sometimes the clue is something that did NOT happen.', s: 'The silence tells us the visitor was someone Rufus knew. The open windows matter only because they mean Mrs. Okafor would have heard any barking.' },
                { q: 'Explain why the stranger in the red cap is probably not the one. Use a clue and what you know.', o: 'The stranger is someone Rufus does not know, and Rufus barks at every stranger, even the mail carrier. Mrs. Okafor would have heard barking through the open windows, but she heard none. So the visitor must have been someone Rufus knew, like Ana.', h: 'What does Rufus do when a stranger comes?' },
            ],
        },
        {
            title: 'The Sandy Shoes',
            paras: [
                'On Sunday, someone borrowed Dad’s new kite without asking, and it came back with a torn tail. Dad asked his three children where they had been that afternoon.',
                '“I was at the library,” said Jen. “I was at Grandma’s, helping her bake,” said Eli. “I was at the beach with my friends,” said Pia, “but we only swam. We didn’t fly anything.”',
                'Dad walked to the hall closet. Pia’s sandals had sand on them, which made sense. But Eli’s sneakers were full of sand too, and a strip of torn kite tail was caught in one shoelace. Jen’s shoes were clean.',
            ],
            qs: [
                { q: 'Who most likely took the kite?', a: 'Eli', w: ['Jen', 'Pia', 'Dad'], h: 'Whose shoes show a place they said they did not go?', s: 'Eli said he was at Grandma’s, but his sneakers were full of sand and had a piece of kite tail in the lace.' },
                { q: 'Why is the sand on Pia’s sandals NOT a strong clue against her?', a: 'She said she went to the beach, so sand fits her story.', w: ['Sand is always on sandals.', 'Pia does not like kites.', 'The library has sand.'], h: 'Does the sand go against what Pia said, or agree with it?', s: 'A clue only shows a lie when it goes against the story. Pia told the truth about the beach.' },
                { q: 'Which TWO clues together point to Eli? Write them.', o: 'His sneakers were full of sand even though he said he was at Grandma’s, and a strip of torn kite tail was caught in his shoelace.', c: ['Names the sand in Eli’s sneakers', 'Names the piece of kite tail in the lace', 'Explains that the sand does not fit his story'], h: 'Look closely at Eli’s sneakers in paragraph 3.', lines: 2 },
            ],
        },
        {
            title: 'The Library on Monday',
            paras: [
                'Somebody drew a mustache on the class poster of the President. It happened on Monday afternoon, while the class was out at recess.',
                'Ms. Reyes asked who had stayed inside. Ty said he had been at the dentist all afternoon, and he showed a note from the dentist’s office. Bella said she had been in the gym helping the coach, and the coach agreed. Mason said, “I wasn’t even at school during recess. I was at the public library returning books.”',
                'Ms. Reyes remembered the sign on the public library door: CLOSED MONDAYS. She also noticed a black marker sticking out of Mason’s pocket.',
            ],
            qs: [
                { q: 'Whose story falls apart?', a: 'Mason’s', w: ['Ty’s', 'Bella’s', 'the coach’s'], h: 'Could Mason really have been where he said?', s: 'The library is closed on Mondays, so Mason could not have been returning books inside it that afternoon.' },
                { q: 'Why are Ty and Bella less likely to be guilty?', a: 'Someone else backs up each of their stories.', w: ['They both like the poster.', 'They are older.', 'They were at the library.'], h: 'Look for proof besides their own words.', s: 'Ty has a dentist’s note, and the coach agrees with Bella. Mason’s story has no one to back it up — and it does not fit the facts.' },
                { q: 'Which detail is extra evidence, not the main proof?', a: 'A black marker was sticking out of Mason’s pocket.', w: ['The library is closed on Mondays.', 'It happened during recess.', 'Ty had a note.'], h: 'Lots of students carry markers. Which detail adds to the case but would not prove it alone?', s: 'Many people carry markers, so the marker supports the case. The closed library shows Mason’s story is false.' },
            ],
        },
        {
            title: 'Who Fed the Fish?',
            paras: [
                'The class goldfish, Captain, was supposed to get one small pinch of food each morning. On Thursday, Mr. Ito found a thick layer of food floating in the tank — someone had dumped in far too much.',
                'Three students had fish duty that week. Ruby said, “I fed him on Monday.” Jonah said, “I fed him on Tuesday and Wednesday.” Amir said, “Thursday was my day, but I haven’t fed him yet.”',
                'Mr. Ito checked the food jar. It had been nearly full on Wednesday afternoon; now it was almost empty. There were fish-food flakes on the cuff of Amir’s sweater.',
            ],
            qs: [
                { q: 'Who most likely put too much food in the tank?', a: 'Amir', w: ['Ruby', 'Jonah', 'Mr. Ito'], h: 'When did the jar go from full to empty?', s: 'The jar was nearly full on Wednesday afternoon and almost empty Thursday, and Amir — Thursday’s feeder — has flakes on his sleeve.' },
                { q: 'Which detail shows the food was dumped AFTER Wednesday afternoon?', a: 'The jar was nearly full on Wednesday afternoon.', w: ['Ruby fed Captain on Monday.', 'The fish is named Captain.', 'One pinch is enough.'], h: 'Look at the jar in paragraph 3.', s: 'If the jar was still nearly full on Wednesday afternoon, the food was dumped later — on Thursday.' },
                { q: 'What lesson about being a detective does this story teach?', a: 'Check what people say against the evidence.', w: ['Always believe the first person who speaks.', 'Goldfish do not need food.', 'Only adults can solve mysteries.'], h: 'How did Mr. Ito solve it?', s: 'Amir said he had not fed the fish yet, but the jar and the flakes on his sweater say otherwise.' },
            ],
        },
        {
            title: 'The Sunburned Nose',
            paras: [
                'Someone had left the family’s new beach umbrella at the park on Saturday, and it was gone when Mom went back for it.',
                'Mom asked who had taken it out. “Not me,” said Cole. “I stayed inside all day Saturday building my model ship.” “I went to the park,” said June, “but I didn’t take the umbrella. I played tennis in the shade of the trees.”',
                'That evening, Mom noticed that Cole’s nose and cheeks were bright pink and sore, and there was a pale stripe on his wrist where a watch had been. June’s face was not burned at all.',
            ],
            qs: [
                { q: 'Whose story does not fit the clues?', a: 'Cole’s', w: ['June’s', 'Mom’s', 'nobody’s'], h: 'What causes a sunburn and a pale watch stripe?', s: 'A sunburn and a pale stripe where a watch blocked the sun mean Cole spent a long time outside in the sun — not inside all day.' },
                { q: 'What does the pale stripe on Cole’s wrist tell you?', a: 'His watch covered that spot while the rest of his skin got sun.', w: ['He lost his watch.', 'He hurt his wrist building the ship.', 'He wore sunscreen only on his wrist.'], h: 'Why would one stripe of skin stay lighter?', s: 'Skin under a watch is shaded, so it stays pale while uncovered skin burns.' },
                { q: 'Why does June’s unburned face fit her story?', a: 'She said she played in the shade of the trees.', w: ['She never went outside.', 'She used the umbrella.', 'She does not like tennis.'], h: 'Reread what June said.', s: 'Playing in the shade would keep her from getting burned, so her face matches her story.' },
            ],
        },
        {
            title: 'The Muddy Bike',
            paras: [
                'Nate’s bike had been parked, sparkling clean, in the garage on Friday night. On Saturday morning, it was covered in mud, and the front tire was flat.',
                'It had rained hard all night, but the sun came out at seven. Nate’s sister Ivy said she had been asleep until nine. His friend Gus, who was sleeping over, said, “I went for an early ride on my own bike. That’s my mud on the driveway.”',
                'Nate looked at Gus’s bike. It was spotless, and its tires were dry. Then he looked at Ivy’s rain boots by the door: they were dripping and caked with fresh mud from the trail.',
            ],
            qs: [
                { q: 'Who most likely rode Nate’s bike?', a: 'Ivy', w: ['Gus', 'Nate', 'nobody'], h: 'Whose boots show they were out on the muddy trail?', s: 'Ivy said she slept until nine, but her boots were dripping and caked with fresh trail mud.' },
                { q: 'What is strange about Gus’s story?', a: 'He says he rode his bike, but it is spotless and dry.', w: ['He slept over.', 'He likes to ride early.', 'He talked about the driveway.'], h: 'Compare what Gus says with how his bike looks.', s: 'After a ride on wet, muddy ground, his bike would be muddy. So Gus’s story is odd — he may be covering for Ivy.' },
                { q: 'Two people may not be telling the truth. Explain which clues show this.', o: 'Ivy said she slept until nine, but her boots were dripping and muddy from the trail, so she was outside. Gus said he rode his own bike, but it was spotless with dry tires, so he did not ride it in the mud. Maybe Gus said that to cover for Ivy.', c: ['Names the clue against Ivy (muddy boots)', 'Names the clue against Gus (clean, dry bike)', 'Explains what each clue shows'], h: 'Check each person’s story against their things.' },
            ],
        },
        {
            title: 'The Early Bird',
            paras: [
                'The school garden’s first ripe strawberry was supposed to go to the class that planted it. But on Wednesday morning, the stem was bare.',
                'The gate is locked every night and opened by the custodian at 7:30 a.m. The buses arrive at 8:00. Three students were questioned. Rana said she rode the bus. Felix said his dad dropped him off at 7:45 for band practice, and the band teacher agreed. Hugo said he walked to school and arrived at 8:10.',
                'The custodian said, “When I unlocked the gate at 7:30, I glanced at the plant. The strawberry was already gone.”',
            ],
            qs: [
                { q: 'What can you conclude from the custodian’s words?', a: 'The strawberry was taken before 7:30, so none of the three students could have taken it that morning.', w: ['Felix took it.', 'Hugo took it.', 'Rana took it.'], h: 'When was the strawberry already gone? When did each student arrive?', s: 'The berry was gone at 7:30, before any of them arrived, and the gate had been locked all night.' },
                { q: 'Which is the most likely explanation?', a: 'An animal, such as a bird or squirrel, ate it while the gate was locked.', w: ['The custodian is a student.', 'Rana came early on the bus.', 'Felix climbed the gate during band.'], h: 'Who could get into a locked garden?', s: 'A locked gate keeps out people but not birds or squirrels, which love ripe strawberries.' },
                { q: 'Why is it important to check the times before blaming someone?', o: 'Because the times show that no student was at school before the strawberry disappeared. If we did not check, we might blame Felix just because he came early, even though the berry was gone before 7:45.', c: ['Uses the times from the story', 'Explains why Felix might be blamed unfairly', 'Says evidence must fit before you blame someone'], h: 'Who might be blamed unfairly?' },
            ],
        },
    ];

    LA.register({
        course: 'reading',
        id: 7,
        goals: [
            'Explain what an <b>inference</b> is: <b>text clues + what I already know = inference</b>.',
            'Figure out how characters <b>feel</b>, where and when a story happens, and <b>why</b> things happen — even when the author doesn\'t say.',
            'Tell the difference between what a text <b>states</b> and what you must <b>infer</b>, and pick the sentence that <b>best supports</b> an inference.',
            'Draw <b>conclusions</b>, make <b>predictions</b>, and choose <b>valid generalizations</b> (watch out for <i>all</i>, <i>never</i>, <i>always</i>).',
            'Answer "use evidence" questions with the <b>It Says / I Say / And So</b> plan, and solve <b>logic grids</b> and <b>mini-mysteries</b> by checking every clue.',
        ],
        reminder: 'Inference = text clues + what I know. Never just guess: every inference needs a clue from the text. Watch for answers that are too extreme (all, never, always) or not supported by the text.',
        tutorial: [
            {
                h: 'Reading like a detective',
                html: `<p>Authors don't tell you <i>everything</i>. They leave <b>clues</b> and trust you to figure out the rest. When you
                    use clues to figure out something the author did not say, you are making an <b>inference</b>.</p>
                    <div class="la-model">Maya's umbrella dripped on the floor. She kicked off her muddy boots and wrapped her cold hands around a mug of cocoa.</div>
                    <p>The author never says "It is raining" or "Maya is cold." But you know it anyway! The <span class="hl1">dripping umbrella</span>
                    and <span class="hl1">muddy boots</span> tell you it is rainy, and the <span class="hl1">cold hands</span> wrapped around
                    <span class="hl1">hot cocoa</span> tell you she is chilly.</p>
                    <div class="la-key">You make inferences all day long. If your friend walks in with a cast on her arm, you don't need to be
                    told she hurt it. Reading works the same way.</div>`,
            },
            {
                h: 'The inference formula',
                html: `<div class="la-rule"><span class="hl1">Clues in the text</span> + <span class="hl3">what I already know</span> = <span class="hl4">inference</span></div>
                    <p>A smart inference always needs <b>both</b> parts. Use this three-step plan, called <b>It Says / I Say / And So</b>:</p>
                    <table><tr><th>It Says (clue)</th><th>I Say (what I know)</th><th>And So (inference)</th></tr>
                    <tr><td>"Kenji's hands shook as he walked to the front of the class."</td><td>Hands shake when people are nervous. Talking in front of the class can be scary.</td><td>Kenji is nervous.</td></tr>
                    <tr><td>"The shelves were bare, and a worker was stacking chairs on the tables."</td><td>Workers clean up and stack chairs at the end of the day.</td><td>The store is closing.</td></tr>
                    <tr><td>"Owls swallow mice whole. Pellets are piled under the oak tree."</td><td>Owls cough up pellets where they rest.</td><td>An owl often perches in that oak.</td></tr></table>
                    <div class="la-tip">Ask yourself: <b>"What clue makes me think that?"</b> If you cannot point to a clue, it is a guess, not an inference.</div>`,
            },
            {
                h: 'What can you infer?',
                html: `<p>Inference questions ask about many things. Here are the most common, with the clues to look for:</p>
                    <table><tr><th>You are asked…</th><th>Look for clues about…</th><th>Example</th></tr>
                    <tr><td>How does the character <b>feel</b>?</td><td>actions, face, body, words</td><td>stomped, slammed the door → angry</td></tr>
                    <tr><td><b>Where</b> or <b>when</b> is it?</td><td>objects, sounds, weather, light</td><td>waves, sand, seagulls → the beach</td></tr>
                    <tr><td><b>Who</b> or <b>what</b> is it?</td><td>tools, jobs, describing details</td><td>white coat, listens to your heart → doctor</td></tr>
                    <tr><td><b>Why</b> did it happen?</td><td>what came before; causes the author hints at</td><td>telegraph sent messages in minutes → Pony Express closed</td></tr>
                    <tr><td>What will happen <b>next</b>?</td><td>patterns and what usually happens</td><td>dark clouds, wind → rain is coming</td></tr>
                    <tr><td>What kind of <b>person</b> is the character?</td><td>what the character does again and again</td><td>practices every night → determined</td></tr></table>`,
            },
            {
                h: 'Reading feelings from actions',
                html: `<p>Authors love to <b>show</b> feelings instead of naming them. Learn to "read" body language:</p>
                    <div class="la-chips"><span>hands shaking → nervous</span><span>stomping → angry</span><span>cheeks turn red → embarrassed</span><span>slumped shoulders → disappointed</span><span>tapping foot, checking clock → impatient</span><span>long breath out → relieved</span><span>wide eyes, holding breath → scared</span><span>face lights up → delighted</span></div>
                    <div class="la-cols"><div><h4>Feeling (right now)</h4><p>happy, nervous, angry, relieved — it can change in a minute.</p></div>
                    <div><h4>Trait (what someone is like)</h4><p>kind, determined, clever, honest — shown by actions over and over.</p></div></div>
                    <div class="la-warn"><b>Common mistake:</b> Don't pick a feeling just because it is a feeling <i>you</i> might have. Pick the one the
                    <b>clues</b> point to. Someone who stomps and slams a door is angry — even if you might feel sad in that situation.</div>`,
            },
            {
                h: 'Stated or inferred? Finding the best evidence',
                html: `<p>Some answers are <b>stated</b>: the words are right there in the text. Others are <b>inferred</b>: you put clues together.
                    And some ideas are <b>not supported</b> at all — the text gives no clues for them.</p>
                    <div class="la-model">Carlos opened the fridge, sniffed the milk and wrinkled his nose. He poured it down the sink.</div>
                    <ul><li><b>Stated:</b> Carlos poured the milk down the sink.</li>
                    <li><b>Inferred:</b> The milk had gone bad. (Sniffing + wrinkled nose + pouring it out.)</li>
                    <li><b>Not supported:</b> Carlos is allergic to milk. (No clue says that!)</li></ul>
                    <p>Many tests ask, <b>"Which sentence best supports the idea that…?"</b> Try each choice: does this sentence really <i>prove</i>
                    the idea, or is it just true? The best evidence points straight at the inference.</p>
                    <div class="la-tip">If two sentences seem like clues, pick the one that is <b>most specific</b>. "He held a sled" fits many things;
                    "His heart pounded as he looked down the steep slope" points right at <i>nervous</i>.</div>`,
            },
            {
                h: 'Conclusions, predictions and generalizations',
                html: `<p>A <b>conclusion</b> is an inference you reach after putting <i>several</i> clues together. A <b>prediction</b> is an inference about
                    what will happen <i>next</i>. A <b>generalization</b> is a statement about many things or people at once.</p>
                    <p>A generalization is <b>valid</b> only if the text gives enough facts to back it up. Watch the size words!</p>
                    <table><tr><th>Text: "Most birds can fly, but penguins and ostriches cannot."</th><th></th></tr>
                    <tr><td>✔ <b>Some</b> birds cannot fly.</td><td>Valid — the text names two.</td></tr>
                    <tr><td>✘ <b>All</b> birds can fly.</td><td>Too big — penguins can't.</td></tr>
                    <tr><td>✘ Birds that can't fly are <b>always</b> slow.</td><td>Not supported — ostriches run fast!</td></tr></table>
                    <div class="la-rule">The one-case test: a generalization is valid only if it is true <b>every</b> time the text tells about. Can you find <b>one</b> case in the text where it is not true? Then it is invalid.</div>
                    <p>Example: a passage says a book award has gone to one children’s book every year since 1922, and one year it went to a book of poems.
                    “A winner is chosen each year” passes the test. “Every winner is a novel” fails — the poetry book is the one case that breaks it.</p>
                    <div class="la-warn"><b>Danger words:</b> <i>all, every, none, never, always, everyone, nobody</i>. They are usually too strong.
                    Safer words: <i>most, many, some, often, usually</i> — if the facts support them.</div>`,
            },
            {
                h: 'Clues about people: special words',
                html: `<p>Every job and every place has its own <b>special words</b>. When characters use them, you can infer who they are and where they
                    are — even if the author never says.</p>
                    <table><tr><th>The words</th><th>What I know</th><th>Inference</th></tr>
                    <tr><td>“Scalpel. Clamp. How’s her pulse?”</td><td>Scalpels and clamps are surgery tools.</td><td>doctors in an operating room</td></tr>
                    <tr><td>“Your Honor, I call my first witness.”</td><td>Judges are called Your Honor.</td><td>a courtroom</td></tr>
                    <tr><td>“T-minus ten seconds… liftoff!”</td><td>Rockets launch after a countdown.</td><td>a rocket launch</td></tr></table>
                    <div class="la-tip">Look for the words that fit only <b>one</b> answer. Goggles fit a pool, a science lab and a ski hill — but
                    “push off the wall and kick” fits only the pool.</div>`,
            },
            {
                h: 'Inference you can check: logic grids and mini-mysteries',
                html: `<p>A <b>logic grid</b> is a puzzle made only of clues. No clue tells you the answer — you must infer it. Use a grid and cross
                    out what the clues rule out.</p>
                    <div class="la-model">Mia, Theo and Ada each have a different pet: a dog, a frog or a lizard.<br>
                    1. Mia is allergic to fur. 2. Theo’s pet has no scales. 3. Ada walks her pet on a leash.</div>
                    <table><tr><th></th><th>dog</th><th>frog</th><th>lizard</th></tr>
                    <tr><th>Mia</th><td>✘ (fur)</td><td>✘</td><td><b>✔</b></td></tr>
                    <tr><th>Theo</th><td>✘</td><td><b>✔</b></td><td>✘ (scales)</td></tr>
                    <tr><th>Ada</th><td><b>✔</b> (leash)</td><td>✘</td><td>✘</td></tr></table>
                    <p>Clue 3: only a dog goes for walks on a leash, so Ada has the dog. Clue 1 rules out the dog for Mia anyway. Clue 2: lizards have scales,
                    so Theo has the frog. That leaves the lizard for Mia.</p>
                    <p>A <b>mini-mystery</b> works the same way. Detectives compare what each person <b>says</b> with the <b>evidence</b>. Look for the one
                    clue that does not fit a story: “I watched TV all evening” — but the power was out.</p>
                    <div class="la-key">A clue proves a story false only when it goes <b>against</b> the story. Sand on the shoes of someone who says
                    they went to the beach fits the story; sand on the shoes of someone who says they stayed home does not.</div>`,
            },
            {
                h: 'Traps on inference questions',
                html: `<p>Test makers build wrong answers from the mistakes readers make. Learn to spot them:</p>
                    <ol><li><b>The wild guess.</b> It sounds possible, but no clue supports it. ("Uncle Ray was waiting for a call from work.")</li>
                    <li><b>The contradiction.</b> The text actually says the opposite. ("She had never seen a TV" — but she watched the moon landing on TV!)</li>
                    <li><b>Too extreme.</b> It uses <i>all, never, always</i> or a feeling that is too strong (furious instead of annoyed).</li>
                    <li><b>Just a detail.</b> It is true, but it does not answer the question you were asked.</li>
                    <li><b>Your life, not the story.</b> It is true for <i>you</i>, but the text gives no clue for it.</li></ol>
                    <div class="la-key">The right answer is the one you can <b>prove</b> with clues from the text — not the one that sounds most interesting.</div>`,
            },
            {
                h: 'Putting it together: the inference checklist',
                html: `<ol><li><b>Read the question.</b> What does it want — a feeling, a place, a reason, a prediction?</li>
                    <li><b>Go back to the text.</b> Find the part the question is about. Underline clue words.</li>
                    <li><b>Add what you know.</b> What do those clues usually mean in real life?</li>
                    <li><b>Make your inference</b> — then test every answer choice: Is there a clue for it? Does the text say the opposite? Is it too extreme?</li>
                    <li><b>Show your evidence.</b> In written answers, use It Says / I Say / And So.</li></ol>
                    <div class="la-tip"><b>Sentence starters:</b> "I can tell that… because the text says…" · "The clue … shows that…" · "Since … , I think…"</div>`,
            },
        ],
        summary: [
            { topic: 'Inference', points: ['Clues in the text + what I know = inference', 'Always be ready to show your clue'] },
            { topic: 'What to infer', points: ['Feelings from actions and words', 'Where, when, who and why from details', 'Predictions from patterns'] },
            { topic: 'Evidence', points: ['Stated = the text says it; inferred = clues suggest it', 'Best evidence points straight at the idea'] },
            { topic: 'Watch out', points: ['Wild guesses with no clue', 'Answers the text contradicts', 'Too-strong words: all, never, always — one case that breaks it makes it invalid', 'Logic grids and mysteries: cross out what the clues rule out'] },
        ],
        examples: [
            {
                title: 'Clue riddle',
                q: '"The trees are bending. Leaves are flying across the yard. Dad has to hold on to his hat." What is the weather like?',
                steps: ['Find the clues: trees <b>bending</b>, leaves <b>flying</b>, holding on to a <b>hat</b>.', 'What I know: wind bends trees, blows leaves and can blow off hats.', 'Check the choices: snow or fog would not make leaves fly.'],
                answer: 'It is <b>windy</b>.',
            },
            {
                title: 'Feelings from actions',
                q: '"Nadia slumped in her chair when the coach read the team list and her name wasn\'t on it." How does Nadia feel?',
                steps: ['It says: she <b>slumped</b> and her name was <b>not on the list</b>.', 'I say: people slump when they are let down, and not making a team is a letdown.', 'And so: she feels disappointed — not relieved, because she wanted to be picked.'],
                answer: '<b>disappointed</b>',
            },
            {
                title: 'Stated, inferred or not supported?',
                q: '"The shelves at Lee\'s Bakery were empty by nine o\'clock. A long line of customers stretched out the door." Is "Lee\'s Bakery is popular" stated, inferred or not supported?',
                steps: ['Look for the exact words "popular" in the text — they are not there.', 'But empty shelves early and a long line are strong clues.', 'So it is not stated; it is inferred from the clues.'],
                answer: '<b>Inferred</b> — the clues suggest it.',
            },
            {
                title: 'Which sentence is the best clue?',
                q: '(1) Felix stood at the top of the hill. (2) He held his sled tightly. (3) Snow covered the ground. (4) His heart pounded as he looked down the steep slope.<br>Which sentence is the best clue that Felix is nervous?',
                steps: ['Sentences 1 and 3 tell the setting — not feelings.', 'Sentence 2 could fit nervous OR excited.', 'Sentence 4: a pounding heart while looking down a <b>steep</b> slope points straight at nervousness.'],
                answer: '<b>Sentence 4</b>',
            },
            {
                title: 'Drawing a conclusion',
                q: '"The camp counselor blew her whistle three times. All the swimmers climbed out of the lake right away. Thunder rumbled in the distance." What can you conclude?',
                steps: ['Clue 1: the swimmers got out <b>right away</b> after three whistles.', 'Clue 2: thunder means storms, and swimming in a storm is dangerous.', 'Test a wrong choice: "The swimmers were tired" — no clue says that.'],
                answer: 'Three whistles is a signal to <b>get out of the water</b> (because a storm is coming).',
            },
            {
                title: 'Valid generalization',
                q: '"Most spiders spin webs to catch food. Wolf spiders and jumping spiders, though, hunt by chasing or pouncing." Which is valid? (A) All spiders spin webs. (B) Not all spiders use webs to catch food. (C) No spiders spin webs.',
                steps: ['Look for the size words: A says <b>all</b>, C says <b>no</b>.', 'The text says <b>most</b> spiders use webs, but names two that do not.', 'So A and C are too extreme; B matches the facts.'],
                answer: '<b>(B)</b> Not all spiders use webs to catch food.',
            },
            {
                title: 'A logic grid',
                q: 'Lena, Omar and Zara each play a different instrument: drums, flute or cello. (1) Omar plays with two sticks. (2) Lena does not blow into her instrument. Who plays what?',
                steps: ['Clue 1: only the drums are played with sticks, so Omar plays the drums.', 'Clue 2: you blow into a flute, so Lena does not play the flute. The drums are taken, so Lena plays the cello.', 'The only one left: Zara plays the flute.'],
                answer: 'Lena — cello; Omar — drums; Zara — flute',
            },
            {
                title: 'Use evidence: It Says / I Say / And So',
                q: '"Mom called \'Lily!\' for the third time. Upstairs, Lily\'s alarm clock lay on the floor with its cord unplugged." Why is Lily late?',
                passage: '<p>Mom looked at the clock, then at the stairs. "Lily!" she called for the third time. Upstairs, Lily\'s alarm clock lay on the floor with its cord unplugged.</p>',
                steps: ['<b>It says:</b> Mom called three times; the alarm clock is unplugged on the floor.', '<b>I say:</b> an unplugged alarm clock cannot ring.', '<b>And so:</b> the alarm never went off, so Lily overslept.'],
                answer: 'Lily overslept because her alarm clock was unplugged and never rang.',
            },
        ],
        practice: [
            {
                id: 'riddle', name: 'Clue riddles', level: 1,
                directions: 'Read the clues. Circle the best answer.',
                gen: LA.fromBank(RIDDLE, (r, rng) => ({
                    q: `<i>${r.t}</i><br>${r.q}`,
                    ans: LA.mc(rng, r.a, r.w),
                    hint: 'Underline the clue words. What do those things usually mean in real life?',
                    sol: r.s,
                })),
            },
            {
                id: 'feeling', name: 'How does the character feel?', level: 1,
                directions: 'Read what the character does. Circle the feeling the clues show.',
                gen: LA.fromBank(FEEL, ([t, who, a, w, s], rng) => ({
                    q: `<i>${t}</i><br>How ${who === 'the twins' || / and /.test(who) ? 'do' : 'does'} ${who} most likely feel?`,
                    ans: LA.mc(rng, a, w, { inline: true }),
                    hint: 'Look at the actions and body language. When do people act that way?',
                    sol: s,
                })),
            },
            {
                id: 'jargon', name: 'Who or where? Special words', level: 1,
                directions: 'Read what the people say. Use their special words to infer who they are or where they are. Circle the letter.',
                gen: LA.fromBank(JARGON, ([t, q, a, w, s], rng) => ({
                    q: `<i>${t}</i><br>${q}`,
                    ans: LA.mc(rng, a, w),
                    hint: 'Which words would people use only in one job or one place?',
                    sol: s,
                })),
            },
            {
                id: 'logic-3', name: 'Logic grid (3 × 3)', level: 2,
                directions: 'Use the clues and the grid to figure out the puzzle. Put an ✘ in each box a clue rules out. Write the answers in the order asked, separated by commas.',
                gen: rng => makeGrid(rng, 3),
            },
            {
                id: 'stated', name: 'Stated or inferred?', level: 2,
                directions: 'Read the short text and the sentence under it. Is the sentence stated, inferred, or not supported? Circle one.',
                gen: LA.fromBank(SI, (x) => ({
                    topic: x.topic,
                    q: `<i>${x.t}</i><br><b>"${x.s}"</b>`,
                    ans: LA.mc(null, SIF[x.k], SIF, { keepOrder: true }),
                    hint: 'First look for the exact idea in the text. If it isn\'t there, are there clues that point to it?',
                    sol: x.k === 0 ? 'The text says this in its own words, so it is stated.' : x.k === 1 ? 'The text never says this directly, but its clues point to it, so it is inferred.' : 'Nothing in the text gives a clue about this. It might be true, but it is not supported.',
                })),
            },
            {
                id: 'best-clue', name: 'Find the best clue', level: 2,
                directions: 'Read the four sentences. Circle the sentence that is the best clue for the inference.',
                gen: LA.fromBank(CLUE, ([ss, inf, k, s]) => ({
                    q: `${ss.map((x, i) => `(${i + 1}) ${x}`).join(' ')}<br>Which sentence is the best clue that <b>${inf.replace(/\.$/, '').replace(/^(The|A|An|It|They|There|Summer|Raking)\b/, w => w.toLowerCase())}</b>?`,
                    ans: LA.mc(null, CLUE_K[k], CLUE_K, { keepOrder: true, inline: true }),
                    hint: 'Ask of each sentence: does this point straight at the inference, or could it be true anyway?',
                    sol: `Sentence ${k + 1}: "${ss[k]}" ${s}`,
                })),
            },
            {
                id: 'conclusion', name: 'Draw a conclusion', level: 2,
                directions: 'Read each paragraph. Circle the conclusion the clues support best.',
                gen: LA.fromBank(CONC, ([t, a, w, s], rng) => ({
                    q: `<i>${t}</i><br>What can you conclude?`,
                    ans: LA.mc(rng, a, w),
                    hint: 'Put two or more clues together. Then cross out choices that have no clue or that the text contradicts.',
                    sol: s,
                })),
            },
            {
                id: 'predict', name: 'What will happen next?', level: 2,
                directions: 'Read each text. Circle what will most likely happen next.',
                gen: LA.fromBank(PRED, ([t, a, w, s], rng) => ({
                    q: `<i>${t}</i><br>What will most likely happen next?`,
                    ans: LA.mc(rng, a, w),
                    hint: 'Use the clues and what usually happens in real life in that situation.',
                    sol: s,
                })),
            },
            {
                id: 'infer-story', name: 'Story: read and infer', level: 2, passage: true,
                directions: 'Read the story. Then answer the questions. Use clues from the story.',
                gen: passageGen(STORY),
            },
            {
                id: 'generalization', name: 'Valid generalizations', level: 3,
                directions: 'Read each text. Circle the generalization that the text supports (it is valid).',
                gen: LA.fromBank(GEN, ([t, a, w, s], rng) => ({
                    q: `<i>${t}</i><br>Which generalization is valid?`,
                    ans: LA.mc(rng, a, w),
                    hint: 'Check the size words: all, every, no, never, always, most, some. Which one matches the facts?',
                    sol: s,
                })),
            },
            {
                id: 'infer-article', name: 'Article: read and infer', level: 3, passage: true,
                directions: 'Read the article. Then answer the questions. Some answers are not stated — use clues and what you know.',
                gen: passageGen(ARTICLE),
            },
            {
                id: 'logic-4', name: 'Logic grid (4 × 4)', level: 3,
                directions: 'A bigger puzzle. Put an ✘ in each box a clue rules out; when only one box is left in a row or column, it must be the answer. Write the answers in the order asked, separated by commas.',
                gen: rng => makeGrid(rng, 4),
            },
            {
                id: 'mystery', name: 'Mini-mystery', level: 3, passage: true,
                directions: 'Read the mystery. Compare what each person says with the evidence. Then answer the questions.',
                gen: passageGen(MYSTERY),
            },
            {
                id: 'it-says', name: 'It Says / I Say / And So', level: 3,
                directions: 'Read the text. Fill in the chart, then answer the question in a complete sentence.',
                gen: LA.fromBank(SAYS, ([t, q, sample]) => ({
                    q: `<i>${t}</i><br><b>${q}</b>`,
                    ans: LA.open(sample, ['It Says: a clue copied or retold from the text', 'I Say: what you already know about that clue', 'And So: an inference that answers the question', 'The answer is a complete sentence'], { lines: 2, organizer: SAYS_ORG }),
                    hint: 'Start with "It says…": find the clue words first. Then ask what those clues usually mean.',
                    sol: 'Compare with the sample: your inference may use different words, but it must be backed by a clue from the text.',
                })),
            },
        ],
        assignment: [['riddle', 4], ['feeling', 4], ['jargon', 3], ['logic-3', 1], ['stated', 4], ['best-clue', 3], ['conclusion', 4], ['predict', 3], ['infer-story', 1], ['generalization', 3], ['logic-4', 1], ['infer-article', 1], ['mystery', 1], ['it-says', 2]],
    });
})();
