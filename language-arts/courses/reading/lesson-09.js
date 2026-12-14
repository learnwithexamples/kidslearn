/* Reading · Step 9 · Summarizing & Theme (grades 4–6). */
(function () {
    'use strict';

    // ── Helpers ──
    const para = (paras, poem) => paras.map((t, i) => `<p${poem ? ' class="np"' : ''}><span class="pn">${i + 1}</span> ${t}</p>`).join('');
    const q1 = s => `"${s}"`;

    // ── Fiction passages (stories, fables, a folktale and a poem) ──
    // Question forms:
    //   ['sum', right, wrongs, sol]          best summary of the whole story
    //   ['theme', right, wrongs, sol]        best statement of the theme
    //   ['para', n, right, wrongs, sol]      best summary of paragraph n
    //   ['mc', q, right, wrongs, hint, sol]  any other multiple-choice question
    //   ['drop', right, wrongs, sol]         detail to leave out of a summary
    //   ['open', q, sample, checklist]       written answer
    const THEME_CHECK = ['My theme is a full sentence, not one word', 'It is a lesson that fits real life, not only this story', 'I named an event from the story that shows the lesson'];
    const SWBST_CHECK = ['I named the main character (Somebody)', 'I told what the character wanted and the problem (Wanted, But)', 'I told what the character did and how it ended (So, Then)', 'I left out small details and opinions'];
    const OPEN_THEME_Q = 'Write the theme of the story as a full sentence. Then name one event from the story that shows it.';
    const OPEN_SWBST_Q = 'Summarize the story in one or two sentences. Use Somebody – Wanted – But – So – Then.';

    const STORIES = [
        {
            title: "Mateo's Impatient Garden", kind: 'realistic fiction',
            paras: [
                'Mateo had never grown anything before, so when Grandma Rosa gave him a packet of bean seeds and a corner of her garden, he was thrilled. He pushed six seeds into the soil, watered them, and sat down to wait.',
                'The next morning, nothing had happened. Mateo frowned at the bare dirt. By lunchtime he couldn\'t stand it anymore, so he dug up one seed to see what was going on. It looked exactly the same. The next day he dug up two more. Soon every seed had been dug up and poked at least once, and not one had sprouted.',
                '"Mijo, a seed is like a secret," Grandma said, kneeling beside him. "It does its work underground, where you can\'t see. If you keep pulling it up, it has to start over every time." She handed him a new packet. "Plant these, and then leave them alone. Water them, and trust them."',
                'It was the hardest thing Mateo had ever done. Each day he watered the soil and walked away. He made a calendar and crossed off the days. On the eighth day, he spotted a tiny green loop pushing up through the dirt. By the end of the week, five small plants were unfolding their leaves.',
                'That summer Mateo picked a whole basket of beans. When his little cousin Lucy planted sunflower seeds and asked why they weren\'t growing yet, Mateo smiled. "Give them time," he said. "They\'re working where you can\'t see."',
            ],
            qs: [
                ['sum', 'Mateo keeps digging up his bean seeds, so none of them grow; after Grandma explains, he waits patiently and grows a basket of beans.',
                    ['Grandma Rosa gives Mateo a packet of bean seeds and a corner of her garden.', 'Mateo makes a calendar and crosses off the days.', 'Mateo and his cousin Lucy plant sunflowers that grow taller than the house.'],
                    'This choice tells the problem, the turning point and the ending. The others tell only the beginning, one small detail, or something that never happens.'],
                ['theme', 'Good things often take time, so you have to be patient.',
                    ['Gardening.', 'Mateo grows beans in his grandmother\'s garden.', 'If something isn\'t working, you should check on it as often as you can.'],
                    'Mateo succeeds only when he stops digging and waits. "Gardening" is a topic, the bean sentence is one event, and the last choice is the opposite of what he learns.'],
                ['para', 2, 'Mateo is so impatient that he keeps digging up the seeds, and none of them sprout.',
                    ['Mateo digs up one seed at lunchtime.', 'Mateo waters his seeds every morning and walks away.', 'Grandma tells Mateo that a seed is like a secret.'],
                    'Paragraph 2 is all about Mateo digging up the seeds again and again. One seed at lunchtime is only part of it; the other two choices come from paragraphs 3 and 4.'],
                ['mc', 'How does Mateo change from the beginning of the story to the end?', 'He goes from impatient to patient, and he even teaches his cousin to wait.',
                    ['He goes from loving gardens to hating them.', 'He goes from patient to impatient.', 'He stops listening to his grandmother.'],
                    'Compare what Mateo does in paragraph 2 with what he says in paragraph 5.',
                    'At first he can\'t wait even one day; at the end he tells Lucy, "Give them time."'],
                ['drop', 'Mateo planted exactly six seeds.',
                    ['Mateo kept digging up his seeds to check on them.', 'Grandma told him to plant new seeds and leave them alone.', 'Mateo\'s plants sprouted after he waited.'],
                    'The number of seeds does not change what happens. The other three are key events a summary needs.'],
                ['open', OPEN_THEME_Q, '<b>Theme:</b> Good things take time, so be patient. <b>Event:</b> Mateo\'s beans sprouted only after he stopped digging them up and waited eight days.', THEME_CHECK],
            ],
        },
        {
            title: 'The Cracked Trophy', kind: 'realistic fiction',
            paras: [
                'Jada\'s older brother, Marcus, had won a shiny gold trophy at the city spelling bee. It stood on the living room shelf where everyone could see it. Jada was not supposed to play ball inside, but one rainy Saturday she was bored, and the little rubber ball was right there.',
                'Bounce, bounce, CRACK. The ball hit the shelf, and the trophy tumbled to the floor. The tiny gold figure on top snapped off. Jada\'s stomach dropped. She quickly pushed the pieces behind a row of books and ran to her room.',
                'All afternoon, Jada felt awful. At dinner she couldn\'t finish her spaghetti, even though it was her favorite food. When Marcus asked, "Has anyone seen my trophy?" her face got hot. She said nothing, but that night she couldn\'t sleep. The secret felt heavier than any backpack.',
                'In the morning, Jada knocked on Marcus\'s door. "I broke your trophy," she said, her voice shaking. "I was bouncing a ball, and then I hid it. I\'m really sorry." Marcus was quiet for a long moment. Then he sighed. "I\'m upset it broke," he said, "but I\'m glad you told me. Hiding it was worse."',
                'That afternoon, the two of them glued the little gold figure back on together. You could still see a thin line where it had cracked. Jada didn\'t mind. Every time she looked at that line, she remembered how much lighter she felt after telling the truth.',
            ],
            qs: [
                ['sum', 'Jada breaks her brother\'s trophy and hides it, but she feels terrible until she admits what she did, and then they fix it together.',
                    ['Jada is bored on a rainy Saturday and bounces a ball inside.', 'Jada can\'t finish her spaghetti at dinner.', 'Jada breaks her brother\'s trophy, so her parents take away her ball for a month.'],
                    'A summary covers the problem, what Jada does about it and how it ends. The parents never take away her ball; that is not in the story.'],
                ['theme', 'Telling the truth about a mistake is better than hiding it.',
                    ['Trophies.', 'Jada and Marcus glue a trophy back together.', 'If you break something, it is best to keep it a secret.'],
                    'Jada feels awful while she hides the mistake and "lighter" after she tells the truth. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 3, 'Jada feels guilty all day and night about hiding what she did.',
                    ['Jada eats spaghetti for dinner.', 'Marcus finds the broken trophy behind the books.', 'Jada tells Marcus the truth.'],
                    'Every sentence in paragraph 3 shows Jada\'s guilt. Marcus never finds the pieces, and she tells the truth in paragraph 4.'],
                ['mc', 'Why does the author describe the thin crack line at the end of the story?', 'It reminds Jada how good it felt to tell the truth.',
                    ['It shows that the glue did not work.', 'It proves that Marcus is still angry.', 'It shows that the trophy is now worth less money.'],
                    'Reread the last two sentences of the story.',
                    'The story says that every time Jada sees the line, she remembers how much lighter she felt after telling the truth.'],
                ['drop', 'Spaghetti is Jada\'s favorite food.',
                    ['Jada hid the broken trophy.', 'Jada told Marcus that she broke it.', 'The ball knocked the trophy off the shelf.'],
                    'Her favorite food does not change what happens. The other choices are key events.'],
                ['open', OPEN_SWBST_Q, '<b>Somebody:</b> Jada <b>Wanted:</b> to hide that she broke Marcus\'s trophy <b>But:</b> the secret made her feel awful <b>So:</b> she told him the truth <b>Then:</b> they glued it back together. → Jada tried to hide that she broke her brother\'s trophy, but the secret made her feel awful, so she told him the truth, and then they fixed it together.', SWBST_CHECK],
            ],
        },
        {
            title: 'The Kite That Would Not Fly', kind: 'poem', poem: true,
            paras: [
                'My kite was bright red with a long blue tail.<br>I ran down the hill like a ship under sail.<br>I tugged on the string and I gave it a throw —<br>It flipped in the air and crashed down below.',
                'I tried it again by the old maple tree;<br>It tangled in branches as fast as could be.<br>I tried by the pond, and it dove for the reeds.<br>I tried by the garden — it landed in weeds.',
                'My sister said, "Stop! Let the wind do its part.<br>Stand still, face the breeze, let it lift from the start."<br>So I stood very still till the tall grasses bent,<br>Then I let out the string, and up, up it went!',
                'It climbed past the treetops, it climbed past the hill,<br>It danced with the swallows — it\'s dancing there still.<br>Now when something is hard and I want to give in,<br>I think of that kite, and I try once again.',
            ],
            qs: [
                ['sum', 'A child\'s kite keeps crashing, but after taking a sister\'s advice to wait for the wind, the child flies it high and learns to keep trying.',
                    ['A child runs down a hill with a red kite.', 'The kite lands in some weeds by the garden.', 'A child\'s kite keeps crashing, so the child buys a bigger kite at the store.'],
                    'This choice covers all four stanzas: the problem, the advice, the success and the lesson. Nobody buys a new kite in the poem.'],
                ['theme', 'If you keep trying and learn from your mistakes, you can succeed.',
                    ['Kites.', 'The kite gets caught in a maple tree.', 'If something doesn\'t work the first time, you should give up.'],
                    'The last two lines say it: "when something is hard… I try once again." The other choices are a topic, one event, and the opposite lesson.'],
                ['mc', 'Which sentence best sums up stanza 2?', 'The kite keeps crashing in different places.',
                    ['The kite gets tangled in a maple tree.', 'The kite finally flies high.', 'The sister gives the speaker advice.'],
                    'Stanza 2 has four lines. What happens in all of them?',
                    'Every line of stanza 2 tells another place where the kite crashes. The maple tree is only one of them.'],
                ['mc', 'What finally helped the kite fly?', 'The speaker waited for the wind and let out the string, as the sister said.',
                    ['The speaker ran faster down the hill.', 'The speaker threw the kite harder.', 'The speaker fixed the kite\'s tail.'],
                    'Reread stanza 3.',
                    'Stanza 3 says the speaker "stood very still till the tall grasses bent," then let out the string.'],
                ['drop', 'The kite had a long blue tail.',
                    ['The kite crashed again and again.', 'The sister told the speaker to let the wind do its part.', 'The kite finally flew high.'],
                    'The color of the tail does not matter to what happens. The other three are the key events.'],
                ['open', OPEN_THEME_Q, '<b>Theme:</b> If you keep trying and learn from your mistakes, you can succeed. <b>Event:</b> After crashing many times, the speaker listened to the sister, waited for the wind, and the kite flew.', THEME_CHECK],
            ],
        },
        {
            title: 'The Man on Maple Street', kind: 'realistic fiction',
            paras: [
                'Everyone on Maple Street said Mr. Hale was grumpy. He never waved, he wore the same gray coat every day, and his yard was full of strange piles of wood. When Owen\'s ball rolled under Mr. Hale\'s fence, Owen\'s friends shook their heads. "Forget it," said Bea. "He\'ll yell at you."',
                'But it was Owen\'s only ball. He took a deep breath and knocked on the door. Mr. Hale opened it, frowning, with sawdust in his eyebrows. "My ball went in your yard," Owen said quickly. Mr. Hale grunted and walked off. Owen was sure he was in trouble.',
                'A minute later, Mr. Hale came back with the ball — and a small wooden birdhouse. "Made too many," he said. "You want one?" Behind him, Owen could see a whole workshop full of birdhouses, each one painted a different color.',
                'It turned out the piles of wood were for building. Mr. Hale made birdhouses and gave them to the nature center for the park. He didn\'t wave because his eyes were weak, and he could not see faces from across the street. He wore the gray coat because his wife had sewn it for him many years ago.',
                'By the end of the summer, Owen was helping in the workshop every Saturday, and even Bea came to paint. "I can\'t believe we were scared of him," she whispered one day, dipping her brush in yellow. Owen just smiled. He was glad he had knocked.',
            ],
            qs: [
                ['sum', 'The kids think Mr. Hale is grumpy, but when Owen knocks to get his ball back, he finds a kind man who builds birdhouses, and they become friends.',
                    ['Owen\'s ball rolls under Mr. Hale\'s fence, and his friends tell him to forget it.', 'Bea paints a birdhouse yellow.', 'Owen gets his ball back, and Mr. Hale teaches him to play the violin.'],
                    'The best summary goes from the beginning (everyone thinks he is grumpy) to the end (they become friends). There is no violin in the story.'],
                ['theme', 'You should get to know people before you decide what they are like.',
                    ['Birdhouses.', 'Owen gets his ball back from Mr. Hale\'s yard.', 'It is smart to stay away from people who seem different.'],
                    'Everything the kids guessed about Mr. Hale was wrong. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 4, 'The reasons for Mr. Hale\'s "grumpy" behavior turn out to be harmless.',
                    ['Mr. Hale gives birdhouses to the nature center.', 'Mr. Hale yells at the children.', 'Owen helps in the workshop every Saturday.'],
                    'Paragraph 4 explains the wood, the waving and the coat — every "grumpy" clue has a harmless reason. Mr. Hale never yells.'],
                ['mc', 'How do Bea\'s feelings about Mr. Hale change?', 'At first she is afraid of him, but later she can\'t believe she ever was.',
                    ['At first she likes him, but later she is afraid of him.', 'She is afraid of him the whole time.', 'She never meets him.'],
                    'Compare what Bea says in paragraph 1 with what she says in paragraph 5.',
                    'In paragraph 1 Bea warns that he will yell; in paragraph 5 she paints in his workshop and says, "I can\'t believe we were scared of him."'],
                ['drop', 'Mr. Hale had sawdust in his eyebrows.',
                    ['Owen knocked on Mr. Hale\'s door to get his ball back.', 'Mr. Hale turned out to be kind and generous.', 'Owen began helping Mr. Hale build birdhouses.'],
                    'The sawdust is a small, fun detail. The other choices are the main events.'],
                ['open', OPEN_SWBST_Q, '<b>Somebody:</b> Owen <b>Wanted:</b> to get his ball back from Mr. Hale\'s yard <b>But:</b> everyone said Mr. Hale was grumpy <b>So:</b> he bravely knocked on the door <b>Then:</b> he found out Mr. Hale was kind, and they became friends. → Owen wanted his ball back from grumpy-seeming Mr. Hale, so he knocked anyway and found out Mr. Hale was kind, and they became friends.', SWBST_CHECK],
            ],
        },
        {
            title: 'Crow and the Shiny Things', kind: 'fable',
            paras: [
                'Crow loved anything that sparkled. One morning she found a silver button by the river and carried it to her nest high in the old oak. It glittered in the sun, and Crow felt rich.',
                'But one shiny thing was not enough. The next day she brought home a bottle cap. Then a key, a spoon, a bracelet and a whole handful of marbles. Every day the pile grew, and every day Crow wanted more. "Your nest is getting heavy," warned Squirrel from the next branch. Crow just laughed. "A nest can never be too full of treasure!"',
                'One afternoon Crow dragged home the shiniest thing yet: a small metal pie pan. She tugged it up onto the pile. The thin branch holding her nest creaked, bent, and then — SNAP! Nest, button, spoon, marbles and pie pan all crashed to the ground and rolled away into the tall grass.',
                'Crow sat alone on a bare branch. She had lost her treasures, and worse, she had lost her home. Squirrel climbed down and helped her gather twigs for a new nest. As they worked, Crow spotted the silver button glinting in the grass. She tucked it gently into the new nest and left it at that.',
                '"Only one?" asked Squirrel. Crow nodded. "One is plenty," she said. "It turns out I had enough all along."',
            ],
            qs: [
                ['sum', 'Crow keeps collecting shiny things until her nest is so heavy that the branch breaks; after losing everything, she learns that one treasure is enough.',
                    ['Crow finds a silver button by the river and puts it in her nest.', 'Crow drags a metal pie pan up to her nest.', 'Crow collects shiny things, and Squirrel steals them while she sleeps.'],
                    'This choice has the problem, the result and the lesson. Squirrel never steals anything — he helps her.'],
                ['theme', 'Being greedy can make you lose what you already have.',
                    ['Crows.', 'Crow\'s nest falls out of the oak tree.', 'The more things you own, the happier you will be.'],
                    'Crow\'s wanting more and more makes her lose her treasures and her home. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 2, 'Crow keeps adding treasures and ignores Squirrel\'s warning.',
                    ['Crow brings home a bottle cap.', 'Crow\'s nest falls to the ground.', 'Squirrel helps Crow build a new nest.'],
                    'Paragraph 2 is about the pile growing and Crow laughing at the warning. The bottle cap is only one item; the others happen later.'],
                ['mc', 'What does Crow learn by the end of the fable?', 'She already had enough, and wanting more cost her a lot.',
                    ['She should build her nest on a thicker branch so it can hold more treasure.', 'Squirrels cannot be trusted.', 'Pie pans are the best treasure of all.'],
                    'Reread what Crow says in the last paragraph.',
                    'Crow says, "One is plenty… I had enough all along," and keeps only one button. She does not try to hold more.'],
                ['drop', 'One of Crow\'s treasures was a bracelet.',
                    ['Crow\'s nest became too heavy, and the branch broke.', 'Crow lost her home and her treasures.', 'Crow decided that one treasure was enough.'],
                    'One item on the list does not change the story. The other three are key events.'],
                ['open', OPEN_THEME_Q, '<b>Theme:</b> Being greedy can make you lose what you already have. <b>Event:</b> Crow kept adding treasures until the branch snapped and she lost her nest and everything in it.', THEME_CHECK],
            ],
        },
        {
            title: 'The Fisherman and the Lantern', kind: 'folktale',
            paras: [
                'Long ago, in a village by the sea, there lived a fisherman named Kofi. One evening he rowed home with a small catch — just enough fish for his own supper. On the dock sat an old woman he had never seen before. Her cheeks were thin, and she looked very tired.',
                '"Good evening, Grandmother," said Kofi. "Have you eaten today?" The woman shook her head. Kofi looked at his basket. If he gave her his fish, he would go to bed hungry. He thought for only a moment. Then he handed her the two largest fish and wished her a good night.',
                'Weeks later, a terrible storm blew in while Kofi was far out at sea. The waves rose like hills, and the clouds swallowed the moon. Kofi could not see the shore. He rowed and rowed, but he had no idea which way was home.',
                'Then, through the rain, he saw a tiny light swinging back and forth on the cliff. He rowed toward it with all his strength until his boat scraped onto the sand. There on the cliff stood the old woman, holding a lantern high above her head.',
                '"You fed me when you had little," she said. "Tonight, I could give you light." From then on, the old woman lived in the village, and on every stormy night, a lantern glowed on the cliff to guide the fishermen home.',
            ],
            qs: [
                ['sum', 'Kofi shares his small supper with a hungry old woman, and later, when he is lost in a storm, she guides him home with her lantern.',
                    ['Kofi rows home with a small catch and meets an old woman on the dock.', 'During the storm, the waves rise like hills.', 'Kofi gives the old woman fish, and she pays him with a bag of gold coins.'],
                    'The best summary links the kind act to the reward at the end. There are no gold coins in the story.'],
                ['theme', 'Kindness you show to others often comes back to you.',
                    ['Fishing.', 'Kofi gives two fish to an old woman.', 'You should take care of yourself first and not share.'],
                    'Kofi\'s kindness is returned when the woman saves him. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 3, 'Kofi gets lost at sea during a terrible storm.',
                    ['The clouds cover the moon.', 'The old woman lights a lantern on the cliff.', 'Kofi catches a lot of fish.'],
                    'Paragraph 3 is about the storm and Kofi not knowing the way home. The moon is one detail; the lantern comes in paragraph 4.'],
                ['mc', 'Which sentence from the story best shows Kofi\'s kindness?', q1('Then he handed her the two largest fish and wished her a good night.'),
                    [q1('He rowed and rowed, but he had no idea which way was home.'), q1('One evening he rowed home with a small catch — just enough fish for his own supper.'), q1('Kofi could not see the shore.')],
                    'Look for a sentence where Kofi does something for someone else.',
                    'Kofi gives away the biggest fish even though he will go hungry. The other sentences are about the storm or his catch.'],
                ['drop', 'The old woman\'s cheeks were thin.',
                    ['Kofi gave his fish to a hungry old woman.', 'Kofi was lost in a storm.', 'The old woman\'s lantern guided Kofi home.'],
                    'Her thin cheeks are a describing detail. The other three are the key events.'],
                ['open', OPEN_SWBST_Q, '<b>Somebody:</b> Kofi <b>Wanted:</b> to help a hungry old woman <b>But:</b> he had only enough fish for himself <b>So:</b> he gave her his two biggest fish <b>Then:</b> when he was lost in a storm, she guided him home with a lantern. → Kofi gave his supper to a hungry old woman even though he had little, and later, when he was lost in a storm, she guided him home with her lantern.', SWBST_CHECK],
            ],
        },
        {
            title: "Lena's Turn", kind: 'realistic fiction',
            paras: [
                'Every spring, Oakdale Elementary held a poetry assembly, and every fourth grader had to read a poem on stage. Lena had written a good poem about her grandmother\'s garden. The problem wasn\'t the poem. The problem was the stage.',
                'Just thinking about all those faces made Lena\'s hands sweat. "What if my voice cracks? What if I forget the words?" she asked her mom. Her mom said, "Being brave doesn\'t mean you\'re not scared. It means you do it anyway." Lena wasn\'t sure she believed that.',
                'So Lena practiced. She read her poem to the mirror, to her dog Biscuit, and to her little brother, who fell asleep halfway through. She practiced in the backyard, speaking loudly enough to reach the fence. Each time, her voice grew a little steadier.',
                'On the day of the assembly, Lena\'s knees shook as she walked to the microphone. For a second her mind went blank. Then she looked down at the first line, took a breath, and began. Her voice wobbled at first, but by the second verse it was strong and clear.',
                'When she finished, the gym filled with applause. Her teacher gave her a thumbs-up, and her grandmother, sitting in the third row, was wiping her eyes. Lena walked back to her seat feeling ten feet tall. She had been scared the whole time — and she had done it anyway.',
            ],
            qs: [
                ['sum', 'Lena is terrified of reading her poem at the school assembly, but she practices again and again, and even though she is scared, she reads it well and feels proud.',
                    ['Lena writes a poem about her grandmother\'s garden for the assembly.', 'Lena\'s little brother falls asleep while she practices.', 'Lena reads her poem at the assembly and wins first prize in the contest.'],
                    'This choice covers the problem, what Lena does and how it ends. The assembly is not a contest, so there is no prize.'],
                ['theme', 'Being brave means doing something even when you feel afraid.',
                    ['Poetry.', 'Lena reads a poem about her grandmother\'s garden.', 'If something scares you, you should avoid it.'],
                    'Mom says it in paragraph 2, and Lena proves it in paragraph 5. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 3, 'Lena practices her poem many times, and her voice grows steadier.',
                    ['Lena reads her poem to her dog.', 'Lena reads her poem on stage.', 'Lena\'s mom tells her what bravery means.'],
                    'All of paragraph 3 is about practicing. Reading to the dog is only one example.'],
                ['mc', 'How does Lena change from paragraph 2 to paragraph 5?', 'She goes from doubting she can do it to feeling proud that she did.',
                    ['She goes from loving the stage to being afraid of it.', 'She stops feeling scared before she walks on stage.', 'She decides not to read her poem.'],
                    'Compare how Lena feels in paragraph 2 with how she feels in paragraph 5.',
                    'In paragraph 2 she worries and isn\'t sure; in paragraph 5 she feels "ten feet tall." She was still scared the whole time.'],
                ['drop', 'Lena\'s dog is named Biscuit.',
                    ['Lena was afraid to read on stage.', 'Lena practiced many times.', 'Lena read her poem even though she was scared.'],
                    'The dog\'s name does not change what happens. The other three are key ideas.'],
                ['open', OPEN_THEME_Q, '<b>Theme:</b> Being brave means doing something even when you are afraid. <b>Event:</b> Lena\'s knees shook and her mind went blank, but she still read her poem to the whole school.', THEME_CHECK],
            ],
        },
        {
            title: 'Two Captains', kind: 'realistic fiction',
            paras: [
                'Sam and Ruby had been best friends since kindergarten, but on the first day of summer vacation they could not agree on anything. They had found a pile of old boards and a big cardboard box behind Ruby\'s garage, and both of them wanted to build a fort.',
                '"It should be a castle with a tower," said Sam. "No, a spaceship with a control panel," said Ruby. Sam grabbed the box. Ruby grabbed the boards. Each of them started building alone on opposite sides of the yard, and neither said a word for an hour.',
                'Sam\'s tower kept tipping over because he had no boards to hold it up. Ruby\'s spaceship had no roof because she had no cardboard. By lunchtime, both forts were lying in heaps on the grass, and both friends were hot, tired and grumpy.',
                'Ruby sat down next to Sam. "Your tower idea is actually pretty cool," she admitted. Sam kicked at the dirt. "Your control panel is better than anything I thought of." They looked at the boards and the box. Slowly, they started to grin.',
                'By the end of the day, the yard held a castle-spaceship: a cardboard tower held up by strong boards, with a control panel drawn in marker on the inside wall. It was the best fort either of them had ever built, and they spent the rest of the summer flying it to the moon and defending it from dragons.',
            ],
            qs: [
                ['sum', 'Sam and Ruby argue about what kind of fort to build, and each one fails working alone, but when they combine their ideas and materials, they build a great castle-spaceship.',
                    ['Sam and Ruby find a pile of boards and a box behind Ruby\'s garage.', 'Sam wants to build a castle with a tower.', 'Sam and Ruby argue about the fort, so Ruby\'s dad builds it for them.'],
                    'This choice has the problem, what goes wrong and how they solve it. Ruby\'s dad is not in the story.'],
                ['theme', 'People can do more by working together and sharing ideas than by working alone.',
                    ['Forts.', 'Sam builds a tower that keeps tipping over.', 'It is better to do things your own way without anyone\'s help.'],
                    'Alone, both forts fall apart; together, they build their best fort ever. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 3, 'Working alone, neither friend can finish a fort.',
                    ['Sam\'s tower tips over.', 'The friends decide to work together.', 'Ruby draws a control panel in marker.'],
                    'Paragraph 3 shows that both forts fail. Sam\'s tower is only half of that.'],
                ['mc', 'What is the main problem in the story?', 'Sam and Ruby can\'t agree, so each tries to build a fort alone.',
                    ['Sam and Ruby can\'t find anything to build with.', 'It is too hot to play outside.', 'Ruby\'s parents won\'t let them build a fort.'],
                    'What goes wrong between the two friends in paragraphs 1 and 2?',
                    'They have plenty of boards and cardboard; the problem is that they won\'t work together.'],
                ['drop', 'The control panel was drawn in marker.',
                    ['Sam and Ruby each tried to build a fort alone.', 'Neither fort worked.', 'They combined their ideas to build one fort.'],
                    'What the control panel was drawn with is a small detail. The other three are key events.'],
                ['open', OPEN_THEME_Q, '<b>Theme:</b> Working together and sharing ideas gets better results than working alone. <b>Event:</b> When Sam and Ruby combined the box and the boards, they built the best fort either had ever made.', THEME_CHECK],
            ],
        },
        {
            title: 'Pickles Goes Missing', kind: 'realistic fiction',
            paras: [
                'Dev was thrilled when Ms. Ortiz chose him to take Pickles, the class hamster, home for the weekend. She handed him the cage, a bag of food and a checklist. "Fresh water every morning, food every evening, and always — always — latch the cage door," she said. Dev nodded. "No problem."',
                'On Saturday, Dev\'s cousins came over to play video games. Dev fed Pickles in a hurry so he could get back to the game. He dropped in a few seeds, shut the cage door and dashed off without checking the latch.',
                'An hour later, the cage was empty. Dev\'s heart pounded. He and his cousins searched under the couch, behind the bookshelf and inside every shoe in the closet. No Pickles. Dev felt sick. Ms. Ortiz and the whole class had trusted him.',
                'Then Dev remembered something from the class hamster chart: hamsters like dark, cozy places, and they get hungry at night. He set a small pile of seeds on the floor of the dark laundry room and waited quietly. Just after nine o\'clock, a little nose poked out from behind the dryer. Dev scooped Pickles up gently and latched the cage — twice.',
                'On Monday, Dev told Ms. Ortiz the whole story, including the part he wasn\'t proud of. She listened and said, "Thank you for being honest, and for figuring out how to find him." From then on, Dev used a checklist for everything, even his own chores. He had learned that when people trust you with something, rushing is not an option.',
            ],
            qs: [
                ['sum', 'Dev rushes while caring for the class hamster and it escapes, but he uses what he knows about hamsters to find it, tells his teacher the truth, and learns to be more careful.',
                    ['Ms. Ortiz picks Dev to take the class hamster home for the weekend.', 'Dev and his cousins look inside every shoe in the closet.', 'Pickles escapes, and Dev buys a new hamster so that no one will know.'],
                    'This choice covers the mistake, the search, the ending and the lesson. Dev never buys a new hamster — he finds Pickles.'],
                ['theme', 'When someone trusts you with a job, you need to do it carefully.',
                    ['Hamsters.', 'Pickles hides behind the dryer.', 'Having fun is more important than finishing your jobs.'],
                    'The last sentence says it: when people trust you, rushing is not an option. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 4, 'Dev uses what he knows about hamsters to catch Pickles.',
                    ['Pickles comes out just after nine o\'clock.', 'Dev searches under the couch.', 'Dev tells Ms. Ortiz the whole story.'],
                    'In paragraph 4, Dev remembers the hamster chart and uses it to lure Pickles out. The time is one small detail.'],
                ['mc', 'Why did Pickles escape?', 'Dev rushed and did not check that the cage was latched.',
                    ['Dev\'s cousins opened the cage.', 'Dev forgot to feed Pickles.', 'The cage was broken.'],
                    'Reread paragraph 2.',
                    'Paragraph 2 says Dev "dashed off without checking the latch." He did feed Pickles, and nobody else opened the cage.'],
                ['drop', 'Dev looked inside every shoe in the closet.',
                    ['Dev rushed and left the cage unlatched.', 'Dev found Pickles by thinking about what hamsters like.', 'Dev told Ms. Ortiz the truth.'],
                    'The shoes are just one place he looked. The other three are key events.'],
                ['open', OPEN_THEME_Q, '<b>Theme:</b> When someone trusts you with a job, you should do it carefully. <b>Event:</b> Dev rushed to get back to his game, didn\'t latch the cage, and the class hamster escaped.', THEME_CHECK],
            ],
        },
        {
            title: 'The Lunch Box', kind: 'realistic fiction',
            paras: [
                'On Kenji\'s first day at his new school, he opened his lunch box and froze. Inside were two onigiri — rice balls wrapped in dark seaweed — that his grandmother had made that morning. All around him, kids were eating sandwiches. A boy across the table pointed. "What is that black stuff?"',
                'Kenji\'s face burned. He snapped the lid shut and said he wasn\'t hungry. For the rest of the week, he ate his onigiri quickly in the library, hidden behind a big book about sharks. He told his grandmother the food was fine, but he didn\'t tell her he was hiding.',
                'On Friday, a girl named Amara found him in the library. "Is that sushi?" she asked, sitting down. "It\'s onigiri," Kenji mumbled. "Rice balls. My grandma makes them." Amara\'s eyes went wide. "Can I try one? My dad makes jollof rice, and nobody here knows what that is either."',
                'Kenji handed her half. Amara took a bite and grinned. "This is amazing. Can you bring an extra one on Monday? I\'ll bring you some jollof." Kenji felt something loosen in his chest. Maybe his lunch wasn\'t so strange after all.',
                'The next week, Kenji and Amara ate in the cafeteria and traded bites. Soon three other kids wanted to try. When Kenji\'s grandmother asked how school was going, he told her the truth: "Everyone wants to try your onigiri. Can you make more?"',
            ],
            qs: [
                ['sum', 'Kenji is embarrassed by the onigiri in his lunch and hides to eat it, but when Amara tries one and loves it, he becomes proud of his food and shares it.',
                    ['Kenji opens his lunch box on his first day and sees two rice balls.', 'Kenji hides behind a big book about sharks.', 'Kenji hides his lunch until his grandmother starts packing sandwiches instead.'],
                    'This choice has the problem, the turning point (Amara) and the ending. Grandma never switches to sandwiches.'],
                ['theme', 'You should be proud of who you are and where you come from.',
                    ['Lunch.', 'Kenji eats his lunch in the library.', 'It is best to hide what makes you different.'],
                    'Kenji stops hiding and shares his family\'s food proudly. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 2, 'Kenji is so embarrassed that he hides to eat his lunch.',
                    ['Kenji reads a book about sharks.', 'Kenji tells his grandmother that he is hiding.', 'Kenji eats in the cafeteria with Amara.'],
                    'Paragraph 2 is about hiding. He does NOT tell his grandmother, and the cafeteria comes later.'],
                ['mc', 'How does Amara help Kenji change?', 'She is curious about his food and loves it, which helps him feel proud of it.',
                    ['She tells the boy who pointed to stop being mean.', 'She teaches him how to make jollof rice.', 'She asks the teacher to let him eat in the library.'],
                    'Reread paragraphs 3 and 4. What does Amara say and do?',
                    'Amara asks to try his onigiri, says "This is amazing," and wants more. After that, Kenji feels his lunch isn\'t so strange.'],
                ['drop', 'Kenji hid behind a big book about sharks.',
                    ['Kenji felt embarrassed about his lunch.', 'Amara tried an onigiri and loved it.', 'Kenji began eating and sharing his lunch in the cafeteria.'],
                    'What the book was about is a small detail. The other three are key events.'],
                ['open', OPEN_SWBST_Q, '<b>Somebody:</b> Kenji <b>Wanted:</b> to fit in at his new school <b>But:</b> a boy laughed at his onigiri <b>So:</b> he hid in the library to eat <b>Then:</b> Amara tried one and loved it, and Kenji proudly shared his lunch. → Kenji hid his onigiri because a boy laughed at it, but when Amara tried one and loved it, he became proud of his lunch and shared it.', SWBST_CHECK],
            ],
        },
        {
            title: 'The Blue Ribbon', kind: 'realistic fiction',
            paras: [
                'Priya and Hallie had been drawing together since second grade. When the town library announced an art contest for fourth graders, they both entered. Priya painted a sunset over the lake. Hallie drew her grandfather\'s hands, wrinkled and holding a cup of tea, in plain pencil.',
                'On the day of the awards, the librarian pinned a blue first-place ribbon next to Hallie\'s drawing. Priya\'s painting got nothing at all. Everyone crowded around Hallie. Priya forced a smile, but inside she felt hot and twisted, as if she had swallowed a thundercloud. She left without saying a word.',
                'For the next three days, Priya avoided Hallie. She walked the long way to class and sat at a different lunch table. Hallie waved at her in the hallway, but Priya pretended not to see. Staying angry was tiring, and lunch was boring without someone to laugh with. Priya noticed she had stopped drawing, too.',
                'On Friday, Priya found Hallie alone on the swings. "I was jealous," Priya admitted, sitting down next to her. "Your drawing really was the best. I should have told you." Hallie let out a long breath. "I thought you were mad at me for winning," she said. "I almost wished I hadn\'t won."',
                'The next week, the librarian asked Hallie to design a mural for the children\'s room. Hallie asked if Priya could help paint it. The two friends spent every afternoon on ladders, mixing colors and sketching ideas. When the mural was finished, both of their names were painted in the corner, side by side.',
            ],
            qs: [
                ['sum', 'Priya is jealous when her best friend Hallie wins an art contest and avoids her, but after she admits her feelings and congratulates Hallie, the two friends paint a mural together.',
                    ['Priya paints a sunset, and Hallie draws her grandfather\'s hands for a library contest.', 'Priya sits at a different lunch table.', 'Priya is jealous when Hallie wins, so she enters the next contest and wins first place herself.'],
                    'This choice tells the problem (jealousy), the turning point (Priya admits it) and the ending (the mural). The others tell only the beginning, one small detail, or something that never happens.'],
                ['theme', 'Being happy for a friend\'s success is better than being jealous.',
                    ['Art contests.', 'Hallie wins a blue ribbon.', 'When a friend does better than you, you should stay away from them.'],
                    'Jealousy makes Priya lonely and unhappy; when she tells Hallie her drawing was the best, the friendship grows. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 3, 'Priya avoids Hallie, and staying angry makes her lonely and unhappy.',
                    ['Priya walks the long way to class.', 'Priya tells Hallie that she was jealous.', 'The librarian pins a ribbon next to Hallie\'s drawing.'],
                    'Paragraph 3 is about Priya avoiding Hallie and how bad that feels. The long way to class is only one example; the other choices come from paragraphs 2 and 4.'],
                ['mc', 'How does Hallie feel while Priya is avoiding her?', 'She thinks Priya is mad at her for winning, and she almost wishes she hadn\'t won.',
                    ['She is glad to have time away from Priya.', 'She is angry that Priya\'s painting did not win anything.', 'She does not notice that Priya is avoiding her.'],
                    'Reread what Hallie says at the end of paragraph 4.',
                    'Hallie says, "I thought you were mad at me for winning… I almost wished I hadn\'t won." She also kept waving at Priya, so she did notice and did not want time apart.'],
                ['drop', 'Hallie\'s drawing was done in plain pencil.',
                    ['Hallie won the art contest, and Priya\'s painting did not.', 'Priya was jealous and avoided Hallie.', 'Priya told Hallie the truth, and they painted a mural together.'],
                    'What Hallie drew with is a small detail. The other three are the key events.'],
                ['open', OPEN_THEME_Q, '<b>Theme:</b> Being happy for a friend\'s success is better than being jealous. <b>Event:</b> Priya was miserable while she avoided Hallie, but after she told Hallie her drawing was the best, they became close again and painted a mural together.', THEME_CHECK],
            ],
        },
        {
            title: "Heron's Song", kind: 'fable',
            paras: [
                'Every morning, Heron stood in the shallow marsh on her long, thin legs and listened to the songbirds. Wren trilled, Robin warbled and Finch whistled a tune so sweet that the cattails seemed to sway along. Heron sighed. Her own voice was a rough, rusty croak.',
                '"I will learn to sing like them," Heron decided. She practiced from sunrise to sunset. She stretched her neck and opened her long beak, but out came only "GRAWK!" The frogs giggled. Heron was so busy practicing that she forgot to fish, and day after day she grew thinner and grumpier.',
                'Then one night, a great storm rolled over the hills. Rain poured until the creek spilled over its banks and flooded the meadow. In the morning, Rabbit, Mouse and three young quail were trapped on a tiny island of grass, with cold, rushing water all around them. Wren, Robin and Finch fluttered above them, singing worried songs, but songs could not carry anyone across.',
                'Heron waded straight into the flood. Her long legs reached the bottom where smaller animals would have been swept away. One by one, she carried the trapped animals on her back to dry ground. Last of all came Mouse, clinging to her feathers and shivering.',
                '"Thank you, Heron," squeaked Mouse. "No one else could have done that." That evening, Heron went back to her favorite fishing spot. When the songbirds began their evening song, she listened happily and did not try to join in. She had a gift of her own, and she was proud of it.',
            ],
            qs: [
                ['sum', 'Heron tries so hard to sing like the songbirds that she stops fishing, but when a flood traps the small animals, her long legs let her rescue them, and she becomes proud of her own gift.',
                    ['Heron listens to Wren, Robin and Finch sing every morning.', 'The frogs giggle when Heron croaks.', 'Heron practices until she finally sings as sweetly as Finch.'],
                    'This choice covers the problem, the turning point (the flood) and how Heron changes. The others tell only the beginning, one small detail, or something that never happens — Heron never learns to sing.'],
                ['theme', 'Everyone has special strengths, so be proud of who you are instead of wishing to be someone else.',
                    ['Birds.', 'Heron carries Mouse across the flood.', 'You will be happiest if you try to be exactly like everyone else.'],
                    'Heron is miserable while she copies the songbirds, but she saves the day with her own long legs. The other choices are a topic, one event, and the opposite lesson.'],
                ['para', 2, 'Heron tries hard to sing like the songbirds, but she can\'t, and she stops taking care of herself.',
                    ['The frogs giggle at Heron.', 'Heron carries the small animals to dry ground.', 'A storm floods the meadow.'],
                    'Paragraph 2 is about Heron\'s practicing and what it costs her. The giggling frogs are one detail; the other choices come from paragraphs 3 and 4.'],
                ['mc', 'Why couldn\'t the songbirds help the trapped animals?', 'They could sing and fly, but they could not carry anyone across the water.',
                    ['They were asleep during the storm.', 'They were too busy laughing at Heron.', 'They did not care about the other animals.'],
                    'Reread the last sentence of paragraph 3.',
                    'The songbirds "fluttered above them, singing worried songs, but songs could not carry anyone across." They cared, but they did not have the right gift.'],
                ['drop', 'Mouse was the last animal Heron carried.',
                    ['Heron tried to sing like the songbirds and forgot to fish.', 'A flood trapped some small animals.', 'Heron used her long legs to carry them to safety.'],
                    'The order in which Heron carried the animals is a small detail. The other three are the key events.'],
                ['open', OPEN_SWBST_Q, '<b>Somebody:</b> Heron <b>Wanted:</b> to sing like the songbirds <b>But:</b> her voice was only a croak, and she forgot to fish <b>So:</b> when a flood trapped small animals, she waded in and carried them to safety <b>Then:</b> she was proud of her own gift. → Heron wanted to sing like the songbirds, but she could only croak; then, when a flood trapped the small animals, her long legs let her rescue them, and she became proud of her own gift.', SWBST_CHECK],
            ],
        },
    ];

    // ── Nonfiction passages ──
    //   ['main', right, wrongs, sol]     main idea of the whole article
    //   ['flaw', summary, type, sol]     what is wrong with this summary? (type: narrow | opinion | extra | ok)
    const SUM_CHECK = ['I started with the main idea of the whole article', 'I included 2–3 of the most important details', 'I left out small details, examples and opinions', 'I used my own words'];
    const OPEN_SUM_Q = 'Write a summary of the article in 2–3 sentences. Start with the main idea, then add 2–3 key details in your own words.';

    const ARTICLES = [
        {
            title: 'The Secret Language of Honeybees',
            paras: [
                'A honeybee hive can hold tens of thousands of bees, and they all need food. Flowers are full of nectar and pollen, but the best patches can be miles away. So how do bees tell each other where to find them? They dance.',
                'When a forager bee finds a good patch of flowers, she flies back to the hive and performs a "waggle dance" on the honeycomb. She walks in a straight line while shaking her body from side to side. Then she circles back and does it again, over and over.',
                'The dance is a map. The direction of the straight line shows the other bees which way to fly, compared with the position of the sun. The longer the bee waggles, the farther away the flowers are. Other bees crowd around her, touching her with their antennae and picking up the scent of the flowers on her body.',
                'Scientists figured out the meaning of the dance in the 1940s. An Austrian scientist named Karl von Frisch spent years watching bees and moving dishes of sugar water to different places. In 1973 he shared a Nobel Prize for his work.',
                'Thanks to the waggle dance, a hive can send many workers straight to the best food instead of having each bee search on its own. It is a remarkable way for animals to share information.',
            ],
            qs: [
                ['sum', 'Honeybees do a waggle dance that tells other bees which way to fly and how far to go to find flowers, which helps the hive gather food.',
                    ['Karl von Frisch studied bees and shared a Nobel Prize in 1973.', 'Honeybees do a waggle dance to show where flowers are, and bees are the coolest insects in the world.', 'Honeybees dance to show where flowers are, and they also dance to warn the hive about bears.'],
                    'The best summary covers the whole article. One choice tells only paragraph 4, one adds an opinion, and one adds something the article never says.'],
                ['main', 'Honeybees use a dance to show other bees where food is.',
                    ['A hive can hold tens of thousands of bees.', 'Bees need nectar and pollen.', 'Karl von Frisch watched bees for many years.'],
                    'Every paragraph is about the waggle dance. The other choices are single details.'],
                ['para', 3, 'The dance shows both the direction and the distance to the flowers.',
                    ['Other bees touch the dancer with their antennae.', 'The dancing bee shakes her body from side to side.', 'Scientists figured out the dance in the 1940s.'],
                    'Paragraph 3 explains what the dance means: which way and how far. The antennae are one detail; the other choices come from paragraphs 2 and 4.'],
                ['drop', 'Karl von Frisch moved dishes of sugar water to different places.',
                    ['The direction of the dance shows which way to fly.', 'The length of the waggle shows how far away the flowers are.', 'The dance lets a hive send many workers straight to food.'],
                    'How the scientist did his experiments is a small detail. The other three explain the main idea.'],
                ['flaw', 'Karl von Frisch was an Austrian scientist who studied bees in the 1940s and shared a Nobel Prize in 1973.', 'narrow',
                    'Everything in it is true, but it only tells paragraph 4. It leaves out the main idea: the waggle dance shows bees where food is.'],
                ['open', OPEN_SUM_Q, 'Honeybees use a "waggle dance" to tell each other where to find flowers. The direction of the dance shows which way to fly, and the length of the waggle shows how far. This lets the hive send many workers straight to the best food.', SUM_CHECK],
            ],
        },
        {
            title: 'Wilma Rudolph: From Leg Brace to Gold',
            paras: [
                'When Wilma Rudolph was born in Tennessee in 1940, no one would have guessed she would one day be called the fastest woman in the world. She was born early, was very small and was often sick. When she was about four years old, she caught polio, a disease that weakened her left leg. Doctors said she might never walk normally.',
                'Wilma\'s family refused to give up. Her mother drove her about fifty miles each way to a hospital for treatment twice a week. At home, her brothers and sisters took turns rubbing her leg. For years Wilma wore a heavy metal brace. Then, when she was about twelve, she was finally able to walk without it.',
                'Once Wilma could move freely, she seemed to want to make up for lost time. She starred on her high school basketball team, and a college track coach noticed how fast she was. At just sixteen, she won a bronze medal in a relay race at the 1956 Olympics.',
                'Her greatest moment came at the 1960 Olympics in Rome, Italy. Wilma won three gold medals: in the 100-meter dash, the 200-meter dash and the 4 × 100-meter relay. She was the first American woman to win three gold medals in track and field at a single Olympics.',
                'After she retired from racing, Wilma became a teacher and coach and started a foundation to help young athletes. She often told young people that hard times do not have to stop you. Her own life proved it.',
            ],
            qs: [
                ['sum', 'Wilma Rudolph overcame polio and a leg brace with her family\'s help and became an Olympic runner who won three gold medals in 1960.',
                    ['Wilma Rudolph\'s mother drove her to a hospital far away for treatment.', 'Wilma Rudolph overcame polio to win three gold medals, and she was the greatest athlete who ever lived.', 'Wilma Rudolph overcame polio and later became the first woman to coach a men\'s Olympic team.'],
                    'The best summary covers her childhood, her comeback and her Olympic wins. The others tell one detail, add an opinion, or add a claim that is not in the article.'],
                ['main', 'Wilma Rudolph overcame a serious illness to become an Olympic champion.',
                    ['Polio is a disease that weakens muscles.', 'The 1960 Olympics were held in Rome, Italy.', 'Wilma played basketball in high school.'],
                    'The whole article follows Wilma from illness to gold medals. The others are single details.'],
                ['para', 2, 'With her family\'s help, Wilma slowly learned to walk without a brace.',
                    ['Wilma\'s brothers and sisters rubbed her leg.', 'Wilma caught polio when she was about four.', 'Wilma won three gold medals.'],
                    'Paragraph 2 is about her family helping her until she could walk without the brace. Rubbing her leg is only one way they helped.'],
                ['drop', 'The 1960 Olympics took place in Rome, Italy.',
                    ['Wilma had polio as a child and wore a leg brace.', 'With her family\'s help, she learned to walk without the brace.', 'She won three gold medals at the 1960 Olympics.'],
                    'Where the Olympics were held is a small detail. The other three are the key points of her story.'],
                ['flaw', 'Wilma Rudolph overcame polio and a leg brace to win three Olympic gold medals, and she is the best role model anyone could ever have.', 'opinion',
                    'The first part is a good summary, but "the best role model anyone could ever have" is the writer\'s opinion, not a fact from the article.'],
                ['open', OPEN_SUM_Q, 'Wilma Rudolph overcame a serious illness to become an Olympic champion. As a child she had polio and wore a leg brace, but with her family\'s help she learned to walk without it. In 1960 she won three gold medals in running.', SUM_CHECK],
            ],
        },
        {
            title: 'Why Do Leaves Change Color?',
            paras: [
                'Every fall, the trees in many parts of North America put on a show. Green leaves turn yellow, orange, red and purple. It looks as if the trees are being painted, but many of the colors were hiding inside the leaves all along.',
                'During spring and summer, leaves are full of a green chemical called chlorophyll. Chlorophyll helps a tree use sunlight to make its food. There is so much chlorophyll that its green color covers up everything else in the leaf.',
                'In the fall, the days get shorter and the nights get cooler. Trees get ready for winter by slowing down and finally stopping their food-making. The chlorophyll breaks down, and the green fades away. Now the yellow and orange colors that were there all along can be seen.',
                'Reds and purples work a little differently. Some trees, like many maples, actually make new red chemicals in the fall. Bright, sunny days and cool nights help them make more, which is why some autumns are more colorful than others.',
                'Finally, the tree seals off each leaf where it joins the branch, and the leaf falls. The tree rests through the winter, and in spring it grows fresh green leaves to start the cycle again.',
            ],
            qs: [
                ['sum', 'In the fall, trees stop making food and their green chlorophyll breaks down, so hidden yellows and oranges show; some trees also make new reds before the leaves drop.',
                    ['Many maple trees make new red chemicals in the fall.', 'Leaves change color when their chlorophyll breaks down, and fall is the most beautiful season of the year.', 'Leaves change color when their chlorophyll breaks down, and the brightest colors are always found in Vermont.'],
                    'The best summary explains the whole process. The others tell one detail, add an opinion, or add something the article never says.'],
                ['main', 'Fall colors appear when trees stop making food and the green color fades.',
                    ['Chlorophyll helps trees make food.', 'Some autumns are more colorful than others.', 'Trees grow new leaves in the spring.'],
                    'The article explains why leaves change color. The other choices are single details.'],
                ['para', 3, 'When the days get shorter, trees stop making food, the green fades, and hidden yellows and oranges show.',
                    ['The nights get cooler in the fall.', 'Some trees make new red chemicals.', 'The leaves fall from the branches.'],
                    'Paragraph 3 explains the whole change from green to yellow and orange. Cooler nights are one detail; reds come in paragraph 4.'],
                ['drop', 'The changing leaves look as if the trees are being painted.',
                    ['Chlorophyll makes leaves green and covers up other colors.', 'In the fall, the chlorophyll breaks down.', 'Yellow and orange colors were hidden in the leaf all along.'],
                    'The "painted" comparison is a fun way to begin, but it is not a key fact. The other three explain the main idea.'],
                ['flaw', 'In the fall, chlorophyll breaks down so the hidden colors show, and squirrels later use the fallen leaves to build their nests.', 'extra',
                    'The article never mentions squirrels or nests. A summary may only include ideas from the text.'],
                ['open', OPEN_SUM_Q, 'Leaves change color in the fall because trees stop making food. The green chlorophyll breaks down, so the yellow and orange that were hidden can be seen, and some trees make new reds. Then the leaves fall, and new green ones grow in spring.', SUM_CHECK],
            ],
        },
        {
            title: "Sleep: Your Brain's Night Shift",
            paras: [
                'You might think nothing happens when you sleep. In fact, your body and brain are very busy. Sleep experts say that kids from ages 6 to 12 need about 9 to 12 hours of sleep each night, but many kids get much less.',
                'Sleep helps your brain learn. While you sleep, your brain sorts through what happened during the day and stores important memories. Students who sleep well often remember spelling words, math facts and new ideas better the next day.',
                'Sleep also helps your body grow and heal. While you sleep, your body releases a chemical that helps you grow, repairs your muscles and fights off germs. That is one reason doctors tell you to rest when you are sick.',
                'Not getting enough sleep can cause problems. Tired kids may have trouble paying attention, feel grumpy, or get hurt more easily because their reactions are slower.',
                'Experts suggest a few simple habits: go to bed at the same time each night, turn off screens about an hour before bed, and keep your bedroom dark and quiet. A good night\'s sleep is one of the easiest ways to have a better day.',
            ],
            qs: [
                ['sum', 'Kids need 9 to 12 hours of sleep because sleep helps the brain learn and the body grow and heal, and a few simple habits can help kids sleep better.',
                    ['Doctors tell people to rest when they are sick.', 'Kids need lots of sleep to learn and grow, and bedtime is the best part of the day.', 'Kids need lots of sleep to learn and grow, and sleeping with a night-light makes kids smarter.'],
                    'The best summary covers why sleep matters and how to get it. The others tell one detail, add an opinion, or add a claim that is not in the article.'],
                ['main', 'Getting enough sleep is important for kids\' brains and bodies.',
                    ['Kids should turn off screens an hour before bed.', 'The brain stores memories.', 'Tired kids feel grumpy.'],
                    'Every paragraph explains why sleep matters. The other choices are single details.'],
                ['para', 2, 'Sleep helps the brain store what you learned.',
                    ['Kids need 9 to 12 hours of sleep.', 'Students remember spelling words better.', 'Sleep helps the body fight germs.'],
                    'Paragraph 2 is about sleep and learning. Spelling words are just one example.'],
                ['drop', 'Doctors tell you to rest when you are sick.',
                    ['Kids need about 9 to 12 hours of sleep.', 'Sleep helps the brain learn and remember.', 'Sleep helps the body grow and heal.'],
                    'The doctor sentence is an example. The other three are main points.'],
                ['flaw', 'Experts say to go to bed at the same time each night, turn off screens before bed, and keep your room dark and quiet.', 'narrow',
                    'These tips are only paragraph 5. The summary leaves out the main idea — why sleep is so important.'],
                ['open', OPEN_SUM_Q, 'Kids need about 9 to 12 hours of sleep because sleep is important for the brain and body. Sleep helps you remember what you learned and helps your body grow and heal. Habits like a regular bedtime and no screens before bed help.', SUM_CHECK],
            ],
        },
        {
            title: 'The First Ferris Wheel',
            paras: [
                'In 1889, Paris built the Eiffel Tower for a world\'s fair, and people everywhere were amazed. A few years later, Chicago was getting ready for its own world\'s fair, and its planners wanted something even more impressive. They asked engineers for ideas.',
                'A young bridge engineer named George Ferris had a bold plan: a giant wheel that would carry people high into the sky. Many people laughed. They said a wheel that big would collapse. But Ferris had built strong steel bridges, and he was sure he could do it.',
                'The wheel opened in June 1893. It stood 264 feet tall — about as high as a 25-story building. It had 36 cars, each about the size of a bus, and every car could hold 60 people. Riders could see for miles across the city and Lake Michigan.',
                'The wheel was a huge success. About one and a half million people rode it during the fair. They paid 50 cents, which was a lot of money then, for a ride that lasted about twenty minutes.',
                'The first Ferris wheel was later taken apart, but the idea spread around the world. Today, Ferris wheels turn at fairs, piers and amusement parks on every continent except Antarctica — all thanks to an engineer whom others had laughed at.',
            ],
            qs: [
                ['sum', 'For the 1893 Chicago world\'s fair, George Ferris built a giant wheel that people said would fail, but it was a huge success, and Ferris wheels are now found around the world.',
                    ['The Ferris wheel had 36 cars that could each hold 60 people.', 'George Ferris built a giant wheel for the Chicago fair, and Ferris wheels are more fun than roller coasters.', 'George Ferris built a giant wheel for the Chicago fair, and later he helped build the Eiffel Tower too.'],
                    'The best summary covers the plan, the success and what came after. The others tell one detail, add an opinion, or add something false that is not in the article.'],
                ['main', 'George Ferris built the first Ferris wheel, and it became a world-famous success.',
                    ['The Eiffel Tower was built in 1889.', 'Riders paid 50 cents for a ride.', 'Chicago is next to Lake Michigan.'],
                    'The article is about Ferris and his wheel. The other choices are single details.'],
                ['para', 2, 'George Ferris had an idea for a giant wheel and believed he could build it, even though others doubted him.',
                    ['George Ferris had built steel bridges.', 'The wheel was 264 feet tall.', 'The wheel was taken apart after the fair.'],
                    'Paragraph 2 is about Ferris\'s bold plan and the people who laughed. The bridges are one detail; the others come from later paragraphs.'],
                ['drop', 'Riders could see Lake Michigan from the top.',
                    ['Ferris built a giant wheel for the 1893 fair.', 'People said the wheel would collapse.', 'The wheel was a huge success.'],
                    'The view is an interesting detail but not a key point. The other three tell the main story.'],
                ['flaw', 'George Ferris built a giant wheel for the 1893 Chicago fair, and it made him the richest man in America.', 'extra',
                    'The article never says Ferris got rich. A summary may only include ideas from the text.'],
                ['open', OPEN_SUM_Q, 'George Ferris built the first Ferris wheel for the 1893 world\'s fair in Chicago. People said it would collapse, but it was 264 feet tall and about one and a half million people rode it. Today Ferris wheels are found all over the world.', SUM_CHECK],
            ],
        },
        {
            title: 'Monarchs on the Move',
            paras: [
                'Every fall, millions of orange-and-black monarch butterflies in eastern North America begin an amazing trip. They fly south as far as 3,000 miles to spend the winter in the mountains of central Mexico. It is one of the longest journeys made by any insect.',
                'The butterflies that make this trip are special. Most monarchs live only about two to six weeks. But the monarchs born at the end of summer can live as long as eight or nine months. Their bodies are built for the long journey and the long winter rest.',
                'In Mexico, the monarchs gather in fir forests high in the mountains. So many butterflies cluster on the trees that the branches bend under their weight. The cool mountain air helps them stay still and save energy until spring.',
                'In spring, the monarchs fly north and lay eggs on milkweed plants, the only food monarch caterpillars eat. Their children and grandchildren continue the trip north over the summer. It takes several generations to get all the way back.',
                'Scientists still don\'t fully understand how monarchs find a place they have never been. They think the butterflies use the sun, and possibly Earth\'s magnetic field, as guides. People can help monarchs by planting milkweed in their yards and gardens.',
            ],
            qs: [
                ['sum', 'Each fall, a special long-living generation of monarch butterflies flies up to 3,000 miles to Mexico for the winter, and in spring several generations make their way back north.',
                    ['Monarch caterpillars eat only milkweed.', 'Monarchs fly up to 3,000 miles to Mexico each fall, and they are the most beautiful butterflies on Earth.', 'Monarchs fly up to 3,000 miles to Mexico each fall, and there they build nests out of leaves.'],
                    'The best summary covers the trip south, the special generation and the trip back. The others tell one detail, add an opinion, or add something not in the article.'],
                ['main', 'Monarch butterflies make a long migration to Mexico and back each year.',
                    ['Monarch caterpillars eat milkweed.', 'Fir trees grow in the mountains of Mexico.', 'Some monarchs live only a few weeks.'],
                    'The article follows the monarchs\' journey. The other choices are single details.'],
                ['para', 2, 'The monarchs born late in summer live much longer, so they can make the trip.',
                    ['Most monarchs live two to six weeks.', 'Monarchs cluster on fir trees.', 'Monarchs lay eggs on milkweed.'],
                    'Paragraph 2 explains why the traveling monarchs are special. "Two to six weeks" is only part of it.'],
                ['drop', 'The branches bend under the weight of the butterflies.',
                    ['Monarchs fly up to 3,000 miles to Mexico.', 'The monarchs that migrate live much longer than other monarchs.', 'It takes several generations to return north.'],
                    'The bending branches are a vivid detail, not a key point. The other three explain the migration.'],
                ['flaw', 'In Mexico, monarchs cluster in fir forests, and the cool air helps them rest until spring.', 'narrow',
                    'This only tells paragraph 3. It leaves out the main idea: the long migration south and back.'],
                ['open', OPEN_SUM_Q, 'Monarch butterflies make a huge migration every year. In fall, a special generation that lives eight or nine months flies up to 3,000 miles to Mexico. In spring they fly north and lay eggs, and several generations finish the trip back.', SUM_CHECK],
            ],
        },
        {
            title: 'Coral Reefs: Cities Under the Sea',
            paras: [
                'A coral reef may look like a garden of colorful rocks, but it is actually built by tiny animals. Each coral polyp is a soft creature, often smaller than a pencil eraser. It builds a hard skeleton of limestone around itself. Over hundreds and thousands of years, the skeletons of millions of polyps pile up to form a reef.',
                'Reefs are some of the busiest places on Earth. They cover less than one percent of the ocean floor, yet about a quarter of all ocean species live on or around them. Fish, sea turtles, crabs, sea stars and sharks all find food and shelter in the reef\'s cracks and caves.',
                'Reefs help people, too. They protect coastlines by breaking up big waves during storms. Millions of people depend on reef fish for food, and visitors from around the world come to snorkel and dive.',
                'Today, many reefs are in danger. When ocean water gets too warm, corals lose the tiny algae that live inside them and give them food and color. The corals turn white, which is called bleaching. If the water stays too warm for too long, the corals can die. Pollution also harms reefs.',
                'Scientists and volunteers are working to protect reefs. Some grow young corals in underwater "nurseries" and plant them on damaged reefs. Others work to keep beaches and water clean. Healthy reefs mean a healthier ocean for everyone.',
            ],
            qs: [
                ['sum', 'Coral reefs are built by tiny animals and are home to a huge number of sea creatures, but warm water and pollution are harming them, so people are working to protect them.',
                    ['Coral polyps are often smaller than a pencil eraser.', 'Coral reefs are built by tiny animals and are in danger, and snorkeling is the best vacation there is.', 'Coral reefs are built by tiny animals, and the biggest reef is so large it can be seen from space.'],
                    'The best summary covers what reefs are, why they matter and what threatens them. The others tell one detail, add an opinion, or add a fact that is not in the article.'],
                ['main', 'Coral reefs are important living places that are in danger and need protection.',
                    ['Coral polyps build skeletons of limestone.', 'Sea turtles live near reefs.', 'Some scientists grow corals in nurseries.'],
                    'The article covers what reefs are, why they matter and how to save them. The others are single details.'],
                ['para', 4, 'Warm water and pollution are harming coral reefs.',
                    ['Algae give corals their color.', 'Reefs protect coastlines from big waves.', 'Volunteers keep beaches clean.'],
                    'Paragraph 4 is about the dangers to reefs. The algae are one detail; the others come from paragraphs 3 and 5.'],
                ['drop', 'A coral polyp is often smaller than a pencil eraser.',
                    ['Reefs are built by tiny animals called polyps.', 'About a quarter of all ocean species live around reefs.', 'Warm water can cause coral bleaching.'],
                    'The polyp\'s exact size is a small detail. The other three are key facts.'],
                ['flaw', 'Coral reefs are built by tiny animals and are now in danger, and I think that is the saddest thing in the whole world.', 'opinion',
                    'The first part is fine, but "the saddest thing in the whole world" is the writer\'s own feeling. A summary leaves out opinions.'],
                ['open', OPEN_SUM_Q, 'Coral reefs are important living places that are in danger. They are built by tiny animals and are home to about a quarter of all ocean species. Warm water and pollution are harming them, so people are working to protect them.', SUM_CHECK],
            ],
        },
        {
            title: 'From Bottle to Backpack',
            paras: [
                'When you drop a plastic bottle into a recycling bin, its journey is just beginning. A truck carries it to a building called a materials recovery facility, where workers and machines sort all the recycling.',
                'Sorting is the first big step. Conveyor belts carry paper, metal, glass and plastic past screens, magnets and even jets of air that separate them. The plastics are then sorted by type, because different kinds of plastic melt at different temperatures and cannot all be recycled together.',
                'Next, the bottles are squashed into giant bales and shipped to a recycling plant. There they are washed to remove labels, glue and leftover juice. Then they are chopped into tiny flakes.',
                'The flakes are melted and shaped into small pellets. Factories buy these pellets to make new products. Old plastic bottles can become new bottles, carpet, park benches — and even the fleece of a jacket or the fabric of a backpack.',
                'Recycling only works if people do their part. Rinse your bottles, put only items your town accepts in the bin, and never toss in plastic bags unless the rules say so, because they can jam the sorting machines.',
            ],
            qs: [
                ['sum', 'Recycled plastic bottles are sorted, cleaned, chopped into flakes and melted into pellets that factories use to make new products, so people should recycle carefully.',
                    ['Plastic bottles are washed to remove labels and glue.', 'Plastic bottles are sorted, cleaned and melted into pellets for new products, and recycling is the most important job in the world.', 'Plastic bottles are sorted, cleaned and melted into pellets, and a bottle becomes a new product in just one hour.'],
                    'The best summary covers every step and the advice at the end. The others tell one detail, add an opinion, or add a claim that is not in the article.'],
                ['main', 'Plastic bottles go through several steps to become new products.',
                    ['Plastic bags can jam sorting machines.', 'Trucks carry recycling to a sorting building.', 'Fleece jackets can be made from bottles.'],
                    'The article follows a bottle step by step. The other choices are single details.'],
                ['para', 2, 'At the facility, recycling is sorted by material, and plastics are sorted by type.',
                    ['Magnets pull out the metal.', 'The bottles are chopped into flakes.', 'Factories buy plastic pellets.'],
                    'Paragraph 2 is all about sorting. Magnets are only one sorting tool.'],
                ['drop', 'Old bottles can be made into park benches.',
                    ['First, the recycling is sorted.', 'Then the bottles are washed and chopped into flakes.', 'The flakes are melted into pellets that factories use.'],
                    'Park benches are one example of a new product. The other three are the main steps.'],
                ['flaw', 'Plastic bottles are sorted, washed, chopped and melted into pellets for new products, and the city pays people ten cents for every bottle.', 'extra',
                    'The article never says anyone is paid for bottles. A summary may only include ideas from the text.'],
                ['open', OPEN_SUM_Q, 'Recycled plastic bottles go through several steps to become new products. They are sorted, washed and chopped into flakes, then melted into pellets that factories use to make things like bottles, carpet and backpacks. People can help by recycling the right way.', SUM_CHECK],
            ],
        },
        {
            title: 'Volcanoes: Mountains of Fire',
            paras: [
                'Deep under your feet, Earth is very hot. In some places, rock melts into a thick liquid called magma. Magma is lighter than the solid rock around it, so it slowly rises toward the surface and collects in pockets underground.',
                'When enough pressure builds up, magma pushes through cracks and bursts out of the ground. Once magma reaches the surface, it is called lava. Some volcanoes explode violently, blasting ash and rock high into the sky. Others ooze lava gently, like thick syrup pouring from a jar.',
                'Each time a volcano erupts, lava and ash cool and harden around the opening. Layer by layer, over many years, they build up into a mountain. Some of the world\'s tallest mountains, like Mauna Kea in Hawaii, are volcanoes.',
                'Volcanoes can be dangerous, but they also help. Volcanic ash makes soil very rich, so farmers often grow crops near old volcanoes. Some countries, like Iceland, use the heat from underground to warm homes and make electricity.',
                'Scientists called volcanologists watch volcanoes closely. They measure small earthquakes, changes in the shape of the ground, and gases coming from the volcano. These clues help them warn people before a big eruption.',
            ],
            qs: [
                ['sum', 'Volcanoes form when magma rises and erupts as lava, building mountains layer by layer; they can be dangerous but also helpful, and scientists watch them to warn people.',
                    ['Iceland uses underground heat to warm homes.', 'Volcanoes form when magma rises and erupts, and they are the scariest things on Earth.', 'Volcanoes form when magma rises and erupts, and there are more volcanoes under the ocean than on land.'],
                    'The best summary covers how volcanoes form, how they help and harm, and how scientists watch them. The others tell one detail, add an opinion, or add a fact that is not in the article.'],
                ['main', 'Volcanoes form from rising magma, and they can both harm and help people.',
                    ['Magma is lighter than solid rock.', 'Mauna Kea is in Hawaii.', 'Volcanologists measure earthquakes.'],
                    'The article explains how volcanoes work and what they do. The other choices are single details.'],
                ['para', 3, 'Layers of cooled lava and ash build up over time to form a volcanic mountain.',
                    ['Mauna Kea is a volcano.', 'Some lava oozes like syrup.', 'Volcanic ash makes soil rich.'],
                    'Paragraph 3 explains how the mountain is built. Mauna Kea is just one example.'],
                ['drop', 'Some lava oozes like thick syrup pouring from a jar.',
                    ['Magma rises and erupts as lava.', 'Layers of lava and ash build up into mountains.', 'Scientists watch for clues to warn people of eruptions.'],
                    'The syrup comparison helps you picture lava, but it is not a key point. The other three are.'],
                ['flaw', 'Volcanologists measure small earthquakes, changes in the ground and gases to warn people about eruptions.', 'narrow',
                    'This only tells paragraph 5. It leaves out what volcanoes are and how they form.'],
                ['open', OPEN_SUM_Q, 'Volcanoes form when hot magma rises and erupts as lava. Layers of lava and ash build up into mountains over time. Volcanoes can be dangerous, but they also make rich soil and give heat, and scientists watch them to warn people.', SUM_CHECK],
            ],
        },
        {
            title: 'The Octopus: Ocean Escape Artist',
            paras: [
                'With eight arms, no bones and three hearts, the octopus already seems like a creature from another planet. But what really surprises scientists is how clever it is.',
                'Octopuses are excellent problem solvers. In aquariums, they have learned to unscrew the lids of jars to reach a crab inside. Some have even squeezed out of their tanks through tiny gaps, which is possible because an octopus has no bones to get in the way.',
                'They are also masters of disguise. Special cells in an octopus\'s skin let it change color, and even the bumpiness of its skin, in less than a second. It can look like a rock, a patch of seaweed or the sandy sea floor.',
                'An octopus\'s arms are amazing, too. Each arm has hundreds of suckers that can grab, feel and even taste. In fact, about two-thirds of an octopus\'s nerve cells are in its arms, so the arms can do some "thinking" on their own.',
                'Because octopuses are so smart, many aquariums give them puzzles and toys to keep them busy. Scientists study them to learn how intelligence works in animals that are very different from us.',
            ],
            qs: [
                ['sum', 'Octopuses are clever animals that solve problems, disguise themselves by changing color, and use arms that can feel, taste and even "think," so scientists study them closely.',
                    ['Octopuses can unscrew jar lids to reach a crab.', 'Octopuses are clever animals with amazing arms, and they are the weirdest creatures in the ocean.', 'Octopuses are clever animals with amazing arms, and they live in every ocean on Earth.'],
                    'The best summary covers all their abilities and why scientists care. The others tell one detail, add an opinion, or add a fact that is not in the article.'],
                ['main', 'Octopuses are very intelligent animals with amazing abilities.',
                    ['Octopuses have three hearts.', 'Aquariums give octopuses toys.', 'Octopuses can look like rocks.'],
                    'Every paragraph shows how clever or amazing octopuses are. The other choices are single details.'],
                ['para', 3, 'Octopuses can quickly change how they look in order to hide.',
                    ['Octopuses can look like seaweed.', 'Octopuses can open jars.', 'Octopus arms have suckers.'],
                    'Paragraph 3 is about disguise. Looking like seaweed is just one example.'],
                ['drop', 'An octopus has three hearts.',
                    ['Octopuses can solve problems like opening jars.', 'Octopuses change color to hide.', 'An octopus\'s arms can feel, taste and do some "thinking."'],
                    'Three hearts is a fun fact, but the article is about how clever octopuses are. The other three support that idea.'],
                ['flaw', 'Octopuses solve problems, change color to hide and have amazing arms, and they would make the best pets ever.', 'opinion',
                    'The first part is a good summary, but "the best pets ever" is the writer\'s opinion. A summary leaves out opinions.'],
                ['open', OPEN_SUM_Q, 'Octopuses are very intelligent animals. They can solve problems such as opening jars, change color in less than a second to hide, and use arms that can feel, taste and even "think." Scientists study them to learn about intelligence.', SUM_CHECK],
            ],
        },
        {
            title: 'Guide Dogs: Partners on Four Legs',
            paras: [
                'For a person who is blind, crossing a busy street or finding a doorway can be a challenge. Many blind people use a long white cane to feel what is in front of them. Others choose a partner with four legs: a guide dog.',
                'Guide dogs are often Labrador retrievers, golden retrievers or German shepherds, because these breeds tend to be smart, calm and eager to work. A guide dog puppy spends its first year or so living with a volunteer family. The family teaches it good manners and takes it to stores, buses and busy sidewalks so it gets used to the world.',
                'Next, the dog goes to a training school for several months. It learns to stop at curbs and stairs, walk around obstacles and lead its partner through crowds. It even learns "intelligent disobedience": if its partner says "Forward!" but a car is coming, the dog refuses to move.',
                'When training is done, the dog is matched with a blind person whose walking speed and way of life fit the dog\'s personality. The two practice together for a few weeks before they go home as a team.',
                'If you see a guide dog in a harness, remember that it is working. Don\'t pet it, feed it or call to it without asking its partner first. A distracted guide dog could lead its partner into danger.',
            ],
            qs: [
                ['sum', 'Guide dogs are raised by volunteer families and then trained for months to lead blind people safely, so people should not distract them while they work.',
                    ['Guide dogs are often Labrador retrievers, golden retrievers or German shepherds.', 'Guide dogs are carefully trained to lead blind people safely, and they are the smartest animals in the world.', 'Guide dogs are carefully trained to lead blind people safely, and each dog works for exactly ten years.'],
                    'The best summary covers how guide dogs are raised and trained and why you shouldn\'t distract them. The others tell one detail, add an opinion, or add a claim that is not in the article.'],
                ['main', 'Guide dogs go through careful training so they can help blind people get around safely.',
                    ['Many blind people use a white cane.', 'Puppies live with volunteer families for about a year.', 'Guide dogs stop at curbs and stairs.'],
                    'Every paragraph is about how guide dogs are trained and how they help. The other choices are single details.'],
                ['para', 3, 'At training school, the dog learns the skills it needs to lead its partner safely.',
                    ['The dog learns to stop at curbs.', 'The puppy lives with a volunteer family.', 'The dog is matched with a blind person.'],
                    'Paragraph 3 is about everything the dog learns at school. Stopping at curbs is only one skill; the other choices come from paragraphs 2 and 4.'],
                ['drop', 'Volunteer families take puppies on buses.',
                    ['Volunteer families raise guide dog puppies.', 'Guide dogs train for months to lead blind people safely.', 'People should not distract a working guide dog.'],
                    'Riding the bus is one example of what the families do. The other three are the main points of the article.'],
                ['flaw', 'If you see a guide dog in a harness, you should not pet it, feed it or call to it, because it is working.', 'narrow',
                    'This only tells paragraph 5. It leaves out the main idea: how guide dogs are raised and trained to help blind people.'],
                ['open', OPEN_SUM_Q, 'Guide dogs are carefully trained to help blind people get around safely. Puppies live with volunteer families first, then spend months at a training school learning to stop at curbs, avoid obstacles and even refuse an unsafe command. Because they are working, people should not distract them.', SUM_CHECK],
            ],
        },
        {
            title: 'From Bean to Bar',
            paras: [
                'Chocolate does not start out in a factory. It starts on a tree. Cacao trees grow in hot, rainy places near the equator, such as West Africa and Central and South America. Their fruits, called pods, grow right out of the trunk and are about the size of a football.',
                'Inside each pod are about thirty to fifty seeds, called cacao beans, wrapped in a sweet white pulp. Farmers scoop out the beans and pile them under banana leaves for about a week. During this time the beans ferment, which helps them develop their chocolate flavor. Then the beans are spread out to dry in the sun.',
                'The dried beans are shipped to chocolate makers around the world. There, the beans are roasted, which makes them smell rich and toasty. Machines crack the shells and blow them away, leaving small pieces called nibs.',
                'The nibs are ground until they turn into a thick, dark paste. Chocolate makers mix this paste with sugar, and sometimes milk, and stir it for hours to make it smooth. Finally, the chocolate is warmed and cooled very carefully so it will be shiny and snap cleanly when you break it.',
                'From pod to candy bar, chocolate takes many steps and many hands. The next time you unwrap a piece, you might think about the farmers and chocolate makers who helped it reach you.',
            ],
            qs: [
                ['sum', 'Chocolate comes from the beans of cacao trees, which farmers ferment and dry and chocolate makers roast, grind and mix with sugar.',
                    ['Cacao pods grow right out of the tree trunk.', 'Cacao beans are fermented, dried, roasted and ground to make chocolate, and dark chocolate is the most delicious kind.', 'Cacao beans are fermented, dried, roasted and ground to make chocolate, and most chocolate is made in Switzerland.'],
                    'The best summary follows the beans through every main step. The others tell one detail, add an opinion, or add a claim that is not in the article.'],
                ['main', 'Chocolate is made from cacao beans that go through many steps.',
                    ['Cacao trees grow near the equator.', 'The beans are covered with banana leaves.', 'Machines crack the shells of the beans.'],
                    'The article follows cacao beans step by step until they become chocolate. The other choices are single details.'],
                ['para', 2, 'Farmers take the beans out of the pods, let them ferment and then dry them.',
                    ['The beans are covered with banana leaves.', 'Each pod has thirty to fifty beans.', 'The beans are roasted until they smell toasty.'],
                    'Paragraph 2 is about the farmers\' steps. Banana leaves and the number of beans are single details, and roasting happens in paragraph 3.'],
                ['drop', 'Cacao pods are about the size of a football.',
                    ['Chocolate comes from the beans of the cacao tree.', 'Farmers ferment and dry the beans.', 'Chocolate makers roast and grind the beans and mix them with sugar.'],
                    'The size of the pods is a fun fact, not a step in making chocolate. The other three are key points.'],
                ['flaw', 'Chocolate is made from cacao beans that are fermented, dried, roasted and ground, and it is the best treat anyone could ask for.', 'opinion',
                    'The first part is a good summary, but "the best treat anyone could ask for" is the writer\'s opinion. A summary leaves out opinions.'],
                ['open', OPEN_SUM_Q, 'Chocolate is made from cacao beans in many steps. Farmers take the beans out of the pods, let them ferment and dry them in the sun. Then chocolate makers roast the beans, grind them into a paste and mix it with sugar to make smooth chocolate.', SUM_CHECK],
            ],
        },
    ];

    // ── Theme, topic or event? ──
    const THEMES = [
        'Being a good friend means listening, not just talking.', 'Hard work pays off in the end.', 'It is important to be honest, even when it is hard.',
        'Everyone makes mistakes, and what matters is learning from them.', 'Real courage means facing your fears.', 'A little kindness can change someone\'s whole day.',
        'Working together makes big jobs easier.', 'You should not judge people by how they look.', 'Being greedy can cost you what you already have.',
        'Patience helps you reach your goals.', 'Families can help each other through hard times.', 'It is okay to ask for help when you need it.',
        'Being yourself is better than pretending to be someone else.', 'Small acts of kindness can make a big difference.', 'Sharing can make everyone happier.',
        'Telling lies usually makes problems worse.', 'Never give up on your dreams, even when others doubt you.', 'True friends accept each other\'s differences.',
        'Bragging can make others stop listening to you.', 'Thinking before you act can keep you out of trouble.', 'When we take care of nature, nature takes care of us.',
        'Money cannot buy true happiness.', 'Practice helps you get better at anything.', 'Including others makes everyone feel welcome.',
        'Change can be scary, but it can also bring good things.', 'Owning up to your mistakes earns people\'s trust.', 'Even a small person can make a big difference.',
        'Listening to good advice can help you succeed.', 'Being thankful for what you have makes you happier.', 'Playing fair matters more than winning.',
    ];
    const TOPICS = ['Friendship', 'Courage', 'A lost puppy', 'Winning and losing', 'Honesty', 'Family', 'The first day of school', 'Teamwork', 'A big storm',
        'Kindness', 'Growing up', 'A soccer game', 'Moving to a new town', 'Greed', 'Patience', 'A birthday party', 'Nature', 'Hard work', 'A camping trip',
        'Fear', 'Sharing', 'A science fair', 'Grandparents', 'Pets', 'Jealousy', 'A trip to the beach', 'Responsibility', 'A magic lamp', 'Dreams', 'A spelling bee'];
    const EVENTS = [
        'Maya finds her lost puppy behind the barn.', 'Carlos wins the spelling bee by spelling "rhythm."', 'The little turtle reaches the ocean at sunrise.',
        'Grandpa teaches Aisha to fix her bike chain.', 'The team loses the final game by one point.', 'Jasmine trades her sandwich for a box of crayons.',
        'The storm knocks down the old oak tree in Eli\'s yard.', 'Noah forgets his lines during the class play.', 'The mouse escapes from the cat by hiding in a boot.',
        'Priya and her mom bake bread for the neighbors.', 'Lucas finds a twenty-dollar bill on the bus.', 'Hana moves to a new town and starts at a new school.',
        'Dmitri\'s paper airplane lands on the school roof.', 'The princess climbs out of the tower window.', 'Ms. Green\'s class plants tulips by the flagpole.',
        'Tyler breaks his mom\'s favorite vase.', 'The puppy chews up Dad\'s slipper.', 'Leila scores the winning goal in the last minute.',
        'The ant carries a crumb back to the anthill.', 'Grandma gives Owen her old fishing pole.', 'The ship reaches the island after a long storm.',
        'Zoe says sorry to her sister for reading her diary.', 'The wolf blows down the house made of straw.', 'Mateo\'s kite gets stuck in a tree.',
    ];
    const TTE = ['A theme (a lesson about life)', 'A topic (only what the story is about)', 'An event (something that happens in one story)'];

    // ── Keep it or drop it? K = key idea (keep), D = small detail / example / opinion (drop) with the reason; N = not asked about. ──
    const KD = [
        [['K', 'Camels are built for life in the desert.'], ['N', 'Their humps store fat that the body can use for energy when food is scarce.'], ['N', 'Long eyelashes and nostrils that close keep out blowing sand.'],
            ['D', 'Camels can be brown, tan or almost white.', 'Their color has nothing to do with surviving in the desert.'], ['D', 'My cousin rode a camel at the zoo last summer.', 'It is a personal story, not information about how camels survive.'], ['D', 'I think camels have the funniest faces.', 'It is an opinion, and summaries leave out opinions.']],
        [['K', 'Ella\'s dog, Rocket, slipped out of the yard during a thunderstorm.'], ['D', 'Rocket\'s collar was blue with silver stars.', 'The color of the collar does not change what happens.'], ['N', 'Ella and her dad searched the neighborhood for hours.'],
            ['D', 'They walked past the bakery, the library and the post office.', 'This list of places is a small detail; "they searched for hours" already says it.'], ['K', 'At last they found Rocket shivering under a neighbor\'s porch, safe and sound.']],
        [['K', 'Our school started a recycling program, and it cut our trash in half.'], ['N', 'Every classroom got a blue bin for paper and a green bin for cans and bottles.'], ['D', 'The green bins were a little bigger than the blue ones.', 'The size of the bins is a tiny detail.'],
            ['N', 'Fifth graders collected the bins every Friday.'], ['D', 'Fridays are my favorite day of the week anyway.', 'It is an opinion that has nothing to do with recycling.'], ['D', 'The principal wore a green shirt on the first day.', 'What the principal wore does not matter to the main idea.']],
        [['K', 'In 1903, Orville and Wilbur Wright made the first powered airplane flight.'], ['N', 'The flight took place near Kitty Hawk, North Carolina.'], ['D', 'Orville was the younger of the two brothers.', 'Which brother was older is a small fact that does not change the main idea.'],
            ['N', 'The first flight lasted only 12 seconds.'], ['K', 'Their invention changed the way people travel around the world.'], ['D', 'I would love to fly in a plane like theirs someday.', 'It is the writer\'s own wish, not a key idea.']],
        [['K', 'On the morning of the big race, Tia\'s shoelace snapped.'], ['D', 'Her shoes were bright purple.', 'The color of her shoes does not matter to the story.'], ['N', 'Her coach searched his bag but found no extra laces.'],
            ['K', 'Tia tied her shoe with a ribbon from her hair and ran the race anyway, finishing second.'], ['D', 'The ribbon had little yellow flowers on it.', 'The pattern on the ribbon is a tiny detail.'], ['D', 'The weather that day was sunny.', 'The weather does not change what happens.']],
        [['K', 'Hummingbirds need huge amounts of energy to keep their tiny bodies going.'], ['N', 'Their wings can beat about 50 times every second.'], ['N', 'To get enough fuel, they visit hundreds of flowers a day.'],
            ['D', 'The ruby-throated hummingbird has a shiny red throat.', 'The color of one kind of hummingbird is not about energy.'], ['D', 'Hummingbirds are the cutest birds I have ever seen.', 'It is an opinion, and summaries leave out opinions.']],
        [['K', 'Grandpa and Rosa planned to fly a kite at the beach, but there was no wind.'], ['D', 'Grandpa wore his old straw hat.', 'What Grandpa wore does not change what happens.'], ['N', 'They waited for an hour while seagulls circled overhead.'],
            ['D', 'One seagull had a gray spot on its wing.', 'One seagull\'s spot is a tiny detail.'], ['K', 'When the wind finally came, the kite soared so high it looked like a tiny red dot.'], ['D', 'Rosa thinks beach days are the best days.', 'It is an opinion, not an event in the story.']],
        [['K', 'Solar panels turn sunlight into electricity.'], ['N', 'Many homes put solar panels on their roofs.'], ['D', 'Our neighbors\' roof is dark gray.', 'The color of one roof has nothing to do with solar power.'],
            ['N', 'Solar energy will not run out, and it does not pollute the air while it makes electricity.'], ['K', 'Because of this, more and more families and businesses are using solar power.'], ['D', 'I think solar panels look a little like giant chocolate bars.', 'It is an opinion and a silly comparison, not a key idea.']],
        [['K', 'Sam accidentally broke Mrs. Kim\'s window with a baseball.'], ['D', 'It was a Tuesday afternoon in June.', 'The day and month do not change what happens.'], ['N', 'Sam\'s first thought was to run away.'],
            ['K', 'Instead, he knocked on Mrs. Kim\'s door, apologized, and offered to pay for the glass with his savings.'], ['D', 'Mrs. Kim had a cat named Pepper.', 'The cat has nothing to do with the problem or how it is solved.'], ['N', 'Mrs. Kim thanked him for being honest.']],
        [['K', 'Emperor penguins survive the freezing Antarctic winter by huddling together.'], ['N', 'Thousands of penguins crowd into a tight group to share warmth.'], ['N', 'They take turns moving from the cold outside edge to the warm middle.'],
            ['D', 'An emperor penguin can be more than three feet tall.', 'Their height is a fact, but it is not about how they stay warm.'], ['D', 'Penguins are my favorite animal at the aquarium.', 'It is an opinion, and summaries leave out opinions.'], ['D', 'Antarctica is at the bottom of most globes.', 'Where Antarctica is on a globe has nothing to do with huddling.']],
        [['K', 'Lucia had to give a speech to the whole school, and she was very nervous.'], ['D', 'She wore her brother\'s old blue tie.', 'What she wore does not change the story.'], ['N', 'She practiced in front of her family every night.'],
            ['D', 'Her family ate tacos on Tuesday night.', 'What they ate for dinner has nothing to do with the speech.'], ['K', 'On the big day, she gave her speech without a single mistake, and everyone clapped.']],
        [['K', 'The Statue of Liberty was a gift from the people of France to the United States.'], ['N', 'It was shipped across the ocean in hundreds of pieces and put together on an island in New York Harbor.'], ['D', 'The statue\'s pointer finger is about eight feet long.', 'It is a fun fact, but not a key idea.'],
            ['K', 'Since 1886, it has welcomed millions of visitors and stands as a symbol of freedom.'], ['D', 'When I visited, the snack bar sold great pretzels.', 'It is a personal story and an opinion, not about the statue.']],
        [['K', 'Jada and her grandma entered the town pie contest with a sweet-potato pie.'], ['D', 'Grandma\'s apron had red stripes.', 'What Grandma wore does not change what happens.'], ['N', 'The crust burned a little on one side, so they covered it with whipped cream.'],
            ['D', 'The contest was held in the high school gym.', 'Where the contest was held is a small detail.'], ['K', 'The judges loved the filling, and their pie won second place.'], ['D', 'Jada thinks sweet-potato pie is better than pumpkin pie.', 'It is an opinion, and summaries leave out opinions.']],
        [['K', 'Bats are the only mammals that can truly fly.'], ['N', 'Their wings are made of thin skin stretched between long finger bones.'], ['D', 'Some people think bats are spooky because of Halloween stories.', 'It is an aside about what some people think, not a key fact about bats.'],
            ['N', 'Many bats find insects in the dark by making sounds and listening for the echoes.'], ['K', 'By eating huge numbers of insects, bats help farmers protect their crops.'], ['D', 'I saw a bat flying over our porch last summer.', 'It is a personal story, not information about bats.']],
        [['K', 'Maple syrup is made from the sap of sugar maple trees.'], ['N', 'In late winter, farmers drill small holes in the trunks and collect the watery sap in buckets or tubes.'], ['D', 'Some farmers hang shiny silver buckets that sparkle in the sun.', 'How the buckets look has nothing to do with how syrup is made.'],
            ['N', 'The sap is boiled for hours until most of the water steams away.'], ['K', 'What is left is thick, sweet maple syrup.'], ['D', 'My uncle says syrup tastes better on waffles than on pancakes.', 'It is someone\'s opinion, and summaries leave out opinions.']],
        [['K', 'Noor could not find the library book that was due on Friday.'], ['N', 'She searched her backpack, her desk and under her bed.'], ['D', 'Her bed had a quilt with green and yellow squares.', 'The quilt does not change what happens.'],
            ['D', 'The book was about a dragon who loved to bake.', 'What the book was about does not matter to the problem of losing it.'], ['K', 'At last her little brother admitted he had borrowed it, and Noor returned it on time.']],
        [['K', 'Sharks never run out of teeth.'], ['N', 'Behind each row of teeth, new rows are always growing.'], ['N', 'When a front tooth falls out, a tooth from the row behind moves forward to take its place.'],
            ['D', 'Fossil shark teeth are often found on beaches in Florida.', 'Where people find old teeth is not about how sharks replace their teeth.'], ['K', 'Because of this, a shark may go through thousands of teeth in its lifetime.'], ['D', 'I think sharks look scary when they open their mouths.', 'It is an opinion, and summaries leave out opinions.']],
        [['K', 'Wes was afraid to put his face in the water at swim lessons.'], ['D', 'The pool was at the community center on Elm Street.', 'Where the pool was does not change the story.'], ['N', 'His teacher had him practice blowing bubbles, first in a bowl at home and then in the shallow end.'],
            ['D', 'Wes\'s goggles were orange with a stretchy strap.', 'What his goggles looked like is a tiny detail.'], ['K', 'By the end of the month, Wes was swimming across the pool with his face in the water.']],
        [['K', 'Sea turtles spend almost their whole lives in the ocean, but they lay their eggs on land.'], ['N', 'A mother turtle crawls onto a sandy beach at night, digs a hole with her flippers and lays about one hundred eggs.'], ['D', 'The sand on some beaches is almost pink.', 'The color of the sand has nothing to do with how turtles lay eggs.'],
            ['N', 'About two months later, the tiny hatchlings dig their way out and scramble toward the waves.'], ['D', 'Last summer my family saw a turtle nest roped off with orange tape.', 'It is a personal story, not information about sea turtles.']],
        [['K', 'Everyone thought field day was ruined when rain poured down all morning.'], ['N', 'Coach Rivera did not cancel it, though. Instead, she moved the games into the gym.'], ['D', 'The gym floor had just been waxed and smelled like lemons.', 'The smell of the floor does not change what happens.'],
            ['N', 'The sack race and the beanbag toss worked just as well indoors.'], ['D', 'Beanbag toss is the best game of all.', 'It is an opinion, and summaries leave out opinions.'], ['K', 'By the end of the day, everyone was cheering, and no one missed the sunshine.']],
        [['K', 'Louis Braille invented a way for blind people to read with their fingertips.'], ['N', 'As a young boy in France, he lost his sight after an accident.'], ['N', 'At fifteen, he created a code of raised dots, with each letter made from up to six dots.'],
            ['D', 'He also loved to play the organ.', 'It is true, but it is not about his invention.'], ['K', 'Today, braille is used by blind people all over the world, in many languages.'], ['D', 'I tried to read braille once, and it was really hard.', 'It is a personal story, not information about Louis Braille.']],
        [['K', 'Jonah and Ava set up a lemonade stand to raise money for new library books.'], ['D', 'Their sign was painted on an old pizza box.', 'What the sign was painted on does not change what happens.'], ['N', 'For the first hour, hardly anyone stopped.'],
            ['K', 'Then Ava had the idea to move the stand next to the soccer field, where thirsty players were finishing a game.'], ['K', 'They sold every cup in twenty minutes and raised forty-five dollars for the library.'], ['D', 'Ava thinks pink lemonade tastes better than yellow lemonade.', 'It is an opinion, and summaries leave out opinions.']],
        [['K', 'Spiders spin webs from silk that they make inside their bodies.'], ['N', 'The silk comes out of tiny tubes called spinnerets near the end of the spider\'s body.'], ['D', 'There is a spider web in the corner of my garage.', 'It is a personal story, not information about how spiders make webs.'],
            ['N', 'Some threads of a web are sticky to catch insects, and others are not, so the spider can walk without getting stuck.'], ['D', 'Spiders are not insects, because they have eight legs.', 'It is true, but it is not about webs.']],
        [['K', 'Grandpa wanted to see his new granddaughter, who lived far away, but he did not know how to make a video call.'], ['D', 'His phone was in a case with a picture of a fish on it.', 'The phone case does not change what happens.'], ['N', 'Malia showed him which buttons to press, step by step, and wrote the steps on a card.'],
            ['D', 'Malia was eating a peanut butter sandwich at the time.', 'What Malia was eating has nothing to do with the problem or how it was solved.'], ['K', 'That evening, Grandpa made the call all by himself and saw the baby smile for the first time.']],
        [['K', 'Owls are skilled hunters at night.'], ['N', 'Their huge eyes help them see in very dim light.'], ['N', 'Their hearing is so sharp that some owls can find a mouse moving under the snow just by listening.'],
            ['D', 'The snowy owl is white with dark spots.', 'The color of one kind of owl is not about how owls hunt.'], ['N', 'Soft, fringed feathers let them fly almost silently, so their prey does not hear them coming.'], ['D', 'I once heard an owl hooting outside my tent.', 'It is a personal story, not information about how owls hunt.']],
    ];
    const KD_ITEMS = [];
    KD.forEach((p, pi) => p.forEach((s, si) => { if (s[0] !== 'N') KD_ITEMS.push([pi, si]); }));
    const KD_CHOICES = ['Keep it — it is a main idea or key event', 'Drop it — it is a small detail, an extra example or an opinion'];

    // ── One-paragraph summaries. f = fiction (the "narrow" choice tells only the beginning), n = nonfiction. ──
    //   opinion and extra are endings added to the good summary, so each flawed summary has exactly ONE problem.
    const BEST = [
        { k: 'n', p: 'Earthworms are a gardener\'s best helpers. As they tunnel through the ground, they loosen the soil so air and water can reach plant roots. Worms also eat dead leaves and leave behind droppings, called castings, that are full of nutrients. A garden with lots of worms usually has healthier plants.',
            good: 'Earthworms help gardens by loosening the soil and making it richer, which helps plants grow.', narrow: 'Worm droppings are called castings.', opinion: ', and they are the most wonderful animals on Earth.', extra: ', and some worms can live for more than ten years.' },
        { k: 'n', p: 'Ancient Egyptians built huge pyramids as tombs for their kings, called pharaohs. Workers cut giant blocks of stone, some heavier than a car, and dragged them on sleds. The Great Pyramid took about twenty years to build. Inside, the pharaoh was buried with treasures for the afterlife.',
            good: 'Ancient Egyptians spent many years building giant stone pyramids as tombs for their kings.', narrow: 'The Great Pyramid took about twenty years to build.', opinion: ', and the pyramids are the most amazing buildings ever made.', extra: ', and the workers were paid with gold coins.' },
        { k: 'n', p: 'A rainbow appears when sunlight shines through raindrops. Sunlight looks white, but it is really made of many colors mixed together. Each raindrop bends the light and spreads it out into bands of color from red to violet. That is why you usually see rainbows when the sun comes out right after a shower.',
            good: 'Rainbows form when raindrops bend sunlight and spread it out into its colors.', narrow: 'Sunlight looks white.', opinion: ', and they are the prettiest thing in the sky.', extra: ', and from an airplane a rainbow can look like a full circle.' },
        { k: 'n', p: 'Sea otters use tools. An otter floats on its back and places a flat rock on its belly. Then it bangs a clam or sea urchin against the rock until the shell cracks open. Some otters even keep a favorite rock tucked in a pouch of loose skin under one arm and use it again and again.',
            good: 'Sea otters use rocks as tools to crack open shellfish, and some keep a favorite rock to use again.', narrow: 'Sea otters float on their backs.', opinion: ', and watching them is the most fun thing to do at the beach.', extra: ', and they hold paws while they sleep so they don\'t drift apart.' },
        { k: 'n', p: 'In 1969, astronaut Neil Armstrong became the first person to walk on the moon. He and Buzz Aldrin spent about two and a half hours exploring the surface outside their lander. They collected rocks, took photographs and set up an American flag. Millions of people around the world watched on television.',
            good: 'In 1969, Neil Armstrong and Buzz Aldrin became the first people to walk on the moon, where they explored and collected rocks while millions watched on TV.', narrow: 'The astronauts set up an American flag.', opinion: ', and it was the greatest day in all of history.', extra: ', and they drove a moon buggy across the surface.' },
        { k: 'n', p: 'Many cities are planting rooftop gardens. Plants on a roof soak up rainwater, which helps prevent flooding in the streets. They also keep buildings cooler in summer, so less energy is needed for air conditioning. Some rooftop gardens even grow vegetables for local restaurants.',
            good: 'Rooftop gardens help cities by soaking up rain, keeping buildings cool and sometimes growing food.', narrow: 'Some rooftop gardens grow vegetables for restaurants.', opinion: ', and every building in the world should have one.', extra: ', and many of them have beehives that make honey.' },
        { k: 'n', p: 'The cheetah is the fastest land animal. It can reach speeds of about 60 to 70 miles per hour in just a few seconds. Its long legs, bendy spine and light body are built for speed. But a cheetah can run that fast for only about thirty seconds before it must stop and rest.',
            good: 'The cheetah is built to be the fastest land animal, but it can keep up its top speed for only a short time.', narrow: 'Cheetahs have a bendy spine.', opinion: ', and it is the most beautiful cat in Africa.', extra: ', and it purrs like a house cat.' },
        { k: 'n', p: 'Long ago, people sent letters across the country by Pony Express. Riders on fast horses carried the mail in leather bags, switching to a fresh horse every ten to fifteen miles. A letter could travel from Missouri to California in about ten days. But after only eighteen months, the telegraph replaced the Pony Express because it could send messages in minutes.',
            good: 'Pony Express riders carried mail across the country in about ten days, but the much faster telegraph soon replaced them.', narrow: 'Riders switched horses every ten to fifteen miles.', opinion: ', and being a rider would have been the coolest job ever.', extra: ', and many of the stations were small log cabins.' },
        { k: 'n', p: 'Your heart is a muscle about the size of your fist. Every time it beats, it pumps blood through tubes called blood vessels to every part of your body. The blood carries oxygen and food to your cells. When you exercise, your heart beats faster to deliver more oxygen to your working muscles.',
            good: 'Your heart is a muscle that pumps blood carrying oxygen and food to your body, and it beats faster when you exercise.', narrow: 'Your heart is about the size of your fist.', opinion: ', and learning about it is super fun.', extra: ', and it beats about 100,000 times a day.' },
        { k: 'n', p: 'Recess is not just playtime. Studies show that kids who get a break to run and play are better able to pay attention in class afterward. Recess also helps kids learn to share, take turns and solve arguments with friends. For these reasons, many experts say every school day should include recess.',
            good: 'Recess helps kids pay attention and learn to get along, so many experts say every school day should have it.', narrow: 'Recess helps kids learn to take turns.', opinion: ', and tag is the best recess game.', extra: ', and most schools have recess right after lunch.' },
        { k: 'n', p: 'Bamboo is one of the fastest-growing plants on Earth. Some kinds can grow more than three feet in a single day. Even though it looks like a tree, bamboo is actually a kind of grass. People use its strong, light stems to build houses, furniture, floors and even bicycles.',
            good: 'Bamboo is a very fast-growing grass whose strong, light stems are used to build many things.', narrow: 'Bamboo can be used to make bicycles.', opinion: ', and bamboo furniture is the nicest kind.', extra: ', and giant pandas eat it for most of the day.' },
        { k: 'n', p: 'Volunteers in Bayview spent a Saturday cleaning up Willow Creek. Forty people pulled out old tires, cans and plastic bags. They also planted fifty young trees along the banks to keep the soil from washing away. By the end of the day, the creek was cleaner than it had been in years.',
            good: 'Forty volunteers cleaned trash out of Willow Creek and planted trees, leaving it cleaner than it had been in years.', narrow: 'The volunteers pulled out old tires.', opinion: ', and they are the best people in town.', extra: ', and the mayor gave each of them a medal.' },
        { k: 'n', p: 'Snowflakes form high in the clouds when tiny drops of water freeze onto specks of dust. As a snowflake falls, more water freezes onto it, and it grows six arms. Each flake takes its own path through the air, so the cold and wetness it meets are a little different. That is why no two snowflakes look exactly alike.',
            good: 'Snowflakes form when water freezes onto dust in the clouds, and each one looks different because it takes its own path as it falls.', narrow: 'Snowflakes have six arms.', opinion: ', and snow days are the best days of winter.', extra: ', and the biggest snowflake ever seen was fifteen inches wide.' },
        { k: 'f', p: 'Leah\'s science project was due Monday, but on Saturday her baking-soda volcano collapsed into a soggy mess. She almost gave up. Then her grandmother suggested building it out of clay instead of paper. Leah worked all day Sunday, and on Monday her new volcano erupted perfectly in front of the class.',
            good: 'When Leah\'s volcano collapsed, she rebuilt it with clay on her grandmother\'s advice, and it worked perfectly on Monday.', narrow: 'Leah\'s baking-soda volcano collapsed two days before it was due.', opinion: ', and it was the coolest project in the whole school.', extra: ', and she won a blue ribbon at the science fair.' },
        { k: 'f', p: 'Diego was the smallest player on his soccer team, and he usually sat on the bench. During the last game, the star forward hurt his ankle, and the coach sent Diego in. Diego darted between the bigger players, stole the ball and passed it to a teammate, who scored the winning goal.',
            good: 'Diego, the team\'s smallest player, got a chance to play when the star was hurt, and his steal led to the winning goal.', narrow: 'Diego was the smallest player and usually sat on the bench.', opinion: ', and he is the best player any team could have.', extra: ', and afterward the coach made him team captain.' },
        { k: 'f', p: 'On a camping trip, Ana and her dad realized they had forgotten the tent poles. Rain was coming. Instead of driving home, they tied a rope between two trees, hung the tent over it and staked down the corners. They stayed dry all night and laughed about their "tent sandwich" the next morning.',
            good: 'Ana and her dad forgot their tent poles, but they hung the tent on a rope between two trees and stayed dry all night.', narrow: 'Ana and her dad forgot the tent poles on their camping trip.', opinion: ', and that is the funniest thing that could ever happen on a camping trip.', extra: ', and the next day they caught three fish for breakfast.' },
        { k: 'f', p: 'Kiara found a baby bird on the sidewalk below its nest. She wanted to pick it up, but her neighbor, who worked at a wildlife center, told her to wait and watch from far away. Within an hour, the mother bird flew down and fed the baby. A few days later, it was hopping and flapping in the bushes.',
            good: 'Kiara found a baby bird, but she watched from far away as her neighbor advised, and the mother bird came back to care for it.', narrow: 'Kiara found a baby bird on the sidewalk.', opinion: ', and baby birds are the cutest animals in the world.', extra: ', and Kiara named the bird Peanut.' },
        { k: 'f', p: 'The night before the big math test, Jake realized he had left his textbook at school. He panicked. Then he called his friend Maria, who read him the practice problems over a video call. They worked through them together until bedtime. The next day, Jake got the highest score he had ever earned.',
            good: 'Jake forgot his math book before a big test, but his friend Maria helped him study over a video call, and he got his best score ever.', narrow: 'Jake left his textbook at school the night before a math test.', opinion: ', and math is the hardest subject in school.', extra: ', and the teacher gave Maria a prize for helping.' },
        { k: 'f', p: 'Grandma Lin\'s old sewing machine stopped working the week before Mei\'s school play, and Mei\'s costume wasn\'t finished. Together, they took the machine apart, found a tangle of thread jammed inside and cleaned it out. The machine hummed back to life, and the costume was ready just in time.',
            good: 'When Grandma Lin\'s sewing machine broke before the play, she and Mei cleaned out a thread jam and finished the costume in time.', narrow: 'Grandma Lin\'s sewing machine stopped working a week before the play.', opinion: ', and it was the most beautiful costume in the play.', extra: ', and Mei got the biggest part in the play.' },
        { k: 'f', p: 'Arjun\'s family moved to a town where it snowed, and he had never seen snow before. At first he was too cold to enjoy it. Then his new neighbor, Kate, showed him how to build a snow fort and lent him her extra mittens. By February, Arjun was the first one outside every time it snowed.',
            good: 'Arjun didn\'t like the snow in his new town at first, but after his neighbor Kate showed him how to have fun in it, he came to love it.', narrow: 'Arjun moved to a snowy town and had never seen snow.', opinion: ', and winter is the best season of all.', extra: ', and he learned how to ski.' },
        { k: 'f', p: 'Bear wanted the honey from a hive high in an oak tree. He climbed up, but the branch was too thin to hold him. He shook the tree, but the hive held tight. Finally, he asked Squirrel for help. Squirrel ran out along the branch and nudged loose a chunk of honeycomb, and the two friends shared it.',
            good: 'Bear couldn\'t reach the honey by himself, so he asked Squirrel for help, and they shared it.', narrow: 'Bear wanted honey from a hive high in a tree.', opinion: ', and honey is the most delicious food in the forest.', extra: ', and then the bees chased them both into the river.' },
        { k: 'f', p: 'Tomás promised to water Mrs. Patel\'s ferns while she was on vacation. On the third day, he forgot. On the fourth day, he found the ferns drooping and brown at the edges. He watered them carefully every day after that and moved them out of the hot sun. When Mrs. Patel came home, the ferns were green again, and Tomás told her what had happened.',
            good: 'Tomás forgot to water Mrs. Patel\'s ferns and they started to wilt, but he cared for them until they were healthy and then told her the truth.', narrow: 'Tomás promised to water Mrs. Patel\'s ferns while she was away.', opinion: ', and ferns are the hardest plants to take care of.', extra: ', and Mrs. Patel paid him twenty dollars.' },
        { k: 'f', p: 'Olivia\'s class was raising money for the animal shelter, but after two weeks they had only thirty dollars. Olivia had an idea: a dog wash in the school parking lot. Families brought their dogs, and students scrubbed and rinsed them for five dollars each. By the end of the day, the class had raised over four hundred dollars.',
            good: 'Olivia\'s class wasn\'t raising much money for the animal shelter, so she came up with a dog wash that raised over four hundred dollars.', narrow: 'Olivia\'s class had raised only thirty dollars after two weeks.', opinion: ', and a dog wash is the most fun way to raise money.', extra: ', and the shelter named a puppy after Olivia.' },
        { k: 'f', p: 'Max was nervous about his first sleepover at his cousin\'s house. At bedtime, he missed home and couldn\'t fall asleep. His cousin noticed and pulled out a flashlight. They told silly stories under the blanket until they were both laughing. Max fell asleep smiling and couldn\'t wait to go back.',
            good: 'Max felt homesick at his first sleepover, but his cousin cheered him up with silly flashlight stories, and he ended up loving it.', narrow: 'Max was nervous about his first sleepover.', opinion: ', and sleepovers are the best part of being a kid.', extra: ', and they made pancakes at midnight.' },
        { k: 'f', p: 'When the power went out during a storm, Zoe\'s family couldn\'t watch their movie, and Zoe was disappointed. Her mom lit candles, and her dad brought out an old board game. They played for hours, and Zoe won twice. When the lights came back on, nobody wanted to stop.',
            good: 'When a storm knocked out the power, Zoe\'s family played a board game by candlelight and had so much fun that no one wanted to stop.', narrow: 'The power went out, and Zoe\'s family couldn\'t watch their movie.', opinion: ', and board games are better than movies.', extra: ', and the storm knocked down a tree in their yard.' },
        { k: 'f', p: 'Kai found an old trumpet in his grandfather\'s attic. When he blew into it, it sounded like a honking goose. His grandfather laughed and showed him how to buzz his lips. Kai practiced every afternoon for a month. At the family reunion, he played "Happy Birthday" for his grandfather, and everyone sang along.',
            good: 'Kai found his grandfather\'s old trumpet, learned to play it with his grandfather\'s help and lots of practice, and played "Happy Birthday" at the family reunion.', narrow: 'Kai found an old trumpet in the attic, and it sounded like a goose.', opinion: ', and the trumpet is the coolest instrument there is.', extra: ', and the next year he joined the school band.' },
        { k: 'n', p: 'Hiccups happen when the diaphragm, a dome-shaped muscle below your lungs, suddenly tightens. Each time it does, air rushes into your throat, and your vocal cords snap shut, making the "hic" sound. Eating too fast or drinking fizzy drinks can set them off. Most hiccups go away on their own within a few minutes.',
            good: 'Hiccups happen when the diaphragm suddenly tightens and the vocal cords snap shut, and they usually stop on their own.', narrow: 'The diaphragm is a dome-shaped muscle.', opinion: ', and they are the most annoying thing in the world.', extra: ', and babies can even hiccup before they are born.' },
        { k: 'n', p: 'Libraries today lend much more than books. Many let people borrow tools, musical instruments, board games and even cake pans. Some have 3-D printers and sewing machines that anyone with a library card can use. Libraries also offer free classes on topics like coding and cooking.',
            good: 'Libraries today lend much more than books, including tools, games and machines, and they offer free classes too.', narrow: 'Some libraries lend cake pans.', opinion: ', and the library is the best place in any town.', extra: ', and the first public library in America opened in 1833.' },
        { k: 'n', p: 'The Great Wall of China is not one single wall. It is many walls built by different rulers over about two thousand years to protect China from invaders. Workers used stone, brick, wood and even packed earth. Watchtowers along the wall let soldiers send smoke signals to warn of attacks.',
            good: 'The Great Wall of China is really many walls, built over about two thousand years from different materials to protect China from invaders.', narrow: 'Soldiers sent smoke signals from watchtowers.', opinion: ', and it is the most impressive thing people have ever built.', extra: ', and millions of tourists walk on it every year.' },
        { k: 'f', p: 'Nadia wanted to win the class reading contest, so she counted pages instead of enjoying the stories. She skimmed so fast that she could not remember what she read. When her teacher asked about her favorite book, Nadia couldn\'t think of a single thing to say. The next month, she read slowly, chose books she loved and talked about them all the time, even though she read fewer pages.',
            good: 'Nadia rushed through books to win a reading contest but couldn\'t remember them, so she began reading slowly and choosing books she loved.', narrow: 'Nadia counted pages to try to win the reading contest.', opinion: ', and that is the best way to read.', extra: ', and she won the contest the next month.' },
        { k: 'f', p: 'Eli\'s family adopted an older dog named Waffles from the shelter. On the first night, Waffles hid under the table and wouldn\'t eat. Every evening, Eli sat on the floor nearby and read aloud in a quiet voice. After a week, Waffles crept out and rested his head on Eli\'s knee.',
            good: 'When the shy shelter dog Waffles hid from his new family, Eli sat and read to him quietly every evening until Waffles trusted him.', narrow: 'Eli\'s family adopted an older dog from the shelter.', opinion: ', and older dogs make the best pets.', extra: ', and Waffles learned to fetch the newspaper.' },
        { k: 'f', p: 'Imani\'s team had to build the tallest tower they could out of spaghetti and marshmallows. Their first tower kept falling over. Imani noticed that the bottom was too narrow, so the team built a wide triangle base. Their new tower stood almost two feet tall, the tallest in the class.',
            good: 'Imani\'s spaghetti tower kept falling, but after she saw that the base was too narrow and the team widened it, their tower was the tallest in the class.', narrow: 'Imani\'s team had to build a tower out of spaghetti and marshmallows.', opinion: ', and it was the most fun project of the year.', extra: ', and they ate the leftover marshmallows afterward.' },
        { k: 'n', p: 'Fireflies make their own light. A chemical reaction inside a firefly\'s belly gives off a cool glow without making the insect hot. Each kind of firefly flashes in its own pattern, like a secret code. Fireflies use these flashing patterns to find and recognize partners of their own kind.',
            good: 'Fireflies make their own light with a chemical reaction and flash special patterns to find partners of their own kind.', narrow: 'A firefly\'s light does not make it hot.', opinion: ', and they are the most magical insects of summer.', extra: ', and some people catch them in jars.' },
        { k: 'n', p: 'Homing pigeons can find their way home from hundreds of miles away. For thousands of years, people have used them to carry messages. A tiny note was tied to the pigeon\'s leg, and the bird flew straight back to its home loft. During wars, pigeons sometimes delivered important messages when other ways of communicating had failed.',
            good: 'Because homing pigeons can find their way home from far away, people have used them for thousands of years to carry messages, even during wars.', narrow: 'A note was tied to the pigeon\'s leg.', opinion: ', and they are much smarter than any other bird.', extra: ', and they find their way by following the smell of the ocean.' },
        { k: 'n', p: 'Brushing your teeth twice a day protects them from cavities. Germs in your mouth feed on sugar from food and make acid. The acid slowly eats holes, called cavities, into your teeth. Brushing scrubs away the germs and bits of food before they can do damage, and toothpaste with fluoride makes your teeth stronger.',
            good: 'Brushing twice a day protects your teeth by scrubbing away the germs that make cavity-causing acid, and fluoride toothpaste makes teeth stronger.', narrow: 'Cavities are holes in your teeth.', opinion: ', and mint toothpaste tastes the best.', extra: ', and you should get a new toothbrush every three months.' },
        { k: 'n', p: 'A saguaro cactus is built to save water. When it rains in the desert, its shallow roots spread out wide to soak up as much water as they can. The cactus stores the water in its thick, spongy stem, which swells up like an accordion. Instead of wide leaves, it has sharp spines, which lose much less water in the hot sun.',
            good: 'A saguaro cactus is built to save water: its wide roots soak up rain, its stem stores it, and its spines lose much less water than leaves would.', narrow: 'A saguaro\'s stem swells up like an accordion.', opinion: ', and it is the most interesting plant in the desert.', extra: ', and birds sometimes nest in holes in the cactus.' },
        { k: 'n', p: 'American Sign Language, or ASL, is a complete language that uses the hands, face and body. It has its own grammar, which is different from English grammar. Signers use facial expressions to show feelings and even to ask questions. Hundreds of thousands of people in the United States and Canada use ASL every day.',
            good: 'American Sign Language is a complete language with its own grammar that uses the hands, face and body, and many people use it every day.', narrow: 'Signers use facial expressions to ask questions.', opinion: ', and it is the most beautiful language there is.', extra: ', and it was first taught at a school in Connecticut.' },
        { k: 'n', p: 'The moon does not make its own light. It shines because sunlight bounces off it. As the moon travels around Earth, we see different amounts of its sunlit side. That is why the moon seems to change shape, from a thin crescent to a full circle and back again, about once a month.',
            good: 'The moon shines with reflected sunlight, and it seems to change shape because we see different amounts of its sunlit side as it travels around Earth.', narrow: 'The moon does not make its own light.', opinion: ', and a full moon is the prettiest sight in the night sky.', extra: ', and the moon is slowly moving farther away from Earth.' },
        { k: 'n', p: 'The blue whale is the largest animal that has ever lived, even bigger than the biggest dinosaurs. It can be almost as long as three school buses. Yet this giant eats some of the tiniest animals in the ocean: shrimp-like creatures called krill. A blue whale gulps huge mouthfuls of water and strains out the krill, eating several tons of them a day in summer.',
            good: 'The blue whale, the largest animal ever, eats tons of tiny krill that it strains out of the water.', narrow: 'A blue whale can be almost as long as three school buses.', opinion: ', and it is the most amazing creature in the sea.', extra: ', and its heart is as big as a small car.' },
        { k: 'n', p: 'Paper was invented in China about two thousand years ago. Early papermakers mashed tree bark, old rags and plant fibers in water, spread the mush thinly on a screen and let it dry. Paper was lighter and cheaper than the silk and bamboo people had written on before. Over hundreds of years, the idea of papermaking spread across Asia and into Europe.',
            good: 'Paper was invented in China about two thousand years ago, and because it was lighter and cheaper than earlier writing materials, papermaking spread across Asia and into Europe.', narrow: 'Early papermakers used old rags.', opinion: ', and it is the most useful invention in history.', extra: ', and today most paper is made in giant factories.' },
        { k: 'f', p: 'Hazel\'s family was driving to the beach when their car got a flat tire on a quiet country road. Hazel groaned, sure they would miss the whole morning. While Dad changed the tire, she wandered into a nearby field and found it full of wild strawberries. By the time the car was fixed, the family had a bucket of berries and a roadside picnic they still talk about.',
            good: 'When a flat tire stopped Hazel\'s family on the way to the beach, she found a field of wild strawberries, and they had a picnic to remember.', narrow: 'Hazel\'s family got a flat tire on the way to the beach.', opinion: ', and wild strawberries are better than store-bought ones.', extra: ', and they reached the beach just in time for sunset.' },
        { k: 'f', p: 'Andre borrowed his friend Leo\'s favorite comic book and accidentally left it out in the rain. The pages were wrinkled and stained. Andre was tempted to hide it, but instead he used his birthday money to buy a new copy. When he handed it to Leo, he explained what had happened. Leo said the honesty meant more to him than the comic.',
            good: 'Andre ruined his friend\'s comic book in the rain, so he bought a new copy with his birthday money and told his friend the truth.', narrow: 'Andre borrowed his friend Leo\'s favorite comic book.', opinion: ', and comic books are the best thing to read.', extra: ', and the two friends started drawing their own comic together.' },
        { k: 'f', p: 'The class turtle, Speedy, stopped eating. Wren read three library books about turtles and learned that cold water can make a turtle lose its appetite. She checked the tank, and the water was too cold. Her teacher bought a small heater, and two days after the water warmed up, Speedy was munching lettuce again.',
            good: 'When the class turtle stopped eating, Wren read about turtles, found that the water was too cold, and a heater got Speedy eating again.', narrow: 'The class turtle, Speedy, stopped eating.', opinion: ', and turtles are the best class pets.', extra: ', and Wren decided to become a veterinarian.' },
        { k: 'f', p: 'Gabriel planned to ride his bike to the library to return his books, but the bike chain kept slipping off. Instead of giving up, he watched a repair video, borrowed a wrench from his neighbor and tightened the chain. It took an hour and covered his hands in grease, but the chain stayed on, and he reached the library ten minutes before it closed.',
            good: 'Gabriel\'s bike chain kept slipping off, but he learned how to fix it himself and still got to the library before it closed.', narrow: 'Gabriel\'s bike chain kept slipping off.', opinion: ', and fixing bikes is the most useful skill a kid can have.', extra: ', and the librarian gave him a free bookmark.' },
        { k: 'f', p: 'Rosie and her grandfather entered a sandcastle contest. A big wave washed away their first castle, and Rosie wanted to quit. Grandpa pointed out that they had built too close to the water. They moved higher up the beach, packed the sand down firmly and built a castle with four towers. It won third place.',
            good: 'After a wave wrecked Rosie and Grandpa\'s first sandcastle, they built a sturdier one higher up the beach, and it won third place.', narrow: 'Rosie and her grandfather entered a sandcastle contest.', opinion: ', and building sandcastles is the best way to spend a beach day.', extra: ', and the prize was a new set of beach buckets.' },
        { k: 'f', p: 'Felipe was the only kid in his class who couldn\'t whistle. He tried for weeks, but only air came out. His aunt told him to wet his lips, make a small O shape and blow gently. Felipe practiced while brushing his teeth, walking the dog and waiting for the bus. One morning a clear whistle came out, and he whistled all the way to school.',
            good: 'Felipe couldn\'t whistle, but after his aunt gave him tips and he practiced everywhere, he finally learned.', narrow: 'Felipe was the only kid in his class who couldn\'t whistle.', opinion: ', and whistling is the most fun sound to make.', extra: ', and soon he could whistle whole songs.' },
        { k: 'f', p: 'Fox wanted the grapes hanging high on a vine. He jumped and jumped, but he could not reach them. Instead of giving up, he rolled a log under the vine, climbed on top and stretched as tall as he could. He pulled down a juicy bunch and shared it with the tired rabbits who had watched him try.',
            good: 'Fox couldn\'t reach the high grapes by jumping, so he climbed on a log to get them and shared them with the rabbits.', narrow: 'Fox wanted grapes that were hanging high on a vine.', opinion: ', and grapes are the best fruit in the forest.', extra: ', and the next day the rabbits brought him carrots.' },
        { k: 'f', p: 'On the night of the school concert, a string on Yuki\'s violin snapped just before her solo. Her hands shook. Then her music teacher whispered an idea: play the same tune on a different string. Yuki took a deep breath and played the whole solo that way. Afterward, the audience clapped so long that she took a second bow.',
            good: 'When a string on Yuki\'s violin snapped before her solo, she took her teacher\'s idea and played on a different string, and the audience loved it.', narrow: 'A string on Yuki\'s violin snapped just before her solo.', opinion: ', and the violin is the hardest instrument to play.', extra: ', and she won a trophy for the best solo.' },
    ];
    const join = (good, end) => good.replace(/\.$/, '') + end;
    const FLAWS = {
        narrow: 'It tells only one small part — one detail or only the beginning.',
        opinion: 'It adds the writer\'s own opinion or feelings.',
        extra: 'It adds information that is not in the text.',
        ok: 'Nothing — it is a good summary.',
    };
    const FLAW_CHOICES = [FLAWS.narrow, FLAWS.opinion, FLAWS.extra, FLAWS.ok];
    const FLAW_ITEMS = [];
    BEST.forEach((e, i) => ['narrow', 'opinion', 'extra', 'ok'].forEach(t => FLAW_ITEMS.push([i, t])));
    const flawText = (e, t) => t === 'narrow' ? e.narrow : t === 'opinion' ? join(e.good, e.opinion) : t === 'extra' ? join(e.good, e.extra) : e.good;

    // ── Short stories for theme, sayings and Somebody–Wanted–But–So–Then. ──
    const SAYINGS = {
        penny: ['A penny saved is a penny earned.', 'saving money, little by little, adds up'],
        pride: ['Pride comes before a fall.', 'people who brag and show off often end up embarrassed'],
        hands: ['Many hands make light work.', 'a job is easier when lots of people help'],
        cover: ['Don\'t judge a book by its cover.', 'you can\'t know what someone is like just from how they look'],
        practice: ['Practice makes perfect.', 'doing something again and again makes you better at it'],
        chickens: ['Don\'t count your chickens before they hatch.', 'don\'t celebrate before something good has really happened'],
        friend: ['A friend in need is a friend indeed.', 'a true friend is the one who helps when you are in trouble'],
        loaf: ['Half a loaf is better than none.', 'sharing or getting part of something is better than ending up with nothing'],
        honesty: ['Honesty is the best policy.', 'being truthful and fair is always the right choice'],
        actions: ['Actions speak louder than words.', 'what you do shows more than what you say'],
        heads: ['Two heads are better than one.', 'two people thinking together can solve problems better than one alone'],
        will: ['Where there\'s a will, there\'s a way.', 'if you want something enough, you can find a way to do it'],
        early: ['The early bird catches the worm.', 'people who start early get the best chances'],
        tryagain: ['If at first you don\'t succeed, try, try again.', 'don\'t give up after a failure; keep trying'],
        golden: ['Treat others the way you want to be treated.', 'be kind to others, the way you would want them to be kind to you'],
        haste: ['Haste makes waste.', 'rushing leads to mistakes and wasted time'],
        grass: ['The grass is always greener on the other side of the fence.', 'what other people have often looks better than it really is'],
        milk: ['There\'s no use crying over spilled milk.', 'don\'t stay upset about something that can\'t be undone — fix what you can and move on'],
        steady: ['Slow and steady wins the race.', 'steady effort beats rushing'],
        leap: ['Look before you leap.', 'think carefully before you act'],
        wait: ['Good things come to those who wait.', 'patience is often rewarded'],
        small: ['Good things come in small packages.', 'something or someone small can be very valuable'],
        twowrongs: ['Two wrongs don\'t make a right.', 'doing something bad to get back at someone does not fix anything'],
        late: ['Better late than never.', 'doing something late is better than never doing it at all'],
        stitch: ['A stitch in time saves nine.', 'fixing a small problem right away saves a lot of work later'],
        eggs: ['Don\'t put all your eggs in one basket.', 'don\'t count on just one plan, because if it fails you will be left with nothing'],
        bite: ['Don\'t bite off more than you can chew.', 'don\'t take on more than you can handle'],
        honey: ['You catch more flies with honey than with vinegar.', 'being kind and polite gets better results than being rude'],
        glitters: ['All that glitters is not gold.', 'something that looks shiny and wonderful is not always worth much'],
        birdhand: ['A bird in the hand is worth two in the bush.', 'something you already have is worth more than something better that you only might get'],
        cloud: ['Every cloud has a silver lining.', 'even a bad situation can bring something good'],
        necessity: ['Necessity is the mother of invention.', 'when people really need something, they come up with clever new ideas'],
        mountain: ['Don\'t make a mountain out of a molehill.', 'don\'t treat a small problem as if it were a huge one'],
        preach: ['Practice what you preach.', 'do the things you tell other people to do'],
        cooks: ['Too many cooks spoil the broth.', 'when too many people try to be in charge, a job goes wrong'],
    };
    // theme: [right, topic, event, opposite]; say: [right key, wrong key, wrong key]; sw: [Somebody, Wanted, But, So, Then] (some stories only)
    const SHORT = [
        { t: 'Nia wanted to buy a telescope that cost forty dollars. Instead of spending her allowance on candy each week, she put it in a jar. Some weeks it was hard, especially when her friends bought ice cream. After five months, she counted the jar: forty-two dollars! That night, Nia looked at the rings of Saturn through her very own telescope.',
            theme: ['Saving a little at a time can help you reach a big goal.', 'Money', 'Nia counts forty-two dollars in her jar.', 'It is best to spend your money as soon as you get it.'], say: ['penny', 'cover', 'heads'],
            sw: ['Nia', 'wanted a forty-dollar telescope', 'she didn\'t have enough money', 'she saved her allowance every week instead of buying candy', 'after five months she bought it and saw Saturn\'s rings'] },
        { t: 'Rabbit bragged that he was the best jumper in the meadow. "Watch me leap over the creek!" he shouted to the other animals. He didn\'t bother to look at the creek first, and after the spring rain it was twice as wide. Rabbit landed with a splash in the middle and climbed out soaked and embarrassed, while Turtle swam calmly past.',
            theme: ['People who brag and show off often end up embarrassed.', 'Jumping', 'Rabbit lands in the middle of the creek.', 'Showing off is a good way to make friends.'], say: ['pride', 'penny', 'hands'],
            sw: ['Rabbit', 'wanted to show everyone he was the best jumper', 'the creek was twice as wide after the rain', 'he leaped without looking at it first', 'he landed in the middle and climbed out soaked and embarrassed'] },
        { t: 'Ms. Lee\'s class had one hour to clean up the whole park. Marco started picking up trash by himself, but after twenty minutes he had filled just one bag. Then Ms. Lee split the class into teams: some raked, some carried bags and some swept the paths. When the hour was over, the park sparkled, and fourteen full bags sat by the gate.',
            theme: ['When everyone helps, a big job becomes much easier.', 'Parks', 'Marco fills one bag of trash.', 'Big jobs are best done by one person alone.'], say: ['hands', 'early', 'cover'],
            sw: ['Ms. Lee\'s class', 'wanted to clean the whole park in one hour', 'working alone, Marco filled only one bag in twenty minutes', 'Ms. Lee split the class into teams', 'the park sparkled, with fourteen full bags of trash'] },
        { t: 'Hana\'s new classmate, Theo, never talked at recess and always wore a huge, scruffy hoodie. Hana guessed he was unfriendly. Then she saw his notebook, full of amazing comic strips about a robot dog. "You drew these?" she asked. Theo smiled shyly and started telling her about the robot\'s adventures. By the end of the week, they were drawing comics together.',
            theme: ['People are often different from how they seem at first.', 'Comics', 'Hana sees Theo\'s notebook.', 'You can tell what someone is like just by looking at them.'], say: ['cover', 'penny', 'early'] },
        { t: 'Every morning, Grace practiced free throws in her driveway: fifty shots before school. At first, she made only about ten. Her brother laughed, but Grace kept shooting. By spring she was making forty out of fifty. In the last seconds of the championship game, Grace stepped to the free-throw line and calmly made both shots to win.',
            theme: ['Hard work and practice help you get better.', 'Basketball', 'Grace makes two free throws in the championship game.', 'If you are not good at something right away, you never will be.'], say: ['practice', 'cover', 'chickens'],
            sw: ['Grace', 'wanted to get better at free throws', 'at first she made only ten out of fifty, and her brother laughed', 'she practiced fifty shots every morning', 'she made the winning shots in the championship'] },
        { t: 'Leo was sure he would win the science fair. He told everyone about the trophy he would put on his shelf and even practiced his victory speech. But he spent so much time on the speech that he finished his volcano the night before, and it wouldn\'t erupt. He didn\'t win anything. Next year, Leo decided, he would build first and celebrate later.',
            theme: ['Don\'t celebrate a win before you have earned it.', 'Science fairs', 'Leo\'s volcano won\'t erupt.', 'Planning your victory speech is the best way to win.'], say: ['chickens', 'golden', 'heads'],
            sw: ['Leo', 'wanted to win the science fair', 'he spent so much time on his victory speech that he ran out of time for his project', 'he built his volcano in a rush the night before', 'it wouldn\'t erupt, he didn\'t win, and he decided to build first and celebrate later'] },
        { t: 'Ava\'s best friend, Jun, broke his leg and had to stay home for six weeks. Other kids signed a card and then forgot about him. Ava visited every Tuesday after school. She brought his homework, told him the class news and taught him a new card game. When Jun finally came back to school on crutches, the first person he hugged was Ava.',
            theme: ['A true friend sticks by you when times are hard.', 'Broken legs', 'Ava teaches Jun a card game.', 'Friends only matter when things are going well.'], say: ['friend', 'early', 'penny'],
            sw: ['Ava', 'wanted to help her best friend Jun', 'he broke his leg and was stuck at home for six weeks', 'she visited every week with homework, news and games', 'Jun hugged her first when he came back to school'] },
        { t: 'Two squirrels found a huge acorn at the same time. "It\'s mine!" said Gray. "No, it\'s mine!" said Red. They tugged and pulled, back and forth, until the acorn slipped out of their paws and rolled into the river. As it floated away, the two squirrels stared at each other. "We could have shared it," Red said quietly.',
            theme: ['If you fight over something instead of sharing it, you may both lose it.', 'Acorns', 'The acorn rolls into the river.', 'It is better to fight for what you want than to share.'], say: ['loaf', 'early', 'practice'],
            sw: ['Gray and Red', 'each wanted the huge acorn', 'they wouldn\'t share', 'they tugged until it fell in the river', 'they lost it and wished they had shared'] },
        { t: 'Mia found a wallet on the sidewalk with forty dollars and a library card inside. Her friend said, "Finders keepers!" Mia thought about it, but she called the number on the library card instead. The owner, an older man named Mr. Diaz, came right over. He had been saving that money for his granddaughter\'s birthday present, and he thanked Mia again and again.',
            theme: ['Doing the honest thing is right, even when no one would know.', 'Wallets', 'Mr. Diaz comes to get his wallet.', 'If you find something, it belongs to you.'], say: ['honesty', 'early', 'practice'],
            sw: ['Mia', 'wanted to do the right thing with a wallet full of money that she found', 'her friend said she should keep the money', 'she called the owner instead', 'Mr. Diaz got his birthday money back and thanked her'] },
        { t: 'Jordan always said he loved to help. "I\'ll walk the dog!" "I\'ll do the dishes!" But every time, he found something else to do. His sister Kayla never promised anything. She just quietly fed the cat, swept the porch and folded the laundry. When Grandma needed help moving boxes, she called Kayla first.',
            theme: ['What you do shows more about you than what you say.', 'Chores', 'Kayla sweeps the porch.', 'Saying you will help is just as good as helping.'], say: ['actions', 'early', 'cover'] },
        { t: 'Ben and Lucy had to protect an egg dropped from the gym balcony. Ben\'s idea was a parachute. Lucy\'s idea was a box stuffed with cotton. Each idea failed on its own, and the egg cracked both times. Then they put the cotton box under the parachute. The egg floated down and landed without a crack.',
            theme: ['Sharing ideas with someone can solve problems you can\'t solve alone.', 'Eggs', 'The egg lands without a crack.', 'It is better to work alone so no one changes your idea.'], say: ['heads', 'penny', 'early'],
            sw: ['Ben and Lucy', 'wanted to keep an egg from breaking when dropped', 'each of their ideas failed alone', 'they put the cotton box under the parachute', 'the egg landed safely'] },
        { t: 'Sofia uses a wheelchair, and the school stage had only steps. The class play was in two weeks. Instead of giving up her part, Sofia made a plan. She asked her dad and the art teacher to help build a wooden ramp painted like a castle bridge. On opening night, Sofia rolled up the ramp as the queen, and the audience cheered.',
            theme: ['If you really want something, you can find a way to make it happen.', 'Plays', 'Sofia rolls up the ramp on opening night.', 'When something is in your way, it is best to give up.'], say: ['will', 'chickens', 'penny'],
            sw: ['Sofia', 'wanted to play the queen in the class play', 'the stage had only steps, and she uses a wheelchair', 'she got help building a castle-bridge ramp', 'she rolled onto the stage on opening night and the audience cheered'] },
        { t: 'Every Saturday the farmers\' market opened at seven o\'clock. Most people strolled in around ten, but Mr. Park arrived at 7:05. By ten, the best strawberries and the warmest bread were long gone, and the late shoppers found only a few bruised peaches. Mr. Park was already home making strawberry pancakes.',
            theme: ['People who get started early often get the best results.', 'Farmers\' markets', 'Mr. Park makes strawberry pancakes.', 'It doesn\'t matter when you show up.'], say: ['early', 'honesty', 'heads'] },
        { t: 'Lily\'s model of the solar system kept falling apart. The first time, the planets were too heavy for the wire. The second time, the glue didn\'t dry. Lily was tempted to quit, but she tried again with lighter foam balls and stronger glue. The third model held together, and it hung proudly in the school hallway for a month.',
            theme: ['If you don\'t succeed at first, keep trying and fix what went wrong.', 'The solar system', 'Lily\'s model hangs in the hallway.', 'If something fails twice, you should stop trying.'], say: ['tryagain', 'golden', 'early'],
            sw: ['Lily', 'wanted to build a model of the solar system', 'it fell apart twice', 'she tried again with lighter balls and stronger glue', 'the model held together and hung in the hallway'] },
        { t: 'A new girl, Rosa, sat alone at lunch on her first day. Ethan remembered how lonely he had felt when his family moved last year and nobody sat with him for a week. He picked up his tray and walked over. "Want some company?" he asked. Rosa\'s face lit up. Later that year, when Ethan broke his arm, Rosa carried his books every day.',
            theme: ['Treat other people the way you would want to be treated.', 'Lunch', 'Rosa carries Ethan\'s books.', 'You should only be kind to people you already know.'], say: ['golden', 'early', 'practice'] },
        { t: 'Pablo wanted to finish his book report fast so he could play outside. He scribbled it in ten minutes without checking his work. The next day, his teacher handed it back. He had spelled the main character\'s name wrong four times and forgotten to write about the ending. Pablo had to write the whole report again, which took much longer than doing it carefully the first time.',
            theme: ['Rushing through your work often means you have to do it over.', 'Book reports', 'Pablo misspells a name four times.', 'Doing work fast is always better than doing it carefully.'], say: ['haste', 'cover', 'friend'],
            sw: ['Pablo', 'wanted to finish his book report fast so he could play', 'he rushed, and the report was full of mistakes', 'he had to write the whole report again', 'it took much longer than doing it carefully the first time'] },
        { t: 'Goat lived on a hill with plenty of grass, but he always stared at the meadow across the stream. "That grass looks so much greener," he sighed. One day he waded across the cold stream to get there. The meadow grass turned out to be scratchy and full of thistles. Wet and hungry, Goat waded back home and happily munched his own sweet grass.',
            theme: ['What others have is not always better than what you already have.', 'Goats', 'Goat wades across the cold stream.', 'You should always try to get what other people have.'], say: ['grass', 'early', 'practice'] },
        { t: 'Zara knocked her glass of grape juice all over her homework. She burst into tears and spent ten minutes moaning about it. Her grandpa handed her a towel and a fresh sheet of paper. "Crying won\'t dry the page," he said gently. Zara wiped her eyes, rewrote the homework and finished before dinner. It wasn\'t so bad after all.',
            theme: ['When something goes wrong, fixing what you can is better than staying upset.', 'Homework', 'Zara spills grape juice.', 'When you make a mess, it is best to stay upset about it.'], say: ['milk', 'early', 'heads'] },
        { t: 'Kai entered the town\'s ten-kilometer fun run. Some runners sprinted off at the start, but Kai kept a steady pace he knew he could hold. Halfway through, many of the sprinters were walking, red-faced and out of breath. Kai jogged on at the same speed and crossed the finish line ahead of almost all of them.',
            theme: ['Steady effort usually does better than rushing ahead.', 'Running', 'Kai crosses the finish line.', 'The fastest starters always win.'], say: ['steady', 'penny', 'cover'] },
        { t: 'Mouse found a shiny red berry and was about to gobble it up when Owl called out, "Wait! Look at the leaves first." Mouse looked closely. The leaves had three points, just like the plant Mother Mouse had always warned about. Mouse dropped the berry and found a safe blackberry instead.',
            theme: ['It is smart to stop and think before you act.', 'Berries', 'Mouse eats a blackberry.', 'When you see something you want, grab it right away.'], say: ['leap', 'penny', 'honesty'] },
        { t: 'Fox liked to play tricks. He told Beaver the river was drying up and told Duck that a storm was coming. Each time, the animals rushed around in a panic, and Fox laughed. Then one day Fox really did get his tail stuck under a log. He shouted for help, but nobody came. They all thought it was just another trick, and Fox waited for hours before Owl finally came to check.',
            theme: ['If you lie, people may not believe you even when you tell the truth.', 'Foxes', 'Fox gets his tail stuck under a log.', 'Playing tricks on others is harmless fun.'], say: ['honesty', 'early', 'hands'] },
        { t: 'Ruby was baking cookies for the school bake sale, and her little brother, Max, wanted to help. Ruby said he was too small. Then the oven timer went off while Ruby was on the phone, and Max was the one who noticed the smoke and called Mom. The cookies were saved. "Maybe I\'m not too small after all," Max said, and Ruby agreed.',
            theme: ['Everyone can be helpful, even someone small.', 'Cookies', 'Max notices the smoke.', 'Little kids can\'t really help with anything.'], say: ['small', 'penny', 'early'],
            sw: ['Max', 'wanted to help his sister bake cookies', 'Ruby said he was too small', 'when she was on the phone, he noticed the smoke and called Mom', 'the cookies were saved, and Ruby agreed he wasn\'t too small'] },
        { t: 'Every day after school, Talia spent her allowance at the snack shop. When her class planned a trip to the planetarium, each student needed fifteen dollars. Talia had only two. Her friend Jaden, who had been saving a little each week, had plenty. Talia had to ask her parents for the money and do extra chores to pay them back.',
            theme: ['Saving money now can help you later.', 'Snacks', 'Talia does extra chores.', 'You never need to save money for later.'], say: ['penny', 'cover', 'heads'] },
        { t: 'Kit planted an apple seed and asked Grandma when he could eat the apples. "In about five years," she said. Kit groaned. That was forever! But every spring he watered the little tree and pulled the weeds around it. When Kit was ten, the tree finally bloomed, and that fall he picked his first crunchy apple. It was the best apple he had ever tasted.',
            theme: ['Some good things are worth waiting for.', 'Apples', 'Kit picks his first apple.', 'If something takes a long time, it isn\'t worth doing.'], say: ['wait', 'cover', 'milk'],
            sw: ['Kit', 'wanted to eat apples from a tree he planted', 'the tree would take about five years to grow apples', 'he took care of it patiently every year', 'he finally picked the best apple he had ever tasted'] },
        { t: 'Eli accidentally bumped Sam\'s block tower, and it crashed to the floor. Sam was so angry that he kicked over Eli\'s tower on purpose. Then Eli shoved down Sam\'s castle wall. Within minutes, every block in the playroom was scattered, and both boys were sitting in time-out. "If I had just let it go," Sam mumbled, "we\'d still have a castle."',
            theme: ['Getting back at someone only makes things worse.', 'Blocks', 'Eli bumps Sam\'s tower.', 'When someone hurts you, you should always get even.'], say: ['twowrongs', 'early', 'penny'] },
        { t: 'Grandpa Joe never learned to read well because he left school young to work on his family\'s farm. At seventy-two, he signed up for a reading class at the library. Some people asked why he bothered at his age. Grandpa Joe just kept going every Tuesday. A year later, he read a whole chapter book out loud to his grandson at bedtime.',
            theme: ['It is never too late to learn something new.', 'Reading', 'Grandpa Joe signs up for a class at the library.', 'Once you are grown up, it is too late to learn.'], say: ['late', 'pride', 'haste'],
            sw: ['Grandpa Joe', 'wanted to read well', 'he had left school young, and some people said he was too old to learn', 'he went to a reading class every Tuesday for a year', 'he read a whole chapter book to his grandson at bedtime'] },
        { t: 'Maya noticed a tiny tear in the seat of her bike. "I\'ll fix it later," she said. Every ride made the tear a little bigger. By the end of the month, foam was spilling out, and the whole seat had to be replaced, which cost two weeks of her allowance. Her brother showed her that a patch costing a few cents would have fixed it on the first day.',
            theme: ['Fixing a small problem right away can stop it from becoming a big one.', 'Bikes', 'Foam spills out of Maya\'s bike seat.', 'It is fine to wait until a problem gets big before you fix it.'], say: ['stitch', 'heads', 'golden'] },
        { t: 'Owen wanted to win a prize at the county fair, so he put all his work into one giant pumpkin and planted nothing else. Two weeks before the fair, a hungry deer took a huge bite out of it. His friend Rosa had planted pumpkins, sunflowers and tomatoes. The deer nibbled her pumpkin too, but her sunflowers won a blue ribbon.',
            theme: ['It is wise to have more than one plan in case something goes wrong.', 'Pumpkins', 'A deer bites Owen\'s pumpkin.', 'It is always best to put everything into just one plan.'], say: ['eggs', 'golden', 'friend'] },
        { t: 'Luis signed up for soccer, piano, chess club and the school play, all in the same month. He wanted to do everything. Soon he was practicing piano late at night and falling asleep in chess club. He forgot his lines at rehearsal and missed two soccer games. Finally, Luis dropped chess and the play. With fewer things to do, he enjoyed the rest much more.',
            theme: ['Taking on too much at once can keep you from doing anything well.', 'After-school activities', 'Luis forgets his lines at rehearsal.', 'The more activities you do at once, the better you will do at each one.'], say: ['bite', 'cover', 'honesty'],
            sw: ['Luis', 'wanted to do soccer, piano, chess club and the school play all at once', 'he was too tired and busy to do any of them well', 'he dropped chess and the play', 'he enjoyed the activities he kept much more'] },
        { t: 'Amira wanted her classmates to stop leaving trash on the reading rug. First she shouted, "You\'re all so messy!" Nobody listened, and a few kids made faces at her. The next day she tried something else. She made a cheerful sign that said, "Thank you for keeping our rug clean!" and politely asked for help. By Friday, the rug was spotless.',
            theme: ['Asking politely usually works better than being rude.', 'Classrooms', 'Amira makes a cheerful sign.', 'Yelling at people is the best way to get them to help.'], say: ['honey', 'early', 'penny'] },
        { t: 'At a yard sale, Tess spent all her money on a shiny gold-colored watch. It sparkled in the sun, and she couldn\'t wait to show her friends. By the next morning, the gold paint was flaking off, and the watch had stopped ticking. Her brother had bought a plain, scratched old flashlight for a dollar. It still worked perfectly on their camping trip a year later.',
            theme: ['Something that looks great on the outside is not always worth much.', 'Yard sales', 'The gold paint flakes off the watch.', 'The shiniest things are always the best ones to buy.'], say: ['glitters', 'hands', 'late'] },
        { t: 'Dani caught a nice, fat fish on her very first cast. Then she saw a huge fish splashing farther out in the lake. "I\'ll let this one go and catch that big one instead," she said. She tossed her fish back and fished all afternoon. The big fish never bit. Dani went home with an empty bucket, wishing she had kept the fish she already had.',
            theme: ['It can be smarter to keep what you have than to risk it for something that only might be better.', 'Fishing', 'Dani tosses her fish back into the lake.', 'You should always give up what you have to chase something bigger.'], say: ['birdhand', 'practice', 'honesty'] },
        { t: 'Rain canceled Jayden\'s baseball game, and he stomped around the house in a bad mood. With nothing else to do, he helped his grandmother clean out her closet. Inside a dusty box, they found his grandfather\'s old baseball glove and a photo of him playing on a team long ago. Grandma told stories all afternoon. Jayden decided it was the best rainy day he had ever had.',
            theme: ['Something good can come out of a disappointment.', 'Rainy days', 'Jayden finds his grandfather\'s old glove.', 'When something goes wrong, the whole day is ruined.'], say: ['cloud', 'haste', 'heads'],
            sw: ['Jayden', 'wanted to play in his baseball game', 'rain canceled it', 'he helped his grandmother clean out her closet', 'they found his grandfather\'s old glove and photo, and he had the best rainy day ever'] },
        { t: 'The class garden needed water every day, but the hose was too short to reach it. Kenya didn\'t give up. She collected old milk jugs, poked tiny holes in their caps and filled them with rainwater from a barrel. Turned upside down in the soil, the jugs dripped slowly all day long. Soon the whole school was using "Kenya\'s drippers," and the garden was greener than ever.',
            theme: ['When you really need something, you can often think of a clever way to solve the problem.', 'Gardens', 'Kenya fills milk jugs with rainwater.', 'If you don\'t have the right tool, there is no way to solve a problem.'], say: ['necessity', 'pride', 'early'],
            sw: ['Kenya', 'wanted to water the class garden every day', 'the hose was too short to reach it', 'she made drippers from old milk jugs filled with rainwater', 'the whole school used her drippers, and the garden was greener than ever'] },
        { t: 'Bella got one word wrong on her spelling quiz and burst into tears. "I\'m terrible at spelling! I\'ll never pass fourth grade!" she wailed. Her dad looked at the paper. She had nineteen out of twenty right. "One mistake isn\'t the end of the world," he said, smiling. Bella looked again, wiped her eyes and laughed at herself.',
            theme: ['Don\'t treat a small problem as if it were a disaster.', 'Spelling quizzes', 'Bella gets nineteen out of twenty right.', 'Every mistake is a reason to panic.'], say: ['mountain', 'hands', 'early'] },
        { t: 'Coach Dee always told her team, "Never yell at the referee." But during the big game, when a call went against them, Coach Dee jumped up and shouted at the referee. The next week, two of her players argued with a referee too. "But Coach, you did it," one said. Coach Dee was quiet. Then she apologized to the team and to the referee, and from then on she followed her own rule.',
            theme: ['If you want others to follow a rule, you should follow it yourself.', 'Referees', 'Coach Dee shouts at the referee.', 'Leaders do not have to follow their own rules.'], say: ['preach', 'penny', 'glitters'],
            sw: ['Coach Dee', 'wanted her players never to yell at the referee', 'she yelled at a referee herself, and her players copied her', 'she apologized to the team and the referee', 'she always followed her own rule'] },
        { t: 'Five friends decided to make a pizza together, and everyone wanted to be in charge. Jamal added extra cheese. Wen added more salt. Ruthie turned up the oven, and Ben turned it back down. Nobody listened to anybody. The pizza came out burnt on one side, doughy on the other and far too salty. The next time, they picked one chef and took turns helping.',
            theme: ['When too many people try to be the boss, a job can go wrong.', 'Pizza', 'The pizza comes out burnt on one side.', 'A job goes best when everyone does whatever they want.'], say: ['cooks', 'early', 'penny'] },
        { t: 'Every week, Gabi\'s friend Lola promised to come to her soccer games. "I\'ll be there this time for sure!" Lola said. She never came. Meanwhile, quiet Mr. Ito from next door never promised anything, but he was sitting in the bleachers at almost every game, cheering. When Gabi scored her first goal, she ran straight to the fence to high-five Mr. Ito.',
            theme: ['What people do matters more than what they promise.', 'Soccer', 'Gabi scores her first goal.', 'A promise is just as good as actually showing up.'], say: ['actions', 'stitch', 'early'] },
        { t: 'During a board game, Felix\'s sister stepped out of the room and left her cards face up on the table. Felix could have peeked and won easily. Instead, he turned the cards over without looking. He lost the game by two points. "Good game," said his sister. "And thanks for flipping my cards over. I saw you." Felix grinned. Losing honestly felt better than winning by cheating.',
            theme: ['Being honest is worth more than winning.', 'Board games', 'Felix turns his sister\'s cards over.', 'Winning is more important than playing honestly.'], say: ['honesty', 'early', 'stitch'],
            sw: ['Felix', 'wanted to win the board game', 'he saw his sister\'s cards lying face up and could have cheated', 'he turned the cards over without looking', 'he lost by two points but felt good about being honest'] },
        { t: 'Wei could not finish the sky in his jigsaw puzzle: five hundred pieces of the same blue. After a whole week alone, he was stuck. Then his grandmother sat down beside him. She noticed that some pieces were slightly lighter. Wei noticed that some had tiny wisps of cloud. Sorting the pieces together, they finished the sky in one evening.',
            theme: ['Working with someone else can help you solve a problem faster.', 'Puzzles', 'Wei\'s grandmother sits down beside him.', 'You should always solve hard problems by yourself.'], say: ['heads', 'glitters', 'early'] },
        { t: 'Free tickets to the robot show would be handed out at noon, first come, first served. Marisol and her dad got in line at eleven. Her cousin Tony said there was plenty of time and showed up at twelve-thirty. By then, the tickets were gone. Marisol sat in the front row watching robots dance, while Tony watched a video of the show on his phone that night.',
            theme: ['Getting somewhere early can help you get what you want.', 'Robots', 'Marisol sits in the front row.', 'Showing up late never makes a difference.'], say: ['early', 'loaf', 'mountain'] },
        { t: 'Hiro wanted to join the school band, but his family couldn\'t afford to rent a trumpet. Instead of giving up, he asked the music teacher if there was any other way. She told him about a program that lends instruments to students who help take care of them. Hiro spent Saturday mornings polishing horns, and by spring he was playing trumpet in the band.',
            theme: ['If you want something badly enough, you can find a way to get it.', 'Bands', 'Hiro polishes horns on Saturday mornings.', 'If something costs too much, you should give up on it.'], say: ['will', 'grass', 'pride'],
            sw: ['Hiro', 'wanted to play trumpet in the school band', 'his family could not afford to rent a trumpet', 'he asked his teacher and joined a program that lends instruments', 'he was playing trumpet in the band by spring'] },
        { t: 'Isabel could not do a cartwheel. Her legs flopped, and she landed in a heap every time. Her older cousin showed her how to place her hands and kick one leg at a time. Every evening after dinner, Isabel tried twenty cartwheels on the lawn. In two weeks they were getting straighter. By the end of the month, she did a perfect cartwheel at the school talent show.',
            theme: ['Practicing again and again helps you improve.', 'Cartwheels', 'Isabel lands in a heap.', 'If you can\'t do something the first time, you never will.'], say: ['practice', 'birdhand', 'cooks'],
            sw: ['Isabel', 'wanted to learn to do a cartwheel', 'she kept landing in a heap', 'she practiced twenty cartwheels every evening after her cousin showed her how', 'she did a perfect cartwheel at the school talent show'] },
        { t: 'Whenever his little sister knocked on his door, Dylan yelled, "Go away!" Then one week Dylan was sick in bed, bored and lonely. His sister came in with a stack of comic books and a cup of juice and stayed to read to him. Dylan realized how good it felt to be treated kindly. After he got better, he left his door open, and on Saturdays he taught her to play chess.',
            theme: ['Treat others the way you would like to be treated.', 'Brothers and sisters', 'Dylan\'s sister brings him comic books.', 'It is fine to be unkind to people who are younger than you.'], say: ['golden', 'early', 'eggs'] },
        { t: 'Two classes raced to read one hundred books by June. Room 12 read twenty books in the first week, then got bored and stopped. Room 14 read just a few books every week, no more and no less. In May, Room 12 tried to catch up, but it was too late. Room 14 reached one hundred books with a week to spare.',
            theme: ['Steady effort over time beats a fast start that doesn\'t last.', 'Reading contests', 'Room 12 reads twenty books in the first week.', 'A fast start is all you need to win.'], say: ['steady', 'cloud', 'honey'] },
        { t: 'Peacock strutted around the farm, telling everyone, "My tail is the most beautiful thing in the world!" He spent so much time admiring his reflection in the pond that he didn\'t notice how muddy the edge was. He leaned over a little too far and slid straight into the water. The other animals tried not to laugh as Peacock climbed out, his famous tail dripping with mud.',
            theme: ['Being too proud of yourself can lead to embarrassment.', 'Peacocks', 'Peacock slides into the pond.', 'Showing off always makes others admire you.'], say: ['pride', 'eggs', 'stitch'],
            sw: ['Peacock', 'wanted everyone to admire his tail', 'he was so busy admiring himself that he didn\'t notice the muddy edge of the pond', 'he leaned too far and slid into the water', 'he climbed out embarrassed, with his tail dripping with mud'] },
        { t: 'The big kids said Lin was too young to help paint the mural on the community center. But when they needed someone to paint the tiny details around the windows, nobody else had a steady enough hand. Lin carefully painted forty little birds along the window frames. At the unveiling, people said the birds were their favorite part.',
            theme: ['Young or small people can make important contributions.', 'Murals', 'Lin paints forty little birds.', 'Only the biggest and oldest people can do important jobs.'], say: ['small', 'stitch', 'honey'] },
        { t: 'Jack was sure his friend Omar had the perfect life. Omar had a pool, a tree house and two dogs. Then Jack spent a weekend at Omar\'s house. The pool had to be cleaned every day, the dogs had to be walked even in the rain, and Omar shared a room with two little brothers. When Jack got home, his own quiet room and lazy cat seemed pretty great.',
            theme: ['Other people\'s lives are not always better than your own.', 'Sleepovers', 'Jack spends a weekend at Omar\'s house.', 'Other people always have it better than you.'], say: ['grass', 'practice', 'honey'] },
        { t: 'Nora saw a sign that said "Free Kittens!" and ran home to beg for one right away. Her mom asked her to think first: Who would feed it? Where would it sleep? What about Grandpa\'s allergy? Nora made a list of everything a kitten would need, and the family decided to wait until Grandpa moved into his new apartment that summer. When Whiskers finally came home, everything was ready.',
            theme: ['Thinking carefully before you act helps you make good choices.', 'Kittens', 'Nora sees a sign for free kittens.', 'It is best to decide important things right away without thinking.'], say: ['leap', 'loaf', 'glitters'] },
    ];
    const SW_STORIES = SHORT.filter(s => s.sw);

    // ── Building passage questions ──
    const HINTS = {
        sumS: 'A good summary covers the whole story — the problem, what the character does and how it ends — with no small details, opinions or made-up parts.',
        sumA: 'A good summary covers the whole article, not just one paragraph, and adds nothing that isn\'t in the text.',
        theme: 'A theme is a lesson for life, written as a full sentence. Ask: what does the main character learn?',
        main: 'The main idea is what the WHOLE article is mostly about. Every paragraph should support it.',
        drop: 'Which detail could you take out without changing what happens or what the article teaches?',
        flaw: 'Compare the summary with the article. Is something important missing? Is there an opinion? Is anything added that the article never says?',
    };
    function buildQ(x, rng, story) {
        switch (x[0]) {
            case 'sum': return { q: `Which is the best summary of the whole ${story ? (story.poem ? 'poem' : 'story') : 'article'}?`, ans: LA.mc(rng, x[1], x[2]), hint: story ? HINTS.sumS : HINTS.sumA, sol: x[3] };
            case 'theme': return { q: `Which sentence best states the theme of the ${story.poem ? 'poem' : 'story'}?`, ans: LA.mc(rng, x[1], x[2]), hint: HINTS.theme, sol: x[3] };
            case 'main': return { q: 'What is the main idea of the article?', ans: LA.mc(rng, x[1], x[2]), hint: HINTS.main, sol: x[3] };
            case 'para': return { q: `Which sentence best sums up paragraph ${x[1]}?`, ans: LA.mc(rng, x[2], x[3]), hint: `Reread paragraph ${x[1]}. Which choice covers ALL of it, not just one sentence?`, sol: x[4] };
            case 'mc': return { q: x[1], ans: LA.mc(rng, x[2], x[3]), hint: x[4], sol: x[5] };
            case 'drop': return { q: 'Which detail would you leave OUT of a summary?', ans: LA.mc(rng, x[1], x[2]), hint: HINTS.drop, sol: x[3] };
            case 'flaw': return { q: `A student wrote this summary: <i>"${x[1]}"</i> What is wrong with it?`, ans: LA.mc(null, FLAWS[x[2]], FLAW_CHOICES, { keepOrder: true }), hint: HINTS.flaw, sol: x[3] };
            case 'open': {
                const sw = /Somebody/.test(x[1]);
                return {
                    q: x[1], ans: LA.open(x[2], x[3], { lines: 4, organizer: sw ? SWBST_ORG : null }),
                    hint: sw ? 'Somebody (main character) — Wanted (goal) — But (problem) — So (what they did) — Then (how it ended). Join them into one or two sentences.' : 'Ask: what does the main character learn? Write it so it fits anyone\'s life, not only this character. Then find the event where the lesson shows.',
                    sol: sw ? 'Compare with the sample: it names the character, the goal, the problem, the action and the ending — and nothing else.' : 'Compare with the sample: a theme is a full-sentence lesson, backed by an event from the story.',
                };
            }
        }
        throw new Error('unknown question ' + x[0]);
    }
    const SWBST_ORG = '<table class="la-organizer"><tr><th>Somebody</th><th>Wanted</th><th>But</th><th>So</th><th>Then</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>';
    const SUM_ORG = '<table class="la-organizer"><tr><th>Main idea</th><th>Key detail 1</th><th>Key detail 2</th><th>Key detail 3</th></tr><tr><td></td><td></td><td></td><td></td></tr></table>';

    // ── Item builders shared by the single drills and the grouped (one text, several questions) versions ──
    const KD_HINT = 'If you took this sentence out, would a reader still know the main idea or what happened?';
    // Why a sentence stays in or goes out. Keep-reasons depend on the sentence's job in the paragraph.
    function kdSol(p, si) {
        const s = p[si];
        if (s[0] === 'D') return `Drop it: ${s[2]}`;
        const ks = p.map((x, i) => (x[0] === 'K' ? i : -1)).filter(i => i >= 0);
        if (si === ks[0]) return 'Keep it: it states the main idea or the main problem, and the rest of the paragraph is about it.';
        if (si === ks[ks.length - 1]) return 'Keep it: it tells how things turn out (the ending or the big result), and a summary needs that.';
        return 'Keep it: it is the key event that changes what happens; without it, the ending would not make sense.';
    }
    const clause = s => s.replace(/^, and /, '').replace(/\.$/, '');
    const lead = (text, withText) => (withText ? `${text}<br>` : '');
    function bestItem(e, rng, withText) {
        return {
            q: `${lead(e.p, withText)}<b>Which is the best summary of ${withText ? 'this' : 'the'} paragraph?</b>`,
            ans: LA.mc(rng, e.good, [e.narrow, join(e.good, e.opinion), join(e.good, e.extra)]),
            hint: 'Cross out a choice that tells only one detail or only the beginning, one that adds an opinion, and one that adds something the paragraph never says.',
            sol: `The best summary covers the whole paragraph and adds nothing. "${e.narrow}" tells only ${e.k === 'f' ? 'the beginning' : 'one detail'}; the other two add "${clause(e.opinion)}" (an opinion) or "${clause(e.extra)}" (not in the paragraph).`,
        };
    }
    function flawItem(e, t, withText) {
        const sol = {
            narrow: `It is true, but it tells only ${e.k === 'f' ? 'the beginning — it leaves out what happened and how it ended' : 'one detail — it leaves out the main idea'}. A better summary: ${e.good}`,
            opinion: `The part "${clause(e.opinion)}" is an opinion, not something the paragraph says. Summaries leave out opinions.`,
            extra: `The paragraph never says "${clause(e.extra)}." Even if it sounds true, a summary may only use ideas from the text.`,
            ok: 'It covers the whole paragraph in a short sentence, with no opinion and nothing added — a good summary.',
        }[t];
        return {
            q: `${lead(e.p, withText)}A student wrote this summary: <i>"${flawText(e, t)}"</i> What is wrong with it?`,
            ans: LA.mc(null, FLAWS[t], FLAW_CHOICES, { keepOrder: true }),
            hint: 'Check three things: Does it cover the whole paragraph? Is there an opinion? Is anything added that the paragraph never says?',
            sol,
        };
    }
    function themeItem(s, rng, withText) {
        const [right, topic, event, opp] = s.theme;
        return {
            q: `${lead(s.t, withText)}<b>Which sentence best states the theme of ${withText ? 'this' : 'the'} story?</b>`,
            ans: LA.mc(rng, right, [topic + '.', event, opp]),
            hint: 'What does the main character learn? The theme is a lesson for life, written as a full sentence.',
            sol: `The theme is a full-sentence lesson anyone could use. "${topic}." is only a topic, "${event}" happens only in this story, and "${opp}" is the opposite of what the story shows.`,
        };
    }
    function sayingItem(s, rng, withText) {
        const [k, w1, w2] = s.say;
        return {
            q: `${lead(s.t, withText)}<b>Which saying best fits the lesson of ${withText ? 'this' : 'the'} story?</b>`,
            ans: LA.mc(rng, SAYINGS[k][0], [SAYINGS[w1][0], SAYINGS[w2][0]]),
            hint: 'First say the lesson in your own words. Then find the saying that means the same thing.',
            sol: `"${SAYINGS[k][0]}" means ${SAYINGS[k][1]} — and that is what this story shows: ${s.theme[0].charAt(0).toLowerCase() + s.theme[0].slice(1)}`,
        };
    }
    function swbstItem(s, withText) {
        const [S, W, B, So, T] = s.sw;
        const sample = `<b>Somebody:</b> ${S} · <b>Wanted:</b> ${W.replace(/^wanted /, '')} · <b>But:</b> ${B} · <b>So:</b> ${So} · <b>Then:</b> ${T}.<br><b>Summary:</b> ${S} ${W}, but ${B}, so ${So}, and then ${T}.`;
        return {
            q: `${lead(s.t, withText)}<b>Summarize ${withText ? 'this' : 'the'} story in one or two sentences using Somebody – Wanted – But – So – Then.</b>`,
            ans: LA.open(sample, SWBST_CHECK, { lines: 3, organizer: SWBST_ORG }),
            hint: 'Who is the main character? What did they want? What got in the way? What did they do? How did it end?',
            sol: 'Compare your summary with the sample. Your words can be different, but all five parts should be there — and no small details.',
        };
    }

    // ── Theme or summary? (stories) and main idea, not theme (articles) ──
    // Stories: [text, summary, theme]
    const TS_STORIES = [
        ['Lena wanted to make the basketball team, but last year she missed most of her shots at tryouts. All summer, she practiced free throws in the driveway every evening. This fall, her name was on the team list.', 'Lena practiced all summer and made the team.', 'Steady effort pays off.'],
        ['Omar found a wallet with forty dollars in it on the bus. He had been saving for a new game, but he handed the wallet to the driver. A week later, the owner sent him a thank-you card.', 'Omar found a wallet on the bus and turned it in.', 'Being honest is worth more than money.'],
        ['Ruby used to tease the new girl, Ava, about her accent. Then Ruby’s family moved to another country, and Ruby could not understand anyone at her new school. That night, she wrote Ava an apology.', 'Ruby moved away, felt lost at her new school, and apologized to Ava.', 'Knowing how it feels to be left out can teach us to be kind.'],
        ['Two squirrels both wanted the last acorn on the branch. While they chattered and shoved, a blue jay swooped down and flew off with it.', 'Two squirrels fought over an acorn until a blue jay took it.', 'When people fight over something, they may both lose it.'],
        ['Kai was scared of the high dive. Each day at camp, he climbed one step higher on the ladder before climbing back down. On the last day, he reached the top — and jumped.', 'Kai climbed a little higher each day until he jumped off the high dive.', 'You can face a big fear one small step at a time.'],
        ['Mira’s grandfather taught her to fold dumplings. Her first ones split open, and she wanted to quit. Grandpa laughed and said his first ones had split too. By the end of the night, her dumplings were perfect.', 'Grandpa helped Mira keep trying until her dumplings came out right.', 'Everyone starts as a beginner, so mistakes are part of learning.'],
        ['Leo wanted to be the star of the class play, so he hogged every scene at rehearsal. The other actors stopped helping him with his lines. On opening night, he forgot his words, and no one stepped in to help.', 'Leo hogged the stage, lost the cast’s help, and forgot his lines.', 'If you only look out for yourself, others may not be there for you.'],
        ['Jada’s soccer team was losing at halftime. Instead of yelling, the captain asked each player what she did best. They switched positions, passed more, and won by two goals.', 'Jada’s team changed its plan at halftime and came back to win.', 'Using everyone’s strengths can turn things around.'],
        ['Ben’s soccer ball smashed his neighbor’s flowerpot. He could have run home, but he knocked on her door and offered to buy a new one. She thanked him and asked him to help plant the flowers.', 'Ben broke a flowerpot, admitted it, and helped his neighbor replant.', 'Owning up to a mistake earns people’s trust.'],
        ['Sofia saved her allowance for months to buy fancy sneakers. Her friends barely noticed them, and soon they felt ordinary. What she remembered most that year was the day her friends helped her fix up the old treehouse.', 'Sofia bought the sneakers she wanted, but a day with friends meant more to her.', 'Time with people we care about matters more than things.'],
        ['Tomás thought his little sister was too young to play board games. One rainy afternoon, he finally taught her checkers. She beat him twice in a row.', 'Tomás taught his little sister checkers, and she beat him.', 'Don’t underestimate someone just because they are young.'],
        ['The village had one well, and every family took more water than it needed. In the dry summer, the well ran empty. The next year, the families agreed to share fairly, and there was water all summer long.', 'The well ran dry until the families agreed to share the water fairly.', 'When everyone takes only a fair share, there is enough for all.'],
        ['Nadia was so nervous about her piano recital that she wanted to stay home. Her mom reminded her how hard she had practiced. Nadia played, made one small slip, kept going, and finished to loud applause.', 'Nadia was nervous, but she played her recital and did well.', 'Being brave means doing something even when you are scared.'],
        ['Eli laughed at his friend Sam’s painting at the art fair. The next day, Eli’s clay pot cracked in the kiln, and Sam was the first to help him glue it. Eli’s face burned with shame.', 'Eli laughed at Sam’s painting, and then Sam helped him fix his cracked pot.', 'Treat others the way you want to be treated.'],
        ['Ana and her brother both wanted the bigger bedroom. Instead of arguing, they made a plan: each would have it for six months. By the first switch, they were fixing up both rooms together.', 'Ana and her brother agreed to take turns with the bigger bedroom.', 'Sharing and fairness can end a quarrel.'],
        ['Grandma Rose had never used a computer, but she wanted to see photos of her new grandson. Her neighbor, a fourth grader named Kofi, came over every Saturday to teach her. By spring, Grandma was sending him e-mails.', 'Kofi taught Grandma Rose to use a computer, and soon she was sending e-mails.', 'You are never too old to learn something new.'],
    ];
    // Articles: [text, main idea, life lesson that tempts, a detail]
    const MI_ARTICLES = [
        ['Bees visit flowers to drink nectar. As they move from flower to flower, pollen sticks to their fuzzy bodies and rubs off on the next flower. This helps the plants make fruit and seeds. Apples, almonds and blueberries all depend on bees.', 'Bees help many food plants make fruit and seeds.', 'Hard work helps everyone around you.', 'Pollen sticks to a bee’s fuzzy body.'],
        ['Leafcutter ants cannot eat leaves. Instead, they cut pieces of leaves and carry them home to an underground garden. There the leaves feed a fungus, and the ants eat the fungus. Different ants have different jobs: cutting, carrying, gardening or guarding.', 'Leafcutter ants grow their food in underground gardens.', 'Working together makes any job easier.', 'Some ants guard the nest.'],
        ['Before refrigerators, people had to find other ways to keep food from spoiling. They dried meat and fruit in the sun, packed fish in salt, and pickled vegetables in vinegar. In winter, some families cut ice from frozen lakes and stored it in sawdust.', 'Long ago, people used many methods to keep food from spoiling.', 'People should not waste food.', 'Some families stored ice in sawdust.'],
        ['A camel’s hump does not hold water. It holds fat, which the camel’s body can turn into energy when food is hard to find. Camels can also drink a huge amount of water at once — more than 25 gallons in a few minutes — and then go many days without drinking.', 'A camel’s body is built to survive long stretches without food or water.', 'Being patient helps you get through hard times.', 'A camel can drink more than 25 gallons at once.'],
        ['The Wright brothers did not just build an airplane; they studied birds first. They watched how birds twisted the tips of their wings to turn. Then they built gliders whose wings could twist the same way. In 1903, their powered plane flew for twelve seconds.', 'The Wright brothers learned from birds to build a plane that could fly and turn.', 'Never give up on your dreams.', 'The first flight lasted twelve seconds.'],
        ['Your heart is a muscle about the size of your fist. It pumps blood through tubes called blood vessels to every part of your body. The blood carries oxygen and food to your cells. Exercise makes the heart muscle stronger, just like other muscles.', 'The heart is a muscle that pumps blood to every part of the body.', 'Taking care of yourself is a sign of maturity.', 'The heart is about the size of your fist.'],
        ['Sea turtles return to the same beach where they hatched to lay their eggs, sometimes after traveling thousands of miles. Scientists think the turtles use Earth’s magnetic field like a map. Each beach has its own magnetic “signature,” and the turtles remember it.', 'Sea turtles may use Earth’s magnetic field to find their way back to the beach where they hatched.', 'There is no place like home.', 'Some sea turtles travel thousands of miles.'],
        ['Tornadoes form when warm, wet air near the ground meets cooler, drier air above. The warm air rises fast and begins to spin. If the spinning column of air touches the ground, it becomes a tornado. Its winds can be faster than 200 miles an hour.', 'Tornadoes form when warm air rises fast, spins, and touches the ground.', 'Always be prepared for trouble.', 'Tornado winds can top 200 miles an hour.'],
        ['Long ago, people wrote by pressing marks into wet clay or painting on papyrus. Paper was invented in China about two thousand years ago. Later, the printing press made it possible to copy books quickly, so many more people could own them and learn to read.', 'Writing materials and printing changed over time, making books easier to share.', 'Reading opens doors to the world.', 'Paper was invented in China.'],
        ['A seed holds a tiny baby plant and a store of food. When the soil is warm and wet enough, the seed swells and splits open. A root grows down first, and then a shoot pushes up toward the light. Once it has leaves, the young plant can make its own food.', 'A seed contains a baby plant that sprouts when conditions are right.', 'Small beginnings can lead to great things.', 'The root grows down first.'],
        ['Recycling paper saves trees, water and energy. Used paper is soaked and stirred into a mush called pulp. The pulp is cleaned, spread into thin sheets, and dried. Recycled paper becomes newspapers, cereal boxes and paper towels.', 'Used paper can be turned into new paper products, which saves resources.', 'We should all take care of the Earth.', 'Paper pulp is spread into thin sheets.'],
        ['Hummingbirds are the only birds that can fly backward. Their wings move in a figure-eight pattern, beating up to about 80 times a second. This lets them hover in front of a flower like a tiny helicopter while they sip nectar.', 'Hummingbirds have special wing movements that let them hover and fly backward.', 'Everyone has a special talent.', 'Their wings move in a figure-eight pattern.'],
    ];
    const TS_ITEMS = [
        ...TS_STORIES.flatMap(([t, sum, th], i) => [{ t, s: sum, k: 0, i }, { t, s: th, k: 1, i }]),
    ];
    const TS_CHOICES = ['A summary — it tells what happens in this story', 'A theme — it states a lesson about life'];

    // ── Keep, Trivial or Repeat? ──  [label, sentence]  K = keep, T = trivial detail, R = repeats an idea already given
    const KTR = [
        [['K', 'Honeybees share news by dancing.'], ['K', 'When a bee finds a good patch of flowers, it flies back to the hive and does a “waggle dance.”'], ['K', 'The direction of the dance shows the other bees which way to fly.'], ['T', 'The hive sat in a white wooden box behind a red barn.'], ['K', 'The length of the waggle tells them how far away the flowers are.'], ['R', 'In other words, bees send messages to each other by dancing.']],
        [['K', 'The Great Wall of China was built to protect China from invaders.'], ['K', 'Over many centuries, workers built and rebuilt walls across mountains and deserts.'], ['R', 'The wall was meant to keep attackers out of the country.'], ['K', 'Guards in watchtowers sent smoke signals when enemies came near.'], ['T', 'Today, the gift shops sell small models of the wall.'], ['K', 'Long sections still stand, and it is one of the most famous structures on Earth.']],
        [['K', 'Mateo’s little sister wandered off at the county fair.'], ['T', 'Mateo was holding a blue balloon at the time.'], ['R', 'His sister was nowhere to be found — she was lost.'], ['K', 'He told a fair worker, who made an announcement over the loudspeakers.'], ['K', 'Ten minutes later, she was found petting the goats, and Mateo hugged her tight.']],
        [['K', 'Octopuses can change color in less than a second.'], ['K', 'Special cells in their skin hold colors that they can show or hide.'], ['K', 'They use this trick to blend in with rocks and coral.'], ['R', 'An octopus can switch its color almost instantly.'], ['K', 'Changing color also lets them flash warnings at enemies.'], ['T', 'One octopus at our city aquarium is named Inky.']],
        [['K', 'Washing your hands is one of the best ways to stop germs from spreading.'], ['K', 'Germs on things you touch can get into your body through your eyes, nose and mouth.'], ['K', 'Scrubbing with soap for twenty seconds removes most of them.'], ['T', 'The soap in our bathroom smells like oranges.'], ['R', 'Clean hands keep germs from passing from person to person.'], ['K', 'That is why doctors say to wash before eating and after using the bathroom.']],
        [['K', 'Hana wanted to win the school science fair.'], ['K', 'She built a model volcano, but it would not erupt in her practice run.'], ['R', 'Hana really hoped to take a prize at the fair.'], ['K', 'She read more about the reaction and learned she needed more baking soda.'], ['T', 'Her lab coat was two sizes too big.'], ['K', 'On fair day, the volcano erupted perfectly, and she won second place.']],
        [['K', 'Beavers change the land where they live.'], ['K', 'They cut down trees with their strong teeth and build dams across streams.'], ['K', 'The dams make ponds where fish, frogs and birds can live.'], ['T', 'Baby beavers are called kits.'], ['R', 'In this way, beavers reshape the places where they live.'], ['K', 'Some scientists even use beavers to help bring back dried-up wetlands.']],
        [['K', 'Grandpa’s old truck broke down on the way to the lake.'], ['T', 'The truck was painted dark green.'], ['K', 'Grandpa and Ellie walked a mile to a farmhouse to ask for help.'], ['K', 'The farmer towed the truck with her tractor and fixed a loose belt.'], ['R', 'Their truck had stopped working on the drive to the lake.'], ['K', 'They reached the lake by noon and spent the afternoon fishing.']],
        [['K', 'Polar bears are built for the freezing Arctic.'], ['K', 'Thick fur and a layer of fat keep their bodies warm.'], ['K', 'Their wide paws spread out their weight so they do not sink into the snow.'], ['T', 'Polar bears show up in many cartoons and ads.'], ['R', 'Their bodies are made to handle the bitter cold of the Arctic.'], ['K', 'Under the fur, their black skin soaks up heat from the sun.']],
        [['K', 'Recycling aluminum cans saves a lot of energy.'], ['K', 'Making a can from recycled metal uses far less energy than making one from raw ore.'], ['K', 'A recycled can can be back on a store shelf in about two months.'], ['R', 'Using old cans to make new ones takes much less power.'], ['T', 'The recycling bins at our school are painted green.'], ['K', 'That is why many towns collect cans every week.']],
        [['K', 'Zoe and her best friend, Priya, both ran for class president.'], ['K', 'During the campaign, they stopped sitting together at lunch.'], ['T', 'The cafeteria served tacos that week.'], ['R', 'The two friends were running against each other for president.'], ['K', 'Priya won, and Zoe congratulated her and offered to help.'], ['K', 'By Friday, they were sitting together again, planning a school garden.']],
        [['K', 'Sleep helps your brain and body grow.'], ['K', 'While you sleep, your brain sorts and stores what you learned during the day.'], ['K', 'Your body also repairs muscles and releases a hormone that helps you grow.'], ['R', 'Sleep is important for growing minds and bodies.'], ['T', 'Some people like to sleep with a fan on.'], ['K', 'Doctors say children ages 6 to 12 need 9 to 12 hours of sleep each night.']],
    ];
    const KTR_CHOICES = ['K — keep: a main idea or key detail', 'T — trivial: a small detail that does not matter', 'R — repeat: it says again an idea already given'];

    // ── Summary cloze: [title, paragraphs, summary with {1}…{5}, [answers], [extra words]] ──
    const CLOZE = [
        ['Why Leaves Change Color', ['Leaves are green because they are full of <i>chlorophyll</i>, the substance plants use to make food from sunlight. Leaves also have yellow and orange colors, but in summer the green covers them up.', 'In fall, the days get shorter and cooler. Trees stop making chlorophyll and get ready to rest for the winter. As the green fades, the yellow and orange that were hidden all along begin to show. Some trees, like red maples, also make brand-new red colors in the fall.'],
            'Leaves are green because of {1}. In fall, the days get {2}, and trees stop making it. As the green {3}, yellow and orange colors that were {4} all summer show through. Some trees also make new {5} colors.', ['chlorophyll', 'shorter', 'fades', 'hidden', 'red'], ['longer', 'water']],
        ['Finding Food in the Dark', ['Many bats hunt at night, when it is too dark to see well. Instead of using their eyes, they use their ears.', 'A hunting bat sends out high squeaks, most of them too high for people to hear. The sound bounces off a moth or a mosquito and comes back as an echo. By listening to the echoes, the bat can tell where the insect is, how big it is, and which way it is moving. This skill is called <i>echolocation</i>. It is so exact that a bat can snatch a tiny insect out of the air.'],
            'Many bats hunt in the {1} by using sound. They send out high {2} that bounce off insects. The bats listen for the {3} to find their prey. This skill is called {4}, and it lets bats catch {5} in midair.', ['dark', 'squeaks', 'echoes', 'echolocation', 'insects'], ['daylight', 'colors']],
        ['The Railroad Across America', ['Before 1869, crossing the United States took months by wagon or weeks by ship around South America. Two railroad companies set out to change that. One built east from California, and the other built west from Nebraska. Thousands of workers, many of them immigrants from China and Ireland, laid track across deserts and blasted tunnels through mountains.', 'In May 1869, the two lines met at Promontory Summit in Utah, and a golden spike was tapped into the last tie. Now a trip from coast to coast took about a week. Towns grew up along the tracks, and goods moved across the country faster than ever before.'],
            'In {1}, workers finished a railroad that crossed the {2}. Two companies built toward each other and met in {3}. The railroad cut the trip from coast to coast to about a {4}, and it helped {5} grow along the tracks.', ['1869', 'country', 'Utah', 'week', 'towns'], ['1776', 'year']],
        ['Maya’s Tomato Patch', ['Maya planted twelve tomato seedlings in her backyard in May. She watered them every morning before school. One Saturday, she found that half of them had been nibbled down to stubs. Rabbit tracks dotted the dirt.', 'Maya did not give up. With her uncle’s help, she built a fence around the patch from old chicken wire and wooden stakes. The rabbits could not get in. By August, the plants were heavy with fruit — far more than her family could eat — so Maya filled baskets and gave them to the neighbors on her street.'],
            'Maya wanted to grow {1}, but {2} ate some of her young plants. She built a {3} to keep them out. By August, she had more tomatoes than her family could eat, so she {4} them with her {5}.', ['tomatoes', 'rabbits', 'fence', 'shared', 'neighbors'], ['deer', 'sold']],
        ['Lucky’s Rescue', ['On his way home from school, Jamal heard a faint meowing. It seemed to come from the street itself. He knelt down beside a storm drain and saw two green eyes blinking up at him from the darkness.', 'The heavy metal grate would not budge, so Jamal ran home and his mom called the fire department. Two firefighters lifted the grate and gently pulled out a wet, shivering kitten. No one came to claim it, so a week later Jamal’s family adopted it. They named it Lucky.'],
            'Jamal heard {1} coming from a storm drain. His mom called the {2}, who lifted the heavy {3} and pulled out a tiny {4}. Jamal’s family {5} it and named it Lucky.', ['meowing', 'firefighters', 'grate', 'kitten', 'adopted'], ['barking', 'puppy']],
        ['How a Volcano Grows', ['Deep under Earth’s surface, it is so hot that some rock melts. This melted rock is called <i>magma</i>. Because it is lighter than the solid rock around it, magma slowly pushes upward through cracks in Earth’s crust.', 'When magma bursts out onto the surface, it is called <i>lava</i>. Volcanoes can also blast out clouds of ash. The lava and ash cool and harden into rock. Eruption after eruption, layer after layer, the pile grows into a mountain.'],
            'Deep underground, melted rock called {1} pushes up through {2} in Earth’s crust. When it bursts out, it is called {3}. Layers of lava and {4} cool and harden, building a {5} over time.', ['magma', 'cracks', 'lava', 'ash', 'mountain'], ['ice', 'river']],
        ['What Makes a Hiccup?', ['A hiccup starts with your <i>diaphragm</i>, the large, dome-shaped muscle under your lungs that helps you breathe. Usually it moves smoothly. Sometimes, though — after eating too fast or drinking a fizzy drink — it suddenly tightens.', 'That sudden tug pulls air into your throat. Your vocal cords snap shut to stop the air, and that makes the “hic” sound. Most hiccups go away on their own after a few minutes.'],
            'A hiccup starts when your {1}, a muscle under your lungs, suddenly {2}. Air rushes in, and your {3} snap shut, making the “hic” {4}. Most hiccups go away on their own in a few {5}.', ['diaphragm', 'tightens', 'vocal cords', 'sound', 'minutes'], ['stomach', 'hours']],
        ['The Craft-Stick Bridge', ['For the science fair, Owen and Lila built a bridge out of craft sticks and glue. They were sure it would be strong. But when they set a bag of sugar on it for their first test, the bridge folded in the middle and collapsed.', 'Lila read that engineers use triangles because they do not bend out of shape. The friends rebuilt the sides as a row of triangles. At the fair, their new bridge held twenty pounds of books, and they won a blue ribbon.'],
            'Owen and Lila built a {1} out of craft sticks for the science fair. In their first test, it {2}. They rebuilt it using {3} to make it stronger. At the fair, it held {4} pounds, and they won a blue {5}.', ['bridge', 'collapsed', 'triangles', 'twenty', 'ribbon'], ['tower', 'five']],
        ['Layers of the Rain Forest', ['A tropical rain forest is like a building with four floors. At the very top, a few giant trees poke out above everything else. This is the <i>emergent layer</i>.', 'Below them is the <i>canopy</i>, a thick roof of leaves and branches. Most rain forest animals, from monkeys to toucans, live up here, where there is plenty of sunlight and fruit. Under the canopy is the dim, shady <i>understory</i>. At the bottom is the dark <i>forest floor</i>, where fallen leaves rot quickly and feed the soil.'],
            'A rain forest has four {1}. Giant trees poke out at the top, above the {2}, a thick roof of leaves where {3} of the animals live. Below it is the shady {4}, and at the bottom is the dark forest {5}.', ['layers', 'canopy', 'most', 'understory', 'floor'], ['few', 'desert']],
        ['The Monarchs’ Long Trip', ['Each fall, millions of monarch butterflies in eastern North America fly south. Some travel more than two thousand miles to reach the mountains of central Mexico. There they cluster by the thousands on fir trees and rest through the winter.', 'In spring, the monarchs head north again. They lay eggs along the way and die, and their children and grandchildren continue the journey. It takes several generations to get all the way back to Canada and the northern United States.'],
            'Each {1}, monarch butterflies fly thousands of miles south to {2}. They spend the winter resting in {3} trees. In spring they head north, but the trip back takes several {4}, so the butterflies that return are the {5} and grandchildren of the ones that left.', ['fall', 'Mexico', 'fir', 'generations', 'children'], ['spring', 'Canada']],
    ];

    LA.register({
        course: 'reading',
        id: 9,
        goals: [
            'Write a <b>summary</b>: only the most important ideas, in order, in your own words.',
            'Decide what to <b>keep</b> (main idea, key events, the ending) and what to <b>cut</b> (small details, examples, opinions).',
            'Summarize a story with <b>Somebody – Wanted – But – So – Then</b> and an article with <b>main idea + key details</b>.',
            'Tell a <b>theme</b> (a lesson for life, as a full sentence) from a <b>topic</b> (one word or phrase).',
            'Find a story\'s theme from how the character changes and what the character learns.',
        ],
        reminder: 'Summary = the most important ideas, short, in order, in your own words — no small details, no opinions, nothing added. Theme = the lesson for life, written as a full sentence (not one word).',
        tutorial: [
            {
                h: 'What is a summary?',
                html: `<p>A <b>summary</b> is a short retelling of the <b>most important ideas</b> in something you read. It is much shorter than the
                    text. If a friend asks, "What was that book about?", you don't read the whole book aloud — you give a summary!</p>
                    <div class="la-key">A good summary is <b>short</b>, tells only the <b>big ideas</b>, keeps them <b>in order</b>, and uses <b>your own words</b>.</div>
                    <table><tr><th>Retelling</th><th>Summarizing</th></tr>
                    <tr><td>Tells almost everything, in lots of sentences</td><td>Tells only the most important parts, in 1–3 sentences</td></tr>
                    <tr><td>Includes small details (the dog's name, the color of a shirt)</td><td>Leaves out small details</td></tr>
                    <tr><td>Might copy sentences from the text</td><td>Uses your own words</td></tr></table>
                    <div class="la-tip"><b>Why learn this?</b> Summarizing proves you understood what you read. It also helps you study, take notes and answer test questions like "Which is the best summary?"</div>`,
            },
            {
                h: 'Keep it or cut it?',
                html: `<p>The hardest part of summarizing is deciding what to leave out. Ask: <b>"If I took this out, would the reader still understand the main idea or what happened?"</b> If yes, cut it.</p>
                    <div class="la-cols"><div><h4>✅ Keep</h4><ul><li>the <b>main idea</b> (nonfiction)</li><li>the main character and the <b>problem</b></li><li>the <b>key events</b> that change things</li><li>how it <b>ends</b></li></ul></div>
                    <div><h4>✂️ Cut</h4><ul><li>small details (colors, names of pets, what someone wore)</li><li>extra examples and lists</li><li>ideas that are repeated</li><li><b>your opinion</b> ("it was great")</li></ul></div></div>
                    <div class="la-warn"><b>Four classic summary mistakes</b><ol>
                    <li><b>Too narrow:</b> tells only one detail or only the beginning.</li>
                    <li><b>Opinion added:</b> "…and it was the best story ever." A summary reports; it doesn't judge.</li>
                    <li><b>Something added:</b> includes a fact or event that is <i>not in the text</i>, even if it is true.</li>
                    <li><b>Too long:</b> retells everything instead of choosing.</li></ol></div>`,
            },
            {
                h: 'Summarizing a story: Somebody – Wanted – But – So – Then',
                html: `<p>For fiction, answer five questions and join the answers into one or two sentences.</p>
                    <table><tr><th>Somebody</th><th>Wanted</th><th>But</th><th>So</th><th>Then</th></tr>
                    <tr><td>Who is the main character?</td><td>What did the character want?</td><td>What was the problem?</td><td>What did the character do about it?</td><td>How did it end?</td></tr>
                    <tr><td>Goldilocks</td><td>wanted food and a place to rest</td><td>the only house she found belonged to three bears</td><td>she went in anyway and tried their porridge, chairs and beds</td><td>the bears came home and found her, and she ran away</td></tr></table>
                    <div class="la-model">Goldilocks wanted food and rest, but the only house she found belonged to three bears, so she went in anyway and tried their porridge, chairs and beds, and then the bears came home and she ran away.</div>
                    <div class="la-warn"><b>Leave out</b> the small stuff: that one bowl was too hot and one was too cold, or that Baby Bear's chair broke. Those are details, not the big events.</div>
                    <div class="la-tip">Check the <b>Then</b> part! The most common story-summary mistake is stopping at the beginning or the middle and leaving out how the problem was solved.</div>`,
            },
            {
                h: 'Summarizing nonfiction: main idea + key details',
                html: `<p>For an article, start with the <b>main idea</b> of the <i>whole</i> article. Then add the <b>2–3 most important details</b> that support it.</p>
                    <ol><li>Read each paragraph and sum it up in a few words in the margin ("¶2: how beavers cut trees").</li>
                    <li>Look at your notes. What do they all have in common? That is the <b>main idea</b>.</li>
                    <li>Choose the 2–3 notes that matter most. Drop examples and fun facts.</li>
                    <li>Write it in your own words, in 2–3 sentences.</li></ol>
                    <table class="la-organizer"><tr><th>Main idea</th><th>Key detail 1</th><th>Key detail 2</th><th>Key detail 3</th></tr>
                    <tr><td>Beavers build dams to make safe ponds.</td><td>They cut down trees with strong front teeth</td><td>They pile sticks, rocks and mud across a stream</td><td>The deep pond keeps their lodge safe from predators</td></tr></table>
                    <div class="la-model">Beavers build dams to make deep, safe ponds. They cut down trees with their strong teeth and pile sticks, rocks and mud across a stream. The pond that forms keeps their home safe from predators.</div>
                    <div class="la-warn"><b>Watch out:</b> a choice that sums up only ONE paragraph is not a summary of the whole article — even if every word of it is true.</div>`,
            },
            {
                h: 'What is a theme?',
                html: `<p>The <b>theme</b> is the <b>message or lesson</b> the author wants you to learn — a big idea about life that fits many people, not only the characters.</p>
                    <div class="la-rule">Topic = one word or phrase (friendship). Theme = a full sentence about it (A real friend tells you the truth, even when it is hard to hear).</div>
                    <table><tr><th>Topic (what it's about)</th><th>Theme (what it teaches)</th></tr>
                    <tr><td>curiosity</td><td>Asking questions helps you learn about the world.</td></tr>
                    <tr><td>forgiveness</td><td>Forgiving someone can help a friendship heal.</td></tr>
                    <tr><td>mistakes</td><td>Mistakes are part of learning, so keep going.</td></tr>
                    <tr><td>jealousy</td><td>Being jealous of others can keep you from enjoying what you have.</td></tr></table>
                    <div class="la-tip">One topic can have many themes. A story about <b>money</b> might teach "Saving a little at a time adds up" or "Money cannot buy true friends." That is why the theme has to be a full sentence: it says <i>what</i> the story teaches about the topic.</div>
                    <div class="la-warn"><b>Three things that are NOT a theme:</b><ul>
                    <li>a <b>topic word</b>: "Friendship."</li>
                    <li>a <b>plot event</b>: "Rosa finds her lost cat." (That only happens in this story.)</li>
                    <li>the <b>opposite</b> of what the story shows: "It is best to never try new things." (in a story where trying something new turns out well)</li></ul></div>`,
            },
            {
                h: 'How to find the theme',
                html: `<p>Authors rarely say the theme out loud. You find it like a detective, using these clues:</p>
                    <ol><li><b>The problem:</b> What problem does the main character face?</li>
                    <li><b>The change:</b> How is the character different at the end? (impatient → patient)</li>
                    <li><b>The lesson:</b> What does the character learn? Look closely at the <b>ending</b> and at what a wise character (a grandparent, a teacher, a friend) says.</li>
                    <li><b>The title:</b> Sometimes it hints at the big idea.</li></ol>
                    <div class="la-key">Then turn the lesson into a sentence that would be true for <b>anyone</b>: "Kip learned to pass the ball to his teammates" → "Sharing makes a game more fun for everyone."</div>
                    <div class="la-warn"><b>Check your theme against the whole story.</b> A sentence can sound wise and still be the wrong theme. Ask: does the <b>ending</b> prove it? If the character learns to wait, "Always act fast" cannot be the theme, no matter how good it sounds.</div>
                    <div class="la-tip"><b>Sayings can match themes.</b> "Many hands make light work" fits a story about teamwork. "Look before you leap" fits a story where someone acts without thinking. To choose a saying, first say the theme in your own words, then find the saying that means the same thing.</div>`,
            },
            {
                h: 'Putting it together',
                html: `<p>Use this checklist after every story or article:</p>
                    <ol><li><b>Summary:</b> Did I tell the whole thing — beginning, middle and end (or main idea + key details)?</li>
                    <li>Did I cut small details, examples and repeats?</li>
                    <li>Did I keep my opinion out and add nothing that isn't in the text?</li>
                    <li>Did I use my own words?</li>
                    <li><b>Theme (fiction):</b> Is it a full sentence? Does it fit real life? Can I point to an event that shows it?</li></ol>
                    <div class="la-tip">On a multiple-choice test, cross out choices that are <b>too narrow</b> (one detail), <b>opinions</b>, or <b>not in the text</b>. The best summary is the one that covers everything important — and nothing extra.</div>`,
            },
        ],
        summary: [
            { topic: 'Summary', points: ['Short, in order, in your own words', 'Main idea + key events or details', 'Include how it ends'] },
            { topic: 'Cut', points: ['Small details, examples, repeats', 'Opinions ("the best ever")', 'Anything not in the text'] },
            { topic: 'Stories vs. articles', points: ['Story: Somebody–Wanted–But–So–Then', 'Article: main idea + 2–3 key details', 'One paragraph ≠ the whole article'] },
            { topic: 'Theme', points: ['A lesson for life, as a full sentence', 'Not a topic word, not one event', 'Find it from the change and the ending'] },
        ],
        examples: [
            {
                title: 'Theme, topic or event?', q: 'Label each one as a theme, a topic or an event: <b>(1)</b> Curiosity &nbsp; <b>(2)</b> Omar asks the zookeeper why flamingos are pink. &nbsp; <b>(3)</b> Asking questions is a great way to learn about the world.',
                steps: ['(1) "Curiosity" is a single word. It names what a story could be about, so it is a <b>topic</b>.', '(2) tells what one character does in one story, so it is an <b>event</b>.', '(3) is a full sentence with a lesson that fits anyone\'s life, so it is a <b>theme</b>.'],
                answer: '(1) topic &nbsp; (2) event &nbsp; (3) <b>theme</b>',
            },
            {
                title: 'Keep or drop?',
                passage: '<p>Sloths move very slowly to save energy. They eat mostly leaves, which give them very little energy. <u>A sloth\'s fur can look green because tiny plants called algae grow in it.</u> A sloth may climb down from its tree only about once a week. <u>Their slow bodies use far less energy than the bodies of most mammals their size.</u></p>',
                q: 'Should each underlined sentence go in a summary of the paragraph?',
                steps: ['Find the main idea first. The first sentence says it: sloths move slowly to save energy.', 'The green-fur sentence is a fun fact, but it is not about saving energy. Ask: "If I cut it, would the reader still get the main idea?" Yes, so <b>drop</b> it.', 'The last sentence tells how being slow helps the sloth. It supports the main idea, so <b>keep</b> it.'],
                answer: 'Drop the sentence about green fur; <b>keep</b> the last sentence.',
            },
            {
                title: 'Choose the best summary',
                passage: '<p>Long before GPS, lighthouses kept ships safe at night. Each lighthouse stood on a dangerous coast or rocky point. Its bright light warned sailors to stay away from the rocks. Every lighthouse flashed in its own pattern, so sailors could tell which one they were seeing and figure out where they were.</p>',
                q: 'Which is the best summary?<br>(A) Lighthouses stood on rocky points.<br>(B) Lighthouses warned ships away from dangerous coasts at night, and their flash patterns helped sailors know where they were.<br>(C) Lighthouses warned ships away from danger, and lighthouse keepers had the loneliest job in the world.<br>(D) Lighthouses warned ships away from danger, and many were painted with red and white stripes.',
                steps: ['(A) is true, but it tells only one small detail. It is <b>too narrow</b>.', '(C) adds an <b>opinion</b>: "the loneliest job in the world."', '(D) adds a fact that is <b>not in the paragraph</b> (the stripes). Even if it is true for some lighthouses, a summary may only use ideas from the text.', '(B) covers the whole paragraph and adds nothing.'],
                answer: '<b>(B)</b>',
            },
            {
                title: 'What is wrong with this summary?',
                passage: '<p>A hot-air balloon flies because hot air is lighter than cool air. A burner under the balloon heats the air inside it, and the balloon rises. To come down, the pilot lets the air inside cool off. Pilots cannot steer, so they move up or down to catch winds blowing in different directions.</p>',
                q: 'A student wrote this summary: <i>"Hot-air balloon pilots cannot steer."</i> What is wrong with it?',
                steps: ['Is it true? Yes, the last sentence says so. So nothing is <b>added</b>, and there is no <b>opinion</b>.', 'Does it cover the whole paragraph? No. It skips the main idea: heating the air makes the balloon rise, and cooling it lets the balloon come down.', 'So it is <b>too narrow</b>. A better summary: "Heating the air makes a hot-air balloon rise and cooling it brings it down, and pilots change height to catch different winds."'],
                answer: 'It is <b>too narrow</b>: it tells only one detail and leaves out the main idea.',
            },
            {
                title: 'Somebody – Wanted – But – So – Then',
                passage: '<p>Little Goat wanted the red apples on the other side of the fence, but the fence was too high to jump. She tried to squeeze underneath it and got stuck halfway, with her tail waving in the air. After wiggling free, she walked along the fence and found a loose board. She nudged it aside, trotted through and ate apples until she was full.</p>',
                q: 'Summarize the story in one sentence.',
                steps: ['<b>Somebody:</b> Little Goat. <b>Wanted:</b> the apples on the other side of the fence.', '<b>But:</b> the fence was too high to jump, and she got stuck trying to squeeze under it.', '<b>So:</b> she searched along the fence and found a loose board. <b>Then:</b> she got through and ate apples.', 'Leave out small details, like her waving tail, and join the five parts into one sentence.'],
                answer: 'Little Goat wanted the apples behind a high fence, but she couldn\'t jump it or squeeze under it, so she searched until she found a loose board, and then she slipped through and ate her fill.',
            },
            {
                title: 'Find the theme, then match a saying',
                passage: '<p>Fern the Fox wanted to win the berry-picking contest so badly that she hid Rabbit\'s basket behind a log. Fern won, but when she held up her prize, no one cheered. Rabbit just looked at the ground. That night, Fern sat alone with her prize and felt worse than if she had lost. The next year she played fair and came in second, and all her friends danced with her at the party afterward.</p>',
                q: 'What is the theme? (A) Berry picking. (B) Fern hides Rabbit\'s basket. (C) Cheating to win can cost you more than losing. (D) Winning is the only thing that matters.<br>Then choose the saying that fits best: "Slow and steady wins the race," "Honesty is the best policy," or "Many hands make light work."',
                steps: ['(A) is a topic word, and (B) is one event from the story.', '(D) is the opposite of what Fern learns: her win felt empty.', 'Look at the change: Fern goes from cheating to playing fair, and playing fair makes her happier. That is theme (C).', 'Saying: cheating is a way of being dishonest, and Fern is happier when she plays fair, so "Honesty is the best policy" fits. The other two sayings are about steady effort and teamwork.'],
                answer: '<b>(C)</b> Cheating to win can cost you more than losing. Saying: "Honesty is the best policy."',
            },
            {
                title: 'Summarize an article',
                q: 'An article called "How Seeds Travel" has five paragraphs: (1) plants can\'t walk, so their seeds need ways to reach new places; (2) the wind carries light seeds, like dandelion fluff and spinning maple "helicopters"; (3) animals carry seeds that stick to their fur, or eat berries and drop the seeds somewhere else; (4) water carries some seeds, like coconuts, to new shores; (5) the writer thinks maple "helicopters" are the most fun to watch. Write a summary.',
                steps: ['Find the main idea of the WHOLE article: plants have different ways to send their seeds to new places.', 'Pick the key details: wind (paragraph 2), animals (paragraph 3) and water (paragraph 4).', 'Drop the writer\'s opinion in paragraph 5. Then write it in your own words, main idea first.'],
                answer: 'Plants can\'t move, so their seeds travel to new places in different ways. The wind blows light seeds, animals carry seeds on their fur or drop them after eating berries, and water floats some seeds, like coconuts, to new shores.',
            },
        ],
        practice: [
            {
                id: 'theme-topic', name: 'Theme, topic or event?', level: 1,
                directions: 'Is each one a theme, a topic or an event? Circle the letter.',
                gen(rng) {
                    const r = rng.next();
                    const [s, k] = r < 0.45 ? [rng.pick(THEMES), 0] : r < 0.75 ? [rng.pick(TOPICS), 1] : [rng.pick(EVENTS), 2];
                    return {
                        q: `<b>${s}</b>`,
                        ans: LA.mc(null, TTE[k], TTE, { keepOrder: true }),
                        hint: 'Is it a full sentence? Does it teach a lesson that fits many people, or does it tell what happens to particular characters?',
                        sol: k === 0 ? 'It is a full sentence that teaches a lesson anyone could use, so it is a theme.'
                            : k === 1 ? 'It is only a word or phrase that names what a story could be about. A theme would say something about it in a full sentence.'
                                : 'It tells what happens to particular characters in one story, so it is a plot event, not a lesson for life.',
                    };
                },
            },
            {
                id: 'keep-drop', name: 'Keep it or drop it?', level: 1,
                directions: 'Read the paragraph. Should each underlined sentence go in a summary? Circle the letter.',
                gen(rng) {
                    const [pi, si] = rng.pick(KD_ITEMS);
                    const p = KD[pi];
                    const tag = p[si][0];
                    const text = p.map((s, i) => (i === si ? `<u>${s[1]}</u>` : s[1])).join(' ');
                    return {
                        q: text,
                        ans: LA.mc(null, KD_CHOICES[tag === 'K' ? 0 : 1], KD_CHOICES, { keepOrder: true }),
                        hint: KD_HINT,
                        sol: kdSol(p, si),
                    };
                },
            },
            {
                id: 'keep-drop-set', name: 'Keep or drop: a whole paragraph', level: 1, passage: true,
                directions: 'Read the paragraph. Should each underlined sentence go in a summary of the paragraph? Circle the letter.',
                gen(rng) {
                    const pi = rng.int(0, KD.length - 1);
                    const p = KD[pi];
                    let n = 0;
                    const lab = p.map(s => (s[0] === 'N' ? null : 'abcdefg'[n++]));
                    const text = p.map((s, i) => (lab[i] ? `<b>(${lab[i]})</b> <u>${s[1]}</u>` : s[1])).join(' ');
                    return {
                        title: '', passage: `<p class="np">${text}</p>`,
                        items: p.map((s, i) => (lab[i] ? {
                            q: `Sentence <b>(${lab[i]})</b>: "${s[1]}"`,
                            ans: LA.mc(null, KD_CHOICES[s[0] === 'K' ? 0 : 1], KD_CHOICES, { keepOrder: true }),
                            hint: KD_HINT, sol: kdSol(p, i),
                        } : null)).filter(Boolean),
                    };
                },
            },
            {
                id: 'summ-story', name: 'Story: summary and theme', level: 2, passage: true,
                directions: 'Read the story. Then answer the questions.',
                gen(rng) {
                    const s = rng.pick(STORIES);
                    return { title: s.title, passage: para(s.paras, s.poem), items: s.qs.map(x => buildQ(x, rng, s)) };
                },
            },
            {
                id: 'best-summary', name: 'Best summary of a paragraph', level: 2,
                directions: 'Read the paragraph. Circle the letter of the best summary.',
                gen: rng => bestItem(rng.pick(BEST), rng, true),
            },
            {
                id: 'short-theme', name: 'Find the theme', level: 2,
                directions: 'Read the short story. Circle the letter of the sentence that best states the theme.',
                gen: rng => themeItem(rng.pick(SHORT), rng, true),
            },
            {
                id: 'saying', name: 'Which saying fits?', level: 2,
                directions: 'Read the short story. Circle the letter of the saying that best fits its lesson.',
                gen: rng => sayingItem(rng.pick(SHORT), rng, true),
            },
            {
                id: 'short-set', name: 'Short stories: theme and sayings', level: 2, passage: true,
                directions: 'Read each short story. Then answer the questions about it.',
                gen(rng) {
                    const s = rng.pick(SHORT);
                    const items = [themeItem(s, rng, false), sayingItem(s, rng, false)];
                    if (s.sw && rng.bool(0.5)) items.push(swbstItem(s, false));
                    return { title: '', passage: `<p class="np">${s.t}</p>`, items };
                },
            },
            {
                id: 'summ-article', name: 'Article: summary and main idea', level: 3, passage: true,
                directions: 'Read the article. Then answer the questions.',
                gen(rng) {
                    const a = rng.pick(ARTICLES);
                    return {
                        title: a.title, passage: para(a.paras),
                        items: a.qs.map(x => {
                            const it = buildQ(x, rng, null);
                            if (x[0] === 'open') {
                                it.ans = LA.open(x[2], x[3], { lines: 4, organizer: SUM_ORG });
                                it.hint = 'Write the main idea of the whole article first. Then pick the 2–3 details that matter most and put them in your own words.';
                                it.sol = 'Compare with the sample: main idea first, then a few key details, with no small facts or opinions.';
                            }
                            return it;
                        }),
                    };
                },
            },
            {
                id: 'whats-wrong', name: 'What is wrong with this summary?', level: 3,
                directions: 'Read the paragraph and the summary a student wrote. Circle the letter that tells what is wrong with the summary (or that nothing is).',
                gen(rng) {
                    const [i, t] = rng.pick(FLAW_ITEMS);
                    return flawItem(BEST[i], t, true);
                },
            },
            {
                id: 'para-set', name: 'Summarize a paragraph, then check a summary', level: 3, passage: true,
                directions: 'Read each paragraph. Choose the best summary. Then decide what is wrong with the summary a student wrote.',
                gen(rng) {
                    const e = rng.pick(BEST);
                    const t = rng.pick(['narrow', 'opinion', 'extra']);
                    return { title: '', passage: `<p class="np">${e.p}</p>`, items: [bestItem(e, rng, false), flawItem(e, t, false)] };
                },
            },
            {
                id: 'swbst', name: 'Write a Somebody–Wanted–But–So–Then summary', level: 3,
                directions: 'Read the story. Fill in the chart, then write a one- or two-sentence summary on the lines.',
                gen: rng => swbstItem(rng.pick(SW_STORIES), true),
            },
        ],
        assignment: [['theme-topic', 6], ['keep-drop-set', 2], ['summ-story', 1], ['short-set', 4], ['summ-article', 1], ['para-set', 4]],
    });
})();
