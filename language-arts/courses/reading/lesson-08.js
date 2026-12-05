/* Reading · Step 8 · Story Elements: Character, Setting & Plot (grades 3–5). */
(function () {
    'use strict';

    // ── Helpers ──
    const para = arr => arr.map((t, i) => `<p><span class="pn">${i + 1}</span> ${t}</p>`).join('');
    /** Build one question from a compact spec: mc {a, w} · fixed-order mc {a, k} · typed {t, acc} · open {o, c}. */
    function item(rng, x) {
        let ans;
        if (x.k) ans = LA.mc(null, x.a, x.k, { keepOrder: true });
        else if (x.w) ans = LA.mc(rng, x.a, x.w);
        else if (x.o) ans = LA.open(x.o, x.c, { lines: x.lines || 3 });
        else ans = LA.text(x.t, x.acc);
        return { q: x.q, ans, hint: x.h, sol: x.s };
    }
    const OPEN_EVIDENCE = ['Answers the question in a complete sentence', 'Uses a detail or words from the story', 'Explains how the detail proves the answer'];
    const passageGen = bank => rng => {
        const p = rng.pick(bank);
        return { title: p.title, passage: para(p.paras), items: p.qs.map(x => item(rng, x)) };
    };
    const PARAS = ['Paragraph 1', 'Paragraph 2', 'Paragraph 3', 'Paragraph 4', 'Paragraph 5', 'Paragraph 6'];

    // ── Realistic stories (level 2) ──
    const REAL = [
        {
            title: 'Rain on Fair Day',
            paras: [
                `Priya had worked on her science fair project for three weeks. Every afternoon she measured how tall her bean plants grew under different colored lights, and every evening she wrote the numbers neatly in her notebook.`,
                `On the morning of the fair, Priya carried her poster to the bus stop. The sky was gray and the wind was gusting, but she wasn't worried. Then a gust tore the poster from her hands and dropped it into a puddle. The ink ran, and her bright graphs turned into blue smears.`,
                `Priya's eyes stung. "Three weeks of work," she whispered.`,
                `Her little brother Dev tugged her sleeve. "You still have your notebook, right? The numbers are all in there."`,
                `Priya opened her backpack. The notebook was dry. At school, she asked Mr. Alvarez for a fresh sheet of poster paper and some markers. During lunch and recess, while her friends played kickball, she drew her graphs again, checking every number twice.`,
                `The new poster was not as fancy as the first one. But when the judges asked questions, Priya answered every one without looking at her notes. She knew her plants by heart. That afternoon, a judge pinned a blue ribbon to her table. "Good thing you remembered my notebook," Priya told Dev. "Good thing you never give up," he answered.`,
            ],
            qs: [
                { q: 'What is the setting at the beginning of paragraph 2?', a: 'a bus stop on a gray, windy morning', w: ['a classroom at lunchtime', 'a garden on a sunny evening', 'the school gym in the afternoon'], h: 'Reread the first two sentences of paragraph 2. Where is Priya, and what is the weather like?', s: 'Paragraph 2 says Priya carried her poster "to the bus stop" on "the morning of the fair" when "the sky was gray and the wind was gusting."' },
                { q: 'What is Priya\'s main problem in the story?', a: 'Her poster is ruined on the morning of the science fair.', w: ['Her bean plants will not grow.', 'She left her notebook at home.', 'Her brother will not let her play kickball.'], h: 'The problem is the big trouble the character has to fix. What goes wrong in paragraph 2?', s: 'The wind blows her poster into a puddle and the graphs smear. The notebook was NOT left at home — it was in her backpack and dry.' },
                { q: 'How does Priya solve her problem?', a: 'She uses the numbers in her notebook to make a new poster at school.', w: ['She asks the judges to wait until tomorrow.', 'Dev makes a new poster for her.', 'She enters the fair without any poster.'], h: 'Look at paragraph 5. What does Priya do at lunch and recess?', s: 'Paragraph 5: she gets new poster paper and draws her graphs again from her dry notebook.' },
                { q: 'Which words best describe Priya?', a: 'hardworking and determined', w: ['careless and lazy', 'upset and worried', 'hardworking but selfish'], h: 'Think about what Priya does again and again: three weeks of measuring, then redoing the poster. Both words must fit.', s: 'She works for three weeks and redoes her poster instead of quitting. "Upset and worried" are feelings she has for a moment, not traits, and nothing shows she is selfish.' },
                { q: 'How do Priya\'s feelings change from paragraph 3 to paragraph 6?', a: 'from upset to proud and happy', w: ['from happy to upset', 'from bored to excited', 'from angry at Dev to angry at the judges'], h: 'Compare her stinging eyes in paragraph 3 with how she answers the judges and wins in paragraph 6.', s: 'In paragraph 3 her eyes sting (upset). In paragraph 6 she answers every question and wins a blue ribbon (proud and happy).' },
                { q: 'Dev says Priya "never gives up." Write one detail from the story that proves this.', o: 'During lunch and recess, while her friends played kickball, Priya drew all her graphs again and checked every number twice. She did not give up even after her poster was ruined.', c: OPEN_EVIDENCE, h: 'Look for something Priya does after the poster is ruined.', s: 'Any detail about redoing the poster (paragraph 5) proves she kept going after a big setback.' },
            ],
        },
        {
            title: 'The Space Club',
            paras: [
                `Mateo's family moved from sunny San Antonio, Texas, to snowy Duluth, Minnesota, in the middle of January. On his first day at Lakeview Elementary, the snow on the playground reached his knees.`,
                `At recess, the other fourth graders ran off to build a snow fort. They called each other by name and laughed at jokes Mateo didn't understand. He stood by the fence with his hands jammed in his pockets. Nobody asked him to play, and he didn't know how to ask.`,
                `The next day, Mateo noticed a boy sitting alone on the steps, reading a thick book about planets. Mateo knew all about planets. Back in Texas, he and his dad had looked at Saturn's rings through a telescope.`,
                `Mateo's stomach fluttered. What if the boy didn't want company? He took a deep breath and walked over anyway. "Did you know Saturn could float in a giant bathtub?" he asked.`,
                `The boy looked up and grinned. "Because it's lighter than the same amount of water! I'm Felix."`,
                `By Friday, Mateo and Felix had made a sign that said SPACE CLUB — ALL WELCOME and taped it to the library door. Four kids came to the first meeting. Mateo still didn't love the cold, but when he walked onto the snowy playground now, three different kids shouted his name.`,
            ],
            qs: [
                { q: 'Where and when does most of the story take place?', a: 'at a school in snowy Minnesota in January', w: ['at a school in sunny Texas in the summer', 'at a space museum on a field trip', 'at Mateo\'s house during winter break'], h: 'Paragraph 1 tells where Mateo moved and what month it is.', s: 'Paragraph 1: Mateo moves to Duluth, Minnesota, "in the middle of January," and the story happens at Lakeview Elementary. Texas is where he moved FROM.' },
                { q: 'What is Mateo\'s main problem at the beginning?', a: 'He is new at school and has no friends yet.', w: ['He does not like reading books.', 'He forgot his winter coat.', 'He cannot find his telescope.'], h: 'Reread paragraph 2. Why is he standing alone by the fence?', s: 'Paragraph 2: nobody asks him to play and he doesn\'t know how to ask — he is the new kid with no friends.' },
                { q: 'In paragraph 4, "Mateo\'s stomach fluttered." How does Mateo feel?', a: 'nervous', w: ['bored', 'angry', 'sleepy'], h: 'Read the next sentence: "What if the boy didn\'t want company?"', s: 'A fluttering stomach plus worrying that Felix won\'t want company shows he is nervous.' },
                { q: 'Which words best describe Mateo?', a: 'brave and friendly', w: ['rude and selfish', 'nervous and cold', 'friendly but lazy'], h: 'What does Mateo DO even though he is nervous? What kind of club does he start?', s: 'He walks over "anyway" (brave) and starts a club that says ALL WELCOME (friendly). "Nervous and cold" describe how he feels at moments, not his traits.' },
                { q: 'How is Mateo\'s problem solved?', a: 'He starts a conversation with Felix about planets, and they start a club together.', w: ['The other kids invite him into their snow fort.', 'His teacher makes the boys work together.', 'His family moves back to Texas.'], h: 'Look at paragraphs 4–6. Who takes the first step?', s: 'Mateo talks to Felix about Saturn, they become friends, and their Space Club brings more friends.' },
                { q: 'How do you know Mateo\'s problem is solved by the end? Use a detail from paragraph 6.', o: 'At the end, three different kids shout his name when he walks onto the playground, so now he has friends instead of standing alone.', c: OPEN_EVIDENCE, h: 'Compare the playground in paragraph 2 with the playground in paragraph 6.', s: 'In paragraph 2 nobody talks to him; in paragraph 6 four kids come to his club and three kids shout his name.' },
            ],
        },
        {
            title: 'The Tomato Mystery',
            paras: [
                `Every August, Grandma Jo's backyard garden overflowed with tomatoes. This summer, Ruby was staying with her for two weeks, and her job was to pick the ripe ones each morning.`,
                `On Monday, Ruby counted twelve red tomatoes on the vines. On Tuesday morning, five of them were gone. Only a few chewed stems were left behind, and there were tiny muddy prints on the bricks by the path.`,
                `"Somebody is stealing our tomatoes!" Ruby said. Grandma Jo shrugged. "Maybe the neighbor kids." But Ruby wasn't so sure. Kids didn't leave tiny muddy prints with five little toes.`,
                `That evening, Ruby borrowed Grandma's flashlight and a notebook. She sat on the back porch, as still as a statue, and waited. Mosquitoes buzzed around her ears. An hour went by. Then another. She didn't move.`,
                `Just after dark, something rustled in the leaves. Ruby switched on the flashlight. A raccoon froze in the beam, a tomato in its little hands. It blinked at her, then scampered over the fence.`,
                `The next day, Ruby and Grandma Jo stretched a net over the tomato plants and tucked the edges under heavy rocks. On Thursday, every tomato was still there. "You're a real detective," Grandma said, and she let Ruby choose what to cook for dinner. Ruby chose tomato soup, of course.`,
            ],
            qs: [
                { q: 'When does this story take place?', a: 'in August, during a summer visit to Grandma\'s', w: ['in winter, during a snowstorm', 'on the first day of school', 'in spring, when the seeds are planted'], h: 'Look at the first two sentences of paragraph 1.', s: 'Paragraph 1 says "Every August" and "This summer, Ruby was staying with her for two weeks."' },
                { q: 'What is the problem in the story?', a: 'Something is taking the tomatoes from Grandma\'s garden.', w: ['Ruby does not like tomato soup.', 'The neighbor kids are stealing the tomatoes.', 'Grandma\'s flashlight is broken.'], h: 'What goes wrong in paragraph 2?', s: 'Five tomatoes disappear overnight. Grandma only guesses it is the neighbor kids — that turns out to be wrong.' },
                { q: 'Which words best describe Ruby?', a: 'curious and patient', w: ['bored and grumpy', 'bossy and impatient', 'patient but careless'], h: 'What does Ruby want to find out, and how long does she wait?', s: 'She wants to know who the thief really is (curious) and sits still for two hours (patient). "Impatient" is the opposite of what she does.' },
                { q: 'Which sentence best shows that Ruby is patient?', a: '"An hour went by. Then another. She didn\'t move."', w: ['"Somebody is stealing our tomatoes!" Ruby said.', 'Ruby switched on the flashlight.', 'Ruby chose tomato soup, of course.'], h: 'Patient people can wait a long time without giving up. Which sentence shows waiting?', s: 'Waiting two hours without moving is strong evidence of patience. The other sentences show other things.' },
                { q: 'How is the problem solved?', a: 'Ruby discovers a raccoon is the thief, and they cover the plants with a net.', w: ['Grandma talks to the neighbor kids.', 'Ruby picks all the tomatoes before they are ripe.', 'They buy tomatoes at the store instead.'], h: 'Reread paragraphs 5 and 6.', s: 'Ruby catches the raccoon in her flashlight beam, then the net keeps the tomatoes safe.' },
                { q: 'What animal was taking the tomatoes? Write one word.', t: 'raccoon', acc: ['raccoon', 'a raccoon', 'raccoons', 'the raccoon'], h: 'Look at paragraph 5.', s: 'A raccoon froze in the flashlight beam with a tomato in its hands — and its five-toed prints were the clue in paragraph 3.' },
            ],
        },
        {
            title: 'The Crack in the Blue Vase',
            paras: [
                `"No ball in the house," Mom always said. But it was raining, and Leo was bored. He bounced his soccer ball off the living room wall once, twice, three times. On the fourth bounce, the ball spun sideways and knocked Mom's blue vase off the shelf.`,
                `The vase landed on the rug with a soft thud. When Leo picked it up, a long crack ran down one side. Leo's heart pounded. That vase had belonged to Great-Grandma Rosa.`,
                `Just then, Pepper the cat strolled into the room. Leo looked at Pepper, and Pepper looked at Leo. It would be easy, Leo thought. Pepper knocked things over all the time. Mom would believe it.`,
                `Leo set the vase back on the shelf with the crack facing the wall. All afternoon he couldn't eat his snack or enjoy his favorite show. His stomach felt like it was full of rocks.`,
                `When Mom came home, Leo met her at the door. "I broke Great-Grandma's vase," he said in a rush. "I was bouncing my ball inside. I almost blamed Pepper, but it was me. I'm sorry."`,
                `Mom was quiet for a long moment. Then she hugged him. "I'm sad about the vase," she said, "but I'm proud that you told me the truth. We can glue it together." That evening, they fixed the vase side by side. The crack still showed, but Leo didn't mind. His stomach felt light again.`,
            ],
            qs: [
                { q: 'What is Leo\'s main problem?', a: 'He breaks a special vase and has to decide whether to tell the truth.', w: ['It is raining, so he cannot play outside.', 'Pepper the cat breaks Mom\'s vase.', 'Mom will not let him watch his show.'], h: 'The rain is just the first event. What is the big trouble Leo must deal with?', s: 'The rain only explains why he is inside. The real problem is the cracked vase and whether he will be honest about it. Pepper did NOT break it.' },
                { q: 'In paragraph 4, "His stomach felt like it was full of rocks." How does Leo feel?', a: 'guilty and worried', w: ['hungry', 'excited', 'sleepy'], h: 'He can\'t eat or enjoy his show. What is he thinking about?', s: 'He is hiding the broken vase, so he feels guilty and worried — not hungry; he can\'t even eat his snack.' },
                { q: 'Why does Leo think about blaming Pepper?', a: 'Pepper knocks things over all the time, so Mom would believe it.', w: ['Pepper really did break the vase.', 'Pepper was sitting on the shelf.', 'Mom does not like the cat.'], h: 'Reread paragraph 3.', s: 'Paragraph 3: "Pepper knocked things over all the time. Mom would believe it."' },
                { q: 'Which word best describes Leo by the end of the story?', a: 'honest', w: ['sneaky', 'lazy', 'selfish'], h: 'What does Leo do when Mom comes home?', s: 'He thinks about being sneaky, but he chooses to tell Mom the whole truth, so by the end he shows he is honest.' },
                { q: 'How do Leo\'s feelings change from paragraph 4 to paragraph 6?', a: 'from guilty and worried to relieved', w: ['from relieved to guilty and worried', 'from angry to bored', 'from happy to sad'], h: 'Compare "full of rocks" in paragraph 4 with "felt light again" in paragraph 6.', s: 'His heavy stomach (guilt) becomes light (relief) after he tells the truth.' },
                { q: 'Mom says she is proud of Leo. Why? Use details from the story.', o: 'Mom is proud because Leo told her the truth about breaking the vase, even though he could have blamed Pepper and she would have believed it.', c: OPEN_EVIDENCE, h: 'Reread what Mom says in paragraph 6 and what Leo almost did in paragraph 3.', s: 'Mom says, "I\'m proud that you told me the truth." It means more because Leo had an easy way to blame the cat.' },
            ],
        },
        {
            title: 'Hot Cocoa for the Dogs',
            paras: [
                `Zoe and her best friend Sam had a plan. The Pinewood Animal Shelter needed money for dog food, so they would sell lemonade on Zoe's corner every Saturday in November.`,
                `On the first Saturday, they set up a table with a pitcher, paper cups, and a sign with a smiling dog on it. Then they waited. A man in a thick coat hurried past. A woman walking her dog shook her head and pulled her scarf tighter. After two hours, they had sold exactly one cup — to Zoe's dad.`,
                `"Nobody wants lemonade," Sam groaned, rubbing his cold hands together. "Let's just quit."`,
                `Zoe watched a jogger puff out a cloud of white breath. Suddenly she smiled. "People don't want something cold," she said. "They want something warm!"`,
                `The next Saturday, the sign said HOT COCOA — HELP THE DOGS! Zoe's mom helped them fill two big thermoses, and Sam brought a bag of tiny marshmallows. This time, people lined up. A mail carrier bought two cups. The woman with the dog bought one and dropped an extra dollar in the jar.`,
                `By the end of November, the jar held forty-six dollars. Zoe and Sam carried it to the shelter together, and a volunteer let them help feed the puppies. Sam grinned. "I'm glad we didn't quit," he said.`,
            ],
            qs: [
                { q: 'What is the setting of the story?', a: 'a street corner on cold Saturdays in November', w: ['the animal shelter on a summer day', 'a school fair in the spring', 'Zoe\'s kitchen on a rainy night'], h: 'Look at paragraph 1 for the place and month, and paragraph 2 for the weather clues.', s: 'They sell "on Zoe\'s corner every Saturday in November," and people wear thick coats and scarves, so it is cold.' },
                { q: 'What is the problem at the beginning?', a: 'Nobody buys their lemonade.', w: ['The animal shelter is closed.', 'Zoe and Sam argue about the sign.', 'They run out of marshmallows.'], h: 'Reread the end of paragraph 2.', s: 'After two hours they sell only one cup, so they can\'t raise money for the dogs.' },
                { q: 'Why does Zoe decide to sell hot cocoa?', a: 'She sees that people are cold and figures they would want a warm drink.', w: ['Sam asks her to sell it.', 'Her dad does not like lemonade.', 'The shelter asks for hot cocoa.'], h: 'What does Zoe notice in paragraph 4?', s: 'She sees a jogger\'s breath turn into a white cloud — it is cold — and realizes people want something warm.' },
                { q: 'Which words best describe Zoe?', a: 'clever and caring', w: ['lazy and selfish', 'cold and tired', 'clever but greedy'], h: 'How does Zoe fix the problem, and who is the money for?', s: 'She thinks of a smart fix (clever) and raises money for shelter dogs (caring). "Cold and tired" describe how someone feels, not a trait; she is not greedy — she gives all the money away.' },
                { q: 'How does Sam change from the beginning to the end?', a: 'At first he wants to quit, but by the end he is glad they kept going.', w: ['At first he is glad, but by the end he wants to quit.', 'He stays grumpy the whole time.', 'He starts out shy and ends up bossy.'], h: 'Compare what Sam says in paragraph 3 with what he says in paragraph 6.', s: 'Paragraph 3: "Let\'s just quit." Paragraph 6: "I\'m glad we didn\'t quit."' },
                { q: 'How much money did Zoe and Sam raise?', t: 'forty-six dollars', acc: ['forty-six dollars', 'forty six dollars', 'forty-six', '46 dollars', '$46', '46', '$46.00'], h: 'Look at paragraph 6.', s: 'Paragraph 6: "By the end of November, the jar held forty-six dollars."' },
            ],
        },
        {
            title: 'The Missing Line',
            paras: [
                `Amara had the biggest part in the third-grade play, "The Lion Who Lost His Roar." She was the lion. For two weeks, she practiced her lines every night with Grandpa, who pretended to be the mouse.`,
                `On the night of the show, the school gym was packed. Amara peeked around the curtain and saw rows and rows of faces. Her hands felt sweaty inside her furry lion paws. "What if I forget everything?" she whispered to her teacher, Ms. Okafor.`,
                `"If you get stuck, just say what the lion would say," Ms. Okafor told her. "You know him better than anyone."`,
                `The play started well. Amara roared, the audience laughed, and her nervousness began to melt away. Then, in the middle of the big scene, her mind went completely blank. The mouse waited. The audience waited. The silence stretched on and on.`,
                `Amara remembered her teacher's words. She stamped her paw and said, "A lion without a roar is like a pizza without cheese!" The audience burst out laughing. That wasn't the real line, but it gave her a moment to think, and the next line popped back into her head.`,
                `After the show, Grandpa hugged her. "That pizza joke was the best part," he said. Amara laughed. "It wasn't even in the script!"`,
            ],
            qs: [
                { q: 'Where and when does the play take place?', a: 'in the school gym at night', w: ['in Grandpa\'s living room after dinner', 'at a zoo on a Saturday', 'in a classroom in the morning'], h: 'Reread the first sentence of paragraph 2.', s: 'Paragraph 2: "On the night of the show, the school gym was packed." Grandpa\'s house is only where she practiced.' },
                { q: 'In paragraph 2, Amara\'s hands feel sweaty. How does she feel?', a: 'nervous', w: ['angry', 'bored', 'proud'], h: 'Read what she whispers to Ms. Okafor.', s: 'Sweaty hands and "What if I forget everything?" show she is nervous.' },
                { q: 'What is the biggest problem Amara faces during the play?', a: 'She forgets her line in the middle of the big scene.', w: ['Her lion costume rips.', 'Nobody comes to watch the play.', 'Grandpa forgets to play the mouse.'], h: 'Look for the moment in paragraph 4 when everything stops.', s: 'Her "mind went completely blank" and the silence stretched on — that is the problem at the high point of the story.' },
                { q: 'How does Amara solve the problem?', a: 'She makes up a funny line that gives her time to remember.', w: ['Ms. Okafor whispers the line from backstage.', 'They stop the play and start over.', 'Grandpa calls out the line from the audience.'], h: 'Reread paragraph 5.', s: 'She says a pizza joke "the lion would say," which gives her a moment, and then the real line comes back.' },
                { q: 'Which words best describe Amara?', a: 'hardworking and quick-thinking', w: ['lazy and forgetful', 'nervous and sweaty', 'rude and bossy'], h: 'Think about how she prepared (paragraph 1) and what she did when she got stuck (paragraph 5).', s: 'She practiced every night for two weeks (hardworking) and invented a line on the spot (quick-thinking). "Nervous and sweaty" describe one moment, not traits.' },
                { q: 'Find one detail that shows Amara worked hard to get ready for the play.', o: 'For two weeks, Amara practiced her lines every night with Grandpa, who pretended to be the mouse.', c: OPEN_EVIDENCE, h: 'Look at paragraph 1.', s: 'Practicing every night for two weeks shows hard work.' },
            ],
        },
        {
            title: 'Lost at the Market',
            paras: [
                `Every Saturday morning, the parking lot behind the library turned into a farmers market. Kenji loved the smell of fresh bread and the sound of the fiddle player by the honey stand. This Saturday, Mom gave him an important job: hold his little sister Yumi's hand while Mom bought vegetables.`,
                `Kenji held on tight — until he spotted a booth selling homemade kites. He let go for just a second to point at a dragon kite. When he turned back, Yumi was gone.`,
                `Kenji's heart thumped. He looked left and right, but all he could see were legs, strollers, and shopping bags. He wanted to run and shout, but he remembered the family rule: If someone gets lost, go to the tent with the big green flag.`,
                `Kenji wove through the crowd to the information tent, where a green flag flapped in the breeze. And there was Yumi, sitting on a crate, licking a strawberry ice pop. A helper had found her crying by the flower stand and brought her there.`,
                `Kenji hugged his sister so hard she squeaked. Then he told the helper the phone number Mom had made him memorize, and a minute later Mom came running.`,
                `"I let go of her hand," Kenji admitted. "I'm sorry." Mom hugged them both. "You made a mistake," she said, "but you fixed it the smart way." For the rest of the morning, Kenji didn't let go of Yumi's hand once — not even for the dragon kite.`,
            ],
            qs: [
                { q: 'What is the setting of the story?', a: 'a busy farmers market on a Saturday morning', w: ['a quiet library on a Sunday night', 'a kite festival at the beach', 'a grocery store after school'], h: 'Reread the first sentence of paragraph 1. Then look for clues that it is crowded.', s: 'Paragraph 1: "Every Saturday morning, the parking lot behind the library turned into a farmers market." Paragraph 3 describes a crowd.' },
                { q: 'What is the main problem?', a: 'Kenji\'s little sister gets lost in the crowd.', w: ['Kenji wants a dragon kite but has no money.', 'Mom forgets to buy vegetables.', 'Yumi drops her strawberry ice pop.'], h: 'What happens at the end of paragraph 2?', s: '"When he turned back, Yumi was gone." The kite is only what distracted him.' },
                { q: 'Why did Kenji let go of Yumi\'s hand?', a: 'to point at a kite he liked', w: ['because Yumi asked him to', 'because Mom called him', 'to buy a strawberry ice pop'], h: 'Reread paragraph 2.', s: 'Paragraph 2: "He let go for just a second to point at a dragon kite."' },
                { q: 'Which words best describe Kenji in paragraphs 3–6?', a: 'calm and responsible', w: ['careless and rude', 'scared and worried', 'calm but dishonest'], h: 'He WANTS to run and shout. What does he do instead? And what does he admit to Mom?', s: 'He follows the family rule instead of panicking (calm) and takes care of Yumi (responsible). "Scared and worried" are feelings, and he is not dishonest — he admits his mistake.' },
                { q: 'Which sentence best shows that Kenji is honest?', a: '"I let go of her hand," Kenji admitted. "I\'m sorry."', w: ['Kenji held on tight — until he spotted a booth selling homemade kites.', 'Kenji hugged his sister so hard she squeaked.', 'Kenji loved the smell of fresh bread.'], h: 'Honest people tell the truth even when it makes them look bad.', s: 'Kenji tells Mom his mistake himself — nobody made him. That shows honesty.' },
                { q: 'How does Kenji act differently at the end of the story? Use a detail from paragraph 6.', o: 'At the end, Kenji holds Yumi\'s hand for the rest of the morning and doesn\'t let go once, not even for the dragon kite. He learned from his mistake.', c: OPEN_EVIDENCE, h: 'Read the last sentence of the story.', s: 'He "didn\'t let go of Yumi\'s hand once — not even for the dragon kite," the same thing that distracted him before.' },
            ],
        },
        {
            title: 'Captain Olivia',
            paras: [
                `When Coach Diaz named Olivia captain of the Hornets soccer team, Olivia was thrilled. She was the fastest player on the team, and she was sure she knew exactly how every play should go.`,
                `At the first practice, Olivia told everyone where to stand. She told Jamal to kick harder and told Priyanka to stop passing so much. When Ben suggested a new play, Olivia said, "No, we're doing it my way."`,
                `The Hornets lost their first game 4 to 1. They lost the second game 3 to 0. After the second loss, nobody talked on the way to the cars. Ben kicked a rock across the parking lot.`,
                `That night, Olivia couldn't sleep. She thought about Ben's face when she ignored his idea. She thought about Priyanka, who passed the ball because she could see open players that Olivia couldn't. Maybe a captain didn't have to know everything.`,
                `At the next practice, Olivia called the team into a circle. "I've been bossy," she said. "I want to hear your ideas." Ben explained his play. Priyanka showed how passing could open up the field. Everyone tried it together.`,
                `On Saturday, the Hornets moved the ball up the field in quick, short passes, just like Ben's play. Jamal scored the winning goal. As the team cheered, Olivia realized she felt happier than when she scored goals herself.`,
            ],
            qs: [
                { q: 'What is the main problem in the story?', a: 'The team keeps losing because Olivia won\'t listen to anyone.', w: ['Olivia is not fast enough to score.', 'Coach Diaz quits the team.', 'Ben breaks the rules of the game.'], h: 'Look at what Olivia does in paragraph 2 and what happens in paragraph 3.', s: 'Olivia orders everyone around and ignores ideas (paragraph 2), and the team loses two games (paragraph 3).' },
                { q: 'Which word best describes Olivia at the beginning of the story?', a: 'bossy', w: ['shy', 'lazy', 'forgetful'], h: 'Reread paragraph 2. What does she keep telling her teammates?', s: 'She tells everyone where to stand and says "we\'re doing it my way." She even calls herself bossy in paragraph 5.' },
                { q: 'In which paragraph does Olivia begin to change her mind?', a: 'Paragraph 4', k: ['Paragraph 1', 'Paragraph 2', 'Paragraph 4', 'Paragraph 6'], h: 'Find the paragraph where Olivia thinks about her teammates.', s: 'In paragraph 4 she lies awake and decides, "Maybe a captain didn\'t have to know everything." That is the turning point.' },
                { q: 'How does Olivia change?', a: 'She goes from bossy to a captain who listens to her team.', w: ['She goes from a good listener to a bossy captain.', 'She goes from slow to fast.', 'She decides she does not want to be captain.'], h: 'Compare paragraph 2 with paragraph 5.', s: 'At first she says "my way"; later she says "I want to hear your ideas."' },
                { q: 'How is the problem solved?', a: 'Olivia listens to the team\'s ideas, and they work together to win.', w: ['Coach Diaz picks a new captain.', 'Olivia scores all the goals herself.', 'The team practices kicking harder.'], h: 'Read paragraphs 5 and 6.', s: 'They use Ben\'s passing play together, and Jamal scores the winning goal.' },
                { q: 'Who scored the winning goal?', t: 'Jamal', acc: ['Jamal'], h: 'Look at paragraph 6.', s: 'Paragraph 6: "Jamal scored the winning goal." Olivia did not score it — and she was happy anyway.' },
            ],
        },
        {
            title: 'Mrs. Bell\'s Driveway',
            paras: [
                `Eleven inches of snow fell overnight, and school was closed. Marcus pulled on his boots before breakfast was even ready. His friends were meeting at Hilltop Park at nine o'clock for the biggest sledding day of the year.`,
                `As Marcus ran down the front steps with his sled, he saw Mrs. Bell next door. She was eighty-two years old, and she was standing on her porch, staring at her driveway. The snow was piled up past her car's tires.`,
                `"I have a doctor's appointment at ten," she said, mostly to herself. "I don't know how I'll get out."`,
                `Marcus looked at his sled. He looked at the clock in the kitchen window. It was 8:40. If he helped, he would be late for sure, and the best hills would be covered with other kids' tracks.`,
                `Marcus leaned his sled against the fence and grabbed the big shovel from the garage. He scraped and lifted and tossed until his arms burned and his breath came in clouds. By 9:30, a clear path stretched from Mrs. Bell's car to the street.`,
                `Mrs. Bell pressed a warm cinnamon roll into his mittens. "You're a good neighbor, Marcus," she said. When Marcus finally got to Hilltop Park, the hills were crowded, but his friends had saved him a spot at the top. He zoomed down, cinnamon still on his tongue, feeling warm all the way through.`,
            ],
            qs: [
                { q: 'When does the story take place?', a: 'on a snowy morning when school is closed', w: ['on a hot summer afternoon', 'on a school night after dinner', 'on a rainy spring day'], h: 'Reread paragraph 1 and look at the times in paragraph 4.', s: 'Eleven inches of snow fell overnight, school is closed, and the clock says 8:40 in the morning.' },
                { q: 'What problem does Mrs. Bell have?', a: 'Her driveway is buried in snow, and she needs to get to the doctor.', w: ['She is lost in the snow.', 'Her car will not start.', 'She slipped on the ice.'], h: 'Reread paragraphs 2 and 3.', s: 'The snow is piled past her tires and she has a doctor\'s appointment at ten.' },
                { q: 'In paragraph 4, what choice does Marcus have to make?', a: 'whether to go sledding on time or help Mrs. Bell', w: ['whether to eat breakfast', 'which sled to take to the park', 'whether to go to school'], h: 'He looks at his sled and then at the clock. What two things is he choosing between?', s: 'Helping means being late for sledding, so he has to choose between his fun and his neighbor.' },
                { q: 'Which words best describe Marcus?', a: 'kind and helpful', w: ['selfish and lazy', 'cold and tired', 'kind but lazy'], h: 'What does Marcus give up, and what does he do instead?', s: 'He gives up being on time for sledding to shovel for an hour. "Cold and tired" describe how he feels, not who he is, and shoveling until your arms burn is not lazy.' },
                { q: 'Which detail best shows that Marcus worked hard?', a: 'He scraped and lifted and tossed until his arms burned.', w: ['He pulled on his boots before breakfast was ready.', 'He looked at the clock in the kitchen window.', 'He leaned his sled against the fence.'], h: 'Look for a detail about effort in paragraph 5.', s: 'Shoveling "until his arms burned" shows hard work. The other details do not.' },
                { q: 'At the end, Marcus feels "warm all the way through," even though he is outside in the snow. What does this really mean? Use a clue from the story.', o: 'It means Marcus feels happy and good inside because he helped Mrs. Bell. She called him a good neighbor, and his friends still saved him a spot.', c: OPEN_EVIDENCE, h: 'He is not really warm — it is about a feeling. What good things happened because he helped?', s: 'The warmth is a happy, proud feeling from doing a kind thing (Mrs. Bell: "You\'re a good neighbor").' },
            ],
        },
        {
            title: 'The Book in the Doghouse',
            paras: [
                `Isla's library book, <i>The Secret of Willow Creek</i>, was due on Wednesday. On Tuesday night, she couldn't find it anywhere.`,
                `She looked under her bed. She looked in her backpack, her desk, and the bathroom. She even looked in the refrigerator, because once she had found her math homework next to the milk. No book.`,
                `"It has to be somewhere," Dad said. "When did you have it last?" Isla closed her eyes. She remembered reading on the back steps after school on Sunday while Biscuit, their puppy, chewed a stick beside her. Then Mom had called her in for dinner.`,
                `Isla grabbed a flashlight and ran into the dark backyard. She checked the steps. Nothing. Then she heard a soft crinkle from Biscuit's doghouse. She shined the light inside. There was Biscuit, curled up on his blanket — and under his paws was <i>The Secret of Willow Creek</i>. One corner of the cover was a little chewed.`,
                `The next day, Isla brought the book to Ms. Patel, the librarian, and showed her the chewed corner. "I'm sorry," Isla said. "I can pay for it from my allowance." Ms. Patel smiled. "Thank you for telling me. A little tape will fix this one."`,
                `That weekend, Isla painted an old shoebox purple and wrote LIBRARY BOOKS on the side. She put it on her desk. "From now on," she told Biscuit, "library books live here, not in your house."`,
            ],
            qs: [
                { q: 'What is Isla\'s problem?', a: 'She can\'t find her library book, and it is due the next day.', w: ['Biscuit the puppy is lost.', 'She does not like her library book.', 'Ms. Patel is angry with her.'], h: 'Reread paragraph 1.', s: 'The book is due Wednesday, and on Tuesday night she can\'t find it.' },
                { q: 'In paragraph 3, why is it helpful that Isla remembers reading on the back steps?', a: 'Remembering where she last had the book tells her where to look.', w: ['Closing her eyes helps her fall asleep.', 'It tells the reader how the book ends.', 'It shows that she is afraid of the dark.'], h: 'Dad asks, "When did you have it last?" Where does Isla go next?', s: 'She remembers the back steps (and Biscuit beside her), so she searches the backyard and finds the book.' },
                { q: 'Where is Isla when she finds the book?', a: 'in the backyard at night', w: ['in the school library in the morning', 'in her bedroom after dinner', 'in the kitchen by the refrigerator'], h: 'Reread the first sentence of paragraph 4.', s: 'It is Tuesday night and she runs "into the dark backyard" with a flashlight.' },
                { q: 'Which words best describe Isla at the end of the story?', a: 'honest and responsible', w: ['careless and dishonest', 'sorry and worried', 'rude and lazy'], h: 'What does Isla tell Ms. Patel, and what does she build afterward?', s: 'She admits the damage and offers to pay (honest), then makes a box so it won\'t happen again (responsible). "Sorry and worried" are feelings, not traits.' },
                { q: 'How is Isla different at the end of the story?', a: 'She has a special place to keep library books so she won\'t lose them.', w: ['She stops borrowing library books.', 'She gives Biscuit to a new family.', 'She gets a new library card.'], h: 'Read paragraph 6.', s: 'She makes a LIBRARY BOOKS box — she learned to keep track of borrowed books.' },
                { q: 'Isla found the book in Biscuit\'s ________. Write one word.', t: 'doghouse', acc: ['doghouse', 'dog house', 'house'], h: 'Look at paragraph 4.', s: 'She heard a crinkle from Biscuit\'s doghouse, and the book was under his paws.' },
            ],
        },
        {
            title: 'Dumplings for the New Year',
            paras: [
                `Every year, on the night before Lunar New Year, Mei's whole family squeezed into Nai Nai's tiny kitchen in San Francisco to fold dumplings. This year Mei was ten, and she announced that she would fold her own dumplings — all by herself.`,
                `Nai Nai smiled and handed her a round wrapper. Mei dropped a big spoonful of pork and cabbage in the middle, folded the wrapper over, and pinched. Filling squished out the sides. She tried again with even more filling, because she wanted her dumplings to be the biggest. This time the wrapper tore right down the middle.`,
                `"These are terrible," Mei muttered, crumpling the wrapper into a ball. Across the table, her cousin Jun had already made twenty perfect dumplings, each one shaped like a little moon.`,
                `Nai Nai pulled up a stool beside her. "Watch my hands," she said softly. "A little filling, not a lot. Wet the edge with your finger. Then make small pleats, one, two, three, like a fan." She folded one slowly so that Mei could see every step.`,
                `Mei took a deep breath. She used a small spoonful, wet the edge, and made her pleats one at a time. The first dumpling was lumpy. The second was a little better. By the tenth, it looked almost like Nai Nai's. Mei kept going until her tray held thirty dumplings in neat rows.`,
                `At midnight, the family sat down to steaming bowls. Jun bit into a dumpling and said, "Who made this one? It's perfect!" Mei grinned. "I did," she said, "with a little help from the best teacher in San Francisco." Nai Nai laughed and handed her a red envelope for good luck.`,
            ],
            qs: [
                { q: 'What is the setting of the story?', a: 'Nai Nai\'s kitchen on the night before Lunar New Year', w: ['a restaurant on the first day of school', 'Mei\'s classroom during a holiday party', 'a market on a summer morning'], h: 'Reread the first sentence of paragraph 1.', s: 'Paragraph 1: the family squeezes into "Nai Nai\'s tiny kitchen in San Francisco" "on the night before Lunar New Year."' },
                { q: 'What is Mei\'s problem?', a: 'Her dumplings keep falling apart when she tries to fold them by herself.', w: ['Nai Nai is too sick to cook.', 'The family runs out of filling.', 'Jun eats all of Mei\'s dumplings.'], h: 'What goes wrong in paragraph 2?', s: 'Filling squishes out of her first dumpling and the wrapper of the second one tears.' },
                { q: 'According to paragraph 2, why does Mei\'s second wrapper tear?', a: 'She uses even more filling because she wants the biggest dumplings.', w: ['Jun bumps her arm.', 'The wrapper is frozen.', 'Nai Nai pulls on it.'], h: 'Read the last two sentences of paragraph 2. What does Mei do differently the second time?', s: '"She tried again with even more filling, because she wanted her dumplings to be the biggest." Too much filling makes the thin wrapper tear — that is why Nai Nai later says "a little filling, not a lot."' },
                { q: 'In paragraph 3, Mei mutters, "These are terrible," and crumples the wrapper. How does she feel?', a: 'frustrated', w: ['proud', 'sleepy', 'calm'], h: 'Think about how you feel when something keeps going wrong no matter how hard you try.', s: 'Muttering and crumpling the wrapper show she is frustrated — her dumplings keep failing while Jun\'s look perfect.' },
                { q: 'Which word best describes Mei in paragraph 5?', a: 'determined', w: ['careless', 'lazy', 'bossy'], h: 'Her first dumpling is lumpy. Does she stop?', s: 'She keeps going even though the first ones are lumpy, until she has made thirty. That is determination. Careful pleats are the opposite of careless.' },
                { q: 'How do Mei\'s feelings change from paragraph 3 to paragraph 6? Use details from the story.', o: 'In paragraph 3, Mei is frustrated and calls her dumplings "terrible." In paragraph 6, she grins and proudly says "I did" when Jun says her dumpling is perfect.', c: OPEN_EVIDENCE, h: 'Compare what Mei says and does in paragraph 3 with what she says and does in paragraph 6.', s: 'She goes from frustrated (crumpling the wrapper) to proud and happy (grinning when Jun praises her dumpling).' },
            ],
        },
        {
            title: 'Hello in Two Hands',
            paras: [
                `In October, a new boy named Caleb joined Ms. Park's fourth-grade class. Caleb was deaf, so a man named Mr. Reyes came to class with him. Mr. Reyes was an interpreter. He turned the teacher's words into American Sign Language, or ASL, so Caleb could follow every lesson.`,
                `At lunch, Hope wanted to sit with Caleb, but she didn't know a single sign. She waved and smiled. Caleb waved back. Then they both ate their sandwiches without saying anything at all. Hope felt awkward. She wanted to talk with him, but she didn't know how.`,
                `That night, Hope asked her dad to help her find ASL videos for beginners. She practiced in front of the bathroom mirror until bedtime: <i>hello</i>, <i>friend</i>, <i>lunch</i>, <i>pizza</i>, and the letters of the alphabet. Her fingers felt clumsy, and she mixed up the letters M and N again and again.`,
                `The next day, Hope took a deep breath and sat across from Caleb. Slowly, she spelled her name with her fingers: H-O-P-E. Caleb's eyes lit up. He showed her his own name sign. When Hope accidentally signed "pizza" instead of "friend," Caleb laughed and taught her the sign for "funny."`,
                `Every day after that, Caleb taught Hope three new signs at lunch, and Hope taught them to anyone who wanted to learn. By December, eight kids crowded around the lunch table, signing "Pass the ketchup!" and laughing at each other's mistakes.`,
                `On the last day before winter break, Ms. Park asked the class to sign "Happy holidays" to Caleb. Everyone did it together. Caleb grinned and signed back, "Best class ever."`,
            ],
            qs: [
                { q: 'Where and when does most of the story take place?', a: 'at school, from October to December', w: ['at a summer camp in July', 'at Hope\'s house over one weekend', 'at a hospital on one afternoon'], h: 'Look for the months in paragraphs 1, 5 and 6, and notice where most of the scenes happen.', s: 'The story starts in October in Ms. Park\'s class and ends on the last day before winter break, and most scenes happen at the school lunch table. Only paragraph 3 happens at Hope\'s house.' },
                { q: 'What is Hope\'s problem at the beginning?', a: 'She wants to talk with Caleb, but she does not know sign language.', w: ['Caleb does not want any friends.', 'Mr. Reyes will not let her sit with Caleb.', 'She forgot her lunch.'], h: 'Reread the last two sentences of paragraph 2.', s: '"She wanted to talk with him, but she didn\'t know how." Caleb waves back, so he is friendly.' },
                { q: 'Which words best describe Hope?', a: 'friendly and hardworking', w: ['unfriendly and lazy', 'awkward and clumsy', 'friendly but lazy'], h: 'What does Hope do the night after the quiet lunch? Both words must fit, and they must be traits.', s: 'She reaches out to the new student (friendly) and practices signs until bedtime (hardworking). "Awkward" and "clumsy" describe how she feels and how her fingers feel at one moment.' },
                { q: 'What does ASL stand for? Write the three words.', t: 'American Sign Language', acc: ['American Sign Language'], h: 'Look at the last sentence of paragraph 1.', s: 'Paragraph 1: "American Sign Language, or ASL."' },
                { q: 'How is Hope\'s problem solved?', a: 'She learns some signs, and Caleb teaches her more every day at lunch.', w: ['Mr. Reyes talks for her at every lunch.', 'She writes notes to Caleb instead.', 'Caleb moves to a different class.'], h: 'Reread paragraphs 3–5.', s: 'Hope practices signs at home, fingerspells her name, and then Caleb teaches her three new signs each day.' },
                { q: 'How does Hope\'s effort change things for the whole class? Use a detail from paragraph 5 or 6.', o: 'Hope teaches the signs to anyone who wants to learn, so by December eight kids are signing at the lunch table, and the whole class signs "Happy holidays" to Caleb.', c: OPEN_EVIDENCE, h: 'Who else starts signing? What does the whole class do on the last day?', s: 'Because Hope shared what she learned, eight kids sign at lunch (paragraph 5) and the whole class signs to Caleb (paragraph 6).' },
            ],
        },
    ];

    // ── Fables, folktales, tall tales, historical fiction and fantasy (level 3) ──
    const TALE = [
        {
            title: 'The Rooster Who Woke the Sun',
            paras: [
                `On a hill above a small farm lived a rooster named Crest. Every morning, Crest flapped onto the fence, puffed out his shiny chest, and crowed: "Cock-a-doodle-doo!" And every morning, the sun came up.`,
                `"Did you see that?" Crest bragged to the hens. "My song pulls the sun into the sky. Without me, this farm would be dark forever." The hens rolled their eyes, but Crest only crowed louder.`,
                `Soon Crest stopped helping with anything. He wouldn't watch for foxes. He wouldn't help the hens find seeds. "I have the most important job on the farm," he said. "I must rest my voice."`,
                `One night, Crest stayed up late admiring his reflection in the water trough. The next morning, he slept and slept. When he finally opened his eyes, the sun was already high and bright over the barn. The cows were eating, the hens were scratching, and nobody had even noticed he was missing.`,
                `Crest's feathers drooped. For the first time, he was quiet for a whole day. The next morning, he crowed as usual — and then he hopped down and helped the hens search for seeds.`,
                `<i>Moral: The world does not turn for one creature alone.</i>`,
            ],
            qs: [
                { q: 'What kind of story is this?', a: 'a fable', w: ['realistic fiction', 'a biography', 'historical fiction'], h: 'Do the animals talk? Is there a lesson written at the end?', s: 'Talking animals and a moral stated at the end are the marks of a fable.' },
                { q: 'Give two clues that show this story is a fable.', o: 'The animals talk and act like people (Crest brags to the hens), and the story ends with a moral that teaches a lesson.', c: ['Names two different clues', 'One clue is about the animal characters', 'One clue is about the moral or lesson'], h: 'Think about who the characters are and how the story ends.', s: 'Fables have animal characters who act like people and end with a lesson (moral).' },
                { q: 'Which word best describes Crest at the beginning of the story?', a: 'boastful', w: ['humble', 'hardworking', 'frightened'], h: 'Reread what Crest says to the hens in paragraph 2.', s: 'He brags that his song pulls up the sun — he is boastful. He is the opposite of humble and stops working, so he is not hardworking.' },
                { q: 'What does Crest wrongly believe?', a: 'that his crowing makes the sun rise', w: ['that foxes will never come to the farm', 'that the hens are stealing his seeds', 'that the sun will not rise on rainy days'], h: 'Reread paragraph 2.', s: '"My song pulls the sun into the sky." Paragraph 4 proves this is wrong: the sun rises while he sleeps.' },
                { q: 'What event changes Crest\'s mind?', a: 'He oversleeps, and the sun rises without him.', w: ['A fox chases him into the barn.', 'The hens stop talking to him.', 'The farmer takes him to a new farm.'], h: 'Look at paragraph 4.', s: 'When he wakes up late, the sun is already high and no one even missed him.' },
                { q: 'How does Crest change by the end?', a: 'He goes from bragging and lazy to humble and helpful.', w: ['He goes from humble and helpful to bragging and lazy.', 'He goes from friendly to angry.', 'He stops crowing forever.'], h: 'Compare paragraph 3 with the last sentence of paragraph 5.', s: 'At first he won\'t help with anything; at the end he crows and then helps the hens. He does NOT stop crowing — "he crowed as usual."' },
            ],
        },
        {
            title: 'The Weaver\'s Clever Daughter',
            paras: [
                `Long ago, in a kingdom of high mountains, there lived a poor weaver and his daughter, Lina. Lina could weave cloth as fine as a spider's web, but she was even better at solving puzzles.`,
                `One spring, the greedy king announced a new tax. "Every family must bring me a basket of gold by the full moon," he declared, "or leave the kingdom forever." The weaver had no gold. He had only his loom and his thread.`,
                `Lina thought for three days. Then she wove a small basket from shining yellow thread, so bright it glowed like the sun. She filled it with golden wheat from the fields and carried it to the palace.`,
                `"This is not gold!" the king roared.`,
                `"Your Majesty," said Lina, bowing, "the gold you collect will be spent and gone in a year. But this golden wheat, if it is planted, will feed your kingdom for a hundred years. Which is worth more?"`,
                `The king was silent. No one had ever answered him so wisely. At last he laughed. "You are right, child." He canceled the tax and made Lina his royal adviser. From that day on, the kingdom's fields were always full, and so were its people's stomachs.`,
            ],
            qs: [
                { q: 'What is the setting of the story?', a: 'a mountain kingdom long ago', w: ['a modern city today', 'a spaceship in the future', 'a farm in the United States in the 1800s'], h: 'Read the first sentence.', s: '"Long ago, in a kingdom of high mountains…"' },
                { q: 'What is the problem in the story?', a: 'The king demands gold that Lina\'s family does not have.', w: ['Lina does not know how to weave.', 'The fields have no wheat.', 'The weaver is too sick to work.'], h: 'Reread paragraph 2.', s: 'Every family must bring a basket of gold or leave, and "the weaver had no gold."' },
                { q: 'Which words best describe Lina?', a: 'clever and brave', w: ['greedy and rude', 'scared and sad', 'clever but lazy'], h: 'Who in the story is greedy? Then think about what Lina says to a roaring king.', s: 'She solves the problem with a wise puzzle (clever) and answers the angry king (brave). "Greedy" describes the king; "scared and sad" are feelings.' },
                { q: 'How is the problem solved?', a: 'Lina shows the king that wheat is worth more than gold, so he cancels the tax.', w: ['Lina\'s father finds gold in the mountains.', 'The people chase the king out of the kingdom.', 'Lina weaves real gold out of thread.'], h: 'Reread paragraphs 5 and 6.', s: 'Lina\'s wise question makes the king laugh, cancel the tax, and make her his adviser. Her basket only LOOKS golden — it is yellow thread.' },
                { q: 'Which detail is a clue that this story is a folktale?', a: 'It begins "Long ago" in a faraway kingdom with a king.', w: ['It tells about a real person\'s life.', 'It takes place on a spaceship.', 'It gives facts about how wheat grows.'], h: 'Folktales are old stories passed down. How do they often begin?', s: 'Folktales often start with "long ago" or "once upon a time" and have kings, clever heroes, and a problem solved by wit.' },
                { q: 'What kind of story is this?', a: 'a folktale', w: ['realistic fiction', 'science fiction', 'a biography'], h: 'Look at your answer to the clue question.', s: 'A long-ago kingdom, a greedy king and a clever poor girl make this a folktale.' },
            ],
        },
        {
            title: 'Bertha Big-Arms and the Twister',
            paras: [
                `Out on the Kansas prairie, there once lived a farm girl named Bertha Big-Arms. When Bertha was a baby, she was so strong she used the family cow as a teddy bear. By the time she was ten, she could plow a whole field in the time it takes to sneeze.`,
                `One hot July afternoon, the sky turned green. A twister came spinning across the prairie, roaring like a thousand freight trains. It was headed straight for the town of Dusty Bend, where the whole county had gathered for the Fourth of July picnic.`,
                `The townspeople screamed and ran for their cellars. But Bertha just rolled up her sleeves. She grabbed a rope as long as the Mississippi River, twirled it over her head, and lassoed that twister right around its middle.`,
                `The twister bucked and kicked like a wild horse. It dragged Bertha clear across three counties. But Bertha held on, and little by little, she tied it into a knot. That twister got so dizzy it wore itself out and lay down in a field as gentle as a breeze.`,
                `Bertha strolled back to Dusty Bend just in time for pie. Folks say the hole the twister left behind filled with rain and became the biggest pond in Kansas.`,
            ],
            qs: [
                { q: 'What kind of story is this?', a: 'a tall tale', w: ['realistic fiction', 'a biography', 'a fable'], h: 'Could a real person lasso a twister? Look for huge exaggerations.', s: 'A tall tale has a larger-than-life hero, wild exaggerations, and an American frontier setting.' },
                { q: 'Which sentence is an exaggeration that shows this is a tall tale?', a: 'She could plow a whole field in the time it takes to sneeze.', w: ['One hot July afternoon, the sky turned green.', 'The townspeople screamed and ran for their cellars.', 'Bertha strolled back to Dusty Bend.'], h: 'Which sentence could never really happen?', s: 'Nobody can plow a field in a sneeze. The other sentences could really happen (the sky can look green before a storm).' },
                { q: 'What is the setting of the story?', a: 'the Kansas prairie on a hot July day', w: ['a snowy mountain in winter', 'a big city at night', 'a ship far out at sea'], h: 'Look at paragraphs 1 and 2.', s: '"Out on the Kansas prairie" and "One hot July afternoon."' },
                { q: 'What is the problem in the story?', a: 'A twister is heading straight for the town picnic.', w: ['Bertha is not strong enough to help.', 'The town has run out of pie.', 'Bertha\'s cow runs away.'], h: 'Reread paragraph 2.', s: 'The twister is "headed straight for the town of Dusty Bend," where everyone is at the picnic.' },
                { q: 'Which words best describe Bertha?', a: 'strong and brave', w: ['weak and timid', 'scared and dizzy', 'strong but selfish'], h: 'What does she do while everyone else runs away?', s: 'She rolls up her sleeves and lassoes the twister (strong and brave) to save the town (not selfish). The twister is the one that gets dizzy.' },
                { q: 'How does Bertha solve the problem? Tell it in your own words.', o: 'Bertha lassoes the twister with a giant rope, holds on while it drags her, and ties it in a knot until it gets dizzy and wears itself out.', c: ['Tells what Bertha does in the right order', 'Uses your own words', 'Says how the twister stops'], h: 'Reread paragraphs 3 and 4.', s: 'Lasso → hold on → tie it in a knot → the twister wears itself out.' },
            ],
        },
        {
            title: 'Crossing the Platte',
            paras: [
                `In the spring of 1848, Clara Bennett was nine years old and walking two thousand miles. Her family's covered wagon was rolling west on the Oregon Trail with forty other wagons. Clara walked beside it most of the day to keep the load light for their oxen, Duke and Daisy.`,
                `In June, the wagons reached the Platte River. The water was wide, brown, and fast from melting snow. The only way across was to drive the wagons straight through.`,
                `Father cracked the whip, but Duke planted his hooves on the muddy bank and would not move. Daisy bellowed and backed up. The wagons behind them had to stop, and the people in line began to shout.`,
                `Clara knew those oxen better than anyone. Every evening, she was the one who brought them water and scratched Duke behind his ears. Duke always followed her when she carried his bucket.`,
                `Clara grabbed the empty water bucket, hitched up her long skirt, and waded into the shallow edge of the river. "Come on, Duke," she called, shaking the bucket. Duke's ears flicked forward. Slowly, step by step, he followed her voice into the water, and Daisy followed Duke. Father kept the wagon steady as the cold current swirled around the wheels.`,
                `On the far bank, Father lifted Clara out of the river, dripping and shivering. "You may be the smallest member of this family," he said, "but today you were the bravest."`,
            ],
            qs: [
                { q: 'What is the setting of the story?', a: 'the Oregon Trail in 1848', w: ['a farm in Kansas today', 'a city in the year 2050', 'a ship crossing the ocean in 1620'], h: 'Read the first two sentences.', s: '"In the spring of 1848… on the Oregon Trail."' },
                { q: 'What kind of story is this?', a: 'historical fiction', w: ['science fiction', 'a fable', 'a tall tale'], h: 'It happens in a real time and place in the past, and it could really have happened.', s: 'Historical fiction is a made-up story set in a real time in the past, like the Oregon Trail in 1848.' },
                { q: 'Which detail shows that the story is set in the past?', a: 'The family travels west in a covered wagon pulled by oxen.', w: ['Clara knows the oxen very well.', 'The river water is cold.', 'Father lifts Clara out of the river.'], h: 'Which detail would NOT happen on a trip today?', s: 'Covered wagons pulled by oxen are how pioneers traveled long ago. The other details could happen at any time.' },
                { q: 'What is the problem at the river?', a: 'The oxen are afraid and will not cross the river.', w: ['The wagon loses a wheel.', 'Clara gets lost on the trail.', 'The family runs out of water.'], h: 'Reread paragraph 3.', s: 'Duke "would not move" and Daisy backed up, so the whole line of wagons is stuck.' },
                { q: 'Which words best describe Clara?', a: 'brave and caring', w: ['shy and lazy', 'cold and wet', 'brave but careless'], h: 'Think about how Clara treats the oxen every evening and what she does at the river.', s: 'She cares for the oxen every evening and wades into a fast river to lead them (brave). "Cold and wet" describe how she is at one moment, not her traits.' },
                { q: 'How does knowing the oxen help Clara solve the problem? Use a detail from paragraph 4.', o: 'Clara brings the oxen water every evening, and Duke always follows her when she carries his bucket. So she shakes the bucket in the river, and Duke follows her across.', c: OPEN_EVIDENCE, h: 'What does Duke always do when Clara carries his bucket?', s: 'Because Duke trusts her and follows the bucket (paragraph 4), she uses the bucket to lead him (paragraph 5).' },
            ],
        },
        {
            title: 'Why the Moon Changes Shape',
            paras: [
                `Long, long ago, people say, the Moon was always round and full. Every night she shone as bright as a silver plate, and she was very proud of her glow.`,
                `But the small Stars around her could hardly be seen. "Please dim your light a little," they called. "The children want to see us, too!" The Moon only shone brighter.`,
                `One night, a little girl named Tala climbed the tallest hill in her village and called up to the sky. "Moon, you are beautiful," she said, "but I want to make wishes on the Stars, and I can't find them."`,
                `The Moon looked down and, for the first time, saw how dim and lonely the Stars looked beside her. She felt ashamed of how she had acted. So she made a promise. Each month, she would hide her face a little more each night until she was dark, so the Stars could shine. Then, little by little, she would show her face again.`,
                `And that is why, to this day, the Moon grows thin and then round again. On the darkest nights, when the Moon is hiding, the Stars shine their very brightest — and children everywhere can make their wishes.`,
            ],
            qs: [
                { q: 'What kind of story is this?', a: 'a tale that explains why something in nature happens', w: ['a science article about the Moon', 'realistic fiction about a girl', 'a biography of an astronaut'], h: 'Read the last paragraph. What does the story say it explains?', s: '"And that is why, to this day…" — an old-style tale that gives a make-believe reason for something in nature. A science article would give real facts.' },
                { q: 'What is the problem in the story?', a: 'The Moon shines so brightly that the Stars cannot be seen.', w: ['The Moon is too dim to see.', 'Tala is lost on the hill.', 'The Stars are angry at Tala.'], h: 'Reread paragraph 2.', s: 'The Stars "could hardly be seen," and the Moon will not share the sky.' },
                { q: 'Which words best describe the Moon at the beginning?', a: 'proud and selfish', w: ['shy and quiet', 'kind and generous', 'ashamed'], h: 'What does the Moon do when the Stars ask her to dim her light?', s: 'She is proud of her glow and "only shone brighter" when asked to share. She becomes kind later, and "ashamed" is a feeling she has in paragraph 4.' },
                { q: 'How does the Moon change?', a: 'She goes from thinking only of herself to sharing the sky with the Stars.', w: ['She goes from sharing the sky to thinking only of herself.', 'She grows bigger and brighter forever.', 'She goes from friendly to angry.'], h: 'Compare paragraph 2 with paragraph 4.', s: 'At first she shines brighter to win; later she promises to hide her face so the Stars can shine.' },
                { q: 'Which character helps the Moon see the problem? Write the name.', t: 'Tala', acc: ['Tala', 'a girl named Tala', 'the girl Tala'], h: 'Look at paragraph 3.', s: 'Tala calls up from the hill that she can\'t find the Stars, and that is when the Moon finally notices them.' },
                { q: 'When does this story take place?', a: 'long, long ago', w: ['last summer', 'in the future', 'during a school trip'], h: 'Read the first three words.', s: 'The story begins "Long, long ago, people say…"' },
            ],
        },
        {
            title: 'The Heron Who Waited',
            paras: [
                `At the edge of a quiet pond stood Heron, tall and gray, with a beak as sharp as a needle. Every morning, plenty of small fish swam past her long legs, and Heron could have caught breakfast in a minute.`,
                `"Minnows? Not for me," Heron sniffed. "I am the finest bird on this pond. I will eat only the biggest fish." So she let the minnows swim by.`,
                `At noon, a group of medium-sized perch swam past. "Too ordinary," said Heron, and she let them go, too.`,
                `Frog watched from a lily pad. "Heron," he croaked, "the sun is getting low. Maybe you should take what the pond gives you."`,
                `"Mind your own business," Heron snapped. "The giant silver fish will come. I am waiting for it."`,
                `But the giant silver fish never came. As the sun set, the pond grew dark, and all the fish hid deep in the weeds. Heron's stomach growled as she flew home with an empty beak. That night, she wished she had eaten even the smallest minnow.`,
                `<i>Moral: Those who want only the best may end up with nothing.</i>`,
            ],
            qs: [
                { q: 'What kind of story is this?', a: 'a fable', w: ['historical fiction', 'a tall tale', 'realistic fiction'], h: 'Look at who the characters are and at the last line.', s: 'Animals that talk and a moral at the end make it a fable.' },
                { q: 'Where does the story take place?', a: 'at the edge of a pond', w: ['in a deep forest', 'at the beach by the ocean', 'in a busy city'], h: 'Read the first sentence.', s: '"At the edge of a quiet pond stood Heron."' },
                { q: 'Which words best describe Heron?', a: 'picky and proud', w: ['hungry and tired', 'kind and humble', 'proud but polite'], h: 'Why does she turn down the minnows and perch? How does she talk to Frog?', s: 'She calls herself "the finest bird" (proud) and refuses ordinary fish (picky). She snaps at Frog, so she is not polite. "Hungry and tired" are how she feels at the end, not traits.' },
                { q: 'What is Heron\'s big mistake?', a: 'She refuses every fish while waiting for a giant one.', w: ['She scares all the fish away.', 'Frog steals her fish.', 'She forgets how to fly home.'], h: 'Reread paragraphs 2, 3 and 5.', s: 'She lets the minnows and perch go, waiting for a giant fish that never comes.' },
                { q: 'What does Frog try to do?', a: 'give Heron good advice', w: ['trick Heron', 'catch the giant silver fish', 'chase Heron away from the pond'], h: 'Reread paragraph 4.', s: 'Frog tells her to "take what the pond gives you" before it gets dark — good advice she ignores.' },
                { q: 'How does Heron feel at the end of the story?', a: 'hungry and sorry she was so picky', w: ['proud and full', 'glad that she waited', 'excited about the silver fish'], h: 'Read the last two sentences of paragraph 6.', s: 'Her stomach growls, and she wishes she had eaten even the smallest minnow.' },
            ],
        },
        {
            title: 'The Painted Rain',
            paras: [
                `Once upon a time, in a village at the edge of a desert, no rain had fallen for a whole year. The wells were dry, the goats were thin, and the corn stood brown and crackling in the fields.`,
                `A boy named Amani loved to paint. One day, an old woman with a crooked walking stick stopped at his door. She was dusty and tired. Though his family had little water, Amani gave her his own cup to drink.`,
                `The old woman drank, smiled, and handed him a paintbrush with bristles as blue as the sky. "Paint only what the village truly needs," she said, "and never paint for yourself." Then she walked away and vanished into the shimmering heat.`,
                `Amani dipped the brush in a drop of water and painted a cloud on the wall of his house. A real cloud puffed up above the roof! He painted another, and another. Soon the sky was full of fat gray clouds, and rain came pouring down on the fields.`,
                `That night, Amani thought about painting a shiny new bicycle for himself. He looked at the brush for a long time. Then he remembered the old woman's words and put the brush away.`,
                `After that, the village had rain whenever it needed it. When Amani grew old, he passed the blue brush to a kind girl who had once shared her bread with him.`,
            ],
            qs: [
                { q: 'What kind of story is this?', a: 'a folktale', w: ['a biography', 'a science article', 'realistic fiction'], h: 'How does the story begin? Is there magic?', s: '"Once upon a time," a magic gift, and a kind hero who is rewarded are marks of a folktale.' },
                { q: 'Which detail is a clue that this story is not realistic fiction?', a: 'A magic paintbrush makes real clouds appear.', w: ['The village needs water.', 'Amani loves to paint.', 'The goats get thin when it is dry.'], h: 'Which detail could never happen in real life?', s: 'A painted cloud cannot turn into a real one — that is magic. The other details could really happen.' },
                { q: 'What is the problem at the beginning?', a: 'The village has had no rain for a whole year.', w: ['Amani has no paintbrush.', 'The old woman is lost.', 'Amani wants a new bicycle.'], h: 'Reread paragraph 1.', s: 'No rain for a year: dry wells, thin goats, brown corn. The bicycle is only a small choice later.' },
                { q: 'Which words best describe Amani?', a: 'kind and unselfish', w: ['greedy and rude', 'thirsty and tired', 'kind but selfish'], h: 'What does he give the old woman? What does he NOT paint?', s: 'He gives away his own water (kind) and does not paint a bicycle for himself (unselfish). The old woman is the one who is tired.' },
                { q: 'Why does Amani put the brush away instead of painting a bicycle?', a: 'He remembers his promise to paint only what the village needs.', w: ['He does not like bicycles.', 'The brush has run out of paint.', 'His mother takes the brush away.'], h: 'Reread paragraph 5, then the old woman\'s words in paragraph 3.', s: 'The old woman said "never paint for yourself," and Amani keeps her rule.' },
                { q: 'Why do you think the old woman gave the brush to Amani? Use a clue from paragraph 2.', o: 'She gave it to him because he was kind and unselfish. He shared his own cup of water with her even though his family had very little water.', c: OPEN_EVIDENCE, h: 'What did Amani do for her before she gave him anything?', s: 'He gave a stranger his own water during a drought — the kind of person who would use the brush for others.' },
            ],
        },
        {
            title: 'The Night Grandpa Fixed the Moon',
            paras: [
                `On July 20, 1969, the whole Romero family crowded into Grandpa's small living room in Albuquerque, New Mexico. Tonight, astronauts were going to walk on the Moon, and the only television on the block was Grandpa's.`,
                `Nine-year-old Rosa sat cross-legged on the rug, so close to the screen she could have touched it. Neighbors filled the couch and the doorway. Someone had brought a plate of cookies, and everyone was talking at once.`,
                `Then, just as the announcer said the astronauts were getting ready to open the hatch, the picture turned to fuzzy gray snow. The sound crackled and hissed. Everyone groaned. Mrs. Lucero from next door cried, "We're going to miss the most important night in history!"`,
                `Grandpa didn't panic. He studied the antenna on top of the TV, which looked like two long rabbit ears. One of the metal ears had snapped. "Rosa," he said calmly, "bring me a wire coat hanger and the roll of tape."`,
                `Rosa raced to the closet. Grandpa untwisted the hanger, straightened it, and taped it to the broken ear. He turned it slowly to the left, then to the right. Suddenly the picture popped back — a blurry black-and-white astronaut climbing down a ladder.`,
                `The room went silent. Rosa held her breath as a boot touched the dusty ground. Years later, when Rosa became a science teacher, she still told her students about the night Grandpa fixed the Moon with a coat hanger.`,
            ],
            qs: [
                { q: 'What is the setting of the story?', a: 'Grandpa\'s living room on July 20, 1969', w: ['a space station in the future', 'a school classroom today', 'the surface of the Moon'], h: 'Read the first sentence.', s: '"On July 20, 1969, the whole Romero family crowded into Grandpa\'s small living room…" The Moon is only on the TV.' },
                { q: 'What kind of story is this?', a: 'historical fiction', w: ['fantasy', 'a fable', 'a tall tale'], h: 'Is the big event real? Could the family\'s story really have happened?', s: 'The first Moon walk really happened in 1969, and the family\'s story is made up but realistic — that is historical fiction.' },
                { q: 'What is the problem in the story?', a: 'The TV picture goes out just before the Moon walk.', w: ['The astronauts cannot land.', 'Rosa cannot find a seat.', 'The neighbors eat all the cookies.'], h: 'Reread paragraph 3.', s: 'The picture turns to "fuzzy gray snow" right before the astronauts come out.' },
                { q: 'Which words best describe Grandpa?', a: 'calm and clever', w: ['nervous and upset', 'lazy and careless', 'calm but unhelpful'], h: 'Reread the first sentence of paragraph 4 and what he does in paragraph 5.', s: '"Grandpa didn\'t panic" (calm) and he fixes the antenna with a coat hanger (clever). "Nervous and upset" describe feelings — and they are how the neighbors felt.' },
                { q: 'How is the problem solved?', a: 'Grandpa fixes the broken antenna with a coat hanger and tape.', w: ['Grandpa buys a new television.', 'The family listens on the radio instead.', 'Rosa runs to a neighbor\'s house to watch.'], h: 'Reread paragraph 5.', s: 'He tapes a straightened hanger to the snapped antenna and turns it until the picture comes back.' },
                { q: 'What job did Rosa have when she grew up?', t: 'science teacher', acc: ['science teacher', 'a science teacher', 'she was a science teacher', 'she became a science teacher', 'teacher', 'a teacher'], h: 'Read the last sentence.', s: '"Years later, when Rosa became a science teacher…"' },
            ],
        },
        {
            title: 'Captain Pearl and the Island-Sized Fish',
            paras: [
                `Captain Pearl Dawson was the greatest fisher who ever sailed the coast of Maine. She was born during a hurricane and laughed the whole time. By age six, she could tie a knot so tight it held a lighthouse in place during a storm.`,
                `One summer, the fishing boats of Harbor Town came home empty day after day. A fish as big as an island had swallowed every herring in the bay. The fishers worried their families would go hungry that winter.`,
                `"Leave it to me," said Captain Pearl. She tied her fishing line to the town's church bell for a weight and baited her hook with a whole wagonload of pickles.`,
                `The giant fish bit so hard it pulled Pearl's boat all the way to Florida and back before breakfast. Pearl braced her boots and reeled for three days and three nights without stopping.`,
                `At last, the fish flopped out of the water, gasping. "All right, all right!" it burbled. "What do you want?" Pearl made it promise to spit out every herring and go live in the deepest part of the ocean. The fish spat so many herring into the bay that the water turned silver.`,
                `That winter, every family in Harbor Town had plenty to eat. And folks say that's why the herring around Maine still taste a little bit like pickles.`,
            ],
            qs: [
                { q: 'What kind of story is this?', a: 'a tall tale', w: ['historical fiction', 'a biography', 'a science article'], h: 'Is Captain Pearl an ordinary person? Look for things that are wildly exaggerated.', s: 'A hero who can hold a lighthouse with a knot and catch an island-sized fish is larger than life — a tall tale.' },
                { q: 'What is the problem in the story?', a: 'A giant fish has eaten all the herring, so the fishers catch nothing.', w: ['Pearl\'s boat sinks in a hurricane.', 'Someone steals the church bell.', 'Pearl runs out of pickles.'], h: 'Reread paragraph 2.', s: 'The boats "came home empty day after day" because the giant fish swallowed every herring.' },
                { q: 'Which words best describe Captain Pearl?', a: 'strong and fearless', w: ['weak and frightened', 'hungry and sleepy', 'fearless but selfish'], h: 'What does Pearl say and do when the town is in trouble?', s: 'She says "Leave it to me" and reels for three days (strong and fearless) to help the whole town (not selfish).' },
                { q: 'Which sentence is the biggest exaggeration?', a: 'The fish pulled her boat all the way to Florida and back before breakfast.', w: ['The fishing boats came home empty day after day.', 'The fishers worried their families would go hungry.', 'That winter, every family had plenty to eat.'], h: 'Which event could never really happen?', s: 'No fish could pull a boat to Florida and back in one morning. The other sentences could be true.' },
                { q: 'How is the problem solved?', a: 'Pearl catches the fish and makes it spit out the herring.', w: ['The fishers move to a new town.', 'Pearl buys herring from another town.', 'The fish leaves the bay on its own.'], h: 'Reread paragraph 5.', s: 'Pearl makes the fish promise to spit out every herring and leave, and the bay turns silver with fish.' },
                { q: 'Where does the story take place?', a: 'on the coast of Maine', w: ['on the Kansas prairie', 'in a desert village', 'in a big city'], h: 'Read the first sentence.', s: '"…the greatest fisher who ever sailed the coast of Maine."' },
            ],
        },
        {
            title: 'The Dragon Who Feared the Dark',
            paras: [
                `In the misty land of Emberfall, dragons guarded the mountain caves, and the bravest dragons slept in the deepest, darkest ones. But young Flicker, a small green dragon with copper wings, had a secret. He was afraid of the dark.`,
                `Every night, while the other young dragons curled up in their black caves, Flicker sneaked out to sleep under the stars. "A dragon who fears the dark," he whispered to himself. "What a joke."`,
                `One night, a shout echoed up the mountain. A shepherd girl named Wren had wandered into the Hollow Cave looking for a lost lamb, and her torch had gone out. Now she couldn't find her way back. The older dragons were snoring far away.`,
                `Flicker stood at the cave's mouth. The darkness inside looked thick enough to touch. His legs shook. Then he heard the girl crying, and he took a step forward, then another.`,
                `Inside, Flicker had an idea. He took a deep breath and puffed out a small, steady flame — just enough to glow like a lantern. The light danced on the walls, and Flicker saw that the dark was only a cave after all. He found Wren and the lamb huddled by a rock and led them out, glowing all the way.`,
                `After that night, Flicker slept in a cave like the other dragons. When it felt too dark, he lit a tiny flame and remembered that he had been brave when it counted.`,
            ],
            qs: [
                { q: 'What kind of story is this?', a: 'fantasy', w: ['realistic fiction', 'historical fiction', 'a biography'], h: 'Could this story happen in the real world?', s: 'Dragons and an imaginary land called Emberfall make this fantasy — a story that could not happen in real life.' },
                { q: 'Which detail tells you this story is fantasy?', a: 'A dragon breathes fire to light up a cave.', w: ['A girl looks for a lost lamb.', 'It is very dark inside a cave.', 'Someone cries for help.'], h: 'Which detail could never happen in real life?', s: 'Dragons are not real. The other details could happen anywhere.' },
                { q: 'What is Flicker\'s secret problem at the beginning?', a: 'He is afraid of the dark.', w: ['He cannot breathe fire.', 'He has no friends.', 'He is lost on the mountain.'], h: 'Read the last two sentences of paragraph 1.', s: '"He had a secret. He was afraid of the dark." For a cave dragon, that is a big problem.' },
                { q: 'In paragraph 4, "His legs shook." How does Flicker feel?', a: 'afraid', w: ['bored', 'sleepy', 'proud'], h: 'He is standing at the mouth of a dark cave. Remember his secret.', s: 'Shaking legs in front of the dark show fear.' },
                { q: 'How does Flicker change?', a: 'He goes from being afraid of the dark to being brave enough to sleep in a cave.', w: ['He goes from brave to afraid of the dark.', 'He goes from a big dragon to a small one.', 'He decides to stop being a dragon.'], h: 'Compare paragraph 2 with paragraph 6.', s: 'At first he sneaks out to sleep under the stars; at the end he sleeps in a cave like the others.' },
                { q: 'What makes Flicker go into the dark cave even though he is afraid? Use a clue from the story.', o: 'He hears Wren crying and wants to help her. The older dragons are asleep far away, so he is the only one who can help.', c: OPEN_EVIDENCE, h: 'Reread paragraphs 3 and 4. What does Flicker hear?', s: '"Then he heard the girl crying, and he took a step forward." Wanting to help her is stronger than his fear.' },
            ],
        },
        {
            title: 'Birch Builds Alone',
            paras: [
                `In a busy stream in the north woods lived a young beaver named Birch. Birch was the hardest worker in the stream. He chewed trees from sunrise to sunset, and he was very proud that he never needed anyone's help.`,
                `One fall, Birch decided to build the biggest dam the stream had ever seen. Otter swam up and offered to carry mud. Muskrat offered to stack sticks. "No, thank you," Birch said, without even looking up. "I can do it better by myself."`,
                `Birch worked alone for weeks. His teeth ached and his tail was sore, but the dam was only half finished when the heavy autumn rains came. The stream rose higher and higher, and water began pouring through the gaps.`,
                `"My dam!" Birch cried. He pushed sticks into one hole, but two more opened. He could not plug them all.`,
                `Then Otter appeared with a mouthful of mud, and Muskrat came with an armload of sticks. "We're not asking this time," Otter said. Together, the three of them packed and stacked all through the stormy night. By morning, the dam stood strong, and a calm, deep pond spread out behind it.`,
                `That winter, Birch shared his pond with Otter and Muskrat. And whenever another animal had a big job, Birch was the first to swim over and help.`,
                `<i>Moral: Many paws make heavy work light.</i>`,
            ],
            qs: [
                { q: 'What kind of story is this?', a: 'a fable', w: ['historical fiction', 'a biography', 'realistic fiction'], h: 'Look at who the characters are and at the last line.', s: 'Animals that talk and act like people, plus a moral at the end, make this a fable.' },
                { q: 'What is the setting of the story?', a: 'a stream in the north woods in the fall', w: ['a desert in the summer', 'a city park in the spring', 'the ocean in the winter'], h: 'Read the first sentence of paragraphs 1 and 2.', s: '"In a busy stream in the north woods…" and "One fall…"' },
                { q: 'Which words best describe Birch at the beginning of the story?', a: 'hardworking but too proud to accept help', w: ['lazy and helpful', 'tired and sore', 'friendly and cooperative'], h: 'Reread paragraph 1 and what Birch says to Otter and Muskrat in paragraph 2.', s: 'He works from sunrise to sunset (hardworking) and turns down help because he can "do it better by myself" (too proud). "Tired and sore" describe how his body feels, not his traits.' },
                { q: 'What is the problem in the story?', a: 'The rains flood the stream before the dam is finished, and Birch cannot fix it alone.', w: ['Otter steals Birch\'s sticks.', 'Birch cannot find any trees to chew.', 'Muskrat breaks the dam on purpose.'], h: 'Reread paragraphs 3 and 4.', s: 'Water pours through the gaps of the half-finished dam, and when he plugs one hole, two more open.' },
                { q: 'How does Birch change?', a: 'He goes from refusing help to accepting help and helping others.', w: ['He goes from helping others to refusing help.', 'He goes from hardworking to lazy.', 'He goes from friendly to angry.'], h: 'Compare paragraph 2 with paragraph 6.', s: 'At first he says "No, thank you" to help; at the end he shares his pond and is "the first to swim over and help."' },
                { q: 'Explain what the moral means and how it fits the story. Use a detail from paragraph 5.', o: 'The moral means a hard job is easier when many friends work together. Alone, Birch could not plug the holes, but when Otter and Muskrat helped all night, the dam stood strong by morning.', c: OPEN_EVIDENCE, h: '"Many paws" means many helpers. What happens when Otter and Muskrat join Birch?', s: 'Alone, Birch fails (paragraph 4); together, the three animals finish the dam in one night (paragraph 5).' },
            ],
        },
        {
            title: 'The Cloud Shepherd',
            paras: [
                `High above the town of Millbrook lived a cloud shepherd named Suki. Every morning she rode her kite-winged sled across the sky, gathering the fluffy white clouds into flocks with a long silver crook, the way a shepherd gathers sheep.`,
                `Suki had one important job. Whenever Millbrook's fields grew dry, she guided a cloud over them and gently squeezed out a shower. But Suki was easily distracted. She loved racing the swallows and sliding down rainbows.`,
                `One hot summer, Suki spent so many days racing swallows that she forgot all about Millbrook. Far below her, the cornstalks curled up and turned brown, and the farmers looked up at the empty blue sky and sighed.`,
                `Then one afternoon, Suki spotted something in a dusty field. A boy named Teo was holding up a sign painted in giant letters: PLEASE, CLOUD SHEPHERD. OUR CORN IS THIRSTY.`,
                `Suki's cheeks turned pink. She spun her sled around and worked all afternoon and all night, herding the biggest, grayest clouds she could find. By morning, a soft, steady rain was falling on every field in Millbrook.`,
                `From that day on, Suki tied a bright red ribbon to her crook. Whenever she saw it flutter, she remembered to check on Millbrook first — and race the swallows second.`,
            ],
            qs: [
                { q: 'What kind of story is this?', a: 'fantasy', w: ['realistic fiction', 'historical fiction', 'a biography'], h: 'Could this story happen in the real world?', s: 'A girl who rides a sled through the sky and herds clouds could never be real, so this is fantasy.' },
                { q: 'Which detail shows that this story could not happen in real life?', a: 'Suki herds clouds with a silver crook and squeezes rain out of them.', w: ['The cornstalks curl up when it is dry.', 'A boy holds up a painted sign.', 'The farmers look up at the sky and sigh.'], h: 'Which detail could never happen in the real world?', s: 'Nobody can herd clouds or squeeze out rain. The other details could really happen during a dry summer.' },
                { q: 'Which words best describe Suki at the beginning of the story?', a: 'fun-loving but easily distracted', w: ['serious and careful', 'embarrassed and sorry', 'responsible and focused'], h: 'Reread the last two sentences of paragraph 2.', s: 'She loves racing swallows and sliding down rainbows (fun-loving), and she forgets her job (easily distracted). "Embarrassed and sorry" are feelings she has later.' },
                { q: 'What is the problem in the story?', a: 'Suki forgets her job, and Millbrook\'s fields dry up.', w: ['The swallows steal Suki\'s sled.', 'Teo loses his sign.', 'Too much rain floods the corn.'], h: 'Reread paragraph 3.', s: 'She races swallows for so many days that the corn curls up and turns brown.' },
                { q: 'In paragraph 5, "Suki\'s cheeks turned pink." How does she feel?', a: 'embarrassed', w: ['angry', 'sleepy', 'bored'], h: 'She has just read Teo\'s sign and realized what she forgot.', s: 'Her cheeks turn pink when she sees how her forgetting hurt the town — she is embarrassed, and she hurries to fix it.' },
                { q: 'Why does Suki tie a red ribbon to her crook? Use a clue from the story.', o: 'She ties the ribbon on so she will remember to check on Millbrook first. She does not want to forget her job again and let the corn dry up.', c: OPEN_EVIDENCE, h: 'Read the last paragraph. What does the ribbon help her remember?', s: '"Whenever she saw it flutter, she remembered to check on Millbrook first." The ribbon is a reminder so her mistake will not happen again.' },
            ],
        },
    ];

    // ── Trait or feeling? [sentence with the word in bold, 'T' | 'F'] ──
    const TF = [
        ['Every time Nia finds something on the playground, she takes it to the lost and found. Nia is <b>honest</b>.', 'T'],
        ['Omar shares his snacks with anyone who forgets theirs, day after day. Omar is <b>generous</b>.', 'T'],
        ['For years, Grandpa has fixed broken bikes for every kid on the street. Grandpa is <b>helpful</b>.', 'T'],
        ['Lucy finishes her homework every afternoon and never leaves it until the last minute. Lucy is <b>responsible</b>.', 'T'],
        ['Diego is always asking "why?" and "how?" about everything he sees. Diego is <b>curious</b>.', 'T'],
        ['Hannah waits her turn without complaining, even in the longest lines. Hannah is <b>patient</b>.', 'T'],
        ['Ben leaves his coat, his lunch, or his library book somewhere almost every week. Ben is <b>forgetful</b>.', 'T'],
        ['In every game the class plays, Ava tells everyone what to do. Ava is <b>bossy</b>.', 'T'],
        ['Jin has kept every secret his friends have ever told him. Jin is <b>trustworthy</b>.', 'T'],
        ['Leo has practiced piano for an hour every day for three years. Leo is <b>hardworking</b>.', 'T'],
        ['Maya keeps her desk neat and labels all of her folders. Maya is <b>organized</b>.', 'T'],
        ['Tom brags about his test scores to anyone who will listen. Tom is <b>boastful</b>.', 'T'],
        ['Kira always says "please" and "thank you," even to her little brother. Kira is <b>polite</b>.', 'T'],
        ['Sam never cleans up after himself and leaves his chores for others. Sam is <b>lazy</b>.', 'T'],
        ['Elena makes up new games and stories wherever she goes. Elena is <b>creative</b>.', 'T'],
        ['Raj sticks up for his friends no matter what. Raj is <b>loyal</b>.', 'T'],
        ['Zane grabs the biggest slice of pizza every single time. Zane is <b>greedy</b>.', 'T'],
        ['Priya always stops to look both ways and think before she climbs or jumps. Priya is <b>careful</b>.', 'T'],
        ['Owen tries new foods, new sports, and new places whenever he can. Owen is <b>adventurous</b>.', 'T'],
        ['Grace always gives other people the credit instead of taking it herself. Grace is <b>humble</b>.', 'T'],
        ['Coach Reyes gives every player on the team the same amount of time to play. Coach Reyes is <b>fair</b>.', 'T'],
        ['Felix never changes his mind, even when someone shows him he is wrong. Felix is <b>stubborn</b>.', 'T'],
        ['Lena talks to every new student and invites them to sit with her at lunch. Lena is <b>friendly</b>.', 'T'],
        ['Mr. Webb has worked at the animal shelter every weekend for ten years without being paid. Mr. Webb is <b>caring</b>.', 'T'],
        ['Rosa always does what she says she will do. Rosa is <b>reliable</b>.', 'T'],
        ['When the lights suddenly went out, Theo felt <b>scared</b>.', 'F'],
        ['Ana was <b>excited</b> as she ripped open her birthday present.', 'F'],
        ['Marco felt <b>disappointed</b> when the field trip was canceled.', 'F'],
        ['After she finally found her lost puppy, Jada felt <b>relieved</b>.', 'F'],
        ['Sofia was <b>embarrassed</b> when she tripped on the stage in front of everyone.', 'F'],
        ['Waiting for the teacher to call his name, Liam felt <b>nervous</b>.', 'F'],
        ['The week after her best friend moved away, Ruth felt <b>lonely</b>.', 'F'],
        ['Kai was <b>furious</b> when someone knocked over his block tower on purpose.', 'F'],
        ['Nora was <b>surprised</b> when the whole class jumped out and yelled, "Happy birthday!"', 'F'],
        ['After two hours in the car with nothing to do, Max was <b>bored</b>.', 'F'],
        ['Ivy felt <b>frustrated</b> when the jar lid would not open after ten tries.', 'F'],
        ['Hugo felt <b>proud</b> as he crossed the finish line of his first race.', 'F'],
        ['Zara was <b>confused</b> by the directions for the new game.', 'F'],
        ['Abby felt <b>grateful</b> when a stranger returned her lost wallet.', 'F'],
        ['At the top of the roller coaster, Lily was <b>terrified</b>.', 'F'],
        ['When rain started pouring during the picnic, Dad was <b>annoyed</b>.', 'F'],
        ['Mila felt <b>hopeful</b> as she waited to hear if she had made the team.', 'F'],
        ['Ryan felt <b>guilty</b> after he ate the last cookie without asking.', 'F'],
        ['When she saw the snow falling outside, Hana was <b>thrilled</b>.', 'F'],
        ['Ethan felt <b>jealous</b> when his brother got a new bike for his birthday.', 'F'],
        ['Carmen jumps into the cold lake first, climbs the highest tree, and speaks up whenever something is unfair. Carmen is <b>brave</b>.', 'T'],
        ['At every party, Eli stays in a corner and turns red whenever someone new talks to him. Eli is <b>shy</b>.', 'T'],
        ['Rain or shine, Bella hums and smiles all day long. Bella is <b>cheerful</b>.', 'T'],
        ['Noah trips over his own feet, drops his tray, and bumps into doors almost every day. Noah is <b>clumsy</b>.', 'T'],
        ['Whenever someone is upset, Aunt May is always the first to notice and ask what she can do. Aunt May is <b>thoughtful</b>.', 'T'],
        ['Pedro is always hiding his sister\'s shoes and swapping the salt and sugar just to see what happens. Pedro is <b>mischievous</b>.', 'T'],
        ['Lucy talks from the moment she wakes up until the moment she falls asleep, every single day. Lucy is <b>talkative</b>.', 'T'],
        ['Dev always holds the baby chicks so softly that they fall asleep in his hands. Dev is <b>gentle</b>.', 'T'],
        ['Mr. Ito has arrived ten minutes early to every meeting for twenty years. Mr. Ito is <b>punctual</b>.', 'T'],
        ['Year after year, Grandma Lee figures out how to fix almost anything with tape, string, and a paper clip. Grandma Lee is <b>clever</b>.', 'T'],
        ['Amir taps his foot and sighs in every line, and he can never stand waiting even one minute. Amir is <b>impatient</b>.', 'T'],
        ['Whenever Jada doesn\'t want to do a chore, she makes up a story to get out of it. Jada is <b>dishonest</b>.', 'T'],
        ['Leah always treats everyone with respect, from the principal to the newest kindergartner. Leah is <b>respectful</b>.', 'T'],
        ['No matter how many times he falls off his skateboard, Marco always gets right back on. Marco is <b>determined</b>.', 'T'],
        ['Tasha always thinks before she speaks and never says anything that would hurt someone. Tasha is <b>considerate</b>.', 'T'],
        ['Everywhere she goes, Rina walks up to new people and starts a conversation. Rina is <b>outgoing</b>.', 'T'],
        ['Ollie\'s room is always covered in clothes, crumbs, and crumpled papers. Ollie is <b>messy</b>.', 'T'],
        ['When Dad burned the fish, Rosie was <b>disgusted</b> by the smell.', 'F'],
        ['Leo was <b>shocked</b> when his tiny sister lifted the heavy box all by herself.', 'F'],
        ['After running the whole race, Sara was <b>exhausted</b>.', 'F'],
        ['When his kite finally soared into the sky, Ravi felt <b>joyful</b>.', 'F'],
        ['Nina felt <b>anxious</b> as the plane bumped and bounced through the clouds.', 'F'],
        ['When her best friend forgot her birthday, Kim felt <b>hurt</b>.', 'F'],
        ['Jonah was <b>amazed</b> when the magician pulled a rabbit out of the hat.', 'F'],
        ['On the first night of summer camp, Ella felt <b>homesick</b>.', 'F'],
        ['Grandpa felt <b>sleepy</b> after the big Thanksgiving dinner.', 'F'],
        ['When he heard a strange thump in the attic, Felix felt <b>uneasy</b>.', 'F'],
        ['Saying goodbye to her teacher on the last day of school, Maria felt <b>sad</b>.', 'F'],
        ['When her name was called as the winner, Ana was <b>overjoyed</b>.', 'F'],
        ['After he put the last piece in the giant puzzle, Ben felt <b>satisfied</b>.', 'F'],
        ['Mom was <b>worried</b> when Jake was an hour late getting home.', 'F'],
        ['When the puppy chewed up his homework, Owen was <b>upset</b>.', 'F'],
    ];
    const TF_CHOICES = ['Character trait (what the person is like over time)', 'Feeling (how the person feels at one moment)'];

    // ── Setting clues: [sentence, 'Where' | 'When', answer, [wrong×3], clue words] ──
    const SET = [
        ['The bell rang, and twenty kids hung up their backpacks before Ms. Lee took attendance.', 'Where', 'in a classroom', ['at a beach', 'in a forest', 'at a hospital'], 'bell, backpacks, attendance'],
        ['Waves crashed on the sand, and a seagull swooped down to steal Jamal\'s french fries.', 'Where', 'at a beach', ['in a desert', 'in a library', 'on a farm'], 'waves, sand, seagull'],
        ['Pumpkins lined the porch steps, and red and orange leaves crunched under Lia\'s boots.', 'When', 'in the fall', ['in the summer', 'in the spring', 'in the winter'], 'pumpkins, red and orange leaves'],
        ['The stars were out, and the only sound was the crickets as Owen zipped up his sleeping bag.', 'When', 'at night', ['in the morning', 'at lunchtime', 'in the afternoon'], 'stars, crickets, sleeping bag'],
        ['The rooster crowed, and the sky was just turning pink over the barn.', 'When', 'early in the morning', ['at midnight', 'in the evening', 'at noon'], 'rooster crowed, sky turning pink'],
        ['Books stretched from the floor to the ceiling, and a sign on the desk said, "Please whisper."', 'Where', 'in a library', ['in a gym', 'in a grocery store', 'on a playground'], 'shelves of books, "Please whisper"'],
        ['The astronauts floated past the window, where Earth looked like a blue marble.', 'Where', 'in space', ['under the ocean', 'on a mountaintop', 'in a city park'], 'astronauts floating, Earth like a marble'],
        ['Snow piled up against the windows, and the family hung stockings by the fireplace.', 'When', 'in the winter', ['in the summer', 'in the spring', 'in the fall'], 'snow piled up, stockings'],
        ['Knights in shining armor rode across the drawbridge into the castle.', 'When', 'long ago', ['today', 'in the future', 'last week'], 'knights, armor, drawbridge, castle'],
        ['The robot chef served dinner while the family\'s flying car recharged in the garage.', 'When', 'in the future', ['long ago', 'in the year 1850', 'when dinosaurs lived'], 'robot chef, flying car'],
        ['Monkeys howled from the treetops, and the air was hot and damp under the thick green leaves.', 'Where', 'in a rain forest', ['in a desert', 'at the North Pole', 'in a big city'], 'monkeys, treetops, hot and damp, thick leaves'],
        ['Cactuses stood in the burning sand, and there was not a drop of water for miles.', 'Where', 'in a desert', ['in a swamp', 'at the North Pole', 'in a rain forest'], 'cactuses, burning sand, no water'],
        ['The nurse checked Abby\'s temperature, and a doctor came in with her X-rays.', 'Where', 'in a hospital', ['in a library', 'in a bakery', 'on a farm'], 'nurse, doctor, X-rays'],
        ['Cars honked, and people hurried along crowded sidewalks between tall buildings.', 'Where', 'in a big city', ['on a small farm', 'on a desert island', 'deep in a forest'], 'honking cars, crowded sidewalks, tall buildings'],
        ['The smell of fresh bread filled the air as Mr. Ortiz slid trays of rolls out of the hot oven.', 'Where', 'in a bakery', ['in a gym', 'at a zoo', 'in a dentist\'s office'], 'fresh bread, trays of rolls, oven'],
        ['Polar bears padded across the ice, and the wind blew snow sideways.', 'Where', 'in the Arctic', ['in a jungle', 'in a desert', 'at a sunny beach'], 'polar bears, ice, blowing snow'],
        ['Mom packed the wagon with flour and bacon, and the family joined the line of covered wagons heading west.', 'When', 'long ago, in pioneer times', ['today', 'in the future', 'last summer'], 'covered wagons heading west'],
        ['The cafeteria was noisy as students opened their lunchboxes and traded snacks.', 'When', 'at lunchtime', ['at bedtime', 'before sunrise', 'in the middle of the night'], 'cafeteria, lunchboxes'],
        ['Tulips poked out of the ground, and baby birds chirped in a brand-new nest.', 'When', 'in the spring', ['in the fall', 'in the winter', 'on New Year\'s Eve'], 'tulips coming up, baby birds'],
        ['The sun blazed, the swimming pool was crowded, and the ice cream truck played its song.', 'When', 'in the summer', ['in the winter', 'in the fall', 'on a snowy night'], 'blazing sun, crowded pool, ice cream truck'],
        ['The crowd cheered as the batter stepped up to home plate.', 'Where', 'at a baseball game', ['at a hockey rink', 'at a swimming pool', 'at a library'], 'batter, home plate'],
        ['Pine trees towered overhead, and a deer stepped onto the trail in front of the hikers.', 'Where', 'in a forest', ['in a big city', 'in the ocean', 'in a desert'], 'pine trees, deer, trail'],
        ['The cows mooed in the barn, and a tractor rumbled across the cornfield.', 'Where', 'on a farm', ['in a city', 'at the beach', 'in a mall'], 'cows, barn, tractor, cornfield'],
        ['Everyone found their seats, the lights dimmed, and the curtain rose on the stage.', 'Where', 'in a theater', ['in a swimming pool', 'on a bus', 'in a forest'], 'seats, lights dimmed, curtain, stage'],
        ['Fish swam past the round window of the submarine, deep under the sea.', 'Where', 'under the ocean', ['in outer space', 'high in the sky', 'in a desert'], 'fish, submarine, under the sea'],
        ['A dinosaur stomped through the steamy swamp, shaking the giant ferns.', 'When', 'millions of years ago', ['last weekend', 'in the year 2090', 'yesterday morning'], 'dinosaur, giant ferns'],
        ['Ella\'s alarm buzzed at 6:30, and she smelled pancakes cooking downstairs.', 'When', 'in the morning', ['at night', 'in the late afternoon', 'at dinnertime'], 'alarm at 6:30, pancakes'],
        ['Fireworks burst over the lake as the family waved small flags on the Fourth of July.', 'When', 'on the night of the Fourth of July', ['on New Year\'s morning', 'on Thanksgiving afternoon', 'on the first day of school'], 'fireworks, flags, Fourth of July'],
        ['The full moon glowed, and the old house creaked as Jack tiptoed downstairs for a glass of water.', 'When', 'at night', ['at noon', 'in the early morning', 'after school'], 'full moon, tiptoeing'],
        ['Children wrote on small slates by the light of an oil lamp in the one-room schoolhouse.', 'When', 'long ago', ['today', 'in the future', 'last year'], 'slates, oil lamp, one-room schoolhouse'],
        ['Ana zipped her parka and stepped off the ski lift at the top of the snowy peak.', 'Where', 'on a snowy mountain', ['at a sunny beach', 'in a rain forest', 'in a classroom'], 'parka, ski lift, snowy peak'],
        ['Gate 12 was crowded, and a voice announced that Flight 408 was ready to board.', 'Where', 'at an airport', ['at a train museum', 'at a bus stop', 'at a harbor'], 'gate, flight, board'],
        ['Shopping carts rattled down the aisles past shelves of cereal and soup.', 'Where', 'in a grocery store', ['in a library', 'in a hospital', 'in a museum'], 'shopping carts, aisles, cereal and soup'],
        ['Sailors pulled on ropes and climbed the tall masts as the ship rocked on the waves.', 'Where', 'on a ship at sea', ['on a train', 'in a cave', 'in a classroom'], 'sailors, masts, rocking on the waves'],
        ['A lion roared behind the glass, and a family with a map searched for the penguin house.', 'Where', 'at a zoo', ['on a farm', 'in a jungle', 'at a pet store'], 'lion behind glass, map, penguin house'],
        ['Dr. Lopez cleaned Tim\'s teeth, checked for cavities, and gave him a new toothbrush.', 'Where', 'at a dentist\'s office', ['at a bakery', 'at a gym', 'at a toy store'], 'cleaning teeth, cavities, toothbrush'],
        ['Swimmers splashed in their lanes while a lifeguard blew her whistle from a tall chair.', 'Where', 'at a swimming pool', ['at a library', 'in a desert', 'at a movie theater'], 'swimmers, lanes, lifeguard'],
        ['Water dripped from the rocky ceiling, and the explorers\' flashlights lit the dark, damp tunnel underground.', 'Where', 'in a cave', ['in a castle', 'on a beach', 'in a classroom'], 'rocky ceiling, dark tunnel, underground'],
        ['The conductor punched Ruby\'s ticket as the cars clattered along the tracks.', 'Where', 'on a train', ['on an airplane', 'at a soccer game', 'in a library'], 'conductor, ticket, cars on tracks'],
        ['Under the big striped tent, a ringmaster in a red coat stepped into the spotlight as the clowns tumbled in.', 'Where', 'at a circus', ['at a hospital', 'at a library', 'on a farm'], 'striped tent, ringmaster, clowns'],
        ['A mechanic slid under the car while another one changed a flat tire.', 'Where', 'at a car repair shop', ['at a bakery', 'at a library', 'at a zoo'], 'mechanics, car, flat tire'],
        ['Visitors tiptoed past ancient statues and paintings with signs that said, "Do not touch."', 'Where', 'in a museum', ['on a playground', 'at a swimming pool', 'in a grocery store'], 'statues, paintings, "Do not touch"'],
        ['The pilot announced that they were flying at 30,000 feet, and Omar looked down at the clouds.', 'Where', 'on an airplane', ['on a submarine', 'on a bus', 'in a library'], 'pilot, flying, looking down at clouds'],
        ['Cranes beeped, and workers in hard hats poured cement for the new building.', 'Where', 'at a construction site', ['in a library', 'at a beach', 'in a hospital'], 'cranes, hard hats, cement'],
        ['Ducks paddled past the dock, and Grandpa cast his fishing line into the still water.', 'Where', 'at a lake', ['in a desert', 'in a classroom', 'on a mountaintop'], 'ducks, dock, fishing line, still water'],
        ['Firefighters slid down the pole and jumped into the big red truck as the alarm rang.', 'Where', 'at a fire station', ['at a library', 'at a bakery', 'at a zoo'], 'firefighters, pole, fire truck'],
        ['Small crabs scuttled through the rocky pools that the tide had left behind, and seaweed lay on the wet rocks.', 'Where', 'at the seashore', ['in a desert', 'in a forest', 'in a city'], 'crabs, tide pools, seaweed'],
        ['The sun sank behind the hills, the sky turned orange, and Mom called everyone in for dinner.', 'When', 'in the evening', ['at sunrise', 'at noon', 'at midnight'], 'sun sinking, orange sky, dinner'],
        ['The clock struck twelve, and the sun was right overhead as the workers sat down to eat their lunch.', 'When', 'at noon', ['at midnight', 'at dawn', 'at sunset'], 'clock striking twelve, sun overhead, lunch'],
        ['Kids in costumes knocked on doors and held out bags, shouting, "Trick or treat!"', 'When', 'on Halloween', ['on the Fourth of July', 'on Valentine\'s Day', 'on Thanksgiving'], 'costumes, "Trick or treat!"'],
        ['Everyone counted down, "Three, two, one!" and blew their noisemakers as the clock struck midnight and the calendar changed to January 1.', 'When', 'on New Year\'s Eve', ['on Halloween', 'on the first day of spring', 'on a school morning'], 'countdown to midnight, noisemakers, January 1'],
        ['Mr. Hale dipped his feather pen in ink and lit a candle so he could write his letter.', 'When', 'long ago', ['today', 'in the future', 'last week'], 'feather pen, ink, candle'],
        ['The students waved goodbye to Earth from the spaceship window as they blasted off on a field trip to Mars.', 'When', 'in the future', ['long ago', 'in pioneer times', 'when dinosaurs lived'], 'spaceship, field trip to Mars'],
        ['With new pencils, a brand-new backpack, and a nervous smile, Kayla walked in to meet her new teacher.', 'When', 'on the first day of school', ['on the last day of school', 'during summer vacation', 'on a holiday'], 'new pencils, new backpack, meeting a new teacher'],
        ['Farmers cut the golden wheat, and families picked pumpkins and apples before the first frost.', 'When', 'in the fall', ['in the spring', 'in the summer', 'in the winter'], 'harvesting wheat, pumpkins, apples, before the first frost'],
        ['Ice cream dripped down Noah\'s arm, and the sidewalk was so hot it burned his bare feet.', 'When', 'in the summer', ['in the winter', 'in the fall', 'on a snowy morning'], 'melting ice cream, hot sidewalk, bare feet'],
        ['Kids built snow forts and threw snowballs while icicles hung from the roof.', 'When', 'in the winter', ['in the summer', 'in the spring', 'in the fall'], 'snow forts, snowballs, icicles'],
        ['Baby lambs wobbled across the field, and the cherry trees burst into pink blossoms.', 'When', 'in the spring', ['in the fall', 'in the winter', 'in the late summer'], 'baby lambs, pink blossoms'],
        ['Owls hooted, and the only light came from the lantern Mia held as she checked on the chickens.', 'When', 'at night', ['at noon', 'in the afternoon', 'at breakfast time'], 'owls hooting, the only light from a lantern'],
        ['Woolly mammoths roamed the frozen land while early people huddled around a fire in their cave.', 'When', 'thousands of years ago', ['in the future', 'last winter', 'in pioneer times'], 'woolly mammoths, early people in caves'],
        ['The final bell rang, and everyone cheered and waved goodbye to their teacher until September.', 'When', 'on the last day of school', ['on the first day of school', 'on a Saturday morning', 'on New Year\'s Day'], 'final bell, goodbye until September'],
        ['Still in her pajamas, Ella stood on the porch and watched the first light of the sun creep over the hills.', 'When', 'at sunrise', ['at sunset', 'at midnight', 'at lunchtime'], 'pajamas, first light, sun creeping over the hills'],
        ['The family carved the turkey and passed the cranberry sauce as each person shared what they were thankful for.', 'When', 'on Thanksgiving', ['on Halloween', 'on the Fourth of July', 'on New Year\'s Eve'], 'turkey, cranberry sauce, sharing what they are thankful for'],
    ];

    // ── Trait from actions: [name, paragraph, correct pair, [opposite, feelings, half-fits], clue] ──
    const ACT = [
        ['Luis', 'Luis noticed that a new student, Mei, was eating lunch alone. He picked up his tray and sat next to her. He introduced her to his friends and showed her where the art room was. The next day, he saved her a seat on the bus.', 'friendly and kind', ['shy and unfriendly', 'happy and excited', 'friendly but selfish'], 'Luis includes a new student, introduces her, and saves her a seat'],
        ['Dana', 'Dana\'s soccer team lost every game last season. This year, she ran laps every morning before school and practiced kicking with her dad every evening. When she missed a shot in a game, she said, "I\'ll get the next one," and kept running.', 'hardworking and determined', ['lazy and quick to quit', 'sad and disappointed', 'hardworking but quick to quit'], 'Dana practices every morning and evening and keeps going after a miss'],
        ['Theo', 'At the store, the cashier gave Theo five dollars too much in change. Theo counted the money twice. Then he walked back to the counter and handed back the extra five dollars. "I think you made a mistake," he said politely.', 'honest and careful', ['dishonest and careless', 'surprised and confused', 'honest but rude'], 'Theo counts his change twice and returns the extra money politely'],
        ['Bianca', 'Bianca told everyone in class that she was the best speller in the school. When she won the spelling bee, she said the other kids "never had a chance." When she lost a game of tag, she said it wasn\'t fair and stomped away.', 'boastful and a poor sport', ['humble and a good sport', 'angry and upset', 'boastful but a good sport'], 'Bianca brags when she wins and stomps away when she loses'],
        ['Ahmed', 'Ahmed\'s little sister was scared of thunder. Every time a storm came, Ahmed sat with her, read her stories, and made shadow puppets with a flashlight until she fell asleep, even when he wanted to play video games.', 'caring and patient', ['selfish and impatient', 'scared and nervous', 'caring but selfish'], 'Ahmed stays with his sister during every storm, even when he would rather play'],
        ['Kayla', 'Kayla built a birdhouse out of milk cartons, painted a mural on her bedroom door, and turned an old sock into a puppet with button eyes. Whenever her friends were bored, she had a new idea for a game.', 'creative and full of ideas', ['dull and unimaginative', 'bored and tired', 'creative but selfish'], 'Kayla keeps making new things and thinks up games for her friends'],
        ['Grant', 'Grant borrowed his friend\'s video game and lost it. He borrowed his neighbor\'s rake and left it out in the rain. When he borrowed a library book, he spilled juice all over it.', 'careless and irresponsible', ['careful and responsible', 'sorry and embarrassed', 'careless but trustworthy'], 'Grant loses or damages everything he borrows'],
        ['Mrs. Kim', 'Every Saturday, Mrs. Kim drives to the food bank, unloads heavy boxes, and hands out meals to families in need. She has done this for ten years and has never asked for anything in return.', 'generous and dedicated', ['selfish and lazy', 'tired and sore', 'generous but lazy'], 'Mrs. Kim helps every Saturday for ten years without asking for anything'],
        ['Nadia', 'When the class voted on a field trip, Nadia wanted to go to the zoo, but most kids picked the science museum. Nadia smiled and said, "The museum sounds fun, too." On the trip, she helped her partner find the dinosaur room.', 'a good sport and helpful', ['a poor sport and unhelpful', 'disappointed and sad', 'helpful but a poor sport'], 'Nadia accepts the vote with a smile and helps her partner'],
        ['Carlos', 'Carlos always checks the weather before a hike. He packs extra water, a map, a first-aid kit, and a flashlight, even for short trails. His friends tease him, but they are glad when someone needs a bandage.', 'careful and prepared', ['careless and unprepared', 'worried and scared', 'prepared but careless'], 'Carlos always checks the weather and packs supplies, even for short hikes'],
        ['Iris', 'Iris asks her teacher questions after every science lesson. She reads books about volcanoes, sharks, and planets, and she takes apart old radios to see how they work.', 'curious and eager to learn', ['bored and uninterested', 'excited and happy', 'curious but lazy'], 'Iris keeps asking questions, reading, and exploring how things work'],
        ['Victor', 'When Victor\'s team won, he took all the credit. When they lost, he blamed his teammates. He never passed the ball, even when someone else was wide open.', 'selfish and unfair', ['generous and fair', 'angry and upset', 'selfish but a team player'], 'Victor takes credit, blames others, and never passes'],
        ['June', 'June practiced the same song on her violin forty times. Each time she made a mistake, she started over without complaining. Her little brother asked how she could stand it. "It just takes time," she said.', 'patient and hardworking', ['impatient and lazy', 'tired and bored', 'patient but lazy'], 'June practices forty times and starts over without complaining'],
        ['Malik', 'Malik\'s best friend was blamed for breaking a window. Malik knew who had really done it. Even though some older kids told him to stay quiet, Malik went to the principal and told the truth.', 'brave and loyal', ['timid and disloyal', 'scared and nervous', 'brave but dishonest'], 'Malik stands up for his friend and tells the truth even when older kids pressure him'],
        ['Sadie', 'Sadie forgot her lunchbox on Monday, her gym shoes on Tuesday, and her permission slip on Wednesday. On Thursday, she came to school wearing two different shoes.', 'forgetful and disorganized', ['organized and careful', 'embarrassed and upset', 'forgetful but organized'], 'Sadie forgets something different every single day'],
        ['Hector', 'Hector refused to wear a coat even when it was freezing. When his mom warned him the soup was hot, he gulped it right away and burned his tongue. When his coach showed him a better way to throw, he kept throwing his own way.', 'stubborn and unwilling to take advice', ['flexible and good at listening', 'cold and hurt', 'stubborn but good at listening'], 'Hector ignores every piece of advice he is given'],
        ['Penny', 'Penny always holds the door for others, says "excuse me" when she bumps into someone, and writes a thank-you note for every gift she gets.', 'polite and thoughtful', ['rude and thoughtless', 'happy and grateful', 'polite but thoughtless'], 'Penny holds doors, says excuse me, and writes thank-you notes'],
        ['Gus', 'Gus left his dirty dishes on the table for someone else to wash. He said he was "too tired" to help rake leaves, but he had plenty of energy for three hours of video games.', 'lazy and unhelpful', ['hardworking and helpful', 'tired and bored', 'lazy but helpful'], 'Gus leaves work for others and makes excuses not to help'],
        ['Wen', 'Wen saw a younger boy being teased on the playground. She walked right up and said, "Leave him alone." Then she asked the boy to play four square with her and her friends.', 'brave and kind', ['timid and unkind', 'angry and upset', 'brave but unkind'], 'Wen stands up to the teasers and includes the younger boy'],
        ['Rosa', 'Rosa promised to feed her neighbor\'s cat while they were away. Every morning and every evening for a week, she filled the bowls and cleaned the litter box, even on the day it snowed and she had a cold.', 'responsible and reliable', ['careless and unreliable', 'sick and cold', 'responsible but forgetful'], 'Rosa keeps her promise twice a day for a whole week, even when sick'],
        ['Andre', 'Andre made the winning basket. When a reporter from the school paper asked him about it, he said, "Tina\'s pass made it easy. It was a team win."', 'humble and a team player', ['boastful and selfish', 'thrilled and excited', 'humble but selfish'], 'Andre gives the credit to Tina and the team'],
        ['Lily', 'When Lily broke her arm, she learned to write with her other hand. When the bus broke down, she started a sing-along. When it rained on her birthday picnic, she moved the party inside and said, "Now we can have a dance party!"', 'cheerful and flexible', ['gloomy and stubborn', 'disappointed and sore', 'flexible but gloomy'], 'Lily finds a good way forward every time something goes wrong'],
        ['Tariq', 'Tariq took the biggest piece of cake, grabbed the best seat on the couch, and hid the last juice box so his sister couldn\'t have it.', 'selfish and greedy', ['generous and fair', 'hungry and thirsty', 'greedy but fair'], 'Tariq takes the best of everything for himself'],
        ['Elsie', 'Elsie spends her allowance on cat food for the animal shelter. She gave her warmest mittens to a classmate who didn\'t have any, and she always splits her dessert with her brother.', 'generous and kind', ['selfish and greedy', 'happy and proud', 'generous but mean'], 'Elsie keeps giving her money, mittens, and dessert to others'],
        ['Nate', 'Nate checked every answer on his math test twice. He labeled each part of his science diagram and kept his pencils sharpened and lined up in a row.', 'careful and organized', ['messy and careless', 'nervous and worried', 'careful but messy'], 'Nate double-checks his work and keeps everything neat and labeled'],
        ['Oscar', 'Oscar found a wallet on the bus seat with forty dollars inside. He looked at the name on the card, asked the bus driver for help, and made sure the wallet got back to its owner. He did not keep a single dollar.', 'honest and responsible', ['dishonest and careless', 'surprised and nervous', 'honest but careless'], 'Oscar returns the whole wallet and makes sure it gets back to its owner'],
        ['Fiona', 'When Fiona\'s group made a poster, she chose the topic, the colors, and the title without asking anyone. When Max tried to add a drawing, she said, "No, that will ruin it." Then she told everyone exactly where to sit.', 'bossy and controlling', ['easygoing and cooperative', 'excited and proud', 'bossy but cooperative'], 'Fiona makes every choice herself, rejects Max\'s idea, and tells everyone where to sit'],
        ['Jasper', 'Jasper wanted to climb the rock wall at the fair, even though it was the tallest one he had ever seen. His legs shook halfway up, but he kept going and rang the bell at the top. Then he climbed down and cheered for his little cousin all the way up.', 'brave and encouraging', ['timid and unsupportive', 'scared and tired', 'brave but unsupportive'], 'Jasper keeps climbing even with shaking legs, then cheers on his cousin'],
        ['Mei', 'Every week, Mei visits her grandfather. She reads him the newspaper because his eyes are weak, waters his plants, and listens to his stories about growing up in Taiwan, even the ones she has heard many times before.', 'loving and patient', ['uncaring and impatient', 'happy and relaxed', 'patient but uncaring'], 'Mei visits every week, helps her grandfather, and listens to stories she has already heard'],
        ['Rafael', 'Rafael promised his team he would bring the snacks to the game, but he forgot. The next week he promised to bring the water, and he forgot again. When the coach asked him to hand out the jerseys, he left them at home.', 'forgetful and unreliable', ['dependable and organized', 'sorry and embarrassed', 'forgetful but dependable'], 'Rafael breaks one promise after another because he forgets'],
        ['Ayesha', 'Ayesha noticed that the class fish tank was getting cloudy. She read a book about caring for fish, tested the water with a kit, and showed the class how to change part of the water every Friday.', 'curious and responsible', ['uninterested and careless', 'worried and confused', 'curious but careless'], 'Ayesha notices a problem, learns about it, and takes care of the tank every week'],
        ['Diego', 'When Diego\'s friend Ana broke her leg, Diego carried her books from class to class. He brought her the homework every afternoon and sat with her at recess all week instead of playing ball.', 'kind and loyal', ['unkind and disloyal', 'sad and bored', 'loyal but unkind'], 'Diego carries Ana\'s books, brings her homework, and gives up recess games to stay with her'],
        ['Kwame', 'When Kwame lost the class election, he shook the winner\'s hand and said, "Congratulations — you\'ll do great." Then he offered to help her plan the class party.', 'a good sport and helpful', ['a poor sport and unhelpful', 'disappointed and jealous', 'helpful but a poor sport'], 'Kwame congratulates the winner and offers to help her'],
        ['Simone', 'Simone tried to bake bread five times. The first loaf was flat, the second was burned, and the third was raw in the middle. She read the recipe again, changed one thing each time, and on the fifth try the bread came out golden.', 'determined and patient', ['quick to quit and impatient', 'frustrated and tired', 'determined but impatient'], 'Simone keeps trying, changing one thing at a time, until the bread works'],
        ['Mr. Dunn', 'Mr. Dunn, the crossing guard, knows every child\'s name. He stands on the corner in rain, snow, and heat, and he has not missed a single school morning in twelve years.', 'dependable and friendly', ['unreliable and unfriendly', 'cold and wet', 'friendly but unreliable'], 'Mr. Dunn learns every name and has not missed a morning in twelve years'],
        ['Kenzie', 'Kenzie told her friend she loved her new haircut, then laughed about it behind her back. She promised to keep another friend\'s secret and told the whole lunch table the same day.', 'dishonest and untrustworthy', ['honest and trustworthy', 'silly and excited', 'friendly but untrustworthy'], 'Kenzie says one thing to her friend\'s face and another behind her back, and she breaks a promise'],
        ['Arjun', 'Arjun always takes the smallest cookie, lets his little brother pick the TV show, and gives his seat on the bus to older riders.', 'unselfish and considerate', ['selfish and inconsiderate', 'happy and relaxed', 'unselfish but rude'], 'Arjun puts other people first again and again'],
        ['Bea', 'Bea drew a fifty-page comic book about a superhero she made up. She also invented a secret alphabet so she and her friends could pass coded notes.', 'imaginative and inventive', ['dull and unimaginative', 'bored and restless', 'inventive but dull'], 'Bea makes up her own superhero and invents a secret alphabet'],
        ['Felipe', 'Felipe always reads the instructions before he builds a model. He sorts every piece by size, checks the picture after each step, and never rushes, even when his friends finish first.', 'careful and patient', ['careless and impatient', 'bored and sleepy', 'patient but careless'], 'Felipe reads directions, sorts the pieces, checks each step, and never rushes'],
        ['Gloria', 'Gloria laughed at a classmate who tripped, rolled her eyes when the teacher was talking, and pushed ahead of everyone in the lunch line.', 'rude and unkind', ['polite and kind', 'embarrassed and annoyed', 'unkind but polite'], 'Gloria laughs at a classmate, rolls her eyes at the teacher, and pushes ahead in line'],
        ['Yusuf', 'Yusuf heard that the animal shelter needed blankets. He knocked on every door on his street to ask for old towels and blankets, loaded them into his wagon, and pulled the heavy wagon six blocks to the shelter.', 'caring and hardworking', ['uncaring and lazy', 'tired and proud', 'caring but lazy'], 'Yusuf collects blankets from his whole street and hauls them six blocks to help the animals'],
        ['Ingrid', 'Ingrid saw that the class turtle looked sick before anyone else did. She noticed that its eyes were puffy and that it had stopped eating, and she told the teacher right away.', 'observant and caring', ['unobservant and uncaring', 'worried and nervous', 'caring but unobservant'], 'Ingrid notices small signs no one else sees and gets help for the turtle'],
        ['Paulo', 'Paulo said he would clean his room "in five minutes." Five minutes turned into two hours. He said he would start his book report "tomorrow," and he said the same thing every day for a week.', 'lazy and always putting things off', ['hardworking and quick to get started', 'sleepy and bored', 'hardworking but always putting things off'], 'Paulo keeps putting off his chores and his report'],
        ['Chloe', 'Chloe saw a little girl crying because her balloon had floated away. Chloe untied her own balloon from her wrist and gave it to the girl. Then she made funny faces until the girl laughed.', 'kind and generous', ['unkind and selfish', 'sad and lonely', 'generous but unkind'], 'Chloe gives away her own balloon and cheers the little girl up'],
        ['Dmitri', 'Dmitri always wants to try something new. He has tried rock climbing, ice skating, and archery, and last summer he signed up for a sailing class even though he had never been on a boat.', 'adventurous and bold', ['timid and cautious', 'excited and thrilled', 'adventurous but timid'], 'Dmitri keeps trying new and challenging activities'],
        ['Keisha', 'Whenever her friends argue, Keisha listens to both sides and helps them find a fair answer. When teams are picked at recess, she makes sure nobody is left out.', 'fair and a peacemaker', ['unfair and a troublemaker', 'relieved and glad', 'fair but a troublemaker'], 'Keisha settles arguments fairly and makes sure everyone is included'],
        ['Rowan', 'Rowan scored a goal and shouted, "I\'m the best player on this field!" He told everyone he could beat the high school team. When the coach gave him advice, he said he didn\'t need it.', 'boastful and overconfident', ['humble and modest', 'happy and excited', 'humble but overconfident'], 'Rowan brags about himself and says he doesn\'t need advice'],
        ['Grandpa Joe', 'Grandpa Joe taught Ella to ride a bike. Every time she fell, he helped her up and said, "Try again." She fell eleven times, and each time he smiled and held the seat again.', 'patient and encouraging', ['impatient and discouraging', 'tired and sore', 'encouraging but impatient'], 'Grandpa Joe helps Ella up eleven times and keeps cheering her on'],
        ['Tomás', 'Tomás spilled paint on his friend\'s drawing. Instead of hiding it, he told her right away, said he was sorry, and stayed in at recess to help her make a new one.', 'honest and thoughtful', ['dishonest and thoughtless', 'embarrassed and sorry', 'thoughtful but dishonest'], 'Tomás admits the spill right away and gives up recess to help fix it'],
    ];

    // ── Problem and solution: {p: paragraph, prob: [right, wrong…], sol: [right, wrong…]} ──
    const PS = [
        { p: 'Ella\'s kite got stuck high in an oak tree at the park. She jumped and jumped but couldn\'t reach it. Then she remembered that the park worker kept a tall ladder in the shed. She asked politely, and the worker climbed up and set the kite free.',
            prob: ['Ella\'s kite is stuck high in a tree.', 'Ella cannot find the park.', 'The park worker loses his ladder.', 'Ella\'s kite will not fly.'],
            sol: ['She asks the park worker, who uses a tall ladder to get the kite down.', 'She jumps high enough to grab it.', 'She buys a new kite.', 'The wind blows the kite free.'] },
        { p: 'The class hamster, Nibbles, escaped from his cage on Friday afternoon. Jada and Will searched under every desk. Then Jada had an idea. She put a few sunflower seeds in the middle of the floor, and they sat very still. Ten minutes later, Nibbles crept out from behind the bookshelf to eat, and Will scooped him up.',
            prob: ['The class hamster escapes from his cage.', 'Nibbles will not eat his sunflower seeds.', 'Jada and Will cannot find their desks.', 'The bookshelf falls over.'],
            sol: ['They use sunflower seeds to lure Nibbles out, and Will catches him.', 'Their teacher buys a new hamster.', 'They find Nibbles under a desk right away.', 'Nibbles walks back into his cage by himself.'] },
        { p: 'Sam\'s family wanted to watch a movie together, but everyone wanted a different one. Dad wanted a comedy, Mia wanted a cartoon, and Sam wanted a space adventure. Finally, Mom wrote each choice on a slip of paper, put the slips in a hat, and let the baby pick one.',
            prob: ['The family cannot agree on which movie to watch.', 'The TV is broken.', 'The baby will not go to sleep.', 'Mom does not like movies.'],
            sol: ['Mom puts the choices in a hat and lets the baby pick one.', 'Dad chooses the movie for everyone.', 'They watch all three movies.', 'They decide not to watch a movie.'] },
        { p: 'Luca wanted to buy a new soccer ball, but it cost twenty dollars and he only had five. For the next month, he walked the neighbors\' dogs and watered their plants. By the end of the month, he had enough for the ball and three dollars left over.',
            prob: ['Luca does not have enough money for a soccer ball.', 'Luca\'s neighbors need someone to walk their dogs.', 'Luca\'s soccer ball is flat.', 'The store has no soccer balls.'],
            sol: ['He earns money by walking dogs and watering plants.', 'His parents buy him the ball.', 'He borrows a ball from a friend.', 'He finds twenty dollars on the sidewalk.'] },
        { p: 'On the morning of the class picnic, it started to pour. The children\'s faces fell. Then Mr. Cole pushed the desks against the walls, spread blankets on the classroom floor, and played a recording of birds singing. "Welcome to the indoor picnic!" he said.',
            prob: ['Rain spoils the plan for an outdoor picnic.', 'Mr. Cole forgets the picnic food.', 'The children do not like birds.', 'The classroom has no blankets.'],
            sol: ['Mr. Cole holds the picnic inside the classroom.', 'They wait in the rain until it stops.', 'They cancel the picnic.', 'They move the picnic to the next week.'] },
        { p: 'Grace\'s grandmother uses a wheelchair, and she was coming to visit. But there were three steep steps up to Grace\'s front door. Grace and her dad borrowed wood from a neighbor and spent the weekend building a ramp. When Grandma arrived, she rolled right up to the door.',
            prob: ['Grace\'s grandmother cannot get up the steps to the front door.', 'Grace\'s neighbor needs some wood.', 'Grandma\'s wheelchair is broken.', 'Grace forgets that Grandma is coming.'],
            sol: ['Grace and her dad build a ramp.', 'They visit Grandma at her house instead.', 'The neighbor carries Grandma up the steps.', 'They buy a new front door.'] },
        { p: 'Every night, Owen\'s little brother Max woke up scared because his room was too dark. Owen took his own glow-in-the-dark stars and stuck them all over Max\'s ceiling. That night, Max fell asleep looking at his "sky" and didn\'t wake up once.',
            prob: ['Max keeps waking up scared because his room is too dark.', 'Owen has too many glow-in-the-dark stars.', 'Max wants to sleep in Owen\'s room.', 'The ceiling in Max\'s room is broken.'],
            sol: ['Owen sticks glow-in-the-dark stars on Max\'s ceiling.', 'Max moves into Owen\'s room.', 'Their parents leave the big light on all night.', 'Max stays awake all night.'] },
        { p: 'The carrots in the school garden kept disappearing, and the students found rabbit tracks in the dirt. The class voted to build a low fence of chicken wire around the garden. After that, the carrots grew safely, and the rabbits nibbled clover in the field instead.',
            prob: ['Rabbits are eating the carrots in the school garden.', 'The carrots will not grow.', 'The students cannot agree on a vote.', 'The rabbits have nothing to eat.'],
            sol: ['The class builds a chicken-wire fence around the garden.', 'The class stops growing carrots.', 'The students catch all the rabbits.', 'The students plant clover in the garden.'] },
        { p: 'Fatima was supposed to give a report on volcanoes, but she lost her note cards on the bus. Her stomach dropped. Then she remembered she had typed all her notes on the family computer the night before. She printed a new copy before school started.',
            prob: ['Fatima loses the note cards for her report.', 'Fatima does not know anything about volcanoes.', 'Fatima misses the bus.', 'The family computer is broken.'],
            sol: ['She prints a new copy of the notes she had typed.', 'Her teacher lets her skip the report.', 'She finds the cards on the bus.', 'She gives a report on a different topic.'] },
        { p: 'Ivan and Leo both wanted to be line leader every day, and they argued about it every single morning. Finally, their teacher made a chart that gave each of them different days to lead. After that, the arguing stopped.',
            prob: ['Two friends argue about who gets to be line leader.', 'Nobody wants to be line leader.', 'The teacher loses the class chart.', 'Ivan and Leo are always late to school.'],
            sol: ['Their teacher makes a chart so they take turns.', 'The teacher picks a different student to be leader.', 'Ivan and Leo stop being friends.', 'They both lead the line at the same time.'] },
        { p: 'Tia\'s bike chain fell off halfway home from school, and she didn\'t have any tools. Then she remembered watching her uncle fix a chain. She flipped the bike upside down, hooked the chain back over the gear, and turned the pedal slowly until it slipped into place.',
            prob: ['Tia\'s bike chain falls off on the way home.', 'Tia gets lost on the way home from school.', 'Tia\'s uncle needs help fixing his bike.', 'Tia\'s bike has a flat tire.'],
            sol: ['She remembers how her uncle did it and puts the chain back on herself.', 'Her uncle comes to fix the bike.', 'She leaves the bike and walks home.', 'She borrows a friend\'s tools.'] },
        { p: 'The fourth graders wanted to raise money for new library books, but the school had already had a bake sale that year. Paolo suggested a read-a-thon: families would give ten cents for every page the students read. The class read 9,000 pages and raised $900.',
            prob: ['The class needs a new way to raise money for library books.', 'The fourth graders do not like to read.', 'The bake sale runs out of cookies.', 'The library has too many books.'],
            sol: ['They hold a read-a-thon, and families give money for each page read.', 'They have another bake sale.', 'The principal buys the books.', 'They borrow books from another school.'] },
        { p: 'Pickles, the new puppy, chewed up three of Dad\'s shoes in one week. Anya bought a chew toy with her own money and taught Pickles to "drop it" whenever he picked up a shoe. Within two weeks, Pickles chewed only his toy.',
            prob: ['The new puppy keeps chewing Dad\'s shoes.', 'Anya does not have enough money for a puppy.', 'Pickles will not play with his toy.', 'Dad wants new shoes.'],
            sol: ['Anya gets a chew toy and trains Pickles to drop shoes.', 'Dad hides his shoes on a high shelf.', 'The family gives Pickles away.', 'Dad stops wearing shoes at home.'] },
        { p: 'Jonah\'s family was hiking back to their campsite when their flashlight batteries died. It was getting dark, and they couldn\'t see the trail. Jonah remembered the glow sticks in his backpack from his cousin\'s party. He cracked them, and their green light lit the path all the way back to the tent.',
            prob: ['Their flashlight dies, and they cannot see the trail in the dark.', 'Jonah forgets his backpack at the campsite.', 'The family\'s tent blows away.', 'Jonah\'s cousin is having a party.'],
            sol: ['Jonah uses glow sticks from his backpack to light the trail.', 'They wait for morning to walk back.', 'A park ranger brings new batteries.', 'They follow the sound of a stream.'] },
        { p: 'Mila\'s class was putting on a puppet show for the kindergarten, but the wooden puppet theater was too heavy to carry down the hall. Mila suggested making a lighter one. The class cut a window in a giant cardboard box, painted red curtains around it, and carried it to the kindergarten room with one hand each.',
            prob: ['The puppet theater is too heavy to carry to the kindergarten room.', 'The kindergartners do not like puppets.', 'Mila loses her puppet.', 'The class runs out of paint.'],
            sol: ['The class makes a lighter theater out of a cardboard box.', 'The kindergartners come to their room instead.', 'They cancel the puppet show.', 'A teacher carries the heavy theater for them.'] },
        { p: 'A mother duck and her six ducklings were trying to cross the busy road in front of the school, but the cars kept zooming by. Mrs. Fox, the crossing guard, stepped into the road and held up her STOP sign. The cars stopped, and the ducks waddled safely across to the pond.',
            prob: ['A duck family cannot cross a busy road.', 'The ducklings are lost inside the school.', 'Mrs. Fox loses her STOP sign.', 'The pond has dried up.'],
            sol: ['The crossing guard stops the cars so the ducks can cross.', 'The students carry the ducklings across.', 'The ducks fly over the road.', 'The cars drive around the ducks.'] },
        { p: 'Rahul kept mixing up the spellings of <i>their</i>, <i>there</i>, and <i>they\'re</i>. His sister made him three picture cards: a family for <i>their</i>, a map pin for <i>there</i>, and two friends talking for <i>they\'re</i>. After a week of practice with the cards, Rahul spelled all three correctly on his test.',
            prob: ['Rahul keeps mixing up three words that sound the same.', 'Rahul loses his spelling cards.', 'Rahul\'s sister cannot spell.', 'Rahul forgets to study for a math test.'],
            sol: ['His sister makes picture cards, and he practices with them.', 'His teacher takes the words off the test.', 'He looks the words up during the test.', 'He stops using those words.'] },
        { p: 'Every time Jada built a sandcastle near the water, the waves washed it away. Then her uncle showed her how to dig a deep moat around the castle and pile a thick wall of wet sand on the side facing the sea. Her next castle lasted all afternoon.',
            prob: ['The waves keep washing away Jada\'s sandcastles.', 'Jada cannot find a shovel.', 'The beach is too crowded.', 'Jada\'s uncle knocks over her castle.'],
            sol: ['Her uncle shows her how to protect the castle with a moat and a wall.', 'She builds the castle at home instead.', 'She builds a castle out of rocks.', 'She gives up on sandcastles.'] },
        { p: 'The water fountain at Leon\'s school had been broken for weeks, and kids were thirsty after recess. Leon wrote a letter to the principal explaining the problem, and his whole class signed it. The next week, a plumber came and fixed the fountain.',
            prob: ['The school water fountain is broken.', 'Leon does not know how to write a letter.', 'The principal is away on vacation.', 'Recess is too short.'],
            sol: ['Leon writes a letter to the principal, and a plumber fixes the fountain.', 'The kids bring water bottles every day.', 'Leon fixes the fountain himself.', 'The principal cancels recess.'] },
        { p: 'Ava wanted to read the newest dragon book, but the library had a waiting list of twenty kids. Ava asked her teacher if the class could hold a book swap. Everyone brought a book they had finished, and Ava traded her mystery book for her friend Ben\'s copy of the dragon book.',
            prob: ['Ava cannot get the dragon book because of a long waiting list.', 'Ava does not like dragon books.', 'The library is closed for the summer.', 'Ben loses his dragon book.'],
            sol: ['The class holds a book swap, and she trades for Ben\'s copy.', 'She waits until her turn on the list.', 'She buys the book at a store.', 'The librarian orders twenty more copies.'] },
        { p: 'After a rainstorm, the Garcia family\'s car got stuck in the mud on a country road. The back wheels just spun and sprayed mud everywhere. Mateo remembered reading that tires need something rough to grip. The family tucked the car\'s floor mats under the back wheels, and the car rolled out on the first try.',
            prob: ['Their car is stuck in the mud.', 'The family is lost on a country road.', 'The car has a flat tire.', 'It will not stop raining.'],
            sol: ['They put the floor mats under the wheels so the tires can grip.', 'They call a tow truck.', 'They wait for the mud to dry.', 'They lift the car out by hand.'] },
        { p: 'Ms. Brooks\'s class was so noisy during reading time that nobody could think. The students voted to make a "quiet corner" with pillows and a sign that said SHHH — READING. Anyone who wanted silence could read there, and everyone at the tables agreed to use whisper voices.',
            prob: ['The classroom is too noisy during reading time.', 'The class has no books to read.', 'Ms. Brooks loses her voice.', 'There are not enough pillows.'],
            sol: ['The class makes a quiet corner and agrees to whisper at the tables.', 'Ms. Brooks cancels reading time.', 'The students read in the hallway.', 'Everyone reads at home instead.'] },
        { p: 'Noor\'s grandmother lived far away in Egypt, and Noor missed her. Phone calls were hard because Grandma could not hear well. So Noor and her dad set up a video call every Sunday. When Grandma could not hear a word, Noor held up a sign with the word written in big letters.',
            prob: ['Noor misses her grandmother, who lives far away and cannot hear well on the phone.', 'Noor\'s dad forgets Grandma\'s birthday.', 'Noor cannot write big letters.', 'Grandma wants to move to a new city.'],
            sol: ['They set up video calls, and Noor holds up signs with big words.', 'Grandma moves in with Noor\'s family.', 'Noor stops calling Grandma.', 'Noor shouts into the phone.'] },
        { p: 'Two weeks before the Halloween parade, Lucas still had no costume, and he didn\'t want to spend money on one. He looked in the recycling bin. He covered a big box with foil, cut holes for his arms, and glued on bottle caps for buttons. He marched in the parade as a robot.',
            prob: ['Lucas has no costume for the parade.', 'The parade is canceled.', 'Lucas is afraid of robots.', 'The recycling bin is empty.'],
            sol: ['He builds a robot costume out of things from the recycling bin.', 'He buys a new costume at the store.', 'He borrows his sister\'s costume.', 'He skips the parade.'] },
        { p: 'Squirrels kept emptying the bird feeder outside Kim\'s window before any birds could eat. Kim hung the feeder from a long wire between two trees and slid empty plastic bottles onto the wire on both sides. The bottles spun whenever a squirrel stepped on them, so the squirrels slipped off, and the chickadees came back.',
            prob: ['Squirrels keep eating all the birdseed.', 'The birds do not like the seeds.', 'Kim\'s window is broken.', 'The trees are too far apart.'],
            sol: ['Kim hangs the feeder on a wire with spinning bottles that squirrels cannot cross.', 'Kim stops putting out birdseed.', 'Kim buys a bigger bag of seed.', 'Kim chases the squirrels away every morning.'] },
    ];

    // ── Which story element? Eight mini-stories, one sentence for each element. ──
    const PARTS = ['Character', 'Setting', 'Problem', 'Solution'];
    const PART_WHY = {
        Character: 'It tells <b>who</b> someone in the story is and what they are like.',
        Setting: 'It tells <b>where and when</b> the story happens.',
        Problem: 'It tells the <b>trouble</b> a character has to solve.',
        Solution: 'It tells <b>how the trouble gets fixed</b>.',
    };
    const STORY_SENT = [
        ['Nell was the lighthouse keeper\'s daughter, a sharp-eyed girl who never left a job half done.','The old lighthouse stood on a foggy island off the coast on a cold autumn night.', 'During the storm, the lighthouse lamp went dark, and a fishing boat was heading straight for the rocks.', 'Nell lined up every lantern in the house along the tower window, and the boat turned safely away.'],
        ['Pablo was the smallest kid in fifth grade, but he was the fastest thinker in the school.', 'It was a steamy summer afternoon at Camp Bluebird, deep in the North Carolina woods.', 'On the last day of camp, the canoe carrying everyone\'s lunches drifted away down the river.', 'Pablo tied two jump ropes together, lassoed the canoe, and pulled it back to shore.'],
        ['Ms. Huang, the school librarian, wore glasses on a beaded chain and knew where every single book belonged.', 'The library was quiet early on Monday morning, with sunlight falling across the empty tables.', 'Someone had mixed up every book on every shelf, and the book fair started in one hour.', 'The whole fourth grade formed teams, sorted the books by letter, and finished with five minutes to spare.'],
        ['Rocket was a scruffy brown dog with one floppy ear who loved chasing squirrels.', 'The city park was crowded with Saturday picnics and bright kites.', 'Rocket\'s leash slipped out of Ava\'s hand, and he dashed after a squirrel and disappeared.', 'Ava squeaked Rocket\'s favorite toy, and he came bounding back through the bushes.'],
        ['Kofi loved building things and always carried a tiny screwdriver in his pocket.', 'The science contest was held in the crowded school gym on a rainy Thursday evening.', 'The robot Kofi built for the contest stopped working an hour before the judging.', 'Kofi found a loose wire, tightened it with his tiny screwdriver, and the robot rolled across the stage.'],
        ['Princess Ama was clever and kind, and she cared more about books than crowns.', 'The kingdom sat high in the snowy mountains, a long, long time ago.', 'An avalanche of ice slid down the mountain and blocked the only road to the valley.', 'Ama read in an old book that salt melts ice, so the villagers spread salt until the road was clear.'],
        ['Benji the class hamster was round, fluffy, and always hungry.', 'Room 12 sat empty during winter break, with snow piled on the windowsill.', 'Benji\'s water bottle was almost empty, and nobody would be back for two days.', 'Mr. Gray, the custodian, noticed during his rounds and filled the bottle to the top.'],
        ['Lucia was a quiet third grader who sang beautifully, but only when she thought nobody was listening.', 'The talent show was held in the school auditorium on a Friday night in spring.', 'The singer who was supposed to close the show got sick, and the show had an empty spot.', 'Lucia\'s friends cheered her on, and she filled the empty spot with a song that brought the audience to its feet.'],
        ['Abuela Carmen was a famous cook who could make a feast out of almost nothing.', 'Her tiny restaurant sat on a busy corner in Chicago on a cold Saturday night.', 'Halfway through dinner, the power went out, and the stove went cold with forty hungry customers waiting.', 'Abuela lit candles and served salads and sandwiches by candlelight, and the customers called it the best dinner ever.'],
        ['Toby was a curious robot with squeaky wheels and a blinking blue light for a nose.', 'The space station circled high above Earth in the year 2150.', 'A tiny space rock cracked the greenhouse window, and the plants inside began to wilt.', 'Toby sealed the crack with a quick-drying patch from his toolbox, and by morning the plants had perked up.'],
        ['Marisol was a quiet fourth grader who loved bugs more than anything.', 'The field trip was at Green Valley Nature Center on a muggy June morning.', 'Marisol\'s group took a wrong turn on the trail and could not find the meeting spot.', 'Marisol remembered that the trail signs had butterflies on them, and she led the group back by following the butterfly signs.'],
        ['Mr. Finch was a retired mail carrier who knew every dog on Maple Street by name.', 'Maple Street was quiet and foggy on a Sunday morning in October.', 'Mrs. Ortega\'s beagle, Waffles, slipped out of his collar and ran off down the street.', 'Mr. Finch whistled the tune he had always whistled on his mail route, and Waffles trotted straight back to him.'],
        ['Hana was a hardworking young swimmer who practiced every morning before school.', 'The big swim meet was held at the city pool on a windy Saturday in July.', 'Right before her race, the strap on Hana\'s goggles snapped.', 'Her teammate Jo lent Hana her spare goggles, and Hana swam her fastest race ever.'],
        ['Sir Percy was a young knight who was much better at baking than at fighting.', 'The castle stood beside a dark forest in a kingdom long ago.', 'A grumpy giant sat down on the castle bridge and would not let anyone cross.', 'Sir Percy offered the giant a warm blueberry pie, and the happy giant stepped aside.'],
    ];

    // ── Which sentence is the evidence? [name, [s1..s4], [[trait, index], [trait, index]]] ──
    const EVID = [
        ['Nora', ['Nora lives in an apartment above her family\'s bakery.', 'When the fire alarm rang at school, Nora calmly led the younger kids outside, even though her own hands were shaking.', 'Her favorite food is blueberry muffins.', 'Every Sunday, she brings leftover bread to her elderly neighbors.'], [['brave', 1], ['generous', 3]]],
        ['Tyler', ['Tyler has a red bike with a squeaky bell.', 'He fixed the chain on his friend\'s bike without being asked.', 'When he found a twenty-dollar bill in the hallway, he turned it in to the office right away.', 'His favorite subject is math.'], [['helpful', 1], ['honest', 2]]],
        ['Mina', ['Mina practiced her free throws every day after school for a whole month.', 'Mina\'s older sister is in high school.', 'When a new girl dropped her lunch tray, Mina helped her pick everything up and shared her own sandwich.', 'The gym smelled like floor wax.'], [['hardworking', 0], ['kind', 2]]],
        ['Ray', ['Ray\'s dad drives a delivery truck.', 'Ray told his friends that he could beat anyone in the school at chess, even the teachers.', 'He wears a lucky blue cap to every chess club meeting.', 'When he lost a game, he blamed the noise in the room and refused to shake hands.'], [['boastful', 1], ['a poor sport', 3]]],
        ['Keiko', ['Keiko keeps a notebook of every bird she has seen and looks up each new one to learn more about it.', 'Her house is near a big lake.', 'Keiko once waited in the cold for three hours to see a snowy owl, and she never complained once.', 'Her brother thinks birds are boring.'], [['curious', 0], ['patient', 2]]],
        ['Darius', ['Darius likes to eat spaghetti on Fridays.', 'He promised to walk his neighbor\'s dog every day for a week, and he did it, even when it rained.', 'When his little brother was afraid of the dark, Darius sat with him until he fell asleep.', 'Darius has a blue backpack.'], [['responsible', 1], ['caring', 2]]],
        ['Ella', ['Ella cuts in front of others in the lunch line because she hates to wait.', 'She has a pet turtle named Sheldon.', 'Ella leaves paint, glue, and paper scraps all over the art table every day.', 'Her class is studying the ocean.'], [['impatient', 0], ['messy', 2]]],
        ['Sofia', ['Sofia figured out how to fix the wobbly classroom table by folding a piece of cardboard under one leg.', 'Sofia\'s family moved here from Peru two years ago.', 'When her team lost the spelling bee, she congratulated the winners with a big smile.', 'She rides the bus to school.'], [['clever', 0], ['a good sport', 2]]],
        ['Jamal', ['Jamal reads a new chapter book every week.', 'He stood up to a bigger kid who was teasing his friend.', 'Jamal\'s favorite color is green.', 'He always tells the truth, even when it gets him in trouble.'], [['brave', 1], ['honest', 3]]],
        ['Grandma Bea', ['Grandma Bea knits warm hats for every new baby at the hospital, for free.', 'She lives in a yellow house by the river.', 'She has helped Lily practice the same piano song fifty times without ever getting upset.', 'Her cat is named Muffin.'], [['generous', 0], ['patient', 2]]],
        ['Leon', ['Leon finished his science project two weeks early and labeled every part neatly.', 'Leon has three older sisters.', 'He tried out for the soccer team three times before he made it, and he never gave up.', 'The tryouts were held in March.'], [['organized', 0], ['determined', 2]]],
        ['Maddie', ['Maddie has two goldfish named Salt and Pepper.', 'When her friend forgot his lunch, Maddie split her sandwich and her apple with him.', 'Maddie\'s school is three blocks from her house.', 'She spent every recess for a month learning to jump rope backward, and she did not stop until she could do it.'], [['generous', 1], ['determined', 3]]],
        ['Caleb', ['Caleb turned an old milk jug, two sticks, and some string into a bird feeder that looks like a little house.', 'He is in the fourth grade.', 'When the teacher stepped out of the room, Caleb kept working quietly on his assignment.', 'Caleb\'s favorite season is summer.'], [['creative', 0], ['responsible', 2]]],
        ['Aunt Lucy', ['Aunt Lucy drives a small green car.', 'She once drove through a snowstorm to bring soup and medicine to a sick neighbor.', 'Aunt Lucy grew up in Ohio.', 'She tells such silly stories at dinner that everyone laughs until they cry.'], [['caring', 1], ['funny', 3]]],
        ['Oliver', ['Oliver always brags that his drawings are better than everyone else\'s.', 'Oliver\'s family has a dog named Scout.', 'He keeps calling out jokes while the teacher is talking, even after she asks him to stop.', 'Oliver takes the bus to school.'], [['boastful', 0], ['disrespectful', 2]]],
        ['Hana', ['Hana spotted a tiny crack in the class fish tank before anyone else saw it.', 'She has a little brother named Ken.', 'Hana told her teacher that she had broken the pencil sharpener, even though nobody saw her do it.', 'Her favorite food is ramen.'], [['observant', 0], ['honest', 2]]],
        ['Zack', ['Zack sings in the school choir.', 'He keeps his baseball cards sorted by team in a binder with labeled pages.', 'Zack lives next to a park.', 'When a classmate fell off the monkey bars, Zack ran to get the nurse right away.'], [['organized', 1], ['helpful', 3]]],
        ['Mrs. Ramos', ['Mrs. Ramos teaches third grade.', 'She stays after school every day to help any student who is stuck on math.', 'She has a garden full of tomatoes.', 'Every morning she greets each student at the door with a big smile and a joke.'], [['dedicated', 1], ['cheerful', 3]]],
        ['Ty', ['Ty lives in a tall apartment building.', 'Ty tried out for the school play, even though he had never acted before and his voice shook at the audition.', 'He has a red scooter.', 'Ty always finishes his chores before he plays, without anyone reminding him.'], [['brave', 1], ['responsible', 3]]],
    ];
    const EVID_ITEMS = [];
    for (const [name, ss, pairs] of EVID) for (const [trait, k] of pairs) EVID_ITEMS.push({ name, ss, trait, k });

    // ── How does the character change? [name, paragraph, right, [reversed, unrelated], he/she] ──
    const CHG = [
        ['Wes', 'At the start of the year, Wes hated reading. He hid comic books inside his reading folder and groaned at library time. Then Ms. Ford handed him a book about a boy who trained a wolf. Wes read it in two days and asked for the next one. By spring, he had read fourteen books and was recommending them to his friends.', 'He goes from hating reading to loving it.', ['He goes from loving reading to hating it.', 'He goes from shy to bossy.']],
        ['Amy', 'Amy was terrified of the deep end of the pool. For weeks, she stayed on the steps while her friends swam. Her swim teacher helped her practice floating, then kicking, then putting her face in the water. On the last day of lessons, Amy jumped off the diving board and came up laughing.', 'She goes from being afraid of deep water to swimming in it with confidence.', ['She goes from loving the deep end to being afraid of it.', 'She goes from friendly to rude.']],
        ['Hugo', 'Hugo always wanted to win, and when he lost a game, he quit and went home. One summer, his grandmother taught him checkers and beat him ten times in a row. Each time she said, "Good game. Want to try again?" Hugo kept playing. Now when he loses, he shakes hands and asks for a rematch.', 'He goes from being a sore loser to being a good sport.', ['He goes from being a good sport to being a sore loser.', 'He goes from loving checkers to hating games.']],
        ['Tess', 'Tess never let anyone touch her new art markers. "They\'re mine," she said. Then Tess forgot her markers at home on poster day, and Kai shared his with her without a word. The next day, Tess put her markers in the middle of the table. "Anybody can use these," she said.', 'She goes from refusing to share to sharing with everyone.', ['She goes from sharing to refusing to share.', 'She goes from loving art to quitting art.']],
        ['Jamie', 'On his first day at a new school, Jamie barely spoke. He ate lunch alone and kept his eyes on his tray. In the second week, a girl named Rosa asked him to be her partner for a science project. By the end of the month, Jamie was laughing at the lunch table with Rosa and three other friends.', 'He goes from lonely and quiet to happy with new friends.', ['He goes from having many friends to eating lunch alone.', 'He goes from hating science to loving it.']],
        ['Mr. Pratt', 'Mr. Pratt yelled whenever a ball rolled into his yard, and the kids on Elm Street called him "Mr. Grumpy." Then one winter, when he hurt his back, the kids shoveled his sidewalk every time it snowed. In the spring, Mr. Pratt built them a little free library box and filled it with books from his own shelves.', 'He goes from grumpy toward the kids to friendly and generous.', ['He goes from friendly to grumpy toward the kids.', 'He goes from loving books to throwing them away.']],
        ['Lena', 'Lena planted sunflower seeds and dug them up the next morning to see if they had grown. Her grandma explained that seeds need time. Lena planted new seeds and watered them every day for weeks without digging. When the first green shoot appeared, she clapped and said she was glad she had waited.', 'She goes from impatient to patient.', ['She goes from patient to impatient.', 'She goes from loving flowers to disliking them.']],
        ['Cole', 'Cole kept forgetting to feed his goldfish, Bubbles. One morning, Bubbles was floating slowly and barely moving. Cole felt awful. He made a chart, set an alarm on his clock, and never missed a feeding again. Bubbles is now the liveliest fish on the block.', 'He goes from forgetful to responsible about caring for his fish.', ['He goes from responsible to forgetful about his fish.', 'He goes from liking fish to wanting a dog.']],
        ['Gina', 'Gina bragged so much about her drawings that her classmates rolled their eyes. Then she entered an art contest and didn\'t win. At the show, she looked closely at the winning painting and asked the artist, a quiet boy named Sam, how he mixed his colors. Now Gina and Sam paint together, and Gina asks for advice instead of bragging.', 'She goes from boastful to humble and willing to learn.', ['She goes from humble to boastful.', 'She goes from loving art to giving it up.']],
        ['Ming', 'Ming would eat only plain noodles. At a friend\'s house, the family served a spicy stew, and Ming politely tried one bite. To his surprise, he loved it. Since then, Ming has tried sushi, tacos, and curry, and he keeps a list of new foods he wants to taste.', 'He goes from a picky eater to someone who enjoys trying new foods.', ['He goes from trying new foods to eating only plain noodles.', 'He goes from polite to rude.']],
        ['Ruby', 'Ruby hated it when her little brother Leo followed her and her friends everywhere. One day, Leo found Ruby\'s lost bracelet in the sandbox after everyone else had given up looking. Ruby gave him a big hug. Now she saves him a spot whenever her friends play.', 'She goes from being annoyed by her brother to including him.', ['She goes from including her brother to being annoyed by him.', 'She goes from careful to careless with her things.']],
        ['Omar', 'Whenever a math problem looked hard, Omar put down his pencil and said, "I can\'t." His teacher showed him how to break a problem into small steps. Omar tried it on one hard problem, then another. Now, when he gets stuck, he says, "I can\'t do it YET," and keeps working.', 'He goes from giving up quickly to sticking with hard problems.', ['He goes from sticking with hard problems to giving up quickly.', 'He goes from loving reading to loving math.']],
        ['Hazel', 'Hazel used to cross the street whenever she saw a dog. Then her aunt adopted a calm old dog named Pudding. Hazel watched Pudding for a whole visit before she touched his soft ear. By summer, she was begging to take Pudding for walks.', 'She goes from being afraid of dogs to enjoying time with one.', ['She goes from loving dogs to being afraid of them.', 'She goes from shy to bossy.']],
        ['Bo', 'In every group project, Bo did all the talking and gave everyone orders. His group got a low grade because no one else\'s ideas were used. On the next project, Bo made himself a rule: listen first, talk second. His group came up with a great idea together and earned the top grade.', 'He goes from bossy to a good listener.', ['He goes from a good listener to bossy.', 'He goes from hardworking to lazy.']],
        ['Nadia', 'Nadia\'s room was so messy she couldn\'t find her own shoes, and she was late for school three times in one week. That weekend, she sorted everything into labeled bins. Now she can find anything in ten seconds, and she hasn\'t been late since.', 'She goes from messy and late to organized and on time.', ['She goes from organized to messy.', 'She goes from friendly to unfriendly.']],
        ['Lin', 'Lin\'s voice shook whenever she had to speak in front of the class. She practiced her book report in front of her mirror, then her cat, then her whole family. On report day, she spoke loudly and clearly and even made the class laugh with a joke.', 'She goes from nervous about speaking to speaking with confidence.', ['She goes from confident to nervous about speaking.', 'She goes from loving cats to being afraid of them.']],
        ['Sam', 'When Sam\'s baseball broke a neighbor\'s window, he told the neighbor he didn\'t know who did it. That night, he couldn\'t sleep. The next morning, he knocked on the neighbor\'s door, told the truth, and offered to pay for the glass with his allowance.', 'He goes from hiding the truth to being honest.', ['He goes from being honest to hiding the truth.', 'He goes from loving baseball to quitting the team.']],
        ['Maya', 'Maya didn\'t want to visit her great-aunt because the house was "boring." On the visit, Aunt Rosa showed her old photos and told stories about growing up on a farm in Mexico. Maya asked so many questions that the afternoon flew by. Now she asks to visit every month.', 'She goes from thinking the visits are boring to looking forward to them.', ['She goes from looking forward to the visits to finding them boring.', 'She goes from loving farms to disliking them.']],
        ['Theo', 'Theo used to throw everything in the trash: cans, bottles, and paper. Then his class visited a landfill and saw a giant mountain of garbage. Theo set up recycling bins at home and labeled each one. Now he reminds his whole family to recycle.', 'He goes from throwing everything away to caring about recycling.', ['He goes from recycling to throwing everything away.', 'He goes from tidy to messy.']],
        ['Kira', 'Kira wanted to quit piano because practicing was hard. Then she heard her teacher play a beautiful song and asked how long it took to learn. "Years of practice," her teacher said. Kira went home and practiced for an hour. Piano is still hard, but now she practices every day.', 'She goes from wanting to quit piano to practicing every day.', ['She goes from practicing every day to quitting piano.', 'She goes from shy to boastful.']],
        ['Pia', 'Pia thought her new baby sister was noisy and boring. All the baby did was cry and sleep. Then one afternoon, the baby grabbed Pia\'s finger and gave her a big, gummy smile. Now Pia sings her a lullaby every night and calls herself "the best big sister in town."', 'She goes from not caring about her baby sister to loving her.', ['She goes from loving her baby sister to finding her boring.', 'She goes from noisy to quiet.']],
        ['Dante', 'Dante never cleaned up after himself in the art room. Then he was picked to be the art room helper for a week, and he spent every afternoon scrubbing paint off tables that other kids had left messy. After that week, Dante cleaned his own space every time and reminded his friends to do the same.', 'He goes from leaving messes to cleaning up and reminding others to clean up.', ['He goes from cleaning up to leaving messes.', 'He goes from loving art to hating it.']],
        ['Rina', 'Rina used to giggle when other kids made mistakes reading aloud. Then one day she stumbled over three hard words in a row, and someone giggled at her. Her cheeks burned. The next day, when a classmate got stuck on a word, Rina leaned over and whispered, "You\'ve got this."', 'She goes from laughing at others\' mistakes to encouraging them.', ['She goes from encouraging others to laughing at their mistakes.', 'She goes from loving books to refusing to read.']],
        ['Ezra', 'Ezra was sure he hated vegetables. Then his class planted a garden, and Ezra grew his own peas and carrots. He watered them every day and pulled the carrots out of the ground himself. Now he eats salad at lunch and brags about "his" carrots.', 'He goes from refusing vegetables to enjoying the ones he grows.', ['He goes from enjoying vegetables to refusing them.', 'He goes from shy to bossy.']],
        ['Noemi', 'Noemi never tried out for anything because she was afraid of not making it. Her best friend talked her into trying out for the choir. Noemi practiced every night, and she made it. After singing a solo at the spring concert, she signed up for the school play, too.', 'She goes from being afraid to try out to being eager to try new things.', ['She goes from being eager to try new things to being afraid to try out.', 'She goes from loud to quiet.']],
        ['Uncle Ray', 'Uncle Ray said computers were "a waste of time" and refused to touch one. Then his grandson showed him how to video-call his sister in Florida. Uncle Ray practiced every evening. Now he video-calls his sister every Sunday and even sends funny pictures to the whole family.', 'He goes from refusing to use computers to using them happily.', ['He goes from using computers happily to refusing to touch them.', 'He goes from friendly to grumpy.']],
        ['Kenny', 'Kenny always copied his friend\'s math homework on the bus. Then the teacher gave a surprise quiz, and Kenny didn\'t know how to do a single problem. That night, he asked his mom to help him with long division. The next week, he did all of his homework by himself.', 'He goes from copying homework to doing his own work.', ['He goes from doing his own work to copying homework.', 'He goes from loving the bus to walking to school.']],
        ['Selena', 'Selena never wanted to help in the kitchen. "Cooking is boring," she said. One night, her dad asked her to stir the soup while he answered the phone. She added a squeeze of lime, and everyone said it was the best soup ever. Now Selena plans and cooks a family dinner every Saturday.', 'She goes from thinking cooking is boring to loving to cook for her family.', ['She goes from loving to cook to thinking cooking is boring.', 'She goes from shy to outgoing.']],
        ['Marco', 'Marco never wore his bike helmet because he thought it looked silly. Then he hit a bump, flew off his bike, and scraped both elbows. The doctor told him a helmet protects your head in falls like that. Now Marco wears his helmet every single time he rides, and he even picked out a new one with lightning bolts.', 'He goes from refusing to wear a helmet to always wearing one.', ['He goes from always wearing a helmet to refusing to wear one.', 'He goes from loving bikes to quitting biking.']],
        ['Tanya', 'Tanya used to keep all her worries to herself, until they piled up like a mountain. One night, she was too nervous about a test to sleep, and her mom asked what was wrong. Talking about it made Tanya feel lighter. Now, when something worries her, she tells someone she trusts.', 'She goes from keeping her worries inside to talking about them.', ['She goes from talking about her worries to keeping them inside.', 'She goes from lazy to hardworking.']],
        ['Kip', 'Kip thought the new kid, Arturo, was strange because he spoke very little English. Then they were partners in art class, and Arturo drew an amazing dragon. Kip taught Arturo English words, and Arturo taught Kip Spanish words. By winter, they were best friends.', 'He goes from thinking the new kid is strange to being his best friend.', ['He goes from being Arturo\'s best friend to thinking he is strange.', 'He goes from loving art to hating it.']],
        ['Daisy', 'Daisy always wanted to be first: first in line, first to answer, first to finish. One day, she rushed through her science test and made six careless mistakes. Her teacher said, "First isn\'t the same as best." On the next test, Daisy took her time and checked every answer.', 'She goes from rushing to be first to taking her time and checking her work.', ['She goes from taking her time to rushing to be first.', 'She goes from honest to dishonest.']],
        ['Malcolm', 'Malcolm used to tease his little brother for being scared during thunderstorms. Then Malcolm got lost in a giant store for ten minutes and was so scared that he cried. When he found his family, his little brother hugged him and didn\'t laugh at all. Since then, Malcolm has never teased his brother about being scared.', 'He goes from teasing his brother to understanding how he feels.', ['He goes from understanding his brother to teasing him.', 'He goes from loving stores to hating them.']],
        ['Ines', 'Ines did not want to move from the city to a farm. She missed the bright lights and her old friends. But on the farm, she learned to milk a goat, gather eggs, and find the Big Dipper in the dark night sky. By the end of the year, she told her old friends the farm was the best place she had ever lived.', 'She goes from not wanting to live on a farm to loving it.', ['She goes from loving the farm to wanting to leave it.', 'She goes from shy to bossy.']],
        ['Wyatt', 'Wyatt never said thank you. When someone held a door or passed him a pencil, he just walked away. Then he spent a whole day helping at his aunt\'s bakery, and not one customer thanked him. It felt awful. Now Wyatt thanks everyone, from the bus driver to the lunch helpers.', 'He goes from never saying thank you to thanking everyone.', ['He goes from thanking everyone to never saying thank you.', 'He goes from lazy to hardworking.']],
        ['Esme', 'Esme was afraid of being wrong, so she never raised her hand. One day, her teacher said that mistakes help our brains grow. Esme tried answering a hard question and got it wrong, but her teacher smiled and helped her fix it. Now Esme raises her hand almost every day, even when she isn\'t sure.', 'She goes from being afraid to answer to raising her hand often.', ['She goes from raising her hand often to being afraid to answer.', 'She goes from friendly to rude.']],
        ['Rocco', 'At recess, Rocco never passed the soccer ball. He dribbled alone while the others stood around. Then his team played a team that passed the ball quickly, and his team lost badly. The next morning, Rocco gathered everyone together, and he passed to every player on the field.', 'He goes from hogging the ball to passing to his teammates.', ['He goes from passing to his teammates to hogging the ball.', 'He goes from fast to slow.']],
    ];

    // ── Story map (open): [title, story, {Characters, Setting, Problem, Events, Solution}] ──
    const MAPS = [
        ['The Birthday Pancakes', 'On Saturday morning, Eli and his sister Joy decided to make pancakes for Mom\'s birthday. They mixed the flour and milk, but when they opened the fridge, there were no eggs. Joy ran next door and asked Mr. Patel if they could borrow two. He gave them three. Eli and Joy cooked a tall stack of pancakes, and when Mom came downstairs, the table was set with flowers and a card.',
            { Characters: 'Eli and Joy (also Mom and Mr. Patel)', Setting: 'their kitchen on a Saturday morning', Problem: 'They want to make birthday pancakes, but there are no eggs.', Events: 'They mix the flour and milk. They find no eggs. Joy borrows eggs from Mr. Patel.', Solution: 'With the borrowed eggs they cook the pancakes and surprise Mom.' }],
        ['The Penalty Kick', 'Ana was the goalie for the Tigers. In the last minute of the championship game on a windy fall afternoon, the score was tied, and the other team got a penalty kick. Ana\'s knees shook. Then she remembered her coach\'s advice: watch the kicker\'s hips, not the ball. The kicker\'s hips turned left. Ana dove left and caught the ball. A minute later, the Tigers scored and won 2 to 1.',
            { Characters: 'Ana, the goalie (also her coach and the kicker)', Setting: 'a soccer field on a windy fall afternoon', Problem: 'The other team gets a penalty kick in the last minute of a tied game.', Events: 'Ana feels nervous. She remembers her coach\'s advice. She watches the kicker\'s hips.', Solution: 'Ana dives the right way and catches the ball, and the Tigers win.' }],
        ['The Red Mitten', 'On a snowy December afternoon, Lucas was walking home from school when he realized his left mitten was missing. It was one of the mittens his grandma had knitted for him. He walked back the way he had come, past the bakery and through the park. At the park gate, he spotted something red on top of a fence post. Someone had found his mitten and set it where he would see it.',
            { Characters: 'Lucas (and his grandma, who knitted the mittens)', Setting: 'his walk home from school on a snowy December afternoon', Problem: 'Lucas loses one of the mittens his grandma knitted.', Events: 'He notices the mitten is missing. He walks back past the bakery. He searches the park.', Solution: 'He finds the mitten on a fence post where someone left it for him.' }],
        ['Garden Helpers', 'In April, the third graders at Oak Hill School planted a vegetable garden. By May, the plants were drooping, because nobody watered them on the weekends. Priya made a sign-up sheet so that a different family would water the garden every Saturday and Sunday. Twelve families signed up. By June, the class was picking lettuce and strawberries.',
            { Characters: 'Priya and the third graders (and their families)', Setting: 'the Oak Hill School garden, from April to June', Problem: 'The plants are drooping because nobody waters them on weekends.', Events: 'The class plants a garden. The plants start to droop. Priya makes a sign-up sheet.', Solution: 'Families take turns watering on weekends, and the garden grows lettuce and strawberries.' }],
        ['The Treehouse Sign', 'Sam and Rico spent their summer vacation building a treehouse in Rico\'s backyard. When they finished, they argued about whose name should go on the door. They were so angry that they didn\'t speak to each other for two days. Finally, Sam had an idea. They mixed their names together and painted SAMRICO HQ in big letters. They laughed and climbed up together.',
            { Characters: 'Sam and Rico', Setting: 'Rico\'s backyard during summer vacation', Problem: 'The friends argue about whose name to paint on the treehouse door.', Events: 'They build a treehouse. They argue about the name. They stop speaking for two days.', Solution: 'Sam thinks of mixing their names, and they paint SAMRICO HQ together.' }],
        ['The Missing Report', 'On Monday night, Bella finished her book report and left it on the kitchen table. On Tuesday morning, it was gone. She searched her backpack and her room. Then she saw her baby brother in his high chair, happily scribbling on the back of a sheet of paper. It was her report! Bella printed a fresh copy from the computer, and her teacher laughed when she heard the story.',
            { Characters: 'Bella (and her baby brother and her teacher)', Setting: 'Bella\'s house on a Tuesday morning before school', Problem: 'Bella\'s finished book report disappears.', Events: 'She leaves the report on the table. She searches her backpack and room. She sees her brother scribbling on it.', Solution: 'Bella prints a fresh copy and turns it in.' }],
        ['The Lighthouse Keeper\'s Daughter', 'In 1856, Abby lived in a lighthouse on a rocky island off the coast of Maine with her father, the keeper. One winter, her father rowed to the mainland for supplies, and a huge storm blew in. For four weeks, the waves were too wild for him to row back. Every night, Abby climbed the tower and kept the lamps burning so ships would not crash on the rocks. When her father finally returned, every ship had passed safely.',
            { Characters: 'Abby and her father, the lighthouse keeper', Setting: 'a lighthouse on a rocky island in Maine, in the winter of 1856', Problem: 'A storm traps Abby\'s father on the mainland, and the lighthouse lamps must stay lit.', Events: 'Her father rows away for supplies. A huge storm blows in. Abby lights the lamps every night for four weeks.', Solution: 'Abby keeps the lamps burning, and every ship passes safely until her father returns.' }],
        ['The Class Pet Vote', 'Ms. Rivera\'s fourth-grade class won a reading contest, and the prize was a class pet. Half the class wanted a hamster, and half wanted a fish. The vote was tied, 12 to 12, and the arguing went on for days. Finally, the class asked the principal to help. She suggested a hermit crab, something nobody had thought of. When they voted again, all 24 students raised their hands.',
            { Characters: 'Ms. Rivera\'s fourth-grade class (and the principal)', Setting: 'Ms. Rivera\'s classroom at school', Problem: 'The class vote for a pet is tied, 12 to 12.', Events: 'The class wins a pet. Half want a hamster and half want a fish. They ask the principal for help.', Solution: 'The principal suggests a hermit crab, and everyone votes for it.' }],
        ['Fishing in the Living Room', 'Jada and her grandpa planned to go ice fishing on Saturday, but a blizzard blew in on Friday night, and the roads were closed. Jada was disappointed. Then Grandpa had an idea. They filled a big tub with water, dropped in paper fish with paper-clip mouths, and "fished" with magnets on strings right in the living room. They drank hot cocoa and laughed all afternoon.',
            { Characters: 'Jada and her grandpa', Setting: 'their home on a snowy Saturday in winter', Problem: 'A blizzard closes the roads, so they cannot go ice fishing.', Events: 'They plan an ice-fishing trip. A blizzard closes the roads. Grandpa has an idea.', Solution: 'They "fish" for paper fish with magnets in the living room and have fun anyway.' }],
        ['The Bear at the Campsite', 'On a warm summer night in Yellowstone National Park, Maya and her parents woke up to a clatter outside their tent. A black bear was pawing at the cooler they had left out. Maya remembered what the ranger had told them: never go near a bear, but make lots of noise from a safe place. The family slipped into their car and honked the horn. The startled bear lumbered back into the trees, and the next night they locked all their food in the metal bear box.',
            { Characters: 'Maya and her parents (and a black bear)', Setting: 'a campsite in Yellowstone National Park on a summer night', Problem: 'A bear is getting into the family\'s food at their campsite.', Events: 'They hear a clatter. They see a bear at the cooler. Maya remembers the ranger\'s advice.', Solution: 'They honk the car horn until the bear leaves, and then they keep their food locked in the bear box.' }],
        ['Not Enough Tables', 'At Hillside School, the fifth graders had a problem in the cafeteria: there were not enough tables, so some kids had to eat lunch standing up. Kai remembered seeing folded tables in the gym storage room. He counted them and showed the principal his list. She agreed to bring two of them to the cafeteria. Kai and his friends helped carry them in, and the next day everyone had a seat.',
            { Characters: 'Kai and his friends (and the principal)', Setting: 'the Hillside School cafeteria at lunchtime', Problem: 'There are not enough tables, so some kids have to eat standing up.', Events: 'Kai counts the extra tables in the storage room. He shows the principal his list. She agrees to bring two tables.', Solution: 'Kai and his friends carry in the extra tables, and everyone gets a seat.' }],
        ['The Missing Crown', 'Long ago, in a castle by the sea, the king\'s crown disappeared on the morning of the royal feast. The guards searched every room but found nothing. Princess Rosie noticed that her silver spoon was missing too, and she remembered that magpies love shiny things. She climbed the apple tree in the garden, and there in the magpie\'s nest sat the crown and the spoon. The king wore his crown to the feast, and Rosie got the first slice of cake.',
            { Characters: 'Princess Rosie (also the king, the guards, and a magpie)', Setting: 'a castle by the sea, long ago, on the morning of a feast', Problem: 'The king\'s crown is missing on the morning of the royal feast.', Events: 'The guards search every room. Rosie notices her silver spoon is missing too. She remembers that magpies love shiny things.', Solution: 'Rosie finds the crown in the magpie\'s nest, and the king wears it to the feast.' }],
        ['Paper Boats', 'On a rainy Saturday in April, Theo and his cousin Ines wanted to race paper boats in the stream of rainwater running along the curb. But every boat got soggy and sank after a few seconds. Then Ines remembered that wax keeps water out. They rubbed old crayons all over new sheets of paper, folded new boats, and raced them until dinnertime.',
            { Characters: 'Theo and his cousin Ines', Setting: 'outside by the curb on a rainy Saturday in April', Problem: 'Their paper boats get soggy and sink.', Events: 'They fold paper boats. The boats sink after a few seconds. Ines remembers that wax keeps water out.', Solution: 'They coat new boats with crayon wax, and the boats float long enough to race.' }],
    ];
    const MAP_KEYS = ['Characters', 'Setting', 'Problem', 'Events', 'Solution'];
    const MAP_ORG = `<table class="la-organizer"><tr>${MAP_KEYS.map(k => `<th>${k}</th>`).join('')}</tr><tr>${MAP_KEYS.map(() => '<td style="height:5em"></td>').join('')}</tr></table>`;

    LA.register({
        course: 'reading',
        id: 8,
        goals: [
            'Name the parts of every story: <b>characters</b>, <b>setting</b>, and a <b>plot</b> that moves from a problem to a solution.',
            'Describe a character with <b>trait</b> words (what they are like) and <b>feeling</b> words (how they feel right now) — and prove it with clues.',
            'Find the <b>setting</b> — where and when — even when the author only gives hints.',
            'Find the <b>main problem</b>, the turning point, and the <b>solution</b>, and tell how a character <b>changes</b>.',
            'Fill in a <b>story map</b> and tell what kind of story you are reading.',
        ],
        reminder: 'Every story has characters (who), a setting (where + when), and a plot (problem → events → solution). Trait = what a character is like over time; feeling = how they feel right now. Prove it with what the character says, does, and thinks.',
        tutorial: [
            {
                h: 'The parts of a story',
                html: `<p>Almost every story is built from the same parts, like a house built from a floor, walls and a roof.
                    When you know the parts, you know what to look for while you read.</p>
                    <table><tr><th>Story element</th><th>Question it answers</th><th>Example from "Goldilocks"</th></tr>
                    <tr><td><b>Characters</b></td><td>Who is in the story?</td><td>Goldilocks and the three bears</td></tr>
                    <tr><td><b>Setting</b></td><td>Where and when does it happen?</td><td>The bears' house in the woods, one morning</td></tr>
                    <tr><td><b>Problem</b></td><td>What trouble does the main character face?</td><td>Goldilocks walks into a house that isn't hers — and the owners come home.</td></tr>
                    <tr><td><b>Events</b></td><td>What happens because of the problem?</td><td>She tries the porridge, the chairs and the beds.</td></tr>
                    <tr><td><b>Solution</b></td><td>How does it end?</td><td>She wakes up, sees the bears, and runs away.</td></tr></table>
                    <div class="la-key"><b>Story map in five questions:</b> <i>Who?</i> &nbsp;·&nbsp; <i>Where and when?</i> &nbsp;·&nbsp;
                    <i>What's the problem?</i> &nbsp;·&nbsp; <i>What happens?</i> &nbsp;·&nbsp; <i>How is it solved?</i></div>`,
            },
            {
                h: 'Characters: how authors show us who someone is',
                html: `<p>The <b>main character</b> is the one the story is mostly about — the one with the problem. <b>Minor characters</b>
                    help or get in the way. Authors rarely say "Kenji is responsible." Instead they <b>show</b> you, and you figure it out.
                    Use the clue word <b>STEAL</b>:</p>
                    <table><tr><th></th><th>Clue</th><th>Example</th><th>What it shows</th></tr>
                    <tr><td><b>S</b></td><td><b>Speech</b> — what the character says</td><td>"No, we're doing it my way."</td><td>bossy</td></tr>
                    <tr><td><b>T</b></td><td><b>Thoughts</b> — what the character thinks</td><td>Maybe a captain didn't have to know everything.</td><td>starting to change</td></tr>
                    <tr><td><b>E</b></td><td><b>Effect on others</b> — how others react</td><td>The hens rolled their eyes.</td><td>Crest is annoying and boastful</td></tr>
                    <tr><td><b>A</b></td><td><b>Actions</b> — what the character does</td><td>He gave the old woman his own cup of water.</td><td>kind, unselfish</td></tr>
                    <tr><td><b>L</b></td><td><b>Looks</b> — how the character looks</td><td>His hands were jammed in his pockets.</td><td>uncomfortable, alone</td></tr></table>
                    <div class="la-tip"><b>Actions speak loudest.</b> If what a character <i>says</i> and what they <i>do</i> don't match, believe the actions.</div>`,
            },
            {
                h: 'Trait or feeling? The most important difference',
                html: `<p>A <b>trait</b> is what a character is like <b>most of the time</b>. It shows up again and again.
                    A <b>feeling</b> is how a character feels <b>right now</b>, because of something that just happened. Feelings come and go.</p>
                    <div class="la-cols"><div><h4>Traits (over time)</h4><div class="la-chips"><span>honest</span><span>generous</span><span>patient</span><span>brave</span><span>bossy</span><span>lazy</span><span>responsible</span><span>creative</span><span>stubborn</span><span>humble</span><span>boastful</span><span>loyal</span></div></div>
                    <div><h4>Feelings (right now)</h4><div class="la-chips"><span>happy</span><span>nervous</span><span>scared</span><span>excited</span><span>embarrassed</span><span>relieved</span><span>disappointed</span><span>lonely</span><span>furious</span><span>guilty</span><span>bored</span><span>grateful</span></div></div></div>
                    <div class="la-rule">Ask: Is it true <b>every time</b> (always, every day, for years)? → trait. Is it true <b>at one moment</b> (when…, after…, as…)? → feeling.</div>
                    <table><tr><th>Sentence</th><th>Trait or feeling?</th></tr>
                    <tr><td>Omar shares his snacks with anyone who forgets theirs, day after day. He is <b>generous</b>.</td><td>Trait — "day after day"</td></tr>
                    <tr><td>When the lights went out, Theo felt <b>scared</b>.</td><td>Feeling — "when the lights went out"</td></tr></table>
                    <div class="la-warn"><b>Common mistake:</b> answering "Which words best describe Leo?" with a feeling such as <i>sad and worried</i>.
                    That only tells how Leo felt for one afternoon. A trait answer would be <i>honest</i>. And in a <b>pair</b> of trait words,
                    <b>both</b> words must fit — "kind but lazy" is wrong if the character works hard.</div>`,
            },
            {
                h: 'Setting: where AND when',
                html: `<p>The <b>setting</b> is <b>where</b> and <b>when</b> a story takes place. "When" can mean a time of day, a season,
                    a holiday, or a time in history — long ago, today, or the future.</p>
                    <p>Authors often don't say the setting outright. They give <b>clues</b>:</p>
                    <table><tr><th>Clue in the story</th><th>Setting</th></tr>
                    <tr><td>pumpkins on the porch, crunchy red leaves</td><td>fall</td></tr>
                    <tr><td>crickets chirping, stars overhead</td><td>night</td></tr>
                    <tr><td>covered wagons, oxen, oil lamps</td><td>long ago (pioneer times)</td></tr>
                    <tr><td>robot chef, flying car</td><td>the future</td></tr>
                    <tr><td>"Please whisper," shelves of books</td><td>a library</td></tr></table>
                    <div class="la-tip"><b>Why setting matters:</b> the setting can <i>cause</i> the problem. A snowstorm traps Mrs. Bell's car; a fast
                    river in 1848 stops a covered wagon. Ask yourself, "Could this story happen anywhere, any time?"</div>
                    <div class="la-warn"><b>Common mistake:</b> giving only the place when the question asks <b>when</b>, or the other way around.
                    Also watch for a story that <b>moves</b>: Priya's story starts at a bus stop and ends at school. Read the paragraph the question names.</div>`,
            },
            {
                h: 'Plot: from problem to solution',
                html: `<p>The <b>plot</b> is what happens in the story, in order. Most plots climb like a mountain:</p>
                    <table><tr><th>Part</th><th>What happens</th><th>In "Captain Olivia"</th></tr>
                    <tr><td><b>Beginning</b></td><td>Meet the characters and setting. The <b>problem</b> starts.</td><td>Olivia is named captain and bosses everyone.</td></tr>
                    <tr><td><b>Rising action</b></td><td>Things get harder. Characters try things.</td><td>The team loses two games. Nobody talks.</td></tr>
                    <tr><td><b>Turning point</b> (climax)</td><td>The most exciting or important moment. Something has to change.</td><td>Olivia lies awake and realizes she has been wrong.</td></tr>
                    <tr><td><b>Falling action</b></td><td>The problem starts to get fixed.</td><td>She asks for ideas. They try Ben's play.</td></tr>
                    <tr><td><b>Resolution</b> (solution)</td><td>How the problem is solved and how the story ends.</td><td>They win together, and Olivia is happier.</td></tr></table>
                    <div class="la-key">The <b>problem</b> is the big trouble the <b>main</b> character must deal with for most of the story — not just the first thing that happens.</div>
                    <div class="la-warn"><b>Common mistake:</b> In "The Crack in the Blue Vase," the first event is "It was raining." That is not the problem!
                    The problem is that Leo broke a special vase and must decide whether to tell the truth.</div>`,
            },
            {
                h: 'How characters change',
                html: `<p>In many stories the main character <b>changes</b> or <b>learns something</b> because of the problem. To find the change,
                    compare the character at the <b>beginning</b> with the character at the <b>end</b>.</p>
                    <div class="la-rule">At first, ___ was ___. But after ___, ___ became ___.</div>
                    <ul><li>At first, Crest was <b>boastful and lazy</b>. But after he overslept and the sun rose anyway, he became <b>humble and helpful</b>.</li>
                    <li>At first, Flicker was <b>afraid of the dark</b>. But after he rescued Wren, he was <b>brave enough</b> to sleep in a cave.</li></ul>
                    <div class="la-tip">Look for the <b>turning point</b> — the event that makes the character change — and quote the sentence that shows the new
                    way they act at the end.</div>
                    <div class="la-warn"><b>Watch out for backwards answers.</b> "She goes from patient to impatient" uses the right words in the wrong order.
                    Check which comes first in the story.</div>`,
            },
            {
                h: 'Kinds of stories',
                html: `<p>Knowing the <b>kind</b> (genre) of story tells you what to expect.</p>
                    <table><tr><th>Kind of story</th><th>Clues</th></tr>
                    <tr><td><b>Realistic fiction</b></td><td>Made up, but could really happen today: school, family, friends, pets.</td></tr>
                    <tr><td><b>Historical fiction</b></td><td>Made up, but set in a real time in the past (the Oregon Trail, 1969). Real events, invented characters.</td></tr>
                    <tr><td><b>Fantasy</b></td><td>Could never happen: dragons, magic lands, talking toys.</td></tr>
                    <tr><td><b>Fable</b></td><td>Short, animal characters who act like people, and a <b>moral</b> (lesson) at the end.</td></tr>
                    <tr><td><b>Folktale</b></td><td>An old story passed down: "Once upon a time," kings, clever heroes, sometimes magic.</td></tr>
                    <tr><td><b>Tall tale</b></td><td>A larger-than-life hero and huge exaggerations ("plowed a field in a sneeze").</td></tr>
                    <tr><td><b>Pourquoi tale / myth</b></td><td>Explains why something in nature happens: "And that is why the moon…"</td></tr></table>`,
            },
            {
                h: 'Putting it together: reading a story like a detective',
                html: `<ol><li><b>Before you read:</b> look at the title. Is it realistic, long ago, or make-believe?</li>
                    <li><b>As you read:</b> fill in the story map in your head: <i>Who? Where and when? What's the problem?</i></li>
                    <li><b>Mark clues:</b> underline what characters say, do and think (STEAL).</li>
                    <li><b>Find the turning point:</b> where does the character decide or change?</li>
                    <li><b>Answer with proof:</b> go back to the paragraph. For "Which words best describe…?" check that <b>both</b> words fit and that they are traits, not feelings.</li></ol>
                    <div class="la-tip"><b>Checklist for a written answer:</b> answer the question in a full sentence → give a detail from the story → explain how the detail proves it.</div>`,
            },
        ],
        summary: [
            { topic: 'Story map', points: ['Characters = who; setting = where + when', 'Plot = problem → events → turning point → solution'] },
            { topic: 'Characters', points: ['Clues: Speech, Thoughts, Effect on others, Actions, Looks (STEAL)', 'Trait = over time (honest); feeling = right now (nervous)', 'In a pair, both words must fit'] },
            { topic: 'Setting', points: ['Look for clue words: seasons, weather, time of day, old or futuristic things', 'The setting can cause the problem'] },
            { topic: 'Problem & change', points: ['The problem is the big trouble, not the first event', 'Change: "At first… but after… became…"'] },
        ],
        examples: [
            { title: 'Trait or feeling?', q: '"Hannah waits her turn without complaining, even in the longest lines. Hannah is <b>patient</b>." Is <b>patient</b> a trait or a feeling?', steps: ['Ask: is this true at one moment, or again and again?', 'The clue words <i>even in the longest lines</i> mean every time she waits.', 'Something a person is like over and over is a trait.'], answer: '<b>Character trait</b>' },
            { title: 'Setting from clues', q: '"Pumpkins lined the porch steps, and red and orange leaves crunched under Lia\'s boots." When does this take place?', steps: ['The question asks <b>when</b>, so look for time clues.', 'Pumpkins and red and orange leaves on the ground are signs of autumn.', 'The setting is the fall.'], answer: '<b>in the fall</b>' },
            { title: 'Traits from actions', q: 'Luis sits with a new student who is eating alone, introduces her to his friends, and saves her a seat on the bus the next day. Which words best describe Luis? (A) shy and unfriendly (B) happy and excited (C) friendly and kind (D) friendly but selfish', steps: ['List what Luis <b>does</b>: sits with her, introduces her, saves her a seat.', 'A is the opposite of what he does. B names feelings, not traits.', 'D: "friendly" fits, but "selfish" does not — both words must fit.', 'C fits every action.'], answer: '<b>(C) friendly and kind</b>' },
            { title: 'Problem, not first event', q: '"The Crack in the Blue Vase": It is raining, Leo bounces a ball inside, the vase cracks, he thinks about blaming the cat, and then tells Mom. What is the main problem?', steps: ['The first event (rain) only explains why Leo is inside.', 'Ask: what trouble does Leo deal with for most of the story?', 'He broke a special vase and has to decide whether to tell the truth.'], answer: '<b>Leo breaks a special vase and must decide whether to tell the truth.</b>' },
            { title: 'Find the evidence', q: '(1) Nora lives above a bakery. (2) During a fire alarm, she calmly led the younger kids outside, even though her hands were shaking. (3) Her favorite food is muffins. (4) Every Sunday she brings bread to her elderly neighbors. Which sentence best shows Nora is <b>brave</b>?', steps: ['Brave means doing the right thing even when you are scared.', 'Sentence 2: her hands are shaking (scared), but she leads the kids out anyway.', 'Sentence 4 shows generous, not brave. Sentences 1 and 3 are just facts about her.'], answer: '<b>Sentence 2</b>' },
            { title: 'How does the character change?', q: 'Hugo used to quit whenever he lost. His grandmother beat him at checkers ten times, always saying "Good game. Want to try again?" Now Hugo shakes hands when he loses and asks for a rematch. How does Hugo change?', steps: ['Beginning: he quits when he loses — a sore loser.', 'Turning point: his grandmother keeps playing kindly with him.', 'End: he shakes hands and asks for a rematch — a good sport.', 'Fill the frame: At first Hugo was a sore loser, but after playing with Grandma he became a good sport.'], answer: '<b>He goes from a sore loser to a good sport.</b>' },
            { title: 'Story map', q: 'Fill in a story map for: "Sam and Rico built a treehouse in Rico\'s backyard over the summer, then argued about whose name to paint on the door. After two days of not speaking, Sam thought of mixing their names: SAMRICO HQ."', steps: ['Characters: Sam and Rico.', 'Setting: Rico\'s backyard, summer vacation.', 'Problem: they argue about whose name goes on the door.', 'Events: build the treehouse → argue → stop speaking.', 'Solution: they mix their names and paint SAMRICO HQ together.'], answer: 'Characters: Sam, Rico · Setting: Rico\'s backyard in summer · Problem: name argument · Solution: SAMRICO HQ' },
        ],
        practice: [
            {
                id: 'trait-or-feeling', name: 'Trait or feeling?', level: 1,
                directions: 'Read each sentence. Is the word in <b>bold</b> a character trait or a feeling? Circle the letter.',
                gen(rng) {
                    const [s, tf] = rng.pick(TF);
                    const w = s.match(/<b>(.*?)<\/b>/)[1];
                    return {
                        q: s,
                        ans: LA.mc(null, TF_CHOICES[tf === 'T' ? 0 : 1], TF_CHOICES, { keepOrder: true }),
                        hint: 'Does the sentence show something the person does again and again (always, every time, for years)? Or how they feel at one moment (when…, after…)?',
                        sol: tf === 'T' ? `The sentence shows what the person does over and over, so <b>${w}</b> is a trait — what they are like most of the time.`
                            : `<b>${w}</b> is how the person feels at one moment, because of something that just happened, so it is a feeling.`,
                    };
                },
            },
            {
                id: 'setting-clues', name: 'Find the setting', level: 1,
                directions: 'Read each sentence. Use the clue words to choose where or when it takes place.',
                gen(rng) {
                    const [s, kind, a, w, clue] = rng.pick(SET);
                    return {
                        q: `<i>${s}</i><br>${kind} does this take place?`,
                        ans: LA.mc(rng, a, w),
                        hint: kind === 'Where' ? 'Look for things you would only see or hear in one kind of place.' : 'Look for clues about the season, the time of day, or the time in history.',
                        sol: `The clues <i>${clue}</i> show that it takes place <b>${a}</b>.`,
                    };
                },
            },
            {
                id: 'story-part', name: 'Which story element?', level: 1,
                directions: 'Each sentence comes from a story. Which story element does it mostly tell about? Circle the letter.',
                gen(rng) {
                    const story = rng.pick(STORY_SENT);
                    const k = rng.int(0, 3);
                    return {
                        q: `<i>${story[k]}</i>`,
                        ans: LA.mc(null, PARTS[k], PARTS, { keepOrder: true }),
                        hint: 'Does it tell who someone is, where and when, what goes wrong, or how it gets fixed?',
                        sol: PART_WHY[PARTS[k]],
                    };
                },
            },
            {
                id: 'trait-from-actions', name: 'Traits from actions', level: 2,
                directions: 'Read each paragraph. Choose the words that best describe the character. Both words must fit.',
                gen(rng) {
                    const [name, p, a, w, clue] = rng.pick(ACT);
                    return {
                        q: `${p}<br><b>Which words best describe ${name}?</b>`,
                        ans: LA.mc(rng, a, w),
                        hint: `List what ${name} does again and again. Skip any choice that names feelings, and check that BOTH words fit.`,
                        sol: `${clue}, so <b>${a}</b> fits. "${w[1]}" tells how someone feels at one moment, not a trait; in "${w[2]}" only one word fits; "${w[0]}" is the opposite of what the paragraph shows.`,
                    };
                },
            },
            {
                id: 'problem-solution', name: 'Problem and solution', level: 2,
                directions: 'Read each short story. Answer the question about its problem or its solution.',
                gen(rng) {
                    const e = rng.pick(PS);
                    const isProb = rng.bool();
                    const [a, ...w] = isProb ? e.prob : e.sol;
                    return {
                        q: `${e.p}<br><b>${isProb ? 'What is the problem in this story?' : 'How is the problem solved?'}</b>`,
                        ans: LA.mc(rng, a, w),
                        hint: isProb ? 'The problem is the trouble that a character has to fix. What goes wrong?' : 'Look near the end. What does a character do that fixes the trouble?',
                        sol: isProb ? `<b>${a}</b> This is the trouble the characters spend the story trying to fix. The other choices are small details or do not happen in the story.` : `<b>${a}</b> This is the action near the end that fixes the trouble. The other choices do not happen in the story.`,
                    };
                },
            },
            {
                id: 'story-realistic', name: 'Read a realistic story', level: 2, passage: true,
                directions: 'Read the story. Then answer the questions. Look back at the story to find your answers.',
                gen: passageGen(REAL),
            },
            {
                id: 'evidence', name: 'Find the evidence', level: 3,
                directions: 'Read the four sentences about a character. Choose the sentence that best proves the trait.',
                gen(rng) {
                    const e = rng.pick(EVID_ITEMS);
                    const list = e.ss.map((s, i) => `(${i + 1}) ${s}`).join(' ');
                    const choices = ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'];
                    return {
                        q: `${list}<br><b>Which sentence best shows that ${e.name} is ${e.trait}?</b>`,
                        ans: LA.mc(null, choices[e.k], choices, { keepOrder: true, inline: true }),
                        hint: `What would a person who is ${e.trait} DO? Find the sentence with that action. Plain facts (where someone lives, a favorite color) prove nothing.`,
                        sol: `Sentence ${e.k + 1} — "${e.ss[e.k]}" — is an action that shows ${e.name} is ${e.trait}.`,
                    };
                },
            },
            {
                id: 'character-change', name: 'How does the character change?', level: 3,
                directions: 'Read each paragraph. Choose how the character changes from the beginning to the end.',
                gen(rng) {
                    const [name, p, a, [rev, other]] = rng.pick(CHG);
                    return {
                        q: `${p}<br><b>How does ${name} change?</b>`,
                        ans: LA.mc(rng, a, [rev, other, `${name} does not change from the beginning to the end.`]),
                        hint: `Compare ${name} in the first sentence with ${name} in the last sentence. Make sure the order is right.`,
                        sol: `The first sentences show how ${name} starts out, the middle shows the event that causes the change, and the last sentence shows how ${name} ends up: ${a.charAt(0).toLowerCase() + a.slice(1)} "${rev}" has the change backwards.`,
                    };
                },
            },
            {
                id: 'story-tale', name: 'Read a tale', level: 3, passage: true,
                directions: 'Read the tale. Then answer the questions. Look back at the story to find your answers.',
                gen: passageGen(TALE),
            },
            {
                id: 'story-map', name: 'Make a story map', level: 3,
                directions: 'Read the short story. Fill in the story map.',
                gen(rng) {
                    const [title, story, m] = rng.pick(MAPS);
                    const sample = MAP_KEYS.map(k => `<b>${k}:</b> ${m[k]}`).join('<br>');
                    return {
                        q: `<b>${title}</b><br>${story}<br><b>Fill in the story map: Characters, Setting, Problem, Events (in order), Solution.</b>`,
                        ans: LA.open(sample, ['Names the main character(s)', 'Gives where AND when', 'States the problem in one sentence', 'Lists 2–3 important events in order', 'Tells how the problem is solved'], { lines: 1, organizer: MAP_ORG }),
                        hint: 'Ask the five questions: Who? Where and when? What goes wrong? What happens next? How is it fixed?',
                        sol: 'A good story map names the characters, gives both place and time, states the problem, lists key events in order, and tells how the problem is solved.',
                    };
                },
            },
        ],
        assignment: [['trait-or-feeling', 6], ['setting-clues', 5], ['story-part', 4], ['trait-from-actions', 4], ['problem-solution', 4], ['story-realistic', 1], ['evidence', 3], ['character-change', 3], ['story-tale', 1], ['story-map', 1]],
    });
})();
