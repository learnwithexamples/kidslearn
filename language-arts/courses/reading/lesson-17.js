/* Reading · Step 17 · Traditional Tales: Fables, Folktales, Myths & Legends (grades 3–5). */
(function () {
    'use strict';

    // ── Helpers ──
    const para = arr => arr.map((t, i) => `<p><span class="pn">${i + 1}</span> ${t}</p>`).join('');
    /** One question from a compact spec: mc {a, w} · fixed-order mc {a, k} · typed {t, acc} · order {sq} · open {o, c}. */
    function item(rng, x) {
        let ans;
        if (x.k) ans = LA.mc(null, x.a, x.k, { keepOrder: true });
        else if (x.w) ans = LA.mc(rng, x.a, x.w);
        else if (x.sq) ans = LA.seq(x.sq);
        else if (x.o) ans = LA.open(x.o, x.c || OPEN_EVIDENCE, { lines: x.lines || 3 });
        else ans = LA.text(x.t, x.acc);
        return { q: x.q, ans, hint: x.h, sol: x.s };
    }
    const OPEN_EVIDENCE = ['Answers the question in a complete sentence', 'Uses a detail or words from the tale', 'Explains how the detail proves the answer'];
    const passageGen = bank => rng => {
        const p = rng.pick(bank);
        return { title: p.title, passage: para(p.paras), items: p.qs.map(x => item(rng, x)), topic: p.topic };
    };
    const STATED = ['Stated — the fable says the lesson in words.', 'Unstated — the reader must figure the lesson out.'];
    const qStated = (stated, where) => ({
        q: 'Is the moral of this fable stated or unstated?',
        a: STATED[stated ? 0 : 1], k: STATED,
        h: 'Look at the very end. Is there a sentence (often starting "Moral:") that gives a lesson for everyone?',
        s: stated ? `Stated: ${where} gives the lesson in words, so the reader does not have to work it out.` : `Unstated: the fable ends with what happened (${where}). No sentence spells out the lesson — the reader infers it.`,
    });

    // The eight kinds of traditional tale. A wrong choice never names a kind that could also fit
    // (a trickster tale IS a kind of folktale; a pourquoi tale can also be a myth), so those are left out.
    const KINDS = ['fable', 'folktale', 'fairy tale', 'trickster tale', 'pourquoi tale', 'myth', 'legend', 'tall tale'];
    const EXCL = {
        fable: ['folktale', 'trickster tale'],
        folktale: ['fairy tale', 'trickster tale', 'pourquoi tale', 'fable'],
        'fairy tale': ['folktale'],
        'trickster tale': ['folktale', 'fable'],
        'pourquoi tale': ['folktale', 'myth', 'trickster tale', 'fairy tale'],
        myth: ['pourquoi tale', 'trickster tale'],
        legend: ['folktale'],
        'tall tale': ['legend', 'folktale'],
    };
    const wrongKinds = (rng, k, n = 3) => rng.sample(KINDS.filter(x => x !== k && !EXCL[k].includes(x)), n);
    const KIND_SIGN = {
        fable: 'a very short story, characters (usually animals) that act like people, and a moral',
        folktale: 'ordinary people, an old story told aloud, and cleverness or kindness winning — with no gods and usually no magic',
        'fairy tale': 'magic, royalty or magical creatures, and good winning in the end',
        'trickster tale': 'a small, clever character who fools bigger, stronger ones',
        'pourquoi tale': 'an ending that explains why something in nature is the way it is',
        myth: 'gods, goddesses or superhuman heroes, often explaining the world',
        legend: 'a hero who may really have lived, real places, and deeds that grew in the telling',
        'tall tale': 'a larger-than-life hero and wild exaggerations told for fun',
    };

    // ── Fables to read (level 2): each 120–220 words ──
    const FABLES = [
        {
            title: 'The Two Goats on the Log', topic: 'goats-log',
            paras: [
                `A narrow log crossed a rushing stream high in the hills. It was so narrow that only one animal at a time could walk across it.`,
                `One morning a white goat stepped onto the log from the east bank just as a brown goat stepped on from the west. They met in the very middle. "Back up," said the white goat. "I was here first." "Nonsense," snorted the brown goat. "You back up. I'm in a hurry."`,
                `Neither goat would move one step backward. They lowered their heads and pushed, horn against horn. The log wobbled. They pushed harder. With a great splash, both goats tumbled into the icy stream and were swept far downstream before they could scramble out, soaked and shivering.`,
                `The next week, two gray goats met in the middle of the same log. The first one knelt down flat. "Step over me," she said. The second goat stepped carefully across her back, and both reached the other side dry.`,
            ],
            qs: [
                { q: 'Which clue best shows that this story is a fable?', a: 'It is short, the animals talk and act like people, and it teaches a lesson.', w: ['It explains how the first stream was made.', 'It is about a famous goat who really lived long ago.', 'A magic helper grants the goats three wishes.'], h: 'Think about the signs of a fable: how long it is, who is in it, and what it is for.', s: 'Fables are short stories in which animals act like people to teach a lesson. Nothing here is explained, magical, or about a real hero.' },
                { q: 'Why do the white goat and the brown goat end up in the stream?', a: 'Neither will step back, so they push until they fall off the log.', w: ['The log is rotten and breaks in two.', 'The gray goats knock them off.', 'They slip on a patch of ice.'], h: 'Reread paragraph 3.', s: 'Paragraph 3: "Neither goat would move one step backward," and they pushed until "both goats tumbled into the icy stream."' },
                { q: 'What does the first gray goat do when she meets another goat in the middle?', a: 'She kneels down flat so the other goat can step over her.', w: ['She turns around and walks back to her side.', 'She pushes harder than the brown goat did.', 'She jumps into the stream and swims across.'], h: 'Reread paragraph 4.', s: 'Paragraph 4: "The first one knelt down flat. \'Step over me,\' she said."' },
                { q: 'Which moral fits this fable best?', a: 'When nobody is willing to give way, everybody loses.', w: ['The white goat was right, because she was on the log first.', 'Always push hard for what you want.', 'The early bird catches the worm.'], h: 'A moral is a lesson for everyone, not a sentence about these goats. Compare what happens to the two pairs of goats.', s: 'The stubborn goats both fall in; the goats who give way both cross. "The white goat was right" is about one character, "push hard" is the opposite lesson, and "the early bird" fits a different story.' },
                qStated(false, 'the gray goats reach the other side dry'),
                { q: 'How do the gray goats show the lesson of the fable? Use a detail from paragraph 4.', o: 'The gray goats show that giving way helps everyone. One goat knelt down so the other could step over her, and "both reached the other side dry," while the stubborn goats both fell in.', h: 'Compare the ending of the gray goats with the ending of the white and brown goats.', s: 'A strong answer names what the gray goat does (kneels down) and what happens because of it (both stay dry).' },
            ],
        },
        {
            title: 'The Lantern and the Moon', topic: 'lantern-moon',
            paras: [
                `A brass lantern hung on a hook beside a farmhouse door. Every evening the farmer lit its wick, and its yellow light spilled across the yard.`,
                `"Look how brightly I shine," the lantern bragged to the chickens. "I am brighter than the stars. I am even brighter than that pale old moon. Without me, this whole farm would be dark."`,
                `The moon, rising over the barn, said nothing at all.`,
                `That night a cold wind came racing across the fields. It rattled the shutters and shook the lantern on its hook. With one strong puff it blew the little flame out. The lantern hung dark and silent. Yet over the yard, the barn and the fields, the moon's silver light shone as calmly as before, and the chickens found their way to the henhouse by moonlight.`,
                `<b>Moral:</b> The one who brags the loudest is not always the one who lasts the longest.`,
            ],
            qs: [
                { q: 'What does the lantern brag about?', a: 'That it shines brighter than the stars and the moon', w: ['That it is older than the farmhouse', 'That it can stop the wind', 'That the chickens like it best'], h: 'Reread paragraph 2.', s: 'The lantern says, "I am brighter than the stars. I am even brighter than that pale old moon."' },
                { q: 'What does the moon do when the lantern brags?', a: 'It says nothing at all.', w: ['It brags back even louder.', 'It hides behind a cloud.', 'It asks the wind to blow the lantern out.'], h: 'Paragraph 3 is only one sentence.', s: 'Paragraph 3: "The moon ... said nothing at all." It does not need to boast — it just keeps shining.' },
                { q: 'Which word best describes the lantern at the beginning?', a: 'boastful', w: ['humble', 'patient', 'frightened'], h: 'How does the lantern talk about itself?', s: 'The lantern brags that it is brighter than everything. A humble character would not say that.' },
                qStated(true, 'the last line, "Moral: The one who brags the loudest is not always the one who lasts the longest,"'),
                { q: 'What does the moral mean?', a: 'People who brag a lot may not be as strong or lasting as they say.', w: ['Lanterns should not be hung outside on windy nights.', 'The moon is brighter than any lantern.', 'It is good to tell everyone how great you are.'], h: 'A moral is about people in general, not about lanterns.', s: 'The moral turns the story into a lesson for everyone: big boasts do not make you last. The lantern and wind choices are only about this story, and the last choice is the opposite.' },
                { q: 'The characters in this tale are a lantern and the moon, not animals. Is it still a fable?', a: 'Yes — objects can talk in fables too, and it is short and teaches a moral.', w: ['No — a fable must have animals in it.', 'No — any story about the moon is a myth.', 'Yes — because it takes place on a farm.'], h: 'What makes a story a fable: who is in it, or what it is for?', s: 'A fable is a short story that teaches a moral. Its characters are often animals, but objects (and sometimes people) can be the characters too.' },
            ],
        },
        {
            title: 'The Oak and the Reed', topic: 'oak-reed',
            paras: [
                `A tall oak tree grew on a riverbank, and beside it, at the water's edge, grew a thin green reed.`,
                `"Poor little reed," said the oak. "The smallest breeze bends you over. Look at me. I stand straight and strong. No wind can make me bow."`,
                `The reed rustled. "I bend, but I don't break," it said softly.`,
                `One night a terrible storm roared down the valley. The reed bent low, almost flat against the water, and let the wind rush over it. The oak stood stiff and proud. It pushed against the wind with all its strength — until, with a crack like thunder, its trunk snapped, and it crashed into the river.`,
                `In the morning the sun came out. The reed slowly lifted its head and stood up again, as green as ever. The great oak lay broken in the mud.`,
            ],
            qs: [
                { q: 'How does the oak feel about the reed at the beginning?', a: 'It looks down on the reed for being weak and bending so easily.', w: ['It is jealous of the reed\'s green color.', 'It is afraid the reed will grow taller.', 'It wants the reed to shade it from the sun.'], h: 'Reread what the oak says in paragraph 2.', s: '"Poor little reed ... The smallest breeze bends you over. Look at me." The oak thinks it is better than the reed.' },
                { q: 'Why does the oak break in the storm?', a: 'It stays stiff and pushes against the wind instead of bending.', w: ['The reed pushes it over.', 'Lightning strikes its trunk.', 'The river washes away its roots.'], h: 'Reread paragraph 4. Compare what the reed does and what the oak does.', s: 'Paragraph 4: "The oak stood stiff and proud. It pushed against the wind with all its strength — until ... its trunk snapped."' },
                { q: 'What does the reed mean when it says, "I bend, but I don\'t break"?', a: 'It can give way a little and still survive.', w: ['It is about to break.', 'It is stronger than the oak in every way.', 'It wants the oak to bend too.'], h: 'Think about what happens to the reed in the storm.', s: 'In the storm the reed bends "almost flat" but stands up again in the morning: giving way is what saves it.' },
                { q: 'Which moral fits this fable best?', a: 'Sometimes giving way a little is wiser than being stiff and proud.', w: ['Oak trees should not grow beside rivers.', 'Never change your mind for anyone.', 'Many hands make light work.'], h: 'Which character survives, and why?', s: 'The bending reed survives and the proud, stiff oak breaks. "Never change your mind" is the opposite lesson; the oak-tree choice is about this story only; "many hands" fits a story about teamwork.' },
                qStated(false, 'the oak lies broken in the mud'),
                { q: 'How does the end of the fable show which character was really stronger? Use a detail.', o: 'The reed was really stronger. In the morning it "lifted its head and stood up again, as green as ever," while "the great oak lay broken in the mud."', h: 'Reread paragraph 5. What is each plant like after the storm?', s: 'A strong answer contrasts the two plants after the storm with words from paragraph 5.' },
            ],
        },
        {
            title: 'The Mouse and the Cricket', topic: 'mouse-cricket',
            paras: [
                `All summer long, a cricket sat on a warm stone and sang. "Chirp, chirp! What a lovely day!" he sang from morning until night.`,
                `Nearby, a field mouse hurried back and forth, carrying seeds and dry grass into her burrow under the roots of a tree. "Why do you work so hard?" laughed the cricket. "Come and sing with me! There is food everywhere."`,
                `"Winter is coming," said the mouse, and she kept on working.`,
                `Then the days grew short. Frost covered the field, and the last seeds were buried under snow. The cricket, cold and hungry, knocked on the mouse's door. The mouse let him in and shared her seeds, but she said, "Next summer, sing a little less and gather a little more."`,
                `<b>Moral:</b> Prepare today for what you will need tomorrow.`,
            ],
            qs: [
                { q: 'What does the cricket do all summer?', a: 'He sits on a warm stone and sings.', w: ['He gathers seeds for winter.', 'He builds a burrow under a tree.', 'He helps the mouse carry grass.'], h: 'Reread paragraph 1.', s: 'Paragraph 1: the cricket "sat on a warm stone and sang ... from morning until night."' },
                { q: 'Why does the mouse keep working?', a: 'She knows winter is coming and food will be hard to find.', w: ['She does not like the cricket\'s singing.', 'She is building a bigger house.', 'She wants to sell the seeds.'], h: 'What does the mouse say in paragraph 3?', s: '"Winter is coming," she says. When the snow comes in paragraph 4, the seeds in the field are buried.' },
                { q: 'Which words best describe the mouse?', a: 'hardworking and wise', w: ['lazy and cheerful', 'greedy and selfish', 'cold and hungry'], h: 'Both words must fit. Does the mouse share in the end?', s: 'She works all summer and plans ahead (hardworking, wise). She shares her seeds, so she is not greedy. "Cold and hungry" describes how the cricket feels.' },
                qStated(true, 'the last line, "Moral: Prepare today for what you will need tomorrow,"'),
                { q: 'What does the moral mean?', a: 'Plan ahead so you will have what you need later.', w: ['Mice are smarter than crickets.', 'Singing is always a waste of time.', 'Never let anyone into your home.'], h: 'Put the moral in everyday words. It is about everyone, not just mice.', s: 'To "prepare today for tomorrow" means to plan ahead. The other choices are about this story only, go too far, or are not in the fable at all.' },
                { q: 'In paragraph 3, which three words does the mouse say that show she plans ahead? Write them.', t: 'Winter is coming', acc: ['Winter is coming', 'Winter is coming said the mouse'], h: 'Find the words in quotation marks in paragraph 3.', s: '"Winter is coming" shows that the mouse is thinking about what she will need later.' },
            ],
        },
        {
            title: 'The Young Crab and His Mother', topic: 'crab-mother',
            paras: [
                `On a sandy beach, a mother crab watched her young son scuttle across the sand. Like all crabs, he moved sideways: left, left, left, then right, right, right.`,
                `"Child," said the mother, "why do you walk in that silly sideways way? Walk straight forward, the way a proper crab should."`,
                `"Yes, Mother," said the young crab. "I will try. But please show me how. Walk straight ahead, and I will follow right behind you."`,
                `The mother crab lifted her claws and set out across the sand. Left, left, left. She tried again. Right, right, right. No matter how hard she tried, she could only walk sideways, just as her son did.`,
                `She stopped and was quiet for a long time. Then she clicked her claws and said, "Walk the way you walk, child. From now on, I will teach with my feet before I teach with my mouth."`,
            ],
            qs: [
                { q: 'What does the mother crab want her son to do?', a: 'Walk straight forward', w: ['Walk faster', 'Stay out of the water', 'Follow the other crabs'], h: 'Reread paragraph 2.', s: 'She says, "Walk straight forward, the way a proper crab should."' },
                { q: 'Why can\'t the mother crab show her son how to walk straight?', a: 'She can only walk sideways too.', w: ['She is too tired to walk.', 'The sand is too hot.', 'She does not want to be seen.'], h: 'Reread paragraph 4.', s: 'Paragraph 4: "No matter how hard she tried, she could only walk sideways, just as her son did."' },
                { q: 'What does the mother mean by "I will teach with my feet before I teach with my mouth"?', a: 'She will show how to do something before she tells others to do it.', w: ['She will stop teaching her son anything.', 'She will learn to walk on her claws.', 'Feet are more important than mouths.'], h: 'Feet = what you DO. Mouth = what you SAY.', s: 'Teaching "with my feet" means by her own example. She learned she cannot ask her son to do what she cannot do herself.' },
                { q: 'Which moral fits this fable best?', a: 'Teach others by your own example, not only by your words.', w: ['Crabs should learn to walk forward.', 'Tell others what to do, even if you cannot do it yourself.', 'Slow and steady wins the race.'], h: 'What did the mother learn? Say it as a lesson for anyone.', s: 'The mother learns to set an example first. The crab choice is about this story only, the second choice is the opposite, and "slow and steady" belongs to a race story.' },
                { q: 'Which saying matches the lesson of this fable?', a: 'Actions speak louder than words.', w: ['Look before you leap.', 'Many hands make light work.', 'Don\'t count your chickens before they hatch.'], h: 'The mother\'s words did not work. What would have worked better — words or actions?', s: 'Her words ("Walk straight!") meant nothing when her own actions showed sideways walking: actions speak louder than words.' },
            ],
        },
        {
            title: 'The Sparrow and the Peacock', topic: 'sparrow-peacock',
            paras: [
                `A peacock strutted across a palace garden, spreading his tail like a fan of green and gold. A plain brown sparrow sat on the garden wall.`,
                `"How dull you are," the peacock said with a sniff. "Brown, brown, brown. No one ever stops to look at you. When I open my tail, everyone gasps."`,
                `"That may be true," chirped the sparrow. "But because no one watches me, I can watch everything."`,
                `Just then the sparrow saw a fox slinking through the rosebushes toward the peacock. "Fox! Fox!" she cried. The peacock spun around. His long tail dragged on the ground and slowed him down, but because the sparrow had warned him early, he flapped up onto the wall just as the fox leaped. The fox's teeth snapped shut on empty air.`,
                `The peacock sat beside the sparrow, his heart pounding. "Thank you, little friend," he said quietly. "I will never laugh at your brown feathers again."`,
                `<b>Moral:</b> Do not look down on others because they seem plain.`,
            ],
            qs: [
                { q: 'Why does the peacock think he is better than the sparrow?', a: 'His tail is beautiful and everyone admires it.', w: ['He can fly higher than the sparrow.', 'He is older and wiser.', 'He lives in a palace garden and she does not.'], h: 'Reread paragraph 2.', s: 'He says, "When I open my tail, everyone gasps," and calls the sparrow dull.' },
                { q: 'What does the sparrow mean by "because no one watches me, I can watch everything"?', a: 'Being plain lets her notice what is going on around her.', w: ['She is sad that nobody looks at her.', 'She wants to be as colorful as the peacock.', 'She is spying on the peacock.'], h: 'What does the sparrow notice in the very next paragraph?', s: 'Nobody pays attention to her, so she is free to keep watch — and she is the one who spots the fox.' },
                { q: 'How does the peacock escape from the fox?', a: 'The sparrow warns him early, so he gets onto the wall in time.', w: ['He scares the fox with his tail.', 'The sparrow fights the fox.', 'He hides in the rosebushes.'], h: 'Reread paragraph 4.', s: 'His tail slows him down, "but because the sparrow had warned him early, he flapped up onto the wall."' },
                { q: 'How does the peacock change?', a: 'He goes from proud and rude to grateful and respectful.', w: ['He goes from grateful to proud and rude.', 'He goes from brave to frightened.', 'He does not change at all.'], h: 'Compare what he says in paragraph 2 with what he says in paragraph 5.', s: 'At first he mocks the sparrow; at the end he thanks her and promises never to laugh at her again. The second choice has the change backwards.' },
                qStated(true, 'the last line, "Moral: Do not look down on others because they seem plain,"'),
                { q: 'Which saying means almost the same as this moral?', a: 'Don\'t judge a book by its cover.', w: ['Haste makes waste.', 'Too many cooks spoil the broth.', 'Better late than never.'], h: 'The moral is about judging by looks.', s: 'Both say: do not judge someone by how they look on the outside.' },
            ],
        },
        {
            title: 'The Dog and His Reflection', topic: 'dog-reflection',
            paras: [
                `A dog trotted home from the butcher's shop with a big, meaty bone in his mouth. He was very pleased with himself.`,
                `His path crossed a narrow footbridge over a still, clear stream. Halfway across, the dog looked down. There in the water he saw another dog holding another bone — and that bone looked even bigger than his own!`,
                `"I want that one too," thought the greedy dog. He opened his jaws wide to snap at the other dog's bone. Splash! His own bone dropped into the stream and sank out of sight. The other dog, of course, was only his reflection, and its bone vanished in the ripples.`,
                `The dog walked home with nothing at all.`,
            ],
            qs: [
                { q: 'What does the dog really see in the water?', a: 'His own reflection', w: ['A real dog with a bigger bone', 'A fish swimming by', 'The butcher\'s dog'], h: 'Reread the end of paragraph 3.', s: '"The other dog, of course, was only his reflection."' },
                { q: 'Why does the dog open his mouth?', a: 'He wants to grab the bone he sees in the water too.', w: ['He wants to bark at the other dog to scare it away.', 'He is going to drink from the stream.', 'He is tired of carrying the bone.'], h: 'What does the dog think in paragraph 3?', s: '"I want that one too," he thinks, and he opens his jaws "to snap at the other dog\'s bone."' },
                { q: 'Which word best describes the dog?', a: 'greedy', w: ['generous', 'careful', 'lazy'], h: 'He already has a big bone. What does he want?', s: 'He has a bone but wants another one too — that is greedy. The fable even calls him "the greedy dog."' },
                { q: 'Which moral fits this fable best?', a: 'If you are greedy for more, you may lose what you already have.', w: ['Dogs should not walk across bridges.', 'Always try to get the biggest share.', 'Two heads are better than one.'], h: 'What did the dog have at the start, and what did he have at the end?', s: 'He started with a bone and ended with nothing because he wanted more. The bridge choice is about this story only; "the biggest share" is the opposite lesson.' },
                qStated(false, 'the dog walks home with nothing'),
                { q: 'Write the moral of this fable in your own words. Do not mention the dog, the bone or the stream.', o: 'Being greedy can make you lose what you already have.', c: ['Is one complete sentence', 'Gives a lesson for anyone — no dog, bone or stream', 'Fits what happened to the dog'], lines: 2, h: 'Start with what the dog did wrong, then make it about everyone: "If you…" or "Being… can…"', s: 'A moral is a general lesson. The dog lost his bone because he wanted more, so the lesson is about greed.' },
            ],
        },
        {
            title: 'The Mouse and the Bull', topic: 'mouse-bull',
            paras: [
                `A bull lay resting in a barn when a little mouse ran across the straw and nipped him on the nose.`,
                `The bull leaped up, bellowing with rage. He stamped and snorted and charged after the mouse. But the mouse darted into a tiny hole in the barn wall. The bull butted the wall with his great horns again and again until his head ached, but he could not reach her.`,
                `At last the bull sank down in the straw, panting. Then the mouse poked her head out of the hole. "You are a hundred times bigger than I am," she said, "and a hundred times stronger. But today you could not catch me, and you wore yourself out trying."`,
                `The bull grumbled, but he knew she was right.`,
            ],
            qs: [
                { q: 'How does the bull feel when the mouse nips him?', a: 'furious', w: ['calm', 'sleepy', 'proud'], h: 'Look at the words "bellowing with rage."', s: '"Rage" means great anger, and he stamps, snorts and charges: he is furious.' },
                { q: 'Why can\'t the bull catch the mouse?', a: 'She hides in a hole that is far too small for him.', w: ['She runs faster than he does.', 'The farmer stops him.', 'He falls asleep in the straw.'], h: 'Reread paragraph 2.', s: 'The mouse "darted into a tiny hole in the barn wall," and the bull could not reach her.' },
                { q: 'What happens to the bull when he keeps butting the wall?', a: 'He wears himself out and gets a headache.', w: ['He breaks a hole in the wall.', 'He catches the mouse.', 'He knocks the barn down.'], h: 'Look at the end of paragraph 2 and the start of paragraph 3.', s: 'He butts the wall "until his head ached" and then "sank down in the straw, panting."' },
                { q: 'Which moral fits this fable best?', a: 'Being big and strong does not mean you will always win.', w: ['Mice should not bite bulls.', 'The biggest one always wins in the end.', 'A stitch in time saves nine.'], h: 'The mouse explains the lesson in paragraph 3. Make it about everyone.', s: 'The huge bull cannot beat the tiny mouse. "The biggest always wins" is the opposite; the mouse choice is only about this story.' },
                qStated(false, 'the bull grumbles but knows the mouse is right'),
                { q: 'Which sentence from the fable best supports the moral? Explain your choice.', o: '"But today you could not catch me, and you wore yourself out trying." This shows that the bull\'s size and strength did not help him win.', h: 'Look for the sentence where the mouse compares their sizes and tells what happened.', s: 'A strong answer quotes the mouse in paragraph 3 and explains that size and strength were not enough.' },
            ],
        },
        {
            title: 'The Fox and the Crane', topic: 'fox-crane',
            paras: [
                `Fox liked to play tricks. One day he invited Crane to dinner. "I've made my best soup," he said with a grin.`,
                `When Crane arrived, Fox served the soup on two wide, flat plates. Fox lapped up his soup in a few quick licks. But Crane, with her long, thin beak, could only dip the tip into the shallow soup. She went home as hungry as she came. "Too bad you didn't like it," said Fox, smirking.`,
                `A week later, Crane invited Fox to dinner. The smell of fish stew filled her kitchen. She served it in two tall jars with narrow necks. Crane slid her long beak down into her jar and ate every bite. Fox could only lick around the rim of his jar. He went home with an empty, growling stomach.`,
                `"I learned this trick from you," Crane called after him.`,
                `<b>Moral:</b> Those who play tricks on others should expect to be tricked in return.`,
            ],
            qs: [
                { q: 'What trick does Fox play on Crane?', a: 'He serves soup on flat plates that her long beak cannot use.', w: ['He puts salt in her soup.', 'He eats her soup while she is not looking.', 'He serves the soup in tall jars.'], h: 'Reread paragraph 2.', s: 'Fox serves the soup on "wide, flat plates," and Crane can only dip the tip of her beak into it.' },
                { q: 'How does Crane get even with Fox?', a: 'She serves stew in tall jars that his snout cannot fit into.', w: ['She refuses to visit him again.', 'She tells all the other animals about his trick.', 'She eats his dinner while he is away.'], h: 'Reread paragraph 3.', s: 'Crane serves fish stew "in two tall jars with narrow necks," and Fox can only lick the rim.' },
                { q: 'Why is Crane\'s plan clever?', a: 'She uses the same kind of trick that Fox used on her.', w: ['She cooks better food than Fox does.', 'She makes Fox say he is sorry.', 'She invites all of Fox\'s friends.'], h: 'What does Crane call after Fox in paragraph 4?', s: '"I learned this trick from you." She serves food in a dish only she can eat from — just as Fox did.' },
                qStated(true, 'the last line, "Moral: Those who play tricks on others should expect to be tricked in return,"'),
                { q: 'What does the moral mean?', a: 'If you treat others unfairly, they may treat you the same way.', w: ['Never eat soup from a plate.', 'Foxes and cranes cannot be friends.', 'Always share your dinner with your neighbors.'], h: 'Say the moral in your own words. It should fit people, not just foxes.', s: 'Fox tricked Crane and got the same trick back. The other choices are about plates, foxes and cranes, or a different lesson.' },
                { q: 'Which words best describe Fox at the beginning?', a: 'sly and unkind', w: ['generous and kind', 'shy and quiet', 'honest and fair'], h: 'Look at what Fox does and how he speaks in paragraph 2.', s: 'He plays a trick on purpose and smirks when Crane goes home hungry: sly and unkind.' },
            ],
        },
        {
            title: 'The Milkmaid and Her Pail', topic: 'milkmaid',
            paras: [
                `Early one morning, a girl named Mabel set out for the market with a pail of fresh milk balanced on her head. As she walked, she began to dream.`,
                `"I will sell this milk and buy a dozen eggs," she said to herself. "The eggs will hatch into chicks. When the chicks grow up, I will sell them and buy a fine new dress. At the fair, everyone will admire me, and I will toss my head like this—"`,
                `She tossed her head. The pail wobbled, tipped and fell. All the milk splashed onto the dusty road.`,
                `Mabel stared at the white puddle. Gone was the milk — and gone were the eggs, the chicks and the fine new dress, too.`,
                `<b>Moral:</b> Don't count your chickens before they hatch.`,
            ],
            qs: [
                { q: 'This fable has a girl in it, not animals. What makes it a fable?', a: 'It is short and teaches a lesson in a stated moral.', w: ['It has talking animals.', 'It explains why milk is white.', 'It is about a real queen who lived long ago.'], h: 'What is a fable FOR?', s: 'A fable is a short story that teaches a moral. Most fables have animals, but some have people.' },
                { q: 'Put Mabel\'s daydream in order. Write the letters. &nbsp; A. buy a new dress &nbsp; B. buy eggs &nbsp; C. sell the milk &nbsp; D. the chicks grow up', sq: ['C', 'B', 'D', 'A'], h: 'Reread paragraph 2 and follow her plan step by step.', s: 'She plans to sell the milk (C), buy eggs (B), raise the chicks until they grow up (D), and then buy a dress (A).' },
                { q: 'Why does the milk spill?', a: 'Mabel tosses her head while she is daydreaming.', w: ['Someone bumps into her on the road.', 'The pail has a hole in it.', 'She trips over a stone.'], h: 'Reread paragraphs 2 and 3.', s: 'She acts out her dream — "I will toss my head like this" — and the pail falls.' },
                qStated(true, 'the last line, "Moral: Don\'t count your chickens before they hatch,"'),
                { q: 'What does the moral mean?', a: 'Don\'t count on good things before they have really happened.', w: ['Never carry milk on your head.', 'Chickens should be counted every day.', 'Always make big plans for the future.'], h: 'Mabel "counted" chicks from eggs she did not even have yet.', s: 'It means do not depend on something that has not happened yet. The first two choices take the words too literally.' },
                { q: 'Which word best describes Mabel on her walk?', a: 'daydreaming', w: ['careful', 'grumpy', 'sleepy'], h: 'What is she busy doing in her head?', s: '"As she walked, she began to dream" — and she stops paying attention to the pail.' },
            ],
        },
        {
            title: 'The Talkative Turtle', topic: 'turtle-fly',
            paras: [
                `A turtle lived in a pond with two ducks who were his best friends. The turtle loved to talk. He talked from sunrise until the stars came out.`,
                `One dry summer the pond began to shrink. "We will fly to a big lake over the hills," said the ducks. "But how can you come, Turtle? You cannot fly."`,
                `The turtle had an idea. "Hold a stick between your beaks," he said, "and I will bite the middle. Then you can carry me." The ducks agreed, but they warned him, "Whatever happens, do not open your mouth!"`,
                `Up they went, over the fields and a village. Children below pointed and laughed. "Look! Two ducks are carrying a turtle on a stick!" The turtle could not stand it. "Mind your own business!" he shouted — and down he fell. He landed with a plop in a muddy puddle, far from the lake and far from his friends.`,
            ],
            qs: [
                { q: 'What warning do the ducks give the turtle?', a: 'Do not open your mouth, whatever happens.', w: ['Do not look down at the village.', 'Hold on to the stick with your feet.', 'Do not fly too close to the sun.'], h: 'Reread the end of paragraph 3.', s: 'The ducks say, "Whatever happens, do not open your mouth!"' },
                { q: 'Why does the turtle fall?', a: 'He opens his mouth to shout at the children.', w: ['The stick breaks in half.', 'The ducks get tired and drop him.', 'A strong wind blows him off.'], h: 'What does the turtle do right before "down he fell"?', s: 'He shouts, "Mind your own business!" Opening his mouth makes him let go of the stick.' },
                { q: 'Which of the turtle\'s traits causes his trouble?', a: 'He talks too much.', w: ['He is too slow.', 'He is afraid of heights.', 'He is greedy for food.'], h: 'Look at paragraph 1. The author tells you this trait on purpose.', s: '"The turtle loved to talk." That is exactly what makes him fall.' },
                { q: 'Which sentence shows the turtle ignoring the warning?', a: '"Mind your own business!" he shouted.', w: ['"Hold a stick between your beaks," he said.', '"We will fly to a big lake over the hills."', 'Children below pointed and laughed.'], h: 'The warning was about opening his mouth. When does he open it?', s: 'Shouting means opening his mouth — exactly what the ducks told him not to do.' },
                { q: 'Which moral fits this fable best?', a: 'Sometimes it is wiser to keep quiet.', w: ['Turtles should never travel.', 'Always answer back when people laugh at you.', 'The early bird catches the worm.'], h: 'What should the turtle have done when the children laughed?', s: 'If he had stayed quiet, he would have reached the lake. "Always answer back" is the opposite lesson.' },
                qStated(false, 'the turtle lands far from the lake and his friends'),
            ],
        },
        {
            title: 'The Wind and the Sun', topic: 'wind-sun',
            paras: [
                `The North Wind and the Sun once argued about which of them was stronger. "I can knock down trees," roared the Wind. "I can melt the snow from the mountains," said the Sun calmly.`,
                `Just then a traveler came walking along the road, wrapped in a warm coat. "Let's settle it," said the Sun. "Whoever can make that traveler take off his coat is the stronger."`,
                `The Wind went first. He blew a freezing blast. The traveler shivered and pulled his coat tighter. The Wind howled harder and harder, but the harder he blew, the tighter the man held his coat around him. At last the Wind gave up.`,
                `Then the Sun came out from behind a cloud and shone gently down. The air grew warm. The traveler loosened his collar. The Sun shone a little warmer. Soon the traveler wiped his brow, took off his coat and sat down in the shade of a tree.`,
                `<b>Moral:</b> Gentle kindness often succeeds where force fails.`,
            ],
            qs: [
                { q: 'What are the Wind and the Sun arguing about?', a: 'Which of them is stronger', w: ['Which of them is older', 'Who should rule the sky', 'Who the traveler likes best'], h: 'Reread the first sentence.', s: 'They "argued about which of them was stronger."' },
                { q: 'What happens when the Wind blows harder?', a: 'The traveler holds his coat even tighter.', w: ['The traveler\'s coat blows away.', 'The traveler runs to a tree.', 'The Sun hides behind a cloud.'], h: 'Reread paragraph 3.', s: '"The harder he blew, the tighter the man held his coat around him."' },
                { q: 'How does the Sun win the contest?', a: 'It shines gently until the traveler is warm enough to take off his coat.', w: ['It burns the coat off the traveler.', 'It makes the Wind stop blowing.', 'It asks the traveler to take off his coat.'], h: 'Reread paragraph 4.', s: 'The Sun "shone gently," then "a little warmer," until the traveler took off his coat himself.' },
                qStated(true, 'the last line, "Moral: Gentle kindness often succeeds where force fails,"'),
                { q: 'Which situation shows the same lesson as this fable?', a: 'A coach who encourages a nervous player gets better results than one who yells.', w: ['A runner who trains every day wins a race.', 'A girl who saves her allowance buys a new bike.', 'A boy who brags about his kite loses it in the wind.'], h: 'The lesson is about gentle ways working better than forceful ones. Which choice compares the two?', s: 'Encouraging (gentle) works better than yelling (force), just as the Sun\'s warmth beat the Wind\'s blasts. The other choices teach other lessons.' },
                { q: 'Which word best describes the way the Sun acts?', a: 'patient', w: ['rough', 'angry', 'careless'], h: 'Does the Sun rush or force anything?', s: 'The Sun speaks calmly and warms the air little by little: it is patient. The Wind is the rough, angry one.' },
            ],
        },
    ];

    // ── Tales to read (level 3): myths, legends, trickster, pourquoi, fairy, tall and cumulative tales ──
    const TALES = [
        {
            title: 'The Weaver Who Challenged a Goddess', topic: 'arachne',
            paras: [
                `Long ago in ancient Greece, a young woman named Arachne was the finest weaver in all the land. People traveled for days to watch her fingers fly across the loom. "Surely the goddess Athena taught you," they said, for Athena was the goddess of wisdom and of weaving.`,
                `Arachne tossed her head. "No one taught me. I am a better weaver than Athena herself. Let her come and try to beat me!"`,
                `The next day an old woman leaning on a cane hobbled up to the loom. "Child," she said, "be proud of your skill, but do not boast that you are better than a goddess. Ask her pardon while you can." Arachne only laughed. Suddenly the old woman stood tall, and her rags became shining robes. It was Athena!`,
                `The contest began. Athena wove a picture of the gods in all their glory. Arachne wove a cloth so perfect that even Athena could not find a single flaw — but its pictures made fun of the gods.`,
                `Athena's eyes flashed. She touched Arachne with her spindle. Arachne shrank smaller and smaller, her arms grew thin and many, and she became the first spider. To this day, the Greeks said, Arachne's children spin fine threads in every corner of the world.`,
            ],
            qs: [
                { q: 'What kind of traditional tale is this?', a: 'a myth', w: ['a fable', 'a tall tale', 'a legend'], h: 'Who is in the story? Does a god or goddess appear?', s: 'It is a myth: a goddess with magic powers is a main character, and the story explains something in nature (spiders).' },
                { q: 'Which detail best shows that this story is a myth?', a: 'A goddess appears and uses her powers.', w: ['Arachne is a skilled weaver.', 'People travel for days to watch her.', 'The contest takes place at a loom.'], h: 'Which detail could only happen in a myth?', s: 'Gods and goddesses with superhuman powers are the sign of a myth. The other details could be in many kinds of stories.' },
                { q: 'Which pattern from traditional tales appears in paragraph 3?', a: 'Someone in disguise gives a warning that is ignored.', w: ['Three sisters each try the same task.', 'A small animal tricks a bigger one.', 'A foolish wish comes true.'], h: 'Who is the old woman really? What does she tell Arachne to do?', s: 'Athena comes disguised as an old woman and warns Arachne. Arachne laughs and ignores her.' },
                { q: 'What does this myth explain?', a: 'why spiders spin threads', w: ['how weaving was invented', 'why goddesses wear robes', 'why old people use canes'], h: 'Read the last sentence.', s: 'It ends: "Arachne\'s children spin fine threads in every corner of the world" — it explains spiders.' },
                { q: 'Which word best describes Arachne?', a: 'boastful', w: ['humble', 'lazy', 'timid'], h: 'What does Arachne say about herself in paragraph 2?', s: '"I am a better weaver than Athena herself" — she brags about her skill.' },
                { q: 'Scientists call spiders and their relatives <b>arachnids</b>. Why is this a good name?', a: 'In the myth, Arachne became the first spider.', w: ['Arachne was a scientist who studied spiders.', 'Athena loved spiders more than any other animal.', 'Arachne wove a picture of spiders in the contest.'], h: 'What happened to Arachne at the end?', s: 'The word arachnid comes from her name, because the myth says she was turned into the first spider.' },
            ],
        },
        {
            title: 'Wings of Wax', topic: 'daedalus',
            paras: [
                `Long ago, on the island of Crete, there lived a clever inventor named Daedalus and his son, Icarus. King Minos would not let them leave the island, and his soldiers guarded every ship.`,
                `"The king rules the land and the sea," said Daedalus, "but he does not rule the sky." For many weeks he gathered the feathers that seabirds dropped. He laid them in rows and held them together with wax until he had made two pairs of great wings.`,
                `Before they took off, Daedalus warned his son. "Fly in the middle of the sky. If you fly too low, the sea spray will soak your feathers. If you fly too high, the sun will melt the wax."`,
                `Father and son leaped from a cliff and soared over the waves. Icarus laughed with joy. He swooped and climbed, higher and higher, forgetting every word his father had said. Closer to the sun he flew, until the wax began to soften and drip. One by one the feathers slipped away, and Icarus tumbled down into the sea.`,
                `Daedalus flew on alone, sad and tired. People still call that part of the sea the Icarian Sea, after the boy who flew too high.`,
            ],
            qs: [
                { q: 'Why does Daedalus make the wings?', a: 'King Minos will not let them leave the island by ship.', w: ['He wants to win a flying race.', 'He wants to visit the sun.', 'The king orders him to build wings.'], h: 'Reread paragraphs 1 and 2.', s: 'Soldiers guard every ship, so Daedalus escapes by sky: "he does not rule the sky."' },
                { q: 'What warning does Daedalus give his son?', a: 'Fly in the middle — not too low and not too high.', w: ['Fly as high as you can.', 'Stay close to the water.', 'Never fly at night.'], h: 'Reread paragraph 3.', s: 'Too low and the spray soaks the feathers; too high and the sun melts the wax.' },
                { q: 'Why do the feathers come loose?', a: 'Icarus flies so close to the sun that the wax melts.', w: ['The sea spray soaks them.', 'King Minos\'s soldiers shoot at them.', 'Daedalus used too little wax.'], h: 'Reread paragraph 4.', s: '"Closer to the sun he flew, until the wax began to soften and drip."' },
                { q: 'Which pattern from traditional tales does this story use?', a: 'A warning is ignored.', w: ['A test of kindness in disguise', 'The youngest of three brothers succeeds', 'A small animal tricks a bigger one'], h: 'Did Icarus do what his father told him?', s: 'Daedalus warns him; Icarus forgets "every word his father had said."' },
                { q: 'What lesson does this myth teach?', a: 'Ignoring wise advice can lead to disaster.', w: ['Never build wings out of feathers.', 'Always aim as high as you can.', 'Kings should let people leave.'], h: 'Why did things go wrong for Icarus?', s: 'Icarus fell because he ignored his father\'s warning. "Always aim as high as you can" is the opposite of what the story shows.' },
                { q: 'Which word best describes Daedalus?', a: 'clever', w: ['careless', 'cruel', 'lazy'], h: 'What does Daedalus invent, and how?', s: 'He invents a way to escape by building wings from feathers and wax: he is clever. Icarus, not Daedalus, is careless.' },
            ],
        },
        {
            title: 'The King Who Loved Gold', topic: 'midas',
            paras: [
                `Long ago in the land of Phrygia, in what is now the country of Turkey, there lived a king named Midas. He had a fine palace and a garden full of red roses, but he loved gold more than anything.`,
                `One day Midas was kind to an old friend of the god Dionysus. To thank him, the god offered Midas one wish. "I wish," said Midas, "that everything I touch would turn to gold!" "Are you sure?" asked the god. "I am sure," said Midas.`,
                `At first Midas was delighted. He touched a twig, and it turned to gold. He touched a stone, a chair, a rose — gold, gold, gold! But when he sat down to dinner, his bread turned to gold in his hand, and his water became a lump of metal on his lips. Midas could not eat or drink.`,
                `Hungry and frightened, Midas begged the god to take the wish back. "Go and wash in the River Pactolus," said Dionysus. Midas plunged into the river, and the golden touch flowed out of him and into the water.`,
                `From that day on, people said, the sand of the River Pactolus sparkled with gold. And Midas loved his red roses more than all the gold in the world.`,
            ],
            qs: [
                { q: 'What does Midas wish for?', a: 'That everything he touches will turn to gold', w: ['That he will live forever', 'That his roses will never die', 'That he will become a god'], h: 'Reread paragraph 2.', s: '"I wish that everything I touch would turn to gold!"' },
                { q: 'Which pattern from traditional tales does this myth use?', a: 'A foolish wish', w: ['A trick that backfires on a trickster', 'A chain of events that keeps growing', 'The youngest child succeeds'], h: 'Was the wish a good idea?', s: 'Midas wishes for something that seems wonderful but turns out to be a disaster: a foolish wish.' },
                { q: 'Why does the golden touch become a problem?', a: 'His food and drink turn to gold, so he cannot eat or drink.', w: ['Thieves try to steal his gold.', 'His roses lose their smell.', 'The god takes his palace away.'], h: 'Reread paragraph 3.', s: 'His bread turns to gold and his water becomes metal: "Midas could not eat or drink."' },
                { q: 'What does this myth explain?', a: 'why there is gold in the sand of a river', w: ['why roses are red', 'how gold was first made', 'why kings wear crowns'], h: 'Read paragraph 5.', s: 'The golden touch flows into the River Pactolus, and "the sand ... sparkled with gold."' },
                { q: 'How does Midas change?', a: 'He goes from loving gold above all to valuing simple things.', w: ['He goes from valuing simple things to loving gold.', 'He goes from kind to cruel.', 'He does not change at all.'], h: 'Compare the first and last sentences of the myth.', s: 'At first "he loved gold more than anything"; at the end he loves his roses "more than all the gold in the world." The second choice has it backwards.' },
                { q: 'Today, people say someone has "the Midas touch." What does this mean?', a: 'Everything the person tries turns out to be a success.', w: ['The person breaks everything he or she touches.', 'The person is always hungry.', 'The person is very good at gardening.'], h: 'In the myth, everything Midas touched turned into something valuable.', s: 'Someone with "the Midas touch" turns everything into success — especially into money.' },
            ],
        },
        {
            title: 'Why Winter Comes', topic: 'persephone',
            paras: [
                `The ancient Greeks told this story to explain the seasons. Long ago, Demeter, the goddess of the harvest, made the grain grow tall and the fruit trees heavy. Her daughter, Persephone, spent her days picking flowers in sunny meadows, and in those days it was always summer.`,
                `One day the ground split open, and Hades, the king of the underworld, rode out in a black chariot. He carried Persephone down to his dark kingdom to be his queen.`,
                `Demeter searched the whole world for her daughter. In her sorrow she forgot the fields. Crops withered, leaves fell, and frost covered the land. People grew hungry.`,
                `At last Zeus, the king of the gods, ordered Hades to send Persephone home. But there was a rule: anyone who ate food in the underworld must stay there. Persephone had eaten six pomegranate seeds. So Zeus decided that she would spend six months of every year with Hades and six months with her mother.`,
                `Now, each year when Persephone goes below, Demeter grieves, and the earth grows cold and bare. When Persephone returns, Demeter rejoices, and flowers bloom again. And that, the Greeks said, is why we have winter and spring.`,
            ],
            qs: [
                { q: 'What kind of traditional tale is this?', a: 'a myth', w: ['a fable', 'a tall tale', 'a legend'], h: 'Who are the main characters?', s: 'Gods and goddesses (Demeter, Hades, Zeus) are the main characters, and the story explains part of nature. That makes it a myth.' },
                { q: 'What does this myth explain?', a: 'why the seasons change', w: ['why pomegranates have seeds', 'how the underworld was made', 'why Zeus is king of the gods'], h: 'Read the first sentence and the last sentence.', s: 'The first sentence says it was told "to explain the seasons," and the last says "that ... is why we have winter and spring."' },
                { q: 'Why do the crops wither in paragraph 3?', a: 'Demeter is so sad that she forgets to care for the fields.', w: ['Zeus sends a drought.', 'Hades freezes the land.', 'Persephone picks all the flowers.'], h: 'Look for the word "sorrow."', s: '"In her sorrow she forgot the fields. Crops withered..." Demeter\'s grief is the cause.' },
                { q: 'Why can\'t Persephone come home for the whole year?', a: 'She ate food in the underworld, and anyone who does must stay.', w: ['Hades will not let her go at all.', 'She wants to stay in the underworld.', 'Demeter does not find her.'], h: 'Reread the rule in paragraph 4.', s: 'The rule says "anyone who ate food in the underworld must stay there," and she had eaten six seeds.' },
                { q: 'Which detail shows that this is a myth and not a legend?', a: 'Its characters are gods who control nature.', w: ['It takes place long ago.', 'A mother searches for her daughter.', 'It has a sad part and a happy part.'], h: 'A legend is about a human hero who may have lived. What is different here?', s: 'Gods controlling the seasons is the sign of a myth. Legends and many other tales can also be set long ago and have sad and happy parts.' },
                { q: 'Explain how Demeter\'s feelings cause the seasons. Use details from the myth.', o: 'When Persephone goes to the underworld, Demeter "grieves, and the earth grows cold and bare," which is winter. When Persephone returns, Demeter "rejoices, and flowers bloom again," which is spring.', h: 'Reread paragraph 5. What happens when Demeter is sad, and when she is happy?', s: 'A strong answer links sadness → winter and joy → spring with words from paragraph 5.' },
            ],
        },
        {
            title: 'Johnny Appleseed', topic: 'appleseed',
            paras: [
                `More than two hundred years ago, a real man named John Chapman walked west into the wild lands of Ohio and Indiana. He carried a sack of apple seeds over his shoulder, and people soon called him Johnny Appleseed.`,
                `Johnny planted apple nurseries wherever he went — small fields of young trees. Families moving west could buy or trade for the young trees and plant them on their new farms.`,
                `Over the years, the stories about Johnny grew and grew. People said he walked barefoot through the snow because his feet were as tough as leather. They said he wore a tin cooking pot on his head for a hat. They said he was such a friend to animals that he would not harm even a mosquito. Some said he planted every apple tree between Pennsylvania and the Mississippi River.`,
                `Not all of these stories are true. Johnny did not plant every apple tree, and no one knows for sure about the pot. But he really did plant many thousands of young trees, and he really was known for his kindness and his simple way of life.`,
                `Today, towns in Ohio and Indiana hold apple festivals in his honor. The real man has become a legend.`,
            ],
            qs: [
                { q: 'What kind of traditional tale is this?', a: 'a legend', w: ['a myth', 'a fable', 'a fairy tale'], h: 'Was Johnny a real person? Did the stories about him grow?', s: 'A legend is about a hero who really lived (or may have), with real places named, and deeds that grew bigger in the telling.' },
                { q: 'Which detail best shows that this story is a legend?', a: 'It is about a real man whose deeds grew bigger each time they were told.', w: ['A talking animal teaches a lesson.', 'It explains why apples are red.', 'A god grants a wish.'], h: 'Read paragraphs 3 and 4.', s: 'A real man + stories that "grew and grew" = a legend.' },
                { q: 'Which of these is most likely an exaggeration that grew in the telling?', a: 'He planted every apple tree between Pennsylvania and the Mississippi River.', w: ['He planted apple nurseries in Ohio and Indiana.', 'His real name was John Chapman.', 'Towns hold apple festivals in his honor.'], h: 'Paragraph 4 tells you one story that is not true.', s: 'Paragraph 4 says, "Johnny did not plant every apple tree." The other choices are facts the passage says are true.' },
                { q: 'Why did families moving west want Johnny\'s young trees?', a: 'They could plant them on their new farms.', w: ['They wanted to sell the apples to Johnny.', 'They used the wood to build houses.', 'They needed shade on the trail.'], h: 'Reread paragraph 2.', s: 'Families "could buy or trade for the young trees and plant them on their new farms."' },
                { q: 'Based on this passage, which sentence is true about legends?', a: 'A legend can be based on a real person, but some parts may not be true.', w: ['Legends are always completely made up.', 'Every part of a legend is true.', 'Legends are only about gods.'], h: 'Paragraph 4 tells what is true and what is not.', s: 'Johnny was real and did plant thousands of trees, but some stories (every apple tree) are not true. Legends mix truth and exaggeration.' },
                { q: 'Which words best describe Johnny Appleseed in the stories?', a: 'kind and hardworking', w: ['greedy and lazy', 'boastful and rude', 'shy and fearful'], h: 'Both words must fit what the passage says about him.', s: 'He planted thousands of trees (hardworking) and "was known for his kindness."' },
            ],
        },
        {
            title: 'Robin Hood and the Golden Arrow', topic: 'robin-hood',
            paras: [
                `Long ago in England, people told stories about Robin Hood, an outlaw who lived with his band of Merry Men in Sherwood Forest, near the town of Nottingham. The stories said he took from the greedy rich and gave to the poor. No one knows for sure whether a real Robin Hood ever lived, but the forest and the town are real.`,
                `The Sheriff of Nottingham wanted to catch Robin more than anything. "Robin can never resist a contest," he said. So he announced an archery match. The prize would be an arrow made of gold.`,
                `Robin's friends begged him not to go. "It's a trap," said Little John. But Robin only smiled. He put on a ragged cloak, pulled a hood low over his face and walked into town as a poor stranger.`,
                `One by one, the archers shot. Robin's arrow struck the very center of the target. The crowd cheered, and the Sheriff himself handed the golden arrow to the ragged stranger — without ever guessing who he was.`,
                `That night, an arrow flew over the Sheriff's wall and landed at his feet. Tied to it was a note: "Thank you for the golden arrow. — Robin Hood."`,
            ],
            qs: [
                { q: 'What kind of traditional tale is this?', a: 'a legend', w: ['a myth', 'a pourquoi tale', 'a tall tale'], h: 'Are there gods? Wild jokes? Or a hero in a real place?', s: 'Robin Hood is a hero who may or may not have lived, in a real forest and town. His deeds are bold but not impossible. That is a legend.' },
                { q: 'Which detail is the best clue that this is a legend?', a: 'It names real places, and its hero may or may not have really lived.', w: ['The Sheriff gives away a golden prize.', 'The archers shoot one by one.', 'Robin wears a ragged cloak.'], h: 'Reread the last two sentences of paragraph 1.', s: '"No one knows for sure whether a real Robin Hood ever lived, but the forest and the town are real." That mix is the mark of a legend.' },
                { q: 'Why does the Sheriff hold the archery contest?', a: 'He hopes to trap Robin Hood.', w: ['He wants to find a new guard.', 'He wants to give gold to the poor.', 'He loves archery more than anything.'], h: 'Reread paragraph 2.', s: 'He wants to catch Robin, and he knows "Robin can never resist a contest."' },
                { q: 'How does Robin keep from being caught?', a: 'He goes in disguise as a poor stranger.', w: ['He sends Little John instead.', 'He shoots from the forest.', 'He hides in the crowd and never shoots.'], h: 'Reread paragraph 3.', s: 'He wears "a ragged cloak" and pulls a hood low over his face. The Sheriff never guesses who he is.' },
                { q: 'Why does Robin send the note?', a: 'To let the Sheriff know that he was tricked', w: ['To give the golden arrow back', 'To ask for a second prize', 'To say that he will give up'], h: 'What does the note thank the Sheriff for?', s: 'The note shows the Sheriff that he handed the prize to the very outlaw he was trying to catch.' },
                { q: 'Which words best describe Robin Hood?', a: 'bold and clever', w: ['timid and careful', 'greedy and cruel', 'lazy and slow'], h: 'He goes into a trap on purpose — and wins.', s: 'He walks into the Sheriff\'s trap (bold) and fools him with a disguise (clever).' },
            ],
        },
        {
            title: 'Mouse Deer Counts the Crocodiles', topic: 'mouse-deer',
            paras: [
                `In the rain forests of Malaysia and Indonesia, people tell many stories about Mouse Deer, a tiny animal no bigger than a rabbit, who wins by being quick-witted.`,
                `One day Mouse Deer wanted to eat the ripe fruit on the far side of a wide river. But the river was full of hungry crocodiles.`,
                `Mouse Deer called out, "Crocodiles! The King has sent me with good news. He is giving a feast for every crocodile in the river, but first he must know how many of you there are. Line up from this bank to that one, so I can count you!"`,
                `The crocodiles loved feasts. They lined up nose to tail across the whole river. Mouse Deer hopped onto the first one's back. "One!" Then the next. "Two! Three! Four!" He hopped all the way across, counting as he went.`,
                `On the far bank he leaped onto the grass and laughed. "Thank you for the bridge, my friends! There is no feast — but the fruit over here is delicious!" The crocodiles snapped their jaws, but Mouse Deer had already vanished into the trees.`,
            ],
            qs: [
                { q: 'What kind of traditional tale is this?', a: 'a trickster tale', w: ['a myth', 'a legend', 'a tall tale'], h: 'Who wins, and how?', s: 'A small, clever animal fools bigger, stronger animals: a trickster tale.' },
                { q: 'What does Mouse Deer want?', a: 'To get across the river to eat the ripe fruit', w: ['To go to the King\'s feast', 'To make friends with the crocodiles', 'To count all the animals in the forest'], h: 'Reread paragraph 2.', s: 'He "wanted to eat the ripe fruit on the far side of a wide river."' },
                { q: 'What is Mouse Deer\'s trick?', a: 'He pretends he must count the crocodiles for a feast, so they line up like a bridge.', w: ['He builds a raft out of branches.', 'He waits until the crocodiles fall asleep.', 'He asks the King to send a boat.'], h: 'Reread paragraphs 3 and 4.', s: 'He invents a feast, asks them to line up "from this bank to that one," and hops across their backs.' },
                { q: 'Which detail best shows that this is a trickster tale?', a: 'A small, clever animal fools bigger, stronger animals.', w: ['The story takes place beside a river.', 'The fruit on the far side is ripe.', 'The crocodiles live in the water.'], h: 'Which detail is about a trick?', s: 'Tricking bigger animals with brains instead of strength is the mark of a trickster tale. The other details are just setting.' },
                { q: 'Why do the crocodiles believe Mouse Deer?', a: 'They love feasts and want the food.', w: ['Mouse Deer shows them a letter from the King.', 'Mouse Deer has never lied before.', 'They are too tired to argue.'], h: 'Reread the first sentence of paragraph 4.', s: '"The crocodiles loved feasts." They believe what they want to hear.' },
                { q: 'What lesson could the crocodiles learn?', a: 'Don\'t believe a promise just because it is something you want to hear.', w: ['Always count your friends.', 'Never cross a river.', 'Slow and steady wins the race.'], h: 'What mistake did the crocodiles make?', s: 'They believed the feast story because they wanted a feast. The other choices do not fit what happened.' },
            ],
        },
        {
            title: 'Tortoise and the Tug-of-War', topic: 'tug-of-war',
            paras: [
                `Tortoise is a favorite trickster in many tales from West Africa. In this one, Tortoise was tired of Elephant and Hippopotamus calling him small and weak.`,
                `Tortoise went to Elephant. "I am as strong as you," he said. "Let's have a tug-of-war. Take this end of a long vine. When you feel a tug, pull!" Elephant laughed, but he agreed.`,
                `Then Tortoise carried the other end of the vine all the way to the river and went to Hippopotamus. "I am as strong as you," he said. "Take this end. When you feel a tug, pull!" Hippo laughed too, but he agreed.`,
                `Tortoise hid in the bushes halfway between them and gave the vine a shake. Elephant pulled. Hippo pulled. All day long they heaved and grunted, sliding forward and back. Neither one could win.`,
                `At sunset Tortoise cut the vine. Elephant tumbled backward into the bushes, and Hippo splashed backward into the river. Then Tortoise visited each of them, rubbing his arms as if they ached. "What a match!" he said. "We are equally strong." From that day on, Elephant and Hippo treated Tortoise with respect.`,
            ],
            qs: [
                { q: 'Why does Tortoise want a tug-of-war?', a: 'He wants to prove he is not small and weak.', w: ['He wants to win a prize.', 'He wants Elephant and Hippo to become friends.', 'He needs help pulling a vine down.'], h: 'Reread paragraph 1.', s: 'He is "tired of Elephant and Hippopotamus calling him small and weak."' },
                { q: 'What is Tortoise\'s trick?', a: 'Elephant and Hippo are really pulling against each other, not against him.', w: ['He ties the vine to a tree.', 'He asks his friends to help him pull.', 'He makes the vine slippery.'], h: 'Who is holding each end of the vine?', s: 'Elephant has one end and Hippo has the other. Tortoise just hides in the middle.' },
                { q: 'What kind of traditional tale is this?', a: 'a trickster tale', w: ['a myth', 'a legend', 'a tall tale'], h: 'Who wins by brains instead of strength?', s: 'Tortoise, a small character, fools two huge, strong animals with a trick. That is a trickster tale.' },
                { q: 'Why can neither Elephant nor Hippo win?', a: 'They are about equally strong.', w: ['Tortoise is pulling harder than both of them.', 'The vine keeps breaking.', 'They both stop to rest.'], h: 'They are pulling against each other all day.', s: 'Two very strong animals pulling against each other stay "sliding forward and back."' },
                { q: 'How do Elephant and Hippo change at the end?', a: 'They start treating Tortoise with respect.', w: ['They become angry at Tortoise.', 'They stop being friends with each other.', 'They challenge Tortoise to a race.'], h: 'Read the last sentence.', s: '"From that day on, Elephant and Hippo treated Tortoise with respect."' },
                { q: 'Which word best describes Tortoise?', a: 'clever', w: ['honest', 'strong', 'lazy'], h: 'Does Tortoise win by telling the truth, by strength, or by a plan?', s: 'He wins with a clever plan. He is not honest (it is a trick) and not as strong as the others.' },
            ],
        },
        {
            title: 'How Turtle\'s Shell Got Its Cracks', topic: 'turtle-fly',
            paras: [
                `Long ago, Turtle's shell was as smooth and shiny as a river stone. In those days Turtle loved to brag, and more than anything he wanted to fly.`,
                `One autumn the geese were getting ready to fly south. "Take me with you!" Turtle begged. The geese sighed, but they found a strong stick. "Bite the middle," they said, "and we will hold the ends. But remember: you must not talk."`,
                `Up they flew, high over the forest. Turtle had never felt so proud. Below them, Squirrel called out, "Look at Turtle! Who thought of such a clever plan?" Turtle could not help himself. "I did!" he shouted.`,
                `Down, down he tumbled, and he landed on a pile of rocks. Crack! His shell broke into many pieces. Turtle was not badly hurt, but he had to crawl around for days, gathering the pieces and fitting them back together.`,
                `His shell healed, but the cracks never went away. And that is why, to this day, every turtle's shell is covered with lines and patches.`,
            ],
            qs: [
                { q: 'What kind of traditional tale is this?', a: 'a pourquoi tale', w: ['a legend', 'a tall tale', 'a fairy tale'], h: 'Read the last sentence. What does the tale explain?', s: 'A pourquoi ("why") tale explains why something in nature is the way it is — here, the lines on a turtle\'s shell.' },
                { q: 'What does this tale explain?', a: 'why turtle shells have lines and patches', w: ['why geese fly south', 'why squirrels live in trees', 'how turtles learned to swim'], h: 'Look for "that is why."', s: '"And that is why ... every turtle\'s shell is covered with lines and patches."' },
                { q: 'Which sentence is the best clue that this is a pourquoi tale?', a: '"And that is why, to this day, every turtle\'s shell is covered with lines and patches."', w: ['"Up they flew, high over the forest."', '"Take me with you!" Turtle begged.', '"Look at Turtle! Who thought of such a clever plan?"'], h: 'Pourquoi tales often end with the same few words.', s: 'Pourquoi tales usually end with "And that is why…" followed by the thing in nature they explain.' },
                { q: 'Why does Turtle fall?', a: 'He opens his mouth to brag.', w: ['The geese drop the stick.', 'Squirrel knocks him off.', 'The stick breaks.'], h: 'What does Turtle shout?', s: 'He shouts "I did!" to take credit — and lets go of the stick.' },
                { q: 'Which pattern from traditional tales does this story use?', a: 'A warning is ignored.', w: ['Three tasks are completed', 'A test of kindness in disguise', 'A magic helper grants wishes'], h: 'What did the geese tell Turtle before they took off?', s: 'The geese warn, "You must not talk." Turtle talks anyway.' },
                { q: 'Which trait gets Turtle into trouble?', a: 'He loves to brag.', w: ['He is too slow.', 'He is afraid of flying.', 'He is too shy to speak.'], h: 'Reread paragraph 1.', s: '"Turtle loved to brag." He falls because he cannot resist saying "I did!"' },
            ],
        },
        {
            title: 'The Miller\'s Youngest Daughter', topic: 'miller-daughter',
            paras: [
                `Once upon a time, a poor miller had three daughters. One year a terrible winter froze the land, and spring did not come. The king announced that whoever could finish the three tasks of the Frost Giant would bring spring back.`,
                `The eldest daughter set out first. On the road she met an old beggar woman who asked for a bite of bread. "I have none to spare," said the eldest, and hurried on. She failed the very first task and came home with frozen fingers. The second daughter did the same.`,
                `Then the youngest daughter set out. When the old woman asked for bread, she gave her half of her loaf. "Kindness for kindness," said the old woman, and she handed the girl a silver comb, a thimble and a white feather.`,
                `The Frost Giant set the tasks. First, untangle a field of frozen thorns — the silver comb combed them straight. Second, sew a cloak of snowflakes before dawn — the thimble flew over the cloth and sewed it by itself. Third, climb the ice mountain and bring back the first flower of spring — the feather grew into wings and carried her to the top.`,
                `When she came down with the flower, the Frost Giant melted into a gentle rain, and spring returned to the land. The miller's family never went hungry again. And every spring after that, the youngest daughter left a loaf of bread by the road.`,
            ],
            qs: [
                { q: 'What kind of traditional tale is this?', a: 'a fairy tale', w: ['a fable', 'a legend', 'a trickster tale'], h: 'How does it begin? Is there magic?', s: '"Once upon a time," magic objects, a giant, a king and a happy ending are signs of a fairy tale.' },
                { q: 'Which pattern from traditional tales does this tale use?', a: 'Three sisters try, and the youngest succeeds.', w: ['A small animal tricks a bigger one.', 'A foolish wish comes true.', 'A chain of events keeps growing.'], h: 'Count the sisters. Who wins?', s: 'Three daughters set out; the two older ones fail; the youngest succeeds. Threes and a winning youngest child are classic patterns.' },
                { q: 'Why does the old woman help the youngest daughter?', a: 'The youngest daughter shared her bread.', w: ['The youngest daughter is the strongest.', 'The king asked her to help.', 'The old woman is her grandmother.'], h: 'What does the old woman say when she hands over the gifts?', s: '"Kindness for kindness" — she rewards the girl who shared.' },
                { q: 'What is the real test in this tale?', a: 'The old woman\'s request for bread tests who is kind.', w: ['The Frost Giant tests who is strongest.', 'The king tests who is richest.', 'The sisters test who is fastest.'], h: 'What do the older sisters do wrong before the tasks even begin?', s: 'The older sisters refuse to share and fail; the youngest shares and gets the magic gifts. The kindness test decides everything.' },
                { q: 'Which two signs of a fairy tale does this story have?', a: 'It begins "Once upon a time" and has magic objects.', w: ['It names a real town and a real hero.', 'It has a stated moral and talking animals.', 'It explains why turtles have cracked shells.'], h: 'Look at the first words and at the gifts.', s: 'The opening "Once upon a time" and the magic comb, thimble and feather are fairy-tale signs.' },
                { q: 'Write the tasks in the order the girl does them. Write the letters. &nbsp; A. sew a cloak of snowflakes &nbsp; B. untangle the frozen thorns &nbsp; C. bring back the first flower of spring', sq: ['B', 'A', 'C'], h: 'Look for First, Second and Third in paragraph 4.', s: 'First the thorns (B), second the cloak (A), third the flower from the ice mountain (C).' },
            ],
        },
        {
            title: 'Swift Sally Mae', topic: 'sally-mae',
            paras: [
                `Out on the windy plains of Kansas, back when the West was young, there lived a mail carrier named Sally Mae Swift. She was born running. Folks said that on the day she was born, she raced the doctor to the door and won.`,
                `By the time she was ten, Sally Mae could deliver letters faster than the train. She ran so fast that the stamps had to be glued on twice, or they would blow right off. She ran so fast that her shadow got tired and had to catch up with her at supper.`,
                `One spring the Prairie Wind decided it was the fastest thing in Kansas. "Race me to Colorado," it howled. Sally Mae tied her bootlaces in a double knot. "Ready when you are," she said.`,
                `Off they went. The Wind blew down fences and rolled tumbleweeds as big as barns. Sally Mae ran so hard that her boots struck sparks, and those sparks lit every campfire from Dodge City to Denver.`,
                `When the Wind reached Colorado, Sally Mae was already sitting on a fence post, sorting the mail. The Wind was so embarrassed that it still goes rushing across Kansas every spring, practicing for a rematch.`,
            ],
            qs: [
                { q: 'What kind of traditional tale is this?', a: 'a tall tale', w: ['a myth', 'a fable', 'a fairy tale'], h: 'Are the events stretched far beyond what could really happen — on purpose, for laughs?', s: 'A larger-than-life worker hero and wild, funny exaggerations are the signs of a tall tale.' },
                { q: 'Which detail best shows that this is a tall tale?', a: 'Her boots struck sparks that lit every campfire from Dodge City to Denver.', w: ['She lived on the plains of Kansas.', 'She worked as a mail carrier.', 'She tied her bootlaces in a double knot.'], h: 'Which detail is a huge, impossible exaggeration?', s: 'Sparks lighting campfires across two states is a wild exaggeration. The other details could really happen.' },
                { q: 'Which sentence from the tale could really happen?', a: 'Sally Mae tied her bootlaces in a double knot.', w: ['She raced the doctor to the door on the day she was born.', 'Her shadow got tired and had to catch up with her at supper.', 'She could deliver letters faster than the train.'], h: 'Three of these are impossible. Which one is an ordinary action?', s: 'Anyone can tie a double knot. A newborn cannot race, a shadow cannot get tired, and no runner beats a train.' },
                { q: 'Why does Sally Mae race the Wind?', a: 'The Wind challenges her because it thinks it is the fastest.', w: ['She needs to deliver a letter to the Wind.', 'The mayor tells her to.', 'She wants to stop the Wind from knocking down fences.'], h: 'Reread paragraph 3.', s: 'The Wind "decided it was the fastest thing in Kansas" and howls, "Race me to Colorado."' },
                { q: 'How is a tall tale different from a legend?', a: 'A tall tale stretches the truth on purpose to make people laugh.', w: ['A tall tale is always about a real person.', 'A tall tale explains how the world began.', 'A tall tale must have gods and goddesses.'], h: 'Think about why people tell tall tales.', s: 'Legends are told to honor a hero and may be partly true; a tall tale\'s exaggerations are the whole joke.' },
                { q: 'Which word best describes Sally Mae?', a: 'confident', w: ['nervous', 'lazy', 'unkind'], h: 'How does she answer the Wind\'s challenge?', s: 'She calmly says, "Ready when you are" — she is sure of herself.' },
            ],
        },
        {
            title: 'The Button That Started It All', topic: 'button',
            paras: [
                `Once there was a tailor's helper named Pip who sewed a shiny brass button onto a coat for the mayor. But he sewed it in a hurry, and the very first time the mayor buttoned the coat, the button popped off.`,
                `The button bounced down the steps and rolled across the market square. A cat saw it shining and batted it with her paw. A dog saw the cat and chased her. The cat leaped onto a fruit cart. The startled donkey pulling the cart kicked up its heels. The cart tipped over, and a hundred oranges rolled down the hill.`,
                `The oranges rolled all the way to the river, where a fisherman's boat was tied. The fisherman jumped out of his boat to catch them, and his boat drifted away downstream.`,
                `Everyone in town came running. The donkey's owner shouted at the dog's owner, the dog's owner shouted at the cat's owner, and the fisherman shouted at everyone. At last the mayor raised his hand. "Wait. How did all this begin?" They traced it back, step by step — the boat, the oranges, the cart, the donkey, the cat, the dog — all the way to one little button.`,
                `Pip turned red. He sewed the button back on with ten strong stitches. And ever since, the people of that town have said, "Sew a button well, and save a whole town."`,
            ],
            qs: [
                { q: 'What kind of traditional tale is this?', a: 'a folktale', w: ['a myth', 'a legend', 'a tall tale'], h: 'There are no gods, no real hero and no wild exaggerations. Who are the characters?', s: 'Ordinary townspeople, everyday trouble and a saying passed down: a folktale. This kind, where each event adds to a growing chain, is called a cumulative tale.' },
                { q: 'Which pattern from traditional tales does this tale use?', a: 'A chain of events, each one causing the next', w: ['Three tasks and a magic helper', 'A test of kindness in disguise', 'A trickster fools a bigger animal'], h: 'Reread paragraph 2. What does each event lead to?', s: 'Button → cat → dog → cart → oranges → boat: each event causes the next one. This is a cumulative chain.' },
                { q: 'Put these events in order. Write the letters. &nbsp; A. The cart tips over. &nbsp; B. The dog chases the cat. &nbsp; C. The button pops off. &nbsp; D. The boat drifts away.', sq: ['C', 'B', 'A', 'D'], h: 'Start with the very first thing that goes wrong.', s: 'The button pops off (C), the dog chases the cat (B), the cart tips over (A), and the boat drifts away (D).' },
                { q: 'Why does the button pop off?', a: 'Pip sewed it on in a hurry.', w: ['The cat pulled it off.', 'The mayor\'s coat was too small.', 'The button was broken.'], h: 'Reread paragraph 1.', s: '"He sewed it in a hurry," so it came off the first time the coat was buttoned.' },
                { q: 'What does the town\'s saying, "Sew a button well, and save a whole town," mean?', a: 'Doing a small job carefully can prevent big trouble later.', w: ['Buttons are the most important part of a coat.', 'Always blame someone else when things go wrong.', 'Never take a cart to the market.'], h: 'Think about how much trouble one loose button caused.', s: 'One careless little job led to a whole chain of trouble. Doing small things well prevents big problems.' },
                { q: 'Which saying means almost the same as the town\'s saying?', a: 'A stitch in time saves nine.', w: ['Birds of a feather flock together.', 'The early bird catches the worm.', 'Two heads are better than one.'], h: 'Which saying is about fixing something small before it becomes big?', s: '"A stitch in time saves nine" means a small fix now saves a lot of work later.' },
            ],
        },
    ];

    // ── Short fables for morals (id, fable, moral, too-specific event, wrong lesson, unrelated saying) ──
    const MINI = [
        ['lion-mouse', 'A lion caught a mouse but let her go when she begged for her life. Weeks later the lion was tangled in a hunter\'s net. The mouse heard him roar, ran over, and chewed through the ropes until he was free.', 'Even small friends can be a big help.', 'The mouse chewed through the net to free the lion.', 'Only big, strong friends are worth having.', 'Haste makes waste.'],
        ['tortoise-hare', 'A hare laughed at how slowly a tortoise walked, so the tortoise challenged him to a race. The hare dashed far ahead, then lay down for a nap. The tortoise plodded on without stopping and crossed the finish line while the hare was still asleep.', 'Slow and steady effort can beat speed.', 'The tortoise won the race while the hare slept.', 'The fastest one always wins.', 'Birds of a feather flock together.'],
        ['cry-wolf', 'A bored shepherd boy shouted "Wolf!" just to watch the villagers come running. He did it twice and laughed each time. When a real wolf came, he shouted again, but no one came to help.', 'If you often tell lies, people will not believe you even when you tell the truth.', 'Nobody came when the real wolf appeared.', 'A joke is always harmless.', 'Many hands make light work.'],
        ['sour-grapes', 'A fox saw a bunch of ripe grapes hanging from a high vine. He jumped and jumped but could not reach them. At last he walked away, sniffing, "Those grapes were probably sour anyway."', 'People sometimes pretend they never wanted what they cannot have.', 'The fox could not reach the grapes.', 'Grapes that are hard to reach are always sour.', 'Two heads are better than one.'],
        ['crow-pitcher', 'A thirsty crow found a pitcher with a little water at the bottom, too low for her beak to reach. She dropped in pebbles, one by one. Slowly the water rose until she could drink.', 'Patience and clever thinking can solve hard problems.', 'The crow dropped pebbles into the pitcher.', 'If something is hard, give up and look somewhere else.', 'Don\'t count your chickens before they hatch.'],
        ['golden-goose', 'A farmer owned a goose that laid one golden egg each day. He wanted to be rich faster, so he fed the goose ten times as much, hoping for ten eggs a day. The goose grew so fat and sick that she stopped laying eggs at all.', 'Greed can ruin the good things you already have.', 'The goose stopped laying golden eggs.', 'The more you have, the happier you will be.', 'Practice makes perfect.'],
        ['ant-dove', 'An ant fell into a stream. A dove dropped a leaf, and the ant climbed onto it and floated to shore. Later a hunter aimed his net at the dove, and the ant bit his ankle so that he missed.', 'One good turn deserves another.', 'The ant bit the hunter on the ankle.', 'Never help anyone who cannot help you back.', 'Look before you leap.'],
        ['town-mouse', 'A country mouse visited her cousin in the city. They nibbled cake and cheese, but every few minutes a cat or a dog sent them running to hide. The country mouse soon went home to her plain seeds and her quiet field.', 'A simple life in peace is better than a rich life full of fear.', 'The country mouse went home to her field.', 'Fancy food is worth any danger.', 'Too many cooks spoil the broth.'],
        ['bell-cat', 'The mice held a meeting about the cat. A young mouse said, "Let\'s hang a bell on her neck so we can hear her coming!" Everyone cheered. Then an old mouse asked, "Who will put the bell on the cat?" Nobody answered.', 'It is easy to suggest a plan, but hard to carry it out.', 'No mouse would put the bell on the cat.', 'Every idea that gets cheers is a good idea.', 'The early bird catches the worm.'],
        ['sticks', 'A father handed his quarreling sons a bundle of sticks and asked each to break it. None of them could. Then he untied the bundle and gave them the sticks one at a time, and each son snapped his stick easily.', 'Together we are strong; apart we are weak.', 'The sons could not break the bundle of sticks.', 'It is always best to work alone.', 'Better late than never.'],
        ['wolf-sheep', 'A wolf put on a sheepskin and slipped in among the flock. The sheep trusted him because he looked like one of them. But the shepherd noticed the wolf\'s long teeth and chased him away.', 'Appearances can be deceiving.', 'The shepherd chased the wolf away.', 'Trust anyone who looks like you.', 'A stitch in time saves nine.'],
        ['red-hen', 'A little red hen asked her friends to help plant the wheat, water it and cut it. Each time they said, "Not I." When she baked fresh bread, they all wanted some, but she ate it with her chicks.', 'Those who will not help with the work should not expect to share the reward.', 'The hen ate the bread with her chicks.', 'Friends should get a share even if they never help.', 'Don\'t judge a book by its cover.'],
        ['frogs-well', 'Two frogs\' pond dried up in the summer heat. They found a deep well full of cool water. "Let\'s jump in!" said one. "Wait," said the other. "If this well dries up too, how will we ever climb out?"', 'Look before you leap.', 'The frogs found a deep well.', 'Jump at every chance without thinking.', 'Practice makes perfect.'],
        ['rooster-owl', 'A rooster crowed all morning about how he woke up the whole farm. The owl, who had guarded the farm all night, said nothing. That night a fox crept toward the henhouse; the rooster was asleep, but the owl quietly swooped down and chased it off.', 'Those who do the most good often say the least about it.', 'The owl chased away the fox.', 'Whoever talks the most is the most useful.', 'The grass is always greener on the other side.'],
        ['stream-stone', 'A small stream ran into a big stone that blocked its way. The stream did not shove or roar. It kept trickling around and over the stone, day after day, year after year. Long after, the stone was worn smooth, and the stream had carved itself a path.', 'Patience can wear down even the hardest problem.', 'The stream wore the stone smooth.', 'If something blocks your way, turn back.', 'Two heads are better than one.'],
        ['two-friends-bear', 'Two friends were walking in the woods when a bear appeared. One friend climbed a tree without a word to the other. The second friend lay still on the ground, and the bear sniffed him and wandered off. "What did the bear whisper to you?" asked the first. "He said never to trust a friend who leaves you in danger."', 'A true friend stands by you in times of trouble.', 'One friend climbed a tree.', 'Always save yourself first.', 'The early bird catches the worm.'],
        ['nut-jar', 'A boy reached into a jar of nuts and grabbed as many as his hand could hold. But his full fist was too big to pull out of the jar\'s narrow neck, and he began to cry. His mother said, "Take half as many, and your hand will come out."', 'Don\'t try to take too much at once.', 'The boy\'s fist got stuck in the jar.', 'Always grab as much as you can.', 'Birds of a feather flock together.'],
        ['donkey-salt', 'A donkey carrying sacks of salt slipped in a stream. The salt melted, and his load became light. The next day he fell into the stream on purpose. But that day he was carrying sponges, which soaked up the water and became twice as heavy.', 'A trick that works once may not work again.', 'The sponges became heavy with water.', 'If a trick works once, use it every time.', 'Many hands make light work.'],
        ['little-fish', 'A fisherman caught a tiny fish. "Please let me go," it begged. "When I grow big, catch me then." The fisherman shook his head. "A small fish in my net is better than a big fish I may never catch."', 'A bird in the hand is worth two in the bush.', 'The fisherman kept the little fish.', 'Always give up what you have for the hope of something bigger.', 'Actions speak louder than words.'],
        ['lark-farmer', 'A mother lark nested in a wheat field. When the farmer said his neighbors would help him harvest tomorrow, she stayed calm. When he said his cousins would help, she stayed calm. But when he said, "Tomorrow I will cut the wheat myself," she moved her chicks that very night.', 'If you want something done, do it yourself.', 'The lark moved her chicks that night.', 'Others will always do your work for you.', 'Don\'t judge a book by its cover.'],
        ['cat-fox-tricks', 'A fox bragged to a cat that he knew a hundred ways to escape the hunting dogs. The cat said she knew only one. When the hounds came, the cat ran straight up a tree. The fox was still deciding which trick to use when the dogs caught his scent and chased him across the fields.', 'One plan that works is better than a hundred you cannot choose between.', 'The cat ran up a tree.', 'The more tricks you know, the safer you are.', 'Better late than never.'],
        ['dog-manger', 'A dog lay in a manger full of hay. When the hungry ox came to eat, the dog growled and snapped at him. The dog could not eat hay himself, but he would not let the ox have any.', 'Do not keep others from having what you cannot use yourself.', 'The dog growled at the ox.', 'Guard everything, even what you do not need.', 'Look before you leap.'],
        ['kite-string', 'A kite flying high said to its string, "Let me go, and I will fly all the way up to the clouds!" The boy let go of the string. The kite rose for a moment, then tumbled down into a muddy ditch.', 'What seems to hold you back may really be what keeps you up.', 'The kite fell into a muddy ditch.', 'You will always do better on your own.', 'Many hands make light work.'],
        ['monkey-net', 'A monkey watched some fishermen cast their net. When they went to lunch, he grabbed the net to copy them, but he did not know how to use it. He got tangled in the ropes and nearly fell into the water.', 'Do not try something difficult without learning how first.', 'The monkey got tangled in the net.', 'Copying others is always the fastest way to learn.', 'The early bird catches the worm.'],
        ['rooster-jewel', 'A rooster scratching in the yard for food found a shining jewel. "You may be precious to people," he said, "but to me one grain of corn is worth more." He left the jewel in the dirt and kept scratching.', 'A thing is only valuable to you if you can use it.', 'The rooster left the jewel in the dirt.', 'Jewels are worth more than anything else.', 'Haste makes waste.'],
        ['hare-friends', 'A hare had many friends. When the hounds came, she asked the horse, the bull, the goat and the ram for help. Each one made an excuse and said, "Ask someone else," and she had to run for her life alone.', 'Having many friends is not the same as having true friends.', 'Each animal made an excuse.', 'The more friends you have, the safer you are.', 'Practice makes perfect.'],
        ['wolf-crane', 'A wolf got a bone stuck in his throat and promised a reward to anyone who would pull it out. A crane reached her long neck down his throat and pulled the bone free. When she asked for her reward, the wolf said, "Your reward is that I didn\'t bite you."', 'Do not expect thanks from someone who is selfish.', 'The wolf gave the crane no reward.', 'Selfish people always repay favors.', 'Look before you leap.'],
        ['stag-pool', 'A stag admired his tall antlers in a pool but was ashamed of his thin legs. Suddenly a hunter\'s horn sounded. His thin legs carried him swiftly away, but his antlers caught in the branches of a thicket, and he only just pulled free in time.', 'The things we are proud of are not always the most useful.', 'The stag\'s antlers caught in the branches.', 'Beautiful things are always the most useful.', 'Two heads are better than one.'],
        ['pine-needles', 'A young pine tree wished for golden needles. Its wish came true, but travelers picked them all off. It wished for glass needles, and the wind shattered them. At last it wished for its plain green needles back, and it was happy.', 'Be content with what you have.', 'Travelers picked off the golden needles.', 'Always wish for something fancier.', 'Birds of a feather flock together.'],
        ['travelers-bag', 'Two travelers found a bag of coins on the road. "Look what I found!" said one. "Say WE found it," said the other. Soon the owner came running and shouting, "Thief!" "We are in trouble now," said the first. "No," said the second, "you said YOU found it."', 'If you will not share good luck, do not expect others to share your bad luck.', 'The owner came running after them.', 'Always keep good luck to yourself.', 'Practice makes perfect.'],
        ['seed-soil', 'A seed lay deep under the soil. "It\'s too dark and heavy down here," it grumbled. But it kept pushing upward, a little every day. One morning it broke through into the sunshine and became a green shoot.', 'Steady effort through hard times leads to success.', 'The seed broke through into the sunshine.', 'If something is hard, stop trying.', 'Birds of a feather flock together.'],
        ['fox-goat-well', 'A fox fell into a well and could not climb out. A thirsty goat came by. "The water is delicious! Come in!" called the fox. The goat jumped in, and the fox climbed up the goat\'s back and out of the well, leaving the goat behind.', 'Do not trust advice from someone who needs your help to escape trouble.', 'The fox climbed out on the goat\'s back.', 'Always follow advice that sounds pleasant.', 'Practice makes perfect.'],
        ['three-bulls', 'Three bulls always grazed together, so the lion never dared to come near. Then the lion whispered lies to each bull about the others until they quarreled and grazed far apart. Alone, each bull was easy for the lion to chase from the best grass.', 'Friends who stick together are hard to defeat.', 'The bulls quarreled and grazed apart.', 'It is safest to stay away from your friends.', 'Better late than never.'],
        ['miser', 'A man buried his gold under a tree and dug it up every night just to look at it. One night a thief took it. "Bury a stone instead," said his neighbor. "You never spent the gold, so a stone will do you just as much good."', 'Money that is never used is worth no more than a stone.', 'A thief took the gold.', 'Hiding money in the ground is the best use for it.', 'Look before you leap.'],
        ['swallow-flax', 'A swallow saw a farmer planting flax, a plant that is used to make nets. "Let\'s eat the seeds now," she told the other birds. They laughed at her. When the flax grew and was made into nets to catch birds, they wished they had listened.', 'Stop a problem early, while it is still small.', 'The flax was made into nets.', 'Wait until a problem is big before you worry about it.', 'Birds of a feather flock together.'],
        ['gnat-lion', 'A gnat buzzed into a lion\'s ears and nose until the great lion gave up and ran off. The gnat flew away, singing about his victory, and flew straight into a spider\'s web.', 'Don\'t let one win make you careless.', 'The gnat flew into a spider\'s web.', 'After you win once, you can never lose.', 'Many hands make light work.'],
        ['crow-feathers', 'A crow stuck peacock feathers onto his wings and strutted among the peacocks. They saw he was a fake and pecked the feathers off. When he went back to the crows, they turned him away too.', 'Be yourself instead of pretending to be someone else.', 'The peacocks pecked off the borrowed feathers.', 'Pretend to be fancy, and everyone will like you.', 'The early bird catches the worm.'],
    ].map(([id, t, m, e, wl, u]) => ({ id, t, m, e, wl, u }));

    // ── Tale summaries: [kind, summary, clue (best evidence for the kind), two details that are NOT evidence] ──
    const SUMS = [
        ['fable', 'A magpie steals a shiny spoon from a crow and hides it in her nest. The spoon flashes in the sun and leads the farmer straight to the nest. The story ends, "What you take wrongly may give you away."', 'It ends with a one-sentence lesson for everyone.', ['A magpie hides a spoon in her nest.', 'A farmer finds the nest.']],
        ['fable', 'Two young deer argue about which of them is braver until a clap of thunder sends both of them racing home. The last line says, "Brave words are easy; brave deeds are hard."', 'It ends with a one-sentence lesson for everyone.', ['The deer live near a meadow.', 'A thunderstorm comes.']],
        ['fable', 'A goat stretches to nibble the leaves at the very top of a fence, leans too far and topples into a patch of thistles. The story ends, "Reach too far, and you may fall."', 'It ends with a one-sentence lesson for everyone.', ['A goat eats leaves.', 'There are thistles by the fence.']],
        ['fable', 'A young owl laughs at an old tortoise for napping in the sun. Years later the owl comes to ask the tortoise for advice. The story ends with the moral, "Respect those who have lived long."', 'It ends with a one-sentence lesson for everyone.', ['The tortoise naps in the sun.', 'The owl is young.']],
        ['fable', 'A thirsty horse refuses to drink from a muddy puddle and waits for a clear stream. The stream never comes, and the horse grows weaker and weaker. The tale closes, "Waiting for perfect can leave you with nothing."', 'It ends with a one-sentence lesson for everyone.', ['The puddle is muddy.', 'The horse is thirsty.']],
        ['folktale', 'A farmer\'s daughter answers the king\'s riddles more cleverly than any of his advisers, and the king makes her his chief counselor. There is no magic in the story — only her quick mind.', null, null],
        ['folktale', 'A hungry traveler comes to a village where no one will share food. He boils a stone in a pot of water and says it makes delicious soup — it just needs a carrot, an onion and a little salt. Soon every family has added something, and the whole village shares the soup.', null, null],
        ['folktale', 'A silly man tries to carry sunshine into his windowless house in a sack, then in a bucket, then in his hat. At last his wife cuts a window in the wall, and the sunshine pours in.', null, null],
        ['folktale', 'A grandmother\'s turnip grows so big that she cannot pull it up. Her grandson helps, then the dog, then the cat, then a little mouse — and all together they finally pull it out.', null, null],
        ['folktale', 'A greedy neighbor sells a young farmer the shade of his big tree as a joke. Each afternoon the farmer follows "his" shade — across the yard, onto the porch and right into the neighbor\'s house — until the neighbor gives up and sells him the whole tree.', null, null],
        ['fairy tale', 'Once upon a time, a princess drops her golden ball into a well, and a talking frog offers to fetch it if she will keep a promise. When she keeps her word, the frog turns into a prince.', 'A spell is broken and a frog turns into a prince.', ['The princess drops a ball into a well.', 'She keeps a promise.']],
        ['fairy tale', 'Once upon a time, a kind girl is sent by her stepmother into the snowy forest to find strawberries in winter. Twelve magical brothers, the Months, make spring bloom for one hour so that she can fill her basket.', 'Magical beings make spring bloom in the middle of winter.', ['Her stepmother sends her to the forest.', 'She fills her basket.']],
        ['fairy tale', 'A shoemaker is too poor to buy more leather. Each night, tiny elves secretly sew perfect shoes from his last scraps, until the grateful shoemaker and his wife sew them little clothes as a thank-you.', 'Magical elves secretly do the work at night.', ['The shoemaker is poor.', 'His wife sews clothes.']],
        ['fairy tale', 'Once upon a time, the youngest prince sets out to find a golden bird. A talking fox helps him three times, and he wins the bird, a golden horse and a princess, and lives happily ever after.', 'A magical talking helper, a prince and a princess, and "happily ever after."', ['The prince is the youngest.', 'He goes on a journey.']],
        ['fairy tale', 'Once upon a time, a wicked fairy puts a spell on a baby princess. When she grows up, she falls asleep for a hundred years, until a prince finds his way through a hedge of thorns.', 'A fairy\'s spell makes her sleep for a hundred years.', ['There is a hedge of thorns.', 'The princess grows up.']],
        ['trickster tale', 'Fox catches Rabbit. "Do anything you want," Rabbit cries, "but please, please don\'t throw me in that briar patch!" So Fox throws him right in — and Rabbit, who was born in a briar patch, hops away laughing.', 'A small, clever animal fools a bigger one.', ['Fox catches Rabbit.', 'Rabbit grew up in a briar patch.']],
        ['trickster tale', 'Crocodile grabs Little Jackal by the leg at the river. "Silly Crocodile, that\'s only a stick you\'re holding!" Jackal laughs. Crocodile lets go to grab the "real" leg, and Jackal runs off.', 'A small, clever animal fools a bigger one.', ['They meet at a river.', 'Crocodile is hungry.']],
        ['trickster tale', 'Crocodile carries Monkey across the river, planning to eat his heart. "Oh no, I left my heart hanging in the tree!" says Monkey. "Take me back and I\'ll get it." Crocodile swims back, and Monkey leaps to safety.', 'A small, clever animal fools a bigger one.', ['Crocodile swims across a river.', 'Monkey lives in a tree.']],
        ['trickster tale', 'Little Hare tells bossy Lion that another lion lives at the bottom of the well and wants to rule the forest. Lion looks down, sees his own angry face in the water, and leaps in with a great splash to fight it.', 'A small, clever animal fools a bigger one.', ['The forest has a well.', 'Lion is bossy.']],
        ['trickster tale', 'Tortoise borrows a feather from each bird so he can fly to a feast in the sky. He tells the birds his new name is "All of You." When the hosts say, "This food is for all of you," Tortoise eats it all — until the angry birds take back their feathers.', 'A clever trickster tricks others to get what he wants, and the trick backfires.', ['The feast is in the sky.', 'The birds lend him feathers.']],
        ['pourquoi tale', 'Long ago, Bear had a long, bushy tail. Fox told him to catch fish by dangling his tail through a hole in the ice. The ice froze around it, and when Bear pulled free, his tail snapped off. That is why bears have short tails.', 'It ends by explaining why bears have short tails.', ['There is a hole in the ice.', 'Bear wants to catch fish.']],
        ['pourquoi tale', 'Owl bragged that she could see better than any other bird. When she lost a seeing contest in the bright sunshine, she hid her face in shame and came out only after dark. And so owls hunt at night.', 'It ends by explaining why owls hunt at night.', ['Owl brags.', 'There is a contest.']],
        ['pourquoi tale', 'Zebra once had a plain white coat. He refused to share the waterhole and fought Baboon, who kicked him backward over a smoky fire. The burnt sticks left black stripes all over his coat — and that is how Zebra got his stripes.', 'It ends by explaining how zebras got their stripes.', ['There is a waterhole.', 'Zebra and Baboon fight.']],
        ['pourquoi tale', 'Bat once bragged that she would never touch the dusty ground like the four-legged animals. She was so stubborn about it that she never stood on the ground again. That is why bats sleep hanging upside down from branches.', 'It ends by explaining why bats hang upside down.', ['Bat brags.', 'The ground is dusty.']],
        ['pourquoi tale', 'A greedy sea captain stole a magic mill that could grind anything. He ordered it to grind salt, but he did not know the words to make it stop. The ship sank under the salt, and the mill is still grinding at the bottom of the sea. That is why the sea is salty.', 'It ends by explaining why the sea is salty.', ['A captain steals a mill.', 'The ship sinks.']],
        ['pourquoi tale', 'On a freezing night, a campfire was almost out. A little brown bird fanned the last coals with her wings until the flames blazed up again. The glow of the fire turned her breast red, and that is how the robin got its red breast.', 'It ends by explaining how the robin got its red breast.', ['The night is freezing.', 'The bird fans the coals.']],
        ['myth', 'Thor, the Norse god of thunder, wakes up to find that a giant has stolen his mighty hammer. With the help of the clever god Loki, Thor travels to the land of the giants in disguise to get it back.', 'Gods with great powers are the main characters.', ['The hammer is stolen.', 'A character wears a disguise.']],
        ['myth', 'In ancient Greece, people told how Prometheus took fire from the gods and carried it down to humans, who had been living in the cold and dark. The king of the gods punished him for it.', 'Gods and godlike beings decide what humans may have.', ['People were living in the cold.', 'Someone is punished.']],
        ['myth', 'Echo, a mountain nymph, talked too much, so the goddess Hera punished her: from then on she could only repeat the last words that others said. Her voice can still be heard among the hills.', 'A goddess uses her powers to punish someone.', ['The story takes place in the mountains.', 'Echo talks a lot.']],
        ['myth', 'The ancient Egyptians told that the sun god Ra sailed across the sky each day in a golden boat and traveled through the underworld every night, rising again each morning.', 'A god explains how the sun moves across the sky.', ['There is a golden boat.', 'It happens every day.']],
        ['myth', 'In stories told across the Pacific islands, Maui, a demigod with magic powers, used a magic fishhook to pull islands up from the bottom of the sea.', 'A demigod with magic powers shapes the land.', ['Maui goes fishing.', 'The story is about islands.']],
        ['myth', 'The gods gave Pandora a box and told her never to open it. Curiosity won: out flew sickness, sadness and trouble, and only Hope was left inside.', 'The gods\' gift explains where the world\'s troubles came from.', ['Pandora is curious.', 'Something is kept in a box.']],
        ['legend', 'A boy named Arthur pulls a sword from a stone that no grown knight could move, proving he is the true king of Britain. Some people believe a real leader named Arthur lived long ago.', 'Its hero may have really lived, in a real land.', ['The sword is stuck in a stone.', 'Grown knights try and fail.']],
        ['legend', 'William Tell, a hero of Switzerland, refuses to bow to a cruel governor\'s hat on a pole. As punishment, he must shoot an apple off his son\'s head with his crossbow — and he does.', 'It is about a national hero of a real country whose story may be partly true.', ['There is an apple.', 'The governor is cruel.']],
        ['legend', 'Mulan, a young woman in ancient China, disguises herself as a man and takes her old father\'s place in the army. She serves bravely for years and returns home a hero.', 'It is about a brave hero in a real country, and people have told her story for centuries.', ['She wears a disguise.', 'Her father is old.']],
        ['legend', 'People have long told of a huge creature living in Loch Ness, a real lake in Scotland. Many visitors say they have seen it, but no one has ever proven that it is there.', 'It is set in a real place, and people still argue about whether it is true.', ['The lake is deep.', 'Many people visit.']],
        ['legend', 'Spanish explorers in South America heard stories of a king who covered himself in gold dust and of a city made of gold. Many people searched for it, but no one ever found the golden city.', 'It is tied to real places and real explorers, but no one has proven it true.', ['The king is covered in gold dust.', 'People go searching.']],
        ['tall tale', 'Paul Bunyan, a giant lumberjack, was so big that his footprints filled with rain and became lakes. His blue ox, Babe, pulled the curves out of a crooked road.', 'Wild exaggeration, such as footprints that became lakes.', ['He was a lumberjack.', 'He had an ox.']],
        ['tall tale', 'Pecos Bill was raised by coyotes, and he once rode a tornado like a bucking horse until it rained itself out over the desert.', 'Wild exaggeration, such as riding a tornado like a horse.', ['He grew up in the West.', 'There is a desert.']],
        ['tall tale', 'Big Bea the baker made bread dough that rose so high it lifted the roof off her bakery, and the whole town ate breakfast on the clouds.', 'Wild exaggeration, such as dough that lifted the roof off a building.', ['Bea is a baker.', 'The town eats breakfast.']],
        ['tall tale', 'Farmer Flores planted corn that grew so fast it lifted his barn into the air, cows and all. He had to climb a cornstalk every morning to milk them.', 'Wild exaggeration, such as corn lifting a barn into the air.', ['He is a farmer.', 'He has cows.']],
        ['tall tale', 'Captain Kit, the strongest sailor on the seven seas, tied a knot in a waterspout and used it to fill her town\'s water tower for a whole year.', 'Wild exaggeration, such as tying a knot in a waterspout.', ['She is a sailor.', 'The town has a water tower.']],
    ].map(([k, s, c, d]) => ({ k, s, c, d }));
    const SUM_TOPIC = { 'stone boils': 'stone-soup' };
    const sumTopic = x => /stone in a pot/.test(x.s) ? 'stone-soup' : /turnip/.test(x.s) ? 'turnip' : /Bear had a long/.test(x.s) ? 'bear-tail' : /Pandora/.test(x.s) ? 'pandora' : /Echo/.test(x.s) ? 'echo' : /frog turns into a prince/.test(x.s) ? 'frog-prince' : /magic mill/.test(x.s) ? 'salt-mill' : 'sum-' + x.s.slice(0, 18);

    // ── What each kind is like: [kind, description] ──
    const FEATURES = [
        ['fable', 'A very short story in which animals act like people, ending with a lesson called a moral.'],
        ['fable', 'Its last line often states its lesson outright, such as "Slow and steady wins the race."'],
        ['fable', 'Its main purpose is to teach one lesson about how to behave.'],
        ['fable', 'Aesop, a storyteller in ancient Greece, is famous for this kind of story.'],
        ['folktale', 'An old story about ordinary people, like farmers and their children, in which cleverness or kindness wins — with no gods and usually no magic.'],
        ['folktale', 'A plain, everyday story passed down by ordinary people, such as one about a whole family pulling up a giant turnip.'],
        ['fairy tale', 'It often begins "Once upon a time" and has magic, royalty and a happy ending.'],
        ['fairy tale', 'Witches, giants, fairy godmothers and magic spells appear, and good wins over evil.'],
        ['fairy tale', 'Princes and princesses are under enchantments, and the spell is broken in the end.'],
        ['fairy tale', 'It usually ends with the words "happily ever after."'],
        ['trickster tale', 'A small, clever character, like a spider, a rabbit or a coyote, fools bigger and stronger animals.'],
        ['trickster tale', 'The main character wins with tricks instead of strength, and sometimes the trick backfires.'],
        ['trickster tale', 'Anansi the spider and Br\'er Rabbit are famous heroes of this kind of tale.'],
        ['pourquoi tale', 'It explains why an animal looks or acts the way it does, such as why the bear has a short tail.'],
        ['pourquoi tale', 'Its name comes from the French word for "why."'],
        ['pourquoi tale', 'It often ends with the words "And that is why…" followed by something in nature.'],
        ['myth', 'Its main characters are gods, goddesses and heroes with superhuman powers.'],
        ['myth', 'Ancient peoples told it to explain big things, like the seasons or thunder, through the actions of gods.'],
        ['myth', 'It shows what people long ago believed about their gods and how the world works.'],
        ['myth', 'Zeus, Thor and Ra are characters in this kind of story.'],
        ['legend', 'It is about a hero who may really have lived, and it names real places.'],
        ['legend', 'It is based on some truth, but the hero\'s deeds grew bigger each time the story was retold.'],
        ['legend', 'King Arthur and Robin Hood are heroes of this kind of story.'],
        ['legend', 'People often wonder how much of it really happened.'],
        ['tall tale', 'A larger-than-life hero does impossible things, and the story is told with a straight face to make people laugh.'],
        ['tall tale', 'Its exaggerations are huge on purpose, like a lumberjack whose footprints became lakes.'],
        ['tall tale', 'These funny stories grew up around American frontier workers such as lumberjacks, cowhands and sailors.'],
        ['tall tale', 'Paul Bunyan and Pecos Bill are heroes of this kind of story.'],
    ];

    // ── Could it really happen? [sentence, real?] ──
    const REALITY = [
        ['A farmer planted rows of apple trees along a river.', true], ['A baker woke up before dawn to make bread for the village.', true],
        ['A girl shared her lunch with a hungry traveler.', true], ['A shepherd counted his sheep as they came into the pen.', true],
        ['An archer hit the center of the target from far away.', true], ['A fisherman mended a hole in his net.', true],
        ['A king made a law that every child must learn to read.', true], ['A boy climbed a tall tree to rescue his kite.', true],
        ['A tortoise walked slowly but steadily across the meadow.', true], ['A crow dropped a walnut onto a rock to crack it open.', true],
        ['A storm knocked down an old oak tree.', true], ['A mail carrier delivered letters through deep snow.', true],
        ['A mouse ran into a small hole in the barn wall.', true], ['A weaver sold her cloth at the market.', true],
        ['Geese flew south in a long V shape.', true], ['A traveler took off his coat because the sun was hot.', true],
        ['A dog dropped his bone into a stream.', true], ['A grandmother told stories by the fire every winter night.', true],
        ['The milk spilled when the pail fell off her head.', true], ['A soldier guarded the ships in the harbor all night.', true],
        ['Villagers each added a vegetable to a big pot of soup.', true], ['A young woman disguised herself in her father\'s armor.', true],
        ['A bird fanned a fire with its wings until the flames grew.', true], ['Two goats pushed each other off a narrow log.', true],
        ['A mother goat warned her kids not to open the door.', false],
        ['A lumberjack combed his beard with a pine tree.', false], ['A cowgirl rode a tornado all the way across Texas.', false],
        ['A fox invited a crane over for dinner and served soup.', false], ['The sun and the wind argued about who was stronger.', false],
        ['A girl\'s cooking pot made porridge whenever she said the magic words.', false], ['A king\'s touch turned his bread into gold.', false],
        ['A sailor tied a knot in a waterspout.', false], ['A frog turned into a prince when the princess kept her promise.', false],
        ['A mouse told a lion that she would repay his kindness someday.', false], ['A woman was turned into a spider by a goddess.', false],
        ['A runner was so fast that her shadow had to catch up with her at supper.', false], ['Corn grew so fast that it lifted the barn into the air.', false],
        ['A boy flew over the sea on wings made of feathers and wax.', false], ['The farmer\'s footprints filled with rain and became lakes.', false],
        ['Twelve brothers made spring bloom in the middle of winter.', false], ['A magic mill ground salt at the bottom of the sea.', false],
        ['A thimble flew across the cloth and sewed a cloak by itself.', false], ['A spider talked the Sky God into giving him all the stories.', false],
        ['Bread dough rose so high that the town ate breakfast on the clouds.', false], ['A girl answered the king\'s riddles and became his adviser.', true],
        ['The crocodiles lined up so a mouse deer could count them for the King\'s feast.', false], ['A traveler boiled a stone in a pot of water.', true],
        ['A goddess turned into an old woman with a cane.', false], ['A bear lost the fur on its tail in a forest fire.', true],
    ];

    // ── Patterns in old tales ──
    const PAT = {
        warning: 'A warning that is ignored',
        three: 'Things happen in threes',
        youngest: 'The youngest or smallest one succeeds',
        disguise: 'A test of kindness by someone in disguise',
        helper: 'A magical helper',
        wish: 'A foolish wish',
        chain: 'A chain of events that keeps growing',
        backfire: 'A trick that backfires on the trickster',
    };
    const PAT_WHY = {
        warning: 'Someone is told NOT to do something — and does it anyway. Trouble follows.',
        three: 'The story repeats something three times, and the third time is different.',
        youngest: 'The bigger, older or stronger ones fail, and the youngest or smallest wins.',
        disguise: 'Someone who looks poor or weak asks for help; the kind character helps and is rewarded when the stranger\'s true self is revealed.',
        helper: 'A magical creature or object does what the hero cannot do alone.',
        wish: 'A wish comes true, but it brings trouble instead of happiness.',
        chain: 'Each event causes or adds to the next one, building a longer and longer chain.',
        backfire: 'The trickster\'s own trick turns around and fools the trickster.',
    };
    // [pattern, summary, patterns that must NOT be offered as wrong choices (they also fit)]
    const PATTERNS = [
        ['warning', 'Grandmother warns Kai not to stamp on the frozen pond. He stamps anyway to show how brave he is, the ice cracks beneath him, and he has to crawl back to shore on his belly.', []],
        ['warning', 'A fisherman\'s wife says, "Don\'t sail today — the gulls are flying inland." He laughs and sails anyway, and a sudden squall tears his sail to rags.', []],
        ['warning', 'An old woman tells a girl, "Whatever you do, do not look back until you reach the river." Just before the river, the girl hears her name, turns around, and the path vanishes.', []],
        ['warning', 'A shepherd tells his son never to wander past the old stone wall. The boy climbs over it to chase a butterfly and spends a cold night lost in the hills.', []],
        ['warning', 'The girl is told not to eat anything in the kingdom under the hill. She tastes one golden apple and must stay there for seven long years.', ['helper']],
        ['three', 'A girl tries three bowls of porridge, three chairs and three beds. Each time, the first is too much, the second is too little, and the third is just right.', []],
        ['three', 'A prince has three guesses to learn a strange little man\'s name. His first two guesses are wrong, but on his third and last guess he gets it right.', []],
        ['three', 'An old king gives his heir a riddle on each of three nights. Each riddle is harder than the last, and on the third night the boy finally solves it.', []],
        ['three', 'Three times a hungry wolf knocks at the door with a new trick, and three times the clever kids keep the door shut.', ['disguise']],
        ['three', 'A goat crosses the troll\'s bridge three times: first the little goat, then the middle goat, and finally the biggest goat, who chases the troll away.', ['youngest']],
        ['youngest', 'The two older brothers each fail to climb the glass mountain. The youngest brother, whom everyone calls foolish, reaches the top.', ['three']],
        ['youngest', 'The biggest, strongest animals cannot squeeze into the narrow crack in the rock. Only the smallest ant can crawl inside and bring back the lost key.', ['three']],
        ['youngest', 'Three princes are sent to find the finest cloth in the world. The youngest, whom his brothers tease, returns with a cloth so fine it folds into a walnut shell.', ['three']],
        ['youngest', 'Of all the king\'s daughters, only the youngest is brave enough to enter the dark forest, and she finds the lost prince.', ['three']],
        ['youngest', 'Ten tall hunters cannot fit through the cave\'s narrow opening. Little Tomas, the youngest boy in the village, wriggles through and finds the lost lantern.', ['three']],
        ['disguise', 'An old beggar asks two rich brothers for a cup of water, and both say no. A poor girl shares her only cup. The beggar is really a wizard, and he rewards her.', ['helper', 'three']],
        ['disguise', 'A tired old woman at a well asks a girl to help her draw water. The girl helps her kindly. The woman is a fairy in disguise, and she blesses the girl so that flowers fall from her lips whenever she speaks.', ['helper']],
        ['disguise', 'A ragged traveler asks for a place to sleep. The rich innkeeper turns him away, but a poor farmer shares his bed of straw. In the morning the traveler reveals that he is the king.', ['three']],
        ['disguise', 'A frog asks to share a princess\'s dinner plate. She lets him, kindly, and the frog turns out to be a prince under a spell.', ['helper', 'wish']],
        ['disguise', 'A shabby old man asks the villagers for a bowl of rice. Only a poor widow gives him one. He is the mountain spirit in disguise, and her rice jar is never empty again.', ['helper']],
        ['helper', 'A girl must sort a huge pile of mixed seeds by morning. An army of ants comes in the night and sorts every last one for her.', ['three', 'youngest']],
        ['helper', 'A poor miller\'s son owns a cat that wears tall boots, talks to the king and wins his master a castle.', ['backfire']],
        ['helper', 'When the girl weeps beside her mother\'s grave tree, a white bird flies down and drops a silver dress so she can go to the festival.', ['disguise']],
        ['helper', 'A boy lost in the snowy woods is guided home along a hidden path by a talking white fox.', []],
        ['helper', 'A girl\'s magic cooking pot makes sweet porridge whenever she says, "Cook, little pot, cook."', []],
        ['wish', 'A woodcutter is granted three wishes. Hungry, he wishes for a sausage. His wife is so angry at the waste that he wishes the sausage were stuck to her nose — and must use the last wish to get it off.', ['three', 'helper']],
        ['wish', 'A king wishes that everything he touches would turn to gold — and then he cannot eat his dinner.', ['helper']],
        ['wish', 'A girl wishes she would never have to go to bed again. Her wish comes true, and soon she is so tired she can barely stand.', []],
        ['wish', 'A fisherman\'s wife keeps wishing for more — a bigger house, then a castle, then a crown — until everything is taken away again.', ['helper']],
        ['wish', 'A boy wishes his dog could talk. The dog does — and he never stops complaining about his dinner.', ['helper']],
        ['chain', 'A mouse knocks over a cup, the cup wakes the cat, the cat chases the dog, the dog barks at the cow, and the cow jumps the fence — all because of one little mouse.', []],
        ['chain', 'Grandfather, Grandmother, their granddaughter, the dog, the cat and finally a mouse line up one behind another to pull up an enormous turnip.', ['youngest']],
        ['chain', 'A gingerbread cookie runs away from the baker, then from a cow, then from a horse, then from the farmers, adding each one to the line of chasers.', []],
        ['chain', 'The rain soaked the hay, the wet hay spoiled, the spoiled hay left the cow hungry, the hungry cow gave no milk, and so there was no butter for the bread.', []],
        ['chain', 'For want of a nail, the shoe was lost. For want of a shoe, the horse was lost. For want of a horse, the rider was lost — and so the message never arrived.', []],
        ['backfire', 'Spider gathers all the wisdom in the world into a pot and tries to hide it at the top of a tree. The pot keeps slipping, and when his son laughs at him, Spider drops it, and wisdom spills out everywhere.', []],
        ['backfire', 'Rabbit digs a pit to trap Bear and covers it with leaves. The next morning he forgets where it is — and falls in himself.', []],
        ['backfire', 'Jackal dyes himself blue so the other animals will think he is a king. When the jackals howl at night, he cannot stop himself from howling too, and everyone sees who he really is.', []],
        ['backfire', 'A greedy trickster pretends the berry patch is haunted so that the other animals will leave him all the berries. That night he scares himself so badly with his own story that he runs away and leaves the berries behind.', []],
        ['backfire', 'Coyote hides the other animals\' winter food and plans to eat it all himself. He hides it so well that he cannot find it when winter comes.', []],
    ];
    const patTopic = s => /turnip/.test(s) ? 'turnip' : /everything he touches/.test(s) ? 'midas' : /gingerbread/.test(s) ? 'gingerbread' : /porridge whenever/.test(s) ? 'magic-pot' : /three bowls of porridge/.test(s) ? 'goldilocks' : /frog asks/.test(s) ? 'frog-prince' : null;

    // ── Two versions of one tale: [topic, title, version A, version B, same, [wrong same], different, [wrong different]] ──
    const VERSIONS = [
        ['cinderella', 'a girl and a lost shoe',
            'In a snowy mountain village, a kind girl who does all the chores is helped by a snowy owl to go to the winter festival. She runs home at midnight and loses a red mitten. The prince searches every house until the mitten fits.',
            'In a desert town, a kind girl who carries all the water is helped by a desert fox to go to the market festival. She hurries home at sunset and loses a woven sandal. The prince searches every house until the sandal fits.',
            'A kind, hardworking girl gets help, loses something as she hurries home, and is found when it fits.', ['A snowy owl helps the girl in both versions.', 'Both girls lose a mitten.', 'Both stories take place in the mountains.'],
            'The setting and the lost object: a snowy village and a mitten in A, a desert town and a sandal in B.', ['In B, the girl is unkind.', 'In A, the prince never finds the girl.', 'Only A has a helper.']],
        ['cry-wolf', 'a false alarm',
            'A bored shepherd boy shouts "Wolf!" two times as a joke, and the villagers come running for nothing. When a real wolf comes, he shouts again, but nobody believes him.',
            'A lifeguard-in-training blows her emergency whistle two times as a joke, and the other lifeguards rush over for nothing. When a swimmer really is in trouble, she whistles again, but the others are slow to believe her.',
            'Someone gives false alarms as a joke, and then is not believed when there is real trouble.', ['Both stories happen on a hillside.', 'In both, a wolf attacks.', 'In both, the joker is never caught.'],
            'The setting and the warning: a hillside and a shout in A, a beach and a whistle in B.', ['Only A has a false alarm.', 'In B, everyone believes her right away.', 'In A, the boy uses a whistle.']],
        ['three-pigs', 'three builders',
            'Three little pigs build houses of straw, sticks and bricks. A wolf blows down the straw house and the stick house, but he cannot blow down the brick house, and the pigs are safe inside.',
            'In the desert, three little javelinas build houses of tumbleweeds, cactus ribs and adobe bricks. A coyote blows down the first two houses, but he cannot blow down the adobe house, and they are safe inside.',
            'Three animals build houses; the first two are blown down, but the third, strongest house keeps them safe.', ['All three houses are blown down in both.', 'A wolf is the hungry animal in both.', 'Both houses of straw stay standing.'],
            'The setting, the building materials and the hungry animal: a wolf in A, a coyote in the desert in B.', ['In B, the coyote blows down all three houses.', 'In A, there are only two pigs.', 'In B, the third house is made of straw.']],
        ['gingerbread', 'a runaway baked treat',
            'A gingerbread cookie jumps out of the oven and runs away from the baker, a cow and a horse, shouting, "You can\'t catch me!" At the river, a fox offers him a ride across on his nose — and snaps him up.',
            'A round bun rolls off a grandmother\'s windowsill and away from a hare, a wolf and a bear, singing a boastful song. A fox says, "I can\'t hear you, sit on my nose and sing it again" — and snaps him up.',
            'A runaway baked treat escapes many chasers but is tricked by a fox at the end.', ['In both, a horse catches the runaway.', 'Both runaways are cookies.', 'In both, the runaway gets away safely.'],
            'Who chases the runaway: a baker, a cow and a horse in A; a hare, a wolf and a bear in B.', ['Only B has a fox.', 'In A, the cookie is never caught.', 'In B, the bun is made of gingerbread.']],
        ['stone-soup', 'a soup from nothing',
            'A hungry traveler sets a pot of water over a fire, drops in a smooth stone and tells the villagers he is making stone soup. One by one they add carrots, onions and beans, and everyone shares a delicious soup.',
            'A hungry traveler asks an old woman for a pot, drops in an old iron nail and says he is making nail soup. "It just needs a little barley… and some potatoes," he says. She adds them all, and they share a fine supper.',
            'A hungry traveler cleverly gets stingy people to add food to a "soup" made from something that is not food.', ['In both, the soup is made from a stone.', 'In both, the whole village eats.', 'In both, the traveler brings all the vegetables.'],
            'What goes into the pot first and who shares: a stone and a whole village in A, a nail and one old woman in B.', ['In B, the soup tastes terrible.', 'In A, the traveler eats alone.', 'Only B has a hungry traveler.']],
        ['lion-mouse', 'small friends who help',
            'A lion lets a tiny mouse go free. Later the lion is caught in a hunter\'s net, and the mouse chews through the ropes to free him.',
            'An elephant herd agrees to walk around a village of mice instead of trampling it. Later the elephants are trapped in hunters\' nets, and hundreds of mice chew through the ropes to free them.',
            'Big animals spare small ones, and the small ones later save them by chewing through a net.', ['In both, a lion is caught.', 'In both, there is only one mouse.', 'In both, the big animal stays trapped.'],
            'Who is helped and how many helpers: one lion and one mouse in A, many elephants and hundreds of mice in B.', ['In B, the mice do not help.', 'In A, the lion eats the mouse.', 'Only A has a net.']],
        ['turtle-fly', 'a turtle who wanted to fly',
            'Two ducks carry their friend Turtle by a stick that he holds in his mouth. When people below laugh, Turtle shouts back and falls into a muddy puddle. The story ends with a lesson about keeping quiet.',
            'Geese carry Turtle by a stick that he holds in his mouth. When Squirrel asks who had the clever idea, Turtle shouts "I did!" and falls onto rocks. His shell cracks, and that is why turtle shells have lines and patches.',
            'Birds carry a turtle on a stick, and he falls when he opens his mouth to speak.', ['In both, the turtle lands in a muddy puddle.', 'In both, geese carry the turtle.', 'Both stories explain turtle shells.'],
            'How it ends: A teaches a lesson about keeping quiet, while B explains why turtle shells have cracks.', ['In B, the turtle stays quiet.', 'In A, the turtle reaches the lake.', 'Only B has birds.']],
        ['magic-pot', 'a magic food-maker',
            'A girl\'s magic pot cooks porridge when she says, "Cook, little pot, cook!" One day her mother forgets the words that make it stop, and porridge pours out the door and fills the whole street.',
            'A boy\'s magic mill grinds rice when he says, "Grind, little mill, grind!" One day his uncle forgets the words that make it stop, and rice pours out the windows and piles up in the road.',
            'A magic food-maker will not stop because someone forgot the words, so food floods the street.', ['Both make porridge.', 'In both, the child forgets the words.', 'In both, the food stays in the pot.'],
            'What the magic object is and makes: a pot of porridge in A, a mill that grinds rice in B.', ['In B, the uncle knows the stopping words.', 'In A, the pot makes rice.', 'Only A has magic words.']],
        ['bear-tail', 'why the bear\'s tail is short',
            'Fox tricks Bear into fishing by dangling his long tail through a hole in the ice. The ice freezes around it, and when Bear pulls free, his tail snaps off. That is why bears have short tails.',
            'Bear is so proud of his long, bushy tail that he dips it into a frozen lake to show the other animals how it sparkles with ice. It freezes fast, and when he tugs, it snaps off. That is why bears have short tails.',
            'Bear\'s long tail freezes in the ice and snaps off, which explains why bears have short tails.', ['In both, Fox tricks Bear.', 'In both, Bear is fishing.', 'In both, Bear keeps his long tail.'],
            'Why Bear puts his tail in the ice: Fox tricks him in A, but his own showing off causes it in B.', ['In B, the tail stays long.', 'In A, there is no ice.', 'Only B explains short tails.']],
        ['sour-grapes', 'fruit that is out of reach',
            'A fox jumps and jumps for a bunch of grapes on a high vine but cannot reach them. He walks off saying, "They were probably sour anyway."',
            'A coyote leaps again and again for the red fruit at the top of a prickly cactus but cannot reach it. He trots away saying, "That fruit is too sour for me."',
            'An animal cannot reach some fruit and pretends it did not want it, saying it is sour.', ['In both, the animal finally eats the fruit.', 'Both animals are foxes.', 'In both, the fruit is grapes.'],
            'The animal and the fruit: a fox and grapes in A, a coyote and cactus fruit in B.', ['In B, the coyote gets the fruit.', 'In A, the fox says the grapes are sweet.', 'Only A has fruit that is out of reach.']],
        ['crow-pitcher', 'a thirsty bird',
            'A thirsty crow finds a pitcher with a little water at the bottom. She drops in pebbles one by one until the water rises high enough to drink.',
            'A thirsty magpie finds a deep bucket with a little rainwater at the bottom. She drops in acorns one by one until the water rises high enough to drink.',
            'A thirsty bird raises low water by dropping things in, one by one, until she can drink.', ['In both, the bird drops pebbles.', 'In both, the bird gives up.', 'Both birds are crows.'],
            'The bird, the container and what she drops in: a crow, a pitcher and pebbles in A; a magpie, a bucket and acorns in B.', ['In B, the magpie gives up.', 'In A, the crow tips the pitcher over.', 'Only B has a thirsty bird.']],
        ['sticks', 'stronger together',
            'A father asks his quarreling sons to break a bundle of sticks. None can. Then he hands them the sticks one at a time, and each snaps easily.',
            'A grandmother asks her quarreling granddaughters to tear a braided rope. None can. Then she unbraids it and hands them the single threads, and each one tears easily.',
            'A parent or grandparent shows quarreling children that things bound together are strong and single ones are weak.', ['In both, a father teaches his sons.', 'In both, sticks are used.', 'In both, the children break the bundle easily.'],
            'Who teaches and what is used: a father and sticks in A, a grandmother and a braided rope in B.', ['In B, the rope tears easily.', 'In A, the sons break the whole bundle.', 'Only A teaches a lesson.']],
    ].map(([topic, title, A, B, same, ws, diff, wd]) => ({ topic, title, A, B, same, ws, diff, wd }));

    // ── Everyday words from old tales: [expression, sentence, meaning, [wrong meanings], origin, topic] ──
    const EXPR = [
        ['sour grapes', 'When Kim lost the race, she said she never wanted the trophy anyway. That was just <b>sour grapes</b>.', 'pretending not to want something you could not get', ['eating fruit that is not ripe', 'being angry at a friend', 'being a good sport'], 'a fable about a fox who could not reach some grapes', 'sour-grapes'],
        ['cry wolf', 'If you <b>cry wolf</b> about a stomachache every morning, no one will believe you when you are really sick.', 'to call for help when you do not need it', ['to be afraid of animals', 'to cry very loudly', 'to tell a scary story'], 'a fable about a shepherd boy who gave false alarms', 'cry-wolf'],
        ['the lion\'s share', 'Our big brother always takes <b>the lion\'s share</b> of the popcorn.', 'the biggest part', ['a fair, equal part', 'the smallest part', 'food for a pet'], 'a fable in which a lion hunts with other animals and keeps the whole catch', 'lion-share'],
        ['a wolf in sheep\'s clothing', 'The friendly-sounding email was <b>a wolf in sheep\'s clothing</b> — it was a trick to steal passwords.', 'something harmful that pretends to be harmless', ['a costume for a play', 'a warm wool sweater', 'a shy person who is very kind'], 'a fable about a wolf who wore a sheepskin to sneak into the flock', 'wolf-sheep'],
        ['kill the goose that lays the golden eggs', 'If the bakery triples its prices, it may <b>kill the goose that lays the golden eggs</b> and lose all its customers.', 'to ruin something valuable by being too greedy', ['to cook a special dinner', 'to work extra hard', 'to save money for later'], 'a fable about a farmer whose greed ruined a goose that laid gold', 'golden-goose'],
        ['don\'t count your chickens before they hatch', 'Leo was already planning how to spend the prize money. "<b>Don\'t count your chickens before they hatch</b>," said Mom. "The contest isn\'t over."', 'don\'t depend on something good before it really happens', ['always count carefully', 'take good care of your pets', 'eggs are worth more than chickens'], 'a fable about a milkmaid who dreamed about chicks while carrying her milk', 'milkmaid'],
        ['bell the cat', 'Everyone agreed someone should tell the coach the plan wasn\'t working, but no one wanted to <b>bell the cat</b>.', 'to do a risky job that everyone agrees needs doing', ['to buy a collar for a pet', 'to ring the school bell', 'to make a lot of noise'], 'a fable about mice who planned to hang a bell on a cat', 'bell-cat'],
        ['a dog in the manger', 'Theo won\'t play with his old blocks, but he won\'t let his sister use them either. He\'s being <b>a dog in the manger</b>.', 'someone who keeps others from having what he cannot use himself', ['someone who sleeps all day', 'someone who loves animals', 'someone who guards a house well'], 'a fable about a dog that would not let an ox eat the hay', 'dog-manger'],
        ['slow and steady wins the race', 'Ana read ten pages every night and finished the long book first. <b>Slow and steady wins the race</b>!', 'steady effort can beat rushing', ['the slowest runner always wins', 'it is best never to hurry anywhere', 'races should be run slowly'], 'a fable about a tortoise who beat a sleeping hare', 'tortoise-hare'],
        ['the Midas touch', 'Everything Grandpa plants grows huge. He has <b>the Midas touch</b> in the garden.', 'the ability to make everything a success', ['a habit of breaking things', 'a love of the color yellow', 'a very gentle touch'], 'a myth about a king whose touch turned things to gold', 'midas'],
        ['an Achilles\' heel', 'Our team is strong, but our slow defense is our <b>Achilles\' heel</b>.', 'a weak spot', ['a sore foot', 'a secret plan', 'the strongest part'], 'a Greek myth about a hero who could be hurt only on his heel', 'achilles'],
        ['open Pandora\'s box', 'Asking the class to vote on every rule might <b>open Pandora\'s box</b>.', 'to start something that causes many unexpected troubles', ['to unwrap a present', 'to clean up a mess', 'to solve a mystery'], 'a Greek myth about a box that let out all the world\'s troubles', 'pandora'],
        ['a herculean task', 'Cleaning the garage after ten years was <b>a herculean task</b>.', 'a job that takes enormous strength or effort', ['a job that is very quick', 'a job nobody wants to watch', 'a job done by a team of horses'], 'a Greek myth about a hero who completed twelve nearly impossible labors', 'hercules'],
        ['echo', 'We shouted into the canyon and heard an <b>echo</b>.', 'a sound that bounces back and is heard again', ['a very soft whisper', 'a loud animal call', 'a kind of song'], 'a Greek myth about a nymph who could only repeat the last words others said', 'echo'],
        ['arachnid', 'A scorpion is an <b>arachnid</b>, like a spider.', 'a spider or one of its eight-legged relatives', ['an insect with six legs', 'a kind of shellfish', 'a desert snake'], 'a Greek myth about a proud weaver who was turned into a spider', 'arachne'],
        ['a Trojan horse', 'The free game was <b>a Trojan horse</b>: it hid a virus that harmed the computer.', 'something that looks like a gift but hides a danger', ['a wooden toy', 'a very fast horse', 'a famous racehorse'], 'a Greek legend about soldiers who hid inside a giant wooden horse', 'trojan'],
        ['an odyssey', 'Getting home through three airports in a snowstorm was <b>an odyssey</b>.', 'a long journey full of adventures', ['a short, easy trip', 'a kind of poem about the sea', 'a visit to a museum'], 'the Greek story of Odysseus, who spent ten years sailing home', 'odyssey'],
        ['a mentor', 'Ms. Ortiz has been my <b>mentor</b> in the robotics club.', 'a wise, trusted teacher or adviser', ['a rival on another team', 'a younger student', 'a robot helper'], 'the Greek story of the wise friend who guided Odysseus\'s son', 'mentor'],
        ['cereal', 'Wheat, oats and rice are all <b>cereal</b> grains.', 'grain plants used for food', ['sweet snacks', 'breakfast drinks', 'kinds of fruit'], 'the Roman goddess Ceres, who watched over grain and farming', 'ceres'],
        ['volcano', 'Hot lava poured down the side of the <b>volcano</b>.', 'a mountain that can erupt with hot melted rock', ['a very tall waterfall', 'a deep ocean cave', 'a kind of storm'], 'the Roman god Vulcan, who worked with fire and metal', 'vulcan'],
        ['panic', 'When the lights went out, the crowd began to <b>panic</b>.', 'to feel sudden, wild fear', ['to stay calm', 'to laugh loudly', 'to fall asleep'], 'the Greek god Pan, who could fill travelers with sudden fear', 'pan'],
        ['tantalize', 'The smell of fresh cookies <b>tantalized</b> us all afternoon, but we had to wait for dinner.', 'to tease someone with something they want but cannot have yet', ['to fill someone up', 'to make someone sleepy', 'to scare someone'], 'a Greek myth about a man who could never reach the fruit and water just beside him', 'tantalus'],
        ['the emperor\'s new clothes', 'Everyone praised the plan, but it was <b>the emperor\'s new clothes</b> — nobody wanted to admit it made no sense.', 'something everyone pretends to admire even though it is plainly not good', ['a brand-new outfit', 'a gift from a ruler', 'a very expensive costume'], 'a fairy tale about a vain ruler who was tricked into wearing "invisible" cloth', 'emperor'],
        ['an ugly duckling', 'The clumsy puppy turned out to be an <b>ugly duckling</b>; he grew up to win the dog show.', 'someone who seems plain at first but grows into someone admired', ['a baby bird that is sick', 'someone who is mean to others', 'a pet that never grows'], 'a fairy tale about a gray bird that grew up to be a swan', 'duckling'],
        ['a Cinderella story', 'The team that nobody expected to win the tournament was <b>a Cinderella story</b>.', 'an unknown person or team that suddenly has great success', ['a story with a sad ending', 'a team that cheats', 'a game played at midnight'], 'a fairy tale about a hardworking girl who goes from the kitchen to the palace', 'cinderella'],
        ['open sesame', 'For our class, a good report card was the <b>open sesame</b> to the field trip.', 'a sure way of getting in', ['a kind of seed', 'a secret recipe', 'a locked door'], 'a tale in which magic words opened a cave full of treasure', 'sesame'],
        ['just right — the Goldilocks zone', 'Earth is in the <b>Goldilocks zone</b> around the sun: not too hot and not too cold for liquid water.', 'not too much and not too little, but just right', ['a place where gold is found', 'a place with three bears', 'the coldest part of space'], 'a tale about a girl who tried three bowls of porridge', 'goldilocks'],
        ['titanic', 'Moving the piano upstairs was a <b>titanic</b> job.', 'enormous; huge', ['tiny', 'quick', 'boring'], 'the Titans, the giant gods of Greek myth', 'titans'],
        ['a labyrinth', 'The old castle\'s halls were a <b>labyrinth</b>; we got lost twice.', 'a maze', ['a tall tower', 'a secret door', 'a dark cellar'], 'a Greek myth about a maze that Daedalus built on the island of Crete', 'daedalus'],
        ['museum', 'We saw dinosaur bones at the <b>museum</b>.', 'a building where art, history or science is displayed', ['a music classroom', 'a city park', 'a library for children'], 'the Muses, the Greek goddesses of the arts', 'muses'],
    ].map(([x, s, m, wm, from, topic]) => ({ x, s, m, wm, from, topic }));

    // ── Why-tales to finish: [title, opening, sample ending] ──
    const WHY = [
        ['Why the Owl Hunts at Night', 'Long ago, Owl had the sharpest eyes in the forest, and she never let anyone forget it. One day the birds held a contest to see who could spot a tiny seed from the top of the tallest tree.', 'Owl stared so long into the bright sun that her eyes began to sting and water, and she could not see the seed at all. The little sparrow found it first. Owl was so embarrassed that she hid in a hollow tree all day and came out only when the sun had gone down. And that is why owls hunt at night.'],
        ['How the Porcupine Got Its Quills', 'Long ago, Porcupine had soft fur like a rabbit, and the bigger animals loved to tease him and push him around.', 'One day Porcupine rolled through a thorny bush to hide, and hundreds of thorns stuck in his fur. When Bear tried to push him, Bear got a nose full of prickles and ran off howling. Porcupine liked his thorns so much that he never took them out. And that is why porcupines have quills.'],
        ['Why Spiders Spin Webs', 'Long ago, Spider was always hungry because she was too slow to chase flies.', 'One evening she watched the fishermen throw their nets into the river and pull them out full of fish. "I can make a net too," she thought. She spun a thin, sticky thread from tree to tree, and by morning three flies were caught in it. And that is why spiders spin webs.'],
        ['Why the Fox\'s Tail Has a White Tip', 'Long ago, Fox\'s tail was red from end to end, and Fox was very proud of it.', 'One winter night Fox tried to steal milk from the farmer\'s pail. He leaned in too far, and the tip of his tail dipped right into the milk. The farmer chased him off before he could wash it, and the milk never came out. And that is why the fox\'s tail has a white tip.'],
        ['How the Firefly Got Its Light', 'Long ago, the firefly was a plain brown bug, and on dark nights the little animals of the meadow could not find their way home.', 'The firefly flew all the way up to the moon and asked for a tiny piece of light. The moon gave her a small silver spark to carry. From then on she flew low over the grass each night, lighting the way home for the others. And that is how the firefly got its light.'],
        ['Why Crickets Sing at Dusk', 'Long ago, Cricket loved the sun so much that she was sad every time it went down.', 'One evening she rubbed her wings together to make a little song, hoping to call the sun back. The sun did not return, but the song made the other animals feel peaceful as night fell. Cricket promised to sing it every evening. And that is why crickets sing at dusk.'],
        ['How the Giraffe Got Its Long Neck', 'Long ago, Giraffe had a short neck like an antelope, and one year a great drought dried up all the grass on the plain.', 'Every day Giraffe stretched and stretched to reach the last green leaves at the tops of the trees. She stretched so hard and for so long that her neck grew longer and longer. When the rains came back, her neck stayed long. And that is how the giraffe got its long neck.'],
        ['Why the Rabbit Has Long Ears', 'Long ago, Rabbit had small, round ears, and he was always the last to hear when danger was coming.', 'Rabbit asked the Wind to help him. The Wind blew on his ears and stretched them up, up, up until they were long and tall. From then on, Rabbit could hear the softest footstep far away. And that is why rabbits have long ears.'],
        ['Why the Woodpecker Taps on Trees', 'Long ago, Woodpecker lost the shiny red bead that she wore on her head, and she was sure a beetle had hidden it inside a tree.', 'She began tapping on the bark of every tree, listening for the hidden bead. She found many tasty beetles but never the bead. She is still searching, tap, tap, tap. And that is why woodpeckers tap on trees.'],
        ['Why the Frog Croaks at Night', 'Long ago, Frog sang in a high, sweet voice, and she sang so loudly all day that the other animals could not rest.', 'The animals asked the Moon for help, and the Moon made Frog a deal: she could sing as much as she liked, but only after dark, and only in a deep, croaky voice. Frog agreed. And that is why frogs croak at night.'],
        ['Why the Skunk Has a White Stripe', 'Long ago, Skunk was black all over, and in the dark forest the other animals kept stepping on her by accident.', 'Skunk asked the Moon for help. The Moon painted a bright white stripe down her back so that everyone could see her coming, even at night. And that is why the skunk has a white stripe.'],
        ['How the Peacock Got the Eyes on Its Tail', 'Long ago, Peacock\'s tail was plain brown, and he had the job of watching over the forest while the other animals slept.', 'Peacock could not keep his own two eyes open all night, so he asked the stars to help. The stars dropped a hundred shining eyes onto his tail, and they never close. And that is how the peacock got the eyes on its tail.'],
    ];

    LA.register({
        course: 'reading',
        id: 17,
        goals: [
            'Tell the kinds of traditional tales apart — <b>fable, folktale, fairy tale, trickster tale, pourquoi tale, myth, legend</b> and <b>tall tale</b> — by their clues.',
            'Find the <b>moral</b> of a fable, whether it is <b>stated</b> in words or <b>unstated</b>, and write a moral as a lesson for everyone.',
            'Spot the <b>patterns</b> old tales repeat: threes, the youngest who wins, a kindness test, a magic helper, an ignored warning, a foolish wish, a growing chain.',
            'Compare <b>two versions</b> of a tale from different places: what stays the same and what changes.',
            'Understand everyday words and sayings that come from old tales, like <i>sour grapes</i> and <i>Achilles\' heel</i>.',
        ],
        reminder: 'Fable = short + moral. Myth = gods, explains the world. Legend = a hero who may have lived, real places. Tall tale = funny exaggeration. Trickster = small and clever beats big. Pourquoi = "and that is why…". A moral is a lesson for everyone — no character names.',
        tutorial: [
            {
                h: 'What is a traditional tale?',
                html: `<p>Long before there were books, people told stories out loud — around fires, at bedtime, at work in the fields. Grandparents told them
                    to grandchildren, who told them to <i>their</i> grandchildren. These stories are called <b>traditional tales</b> (or <b>folklore</b>).</p>
                    <ul><li>There is <b>no single author</b>. Nobody knows who told the first version.</li>
                    <li>There are <b>many versions</b>. Every teller changed a little: a new name, a new place, a new ending.</li>
                    <li>They come from <b>every part of the world</b>. Many were written down only a few hundred years ago, but some — like Aesop's fables from ancient Greece — are more than 2,000 years old.</li></ul>
                    <div class="la-key">Traditional tales were told for a reason: to <b>teach a lesson</b>, to <b>explain</b> the world, to <b>honor a hero</b>, or just to make people <b>laugh</b>.
                    When you know what kind of tale you are reading, you know what to look for.</div>
                    <p>In <i>Story Elements</i> you met a few kinds of stories. Here you will learn the whole family of old tales — and how to tell the look-alikes apart.</p>`,
            },
            {
                h: 'The family of old tales',
                html: `<table><tr><th>Kind</th><th>Who is in it</th><th>What it is for</th><th>Tell-tale signs</th></tr>
                    <tr><td><b>Fable</b></td><td>animals or objects that talk and act like people</td><td>to teach one lesson</td><td>very short; one problem; a <b>moral</b>, often in the last line</td></tr>
                    <tr><td><b>Folktale</b></td><td>ordinary people: farmers, millers, children</td><td>to entertain and pass on wisdom</td><td>"long ago"; cleverness beats strength; kindness is rewarded, greed punished</td></tr>
                    <tr><td><b>Fairy tale</b></td><td>princes, princesses, witches, giants, talking beasts</td><td>wonder and hope</td><td>"Once upon a time"; <b>magic</b>; things in threes; good beats evil; "happily ever after"</td></tr>
                    <tr><td><b>Trickster tale</b></td><td>a small, clever character (spider, rabbit, tortoise, coyote, mouse deer)</td><td>laughter — and a warning</td><td>the little one <b>tricks</b> a bigger, stronger one; sometimes the trick backfires</td></tr>
                    <tr><td><b>Pourquoi tale</b></td><td>animals, nature</td><td>to explain something in nature</td><td>ends "<b>And that is why</b>…"; <i>pourquoi</i> is French for "why"</td></tr>
                    <tr><td><b>Myth</b></td><td><b>gods, goddesses</b>, superhuman heroes</td><td>to explain the world and share a people's beliefs</td><td>ancient times; superhuman powers; explains seasons, thunder, fire</td></tr>
                    <tr><td><b>Legend</b></td><td>a <b>hero who may really have lived</b></td><td>to honor a hero or a place</td><td>real places named; some truth; deeds grow bigger in the telling</td></tr>
                    <tr><td><b>Tall tale</b></td><td>a larger-than-life worker hero</td><td>fun</td><td><b>wild exaggeration</b> told with a straight face; often the American frontier</td></tr></table>
                    <div class="la-tip"><b>Family tree:</b> trickster tales, pourquoi tales and fairy tales are all special kinds of folktales. When we say plain
                    <i>folktale</i>, we mean an everyday story about ordinary people with no gods and usually no magic.</div>
                    <div class="la-warn"><b>Common mistake:</b> "It has talking animals, so it's a fable." Trickster tales and pourquoi tales have talking animals too!
                    A fable needs a <b>lesson</b> and is very <b>short</b>. Ask: <i>Is it teaching me a lesson, explaining something, or showing a clever trick?</i></div>`,
            },
            {
                h: 'Fables and their morals',
                html: `<p>A <b>moral</b> is the lesson a fable teaches. It is a rule for living that fits <b>everyone</b>, not just the characters.</p>
                    <div class="la-cols"><div><h4>Stated moral</h4><p>The fable says it in words, often in the last line: <i>"Moral: Slow and steady wins the race."</i></p></div>
                    <div><h4>Unstated moral</h4><p>The fable just ends. You must <b>infer</b> the lesson from what happened to the character who chose badly — or well.</p></div></div>
                    <p><b>How to find an unstated moral:</b></p>
                    <ol><li>What mistake did a character make (or what wise thing did a character do)?</li>
                    <li>What happened because of it?</li>
                    <li>Turn it into advice for anyone, with <b>no names</b>: "If you…, you will…" or "Don't…".</li></ol>
                    <table><tr><th>Too specific (an event)</th><th>A real moral (a lesson for everyone)</th></tr>
                    <tr><td>The hare fell asleep and lost the race.</td><td>Slow and steady effort can beat speed.</td></tr>
                    <tr><td>The dog dropped his bone in the stream.</td><td>If you are greedy for more, you may lose what you have.</td></tr></table>
                    <div class="la-warn"><b>Common mistake:</b> writing what happened instead of the lesson. If your moral has a character's name or a detail from the
                    story in it (the hare, the bone, the stream), it is still a summary. Make it fit <i>anyone</i>.</div>
                    <div class="la-tip">Many old sayings started as morals: <i>Look before you leap. Don't count your chickens before they hatch. One good turn deserves another.</i></div>`,
            },
            {
                h: 'Myth, legend or tall tale? The three look-alikes',
                html: `<p>These three are the most often mixed up. Ask <b>who the hero is</b> and <b>why the story is told</b>.</p>
                    <div class="la-cols">
                    <div><h4>Myth</h4><p><b>Gods</b> and goddesses with superhuman powers. Told to <b>explain</b> the world: why winter comes, where fire came from.</p><p><i>Demeter's sorrow brings winter.</i></p></div>
                    <div><h4>Legend</h4><p>A <b>human hero who may really have lived</b>, in <b>real places</b>. Some is true; the deeds grew in the telling.</p><p><i>Robin Hood in Sherwood Forest; Johnny Appleseed in Ohio.</i></p></div>
                    <div><h4>Tall tale</h4><p>A larger-than-life hero whose deeds are <b>wildly exaggerated on purpose — for laughs</b>.</p><p><i>Paul Bunyan's footprints became lakes.</i></p></div></div>
                    <div class="la-rule">Gods → myth. &nbsp; Real hero + real place → legend. &nbsp; Impossible + funny → tall tale.</div>
                    <div class="la-warn"><b>Watch out:</b> A legend is not "all true" and not "all false." John Chapman really planted thousands of apple trees —
                    but he did not plant <i>every</i> apple tree in the country. And not every old story is a myth: no gods, no myth!</div>`,
            },
            {
                h: 'Patterns that keep turning up',
                html: `<p>Because these tales were told aloud, they use patterns that are easy to remember. Spot a pattern and you can often <b>predict</b> what will happen.</p>
                    <table><tr><th>Pattern</th><th>What it looks like</th></tr>
                    <tr><td><b>The rule of three</b></td><td>three wishes, three tasks, three brothers, three tries — the third one is different</td></tr>
                    <tr><td><b>The youngest or smallest wins</b></td><td>the older, bigger ones fail; the youngest, the smallest, the one everyone laughs at succeeds</td></tr>
                    <tr><td><b>A test of kindness in disguise</b></td><td>a beggar or old woman asks for help; the kind one is rewarded when the stranger turns out to be magical or royal</td></tr>
                    <tr><td><b>A magical helper</b></td><td>a talking animal, a fairy, a magic object does what the hero cannot</td></tr>
                    <tr><td><b>A warning that is ignored</b></td><td>"Don't open the box." "Don't look back." … and then they do</td></tr>
                    <tr><td><b>A foolish wish</b></td><td>a wish comes true and brings trouble (a golden touch, a sausage on a nose)</td></tr>
                    <tr><td><b>A growing chain</b> (cumulative tale)</td><td>each event adds to the last: the cat chased the dog that chased…</td></tr>
                    <tr><td><b>The trick that backfires</b></td><td>the trickster is caught by his own trick</td></tr></table>
                    <div class="la-tip"><b>Predict!</b> When the first two brothers fail, bet on the third. When someone hears "Whatever you do, don't…", get ready for trouble.</div>`,
            },
            {
                h: 'One tale, many places: comparing versions',
                html: `<p>The same tale traveled with people from country to country, and each place made it its own. Stories like <i>Cinderella</i> are
                    told in hundreds of versions around the world; one was written down in China more than a thousand years ago.</p>
                    <p>To compare two versions, make a chart:</p>
                    <table><tr><th>Stays the same (the bones)</th><th>Changes (the clothes)</th></tr>
                    <tr><td>the problem · the pattern · the lesson · the shape of the ending</td><td>the setting · the names · the animals · the helper · the lost object · small details of the ending</td></tr></table>
                    <div class="la-model"><b>Version A:</b> Three little pigs build houses of straw, sticks and bricks. A wolf cannot blow down the brick house.<br>
                    <b>Version B:</b> In the desert, three javelinas build houses of tumbleweeds, cactus ribs and adobe. A coyote cannot blow down the adobe house.<br>
                    <b>Same:</b> three builders; the strongest house keeps them safe. <b>Different:</b> the setting, the materials, the hungry animal.</div>
                    <div class="la-warn"><b>Common mistake:</b> "They are different stories because the names changed." If the problem, pattern and lesson are the same,
                    it is the <b>same tale in a new place</b>.</div>`,
            },
            {
                h: 'Old tales in everyday words',
                html: `<p>Old tales are hiding in words we use every day. Knowing the story tells you what the word means.</p>
                    <table><tr><th>We say…</th><th>It means…</th><th>It comes from…</th></tr>
                    <tr><td>sour grapes</td><td>pretending not to want what you can't have</td><td>the fox who couldn't reach the grapes (fable)</td></tr>
                    <tr><td>to cry wolf</td><td>to give a false alarm</td><td>the shepherd boy (fable)</td></tr>
                    <tr><td>the Midas touch</td><td>everything you try succeeds</td><td>King Midas (myth)</td></tr>
                    <tr><td>an Achilles' heel</td><td>a weak spot</td><td>a Greek hero who could be hurt only on his heel (myth)</td></tr>
                    <tr><td>a herculean task</td><td>a job needing enormous effort</td><td>Hercules and his twelve labors (myth)</td></tr>
                    <tr><td>echo, panic, cereal, volcano</td><td>everyday words</td><td>Echo, Pan, Ceres and Vulcan (Greek and Roman myths)</td></tr></table>
                    <div class="la-tip">When you meet a strange expression, ask: <i>Is there a story behind it?</i> Picture the story, and the meaning usually jumps out.</div>`,
            },
            {
                h: 'Putting it together: reading an old tale',
                html: `<ol><li><b>Who is in it?</b> Gods → myth. A real-sounding hero and real places → legend. Princes and magic → fairy tale. Animals → keep going!</li>
                    <li><b>What is it for?</b> A lesson → fable. An explanation ("and that is why") → pourquoi tale or myth. A trick → trickster tale. Laughs from huge exaggerations → tall tale.</li>
                    <li><b>What pattern do you see?</b> Threes, the youngest, a disguise, a helper, a warning, a wish, a chain?</li>
                    <li><b>What is the lesson?</b> Say it for everyone, with no names.</li>
                    <li><b>Have you met it before?</b> Compare it with another version: what stayed the same, and what changed?</li></ol>
                    <div class="la-key">Prove your answer with a clue from the tale: <i>"It is a legend because it names Sherwood Forest, a real place, and no one knows if Robin Hood really lived."</i></div>`,
            },
        ],
        summary: [
            { topic: 'Kinds of tales', points: ['Fable: short + moral', 'Myth: gods, explains the world', 'Legend: hero who may have lived, real places', 'Tall tale: funny exaggeration', 'Trickster: small and clever wins', 'Pourquoi: "and that is why…"', 'Fairy tale: magic, royalty, happy ending'] },
            { topic: 'Morals', points: ['Stated = in words; unstated = you infer it', 'A lesson for everyone — no names, no story details'] },
            { topic: 'Patterns', points: ['Threes, the youngest wins, a kindness test in disguise', 'Magic helper, ignored warning, foolish wish, growing chain, backfiring trick'] },
            { topic: 'Versions & words', points: ['Same bones (problem, pattern, lesson), new clothes (setting, names)', 'Sour grapes, cry wolf, Midas touch, Achilles\' heel come from tales'] },
        ],
        examples: [
            {
                title: 'Which kind of tale?',
                q: 'The god of the sea and the goddess of wisdom both wanted to protect a new city in ancient Greece. The sea god gave the people a spring of salty water; the goddess gave them an olive tree. The people chose the olive tree and named their city Athens, after the goddess Athena. What kind of tale is this?',
                steps: ['Who is in it? A god and a goddess with superhuman powers.', 'What is it for? It explains how a real city got its name — using gods.', 'Gods + explaining = <b>myth</b>. (A legend would be about a human hero who may really have lived.)'],
                answer: 'It is a <b>myth</b>: its main characters are gods, and it explains something about the world.',
            },
            {
                title: 'Talking animals are not always a fable',
                q: 'Tiny Rabbit tells huge Bear that the moon has fallen into the pond and that whoever catches it will be king of the forest. Bear dives in again and again, while Rabbit eats Bear\'s honey. Is this a fable?',
                steps: ['Animals talk — but that is not enough to make a fable.', 'There is no moral. The story is about a small, clever animal fooling a big, strong one.', 'Small + clever beats big + strong = a trickster tale.'],
                answer: 'No — it is a <b>trickster tale</b>.',
            },
            {
                title: 'Find an unstated moral',
                q: 'A crow sat in a tree with a piece of cheese. A fox said, "What a lovely voice you must have! Won\'t you sing for me?" The crow opened her beak to sing, and the cheese fell straight into the fox\'s mouth. What is the moral?',
                steps: ['What mistake did the crow make? She believed the fox\'s flattery.', 'What happened? She lost her cheese to the fox.', 'Make it a lesson for anyone, with no names: be careful of people who praise you because they want something.'],
                answer: '<b>Be careful of people who flatter you to get something from you.</b>',
            },
            {
                title: 'Moral or event?',
                q: 'Which one is a moral? (A) "The grasshopper had no food when winter came." (B) "Work today so that you will have what you need tomorrow."',
                steps: ['(A) names a character and tells what happened in one story — an event.', '(B) gives advice that fits anyone — a moral.'],
                answer: '<b>(B)</b> is the moral. (A) is an event.',
            },
            {
                title: 'Spot the pattern',
                q: 'A poor boy meets an old man on the road who asks for his last apple. The boy gives it to him. The old man smiles, turns into a wizard, and gives the boy a flute that makes everyone who hears it dance. Which pattern is this?',
                steps: ['Someone who looks poor asks for help.', 'The boy is kind and shares.', 'The stranger turns out to be magical and rewards him.'],
                answer: '<b>A test of kindness by someone in disguise.</b>',
            },
            {
                title: 'Compare two versions',
                q: 'A: A hare races a tortoise, takes a nap, and loses. B: A speedy rabbit races a snail through a garden, stops to nibble lettuce, and loses. What stays the same, and what changes?',
                steps: ['Look for the bones: a fast animal races a slow one, stops to do something else, and loses.', 'Look for the clothes: the animals (tortoise or snail) and why the fast one stops (a nap or lettuce).'],
                answer: '<b>Same:</b> a fast animal stops along the way and loses to a slow, steady one. <b>Different:</b> the animals and the reason the fast one stops.',
            },
            {
                title: 'A word from a tale',
                q: '"Don\'t <b>cry wolf</b> about a stomachache just to skip the test." What does <i>cry wolf</i> mean, and where does it come from?',
                steps: ['Remember the fable: a shepherd boy shouted "Wolf!" as a joke, again and again.', 'When a real wolf came, nobody believed him.', 'So to cry wolf is to give a false alarm.'],
                answer: 'To <b>cry wolf</b> is to call for help when you do not need it. It comes from the fable of the shepherd boy.',
            },
        ],
        practice: [
            {
                id: 'kind-def', name: 'Match the kind of tale', level: 1,
                directions: 'Read each description. Circle the letter of the kind of tale it describes.',
                gen(rng) {
                    const [k, d] = rng.pick(FEATURES);
                    if (rng.bool()) {
                        return {
                            q: `${d}<br><b>Which kind of tale is this?</b>`,
                            ans: LA.mc(rng, k, wrongKinds(rng, k)),
                            hint: 'Ask: who is in it, and what is it for — a lesson, an explanation, a trick, a hero, or laughs?',
                            sol: `This describes a <b>${k}</b>: ${KIND_SIGN[k]}.`, topic: 'feat-' + d.slice(0, 20),
                        };
                    }
                    const others = rng.shuffle(FEATURES.filter(([k2]) => k2 !== k && !EXCL[k].includes(k2)));
                    const wrong = [];
                    for (const [k2, d2] of others) if (wrong.length < 3 && !wrong.some(w => w[0] === k2)) wrong.push([k2, d2]);
                    return {
                        q: `Which sentence describes a <b>${k}</b>?`,
                        ans: LA.mc(rng, d, wrong.map(w => w[1])),
                        hint: `Remember the signs of a ${k}. Cross out sentences that describe other kinds of tales.`,
                        sol: `A ${k} has ${KIND_SIGN[k]}. The other sentences describe ${wrong.map(w => LA.an(w[0]) + ' ' + w[0]).join(', ')}.`, topic: 'feat-' + d.slice(0, 20),
                    };
                },
            },
            {
                id: 'could-happen', name: 'Could it really happen?', level: 1,
                directions: 'Each sentence comes from a tale. Could it really happen in our world? Circle the letter.',
                gen(rng) {
                    const [s, real] = rng.pick(REALITY);
                    const k = ['Could really happen', 'Could not really happen'];
                    return {
                        q: `"${s}"`,
                        ans: LA.choice2(k[real ? 0 : 1], k),
                        hint: 'Do animals or objects talk? Is there magic, a god, or a giant exaggeration? If not, it could really happen.',
                        sol: real ? 'Nothing here is magic, impossible or a talking animal — people and animals really do this.' : 'This could not happen in real life: it needs talking animals or objects, magic, gods, or an impossible exaggeration. That is a clue you are reading a traditional tale, not a true story.',
                        topic: 'real-' + s.slice(0, 20),
                    };
                },
            },
            {
                id: 'moral-or-event', name: 'Moral or event?', level: 1,
                directions: 'Is each sentence a moral (a lesson for everyone) or an event (something that happened in one story)? Circle the letter.',
                gen(rng) {
                    const f = rng.pick(MINI);
                    const moral = rng.bool();
                    const s = moral ? f.m : f.e;
                    const k = ['Moral — a lesson for everyone', 'Event — what happened in one story'];
                    return {
                        q: `"${s}"`,
                        ans: LA.choice2(k[moral ? 0 : 1], k),
                        hint: 'Does it name a character or a detail from one story? Or would it be good advice for anybody?',
                        sol: moral ? 'It gives advice that fits anyone and names no character, so it is a moral.' : 'It tells what one character did or what happened in one story, so it is an event, not a lesson.',
                        topic: 'mf-' + f.id,
                    };
                },
            },
            {
                id: 'tale-kind', name: 'What kind of tale?', level: 1,
                directions: 'Read each short tale. Circle the letter of the kind of tale it is.',
                gen(rng) {
                    const x = rng.pick(SUMS);
                    return {
                        q: `${x.s}<br><b>What kind of tale is this?</b>`,
                        ans: LA.mc(rng, x.k, wrongKinds(rng, x.k)),
                        hint: 'Who is in it (gods? a real hero? ordinary people? clever animals?) and what is it for (a lesson, an explanation, a trick, laughs)?',
                        sol: `It is ${LA.an(x.k)} <b>${x.k}</b>: it has ${KIND_SIGN[x.k]}.`,
                        topic: sumTopic(x),
                    };
                },
            },
            {
                id: 'fable', name: 'Read a fable', level: 2, passage: true,
                directions: 'Read the fable. Then answer the questions. Look back at the fable to find your answers.',
                gen: passageGen(FABLES),
            },
            {
                id: 'choose-moral', name: 'Choose the moral', level: 2,
                directions: 'Read each fable. Its moral has been left out. Circle the letter of the best moral.',
                gen(rng) {
                    const f = rng.pick(MINI);
                    return {
                        q: `${f.t}<br><b>Which is the best moral for this fable?</b>`,
                        ans: LA.mc(rng, f.m, [f.e, f.wl, f.u]),
                        hint: 'A moral is a lesson for everyone. Cross out any choice that just tells what happened, any choice that teaches the opposite, and any saying about a different situation.',
                        sol: `<b>${f.m}</b> "${f.e}" only tells what happened; "${f.wl}" is not what the fable shows; "${f.u}" fits a different story.`,
                        topic: 'mf-' + f.id,
                    };
                },
            },
            {
                id: 'tale-pattern', name: 'Spot the pattern', level: 2,
                directions: 'Read each short tale. Circle the letter of the pattern it uses.',
                gen(rng) {
                    const [p, s, ex] = rng.pick(PATTERNS);
                    const pool = Object.keys(PAT).filter(k => k !== p && !ex.includes(k));
                    return {
                        q: `${s}<br><b>Which pattern from traditional tales does this tale use?</b>`,
                        ans: LA.mc(rng, PAT[p], rng.sample(pool, 3).map(k => PAT[k])),
                        hint: 'Look for a repeat, a warning, a wish, a disguise, a helper, a growing list, or a trick that goes wrong.',
                        sol: `<b>${PAT[p]}.</b> ${PAT_WHY[p]}`,
                        topic: patTopic(s) || 'pat-' + s.slice(0, 18),
                    };
                },
            },
            {
                id: 'expression', name: 'Words from old tales', level: 2,
                directions: 'Read each sentence. Answer the question about the word or saying in bold.',
                gen(rng) {
                    const e = rng.pick(EXPR);
                    if (rng.bool()) {
                        return {
                            q: `${e.s}<br><b>What does "${e.x}" mean?</b>`,
                            ans: LA.mc(rng, e.m, e.wm),
                            hint: 'Use the rest of the sentence as a clue — and think of the old story behind the words.',
                            sol: `"${e.x}" means <b>${e.m}</b>. It comes from ${e.from}.`, topic: e.topic,
                        };
                    }
                    const wrong = rng.sample(EXPR.filter(o => o !== e), 3).map(o => o.from);
                    return {
                        q: `${e.s}<br><b>Which old story does "${e.x}" come from?</b>`,
                        ans: LA.mc(rng, e.from, wrong),
                        hint: 'Which story has a character or an event that matches the words?',
                        sol: `It comes from <b>${e.from}</b>. Today "${e.x}" means ${e.m}.`, topic: e.topic,
                    };
                },
            },
            {
                id: 'tale-clue', name: 'Find the clue', level: 2,
                directions: 'Read each short tale. Circle the letter of the detail that best proves what kind of tale it is.',
                gen(rng) {
                    const x = rng.pick(SUMS.filter(y => y.c));
                    return {
                        q: `${x.s}<br><b>Which detail best shows that this is ${LA.an(x.k)} ${x.k}?</b>`,
                        ans: LA.mc(rng, x.c, x.d),
                        hint: `Remember the signs of ${LA.an(x.k)} ${x.k}. Which detail could NOT appear in just any story?`,
                        sol: `<b>${x.c}</b> That is a sign of ${LA.an(x.k)} ${x.k} (${KIND_SIGN[x.k]}). The other details could be in many kinds of stories.`,
                        topic: sumTopic(x),
                    };
                },
            },
            {
                id: 'tale', name: 'Read a myth, legend or folktale', level: 3, passage: true,
                directions: 'Read the tale. Then answer the questions. Look back at the tale to find your answers.',
                gen: passageGen(TALES),
            },
            {
                id: 'two-versions', name: 'Compare two versions', level: 3,
                directions: 'Read both versions of the tale. Then circle the letter of the best answer.',
                gen(rng) {
                    const v = rng.pick(VERSIONS);
                    const same = rng.bool();
                    return {
                        q: `<b>Two versions of a tale about ${v.title}</b><br><b>Version A:</b> ${v.A}<br><b>Version B:</b> ${v.B}<br><b>${same ? 'What is the same in both versions?' : 'What is different between the two versions?'}</b>`,
                        ans: same ? LA.mc(rng, v.same, v.ws) : LA.mc(rng, v.diff, v.wd),
                        hint: same ? 'Look for the "bones": the problem, the pattern and how it ends. Check that the choice is true for BOTH versions.' : 'Look for the "clothes": the setting, the characters and the objects. Check each choice against both versions.',
                        sol: same ? `<b>Same:</b> ${v.same} Each wrong choice is true for only one version, or for neither.` : `<b>Different:</b> ${v.diff} The wrong choices are not true for the versions as written.`,
                        topic: v.topic,
                    };
                },
            },
            {
                id: 'write-moral', name: 'Write the moral', level: 3,
                directions: 'Read each fable. Write its moral as one sentence that gives a lesson for everyone. Do not use the characters\' names.',
                gen(rng) {
                    const f = rng.pick(MINI);
                    return {
                        q: `${f.t}<br><b>Write the moral of this fable.</b>`,
                        ans: LA.open(`${f.m} <i>(Other wordings are fine if they give the same lesson.)</i>`, ['Is one complete sentence', 'Gives advice for anyone — no character names or story details', 'Fits what happened in the fable'], { lines: 2 }),
                        hint: 'What did a character do wrong (or right), and what happened because of it? Now turn it into advice for anybody.',
                        sol: `A good moral: <b>${f.m}</b> Not a moral: "${f.e}" — that only tells what happened.`,
                        topic: 'mf-' + f.id,
                    };
                },
            },
            {
                id: 'why-tale', name: 'Finish a pourquoi tale', level: 3,
                directions: 'Read the beginning of the pourquoi tale. Write an ending of 3–4 sentences that explains the title. Finish with "And that is why…" or "And that is how…".',
                gen(rng) {
                    const [title, start, sample] = rng.pick(WHY);
                    return {
                        q: `<b>${title}</b><br>${start}<br><b>Finish the tale.</b>`,
                        ans: LA.open(sample, ['Tells an event that causes the change in the title', 'The change matches the title exactly', 'Ends with "And that is why…" or "And that is how…"', 'Stays in the past tense and makes sense'], { lines: 5 }),
                        hint: 'Ask: what happens to the animal that changes it forever? Make the change match the title, then end with "And that is why…".',
                        sol: 'A pourquoi tale ends by explaining something in nature. Your event should cause exactly the change in the title, and your last sentence should say so.',
                        topic: 'why-' + title,
                    };
                },
            },
        ],
        assignment: [['kind-def', 3], ['could-happen', 4], ['moral-or-event', 4], ['tale-kind', 3], ['fable', 1], ['choose-moral', 3], ['tale-pattern', 3], ['expression', 3], ['tale-clue', 2], ['tale', 1], ['two-versions', 2], ['write-moral', 1], ['why-tale', 1]],
    });
})();
