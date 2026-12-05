/* Reading · Step 1 · Be an Active Reader: Preview, Predict, Question */
(function () {
    'use strict';

    // ── Shared helpers ──────────────────────────────────────────────────
    const TFD = ['True', 'False', "Doesn't say"];
    const paraAccept = n => [String(n), ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'][n], `paragraph ${n}`, `para ${n}`, `p ${n}`, `p${n}`];
    /** Passage body: strings are paragraphs (numbered), {h} is a heading, {cap} a caption, {box} a fact box. */
    function body(parts) {
        let n = 0;
        return parts.map(x => {
            if (typeof x === 'string') return `<p><span class="pn">${++n}</span> ${x}</p>`;
            if (x.h) return `<h4 style="margin:10px 0 2px">${x.h}</h4>`;
            if (x.cap) return `<p class="np" style="font-size:0.92em"><i>📷 Caption: ${x.cap}</i></p>`;
            if (x.box) return `<div class="np" style="border:1px dashed #888;border-radius:6px;padding:4px 10px;margin:8px 0;font-size:0.92em">${x.box}</div>`;
            if (x.poem) return `<p class="np" style="margin-left:1.5em"><span class="pn">${++n}</span> ${x.poem.join('<br>')}</p>`;
            return '';
        }).join('');
    }
    /** One question of a passage, written compactly. */
    function item(rng, x) {
        const [t] = x;
        if (t === 'mc') { const [, q, a, w, hint, sol] = x; return { q, ans: LA.mc(rng, a, w), hint, sol }; }
        if (t === 'tfd') { const [, s, a, hint, sol] = x; return { q: `True, false, or doesn't say? <i>${s}</i>`, ans: LA.mc(null, a, TFD, { keepOrder: true, inline: true }), hint, sol }; }
        if (t === 'para') { const [, q, n, hint, sol] = x; return { q, ans: LA.text(String(n), paraAccept(n)), hint, sol }; }
        if (t === 'txt') { const [, q, a, acc, hint, sol] = x; return { q, ans: LA.text(a, acc), hint, sol }; }
        if (t === 'open') { const [, q, sample, check, hint, sol, lines] = x; return { q, ans: LA.open(sample, check, { lines: lines || 3 }), hint, sol }; }
        throw new Error('unknown item type ' + t);
    }
    const passageGen = bank => rng => {
        const p = rng.pick(bank);
        return { title: p.title, passage: body(p.parts), items: p.qs.map(x => item(rng, x)) };
    };

    // ── Fiction & poems (grade 3–4) ─────────────────────────────────────
    const FICTION = [
        {
            title: 'The Muffin Mystery',
            parts: [
                `On Saturday morning, Grandma Rosa baked a dozen blueberry muffins and set them on the windowsill to cool. “These are for the picnic this afternoon,” she told Priya. “Please make sure nobody sneaks one.”`,
                `Priya took her job seriously. She sat at the kitchen table with her notebook and a pencil, ready to guard the muffins. After a while, she went to the living room to find her colored pencils.`,
                `When she came back, there were only eleven muffins. Priya counted twice. Then she noticed a trail of crumbs on the windowsill and a few tiny, muddy prints on the white paint.`,
                `“Those prints are too small for a person,” Priya whispered. She wrote down every clue. Then she remembered that the window had been open all morning to let the warm air out.`,
                `Priya hid behind the pantry door and waited quietly. Ten minutes later, a gray squirrel hopped onto the sill, grabbed a muffin with both paws, and scampered up the oak tree.`,
                `Priya laughed and closed the window. At the picnic, she told the whole family about the case of the bushy-tailed thief. Grandma Rosa promised to bake an extra muffin next time — just for the squirrel.`,
            ],
            qs: [
                ['mc', 'Before reading, the title “The Muffin Mystery” helps you predict that the story will be about…', 'someone trying to find out what happened to some muffins', ['how to bake blueberry muffins step by step', 'a girl who wins a baking contest', 'a family picnic with games and races'], 'A mystery is a puzzle someone has to solve. What could the puzzle be?', 'The word <i>mystery</i> tells you someone will solve a puzzle, and <i>muffin</i> tells you what it is about. A how-to or a contest does not fit the title.'],
                ['mc', 'Where did Grandma Rosa put the muffins to cool?', 'on the windowsill', ['on the kitchen table', 'in the pantry', 'on the picnic table'], 'Look back at paragraph 1.', 'Paragraph 1 says she “set them on the windowsill to cool.” Priya sat at the kitchen table, but the muffins were not there.'],
                ['tfd', 'Priya counted the muffins two times.', 'True', 'Reread paragraph 3.', 'Paragraph 3 says “Priya counted twice.” Twice means two times.'],
                ['tfd', 'Grandma Rosa baked the muffins for a birthday party.', 'False', 'What did Grandma Rosa say the muffins were for?', 'In paragraph 1 Grandma says the muffins are “for the picnic,” not a birthday party. The text says something different, so it is false.'],
                ['mc', 'At the end of paragraph 4, which prediction is best supported by the clues?', 'A small animal came in through the open window.', ['Grandma Rosa ate the muffin herself.', 'Priya’s little brother took the muffin.', 'All the muffins will be gone before the picnic.'], 'Use the clues Priya wrote down: the size of the prints and the open window.', 'The prints were “too small for a person” and the window was open, so an animal coming through the window fits every clue. Nothing in the story points to Grandma or a brother.'],
                ['para', 'Which paragraph tells who really took the muffin? Write the number.', 5, 'Find the paragraph where Priya finally sees the thief.', 'In paragraph 5 a gray squirrel grabs a muffin and runs up the tree.'],
                ['open', 'How did Priya know the thief was not a person? Use a clue from the story.', 'The prints on the windowsill were tiny — the story says they were too small for a person. Also, the window was open, so an animal could get in.', ['I named a clue from the story (tiny prints, open window, or crumbs on the sill).', 'I explained how the clue shows it was not a person.'], 'Look at paragraphs 3 and 4 for the clues Priya found.', 'A strong answer points to the tiny prints (paragraph 4 says they were too small for a person) and the open window.'],
            ],
        },
        {
            title: 'Ana’s First Swim Meet',
            parts: [
                `Ana’s stomach felt like it was full of jumping frogs. It was her first swim meet, and the pool looked twice as long as it did at practice. Her whole family sat in the bleachers holding a sign that said GO, ANA!`,
                `Coach Barnes knelt beside her. “Don’t worry about the other swimmers,” he said. “Just try to beat your own best time. Long arms, strong kicks, and breathe every three strokes.”`,
                `Ana nodded. She had practiced all summer, but she had never won a race. The girl in the next lane was the fastest swimmer on the other team. She had already won two races that morning.`,
                `The whistle blew, and Ana dove in. She pulled with long arms and kicked hard. She remembered to breathe every three strokes. At the wall she turned, pushed off, and kept going.`,
                `When Ana touched the wall, she looked up at the scoreboard. She had finished third. Then she saw the number next to her name. It was four seconds faster than her best time ever!`,
                `Coach Barnes gave her a high five. “That’s what I call a great race,” he said. Ana grinned all the way to the bleachers, where her little brother was waving the sign over his head.`,
            ],
            qs: [
                ['mc', 'After reading paragraph 3, which prediction makes the most sense?', 'Ana may not win, but she will try hard to swim her best.', ['Ana will easily win the race by a long way.', 'Ana will decide not to swim at all.', 'The girl in the next lane will fall into the pool.'], 'Think about what you know: Ana has never won, and the girl beside her is very fast.', 'The clues — Ana has never won, and her rival is the fastest swimmer — make an easy win unlikely, but nothing says she will quit. The best prediction fits the clues.'],
                ['mc', 'Who told Ana to breathe every three strokes?', 'Coach Barnes', ['her little brother', 'the girl in the next lane', 'her mother'], 'Look for the words “breathe every three strokes.”', 'In paragraph 2, Coach Barnes gives Ana this advice.'],
                ['mc', 'What does “Ana’s stomach felt like it was full of jumping frogs” tell you?', 'Ana felt very nervous.', ['Ana was hungry.', 'Ana had eaten frogs.', 'Ana felt sleepy.'], 'How do people feel right before something big and new?', 'Fluttery, jumpy feelings in your stomach are what nerves feel like. It was her first swim meet.'],
                ['tfd', 'Ana won first place in her race.', 'False', 'Check paragraph 5.', 'Paragraph 5 says she “finished third,” so the statement is false.'],
                ['tfd', 'Ana’s race was the last race of the day.', "Doesn't say", 'Does the story ever say which race came last?', 'The story never tells us whether her race was the last one, so the answer is “Doesn’t say” — not false.'],
                ['para', 'Which paragraph tells about Ana’s new best time? Write the number.', 5, 'Look for the paragraph with the scoreboard.', 'Paragraph 5 says her time was four seconds faster than her best time ever.'],
                ['open', 'Was your prediction from paragraph 3 close, a little close, or way off? Explain using what happened in the story.', 'Close. I predicted Ana would not win but would swim her best. She finished third, but she swam four seconds faster than ever before.', ['I said whether my prediction was close, a little close, or way off.', 'I used what really happened in the story (third place, new best time).'], 'Compare your prediction with paragraph 5.', 'Any answer is fine if it compares the prediction to what happened: Ana finished third but beat her best time by four seconds.'],
            ],
        },
        {
            title: 'The Seeds With No Name',
            parts: [
                `When Jamal cleaned out the garden shed with his mom, he found a small paper packet at the bottom of a box. It rattled when he shook it. The label had worn off, so there was no picture and no name.`,
                `“What kind of seeds are these?” Jamal asked. Mom shrugged. “Let’s plant them and find out,” she said. Jamal pushed the big, striped seeds into a sunny corner of the garden and watered them every day.`,
                `In a week, green sprouts poked out of the soil. In a month, the plants were taller than Jamal’s knees. Their stems were thick and fuzzy, and their leaves were as wide as his hand.`,
                `Jamal kept a chart. By July, the plants were taller than Mom! Each one had a big, flat bud at the very top that seemed to turn toward the sun as it moved across the sky.`,
                `One morning in August, Jamal ran outside and gasped. The buds had opened into giant yellow flowers with dark brown centers, bigger than dinner plates. Bees buzzed from flower to flower.`,
                `In the fall, the centers dried and filled with striped seeds — just like the ones in the old packet. Jamal saved some to plant next spring and shared the rest with the birds.`,
            ],
            qs: [
                ['mc', 'After paragraph 1, what question would a good reader most likely ask?', 'What kind of seeds are in the packet?', ['Why is the shed so messy?', 'How old is Jamal’s mom?', 'What is Jamal’s favorite food?'], 'What is the big unknown at the start of the story?', 'The packet has no picture and no name, so the story makes you wonder what the seeds are. The other questions are not what the story is about.'],
                ['mc', 'Which clue in paragraph 4 helps you predict what the plants are?', 'The buds seemed to turn toward the sun.', ['Jamal kept a chart.', 'It was July.', 'Mom helped in the garden.'], 'Which detail tells something special about these plants?', 'Flowers that follow the sun are a strong clue for sunflowers. The other details do not tell what kind of plant it is.'],
                ['txt', 'What kind of plant do you think grew? Write one word or two.', 'sunflower', ['sunflower', 'sunflowers', 'sun flower', 'sun flowers', 'a sunflower'], 'Think: giant yellow flowers, dark centers, tall stems, striped seeds, turning toward the sun.', 'All the clues — very tall, huge yellow flowers with brown centers, striped seeds — describe sunflowers.'],
                ['tfd', 'The plants grew taller than Jamal’s mom.', 'True', 'Look back at paragraph 4.', 'Paragraph 4 says, “By July, the plants were taller than Mom!”'],
                ['tfd', 'Jamal bought the seeds at a garden store.', 'False', 'Where did the packet come from?', 'Jamal found the packet in a box in the garden shed (paragraph 1). He did not buy it.'],
                ['mc', 'When did the flowers open?', 'in August', ['in July', 'in the spring', 'in the fall'], 'Find the paragraph where Jamal gasps.', 'Paragraph 5 begins “One morning in August.” In July the plants only had buds.'],
                ['open', 'Write one clue from the story that proves the new seeds came from the same kind of plant as the old ones.', 'In paragraph 6 the flower centers filled with striped seeds “just like the ones in the old packet.”', ['I gave a clue from the text.', 'I said where I found it (paragraph number).'], 'Reread the last paragraph.', 'Paragraph 6 says the new seeds were striped, just like the ones in the old packet.'],
            ],
        },
        {
            title: 'What the Storm Said (a poem)',
            parts: [
                { poem: ['The sky turned gray at half past three,', 'The wind went whistling through the tree.', 'The birds flew home, the dog ran in,', 'And Mama said, “Here comes the wind!”'] },
                { poem: ['Then CRASH! The thunder shook the floor,', 'The rain came drumming on the door.', 'I hid beneath my blanket tight', 'And counted flashes of white light.'] },
                { poem: ['But Grandpa laughed and lit a lamp,', 'He made a tent — a blanket camp —', 'We told some stories, sang a song,', 'And storms don’t seem so very long.'] },
                { poem: ['By supper time the sky was blue,', 'A rainbow showed, and puddles too.', 'I pulled my boots on, red and bright,', 'To splash until the edge of night.'] },
            ],
            qs: [
                ['mc', 'This is a poem. What clue tells you that before you even read the lines?', 'The title says “a poem,” and the lines are short and grouped into stanzas.', ['It has a picture of a storm.', 'It has headings and bold words.', 'It begins with “Once upon a time.”'], 'Preview the title and the shape of the text on the page.', 'Previewing means looking at the title and how the text is set up. The title says “a poem,” and the short lines are grouped in stanzas.'],
                ['mc', 'After stanza 1, which prediction is best supported?', 'A storm is about to start.', ['The family is going to the beach.', 'The dog is going to run away.', 'It is going to snow.'], 'Look at the clues: a gray sky, whistling wind, birds flying home.', 'A gray sky, strong wind and animals hurrying home are all signs that a storm is coming.'],
                ['mc', 'How did the speaker feel during stanza 2?', 'scared', ['bored', 'angry', 'sleepy'], 'What did the speaker do when the thunder crashed?', 'Hiding “beneath my blanket tight” is what someone does when they are scared.'],
                ['mc', 'Who helped the storm feel shorter?', 'Grandpa', ['Mama', 'the dog', 'the birds'], 'Reread stanza 3.', 'In stanza 3 Grandpa lit a lamp, made a blanket tent and told stories, so the storm did not seem so long.'],
                ['tfd', 'The rain stopped before supper time.', 'True', 'Look at the first line of stanza 4.', '“By supper time the sky was blue,” so the rain had stopped.'],
                ['tfd', 'The lights in the house went out during the storm.', "Doesn't say", 'Does the poem say the power went out?', 'Grandpa lit a lamp, but the poem never says the lights went out. We might guess it, but the poem does not say it.'],
                ['open', 'How did the speaker’s feelings change from stanza 2 to stanza 4? Use words from the poem.', 'In stanza 2 the speaker was scared and “hid beneath my blanket.” By stanza 4 the speaker was happy and pulled on boots “to splash” in the puddles.', ['I told how the speaker felt at first and at the end.', 'I used words from the poem as proof.'], 'Compare what the speaker does in stanza 2 and stanza 4.', 'The speaker goes from scared (hiding under a blanket) to happy and excited (splashing in puddles).'],
            ],
        },
        {
            title: 'The Lost Library Book',
            parts: [
                `Mei’s library book, <i>The Dragon Who Hated Rain</i>, was due on Friday. On Thursday night, she could not find it anywhere. It was not on her shelf, under her bed, or in her backpack.`,
                `“Don’t panic,” said her dad. “Let’s retrace your steps. Where were you the last time you read it?” Mei closed her eyes and thought hard.`,
                `“I read it at the park on Tuesday,” she said slowly. “Then we drove to Aunt Lin’s house. I was reading in the car until we got there.” Dad smiled and picked up his keys.`,
                `They went out to the driveway with a flashlight. Mei looked on the floor of the back seat. Nothing. She looked in the pocket behind Dad’s seat. Nothing. Then she pushed her hand down between the seat cushions.`,
                `Her fingers touched something smooth and flat. She pulled it out. It was <i>The Dragon Who Hated Rain</i>, with her bookmark still on page 52!`,
                `On Friday, Mei returned the book on time. That night she made a new rule for herself: every library book lives in the blue basket by the door when she is not reading it.`,
            ],
            qs: [
                ['mc', 'What is Mei’s problem in this story?', 'She cannot find a library book that is due soon.', ['She does not like dragon stories.', 'She is late for school on Friday.', 'Her aunt lives too far away.'], 'Read paragraph 1 carefully.', 'Paragraph 1 says the book was due Friday and she could not find it. That is the problem.'],
                ['mc', 'What does Dad mean when he says, “Let’s retrace your steps”?', 'Think back to the places you went, in order.', ['Draw a map of the house.', 'Walk backward around the room.', 'Clean up your bedroom.'], 'Look at what Mei does right after Dad says it.', 'Mei closes her eyes and remembers where she went: the park, then the car, then Aunt Lin’s. Retracing steps means going back over where you have been.'],
                ['mc', 'After paragraph 3, where would you predict the book is?', 'in the car', ['at the park', 'at school', 'in Mei’s closet'], 'Where was Mei the last time she was reading?', 'Mei says she was reading in the car until they got to Aunt Lin’s, and Dad picks up his keys — strong clues that the book is in the car.'],
                ['tfd', 'Mei found the book between the seat cushions.', 'True', 'Look at paragraphs 4 and 5.', 'She pushed her hand between the seat cushions and pulled out the book.'],
                ['tfd', 'Mei had already finished reading the book.', 'False', 'Where was her bookmark?', 'Her bookmark was still on page 52, so she had not finished it yet.'],
                ['para', 'Which paragraph tells Mei’s new rule? Write the number.', 6, 'Rules usually come at the end, after the problem is solved.', 'Paragraph 6 says every library book now lives in the blue basket by the door.'],
                ['open', 'Why do you think Mei made a new rule at the end? Use a detail from the story.', 'She made the rule so she will not lose a library book again. She almost had a late book because it was stuck in the car.', ['I gave a reason that makes sense.', 'I used a detail from the story.'], 'Think about the trouble she had in the story.', 'Mei nearly lost the book, so a set place (the blue basket) will help her always find it.'],
            ],
        },
        {
            title: 'Grandpa’s Map',
            parts: [
                `On the first morning at the lake cabin, Grandpa handed Sam a folded piece of paper. It was a map drawn in pencil. There was a dotted line, a drawing of a rock shaped like a turtle, and a big X.`,
                `“I drew this when I was your age,” Grandpa said. “Want to see if the treasure is still there?” Sam was already pulling on his sneakers.`,
                `They followed the dotted line along the shore. After a few minutes, Sam spotted a gray boulder with a round top and a pointed end. “The turtle rock!” he shouted. From there, the map said to walk twenty steps toward the hill.`,
                `Sam counted out loud. At step twenty, there was no chest and no gold. There was only a huge pine tree, taller than the cabin. Sam frowned. “I think the treasure is gone,” he said.`,
                `Grandpa walked around the tree and pointed to the bark. Carved low on the trunk were two letters: J.P. “Those are my initials,” Grandpa said softly. “I planted this tree from a seedling sixty years ago. It was only as tall as my knee.”`,
                `Sam looked up at the branches swaying high above. Then he asked Grandpa if they could plant a tree of their own before the summer ended. Grandpa smiled and said that was the best idea he had heard all week.`,
            ],
            qs: [
                ['mc', 'After paragraph 1, what does the map make you predict?', 'Sam will go on a search for something hidden.', ['Sam will go fishing on the lake.', 'Sam will learn to draw maps in school.', 'Sam will get lost in the woods.'], 'What does a map with an X usually mark?', 'A map with a dotted line and an X marks where something is hidden, so a search is the best prediction.'],
                ['mc', 'What did Sam use to know he was on the right path?', 'a rock shaped like a turtle', ['a red flag on a tree', 'footprints in the sand', 'a sign on the hill'], 'Which landmark was drawn on the map?', 'The map showed a rock shaped like a turtle, and Sam found it in paragraph 3.'],
                ['tfd', 'Sam found a chest full of gold under the tree.', 'False', 'Reread paragraph 4.', 'Paragraph 4 says there was “no chest and no gold.”'],
                ['mc', 'What was the real “treasure” at the X?', 'a tall pine tree that Grandpa planted as a boy', ['a box of old coins', 'a rock with letters on it', 'a new map to a second treasure'], 'What did Grandpa show Sam in paragraph 5?', 'Grandpa shows his initials on the pine tree and says he planted it sixty years ago. The tree is the treasure.'],
                ['tfd', 'Grandpa was ten years old when he drew the map.', "Doesn't say", 'Does the story give Grandpa’s exact age back then?', 'Grandpa says he drew it when he was Sam’s age, but the story never says how old Sam is. The exact age is not given.'],
                ['para', 'In which paragraph do you learn whose initials are on the tree? Write the number.', 5, 'Look for J.P.', 'In paragraph 5 Grandpa says, “Those are my initials.”'],
                ['open', 'Sam frowned in paragraph 4 but asked to plant a tree in paragraph 6. Why did his feelings change?', 'At first he was disappointed because there was no gold. Then he learned the tree was Grandpa’s treasure, planted sixty years ago, and he wanted to plant his own tree to grow for many years.', ['I explained why Sam was disappointed at first.', 'I explained what changed his mind, using a detail from paragraph 5.'], 'What did Sam learn in paragraph 5?', 'Learning that a tiny seedling grew into a giant tree changed how Sam saw the “treasure.”'],
            ],
        },
        {
            title: 'Two Acts, One Show',
            parts: [
                `Kofi and Lily signed up for the school talent show as partners. There was just one problem. Kofi wanted to juggle, and Lily wanted to tell jokes.`,
                `“Juggling is exciting,” Kofi said. “People love to watch things fly through the air.” Lily crossed her arms. “Jokes are better. Everyone loves to laugh.” They argued all through recess.`,
                `That afternoon, their teacher, Ms. Alvarez, reminded the class that each act could be only three minutes long. Kofi and Lily looked at each other. Three minutes was not enough time for two separate acts.`,
                `On the walk home, Lily had an idea. “What if you juggle while I tell jokes about the things you are juggling?” Kofi laughed. “Like a joke about why the orange is so nervous?”`,
                `For a week, they practiced every day after school. Kofi juggled three oranges, then two oranges and a banana. Lily told a joke each time he caught one. When he dropped a banana, she said, “That one just couldn’t handle the pressure — it split!”`,
                `On the night of the show, the audience laughed and clapped through the whole act. Kofi and Lily took a bow together, glad they had found a way to share the stage.`,
            ],
            qs: [
                ['mc', 'What is the problem at the beginning of the story?', 'Kofi and Lily want to do different acts.', ['Kofi cannot juggle well.', 'Lily forgot her jokes.', 'The talent show is canceled.'], 'Read paragraph 1.', 'Paragraph 1 says Kofi wanted to juggle and Lily wanted to tell jokes. That disagreement is the problem.'],
                ['mc', 'Why couldn’t Kofi and Lily simply do two separate acts?', 'Each act could be only three minutes long.', ['Ms. Alvarez did not like jokes.', 'They had no oranges.', 'The show was the next day.'], 'Look for what Ms. Alvarez said in paragraph 3.', 'Ms. Alvarez said each act could be only three minutes, which was not enough time for two acts.'],
                ['mc', 'After paragraph 4, what would you predict will happen?', 'They will make one act that mixes juggling and jokes.', ['They will quit the talent show.', 'Lily will do the act alone.', 'They will stop being friends.'], 'What was Lily’s idea, and how did Kofi react?', 'Lily suggested combining the acts, and Kofi laughed and made a joke — he liked the idea.'],
                ['tfd', 'Kofi juggled oranges and a banana.', 'True', 'Look at paragraph 5.', 'Paragraph 5 says he juggled three oranges, then two oranges and a banana.'],
                ['tfd', 'Kofi and Lily won first prize in the talent show.', "Doesn't say", 'Does the story say who won?', 'The audience laughed and clapped, but the story never says there were prizes or who won.'],
                ['para', 'Which paragraph tells how the partners practiced? Write the number.', 5, 'Look for “for a week.”', 'Paragraph 5 tells how they practiced every day after school for a week.'],
                ['open', 'Was the act a success? Give one clue from the story to prove your answer.', 'Yes. Paragraph 6 says the audience “laughed and clapped through the whole act.”', ['I answered the question.', 'I used a clue from the text.'], 'Reread the last paragraph.', 'The audience laughed and clapped through the whole act, so the act was a success.'],
            ],
        },
        {
            title: 'The Snow Day That Wasn’t',
            parts: [
                `Hana went to bed with her pajamas on inside out. Her friend Zoe said that was the secret to getting a snow day. Outside, big flakes were falling past the streetlight.`,
                `In the morning, Hana raced to the window. The yard was covered in a thick, white blanket. She ran to the kitchen. “Is school closed?” she asked. Mom shook her head. “The roads are clear. School is open.”`,
                `Hana groaned and pulled on her boots. On the bus, everyone was grumbling. “Pajamas don’t work,” said Zoe sadly.`,
                `When they walked into the school, the principal, Mr. Diaz, was standing by the door in a puffy orange coat. “Good morning!” he called. “Put your coats back on after attendance. Today we are having a snow-sculpture contest!”`,
                `Every class went out to the field. Hana and Zoe’s class built a giant snow turtle with pinecone eyes. The fifth graders made a castle with towers. The kindergartners made a whole family of snow bunnies.`,
                `At the end of the day, Hana’s cheeks were pink and her mittens were soaked. “This was better than a snow day,” she told Zoe. Zoe grinned. “Maybe we should wear our pajamas inside out again tonight.”`,
            ],
            qs: [
                ['mc', 'Before reading, the title “The Snow Day That Wasn’t” helps you predict that…', 'school will not be closed after all.', ['school will be closed for a week.', 'it will not snow at all.', 'Hana will get sick.'], 'Think about the words “That Wasn’t.”', 'The title tells you the snow day did not happen — school stayed open.'],
                ['mc', 'Why did Hana wear her pajamas inside out?', 'Her friend said it would bring a snow day.', ['She got dressed in the dark.', 'Her pajamas were too small.', 'It was part of a contest.'], 'Read paragraph 1.', 'Paragraph 1 says Zoe told her it was the secret to getting a snow day.'],
                ['mc', 'Why was school open?', 'The roads were clear.', ['There was no snow.', 'The principal wanted a contest.', 'It was a holiday.'], 'Look for what Mom said in paragraph 2.', 'Mom said, “The roads are clear. School is open.” There was snow, but the roads were safe.'],
                ['tfd', 'The kindergartners built a castle with towers.', 'False', 'Reread paragraph 5 carefully — who built the castle?', 'The fifth graders made the castle. The kindergartners made snow bunnies.'],
                ['mc', 'What did Mr. Diaz plan for the day?', 'a snow-sculpture contest', ['a snowball fight', 'an early dismissal', 'a sledding race'], 'Look at paragraph 4.', 'Mr. Diaz announced a snow-sculpture contest.'],
                ['tfd', 'Hana and Zoe’s class won the contest.', "Doesn't say", 'Does the story name a winner?', 'The story describes the sculptures but never says who won.'],
                ['open', 'How did Hana’s feelings change from paragraph 3 to paragraph 6? Use clues from the story.', 'In paragraph 3 she groaned because school was open, so she was disappointed. In paragraph 6 she said the day was “better than a snow day,” so she was happy.', ['I described how Hana felt at first and at the end.', 'I used a clue from each part of the story.'], 'Find what Hana does or says in paragraph 3 and paragraph 6.', 'Hana groaned at first (disappointed) and later said the day was better than a snow day (happy).'],
            ],
        },
        {
            title: 'The Kite That Got Away',
            parts: [
                `Leo’s new kite was shaped like a red dragon with a long, curly tail. On the first windy day of spring, he and his big sister, Tess, carried it to the top of Miller Hill.`,
                `Tess held the kite while Leo ran with the string. A strong gust caught the dragon, and up it went — higher than the flagpole, higher than the trees. Leo laughed and let out more string.`,
                `Then the wind grew even stronger. The string pulled so hard that it burned Leo’s fingers. “Hold on tight!” Tess shouted. But with a sharp snap, the string broke, and the dragon sailed away over the rooftops.`,
                `Leo’s eyes filled with tears. They walked down the hill, looking up at every tree. Two streets away, they heard a voice calling from a backyard. “Does anyone own a dragon?”`,
                `An older man was standing under an apple tree, holding a ladder. Tangled in the top branches was the red kite. “It landed right next to my bird feeder,” he said. “The birds were very surprised.”`,
                `The man, whose name was Mr. Kowalski, climbed up and untangled the kite. Leo thanked him again and again. The next weekend, Leo and Tess brought him a bag of birdseed and a thank-you card shaped like a dragon.`,
            ],
            qs: [
                ['mc', 'After paragraph 3, what question would an active reader ask?', 'Will Leo ever get his kite back?', ['What is Tess’s favorite color?', 'How tall is the flagpole?', 'Why do dragons breathe fire?'], 'What is the big problem at this point in the story?', 'The kite just flew away, so the most important question is whether Leo will find it.'],
                ['mc', 'Why did the string break?', 'The wind grew so strong that it pulled too hard.', ['Tess cut the string.', 'The kite hit the flagpole.', 'Leo let go on purpose.'], 'Reread paragraph 3.', 'Paragraph 3 says the wind grew stronger and pulled so hard that the string snapped.'],
                ['mc', 'Where did the kite land?', 'in an apple tree in a backyard', ['on top of Miller Hill', 'on a rooftop', 'in a pond'], 'Look at paragraph 5.', 'Paragraph 5 says the kite was tangled in the top branches of an apple tree in Mr. Kowalski’s yard.'],
                ['tfd', 'Leo’s kite was shaped like a dragon.', 'True', 'Look at the first sentence.', 'Paragraph 1 says the kite was shaped like a red dragon.'],
                ['tfd', 'Mr. Kowalski kept the kite for himself.', 'False', 'What did Mr. Kowalski do in paragraph 6?', 'He climbed up, untangled the kite, and gave it back to Leo.'],
                ['para', 'Which paragraph tells what Leo and Tess brought Mr. Kowalski? Write the number.', 6, 'Look for the birdseed.', 'Paragraph 6 tells about the bag of birdseed and the dragon-shaped card.'],
                ['open', 'Why do you think Leo and Tess brought Mr. Kowalski birdseed? Use a clue from the story.', 'The kite landed next to his bird feeder, and he said the birds were surprised. Birdseed was a thank-you gift he would like because he feeds birds.', ['I gave a reason.', 'I used the clue about the bird feeder.'], 'What did Mr. Kowalski have in his yard?', 'The kite landed by his bird feeder, so they knew he likes feeding birds.'],
            ],
        },
        {
            title: 'Tomás Learns to Whistle',
            parts: [
                `Everyone in Tomás’s family could whistle. His mom whistled while she cooked. His sister whistled songs on the way to school. Even his grandpa could whistle so loudly that the neighbors’ dog came running. But when Tomás tried, only air came out.`,
                `“Wet your lips, make a little O, and blow softly,” his sister told him. Tomás tried twenty times. He made a sound like a tired balloon. His sister laughed, and Tomás stomped off to his room.`,
                `The next morning, he decided to practice every day where no one could hear him. He practiced in the bathtub, in the backyard, and on the walk to the bus stop. For two weeks, nothing happened.`,
                `Then, one afternoon, while he was raking leaves, a thin, wobbly note came out. Tomás froze. He tried again. This time the note was a little stronger. He did not tell anyone. He wanted to surprise them.`,
                `On Saturday, the family took their puppy, Chispa, to the park. Chispa chased a squirrel and ran far across the field. Everyone called her name, but she would not turn around. Tomás took a deep breath, wet his lips, and whistled — loud and clear.`,
                `Chispa’s ears popped up. She raced straight back to Tomás and jumped into his arms. His family stared at him with their mouths open. “When did you learn that?” asked his sister. Tomás just smiled and whistled a little song.`,
            ],
            qs: [
                ['mc', 'Before reading, what does the title “Tomás Learns to Whistle” help you predict?', 'Tomás cannot whistle at first, but he will learn.', ['Tomás is the best whistler in his family.', 'Tomás will teach a dog to whistle.', 'Tomás will win a singing contest.'], 'The word <i>learns</i> is a clue. Do you learn something you can already do?', '“Learns to whistle” tells you he cannot do it yet but will by the end.'],
                ['mc', 'Who told Tomás to “make a little O, and blow softly”?', 'his sister', ['his mom', 'his grandpa', 'his coach'], 'Look back at paragraph 2.', 'In paragraph 2 his sister gives this advice.'],
                ['tfd', 'Tomás practiced for two weeks before he made a sound.', 'True', 'Reread paragraph 3.', 'Paragraph 3 says, “For two weeks, nothing happened.” The sound came after that.'],
                ['tfd', 'Tomás told his family as soon as he could whistle.', 'False', 'What did Tomás decide in paragraph 4?', 'Paragraph 4 says, “He did not tell anyone. He wanted to surprise them.”'],
                ['mc', 'At the end of paragraph 4, which prediction is best supported?', 'Tomás will surprise his family with his whistle.', ['Tomás will give up whistling.', 'Tomás’s sister will stop whistling.', 'Tomás will forget how to whistle.'], 'What did Tomás want to do with his new skill?', 'He kept it secret because “He wanted to surprise them,” so a surprise is the best prediction.'],
                ['para', 'In which paragraph does Tomás first whistle in front of his family? Write the number.', 5, 'Look for the park and the squirrel.', 'In paragraph 5, at the park, Tomás whistles “loud and clear” to call Chispa. Until then he had kept it a secret.'],
                ['open', 'How do you know Tomás’s family was surprised? Use a clue from the story.', 'In paragraph 6 his family “stared at him with their mouths open,” and his sister asked, “When did you learn that?”', ['I gave a clue from the story.', 'I explained how it shows surprise.'], 'Look at the last paragraph.', 'Staring with mouths open and asking when he learned show surprise.'],
            ],
        },
        {
            title: 'The Library Cat (a poem)',
            parts: [
                { poem: ['There’s a cat who lives at our library,', 'With fur the color of toast.', 'She naps on the books about dinosaurs', 'And the ones about pirates the most.'] },
                { poem: ['At ten, when the children come in for stories,', 'She stretches and yawns very wide,', 'Then pads to the rug where we sit in a circle', 'And curls up by Ms. Lopez’s side.'] },
                { poem: ['She doesn’t read words and she can’t turn the pages,', 'But she listens to every line,', 'And when the wolf huffs or the giant goes stomping,', 'She twitches her tail, right on time.'] },
                { poem: ['When story time ends and we go to the checkout,', 'She watches us leave from her chair.', 'I wave and I whisper, “See you on Tuesday!”', 'She blinks — as if she will be there.'] },
            ],
            qs: [
                ['mc', 'Preview the title and the shape of the text. What kind of text is this?', 'a poem', ['a news article', 'a set of directions', 'a science report'], 'Look at the title and how the lines are grouped.', 'The title says “a poem,” and the short lines are grouped in stanzas, with rhymes like toast/most.'],
                ['mc', 'What color is the cat’s fur?', 'the color of toast', ['black like night', 'white like snow', 'gray like a cloud'], 'Look back at stanza 1.', 'Stanza 1 says her fur is “the color of toast.”'],
                ['mc', 'When does story time start?', 'at ten', ['at noon', 'on Tuesday night', 'after checkout'], 'Find a time in stanza 2.', 'Stanza 2 begins “At ten, when the children come in for stories.”'],
                ['tfd', 'The cat can read the words in the books.', 'False', 'Reread the first line of stanza 3.', 'Stanza 3 says, “She doesn’t read words.”'],
                ['tfd', 'The cat sleeps at the library every night.', "Doesn't say", 'Does the poem say where the cat sleeps at night?', 'The poem says she naps on books, but never says where she sleeps at night.'],
                ['mc', 'After stanza 4, what do you predict the speaker will do on Tuesday?', 'go back to the library for story time', ['take the cat home', 'go to the zoo', 'stay home and read alone'], 'What does the speaker whisper?', '“See you on Tuesday!” tells you the speaker plans to come back.'],
                ['open', 'Which line in stanza 3 shows that the cat seems to listen to the story? Copy it and explain.', '“She twitches her tail, right on time.” She moves just when the wolf huffs or the giant stomps, so it seems like she is listening.', ['I copied a line from stanza 3.', 'I explained how it shows listening.'], 'Look at what the cat does during the exciting parts.', 'Twitching her tail at just the right moments makes it seem like she follows the story.'],
            ],
        },
        {
            title: 'The Box on the Porch',
            parts: [
                `When Maya got home from school, a long cardboard box was leaning against the front door. Her name was written on the label in big, curly letters. Maya knew that handwriting. It belonged to Grandpa Joe.`,
                `She shook the box gently. Something inside slid from one end to the other with a heavy thunk. The box was taller than her backpack and very skinny. On the side, someone had written THIS SIDE UP and FRAGILE.`,
                `“What do you think it is?” asked her dad. Maya made a list of guesses: a fishing pole, a giant umbrella, or maybe a ukulele. Then she noticed a small note taped to the top. It said, “For looking at the moon and stars. Open after dark.”`,
                `Maya could hardly wait. She did her homework, ate dinner, and watched the sky turn orange, then purple, then black. Finally, she tore open the box. Inside was a shiny blue telescope with three folding legs.`,
                `Dad helped her set it up in the backyard. Maya pointed it at the bright half-moon and peeked through the eyepiece. She gasped. She could see craters, mountains, and long gray shadows across the moon’s surface.`,
                `That night, Maya called Grandpa Joe. “I saw a crater as big as a city!” she said. Grandpa laughed. “Next time I visit,” he said, “we’ll find Saturn together.”`,
            ],
            qs: [
                ['mc', 'After paragraph 2, which guess makes the MOST sense?', 'something long, thin and breakable', ['a pair of shoes', 'a puppy', 'a big round ball'], 'Use the clues: the shape of the box and the word FRAGILE.', 'The box is tall, skinny and marked FRAGILE, so the object must be long, thin and easy to break.'],
                ['mc', 'How did Maya know the box came from Grandpa Joe?', 'She knew his handwriting on the label.', ['Her dad told her.', 'Grandpa Joe called first.', 'His picture was on the box.'], 'Reread paragraph 1.', 'Paragraph 1 says she knew the curly handwriting belonged to Grandpa Joe.'],
                ['mc', 'Which clue in paragraph 3 helps you predict the gift best?', 'The note says “For looking at the moon and stars.”', ['Maya made a list of guesses.', 'Her dad asked a question.', 'The note was small.'], 'Which detail tells what the gift is FOR?', 'Something for looking at the moon and stars is very likely a telescope.'],
                ['tfd', 'Maya opened the box right after school.', 'False', 'What did the note say, and what did Maya do first?', 'The note said to open it after dark. She did homework and ate dinner first (paragraph 4).'],
                ['tfd', 'Maya saw craters on the moon.', 'True', 'Look at paragraph 5.', 'Paragraph 5 says she could see craters, mountains and shadows.'],
                ['para', 'Which paragraph tells what Grandpa Joe plans to do next? Write the number.', 6, 'Look for Saturn.', 'In paragraph 6 Grandpa says they will find Saturn together next time.'],
                ['open', 'Was your first prediction about the box close, a little close, or way off? Explain using clues from paragraphs 2 and 3.', 'Close. The box was long, thin and fragile, so I guessed something long that could break. The note said it was for looking at the stars, so I changed my guess to a telescope, and I was right.', ['I said how close my prediction was.', 'I used clues from paragraphs 2 and 3.'], 'Compare your guess with what was in the box.', 'Any honest answer works if it uses the clues (long, skinny, fragile; for looking at the moon and stars).'],
            ],
        },
    ];

    // ── Nonfiction with headings and features (grade 3–4) ──────────────
    const NONFICTION = [
        {
            title: 'Honeybees: A Busy Team',
            parts: [
                { h: 'Life in the Hive' },
                `A honeybee hive is like a busy city. One hive can hold about 50,000 bees! Each bee has a job. The queen lays eggs, sometimes more than 1,000 in a single day. The male bees are called drones. They do not collect food, and they cannot sting.`,
                `Most of the bees in a hive are worker bees. Workers are all female. They clean the hive, feed the young bees, guard the door, and build wax cells shaped like hexagons.`,
                { h: 'From Flower to Honey' },
                `Older worker bees fly out to find flowers. They sip a sweet liquid called nectar and carry it home in a special “honey stomach.” Back at the hive, the bees pass the nectar to one another and fan it with their wings until most of the water dries up. Then it is honey!`,
                { cap: 'A worker bee covered in yellow pollen as it visits a flower.' },
                { h: 'Why Bees Matter' },
                `As bees visit flowers, yellow dust called pollen sticks to their fuzzy bodies. When they fly to the next flower, some pollen rubs off. This helps the plant make seeds and fruit. Apples, blueberries, and pumpkins all need bees or other insects to carry pollen.`,
            ],
            qs: [
                ['mc', 'Under which heading would you look to find out how bees help farmers grow apples?', 'Why Bees Matter', ['Life in the Hive', 'From Flower to Honey'], 'Which heading is about how bees help plants?', 'The section “Why Bees Matter” explains that bees carry pollen that helps apples and other fruits grow.'],
                ['mc', 'Which bees lay the eggs in a hive?', 'the queen', ['the worker bees', 'the drones', 'the guard bees'], 'Look under “Life in the Hive.”', 'Paragraph 1 says the queen lays eggs, sometimes over 1,000 a day.'],
                ['mc', 'What does the caption tell you that the picture would show?', 'a worker bee covered in pollen visiting a flower', ['a queen bee laying eggs', 'a beekeeper opening a hive', 'honey dripping from a jar'], 'Read the line that begins “Caption.”', 'A caption explains a picture. This one says the picture shows a worker bee covered in yellow pollen at a flower.'],
                ['tfd', 'All worker bees are female.', 'True', 'Reread paragraph 2.', 'Paragraph 2 says, “Workers are all female.”'],
                ['tfd', 'A honeybee can fly about 15 miles an hour.', "Doesn't say", 'Does the article tell how fast bees fly?', 'Bee speed is never mentioned in the article, so the answer is “Doesn’t say,” even if you have heard it somewhere else.'],
                ['open', 'How does nectar become honey? Use details from the text and tell the steps in order.', 'Worker bees sip nectar from flowers and carry it home in their honey stomachs. Then they pass it to one another and fan it with their wings until most of the water dries up. Then it is honey.', ['I used details from paragraph 3.', 'I told the steps in order.'], 'Look under the heading “From Flower to Honey.”', 'The steps are: sip nectar, carry it home, pass it around, fan it until the water dries up.'],
            ],
        },
        {
            title: 'From Caterpillar to Butterfly',
            parts: [
                `A monarch butterfly changes its body completely as it grows. This change is called <b>metamorphosis</b> (met-uh-MOR-fuh-sis). It happens in four stages.`,
                { h: 'Stage 1: The Egg' },
                `A female monarch lays tiny eggs on milkweed leaves. Each egg is about the size of a pinhead. After about four days, a caterpillar hatches.`,
                { h: 'Stage 2: The Caterpillar' },
                `The caterpillar, or larva, has one main job: to eat. It munches milkweed leaves day and night. In two weeks it grows about 2,000 times bigger than when it hatched! It sheds its skin five times as it grows.`,
                { h: 'Stage 3: The Chrysalis' },
                `Next, the caterpillar hangs upside down and forms a hard green case called a chrysalis. Inside, its body is changing into a butterfly. This takes about ten days.`,
                { h: 'Stage 4: The Butterfly' },
                `Finally, the chrysalis splits open and an adult monarch climbs out. Its wings are wet and crumpled at first. After a few hours, the wings are dry and strong, and the butterfly flies away to find flowers.`,
                { box: '<b>Glossary</b> — <b>larva</b>: the young, worm-like stage of an insect. <b>chrysalis</b>: the hard case a caterpillar forms before it becomes a butterfly.' },
            ],
            qs: [
                ['mc', 'Under which heading would you read about the green case that forms around the caterpillar?', 'Stage 3: The Chrysalis', ['Stage 1: The Egg', 'Stage 2: The Caterpillar', 'Stage 4: The Butterfly'], 'Which stage is about the hard case?', 'The section “Stage 3: The Chrysalis” describes the hard green case.'],
                ['mc', 'Where should you look to quickly find what <i>larva</i> means?', 'the glossary box', ['the title', 'the heading for Stage 4', 'paragraph 1'], 'Which text feature lists word meanings?', 'A glossary gives the meanings of important words. This one defines larva and chrysalis.'],
                ['mc', 'What does a monarch caterpillar eat?', 'milkweed leaves', ['flower nectar', 'other caterpillars', 'apple leaves'], 'Look under “Stage 2.”', 'Paragraph 3 says it munches milkweed leaves day and night.'],
                ['tfd', 'A caterpillar sheds its skin five times.', 'True', 'Reread the Stage 2 section.', 'Paragraph 3 says it sheds its skin five times as it grows.'],
                ['tfd', 'The chrysalis stage lasts about four days.', 'False', 'Check the number of days under Stage 3.', 'Stage 3 takes about ten days. Four days is how long the egg takes to hatch.'],
                ['para', 'Which paragraph tells what a butterfly’s wings look like when it first comes out? Write the number.', 5, 'Look in the last stage.', 'Paragraph 5 says the wings are wet and crumpled at first.'],
                ['open', 'Why do you think the author used headings like “Stage 1” and “Stage 2”? Explain.', 'The headings show the steps in order, so a reader can follow the four stages and find each one quickly.', ['I explained that the headings show the order of the stages.', 'I said how headings help a reader.'], 'Think about what the numbers in the headings show.', 'Numbered headings help readers follow the stages in order and find a stage quickly.'],
            ],
        },
        {
            title: 'Our Changing Moon',
            parts: [
                `Have you noticed that the moon seems to change shape? One night it looks like a round silver plate. A week later, it looks like half a cookie. The moon is not really changing. What changes is how much of its sunny side we can see.`,
                { h: 'The Moon Has No Light of Its Own' },
                `The moon does not make light. It shines because sunlight bounces off it, the way light bounces off a mirror. One half of the moon is always lit by the sun, and the other half is dark.`,
                { h: 'The Phases of the Moon' },
                `The moon travels around Earth about once a month. As it moves, we see different amounts of its lit half. These shapes are called <b>phases</b>. At a new moon, the lit side faces away from us, so we see almost nothing. At a full moon, we see the whole lit side. It takes about 29 and a half days to go from one new moon to the next.`,
                { box: '<b>Moon Phases in Order:</b> new moon → crescent → first quarter → gibbous → full moon → gibbous → last quarter → crescent → new moon' },
                { h: 'Watching the Moon Yourself' },
                `You can track the phases with a moon journal. Each clear night, draw what the moon looks like and write the date. After a month, you will see the whole pattern repeat.`,
            ],
            qs: [
                ['mc', 'Under which heading would you look to find out why the moon shines?', 'The Moon Has No Light of Its Own', ['The Phases of the Moon', 'Watching the Moon Yourself'], 'Which heading is about the moon’s light?', 'That section explains that sunlight bounces off the moon.'],
                ['mc', 'Which text feature lists the moon phases in order?', 'the box after paragraph 3', ['the title', 'the first heading', 'paragraph 4'], 'Look for the part that uses arrows.', 'The fact box shows the phases in order with arrows.'],
                ['mc', 'How long does it take to go from one new moon to the next?', 'about 29 and a half days', ['about 7 days', 'about one year', 'about 24 hours'], 'Look under “The Phases of the Moon.”', 'Paragraph 3 says it takes about 29 and a half days to go from one new moon to the next.'],
                ['tfd', 'The moon makes its own light.', 'False', 'Read the second heading carefully.', 'The text says the moon does not make light; sunlight bounces off it.'],
                ['tfd', 'It is easier to see the moon in summer than in winter.', "Doesn't say", 'Does the article talk about seasons at all?', 'Seasons are never mentioned, so the article does not say.'],
                ['mc', 'What does the author suggest you do to see the pattern yourself?', 'keep a moon journal for a month', ['visit a planetarium', 'look through a telescope once', 'read a book about the sun'], 'Look under the last heading.', 'Paragraph 4 says to draw the moon each clear night in a moon journal.'],
                ['open', 'In your own words, why does the moon seem to change shape? Use details from the text.', 'The moon does not really change. As it travels around Earth, we see different amounts of the half that is lit by the sun. Those shapes are the phases.', ['I said the moon does not really change shape.', 'I explained that we see different amounts of the lit side.'], 'Reread paragraphs 1 and 3.', 'We see different amounts of the moon’s sunlit half as it travels around Earth.'],
            ],
        },
        {
            title: 'Penguins: Birds That Swim',
            parts: [
                `Penguins are birds, but they cannot fly. Instead, they are amazing swimmers. Their wings work like flippers, pushing them through the water as fast as a person can ride a bike.`,
                { h: 'Built for the Water' },
                `A penguin’s body is shaped like a torpedo, smooth and pointed at both ends. This shape helps it slide through the water easily. Its feathers are short and packed tightly, and a layer of fat under the skin keeps it warm in icy seas.`,
                { h: 'Where Penguins Live' },
                `Many people think all penguins live near the South Pole, but that is not true. Some live on rocky beaches in South Africa, Australia, and South America. One kind, the Galápagos penguin, lives near the equator, where the weather is warm!`,
                { cap: 'Emperor penguins huddle together to stay warm during an Antarctic storm.' },
                { h: 'Penguin Families' },
                `Penguin parents take turns caring for their egg or chick. Emperor penguin fathers hold the egg on their feet under a warm fold of skin for about two months while the mothers hunt at sea.`,
            ],
            qs: [
                ['mc', 'Under which heading would you find out why penguins are good swimmers?', 'Built for the Water', ['Where Penguins Live', 'Penguin Families'], 'Which heading is about a penguin’s body?', 'That section describes the torpedo shape, tight feathers and fat that help penguins swim.'],
                ['mc', 'Where does the Galápagos penguin live?', 'near the equator', ['at the South Pole', 'in South Africa', 'in Australia'], 'Look under “Where Penguins Live.”', 'Paragraph 3 says the Galápagos penguin lives near the equator.'],
                ['mc', 'According to the caption, why do emperor penguins huddle together?', 'to stay warm during a storm', ['to hide from enemies', 'to teach their chicks to swim', 'to find food'], 'Read the caption line.', 'The caption says they huddle to stay warm during an Antarctic storm.'],
                ['tfd', 'All penguins live near the South Pole.', 'False', 'Reread paragraph 3.', 'Paragraph 3 says that is not true — some live in warm places, even near the equator.'],
                ['tfd', 'Emperor penguin fathers keep the egg warm on their feet.', 'True', 'Look under “Penguin Families.”', 'Paragraph 4 says fathers hold the egg on their feet under a fold of skin.'],
                ['tfd', 'Penguins can live for more than 20 years.', "Doesn't say", 'Does the article mention how long penguins live?', 'The article does not tell how long penguins live.'],
                ['open', 'Name two body features that help penguins live in the water. Use the text.', 'Their bodies are shaped like a torpedo, which helps them slide through the water, and a layer of fat keeps them warm in icy seas.', ['I named two features from the text.', 'I said how each one helps.'], 'Look under “Built for the Water.”', 'Torpedo shape, flipper wings, tight feathers, and a fat layer all help penguins in the water.'],
            ],
        },
        {
            title: 'Volcanoes: Mountains of Fire',
            parts: [
                `Deep under our feet, Earth is very hot — so hot that some rock melts. This melted rock is called <b>magma</b>. A volcano is an opening in Earth’s surface where magma can escape.`,
                { h: 'How a Volcano Erupts' },
                `Magma is lighter than the solid rock around it, so it slowly rises. It collects in a space called a magma chamber. When enough pressure builds up, the magma bursts out through the opening. Once magma reaches the surface, it is called <b>lava</b>.`,
                { h: 'How Volcanoes Grow' },
                `When lava cools, it hardens into new rock. Each eruption adds another layer. Over thousands of years, these layers can build a mountain. Some of the islands of Hawaii are actually the tops of giant volcanoes that rise from the ocean floor.`,
                { box: '<b>Diagram labels:</b> magma chamber (bottom) · vent (the tube in the middle) · crater (the bowl at the top) · lava flow (down the side)' },
                { h: 'Staying Safe' },
                `Scientists called volcanologists study volcanoes to keep people safe. They measure small earthquakes and gases. These clues can warn people that an eruption may be coming.`,
            ],
            qs: [
                ['mc', 'Under which heading would you look to learn how the Hawaiian islands formed?', 'How Volcanoes Grow', ['How a Volcano Erupts', 'Staying Safe'], 'Which section talks about layers building mountains and islands?', 'Paragraph 3, under “How Volcanoes Grow,” explains that the Hawaiian islands are tops of volcanoes.'],
                ['mc', 'What is the difference between magma and lava?', 'Magma is under the ground; lava has reached the surface.', ['Magma is cold; lava is hot.', 'Magma is rock; lava is water.', 'They are found in different countries.'], 'Find the bold words and read the sentences around them.', 'Melted rock underground is magma; once it reaches the surface it is called lava (paragraph 2).'],
                ['mc', 'According to the diagram labels, what is the bowl at the top of a volcano called?', 'the crater', ['the vent', 'the magma chamber', 'the lava flow'], 'Read the box of diagram labels.', 'The labels say the crater is the bowl at the top.'],
                ['tfd', 'Each eruption adds a new layer of rock to a volcano.', 'True', 'Look under “How Volcanoes Grow.”', 'Paragraph 3 says each eruption adds another layer.'],
                ['tfd', 'There are about 1,500 active volcanoes on Earth.', "Doesn't say", 'Does the article give a count of volcanoes?', 'No number of volcanoes is given in the article.'],
                ['mc', 'Who studies volcanoes to keep people safe?', 'volcanologists', ['astronauts', 'firefighters', 'farmers'], 'Look under “Staying Safe.”', 'Paragraph 4 names volcanologists.'],
                ['open', 'What clues do scientists use to warn that an eruption may be coming? Answer with details from the text.', 'They measure small earthquakes and gases. Changes in these can warn people that an eruption may be coming.', ['I named both clues from paragraph 4.', 'I wrote a complete sentence.'], 'Reread the last section.', 'Paragraph 4 names small earthquakes and gases.'],
            ],
        },
        {
            title: 'Where Does Your Can Go?',
            parts: [
                `You finish a can of juice and drop it into the blue recycling bin. That is not the end of the story. It is the beginning of a trip that can turn your can into a brand-new can in as little as 60 days!`,
                { h: 'Step 1: Collecting and Sorting' },
                `A truck picks up the recycling and takes it to a sorting center. There, machines and workers separate paper, plastic, glass, and metal. A giant magnet pulls out steel cans. Aluminum cans are not magnetic, so a different machine pushes them aside.`,
                { h: 'Step 2: Melting' },
                `The aluminum cans are crushed into big blocks and shipped to a factory. There they are shredded and melted in a huge furnace. The hot liquid metal is poured into long bars.`,
                { h: 'Step 3: A New Can' },
                `The bars are rolled into thin sheets, and the sheets are cut and shaped into new cans. The cans are filled, sent to stores, and soon someone buys one — maybe you!`,
                { box: '<b>Fast Fact:</b> Making a can from recycled aluminum uses much less energy than making one from brand-new metal dug from the ground.' },
            ],
            qs: [
                ['mc', 'Under which heading would you read about the giant magnet?', 'Step 1: Collecting and Sorting', ['Step 2: Melting', 'Step 3: A New Can'], 'What does the magnet do?', 'The magnet sorts steel cans, so it is under “Collecting and Sorting.”'],
                ['mc', 'Why does the sorting center need a different machine for aluminum cans?', 'Aluminum is not magnetic.', ['Aluminum cans are too heavy.', 'Aluminum cans are made of glass.', 'Aluminum cans are too small to see.'], 'Reread the end of paragraph 2.', 'The text says aluminum cans are not magnetic, so the magnet cannot pull them out.'],
                ['mc', 'What does the Fast Fact box tell you?', 'Recycled aluminum saves energy.', ['Cans should be thrown in the trash.', 'Aluminum is mined in many countries.', 'Glass is better than aluminum.'], 'Read the box at the end.', 'The fact box says making cans from recycled aluminum uses much less energy.'],
                ['tfd', 'A recycled can may become a new can in about 60 days.', 'True', 'Check paragraph 1.', 'Paragraph 1 says this can happen in as little as 60 days.'],
                ['tfd', 'Workers paint the new cans by hand.', "Doesn't say", 'Does the article say anything about painting cans?', 'Painting is never mentioned, so the article does not say.'],
                ['para', 'Which paragraph tells about the furnace? Write the number.', 3, 'Look in the Melting step.', 'Paragraph 3 says the cans are melted in a huge furnace.'],
                ['open', 'Why do you think the author wrote the steps under headings with numbers? Explain.', 'Numbered headings show the order of the steps, so the reader can follow the can’s trip from the bin to the store.', ['I said the headings show the order.', 'I explained how that helps the reader.'], 'What do the numbers 1, 2, 3 tell a reader?', 'The numbered headings show the order of the can’s trip.'],
            ],
        },
        {
            title: 'The First Bicycles',
            parts: [
                `Today, bicycles are everywhere. But the first bikes looked very different from the ones you ride.`,
                { h: 'A Bike With No Pedals' },
                `In 1817, a German inventor named Karl Drais built a wooden “running machine.” It had two wheels but no pedals. Riders sat on it and pushed along the ground with their feet, like a scooter.`,
                { h: 'Pedals and a Giant Wheel' },
                `In the 1860s, inventors added pedals to the front wheel. Later, some bikes had a gigantic front wheel and a tiny back wheel. The big wheel made them fast, but riders sat so high that a bump could send them flying over the handlebars!`,
                { h: 'The Safety Bicycle' },
                `In 1885, the “safety bicycle” was invented. Its two wheels were the same size, and a chain connected the pedals to the back wheel. It was much easier and safer to ride. The bikes we ride today come from this design.`,
                { box: '<b>Timeline:</b> 1817 — running machine · 1860s — pedals added · 1870s — giant front wheel · 1885 — safety bicycle' },
            ],
            qs: [
                ['mc', 'Under which heading would you read about bikes that were dangerous because riders sat very high?', 'Pedals and a Giant Wheel', ['A Bike With No Pedals', 'The Safety Bicycle'], 'Which bikes had a giant wheel?', 'Paragraph 3 explains that riders on giant-wheel bikes sat so high that a bump could throw them.'],
                ['mc', 'How did people ride Karl Drais’s running machine?', 'by pushing along the ground with their feet', ['by turning pedals', 'by pulling a chain', 'by using a small motor'], 'Read paragraph 2.', 'It had no pedals, so riders pushed with their feet.'],
                ['mc', 'According to the timeline, when was the safety bicycle invented?', '1885', ['1817', 'the 1860s', 'the 1870s'], 'Find the timeline box.', 'The timeline lists 1885 for the safety bicycle.'],
                ['tfd', 'The safety bicycle had two wheels of the same size.', 'True', 'Look under “The Safety Bicycle.”', 'Paragraph 4 says its two wheels were the same size.'],
                ['tfd', 'Karl Drais’s machine was made of metal.', 'False', 'What material does paragraph 2 name?', 'Paragraph 2 says it was a wooden running machine.'],
                ['tfd', 'Karl Drais sold thousands of running machines.', "Doesn't say", 'Does the text say how many he sold?', 'The article never tells how many were sold.'],
                ['open', 'Why was the safety bicycle better than the giant-wheel bike? Use details from the text.', 'The safety bicycle had two wheels the same size and a chain to the back wheel, so riders did not sit up high. It was easier and safer to ride than the giant-wheel bike, where a bump could throw you over the handlebars.', ['I used a detail about the safety bicycle.', 'I compared it with the giant-wheel bike.'], 'Compare paragraphs 3 and 4.', 'Equal wheels and a chain made the safety bicycle lower, easier and safer.'],
            ],
        },
        {
            title: 'Why Your Body Needs Sleep',
            parts: [
                `You spend about one-third of your life asleep. That might sound like a lot of wasted time, but your body is very busy while you sleep.`,
                { h: 'Sleep Helps You Grow' },
                `While you sleep, your body makes a special chemical that helps you grow. It also repairs muscles that worked hard during the day. That is one reason children need more sleep than adults.`,
                { h: 'Sleep Helps You Learn' },
                `Your brain sorts through everything you learned during the day and stores the important parts. Students who sleep well remember spelling words and math facts better the next day.`,
                { h: 'How Much Sleep Do Kids Need?' },
                `Doctors say children ages 6 to 12 need about 9 to 12 hours of sleep each night. To sleep well, turn off screens an hour before bed, keep your room dark and quiet, and go to bed at the same time each night.`,
                { box: '<b>Chart:</b> Ages 3–5: 10–13 hours · Ages 6–12: 9–12 hours · Ages 13–18: 8–10 hours' },
            ],
            qs: [
                ['mc', 'Under which heading would you find tips for falling asleep?', 'How Much Sleep Do Kids Need?', ['Sleep Helps You Grow', 'Sleep Helps You Learn'], 'Which section gives advice?', 'Paragraph 4, under that heading, gives tips: screens off, dark room, same bedtime.'],
                ['mc', 'According to the chart, how much sleep do teenagers ages 13 to 18 need?', '8–10 hours', ['9–12 hours', '10–13 hours', '6–8 hours'], 'Find the right row in the chart.', 'The chart says ages 13–18 need 8–10 hours.'],
                ['mc', 'What does your brain do with what you learned while you sleep?', 'sorts it and stores the important parts', ['forgets all of it', 'turns it into dreams only', 'sends it to your muscles'], 'Look under “Sleep Helps You Learn.”', 'Paragraph 3 says the brain sorts and stores the important parts.'],
                ['tfd', 'Children need more sleep than adults.', 'True', 'Reread paragraph 2.', 'Paragraph 2 says that is one reason children need more sleep than adults.'],
                ['tfd', 'Eating a big snack before bed helps you sleep better.', "Doesn't say", 'Is food mentioned in the tips?', 'The tips are about screens, a dark room and bedtime — food is never mentioned.'],
                ['para', 'Which paragraph explains how sleep helps your muscles? Write the number.', 2, 'Look under “Sleep Helps You Grow.”', 'Paragraph 2 says sleep repairs muscles that worked hard.'],
                ['open', 'Give two reasons from the text that show sleep is not “wasted time.”', 'Sleep is not wasted because your body makes a chemical that helps you grow and repairs your muscles. Also, your brain stores what you learned, so you remember it better the next day.', ['I gave two reasons from the text.', 'Each reason comes from a different part of the article.'], 'Use the two sections that start with “Sleep Helps…”', 'Sleep helps you grow and repair muscles, and it helps you remember what you learned.'],
            ],
        },
        {
            title: 'Up, Up and Away: Hot Air Balloons',
            parts: [
                `A hot air balloon has no engine and no wings, yet it can float high above the treetops. The secret is simple: hot air rises.`,
                { h: 'How a Balloon Flies' },
                `A burner under the balloon shoots a big flame up into the opening. The flame heats the air inside the balloon. Hot air is lighter than the cool air around it, so the balloon rises. To come down, the pilot lets the air inside cool off.`,
                { h: 'Steering With the Wind' },
                `A balloon cannot be steered like a car. It goes wherever the wind blows. But winds often blow in different directions at different heights. A pilot can go up or down to find a wind blowing the right way.`,
                { cap: 'Dozens of colorful balloons rise over a field at a balloon festival.' },
                { h: 'The First Passengers' },
                `In 1783, two brothers in France, Joseph and Étienne Montgolfier, sent up the first hot air balloon with passengers. The riders were a sheep, a duck, and a rooster! They landed safely after about eight minutes. A few months later, two men made the first balloon flight with people on board.`,
            ],
            qs: [
                ['mc', 'Under which heading would you read about the very first balloon riders?', 'The First Passengers', ['How a Balloon Flies', 'Steering With the Wind'], 'Who were the first riders, and which heading is about them?', 'The section “The First Passengers” tells about the sheep, duck and rooster.'],
                ['mc', 'What makes a hot air balloon rise?', 'The air inside is heated, and hot air is lighter than cool air.', ['A small engine pushes it up.', 'Its wings flap in the wind.', 'It is filled with water.'], 'Look under “How a Balloon Flies.”', 'Paragraph 2 says the flame heats the air, and hot air is lighter, so the balloon rises.'],
                ['mc', 'According to the caption, what would the picture show?', 'many colorful balloons at a festival', ['a pilot lighting the burner', 'a sheep, a duck and a rooster', 'a map of France'], 'Read the caption line.', 'The caption describes dozens of colorful balloons rising at a festival.'],
                ['tfd', 'A pilot can steer a balloon left and right like a car.', 'False', 'Reread paragraph 3.', 'Paragraph 3 says a balloon cannot be steered like a car; it goes where the wind blows.'],
                ['tfd', 'The first animal passengers landed safely.', 'True', 'Look at paragraph 4.', 'Paragraph 4 says they landed safely after about eight minutes.'],
                ['tfd', 'Balloon baskets are made of wicker.', "Doesn't say", 'Does the article mention the basket at all?', 'The basket is never described, so the article does not say.'],
                ['open', 'How can a pilot choose which way a balloon travels? Use details from the text.', 'The pilot cannot steer, but winds blow in different directions at different heights. The pilot goes up or down to find a wind blowing the right way.', ['I used details from paragraph 3.', 'I explained the idea of different winds at different heights.'], 'Look under “Steering With the Wind.”', 'Going up or down lets the pilot catch a wind going the right direction.'],
            ],
        },
        {
            title: 'How a Snowflake Is Made',
            parts: [
                `Every snowflake begins high in a cold cloud. It starts as something too small to see: a speck of dust or pollen floating in the air.`,
                { h: 'A Tiny Start' },
                `When water vapor in the cloud touches the speck, it freezes into a tiny ice crystal. The crystal has six sides, like a hexagon. That is why almost every snowflake has six points or six sides.`,
                { h: 'Growing Arms' },
                `As the crystal falls through the cloud, more water vapor freezes onto it. Arms begin to grow from its six corners. The temperature and wetness of the air change the shape. Some flakes grow long, feathery arms. Others become flat plates or tiny needles.`,
                { h: 'No Two Alike?' },
                `Each snowflake takes its own path through the cloud, so each one grows a little differently. Scientists say it is very unlikely that two large snowflakes have ever been exactly the same.`,
                { box: '<b>Try It:</b> Catch snowflakes on a piece of black paper that has been in the freezer. Look at them with a magnifying glass before they melt.' },
            ],
            qs: [
                ['mc', 'Under which heading would you find out why snowflakes have different shapes?', 'Growing Arms', ['A Tiny Start', 'No Two Alike?'], 'Which section talks about feathery arms, plates and needles?', 'Paragraph 3, under “Growing Arms,” explains how temperature and wetness change the shape.'],
                ['mc', 'What does every snowflake start with?', 'a speck of dust or pollen', ['a raindrop', 'a piece of hail', 'a drop of sea water'], 'Look at paragraph 1.', 'Paragraph 1 says it starts as a speck of dust or pollen.'],
                ['mc', 'Why do most snowflakes have six points?', 'The first ice crystal has six sides.', ['Wind cuts them into six pieces.', 'Six drops of water stick together.', 'They are shaped by the ground.'], 'Read the end of paragraph 2.', 'The crystal has six sides like a hexagon, so arms grow from six corners.'],
                ['mc', 'What does the “Try It” box tell you to do?', 'look at snowflakes on cold black paper with a magnifying glass', ['make paper snowflakes with scissors', 'put snow in the freezer', 'measure how deep the snow is'], 'Read the box at the end.', 'The box suggests catching flakes on frozen black paper and looking with a magnifying glass.'],
                ['tfd', 'Some snowflakes are shaped like tiny needles.', 'True', 'Look under “Growing Arms.”', 'Paragraph 3 says some become flat plates or tiny needles.'],
                ['tfd', 'Snowflakes fall faster than raindrops.', "Doesn't say", 'Does the article compare snow and rain speeds?', 'The speed of falling snow is never mentioned.'],
                ['open', 'Why is it very unlikely that two snowflakes are exactly the same? Use the text.', 'Each snowflake takes its own path through the cloud, and the temperature and wetness are different along each path, so each one grows a little differently.', ['I used details from paragraphs 3 and 4.', 'I explained why each flake is different.'], 'Look under “No Two Alike?”', 'Different paths through the cloud mean different growing conditions for each flake.'],
            ],
        },
        {
            title: 'The Great Wall of China',
            parts: [
                `The Great Wall of China is one of the most famous structures in the world. It is not just one wall. It is many walls built over about 2,000 years, winding across mountains, deserts, and grasslands in northern China.`,
                { h: 'Why It Was Built' },
                `Long ago, groups of riders from the north sometimes attacked Chinese towns. Emperors ordered walls to be built to keep the attackers out. Soldiers lived in watchtowers along the wall and looked for danger.`,
                { h: 'Sending Signals' },
                `If guards saw enemies coming, they lit fires on top of the towers. In the daytime, they made smoke. The next tower would see the signal and light its own fire. In this way, a warning could travel hundreds of miles in just a few hours.`,
                { h: 'Building the Wall' },
                `Millions of workers built the wall. Early sections were made of packed dirt and stones. Later, workers used bricks. Some builders used a sticky rice mixture in the mortar to hold the bricks together. Many parts are still standing today.`,
                { box: '<b>Fast Facts:</b> All its sections added together stretch more than 13,000 miles. Most sections people visit today were built about 500 years ago.' },
            ],
            qs: [
                ['mc', 'Under which heading would you find out how guards warned each other?', 'Sending Signals', ['Why It Was Built', 'Building the Wall'], 'Which section is about fire and smoke?', 'Paragraph 3, under “Sending Signals,” explains the fire-and-smoke warnings.'],
                ['mc', 'Why did emperors order the walls to be built?', 'to keep attackers from the north out', ['to keep animals on farms', 'to make a road for traders', 'to stop floods'], 'Look under “Why It Was Built.”', 'Paragraph 2 says the walls were built to keep attackers out.'],
                ['mc', 'According to the Fast Facts box, how long are all the sections added together?', 'more than 13,000 miles', ['about 500 miles', 'about 2,000 miles', 'exactly 100 miles'], 'Find the number in the box.', 'The box says all the sections add up to more than 13,000 miles.'],
                ['tfd', 'The Great Wall is one single wall built in one year.', 'False', 'Reread paragraph 1.', 'Paragraph 1 says it is many walls built over about 2,000 years.'],
                ['tfd', 'Some builders put sticky rice in the mortar.', 'True', 'Look under “Building the Wall.”', 'Paragraph 4 says some builders used a sticky rice mixture in the mortar.'],
                ['tfd', 'Tourists must pay to walk on the wall.', "Doesn't say", 'Does the article talk about tickets or visiting rules?', 'The article never mentions paying to visit.'],
                ['open', 'Explain how a warning could travel hundreds of miles in a few hours. Tell the steps in order.', 'Guards who saw enemies lit a fire (or made smoke in the daytime). The next tower saw it and lit its own fire. Tower after tower did the same, so the warning moved quickly down the wall.', ['I used details from paragraph 3.', 'I told the steps in order.'], 'Look under “Sending Signals.”', 'Each tower passed the signal to the next one, like a relay.'],
            ],
        },
        {
            title: 'Owls: Silent Hunters of the Night',
            parts: [
                `On a quiet night, a mouse scurries through the grass. It never hears the owl swooping down from above. Owls are some of the best hunters in the bird world, and most of them hunt in the dark.`,
                { h: 'Super Senses' },
                `An owl’s huge eyes gather light, so it can see when it is very dark. Its eyes cannot move, so an owl turns its whole head instead — up to about three-quarters of the way around! Many owls also have amazing hearing. Their ears are placed at slightly different heights, which helps them find exactly where a sound is coming from.`,
                { h: 'Flying Without a Sound' },
                `Most birds make a whooshing sound when they flap. Owls do not. The front edges of their wing feathers are shaped like a soft comb, and their feathers are covered in velvety fuzz. These features break up the air and quiet the sound.`,
                { cap: 'A barn owl spreads its pale wings as it glides over a field at dusk.' },
                { h: 'What Owls Eat' },
                `Owls eat mice, voles, insects, and even fish. They often swallow small prey whole. Later, they cough up a pellet of the bones and fur they could not digest. Scientists study these pellets to learn what owls eat.`,
            ],
            qs: [
                ['mc', 'Under which heading would you learn why owls fly so quietly?', 'Flying Without a Sound', ['Super Senses', 'What Owls Eat'], 'Which heading names the idea of silence?', 'Paragraph 3, under “Flying Without a Sound,” explains the comb-like feathers and fuzz.'],
                ['mc', 'Why does an owl turn its whole head?', 'Its eyes cannot move.', ['Its neck is very short.', 'It is trying to hear better.', 'It wants to scare enemies.'], 'Look under “Super Senses.”', 'Paragraph 2 says its eyes cannot move, so it turns its head instead.'],
                ['mc', 'According to the caption, what kind of owl would the picture show?', 'a barn owl', ['a snowy owl', 'a great horned owl', 'a baby owl in a nest'], 'Read the caption.', 'The caption names a barn owl gliding over a field.'],
                ['tfd', 'Scientists study owl pellets to learn what owls eat.', 'True', 'Look under “What Owls Eat.”', 'Paragraph 4 says so in the last sentence.'],
                ['tfd', 'An owl can turn its head all the way around in a full circle.', 'False', 'How far does paragraph 2 say an owl can turn?', 'The text says up to about three-quarters of the way around — not a full circle.'],
                ['tfd', 'Owls live for about ten years.', "Doesn't say", 'Does the article give an owl’s life span?', 'How long owls live is never mentioned.'],
                ['open', 'Name two features that help owls hunt in the dark. Use details from the text.', 'Owls have huge eyes that gather light so they can see in the dark. Their ears are at different heights, which helps them find exactly where a sound comes from.', ['I named two features from the text.', 'I explained how each helps.'], 'Look under “Super Senses” and “Flying Without a Sound.”', 'Big light-gathering eyes, sharp hearing and silent wings all help.'],
            ],
        },
    ];

    // ── 5W + H sentence bank: {Tag:words|question the words answer} ──────
    const QW = [
        '{When:On Friday morning|When did the third graders plant tomato seeds?}, {Who:the third graders|Who planted tomato seeds in the school garden?} planted tomato seeds {Where:in the school garden|Where did the third graders plant tomato seeds?} {Why:so they could make salsa in June|Why did the third graders plant tomato seeds?}.',
        '{Who:Coach Ramirez|Who blew a whistle at the end of practice?} blew her whistle {How:three times, loud and sharp|How did Coach Ramirez blow her whistle?} {When:at the end of practice|When did Coach Ramirez blow her whistle?}.',
        '{Who:My cousin Nadia|Who found a tiny silver key?} found {What:a tiny silver key|What did Nadia find under the porch steps?} {Where:under the porch steps|Where did Nadia find the key?}.',
        '{When:After lunch|When did Mr. Okafor read to the class?}, {Who:Mr. Okafor|Who read the class a chapter?} read the class {What:a chapter about a lost dragon|What did Mr. Okafor read to the class?}.',
        '{Who:The firefighters|Who rescued the kitten?} rescued the kitten {How:by climbing a tall ladder|How did the firefighters rescue the kitten?} {Where:in Mrs. Lee’s backyard|Where did the firefighters rescue the kitten?}.',
        '{Who:Grandpa|Who waters the roses every evening?} waters his roses {When:every evening|When does Grandpa water his roses?} {Why:because the summer has been very dry|Why does Grandpa water his roses?}.',
        '{Where:At the science fair|Where did Leo and Ava show their model volcano?}, {Who:Leo and Ava|Who showed a model volcano?} showed {What:a model volcano|What did Leo and Ava show?} that really erupted.',
        '{Who:Dad|Who carried the groceries in cloth bags?} carried the groceries {How:carefully, one bag at a time|How did Dad carry the groceries?} {Why:so the eggs would not break|Why did Dad carry the groceries carefully?}.',
        '{When:In 1969|When did astronauts first walk on the moon?}, {Who:two astronauts|Who walked on the moon in 1969?} walked {Where:on the moon|Where did the astronauts walk?}.',
        '{Who:Ms. Patel|Who closed the windows?} closed the windows {When:at noon|When did Ms. Patel close the windows?} {Why:because a storm was coming|Why did Ms. Patel close the windows?}.',
        '{Who:The students|Who cleaned the beach on Earth Day?} cleaned the beach {How:by working in teams of two|How did the students clean the beach?} {When:on Earth Day|When did the students clean the beach?}.',
        '{When:Every summer|When does my family drive to Aunt June’s farm?}, {Who:my family|Who drives to Aunt June’s farm?} drives {Where:to Aunt June’s farm|Where does my family drive every summer?} {Why:to help pick peaches|Why does my family drive to the farm?}.',
        '{Who:Kenji|Who finished the puzzle?} finished the puzzle {How:by sorting the edge pieces first|How did Kenji finish the puzzle?} {When:on a rainy Sunday|When did Kenji finish the puzzle?}.',
        '{Who:The librarian|Who hid paper stars in the books?} hid {What:paper stars|What did the librarian hide?} {Where:inside ten library books|Where did the librarian hide the stars?}.',
        '{When:Before the game|When did the players stretch?}, {Who:the players|Who stretched before the game?} stretched {Why:so they would not pull a muscle|Why did the players stretch?}.',
        '{Who:Sofia|Who wrote a thank-you note?} wrote {What:a thank-you note|What did Sofia write?} {When:the day after her party|When did Sofia write the note?}.',
        '{Who:The baker|Who woke up at four o’clock?} woke up {When:at four o’clock|When did the baker wake up?} {Why:to make fresh bread for the morning|Why did the baker wake up so early?}.',
        '{Where:Deep in the rain forest|Where did scientists count frogs?}, {Who:scientists|Who counted frogs in the rain forest?} counted frogs {How:by listening for their calls|How did the scientists count the frogs?}.',
        '{Who:Our neighbor|Who fixed the fence?} fixed the fence {How:by replacing the broken boards|How did our neighbor fix the fence?} {When:on Sunday afternoon|When did our neighbor fix the fence?}.',
        '{Who:Jamal|Who brought an umbrella?} brought {What:an umbrella|What did Jamal bring?} {Why:because the sky looked dark and gray|Why did Jamal bring an umbrella?}.',
        '{When:Last winter|When did Mia’s class build a snow fort?}, {Who:Mia’s class|Who built a snow fort?} built {What:a snow fort|What did Mia’s class build?} {Where:behind the gym|Where did Mia’s class build the snow fort?}.',
        '{Who:The bus driver|Who waited at the corner?} waited {How:patiently|How did the bus driver wait?} {Where:at the corner|Where did the bus driver wait?} {Why:because Ella was running late|Why did the bus driver wait?}.',
        '{Who:Aunt Gloria|Who taught us a card game?} taught us {What:a card game from Mexico|What did Aunt Gloria teach us?} {When:during the long car ride|When did Aunt Gloria teach us the game?}.',
        '{Where:In the hallway|Where did Ben find a lost mitten?}, {Who:Ben|Who found a lost mitten?} found {What:a lost purple mitten|What did Ben find in the hallway?} {When:after recess|When did Ben find the mitten?}.',
    ];
    const TAGS = ['Who', 'What', 'When', 'Where', 'Why', 'How'];
    const TAGWHY = { Who: 'a person or people', What: 'a thing', When: 'a time', Where: 'a place', Why: 'a reason', How: 'the way something was done' };
    const qwParts = s => [...s.matchAll(/\{(\w+):([^|}]+)\|([^}]+)\}/g)].map(m => ({ tag: m[1], words: m[2], question: m[3] }));
    const qwShow = (s, k) => {
        let i = 0;
        return s.replace(/\{(\w+):([^|}]+)\|[^}]+\}/g, (_, t, w) => (i++ === k ? `<u><b>${w}</b></u>` : w));
    };
    const QW_ITEMS = [];
    QW.forEach(s => qwParts(s).forEach((p, k) => QW_ITEMS.push({ s, k, ...p })));
    /** Pick a question word first, so Who (in every sentence) does not crowd out the others. */
    const pickQW = rng => { const t = rng.pick(TAGS); return rng.pick(QW_ITEMS.filter(x => x.tag === t)); };

    // ── True / False / Doesn't say: short texts with three statements each ──
    const TFD_BANK = [
        ['The school garden has six raised beds. Each class takes care of one bed. The second graders grow carrots and peas.', [['The garden has six raised beds.', 'True', 'The first sentence says six raised beds.'], ['The second graders grow tomatoes.', 'False', 'The text says the second graders grow carrots and peas, not tomatoes.'], ['The garden is watered every morning.', "Doesn't say", 'The text never says when the garden is watered.']]],
        ['Owen’s dog, Biscuit, is afraid of thunder. During storms, she hides under Owen’s bed. Owen sits with her and reads aloud until the storm passes.', [['Biscuit hides under the bed during storms.', 'True', 'The second sentence says so.'], ['Biscuit likes thunder.', 'False', 'The text says she is afraid of thunder.'], ['Biscuit is three years old.', "Doesn't say", 'The text never gives Biscuit’s age.']]],
        ['Lake Superior is the largest of the five Great Lakes. It is so big that it has waves like an ocean. Its water is very cold, even in summer.', [['Lake Superior is the largest Great Lake.', 'True', 'The first sentence says it is the largest.'], ['Lake Superior’s water is warm in summer.', 'False', 'The text says the water is very cold, even in summer.'], ['Lake Superior has many islands.', "Doesn't say", 'Islands are not mentioned.']]],
        ['Rita saved her allowance for ten weeks. She bought a used guitar at a yard sale. Her uncle showed her three chords that night.', [['Rita bought her guitar at a yard sale.', 'True', 'The text says she bought it at a yard sale.'], ['Rita’s guitar was brand new.', 'False', 'The text says it was a used guitar.'], ['Rita’s uncle plays in a band.', "Doesn't say", 'The text says her uncle showed her chords, but not that he plays in a band.']]],
        ['Cheetahs are the fastest land animals. They can run about 70 miles an hour, but only for a short time. After a sprint, a cheetah must rest.', [['Cheetahs must rest after a sprint.', 'True', 'The last sentence says so.'], ['Cheetahs can run at top speed all day.', 'False', 'The text says only for a short time.'], ['Cheetahs live in Africa.', "Doesn't say", 'Where cheetahs live is not mentioned in this text — even if it is true in real life.']]],
        ['The town library opens at nine o’clock on Saturdays. Story time starts at ten. After story time, children can make a craft.', [['Story time starts at ten o’clock.', 'True', 'The second sentence gives the time.'], ['The craft comes before story time.', 'False', 'The text says the craft is after story time.'], ['The library is closed on Sundays.', "Doesn't say", 'Sundays are not mentioned.']]],
        ['Mr. Chen’s class raised money for the animal shelter. They sold lemonade for three days. They gave the shelter $150 and a box of old towels.', [['The class gave the shelter some towels.', 'True', 'The last sentence mentions a box of old towels.'], ['The class sold cookies.', 'False', 'They sold lemonade, not cookies.'], ['The class adopted a cat from the shelter.', "Doesn't say", 'Adopting a pet is never mentioned.']]],
        ['A spider is not an insect. Insects have six legs, but spiders have eight. Spiders also have only two body parts instead of three.', [['Spiders have eight legs.', 'True', 'The text says spiders have eight legs.'], ['Spiders are insects.', 'False', 'The first sentence says a spider is not an insect.'], ['Most spiders are harmless to people.', "Doesn't say", 'The text does not talk about whether spiders are harmful.']]],
        ['Zara and her grandmother make dumplings every New Year. Grandma rolls the dough, and Zara fills each circle. Last year they made eighty dumplings.', [['Grandma rolls the dough.', 'True', 'The second sentence says so.'], ['Zara and Grandma made fifty dumplings last year.', 'False', 'They made eighty, not fifty.'], ['The dumplings are filled with pork.', "Doesn't say", 'The text never says what the filling is.']]],
        ['The Wright brothers flew the first powered airplane in 1903. The flight lasted only 12 seconds. It took place on a windy beach in North Carolina.', [['The first flight lasted 12 seconds.', 'True', 'The second sentence says 12 seconds.'], ['The first flight was in California.', 'False', 'It was in North Carolina.'], ['Many people watched the first flight.', "Doesn't say", 'The text does not say how many people watched.']]],
        ['Noah forgot his lunch on Tuesday. His friend Eli shared half of his sandwich. On Wednesday, Noah brought Eli an extra apple to say thanks.', [['Eli shared half of his sandwich.', 'True', 'The second sentence says so.'], ['Noah forgot his lunch on Wednesday.', 'False', 'He forgot it on Tuesday.'], ['Eli does not like apples.', "Doesn't say", 'The text does not say whether Eli likes apples.']]],
        ['Sea otters spend almost their whole lives in the water. They float on their backs and use rocks to crack open shellfish on their bellies. When they sleep, they sometimes hold paws so they do not drift apart.', [['Sea otters use rocks to crack shellfish.', 'True', 'The second sentence says so.'], ['Sea otters spend most of their time on land.', 'False', 'The first sentence says they spend almost their whole lives in the water.'], ['Sea otters can hold their breath for five minutes.', "Doesn't say", 'Holding breath is never mentioned.']]],
        ['Mateo’s soccer team practices on Tuesdays and Thursdays. Their coach is Ms. Kim. This season the team won six games and lost two.', [['The team practices two days a week.', 'True', 'Tuesdays and Thursdays are two days.'], ['The team lost six games this season.', 'False', 'The text says they won six and lost two.'], ['Mateo is the team’s goalie.', "Doesn't say", 'The text never says what position Mateo plays.']]],
        ['A camel’s hump does not hold water. It stores fat. When food is hard to find, the camel’s body can use that fat for energy.', [['A camel’s hump stores fat.', 'True', 'The second sentence says it stores fat.'], ['A camel’s hump is full of water.', 'False', 'The first sentence says the hump does not hold water.'], ['Camels can carry heavy loads.', "Doesn't say", 'Carrying loads is not mentioned in this text — even if it is true in real life.']]],
        ['Lily planted a bean seed in a paper cup. She put the cup on a sunny windowsill and watered it every other day. After eight days, a tiny green sprout appeared.', [['Lily’s sprout appeared after eight days.', 'True', 'The last sentence says “after eight days.”'], ['Lily watered the seed three times a day.', 'False', 'She watered it every other day.'], ['Lily planted the seed for a science project.', "Doesn't say", 'The text never says why she planted it.']]],
        ['The Statue of Liberty was a gift from France to the United States. It stands on an island in New York Harbor. Her torch is held high in her right hand.', [['The statue was a gift from France.', 'True', 'The first sentence says so.'], ['The statue holds her torch in her left hand.', 'False', 'The text says the torch is in her right hand.'], ['The statue is made of gold.', "Doesn't say", 'The text never says what the statue is made of.']]],
        ['Every Friday, Ms. Okoro’s class has “Book Swap.” Each student brings a book from home and trades it for a different one. The books go back home on Monday.', [['Book Swap happens on Fridays.', 'True', 'The first sentence says “Every Friday.”'], ['Students keep the traded books forever.', 'False', 'The text says the books go back home on Monday.'], ['Ms. Okoro’s class has 24 students.', "Doesn't say", 'The text never says how many students are in the class.']]],
        ['Hummingbirds are the only birds that can fly backward. Their wings beat so fast that they make a humming sound. That sound gives the birds their name.', [['Hummingbirds can fly backward.', 'True', 'The first sentence says so.'], ['Hummingbirds got their name from their bright colors.', 'False', 'The text says the humming sound of their wings gives them their name.'], ['Hummingbirds drink nectar from flowers.', "Doesn't say", 'What hummingbirds eat is not in this text — even if you know it from real life.']]],
        ['Jonah and his dad built a birdhouse out of old fence boards. They painted it blue and hung it on the maple tree. Two weeks later, a pair of wrens moved in.', [['The birdhouse was painted blue.', 'True', 'The second sentence says they painted it blue.'], ['They hung the birdhouse on an oak tree.', 'False', 'They hung it on the maple tree.'], ['The wrens laid four eggs.', "Doesn't say", 'Eggs are never mentioned.']]],
        ['The city pool opens on the first Saturday of June. Swimming lessons start the next Monday. Children under eight must swim with an adult nearby.', [['Swimming lessons start on a Monday.', 'True', 'The second sentence says the next Monday.'], ['The pool opens in July.', 'False', 'It opens on the first Saturday of June.'], ['The pool has a water slide.', "Doesn't say", 'A water slide is never mentioned.']]],
        ['Earthworms have no eyes, but they can sense light through their skin. They tunnel through the soil and eat bits of dead leaves. Their tunnels let air and water reach plant roots.', [['Earthworm tunnels help air reach plant roots.', 'True', 'The last sentence says the tunnels let air and water reach roots.'], ['Earthworms have two small eyes.', 'False', 'The first sentence says earthworms have no eyes.'], ['Earthworms come out when it rains.', "Doesn't say", 'Rain is not mentioned in this text.']]],
    ];
    const TFD_ITEMS = [];
    TFD_BANK.forEach(([text, stmts]) => stmts.forEach(st => TFD_ITEMS.push([text, ...st])));

    // ── Headings: article title + headings + what you would look for ──
    const HEADINGS = [
        ['All About Sharks', ['What Sharks Eat', 'How Sharks Breathe', 'Sharks in Danger', 'Shark Teeth'], [['how sharks get oxygen from the water', 1], ['why some kinds of sharks are disappearing', 2], ['how many teeth a shark may lose in its life', 3], ['whether sharks hunt seals or fish', 0]]],
        ['Planting a Vegetable Garden', ['Choosing a Sunny Spot', 'Getting the Soil Ready', 'Watering and Weeding', 'Picking Your Vegetables'], [['how to tell when a tomato is ripe', 3], ['how to add compost and loosen the dirt', 1], ['how many hours of sunlight a garden needs', 0], ['how often to pull out weeds', 2]]],
        ['The Story of Basketball', ['A Game Invented in a Gym', 'The First Baskets', 'Basketball Around the World', 'Famous Players'], [['why the first “baskets” were real peach baskets', 1], ['which countries play basketball today', 2], ['who invented the game and why', 0], ['which players set records', 3]]],
        ['Life in the Desert', ['Hot Days, Cold Nights', 'Plants That Store Water', 'Desert Animals', 'People of the Desert'], [['how a cactus survives without rain', 1], ['how a camel can go days without drinking', 2], ['why the desert gets chilly after sunset', 0], ['how desert families build homes that stay cool', 3]]],
        ['Your Amazing Skeleton', ['How Many Bones?', 'Joints Help You Move', 'Keeping Bones Strong', 'When a Bone Breaks'], [['how a doctor fixes a broken arm', 3], ['why milk and exercise are good for bones', 2], ['how your knee bends', 1], ['how many bones an adult has', 0]]],
        ['Weather Watchers', ['Reading a Thermometer', 'Measuring Rain', 'Wind Direction', 'Making a Forecast'], [['how a rain gauge works', 1], ['how a weather vane points', 2], ['how scientists predict tomorrow’s weather', 3], ['what degrees mean on a thermometer', 0]]],
        ['Ancient Egypt', ['The Nile River', 'Building the Pyramids', 'Writing With Pictures', 'Everyday Life'], [['what children in Egypt played with', 3], ['how hieroglyphs were written', 2], ['how floods made the land good for farming', 0], ['how workers moved giant stone blocks', 1]]],
        ['Caring for a Puppy', ['Feeding Your Puppy', 'House Training', 'Visiting the Vet', 'Playtime and Exercise'], [['how often a puppy needs shots', 2], ['how to teach a puppy to go potty outside', 1], ['how much food to give a puppy', 0], ['which games help a puppy burn energy', 3]]],
        ['The Rain Forest', ['Layers of the Forest', 'Animals of the Canopy', 'Gifts From the Forest', 'Saving the Rain Forest'], [['which monkeys live high in the treetops', 1], ['how people can protect rain forests', 3], ['which foods and medicines come from rain forests', 2], ['what the forest floor is like', 0]]],
        ['All About Frogs', ['From Egg to Frog', 'How Frogs Catch Food', 'Frog Voices', 'Frogs in Danger'], [['how a tadpole grows legs', 0], ['how a frog uses its sticky tongue', 1], ['why male frogs croak at night', 2], ['why some frog ponds are disappearing', 3]]],
        ['The Olympic Games', ['The First Olympics in Greece', 'Summer and Winter Games', 'Gold, Silver and Bronze', 'Getting Ready to Compete'], [['how athletes train for years before the games', 3], ['which sports are played on snow and ice', 1], ['what prize the second-place winner gets', 2], ['what the ancient Greek runners wore', 0]]],
        ['Exploring Mars', ['The Red Planet', 'Robots on Mars', 'Is There Water?', 'Could People Live There?'], [['why Mars looks red in the night sky', 0], ['what the rovers have driven over and photographed', 1], ['where scientists have found ice', 2], ['what astronauts would need to grow food on Mars', 3]]],
        ['Making Music', ['Instruments You Blow', 'Instruments You Hit', 'Instruments With Strings', 'Writing Music Down'], [['how a drum makes its sound', 1], ['how a trumpet player makes a note', 0], ['how notes are written on a staff', 3], ['why a guitar string makes a higher sound when it is tighter', 2]]],
        ['Trains Then and Now', ['Steam Engines', 'Building the Railroads', 'Electric Trains', 'The Fastest Trains Today'], [['how coal and water made trains move', 0], ['how workers laid tracks across the country', 1], ['which modern trains go over 200 miles an hour', 3], ['how trains run on power from overhead wires', 2]]],
    ];
    const HEAD_ITEMS = [];
    HEADINGS.forEach(([title, heads, qs]) => qs.forEach(([what, k]) => HEAD_ITEMS.push({ title, heads, what, k })));

    // ── Preview: what will this text be about / what kind of text is it? ──
    const PREVIEW = [
        ['Title: <b>How to Make a Paper Airplane</b> · Numbered steps · Diagrams of folds', 'directions that teach you to fold a paper airplane', ['a story about a pilot’s first flight', 'the history of real airplanes', 'a poem about flying'], 'Numbered steps and diagrams of folds go with how-to directions.'],
        ['Title: <b>The Dragon Who Was Afraid of the Dark</b> · First line: “Once upon a time, in a cave on a mountain…”', 'a made-up story about a dragon', ['facts about real lizards', 'directions for building a cave', 'a news report about a mountain'], '“Once upon a time” and a dragon who feels afraid tell you it is a made-up story (fiction).'],
        ['Title: <b>Wild Weather</b> · Headings: Tornadoes, Hurricanes, Blizzards · Photo caption: “A tornado touches down in Kansas.”', 'facts about different kinds of storms', ['a story about a girl who loves rain', 'tips for planning a picnic', 'a poem about sunshine'], 'Headings that name storms and a photo with a real place tell you it gives facts about storms.'],
        ['Title: <b>Ruby’s Big Move</b> · Picture: a girl waving from a moving truck', 'a story about a girl moving to a new home', ['facts about how trucks work', 'a map of a city', 'directions for packing boxes'], 'A character’s name in the title and a picture of her waving from a moving truck point to a story about moving.'],
        ['Title: <b>Ten Amazing Facts About Octopuses</b> · Bold words: <b>tentacle</b>, <b>ink</b>, <b>camouflage</b>', 'true information about octopuses', ['a funny story about an octopus who bakes', 'a recipe for seafood', 'a story about a pirate ship'], '“Facts” in the title and bold science words tell you it is nonfiction about octopuses.'],
        ['Title: <b>Meet Dr. Mae Jemison</b> · Headings: Growing Up in Chicago, Becoming a Doctor, Flying Into Space', 'the true story of a real person’s life', ['a made-up story about aliens', 'directions for building a rocket', 'facts about the city of Chicago only'], 'A real person’s name and headings that follow her life in order show it is a biography.'],
        ['Title: <b>Why the Bear Has a Short Tail</b> · First line: “Long ago, when animals could talk…”', 'an old tale that explains something about an animal', ['a science article about bears', 'a news story about a zoo', 'directions for drawing a bear'], '“Long ago, when animals could talk” and a “why” title tell you it is a folktale that explains something.'],
        ['Title: <b>Our Class Trip to the Aquarium</b> · Written by Room 12 · Photos of students at the shark tank', 'a true report of a class field trip', ['a made-up story about a talking shark', 'a map of the ocean floor', 'a poem about fish'], 'A class wrote it and there are photos of real students, so it reports something that really happened.'],
        ['Title: <b>Snack Attack: Healthy Treats You Can Make</b> · Lists of ingredients · Steps', 'recipes for healthy snacks', ['a story about a hungry monster', 'facts about how teeth grow', 'a schedule for a soccer team'], 'Ingredients and steps are parts of a recipe.'],
        ['Title: <b>Secrets of the Solar System</b> · Diagram: the planets in order from the sun · Glossary', 'facts about the sun and planets', ['a story about a boy who visits Mars', 'tips for taking photos of the moon', 'a poem about stars'], 'A diagram of planets and a glossary are features of an informational text.'],
        ['Title: <b>The Lost Puppy of Maple Street</b> · Chapter 1: “A Strange Noise”', 'a story about finding a lost puppy', ['a list of dog breeds', 'a map of Maple Street', 'directions for training a dog'], 'Chapter titles and a mystery-like title show it is a story.'],
        ['Title: <b>Should Our School Have a Longer Recess?</b> · First line: “I believe every student needs more time to play.”', 'a writer’s opinion about recess', ['a story about a recess game', 'the rules of tag', 'facts about the history of schools'], 'A question title and “I believe” show the writer will give an opinion.'],
        ['Title: <b>Inside a Beehive</b> · Labeled diagram of a hive · Headings: The Queen, The Workers, The Drones', 'facts about how bees live in a hive', ['a story about a bee who wants to be a butterfly', 'a recipe that uses honey', 'a poem about flowers'], 'A labeled diagram and headings about the bees’ jobs point to an informational text.'],
        ['Title: <b>Moonlight Lullaby</b> · Short lines that rhyme · Grouped in stanzas', 'a poem', ['a science article about the moon', 'a how-to for building a telescope', 'a news report'], 'Short rhyming lines in stanzas are what a poem looks like.'],
        ['Title: <b>Volcano Erupts on Island!</b> · Dateline: “June 3” · Quotes from a scientist', 'a news report about a real event', ['a fairy tale about a fire giant', 'directions for a volcano science project', 'a poem about mountains'], 'A headline, a date and quotes from an expert are features of a news article.'],
        ['Title: <b>Max and the Magic Sneakers</b> · Picture: a boy floating above a basketball hoop', 'a fantasy story about a boy with magic shoes', ['facts about how sneakers are made', 'the rules of basketball', 'a biography of a basketball star'], '“Magic” and a boy floating in the air tell you it is a made-up fantasy story.'],
        ['Title: <b>From Seed to Pumpkin</b> · Photos showing each stage · Timeline: May to October', 'how a pumpkin grows over time', ['a story about a pumpkin that talks', 'a recipe for pumpkin pie', 'tips for choosing a costume'], 'Photos of stages and a timeline show the text explains how a pumpkin grows.'],
        ['Title: <b>The Great Sandwich Contest</b> · First line: “Gus had exactly one hour to build the tallest sandwich the world had ever seen.”', 'a funny story about a sandwich contest', ['facts about bread', 'a list of healthy foods', 'directions for making a sandwich'], 'A character named Gus and a silly goal in the first line show it is a funny story.'],
        ['Title: <b>Using a Library Card</b> · Headings: Getting a Card, Finding Books, Checking Out, Returning Books', 'information about how to use the library', ['a mystery that happens in a library', 'a poem about books', 'a story about a lost library book'], 'The headings are steps for using a library card, so it gives information and directions.'],
        ['Title: <b>Harriet Tubman: Brave Conductor</b> · Map of routes north · Dates from 1849 to 1860', 'the true story of Harriet Tubman’s work leading people to freedom', ['a story about a train conductor today', 'directions for reading a train schedule', 'a fairy tale about a brave girl'], 'A real person, a historical map and real dates show it is a biography.'],
        ['Title: <b>Ten Ways to Save Water at Home</b> · Numbered list · Tip boxes', 'tips for using less water', ['a story about a rainstorm', 'facts about ocean animals', 'a poem about a river'], 'A numbered list of ways and tip boxes tell you it gives advice.'],
        ['Title: <b>The Owl Who Could Not Hoot</b> · Picture: a small owl looking sad on a branch', 'a story about an owl with a problem', ['facts about where owls live', 'directions for building a birdhouse', 'a report about nighttime'], 'An owl with a problem and a sad picture point to a made-up story.'],
        ['Title: <b>Glaciers: Rivers of Ice</b> · Bold words: <b>glacier</b>, <b>crevasse</b> · Map of glaciers in Alaska', 'facts about glaciers', ['a story about a polar bear’s trip', 'a recipe for ice pops', 'a poem about winter fun'], 'Bold science words and a real map show it gives facts about glaciers.'],
        ['Title: <b>Grandma’s Quilt</b> · First line: “Every square on Grandma’s quilt had a story, and tonight she would tell me one.”', 'a story about a grandmother and her quilt', ['directions for sewing a quilt', 'facts about cotton farming', 'a news report about a craft fair'], 'A narrator who says “me” and a grandmother telling a story point to fiction.'],
        ['Title: <b>The Mighty Mississippi</b> · Map of the river · Headings: Where It Starts, Riverboats, Animals of the River', 'facts about the Mississippi River', ['a tall tale about a giant fish', 'directions for paddling a canoe', 'a poem about the sea'], 'A map and headings about a real river point to an informational article.'],
        ['Title: <b>Why Do Leaves Change Color?</b> · Diagram of a leaf · Question-and-answer format', 'a science explanation of fall leaves', ['a story about a tree that wants to travel', 'directions for raking leaves', 'a list of fall holidays'], 'A “why” question about nature, a diagram and Q&A format point to a science explanation.'],
        ['Title: <b>How to Plant a Tulip Bulb</b> · Numbered steps · List: “What You Need: trowel, bulb, watering can”', 'directions for planting a tulip bulb', ['a story about a flower who wants to dance', 'facts about the history of the Netherlands', 'a poem about spring rain'], 'A “What You Need” list and numbered steps are parts of how-to directions.'],
        ['Title: <b>The Tortoise Who Wanted to Fly</b> · First line: “Long ago, Tortoise looked up at the birds and sighed.”', 'a made-up tale about a tortoise who wishes he could fly', ['facts about how long tortoises live', 'directions for building a kite', 'a news report about a zoo'], 'A tortoise who wishes and sighs like a person, and “Long ago,” tell you it is a made-up tale.'],
        ['Title: <b>Earthquakes: When the Ground Shakes</b> · Diagram of Earth’s layers · Bold words: <b>fault</b>, <b>plate</b>', 'facts about what causes earthquakes', ['a story about a girl who is afraid of the dark', 'a recipe for layer cake', 'a poem about a calm lake'], 'A diagram of Earth’s layers and bold science words point to an informational text about earthquakes.'],
        ['Title: <b>Kids Clean Up Riverside Park</b> · Dateline: “April 22” · Photo caption: “Fourth graders fill 40 bags of trash.”', 'a news report about a real park cleanup', ['a fairy tale about a magic river', 'directions for planting a tree', 'a poem about a picnic'], 'A headline, a date and a photo of real students are features of a news article.'],
        ['Title: <b>Abuela’s Secret Recipe</b> · Picture: a girl and her grandmother laughing in a kitchen covered in flour', 'a story about a girl cooking with her grandmother', ['facts about how flour is made', 'a list of kitchen safety rules', 'a map of a grocery store'], 'Characters in the title and a picture of them laughing together point to a story.'],
        ['Title: <b>Should Kids Have Homework on Weekends?</b> · First line: “In my opinion, weekends should be homework-free.”', 'a writer’s opinion about weekend homework', ['a story about a boy who loses his homework', 'facts about the days of the week', 'directions for doing long division'], 'A question title and “In my opinion” show the writer will argue for one side.'],
        ['Title: <b>Meet Jackie Robinson</b> · Headings: Early Years, Breaking Barriers, After Baseball · Photo of a real baseball card', 'the true story of a real baseball player’s life', ['a made-up story about a talking baseball', 'the rules of baseball', 'directions for throwing a curveball'], 'A real person’s name and headings that follow his life in order show it is a biography.'],
        ['Title: <b>Snowy Morning</b> · Short lines · Words that rhyme: <i>white / bright</i>, <i>ground / sound</i>', 'a poem about snow', ['a weather report', 'facts about how snowplows work', 'directions for building a snowman'], 'Short lines that rhyme are what a poem looks like.'],
        ['Title: <b>Build a Bird Feeder</b> · Materials list · Steps 1–6 with drawings', 'directions for making a bird feeder', ['a story about a lonely bird', 'facts about birds that migrate', 'a poem about a nest'], 'A materials list and numbered steps with drawings are parts of how-to directions.'],
        ['Title: <b>Chapter 3: Trouble at Camp Pinecone</b> · First line: “Nobody had ever seen Jasmine this angry.”', 'a chapter in a story about a girl at camp', ['facts about pine trees', 'a camp packing list', 'directions for setting up a tent'], 'A chapter number, a character’s feelings and “trouble” in the title point to a story.'],
        ['Title: <b>The Water Cycle</b> · Diagram with arrows: evaporation, condensation, precipitation · Glossary', 'a science explanation of how water moves around Earth', ['a story about a raindrop who makes friends', 'tips for swimming safely', 'a poem about the ocean'], 'A diagram of science steps and a glossary are features of an informational text.'],
        ['Title: <b>How the Turtle Got Its Shell</b> · First line: “Once, when the world was new, Turtle had no shell at all.”', 'an old tale that explains how something came to be', ['a science article about turtle shells', 'directions for caring for a pet turtle', 'a news report about sea turtles'], 'A “How the… got its…” title and “when the world was new” tell you it is a folktale that explains something.'],
        ['Title: <b>Field Day Schedule</b> · Times: 9:00 Sack Race, 9:30 Tug-of-War, 10:00 Water Balloon Toss', 'a schedule of field day events', ['a story about a race between friends', 'facts about the history of tug-of-war', 'a poem about summer'], 'A list of times with events is a schedule.'],
        ['Title: <b>Our Trip to the Grand Canyon</b> · Written by the Ortiz family · Photos with dates · Map of the trail they hiked', 'a true account of a family trip', ['a tall tale about a giant who dug a canyon', 'directions for camping in the snow', 'a poem about rivers'], 'Real photos with dates and a real family writing about their own trip show it tells about something that really happened.'],
        ['Title: <b>Robo-Pup to the Rescue!</b> · Picture: a metal dog with jet boots flying over a city', 'a made-up adventure about a robot dog', ['facts about how dogs are trained', 'a report about robots in factories', 'directions for flying a plane'], 'A metal dog with jet boots flying over a city could not really happen, so it is a made-up story.'],
        ['Title: <b>Ten Tips for a Great Science Fair Project</b> · Numbered list · “Tip” boxes', 'advice for doing a science fair project', ['a story about a girl who wins a prize', 'facts about famous scientists', 'a poem about magnets'], 'A numbered list of tips gives advice.'],
        ['Title: <b>Inside Your Heart</b> · Labeled diagram: four chambers, valves · Headings: Pumping Blood, Your Heartbeat, Keeping Your Heart Healthy', 'facts about how the heart works', ['a story about two best friends', 'a recipe for heart-shaped cookies', 'a poem about love'], 'A labeled diagram of the heart and science headings point to an informational text.'],
        ['Title: <b>Dear Grandpa</b> · Starts with “Dear Grandpa,” · Ends with “Love, Kai”', 'a letter from Kai to his grandpa', ['a news report about grandparents', 'directions for mailing a package', 'facts about the post office'], 'A greeting (“Dear Grandpa,”) and a closing (“Love, Kai”) are parts of a letter.'],
        ['Title: <b>The Amazing Life of Sea Turtles</b> · Map of ocean routes · Timeline: egg to adult · Photo caption: “A hatchling crawls to the sea.”', 'facts about how sea turtles live and travel', ['a story about a turtle who wins a race', 'directions for building a sandcastle', 'a poem about the beach'], 'A real map, a timeline and a photo caption are features of an informational text.'],
        ['Title: <b>The Day the Crayons Went on Strike</b> · Picture: a box of crayons holding tiny signs', 'a funny made-up story about crayons', ['facts about how crayons are made', 'directions for drawing a flower', 'a news report about a factory'], 'Crayons holding signs could not really happen, so it is a made-up story.'],
        ['Title: <b>Choosing a Pet: Cat or Dog?</b> · Two columns: “Cats” and “Dogs” · Chart comparing cost, space and time', 'a comparison of cats and dogs as pets', ['a story about a cat and dog who are friends', 'a poem about a puppy', 'directions for washing a dog'], 'Two columns and a chart that compare them show the text compares two choices.'],
        ['Title: <b>Amelia Earhart: Queen of the Air</b> · Dates: 1897–1937 · Photo caption: “Earhart stands beside her plane in 1932.”', 'the true story of a famous pilot’s life', ['a story about a queen who lives in a castle', 'directions for flying a plane', 'facts about how clouds form'], 'A real person’s name, her birth and death years and a real photo show it is a biography.'],
        ['Title: <b>Rules for the Class Library</b> · Bullet list: “Sign out every book.” “Return books by Friday.”', 'rules for using the class library', ['a story about a book that talks', 'facts about how paper is made', 'a poem about reading'], 'A bullet list of things to do (“Sign out…,” “Return…”) gives rules.'],
        ['Title: <b>Where Do Animals Go in Winter?</b> · Headings: Migrate, Hibernate, Adapt · Map of bird routes', 'facts about how animals survive the winter', ['a story about a bear who loves snow', 'tips for staying warm at recess', 'a poem about a snowstorm'], 'Science headings and a map of bird routes point to an informational text.'],
    ];

    // ── What will happen next? (short paragraphs) ──
    const PREDICT = [
        ['Carlos put on his helmet and knee pads. He looked at the steep hill and took a deep breath. His big brother held the back of the skateboard and said, “Ready when you are.”', 'Carlos will try to ride his skateboard down the hill.', ['Carlos will go inside and take a nap.', 'Carlos will sell his skateboard.', 'Carlos’s brother will ride down the hill alone.'], 'He put on safety gear, looked at the hill, and his brother is holding the board.'],
        ['The clouds turned dark gray. Thunder rumbled in the distance. At the park, parents started packing up blankets and calling their children.', 'Everyone will leave the park before the storm.', ['The children will start a soccer game.', 'The sun will come out right away.', 'The parents will set up a picnic.'], 'Dark clouds, thunder and parents packing up all point to leaving before the storm.'],
        ['Mia’s tooth had been wiggly for a week. At dinner, she bit into a crunchy apple and felt something hard in her mouth.', 'Mia’s loose tooth has come out.', ['Mia will lose her appetite.', 'Mia found a pebble in the apple.', 'Mia will go to the dentist to get a filling.'], 'A tooth that was wiggly for a week and something hard after a crunchy bite point to the tooth coming out.'],
        ['The sign on the pool said CLOSED FOR REPAIRS. Ben had his towel and goggles, and it was the hottest day of the summer. Then he remembered his neighbors had a sprinkler.', 'Ben will cool off by running through the neighbors’ sprinkler.', ['Ben will swim in the pool anyway.', 'Ben will put on a winter coat.', 'Ben will fix the pool himself.'], 'The pool is closed, it is hot, and Ben just remembered the sprinkler.'],
        ['Grace practiced her piano piece every day for a month. On the night of the recital, she walked onto the stage, sat down, and placed her fingers on the keys.', 'Grace will play her piece at the recital.', ['Grace will sing a song instead.', 'Grace will leave without playing.', 'Grace will start learning a new piece.'], 'She practiced for a month and is now sitting at the piano on stage.'],
        ['The puppy sniffed around the kitchen. It whined and scratched at the back door, then looked up at Leo.', 'Leo will let the puppy outside.', ['Leo will give the puppy a bath.', 'The puppy will fall asleep on the couch.', 'Leo will teach the puppy to sit.'], 'A puppy scratching at the door and looking at Leo wants to go out.'],
        ['Aisha set her alarm for 5:00 a.m. She laid out her warm jacket, binoculars, and a bird guide. Her dad packed hot cocoa in a thermos.', 'Aisha will go bird-watching early in the morning.', ['Aisha will sleep late.', 'Aisha will go to the beach to swim.', 'Aisha will bake cookies with her dad.'], 'An early alarm, binoculars and a bird guide all point to bird-watching.'],
        ['Tyler left his bike lying in the driveway. That evening, his mom backed the car out to go to the store. Tyler suddenly remembered where he had left his bike.', 'Tyler will run to warn his mom or move the bike.', ['Tyler will paint his bike.', 'Tyler will ride to the store.', 'Tyler will forget about the bike again.'], 'He just remembered his bike is where the car is backing up.'],
        ['The library was very quiet. Sophie found the last copy of the book she had wanted for weeks, but just as she reached for it, another girl reached for it too.', 'The two girls will have to decide who gets the book.', ['Sophie will leave the library without looking for books.', 'The library will close forever.', 'The book will disappear.'], 'Two people want the same book at the same moment, so they will have to work it out.'],
        ['The ice cream truck’s song drifted down the street. Jada dug through her pockets and found three quarters. She jumped up from the porch.', 'Jada will run to buy something from the ice cream truck.', ['Jada will put the quarters in her piggy bank.', 'Jada will go inside to read.', 'Jada will call the ice cream truck driver on the phone.'], 'She hears the truck, finds money, and jumps up.'],
        ['The baby birds in the nest opened their mouths wide and chirped loudly. Their mother landed on the edge of the nest with a worm in her beak.', 'The mother bird will feed the babies.', ['The babies will fly away.', 'The mother bird will build a new nest.', 'The worm will escape.'], 'Hungry, chirping babies and a mother with a worm in her beak point to feeding time.'],
        ['Mr. Lopez handed out paper, glue, and scissors. On the board he wrote: “Make a card for someone who helps our school.”', 'The students will make cards for school helpers.', ['The students will take a math test.', 'The students will go out for recess.', 'The students will clean their desks.'], 'Paper, glue, scissors and the directions on the board point to making cards.'],
        ['Nora’s team was behind by one point. With three seconds left, the ball came to Nora. She was standing right under the basket, and no one was guarding her.', 'Nora will try to make a shot to win the game.', ['Nora will hand the ball to the referee.', 'Nora will sit down on the bench.', 'The game will start over.'], 'She has the ball, is open under the basket, and the team needs points.'],
        ['The milk carton was empty, the bread bag had one crust left, and the fruit bowl held only a single banana. Dad grabbed his keys and a shopping list.', 'Dad will go grocery shopping.', ['Dad will go to work.', 'Dad will make a big breakfast.', 'Dad will clean the car.'], 'Empty food containers, keys and a shopping list point to the grocery store.'],
        ['Eli’s sandcastle had four towers and a moat. He was adding a flag when he heard a big wave crash closer than any wave before.', 'The wave may wash away part of Eli’s sandcastle.', ['Eli will build a second sandcastle in the parking lot.', 'The sandcastle will turn into a real castle.', 'Eli will go swimming in the moat.'], 'A big wave crashing closer than ever is a clue that the castle is in danger.'],
        ['Rosa’s little brother would not stop crying. She tried a song, a toy, and a funny face. Then she noticed he kept rubbing his eyes and yawning.', 'Rosa will help her brother take a nap.', ['Rosa will take her brother to the park.', 'Rosa will give her brother a snack.', 'Rosa will start crying too.'], 'Rubbing eyes and yawning are clues that he is tired.'],
        ['Wei saw a wallet on the sidewalk outside the bakery. Inside was a library card with a name and a photo. Just then, a woman came out of the bakery, searching her coat pockets.', 'Wei will ask the woman if the wallet is hers.', ['Wei will keep the wallet.', 'Wei will buy a cake.', 'Wei will throw the wallet away.'], 'A woman searching her pockets right where the wallet was found is probably its owner.'],
        ['The forecast called for ten inches of snow overnight. Before bed, Lucas found his sled in the garage and put his snow pants by the door.', 'Lucas plans to go sledding the next day.', ['Lucas plans to go to the beach.', 'Lucas will sell his sled.', 'Lucas will stay inside all day reading.'], 'A big snow forecast plus getting the sled and snow pants ready.'],
        ['Kim’s science project was a tower made of spaghetti and marshmallows. It was supposed to hold a tennis ball. When she placed the ball on top, the tower began to lean.', 'The tower might fall over or need to be fixed.', ['The tower will grow taller.', 'The tennis ball will bounce away happily.', 'Kim will win the contest right away.'], 'A tower that starts to lean under the weight may fall.'],
        ['Every time Pedro passed the pet store window, he stopped to look at a fluffy gray kitten. Today he walked in holding a jar full of coins and a note from his mom.', 'Pedro will try to buy or adopt the kitten.', ['Pedro will buy fish food.', 'Pedro will get a job at the pet store.', 'Pedro will put the coins in the bank.'], 'He always looks at the kitten and came in with money and a note from his mom.'],
        ['The campers had walked for three hours. Their water bottles were almost empty. They came around a bend and heard the sound of rushing water.', 'The campers will find a stream or river.', ['The campers will find a desert.', 'The campers will turn around and go home.', 'It will start to snow.'], 'Rushing water sounds are a clue that a stream is nearby.'],
        ['Ava’s paper boat floated down the gutter after the rain. It picked up speed and headed straight for the storm drain at the end of the street.', 'The boat may go down the storm drain.', ['The boat will float back up the street.', 'The boat will turn into a real ship.', 'Ava will sail the boat in the ocean.'], 'It is moving fast toward the storm drain.'],
        ['The class hamster’s cage door was open in the morning. A trail of sunflower-seed shells led across the floor toward the reading corner.', 'The class will find the hamster near the reading corner.', ['The hamster ran outside to the playground.', 'The teacher will buy a new hamster.', 'Someone stole the hamster’s cage.'], 'The trail of seed shells points toward the reading corner.'],
        ['Liam’s grandma loves sunflowers and the color yellow. Her birthday is tomorrow. Liam has paper, yellow paint, and a picture of a sunflower to copy.', 'Liam will make Grandma a sunflower card or painting.', ['Liam will buy Grandma a blue sweater.', 'Liam will forget Grandma’s birthday.', 'Liam will paint his bedroom yellow.'], 'Her birthday, her favorite flower and color, and his art supplies all fit.'],
        ['Hector filled a bucket with warm, soapy water. He grabbed a sponge and a hose and walked out to the dusty car in the driveway.', 'Hector will wash the car.', ['Hector will take a bubble bath.', 'Hector will water the garden.', 'Hector will drive the car to school.'], 'A bucket of soapy water, a sponge, a hose and a dusty car all point to washing it.'],
        ['The sign-up sheet for the talent show was on the wall. Priya practiced her magic tricks in the mirror every night. On Monday, she walked up to the sheet with a pencil.', 'Priya will sign up for the talent show.', ['Priya will erase everyone’s names.', 'Priya will quit doing magic.', 'Priya will draw a picture on the sheet.'], 'She practices her act every night and walks up to the sign-up sheet with a pencil.'],
        ['Dev’s balloon slipped out of his hand at the fair. It floated up past the Ferris wheel. Dev’s lip started to shake.', 'Dev is about to cry.', ['Dev will climb the Ferris wheel to get it.', 'Dev will start laughing.', 'The balloon will come right back down to him.'], 'A shaking lip after losing something you love is a sign someone is about to cry.'],
        ['The kitchen timer beeped. A sweet smell filled the house. Mom put on her oven mitts and opened the oven door.', 'Mom will take something baked out of the oven.', ['Mom will start mixing the batter.', 'Mom will clean the oven.', 'Mom will go outside to garden.'], 'The timer beeped, something smells sweet, and Mom put on oven mitts.'],
        ['Jin had his backpack on and his lunch in his hand. He looked at the clock — 7:58. The bus always came at 8:00. Then he heard the squeal of brakes outside.', 'Jin will run out to catch the bus.', ['Jin will take off his backpack and watch TV.', 'Jin will eat his lunch right away.', 'Jin will walk to the park.'], 'He is ready for school, it is nearly 8:00, and he hears brakes outside.'],
        ['The squirrel sat on the fence and stared at the bird feeder. It twitched its tail, crouched low, and wiggled its back legs.', 'The squirrel will jump toward the bird feeder.', ['The squirrel will fall asleep on the fence.', 'The squirrel will dig a hole.', 'The squirrel will run away from the feeder.'], 'Staring at the feeder and crouching low are what an animal does right before it leaps.'],
        ['Lucy’s library book was due tomorrow. She had two chapters left. After dinner, she curled up on the couch with the book and a blanket.', 'Lucy will finish reading her book tonight.', ['Lucy will return the book without reading it.', 'Lucy will start a new book.', 'Lucy will lose the book.'], 'The book is due tomorrow, only two chapters are left, and she sits down to read.'],
        ['The soccer ball rolled into Mrs. Ford’s flower bed. Mrs. Ford was kneeling there, pulling weeds. Andre walked slowly toward her, rubbing the back of his neck.', 'Andre will say sorry and ask for the ball back.', ['Andre will kick another ball into the flowers.', 'Andre will start pulling weeds for fun.', 'Andre will run home and hide.'], 'His ball landed in her flowers, and he walks toward her looking a little embarrassed.'],
        ['The bean plant in the classroom had grown so tall that it was bending over. Ms. Reyes held up a wooden stick and a piece of string.', 'Ms. Reyes will tie the plant to the stick to hold it up.', ['Ms. Reyes will throw the plant away.', 'Ms. Reyes will plant the stick in the yard.', 'Ms. Reyes will use the stick to point at the board.'], 'The plant is bending over, and she is holding a stick and string — things used to prop up a plant.'],
        ['It was the last day of school. Mr. Brown smiled and handed each student a big envelope. Inside each one was a photo of the class and a letter.', 'The students will read the letter from Mr. Brown.', ['The students will take a spelling test.', 'The students will hand the envelopes back right away.', 'The class will start a new math chapter.'], 'They just got an envelope with a letter in it on the last day of school.'],
        ['The baby goat bleated and pushed its head against the gate. On the other side, the farmer was walking toward it with a big bottle of milk.', 'The farmer will feed the baby goat.', ['The goat will jump over the barn.', 'The farmer will drink the milk himself.', 'The goat will fall asleep.'], 'A hungry goat at the gate and a farmer walking toward it with milk point to feeding time.'],
        ['Zoe’s kite was stuck high in a tree. She looked at the tall ladder in the garage. Then she looked at her dad, who was reading on the porch.', 'Zoe will ask her dad to help get the kite down.', ['Zoe will buy a new tree.', 'Zoe will forget about the kite forever.', 'Zoe will fly a second kite into the tree.'], 'The kite is too high for her, and she looks at a ladder and then at her dad.'],
        ['Malik had been building a model rocket for three weeks. Today the glue was dry and the paint was finished. He carried it to the empty field with his dad and a launch pad.', 'Malik will launch his rocket.', ['Malik will start building a model boat.', 'Malik will paint the rocket again.', 'Malik will leave the rocket at home.'], 'The rocket is finished, and they carry it and a launch pad to an empty field.'],
        ['The power went out during the storm. The room was completely dark. Grandma felt along the shelf and picked up a box of matches and a candle.', 'Grandma will light the candle.', ['Grandma will turn on the TV.', 'Grandma will go to sleep right away.', 'Grandma will open the windows.'], 'The power is out, and she picked up matches and a candle.'],
        ['Rafael stood at the edge of the high diving board. He looked down at the water, then back at the ladder. His friends below were cheering his name.', 'Rafael will probably jump into the pool.', ['Rafael will take a nap on the diving board.', 'Rafael will start a swimming race.', 'Rafael will paint the diving board.'], 'He is already at the edge, and his friends are cheering him on — though looking back at the ladder shows he is nervous.'],
        ['A note was taped to Olivia’s locker. It said, “Look under your desk.” Olivia hurried to her classroom.', 'Olivia will look under her desk.', ['Olivia will throw the note away and go home.', 'Olivia will look in the cafeteria.', 'Olivia will write a note to her teacher.'], 'The note tells her to look under her desk, and she hurries to her classroom.'],
        ['The ice cream cone was melting fast in the hot sun. Drips ran down Ethan’s hand. The top scoop began to slide sideways.', 'The top scoop may fall off the cone.', ['The ice cream will freeze again.', 'Ethan will put the cone in his pocket.', 'The scoop will grow bigger.'], 'Melting ice cream and a scoop sliding sideways mean it may fall.'],
        ['Chloe’s little sister had been sick for two days. Chloe got out her markers and some paper and wrote “GET WELL SOON” across the top in big letters.', 'Chloe will make a card for her sister.', ['Chloe will do her math homework.', 'Chloe will draw a map of the town.', 'Chloe will throw the markers away.'], 'Her sister is sick, and Chloe writes “GET WELL SOON” on paper.'],
        ['The fire alarm rang. Ms. Patel stood by the door and said calmly, “Line up quietly, please.” The students got out of their seats.', 'The class will walk outside for a fire drill.', ['The class will start lunch.', 'The students will hide under their desks all day.', 'Ms. Patel will start a spelling test.'], 'The alarm rings, the teacher stands by the door, and she asks the class to line up.'],
        ['Ming’s grandpa took a fishing pole, a bucket and a box of worms from the shed. He waved to Ming and pointed toward the lake.', 'Ming and her grandpa will go fishing.', ['They will plant a garden.', 'They will go swimming.', 'They will wash the car.'], 'A fishing pole, worms and the lake all point to fishing.'],
        ['The tower of blocks was taller than Sam. His baby brother crawled toward it with a big smile, reaching out with both hands.', 'The baby may knock the tower down.', ['The baby will build the tower taller.', 'Sam will add one more block safely.', 'The tower will float away.'], 'A baby crawling toward a tall tower with hands out is likely to knock it over.'],
        ['The snowman had a carrot nose and button eyes. The next morning the sun came out, and the thermometer read 55 degrees.', 'The snowman will start to melt.', ['The snowman will grow bigger.', 'It will snow again right away.', 'The snowman will walk away.'], 'Sunshine and a warm temperature melt snow.'],
        ['Isabel kept sneezing whenever she sat near Kara’s cat. Her eyes were red and itchy. Her mom picked up the phone to call the doctor.', 'The doctor will check whether Isabel is allergic to cats.', ['Isabel will get a cat of her own.', 'The doctor will tell her to sit closer to the cat.', 'Kara’s cat will start sneezing.'], 'Sneezing and itchy eyes near a cat are signs of an allergy, and Mom is calling the doctor.'],
        ['The class guinea pig, Peanut, needed a home for the summer. Mr. Lee asked for volunteers. Tariq raised his hand so fast that he almost fell out of his chair.', 'Tariq will take Peanut home for the summer.', ['Tariq does not want to care for Peanut.', 'Peanut will stay alone in the school all summer.', 'Mr. Lee will give Peanut away to a stranger.'], 'Tariq raised his hand fast — he really wants to be the volunteer.'],
        ['The water in the pot started to bubble. Dad opened a box of spaghetti and held it over the pot.', 'Dad will put the spaghetti in the boiling water.', ['Dad will pour the water down the drain.', 'Dad will put the spaghetti back in the cupboard.', 'Dad will make toast.'], 'The water is boiling, and Dad is holding the open box of spaghetti over it.'],
        ['Nadia’s best friend was moving to another city on Saturday. All week, Nadia collected photos of the two of them and glued them into a scrapbook.', 'Nadia will give the scrapbook to her friend before she moves.', ['Nadia will keep the scrapbook a secret forever.', 'Nadia will move to the same city.', 'Nadia will throw the photos away.'], 'Her friend is moving soon, and Nadia is making a scrapbook of photos of them together — a goodbye gift.'],
    ];

    // ── Which text feature helps? ──
    const FEATURES = [
        ['You want to know what the bold word <b>habitat</b> means.', 'the glossary', ['the table of contents', 'the title', 'a caption']],
        ['You want to know which page the chapter “Frogs and Toads” starts on.', 'the table of contents', ['the glossary', 'a caption', 'a diagram']],
        ['You want to find every page that mentions <b>tadpoles</b> in a big science book.', 'the index', ['the title', 'a caption', 'the glossary']],
        ['You want to know what is happening in a photo.', 'the caption', ['the index', 'the table of contents', 'the glossary']],
        ['You want to see the parts of a flower with their names.', 'a labeled diagram', ['the index', 'the title', 'the table of contents']],
        ['You want to see the order in which important events happened over many years.', 'a timeline', ['the glossary', 'a caption', 'the index']],
        ['You want to find where a country is located.', 'a map', ['the glossary', 'the table of contents', 'a timeline']],
        ['You want to quickly find the section of an article about what bears eat.', 'the headings', ['the glossary', 'the copyright page', 'a timeline']],
        ['You want to know the main topic of a book before you open it.', 'the title and cover', ['the index', 'the glossary', 'page numbers']],
        ['You want to know how to say a hard word like <b>chrysalis</b>.', 'the pronunciation in parentheses after the word', ['the table of contents', 'a map', 'a timeline']],
        ['You want to compare the heights of five tall buildings at a glance.', 'a chart or graph', ['a caption', 'the glossary', 'the title']],
        ['You want to see what the inside of an ant tunnel looks like, with each room named.', 'a labeled diagram', ['the table of contents', 'the index', 'a timeline']],
        ['You want to know when the first airplane flew compared with the first car.', 'a timeline', ['a labeled diagram', 'the glossary', 'the title']],
        ['You are looking for the chapter about Jupiter in a book about the planets.', 'the table of contents', ['the glossary', 'a caption', 'a map']],
        ['You want to know the meaning of <b>predator</b>, which is printed in bold in the article.', 'the glossary', ['a map', 'a timeline', 'the title']],
        ['You want to find out which pages talk about <b>volcanoes</b> in an encyclopedia about Earth.', 'the index', ['a caption', 'the title', 'a timeline']],
        ['You want to know who the people are in a picture of a soccer team.', 'the caption', ['the table of contents', 'the glossary', 'the index']],
        ['You want to know the route the explorers took across the ocean.', 'a map', ['the glossary', 'a caption', 'the index']],
        ['You want to see how many inches of rain fell each month.', 'a chart or graph', ['the glossary', 'the title', 'a caption']],
        ['You read the bold word <b>migrate</b> and want its meaning without leaving the book.', 'the glossary', ['a timeline', 'a map', 'the table of contents']],
        ['You want to know what one section of an article is about before you read it.', 'the heading of that section', ['the index', 'the copyright page', 'a timeline']],
        ['You want to know how the parts of a bicycle are named — the chain, the gears, the brakes.', 'a labeled diagram', ['a timeline', 'the title', 'the table of contents']],
        ['You want to know which page lists facts about the <b>blue whale</b> in an animal book.', 'the index', ['the title', 'a caption', 'a diagram']],
        ['You want to know when each of the first five presidents took office.', 'a timeline', ['a caption', 'a labeled diagram', 'the glossary']],
        ['You read the bold word <b>erosion</b> in a science book and want to know what it means.', 'the glossary', ['the index', 'a map', 'a caption']],
        ['You want to know which chapter of a book about dinosaurs is about flying reptiles, and where it starts.', 'the table of contents', ['the glossary', 'a caption', 'a labeled diagram']],
        ['You want to find every page in a book about oceans that mentions <b>coral</b>.', 'the index', ['the title', 'a timeline', 'the glossary']],
        ['You see a photo of a strange fish and want to know what kind it is.', 'the caption', ['the table of contents', 'the index', 'a timeline']],
        ['You want to see the parts of your eye, with each part named.', 'a labeled diagram', ['a timeline', 'the index', 'the title']],
        ['You want to see what happened in each year of the Lewis and Clark journey, in order.', 'a timeline', ['a caption', 'the glossary', 'a labeled diagram']],
        ['You want to see which states the Oregon Trail passed through.', 'a map', ['the glossary', 'a caption', 'the table of contents']],
        ['You want to compare how many pounds of food an elephant, a hippo and a giraffe eat each day.', 'a chart or graph', ['a map', 'the title', 'the glossary']],
        ['You want to know how to say the dinosaur name <b>Triceratops</b>.', 'the pronunciation in parentheses after the word', ['a map', 'the index', 'a caption']],
        ['You want to skip to the part of an article about how volcanoes erupt.', 'the headings', ['the glossary', 'the copyright page', 'a caption']],
        ['You are choosing a library book and want to know quickly what the whole book is about.', 'the title and cover', ['the index', 'the glossary', 'a timeline']],
        ['You want to know what a single section called “Life in the Pond” will tell you before you read it.', 'the heading of that section', ['the index', 'the copyright page', 'a map']],
        ['You want to know the names of the people standing in a photo of a space crew.', 'the caption', ['the glossary', 'a timeline', 'the table of contents']],
        ['You want to know the meaning of <b>nocturnal</b>, which is in bold in an article about bats.', 'the glossary', ['a timeline', 'a map', 'the table of contents']],
        ['You want to see where the tallest mountains in the world are.', 'a map', ['the glossary', 'a caption', 'the index']],
        ['You want to see how many students in each grade walk to school.', 'a chart or graph', ['the glossary', 'a caption', 'the title']],
    ];

    // ── Keep or revise the prediction? ──
    const REVISE = [
        ['Prediction: <i>The new girl, Lena, will be lonely at recess.</i>', 'New clue: At recess, three kids invite Lena to play four square, and she laughs the whole time.', 'Revise it', 'Lena is not lonely — she is playing and laughing with new friends.'],
        ['Prediction: <i>Marco will win the spelling bee.</i>', 'New clue: Marco spells every word right in the first five rounds while others drop out.', 'Keep it', 'Marco keeps spelling words correctly while others are out, so the clue supports the prediction.'],
        ['Prediction: <i>The family will have their picnic in the park.</i>', 'New clue: Heavy rain starts pouring just as they arrive, and they run back to the car.', 'Revise it', 'The rain sends them back to the car, so the picnic in the park probably will not happen as planned.'],
        ['Prediction: <i>The lost dog will find its way home.</i>', 'New clue: The dog sniffs the air, turns toward its own street, and trots faster.', 'Keep it', 'The dog is heading toward its own street, which supports the prediction.'],
        ['Prediction: <i>The noise in the attic is a ghost.</i>', 'New clue: Dad finds a squirrel’s nest full of acorns in the attic.', 'Revise it', 'A squirrel’s nest explains the noise, so the ghost prediction should change.'],
        ['Prediction: <i>Ana will be too scared to sing in the show.</i>', 'New clue: Ana practices in front of her family every night and starts to smile while she sings.', 'Revise it', 'Ana is getting more confident, so she may well sing after all.'],
        ['Prediction: <i>The tomato plants will grow tall.</i>', 'New clue: Ty waters them every day, and they get plenty of sun.', 'Keep it', 'Water and sun help plants grow, so the clue supports the prediction.'],
        ['Prediction: <i>Max’s cake will turn out perfectly.</i>', 'New clue: Max forgets to set a timer and smells smoke coming from the oven.', 'Revise it', 'Smoke from the oven means the cake is probably burning.'],
        ['Prediction: <i>The two brothers will stay angry at each other all day.</i>', 'New clue: At lunch, the older brother shares his last cookie and says sorry.', 'Revise it', 'An apology and a shared cookie show they are making up.'],
        ['Prediction: <i>The boat will reach the island before dark.</i>', 'New clue: The engine stops and won’t start again, and the sun is setting.', 'Revise it', 'A broken engine at sunset makes reaching the island before dark unlikely.'],
        ['Prediction: <i>Kayla will be chosen for the soccer team.</i>', 'New clue: The coach says Kayla had the best kicks at tryouts.', 'Keep it', 'Praise from the coach supports the prediction.'],
        ['Prediction: <i>The kitten is hiding under the bed.</i>', 'New clue: A tiny meow comes from under the bed, and a fluffy tail sticks out.', 'Keep it', 'A meow and a tail under the bed support the prediction.'],
        ['Prediction: <i>Grandpa will be upset about the broken vase.</i>', 'New clue: Grandpa laughs and says he never liked that vase anyway.', 'Revise it', 'Grandpa laughs, so he is not upset.'],
        ['Prediction: <i>The class will go on the field trip to the farm.</i>', 'New clue: The bus pulls up, and the teacher hands out permission slips and name tags.', 'Keep it', 'The bus and name tags show the trip is happening.'],
        ['Prediction: <i>The ice on the pond is thick enough to skate on.</i>', 'New clue: A sign says THIN ICE — KEEP OFF, and water is pooling on top.', 'Revise it', 'A warning sign and water on top show the ice is not safe.'],
        ['Prediction: <i>Owen will forget his lines in the play.</i>', 'New clue: Owen says every line perfectly at the dress rehearsal.', 'Revise it', 'He knows all his lines, so the prediction does not fit.'],
        ['Prediction: <i>The birds will fly south soon.</i>', 'New clue: The days are getting colder and the birds are gathering in big flocks.', 'Keep it', 'Cold weather and flocking are signs birds are getting ready to fly south.'],
        ['Prediction: <i>The mystery package is a birthday present for Zoe.</i>', 'New clue: The package has a card that says “Happy Birthday, Zoe!”', 'Keep it', 'The card names Zoe and her birthday.'],
        ['Prediction: <i>Jake’s sand castle will last all afternoon.</i>', 'New clue: The tide is coming in, and each wave reaches closer to the castle.', 'Revise it', 'Waves getting closer mean the castle may be washed away.'],
        ['Prediction: <i>The robot Nia built will not work.</i>', 'New clue: Nia presses the button, and the robot rolls forward and beeps.', 'Revise it', 'The robot works, so the prediction must change.'],
        ['Prediction: <i>The baby will fall asleep in the car.</i>', 'New clue: The baby’s eyes start to close, and her head leans against the car seat.', 'Keep it', 'Closing eyes and a leaning head support the prediction.'],
        ['Prediction: <i>The new teacher will be very strict.</i>', 'New clue: On the first day she tells jokes and lets the class choose where to sit.', 'Revise it', 'Jokes and letting kids choose seats show she is not very strict.'],
        ['Prediction: <i>The garage sale will be a big success.</i>', 'New clue: By noon, a long line of shoppers has bought almost every table empty.', 'Keep it', 'Lots of shoppers and empty tables support the prediction.'],
        ['Prediction: <i>Ravi will lose the chess game.</i>', 'New clue: Ravi takes his friend’s queen and says, “Checkmate in two moves!”', 'Revise it', 'Taking the queen and getting close to checkmate show Ravi is winning, not losing.'],
        ['Prediction: <i>The lemonade stand will sell out on this hot day.</i>', 'New clue: Customers keep lining up, and only one cup of lemonade is left in the pitcher.', 'Keep it', 'A long line and an almost empty pitcher support selling out.'],
        ['Prediction: <i>Mom will be angry about the muddy floor.</i>', 'New clue: Mom sees the mud, smiles, and says, “Let’s clean it up together.”', 'Revise it', 'Mom smiles and offers to help, so she is not angry.'],
        ['Prediction: <i>The lost hiker will be found before dark.</i>', 'New clue: A rescue team spots a bright orange jacket on the trail and hears someone calling for help.', 'Keep it', 'The team has spotted the hiker’s jacket and hears a call, so finding the hiker soon fits.'],
        ['Prediction: <i>The baby bird will never learn to fly.</i>', 'New clue: Each day the bird flaps its wings harder and hops a little farther along the branch.', 'Revise it', 'The bird is getting stronger every day, so it will probably learn to fly.'],
        ['Prediction: <i>Hana will be late for school.</i>', 'New clue: Hana’s alarm did not ring, and she wakes up just as the bus drives past her house.', 'Keep it', 'Missing the bus makes being late very likely.'],
        ['Prediction: <i>The science experiment will fail.</i>', 'New clue: The baking soda and vinegar fizz and foam up out of the volcano, just like the instructions said.', 'Revise it', 'The experiment works just as planned, so the prediction must change.'],
        ['Prediction: <i>The cat and the new puppy will fight.</i>', 'New clue: The cat sniffs the puppy, then curls up next to it and purrs.', 'Revise it', 'Curling up and purring show the cat is friendly, not ready to fight.'],
        ['Prediction: <i>Jamal will finish the race.</i>', 'New clue: Jamal is tired, but he keeps running and can see the finish line just ahead.', 'Keep it', 'He keeps going and the finish line is close, so the clue supports the prediction.'],
        ['Prediction: <i>The class party will be held outside.</i>', 'New clue: Heavy rain is pouring, and the teacher moves the tables into the gym.', 'Revise it', 'The rain and the tables in the gym mean the party will be inside.'],
        ['Prediction: <i>Ella will like her new glasses.</i>', 'New clue: Ella looks in the mirror, grins, and says, “I can read the board from the back row now!”', 'Keep it', 'She grins and is happy she can see better.'],
        ['Prediction: <i>The snow fort will fall down.</i>', 'New clue: The kids pack the snow tightly and pour water on the walls so they freeze hard overnight.', 'Revise it', 'Tightly packed, frozen walls make the fort strong, so it probably will not fall.'],
        ['Prediction: <i>Grandma will love the painting Leo made her.</i>', 'New clue: Grandma hugs Leo and hangs the painting right over her fireplace.', 'Keep it', 'A hug and hanging it in a special place show she loves it.'],
        ['Prediction: <i>The two teams will tie the game.</i>', 'New clue: With ten seconds left, the Hawks score again and lead by three goals.', 'Revise it', 'A three-goal lead with ten seconds left means the Hawks will almost surely win.'],
        ['Prediction: <i>The seeds will sprout soon.</i>', 'New clue: Tiny green shoots start poking through the soil in the pots.', 'Keep it', 'Green shoots show the seeds are sprouting.'],
    ];
    const REVISE_CHOICES = ['Keep it — the new clue supports the prediction.', 'Revise it — the new clue does not fit the prediction.'];

    LA.register({
        course: 'reading',
        id: 1,
        goals: [
            '<b>Preview</b> a text before reading: title, headings, pictures, captions and bold words.',
            'Make a <b>prediction</b> from clues — then check it and <b>revise</b> it as you read.',
            'Ask <b>5W + H questions</b> (Who, What, When, Where, Why, How) while you read.',
            '<b>Look back</b> in the text to prove an answer, and tell <b>True</b>, <b>False</b> and <b>Doesn’t say</b> apart.',
        ],
        reminder: 'Before: preview and predict. During: ask Who, What, When, Where, Why, How. After: look back in the text to prove every answer. If the text does not tell, the answer is “Doesn’t say.”',
        tutorial: [
            {
                h: 'Good readers are active readers',
                html: `<p>Some people read like a sleepy passenger on a bus: the words go by, and at the end they can’t remember
                    much. <b>Active readers</b> are the drivers. They think <i>before</i>, <i>during</i> and <i>after</i> they read.</p>
                    <table><tr><th>When</th><th>What active readers do</th><th>Ask yourself</th></tr>
                    <tr><td><b>Before</b></td><td>Preview and predict</td><td>What is this about? Is it a story or facts? What do I already know?</td></tr>
                    <tr><td><b>During</b></td><td>Ask questions, check predictions</td><td>Who? What? Why? Was I right? What will happen next?</td></tr>
                    <tr><td><b>After</b></td><td>Look back to find and prove answers</td><td>Where in the text does it say that?</td></tr></table>
                    <div class="la-key">Your brain is like a flashlight. Previewing, predicting and asking questions point the light at
                    the important parts, so you understand more and remember longer.</div>`,
            },
            {
                h: 'Before you read: preview',
                html: `<p>To <b>preview</b> means to look over a text before you read it — like watching a movie trailer. It takes
                    less than a minute.</p>
                    <ol><li>Read the <b>title</b>. What is the topic?</li>
                    <li>Read the <b>headings</b> (the small titles of each part).</li>
                    <li>Look at <b>pictures</b> and read the <b>captions</b> under them.</li>
                    <li>Notice <b>bold words</b>, maps, charts, timelines and diagrams.</li>
                    <li>Decide: is it a <b>story</b> (fiction or a poem) or does it give <b>true information</b> (nonfiction)?</li></ol>
                    <table><tr><th>Text feature</th><th>What it helps you do</th></tr>
                    <tr><td>Title and headings</td><td>Know the topic; find the right section fast</td></tr>
                    <tr><td>Caption</td><td>Understand a picture or photo</td></tr>
                    <tr><td>Bold words and glossary</td><td>Spot important words and find their meanings</td></tr>
                    <tr><td>Table of contents</td><td>See the chapters and where they start</td></tr>
                    <tr><td>Index</td><td>Find every page that mentions a topic</td></tr>
                    <tr><td>Diagram, map, chart, timeline</td><td>See parts, places, numbers or dates at a glance</td></tr></table>
                    <div class="la-tip"><b>Test tip:</b> Before you read a passage on a test, read the questions first. Then you know
                    what to watch for.</div>`,
            },
            {
                h: 'Predict, then check and revise',
                html: `<p>A <b>prediction</b> is a smart guess about what will happen or what you will learn. It is not a wild
                    guess — it is built from <b>clues</b> in the title, pictures and text, plus what you already know.</p>
                    <div class="la-rule">Clues in the text + what I know = my prediction</div>
                    <p>As you keep reading, <b>check</b> your prediction. If new clues fit, keep it. If they don’t, <b>revise</b> (change) it.</p>
                    <div class="la-model"><b>Title:</b> The Kite That Got Away<br>
                    <b>I predict:</b> a kite will fly away, and someone will try to find it.<br>
                    <b>After paragraph 3:</b> The string snapped! My prediction is right so far.<br>
                    <b>After paragraph 4:</b> Someone calls, “Does anyone own a dragon?” I revise: a neighbor found the kite.</div>
                    <div class="la-warn"><b>Common mistake:</b> thinking a prediction that changes was “wrong.” Good readers
                    revise all the time! The only bad prediction is one with no clues behind it.</div>`,
            },
            {
                h: 'During reading: ask 5W + H questions',
                html: `<p>Reporters ask six questions to get the whole story. You can too. Each question word asks for a different
                    kind of answer.</p>
                    <table><tr><th>Question word</th><th>Asks for</th><th>Example answer</th></tr>
                    <tr><td><b>Who?</b></td><td>a person or character</td><td><span class="hl1">Grandma Rosa</span></td></tr>
                    <tr><td><b>What?</b></td><td>a thing or an event</td><td><span class="hl1">a dozen muffins</span></td></tr>
                    <tr><td><b>When?</b></td><td>a time</td><td><span class="hl2">on Saturday morning</span></td></tr>
                    <tr><td><b>Where?</b></td><td>a place</td><td><span class="hl3">on the windowsill</span></td></tr>
                    <tr><td><b>Why?</b></td><td>a reason (often after <i>because</i> or <i>so</i>)</td><td><span class="hl4">because the window was open</span></td></tr>
                    <tr><td><b>How?</b></td><td>the way something was done</td><td><span class="hl4">by hiding behind the door</span></td></tr></table>
                    <p>Ask “I wonder…” questions too: <i>I wonder why the prints are so small. I wonder what is inside the packet.</i>
                    Then read on to find out.</p>
                    <div class="la-tip"><b>Trick:</b> To see which question some words answer, put a question word in front of the
                    sentence: “<i>Where</i> did Grandma put the muffins?” — “On the windowsill.” It fits, so the words answer
                    <b>Where</b>.</div>`,
            },
            {
                h: 'After reading: look back and prove it',
                html: `<p>Good readers do not answer from memory alone. They <b>look back</b> in the text to find the exact sentence
                    that proves the answer.</p>
                    <ul><li>Find a <b>key word</b> from the question (a name, a number, a place).</li>
                    <li><b>Skim</b> the text for that word. Headings and paragraph numbers help you jump to the right spot.</li>
                    <li><b>Reread</b> the sentences around it slowly.</li>
                    <li>Answer, and be ready to say “<i>I know because paragraph 3 says…</i>”</li></ul>
                    <div class="la-cols"><div><h4>Right there</h4>The answer is in one sentence. <i>Where did she put the muffins?
                    “She set them on the windowsill.”</i></div>
                    <div><h4>Think and search</h4>You put clues from a few places together. <i>How did Priya know it was not a
                    person?</i> (tiny prints in paragraph 3 + open window in paragraph 4)</div></div>
                    <div class="la-warn"><b>Common mistake:</b> using what you <i>think</i> or <i>know from somewhere else</i>
                    instead of what the text says. On a reading test, the text is the boss.</div>`,
            },
            {
                h: 'True, False, or Doesn’t say?',
                html: `<p>Many questions ask whether a statement matches the text. There are <b>three</b> possible answers, not two.</p>
                    <table><tr><th>Answer</th><th>Means</th><th>Example (text: “Biscuit hides under the bed during storms.”)</th></tr>
                    <tr><td><b>True</b></td><td>The text says it.</td><td>Biscuit hides during storms.</td></tr>
                    <tr><td><b>False</b></td><td>The text says something <i>different</i>.</td><td>Biscuit hides in the closet.</td></tr>
                    <tr><td><b>Doesn’t say</b></td><td>The text does not tell us at all.</td><td>Biscuit is three years old.</td></tr></table>
                    <div class="la-warn"><b>Watch out:</b> “Doesn’t say” is <b>not</b> the same as False. If the text never
                    mentions Biscuit’s age, you cannot say the age is wrong — the text just doesn’t tell. And even if you
                    know a fact from real life, it is still “Doesn’t say” if <i>this</i> text does not say it.</div>`,
            },
            {
                h: 'Putting it together: the active reader checklist',
                html: `<ol><li><b>Preview:</b> title, headings, pictures, captions, bold words. Story or facts?</li>
                    <li><b>Predict:</b> “I think… because…”</li>
                    <li><b>Read and ask:</b> Who? What? When? Where? Why? How? I wonder…?</li>
                    <li><b>Check:</b> Keep or revise your prediction when new clues appear.</li>
                    <li><b>Look back:</b> Find the sentence that proves each answer. Name the paragraph.</li></ol>
                    <div class="la-key">A quick way to remember it: <b>Look — Guess — Ask — Prove.</b> Look over the text, guess
                    what’s coming, ask questions as you read, and prove your answers with the text.</div>`,
            },
        ],
        summary: [
            { topic: 'Preview', points: ['Title, headings, pictures, captions, bold words', 'Story (fiction/poem) or facts (nonfiction)?', 'Read the questions first on a test'] },
            { topic: 'Predict', points: ['Clues + what I know = prediction', 'Keep it if new clues fit; revise it if they don’t', 'Revising is smart, not wrong'] },
            { topic: 'Question', points: ['Who = person, What = thing, When = time, Where = place', 'Why = reason (because, so), How = the way'] },
            { topic: 'Look back', points: ['Find the key word, skim, reread', 'True = text says it; False = text says something different; Doesn’t say = not in the text'] },
        ],
        examples: [
            {
                title: 'Preview a text', q: 'Title: <b>Inside a Beehive</b>. Headings: <i>The Queen, The Workers, The Drones</i>. A labeled diagram of a hive. What will this text be about?',
                steps: ['Read the title: it names a real place — a beehive.', 'Read the headings: they name three kinds of bees.', 'Notice the features: a labeled diagram is used to teach facts.', 'Put it together: it is nonfiction about the jobs of bees in a hive.'],
                answer: 'Facts about how the different bees live and work in a hive.',
            },
            {
                title: 'Which question do the words answer?', q: 'Coach Ramirez blew her whistle <u><b>at the end of practice</b></u>. The underlined words answer which question?',
                steps: ['Try each question word: “Who blew… ?” → Coach Ramirez. Not the underlined words.', '“When did Coach Ramirez blow her whistle?” → “At the end of practice.” That fits!', 'The words tell a time, and time answers When.'],
                answer: '<b>When</b>',
            },
            {
                title: 'Make a prediction', q: 'Carlos put on his helmet and knee pads. He looked at the steep hill and took a deep breath. What will he do next?',
                steps: ['Find the clues: helmet, knee pads, a steep hill, a deep breath.', 'Add what you know: people wear safety gear to skate or bike, and take a deep breath before something a little scary.', 'Prediction: he will ride down the hill — and he is a bit nervous.'],
                answer: 'Carlos will ride his skateboard (or bike) down the hill.',
            },
            {
                title: 'Keep or revise?', q: 'Prediction: <i>Ana will be too scared to sing in the show.</i> New clue: Ana practices for her family every night and starts to smile while she sings.',
                steps: ['Ask: does the new clue fit the prediction?', 'Practicing and smiling show Ana is getting more confident — that does not fit “too scared.”', 'So revise: Ana will probably sing after all.'],
                answer: '<b>Revise it.</b>',
            },
            {
                title: 'True, False, or Doesn’t say?', passage: '<p>Owen’s dog, Biscuit, is afraid of thunder. During storms, she hides under Owen’s bed. Owen sits with her and reads aloud until the storm passes.</p>',
                q: 'Mark each: (a) Biscuit hides under the bed during storms. (b) Biscuit likes thunder. (c) Biscuit is three years old.',
                steps: ['(a) Sentence 2 says it → <b>True</b>.', '(b) Sentence 1 says she is <i>afraid</i> of thunder — the text says something different → <b>False</b>.', '(c) Look for an age… there is none. The text does not tell us → <b>Doesn’t say</b> (not False!).'],
                answer: '(a) True (b) False (c) Doesn’t say',
            },
            {
                title: 'Look back with headings', q: 'An article called <i>Penguins: Birds That Swim</i> has the headings <i>Built for the Water</i>, <i>Where Penguins Live</i> and <i>Penguin Families</i>. Where would you look to find out who keeps the egg warm?',
                steps: ['Key words in the question: <i>egg</i>, <i>keeps warm</i> — that is about parents and babies.', 'Match it to a heading: <i>Penguin Families</i>.', 'Skim that section for “egg,” then reread: fathers hold the egg on their feet.'],
                answer: 'Under <b>Penguin Families</b> — the fathers keep the egg warm.',
            },
        ],
        practice: [
            {
                id: 'question-word', name: 'Which question does it answer?', level: 1,
                directions: 'Read the sentence. Which question do the underlined words answer? Circle the letter.',
                gen(rng) {
                    const it = pickQW(rng);
                    return {
                        q: qwShow(it.s, it.k),
                        ans: LA.mc(null, it.tag, TAGS, { keepOrder: true, inline: true }),
                        hint: 'Put each question word in front of the sentence. Which question do the underlined words answer?',
                        sol: `The underlined words tell ${TAGWHY[it.tag]}. They answer the question: <i>${it.question}</i>`,
                        topic: 'qw-' + QW.indexOf(it.s),
                    };
                },
            },
            {
                id: 'true-false', name: 'True, False, or Doesn’t say?', level: 1,
                directions: 'Read the short text. Is the statement True, False, or does the text not say? Circle the letter.',
                gen(rng) {
                    const [text, st, a, why] = rng.pick(TFD_ITEMS);
                    return {
                        q: `<div class="la-passage" style="margin:4px 0">${text}</div>Statement: <i>${st}</i>`,
                        ans: LA.mc(null, a, TFD, { keepOrder: true, inline: true }),
                        hint: 'True = the text says it. False = the text says something different. Doesn’t say = the text does not tell.',
                        sol: why,
                        topic: 'tfd-' + TFD_BANK.findIndex(b => b[0] === text),
                    };
                },
            },
            {
                id: 'headings', name: 'Under which heading?', level: 1,
                directions: 'Read the title and headings of the article. Under which heading would you look? Circle the letter.',
                gen(rng) {
                    const it = rng.pick(HEAD_ITEMS);
                    return {
                        q: `Article: <b>${it.title}</b><br>Headings: ${it.heads.map(h => `<i>${h}</i>`).join(' · ')}<br>Under which heading would you look to find out <b>${it.what}</b>?`,
                        ans: LA.mc(null, it.heads[it.k], it.heads, { keepOrder: true }),
                        hint: 'Pick out the key words in the question. Which heading is about the same thing?',
                        sol: `“${it.what}” fits the section <b>${it.heads[it.k]}</b>, because that heading names the same idea.`,
                        topic: 'head-' + it.title,
                    };
                },
            },
            {
                id: 'preview', name: 'Preview and predict', level: 2,
                directions: 'Preview the clues. What will the text most likely be about? Circle the letter.',
                gen(rng) {
                    const [clues, right, wrong, why] = rng.pick(PREVIEW);
                    return {
                        q: `${clues}<br>What will this text most likely be?`,
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Look at every clue: the title, the first line, the pictures and features. Do they point to a story or to facts?',
                        sol: why,
                    };
                },
            },
            {
                id: 'predict-next', name: 'What will happen next?', level: 2,
                directions: 'Read the paragraph. Which prediction is best supported by the clues? Circle the letter.',
                gen(rng) {
                    const [text, right, wrong, why] = rng.pick(PREDICT);
                    return {
                        q: `<i>${text}</i><br>Which prediction is best supported by the clues?`,
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Find two or three clues in the paragraph. Which choice do ALL the clues point to?',
                        sol: `Clues: ${why}`,
                    };
                },
            },
            {
                id: 'features', name: 'Which text feature helps?', level: 2,
                directions: 'Which text feature would help you most? Circle the letter.',
                gen(rng) {
                    const [sit, right, wrong] = rng.pick(FEATURES);
                    const what = {
                        'the glossary': 'A glossary lists important words with their meanings.',
                        'the table of contents': 'The table of contents at the front lists chapters and the page each one starts on.',
                        'the index': 'The index at the back lists topics in ABC order with every page they appear on.',
                        'the caption': 'A caption is the words under a picture that tell what it shows.',
                        'a labeled diagram': 'A labeled diagram is a drawing with the names of its parts.',
                        'a timeline': 'A timeline shows events in order by date.',
                        'a map': 'A map shows where places are and routes between them.',
                        'the headings': 'Headings are small titles that tell what each section is about.',
                        'the heading of that section': 'A heading tells what its section is about.',
                        'the title and cover': 'The title and cover show the main topic of the whole book.',
                        'the pronunciation in parentheses after the word': 'Many texts show how to say a hard word in parentheses, like (KRIS-uh-lis).',
                        'a chart or graph': 'Charts and graphs show numbers so you can compare them at a glance.',
                    }[right];
                    return { q: sit, ans: LA.mc(rng, right, wrong), hint: 'Think about what each feature is for: meanings, pages, pictures, parts, dates, places or numbers?', sol: what };
                },
            },
            {
                id: 'fiction', name: 'Read a story or poem', level: 2, passage: true,
                directions: 'Read the story or poem. Stop and predict where the questions ask you to. Then answer the questions. Look back in the text to prove your answers.',
                gen: passageGen(FICTION),
            },
            {
                id: 'revise', name: 'Keep or revise the prediction?', level: 3,
                directions: 'Read the prediction and the new clue. Should the reader keep the prediction or revise it? Circle the letter.',
                gen(rng) {
                    const [pred, clue, verdict, why] = rng.pick(REVISE);
                    const right = verdict === 'Keep it' ? REVISE_CHOICES[0] : REVISE_CHOICES[1];
                    return { q: `${pred}<br>${clue}`, ans: LA.mc(null, right, REVISE_CHOICES, { keepOrder: true }), hint: 'Does the new clue fit the prediction, or does it point somewhere else?', sol: why };
                },
            },
            {
                id: 'ask-question', name: 'Write a 5W + H question', level: 3,
                directions: 'Write a question that starts with the given word. The underlined words must be its answer. End with a question mark.',
                gen(rng) {
                    const it = pickQW(rng);
                    return {
                        q: `${qwShow(it.s, it.k)}<br>Write a <b>${it.tag}</b> question that the underlined words answer.`,
                        ans: LA.open(`${it.question} <i>(Answer: ${it.words}.)</i>`, [`My question starts with ${it.tag}.`, 'The underlined words answer my question.', 'My question ends with a question mark.'], { lines: 2 }),
                        hint: `Start with “${it.tag}” and use words from the rest of the sentence. Leave out the underlined part — it is the answer!`,
                        sol: `One good question: <i>${it.question}</i> The answer is “${it.words}.”`,
                        topic: 'qw-' + QW.indexOf(it.s),
                    };
                },
            },
            {
                id: 'nonfiction', name: 'Read an article with text features', level: 3, passage: true,
                directions: 'Preview the article first: read the title, the headings and any captions or boxes. Then read and answer the questions.',
                gen: passageGen(NONFICTION),
            },
        ],
        assignment: [['question-word', 5], ['true-false', 5], ['headings', 4], ['preview', 4], ['predict-next', 4], ['features', 3], ['fiction', 1], ['revise', 3], ['ask-question', 2], ['nonfiction', 1]],
    });
})();
