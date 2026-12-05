/* Reading · Step 12 · Point of View & Putting It All Together (capstone). */
(function () {
    'use strict';

    // ── Helpers ──
    /** Numbered prose paragraphs. */
    const P = (...paras) => paras.map((t, i) => `<p><span class="pn">${i + 1}</span> ${t}</p>`).join('');
    /** One question from a bank entry: x.k is the skill tag shown test-style before the question. */
    function makeItem(rng, x) {
        let ans;
        if (x.open) ans = LA.open(x.open, x.check || [], { lines: x.lines || 3 });
        else if (x.text) ans = LA.text(x.text[0], x.text);
        else if (x.fixed) ans = LA.mc(null, x.a, x.fixed, { keepOrder: true, inline: true });
        else ans = LA.mc(rng, x.a, x.w);
        return { q: (x.k ? `<i>(${x.k})</i> ` : '') + x.q, ans, hint: x.hint, sol: x.sol };
    }
    const passageGen = bank => rng => { const X = rng.pick(bank); return { title: X.title, passage: X.text, items: X.qs.map(x => makeItem(rng, x)) }; };

    const EVIDENCE = ['Answers the question in a complete sentence', 'Uses at least one detail or quotation from the passage', 'Explains how the evidence supports the answer'];

    // ── Fiction passages: narrators of every kind, questions on every skill ──
    const FICTION = [
        {
            title: 'Second Chair',
            text: P(
                `I had been first-chair trumpet in the Lincoln Middle School band for two whole years, so when Ms. Okafor posted the new seating chart on the band-room door, I read it three times. First chair: Priya Raman. Second chair: Jonah Ellis. My name looked small and lonely down there.`,
                `Priya had moved here from Ohio in October. She was quiet, she wore her hair in one long braid, and she could play a high C as easily as most people say hello. I had been practicing that note since summer, and it still came out sounding like a goose with a cold.`,
                `For a week I barely spoke to her. When she asked if I wanted to share a music stand, I said I had my own. When she laughed at a joke Marcus told, I decided she was showing off. I knew I was being unfair, but knowing it didn't make the hot, prickly feeling go away.`,
                `Then, two days before the winter concert, Ms. Okafor gave me a solo — eight measures near the end of "Winter Lights," right up near that high C. My stomach dropped to my shoes.`,
                `After rehearsal, I stayed behind to practice. The note cracked again and again. I was about to shove my trumpet into its case when Priya appeared in the doorway.`,
                `"You're pinching," she said. "Everybody does at first. Relax your lips and push more air from down here." She tapped her stomach.`,
                `I wanted to tell her I didn't need help. Instead I tried it. The note wobbled, then held, clear and bright as a bell.`,
                `We practiced for forty minutes. Priya showed me how she breathed before a long phrase, and I showed her a trick for remembering the tricky rhythm in measure twelve. By the time the custodian flicked the lights, we were both laughing.`,
                `At the concert, I played my solo without a single crack. When I sat down, Priya nudged my elbow and grinned. Second chair, I realized, is a fine place to sit when the person next to you is on your side.`),
            qs: [
                { k: 'Point of view', q: 'From which point of view is this story told?', a: 'First person — Jonah tells his own story.', w: ['Third person — an outside narrator tells about Jonah.', 'First person — Priya tells the story.', 'Third person — Ms. Okafor tells the story.'], hint: 'Look at the pronouns the narrator uses outside the quotation marks. Then find the narrator\'s name on the seating chart.', sol: 'The narrator says "I had been first-chair trumpet," and his own name, Jonah Ellis, is on the chart: "My name looked small." A character telling his own story = first person.' },
                { k: 'Figurative language', q: 'In paragraph 2, the high C "came out sounding like a goose with a cold." What does this simile show?', a: 'Jonah\'s high C sounded rough and unpleasant.', w: ['Jonah\'s trumpet was broken.', 'Jonah was sick on the day he practiced.', 'Jonah played the note very softly.'], hint: 'Imagine how a goose with a cold would sound. What is the sound being compared to?', sol: 'The simile compares his note to a sick goose\'s honk — it was harsh and ugly. Nothing says the trumpet was broken or that Jonah was sick.' },
                { k: 'Character', q: 'Which words best describe how Jonah feels in paragraph 3?', a: 'jealous and a little ashamed', w: ['proud and calm', 'bored and tired', 'scared and confused'], hint: 'Why is he avoiding Priya? And what does he admit in the last sentence of the paragraph?', sol: 'He snubs Priya because she took his chair (jealous), and he says "I knew I was being unfair" (ashamed).' },
                { k: 'Cause & effect', q: 'Why does Jonah stay after rehearsal?', a: 'He has a hard solo near the high C to get ready for.', w: ['Ms. Okafor told him to practice with Priya.', 'He wants to talk to Priya about the seating chart.', 'He is waiting for the custodian to lock up.'], hint: 'Reread paragraphs 4 and 5. What new problem does Jonah have?', sol: 'Paragraph 4 gives him a solo "right up near that high C," and paragraph 5 says he stayed to practice. Priya shows up by chance; no one told him to practice with her.' },
                { k: 'Sequence', q: 'What happens right after Priya tells Jonah to relax his lips?', a: 'Jonah tries it, and the note holds.', w: ['Jonah shoves his trumpet into its case.', 'Ms. Okafor gives Jonah the solo.', 'Jonah plays his solo at the concert.'], hint: 'Find Priya\'s advice in paragraph 6, then read the very next paragraph.', sol: 'Paragraph 7: "Instead I tried it. The note wobbled, then held." The solo was given earlier, and the concert comes later.' },
                { k: 'Theme', q: 'Which sentence best states the theme of the story?', a: 'A rival can become a friend if you let go of jealousy.', w: ['Practice makes a person perfect at the trumpet.', 'Music is fun.', 'New students should not take other people\'s places.'], hint: 'A theme is a lesson about life, not just about trumpets. What does Jonah learn about Priya?', sol: 'Jonah stops resenting Priya, accepts her help, and ends up glad she is "on your side." The trumpet choice is too narrow, "music is fun" is too broad, and the last choice is the opposite of the lesson.' },
                { k: 'Inference — use evidence', q: 'How does Jonah\'s attitude toward Priya change from the beginning to the end? Use two details from the story.', open: 'At first Jonah is jealous of Priya and avoids her — he refuses to share her music stand and decides she is "showing off." By the end he sees her as a friend and teammate: they practice and laugh together, and he says second chair is fine "when the person next to you is on your side."', check: ['Tells how Jonah feels at the beginning', 'Tells how he feels at the end', 'Uses two details or quotations from the story'], lines: 4, hint: 'Compare paragraph 3 with paragraphs 8 and 9.', sol: 'A strong answer shows the change from jealous to friendly and backs up each half with a detail.' },
            ],
        },
        {
            title: 'The Bridge Builders',
            text: P(
                `Amir had already drawn the bridge in his head before his cousin Dee even opened the bag of craft sticks. It would have two tall towers, a graceful curve like a rainbow, and tiny flags painted in the school colors. The sixth-grade challenge was simple: build a bridge from 200 craft sticks and glue that could span a 40-centimeter gap. The bridge that held the most weight would win.`,
                `"Pretty," Dee said when he showed her the sketch. "But will it hold anything?" She drew a row of triangles in the corner of his paper. "Triangles don't bend out of shape. Squares and curves do."`,
                `Amir nodded, but he wasn't really listening. Triangles looked like a fence, he thought. Nobody would remember a fence.`,
                `They built Amir's design first. It took three afternoons, and the glue made their fingers sticky and stiff. When they finished, the bridge was beautiful. Then Dee hung a bucket from the middle and began adding sand, one cup at a time. At the fourth cup, the curve sagged. At the fifth, it folded with a soft crunch, like a cracker stepped on in the carpet.`,
                `Amir stared at the broken sticks. His face felt hot. He thought about saying the glue was bad, or the sand was too heavy. Instead he picked up Dee's triangle drawing and smoothed it flat on the table.`,
                `"Show me how it works," he said.`,
                `Dee explained that when weight presses down on a triangle, the push spreads along all three sides, so no single stick takes all the force. They rebuilt the bridge as a long frame of triangles, called a truss, with a few of Amir's flags on top "for style." The second bridge looked plain. It also held fourteen cups of sand.`,
                `On contest day, their bridge came in second out of twenty-two. On the bus home, Amir sketched again — a bridge with triangles inside and a curve on top. This time he wrote Dee's name beside his own.`),
            qs: [
                { k: 'Point of view', q: 'This story is told in third person. Whose thoughts and feelings does the reader learn?', a: 'only Amir\'s', w: ['only Dee\'s', 'both Amir\'s and Dee\'s', 'no one\'s — the narrator tells only actions'], hint: 'Find sentences that tell what someone thought or felt inside, not what they said out loud.', sol: 'Paragraph 3 ("Triangles looked like a fence, he thought") and paragraph 5 ("His face felt hot. He thought about…") are Amir\'s thoughts. We only hear Dee\'s words. This is third person limited.' },
                { k: 'Vocabulary', q: 'In paragraph 4, the word <b>sagged</b> means —', a: 'sank down in the middle', w: ['got painted', 'grew taller', 'was glued again'], hint: 'What happens just after it sags? Use that clue.', sol: 'The curve sank under the weight of the sand, and one cup later it folded completely.' },
                { k: 'Cause & effect', q: 'Why did the first bridge fail?', a: 'Its curved shape bent out of shape under the weight.', w: ['The glue was bad.', 'Dee poured all the sand in at once.', 'It had too many triangles.'], hint: 'Dee gave a warning in paragraph 2. Amir only THOUGHT about blaming the glue.', sol: 'Dee said "squares and curves" bend out of shape, and the curve sagged and folded. Amir only considered blaming the glue; Dee added sand one cup at a time.' },
                { k: 'Compare & contrast', q: 'How were Amir\'s and Dee\'s ideas different at first?', a: 'Amir cared most about how the bridge looked; Dee cared most about how strong it was.', w: ['Amir wanted triangles; Dee wanted a curve.', 'Both wanted a plain bridge.', 'Amir wanted to win, but Dee did not care about the contest.'], hint: 'Reread paragraphs 1 and 2. What did each cousin talk about first?', sol: 'Amir pictured towers, a curve and flags; Dee asked "will it hold anything?" The second choice reverses them, and nothing says Dee did not care.' },
                { k: 'Character — evidence', q: 'Which sentence best shows that Amir is willing to learn from a mistake?', a: '"Instead he picked up Dee\'s triangle drawing and smoothed it flat on the table."', w: ['"Amir had already drawn the bridge in his head…"', '"Amir stared at the broken sticks."', '"On contest day, their bridge came in second out of twenty-two."'], hint: 'Look for the moment Amir chooses not to make excuses.', sol: 'He decides not to blame the glue and turns to Dee\'s idea instead. The other sentences are true but do not show him learning.' },
                { k: 'Theme', q: 'What is the theme of the story?', a: 'Listening to other people\'s ideas can make your own work better.', w: ['Bridges should always be beautiful.', 'Winning is the most important part of a contest.', 'Triangles are stronger than squares.'], hint: 'A theme is a life lesson. What did Amir learn about working with Dee?', sol: 'Amir\'s best bridge came from using Dee\'s idea, and he ends by drawing both names. "Triangles are stronger" is a science fact from the story, not its life lesson.' },
                { k: 'Summarize', q: 'Write a two- or three-sentence summary of the story.', open: 'Amir and his cousin Dee build a craft-stick bridge for a contest. Amir\'s fancy curved bridge collapses, so he listens to Dee\'s idea of using triangles. Their stronger bridge comes in second, and Amir learns to share credit.', check: ['Names the main characters and the contest', 'Tells the problem (the first bridge breaks)', 'Tells how it is solved and how it ends', 'Leaves out small details like the flags and the cups of sand'], lines: 4, hint: 'Somebody wanted… but… so… then…', sol: 'A summary keeps only the most important events, in order, in your own words.' },
            ],
        },
        {
            title: 'Paper Lanterns',
            text: P(
                `Mei had planned to spend Saturday at the skate park. Instead she was sitting at her grandmother's kitchen table, surrounded by red paper, scissors, and a pot of glue that smelled like old bread. The Lantern Festival was a week away, and Nai Nai wanted twelve lanterns for the front porch.`,
                `Mei folded her first sheet crooked. Her friends were probably landing tricks at the park right now, she thought, while she was stuck with paper. Twelve lanterns. This will take a hundred years.`,
                `Across the table, Nai Nai watched her granddaughter's frown and said nothing. She was remembering her own grandmother's hands, quick and wrinkled, folding lanterns in a tiny apartment far away. Back then Nai Nai had been impatient too. She hoped Mei would discover the same thing she once had, but she knew that kind of thing could not be told. It had to be found.`,
                `"Cut along the fold, but stop before the edge," Nai Nai said, and she showed her once, slowly.`,
                `Mei tried it. The paper opened into a row of neat slits. When she rolled it and glued the ends, it puffed into a real lantern, round in the middle like a little moon. Mei was surprised by how pleased she felt.`,
                `By the fourth lantern, her cuts were straight. By the seventh, she was adding her own designs — a cat, a skateboard, a tiny dragon. Nai Nai laughed at the skateboard and said it was the most modern lantern in the history of the family.`,
                `When the light outside turned orange, they had made all twelve. Nai Nai hung one over the stove and switched on the small bulb inside. The red paper glowed, and the dragon's shadow stretched across the ceiling.`,
                `Mei realized she had not thought about the skate park in hours. "Can we make more next year?" she asked.`,
                `Nai Nai smiled and passed her the scissors. Some things, she thought, can only be found.`),
            qs: [
                { k: 'Point of view', q: 'What kind of narrator tells this story?', a: 'Third person omniscient — the narrator tells what both Mei and Nai Nai think.', w: ['First person — Mei tells her own story.', 'Third person limited — we learn only Mei\'s thoughts.', 'First person — Nai Nai tells the story.'], hint: 'Whose private thoughts appear in paragraph 2? In paragraph 3?', sol: 'Paragraph 2 gives Mei\'s thoughts and paragraph 3 gives Nai Nai\'s memories and hopes. A narrator outside the story who knows more than one character\'s mind is omniscient.' },
                { k: 'Setting', q: 'Where does most of the story take place?', a: 'in Nai Nai\'s kitchen', w: ['at the skate park', 'at the Lantern Festival', 'in a tiny apartment far away'], hint: 'Where is Mei actually sitting? The other places are only thought about or remembered.', sol: 'Mei sits at "her grandmother\'s kitchen table" and stays there until the lanterns are done. The skate park is only in her thoughts, and the apartment is in Nai Nai\'s memory.' },
                { k: 'Figurative language', q: '"This will take a hundred years" (paragraph 2) is an example of —', a: 'hyperbole', w: ['simile', 'metaphor', 'personification'], hint: 'Could twelve lanterns really take a hundred years?', sol: 'It is a huge exaggeration that shows how bored and impatient Mei feels — that is hyperbole.' },
                { k: 'Character', q: 'How do Mei\'s feelings change during the story?', a: 'She starts out bored and impatient but ends up enjoying the work.', w: ['She starts out excited but ends up bored.', 'She is angry the whole time.', 'She starts out happy and ends up sad that she missed the skate park.'], hint: 'Compare paragraph 2 with paragraphs 5 and 8.', sol: 'At first she thinks it "will take a hundred years"; later she is "surprised by how pleased she felt" and asks to do it again next year.' },
                { k: 'Inference', q: 'What did Nai Nai hope Mei would "discover"?', a: 'that making lanterns together can be meaningful and fun', w: ['how to land new skateboard tricks', 'where the lanterns would be hung', 'that the glue smells like old bread'], hint: 'Nai Nai remembers being impatient herself. What did she find out back then?', sol: 'Nai Nai once felt impatient too, but came to love the tradition. Mei discovers the same joy when she starts adding her own designs and asks to make more.' },
                { k: 'Theme', q: 'Which sentence best states the theme?', a: 'Some things are worth more than they seem until you try them yourself.', w: ['Paper lanterns are hard to make.', 'Children should always do what their grandparents say.', 'Skateboarding is a waste of time.'], hint: 'Think about Nai Nai\'s last thought: "Some things… can only be found."', sol: 'Mei expected a boring day but found something she loved by doing it herself. The other choices are not supported — the story never says skateboarding is bad.' },
                { k: 'Use evidence', q: 'Explain what Nai Nai means by "Some things can only be found." Use details from paragraph 3 and the ending.', open: 'She means that you cannot just tell someone why a family tradition matters — they have to experience it. In paragraph 3, Nai Nai remembers being impatient herself and knows Mei must find the joy on her own. Mei does, because at the end she asks, "Can we make more next year?"', check: EVIDENCE, lines: 4, hint: 'What did Nai Nai decide NOT to do, and why? What shows that Mei "found" it?', sol: 'A good answer connects Nai Nai\'s memory in paragraph 3 to Mei\'s question at the end.' },
            ],
        },
        {
            title: 'The Weather Prophet',
            text: P(
                `My little brother, Leo, is eight years old, and he believes he is the world's greatest weather forecaster. He carries a notebook labeled CLOUD JOURNAL — TOP SECRET, and every morning he announces the forecast at breakfast like a TV reporter. "Today: sunny, with a chance of pancakes."`,
                `Most of the time, nobody listens. Dad nods while reading the news on his phone. Mom says, "Thank you, Leo," in the voice she uses for my drawings. And I, as the oldest, roll my eyes so hard I can practically see my own brain.`,
                `Last August, we went camping at Pine Lake. The first afternoon was perfect — blue sky, warm sun, the lake as flat as a mirror. Dad and I took the canoe out. Leo stayed on the shore with his notebook, staring west.`,
                `When we paddled back, he ran to the dock. "Tall clouds!" he shouted, pointing. "Puffy on the bottom and flat on top. That's a cumulonimbus. Thunderstorm coming in an hour. Maybe less."`,
                `I looked. A few white clouds were piled up over the hills, far away. "Leo, it's beautiful out," I said.`,
                `But Dad looked at the sky for a long moment. Then he looked at Leo's notebook, where my brother had drawn the same shape, labeled with arrows. "Let's put the rain cover on the tent," Dad said. "Just in case."`,
                `We grumbled, but we did it. We tied down the tarp, put the food in the car, and dragged the canoe up the bank. Forty minutes later, the wind turned cold, the sky went the color of a bruise, and rain came down so hard it bounced. Thunder rattled the pots. Inside our dry tent, the four of us listened to the storm drum on the roof.`,
                `Across the campground, I could hear other families shouting as they chased their blowing chairs.`,
                `Leo didn't say "I told you so." He just wrote in his notebook. The next morning at breakfast, I raised my hand before he could start. "Okay, Professor," I said. "What's the forecast?"`),
            qs: [
                { k: 'Point of view', q: 'Who is the narrator of this story?', a: 'Leo\'s older sister or brother', w: ['Leo', 'Dad', 'an outside narrator who is not in the story'], hint: 'Look for clues like "My little brother, Leo" and "I, as the oldest."', sol: 'The narrator calls Leo "my little brother" and says "I, as the oldest," so the narrator is Leo\'s older sibling, telling the story in first person.' },
                { k: 'Figurative language', q: 'In paragraph 3, "the lake as flat as a mirror" means that the lake was —', a: 'very calm and smooth', w: ['made of glass', 'very shallow', 'very cold'], hint: 'What does the surface of a mirror look like?', sol: 'The simile compares the water to a mirror\'s smooth surface: there were no waves.' },
                { k: 'Cause & effect', q: 'Why did Dad decide to put the rain cover on the tent?', a: 'He studied the clouds and saw Leo\'s careful notes about them.', w: ['It had already started to rain.', 'Mom told him to.', 'The narrator warned him about a storm.'], hint: 'Reread paragraph 6. What two things did Dad look at?', sol: 'Dad "looked at the sky for a long moment" and then at Leo\'s labeled drawing. The rain came forty minutes later, and the narrator actually doubted Leo.' },
                { k: 'Sequence', q: 'Which of these happened first?', a: 'Dad and the narrator took the canoe out.', w: ['Leo shouted about the tall clouds.', 'The family dragged the canoe up the bank.', 'Thunder rattled the pots.'], hint: 'Follow the camping trip from paragraph 3 forward.', sol: 'The canoe trip is in paragraph 3; Leo shouts when they paddle back (4); then they pack up (7); then the storm hits.' },
                { k: 'Character', q: 'How does the narrator\'s attitude toward Leo change?', a: 'At first the narrator doesn\'t take Leo seriously, but at the end shows respect for his forecasts.', w: ['At first the narrator admires Leo, but at the end is annoyed with him.', 'The narrator is afraid of Leo the whole time.', 'The narrator never changes.'], hint: 'Compare the eye-rolling in paragraph 2 with the last paragraph.', sol: 'The narrator rolls their eyes at the beginning but raises a hand and asks "Professor" Leo for the forecast at the end.' },
                { k: 'Compare & contrast', q: 'How was the narrator\'s family different from the other campers during the storm?', a: 'The family was ready and dry; the other families were caught by surprise.', w: ['The other families had better tents.', 'The family left the campground before the storm.', 'The other families had listened to Leo too.'], hint: 'Reread paragraphs 7 and 8.', sol: 'The family sat "inside our dry tent," while other families were "shouting as they chased their blowing chairs."' },
                { k: 'Inference — use evidence', q: 'Why does the narrator call Leo "Professor" at the end? Use evidence from the story.', open: 'The narrator now respects Leo\'s knowledge about weather. Leo correctly predicted the thunderstorm "in an hour, maybe less," and because Dad listened, the family stayed dry while other campers were caught in the storm. "Professor" is a friendly way of saying Leo is an expert.', check: EVIDENCE, lines: 3, hint: 'What did Leo get right? What does a professor know a lot about?', sol: 'Good answers connect the nickname to Leo\'s correct forecast.' },
            ],
        },
        {
            title: 'The Old Oak Remembers',
            text: `<p class="np">I was an acorn once, no bigger than your thumb,<br>dropped by a squirrel who forgot where she had hidden me.<br>The ground was cold. I waited. I am good at waiting.</p>
                <p class="np">When I was young, the farmer's children swung from my arms<br>and carved their names into my skin. It stung a little.<br>I let them. Children are a kind of weather, too.</p>
                <p class="np">I have held a hundred thousand birds.<br>I have worn the snow like a heavy white coat<br>and taken it off each April without being asked.</p>
                <p class="np">Now the farm is a town. The children are grandparents.<br>Cars hum past my roots all day like bees that never sleep.<br>Yet every spring I still unfold my leaves, green and new,<br>because a tree does not ask whether the world has changed.<br>It only asks for rain, and sun, and time.</p>`,
            qs: [
                { k: 'Point of view', q: 'Who is the speaker of this poem?', a: 'the oak tree', w: ['a squirrel', 'one of the farmer\'s children', 'a driver passing by in a car'], hint: 'Who was "an acorn once"?', sol: 'The speaker says "I was an acorn once" and talks about "my roots" and "my leaves." The tree speaks in first person.' },
                { k: 'Figurative language', q: '"I have worn the snow like a heavy white coat" is an example of —', a: 'a simile', w: ['a metaphor', 'hyperbole', 'an idiom'], hint: 'Look for the word that signals a comparison.', sol: 'It compares snow to a coat using <i>like</i>, so it is a simile.' },
                { k: 'Figurative language', q: 'Which kind of figurative language does the WHOLE poem use?', a: 'personification — a tree thinks, remembers and speaks like a person', w: ['hyperbole — everything is wildly exaggerated', 'idioms — sayings that do not mean what the words say', 'onomatopoeia — words that sound like noises'], hint: 'Can a real tree remember or talk?', sol: 'The tree remembers, waits, "lets" the children carve, and speaks — human actions given to a non-human thing.' },
                { k: 'Sequence', q: 'Which event in the tree\'s life came first?', a: 'A squirrel buried the acorn and forgot it.', w: ['Children carved their names into the tree.', 'The farm became a town.', 'Cars began humming past its roots.'], hint: 'The poem moves through time. Start with stanza 1.', sol: 'Stanza 1 tells of the acorn being dropped by a squirrel; the children come in stanza 2; the town and cars come last.' },
                { k: 'Inference', q: 'What does the line "Children are a kind of weather, too" suggest?', a: 'The tree accepts children as a natural part of life that comes and goes, like rain or snow.', w: ['Children can make it rain.', 'Children make the tree feel cold.', 'The tree is angry with children.'], hint: 'How does the tree treat weather? It "lets" the children carve their names. What does that show?', sol: 'The tree puts up with storms and snow patiently, and it says "I let them" about the children — it accepts both calmly.' },
                { k: 'Theme', q: 'Which sentence best states the theme of the poem?', a: 'Living things can keep growing even when the world around them changes.', w: ['Towns are better than farms.', 'Squirrels are forgetful animals.', 'You should never carve your name into a tree.'], hint: 'Read the last three lines carefully.', sol: 'The tree keeps unfolding new leaves "because a tree does not ask whether the world has changed." The other choices are details or ideas the poem does not teach.' },
                { k: 'Author\'s craft — use evidence', q: 'How does the tree feel about the changes around it? Use two lines from the poem as evidence.', open: 'The tree feels calm and patient about the changes. It says "I waited. I am good at waiting," and even though the farm became a town, it says "every spring I still unfold my leaves," because it "only asks for rain, and sun, and time."', check: ['Names a feeling (calm, patient, peaceful, accepting)', 'Quotes or retells two lines from the poem', 'Explains how the lines show that feeling'], lines: 3, hint: 'Look at stanza 1 and the last stanza. Is the tree upset or peaceful?', sol: 'Strong answers name a calm feeling and back it with two lines.' },
            ],
        },
        {
            title: 'The Missing Trophy',
            text: P(
                `The Westbrook Wildcats' soccer trophy had sat on the shelf in Coach Rivera's office for three weeks — a gold cup with a tiny soccer ball on top. On Monday morning, it was gone.`,
                `Kai noticed first. He had stopped by to drop off his permission slip and saw the empty spot, a clean square in the dust. His stomach tightened.`,
                `By lunch, everyone was whispering. "I bet it was Dylan," said Jasmine, stabbing her salad. "He was the last one in the locker room Friday. And he kept saying the trophy should be his because he scored the winning goal."`,
                `Kai looked across the cafeteria at Dylan, who was eating alone and staring at his tray. Kai remembered the goal — a perfect curling kick in the last minute. He also remembered that Dylan had passed the ball to Kai twice in that game when he could have shot it himself.`,
                `"I don't know," Kai said slowly. "Saying something isn't the same as doing it."`,
                `Jasmine shrugged. "Who else would take it?"`,
                `After school, Kai went looking for Coach Rivera. He found her in the parking lot, loading cones into her car. Before he could decide how to ask, she reached into the back seat and pulled out a box. Inside was the trophy, wrapped in a towel.`,
                `"You found it!" Kai blurted.`,
                `Coach laughed. "Found it? I took it to the trophy shop on Saturday to get every player's name engraved on the base. Look." She tilted the cup. Fifteen names were cut into the metal in neat letters. Kai's was there. So was Dylan's.`,
                `The next day, Kai sat down next to Dylan at lunch. He didn't mention the whispers. He just said, "Coach got all our names put on the trophy. Yours is right next to mine." Dylan looked up, and for the first time in two days, he smiled.`),
            qs: [
                { k: 'Point of view', q: 'Jasmine says, "I bet it was Dylan." Does that make the story first person?', a: 'No — the narrator is outside the story; "I" appears only in a character\'s spoken words.', w: ['Yes — Jasmine is the narrator because she says "I."', 'Yes — Kai is telling his own story.', 'No — Coach Rivera is the narrator.'], hint: 'Is the word "I" inside or outside quotation marks? How does the narrator refer to Kai?', sol: 'The narration says "Kai noticed first… His stomach tightened" — he, not I. "I" appears only inside quotation marks, so the story is third person.' },
                { k: 'Inference', q: 'Why is Dylan most likely eating alone?', a: 'He has probably heard the rumors that he took the trophy.', w: ['He doesn\'t like anyone on the team.', 'He is new at the school.', 'Kai told him to sit by himself.'], hint: 'What was "everyone" doing by lunch? When does Dylan finally smile?', sol: '"Everyone was whispering" about Dylan, and he smiles "for the first time in two days" only after Kai is kind to him. Nothing supports the other choices.' },
                { k: 'Cause & effect', q: 'Why was the trophy missing from the office?', a: 'Coach Rivera took it to have the players\' names engraved.', w: ['Dylan took it because he scored the winning goal.', 'Jasmine hid it as a joke.', 'It was moved to the locker room.'], hint: 'Find Coach Rivera\'s explanation in paragraph 9.', sol: 'Coach says she took it "to the trophy shop on Saturday to get every player\'s name engraved." The rumor about Dylan was wrong.' },
                { k: 'Character', q: 'Which word best describes Kai?', a: 'fair-minded', w: ['suspicious', 'careless', 'boastful'], hint: 'How does Kai react to Jasmine\'s accusation?', sol: 'Kai refuses to blame Dylan without proof ("Saying something isn\'t the same as doing it") and checks the facts himself.' },
                { k: 'Compare & contrast', q: 'How is Kai\'s reaction to the missing trophy different from Jasmine\'s?', a: 'Jasmine quickly blames Dylan, but Kai wants proof before judging.', w: ['Kai blames Dylan, but Jasmine defends him.', 'Both of them think Coach Rivera took it.', 'Jasmine is worried, but Kai does not care.'], hint: 'Reread paragraphs 3 to 6.', sol: 'Jasmine says "I bet it was Dylan… Who else would take it?" Kai answers "I don\'t know" and goes to find out. The second choice reverses them.' },
                { k: 'Theme', q: 'What is the theme of this story?', a: 'Don\'t judge someone before you know the facts.', w: ['Always lock your office door.', 'Players who score goals deserve trophies.', 'It is fun to solve mysteries.'], hint: 'What mistake did "everyone" make about Dylan?', sol: 'The rumor about Dylan was completely wrong; Kai, who waited for the facts, was right. That is the lesson.' },
                { k: 'Use evidence', q: 'Give two details that show Kai doubted Dylan had taken the trophy.', open: 'First, Kai remembered that Dylan had passed the ball to him twice when he could have shot it himself, which shows Dylan is not selfish. Second, Kai told Jasmine, "Saying something isn\'t the same as doing it," and then went to find out the truth from Coach Rivera.', check: ['Gives a first detail from the story', 'Gives a second detail from the story', 'Explains how the details show Kai\'s doubt'], lines: 3, hint: 'Look at what Kai remembers in paragraph 4 and what he says in paragraph 5.', sol: 'Any two of: the passes Dylan made, Kai\'s words to Jasmine, and Kai going to ask Coach himself.' },
            ],
        },
        {
            title: 'Grandpa\'s Cornbread',
            text: P(
                `Every year on his birthday, Grandpa made his famous cornbread — golden on top, crispy at the edges, and soft enough in the middle to melt butter on contact. This year he had hurt his wrist, so I announced that I would make it for him. How hard could it be? I had watched him do it at least ten times.`,
                `It turns out that watching is not the same as doing.`,
                `On my first try, I remembered the cornmeal, the flour, the eggs, the milk, and the butter. I did not remember the baking powder. The cornbread came out flat and heavy, like a yellow brick. My little sister knocked on it with her knuckle and said, "Hello? Anybody home?"`,
                `On my second try, I added baking powder, and the bread rose beautifully. Then I took a bite. It was so salty my eyes watered. I had used a tablespoon of salt instead of a teaspoon. A tablespoon is three times bigger. I learned that the hard way.`,
                `I was ready to give up and buy a cake from the store. Then Mom handed me a stained notebook from the kitchen drawer. On the first page, in Grandpa's slanted handwriting, it said: <i>Cornbread — try #1. Too dry.</i> Under that: <i>Try #2. Burned the bottom. Use the middle rack.</i> There were six tries before the line that said, at last, <i>PERFECT.</i>`,
                `I laughed out loud. Grandpa's famous cornbread had started as a disaster too.`,
                `For my third try, I followed his recipe exactly. I measured with the right spoons, set the oven to 400 degrees, and used the middle rack. When I pulled out the pan, the top was golden and the edges crackled.`,
                `At dinner, Grandpa took one bite, closed his eyes, and nodded. "Who taught you to make this?" he asked.`,
                `"You did," I said, and I slid the notebook across the table. Under his last line, I had added my own: <i>Malik — try #3. Perfect, too.</i>`),
            qs: [
                { k: 'Point of view', q: 'From whose point of view is the story told?', a: 'Malik\'s, in first person', w: ['Grandpa\'s, in first person', 'the little sister\'s, in first person', 'an outside narrator\'s, in third person'], hint: 'Who says "I announced that I would make it"? Check the last line for a name.', sol: 'The narrator uses I and my, and signs the notebook "Malik — try #3." Malik is telling his own story.' },
                { k: 'Cause & effect', q: 'What caused the second cornbread to taste bad?', a: 'Malik used a tablespoon of salt instead of a teaspoon.', w: ['Malik forgot the baking powder.', 'Malik used the wrong oven rack.', 'Malik baked it too long.'], hint: 'Be careful: the first and second tries went wrong in different ways.', sol: 'Paragraph 4: "I had used a tablespoon of salt instead of a teaspoon." Forgetting the baking powder was the FIRST try\'s problem.' },
                { k: 'Sequence', q: 'What happened right after Malik\'s second try failed?', a: 'He almost gave up, and then Mom gave him Grandpa\'s notebook.', w: ['He forgot the baking powder.', 'He served the cornbread at dinner.', 'He wrote his name in Grandpa\'s notebook.'], hint: 'Read the beginning of paragraph 5.', sol: 'Paragraph 5 begins "I was ready to give up… Then Mom handed me a stained notebook." Serving and signing come later; forgetting baking powder came earlier.' },
                { k: 'Figurative language', q: 'The first cornbread came out "like a yellow brick." This simile means it was —', a: 'flat, heavy and hard', w: ['golden and delicious', 'shaped like a perfect square', 'made of clay'], hint: 'What is a brick like? Look at the words just before the simile.', sol: 'The text says it was "flat and heavy," and the sister knocks on it like a door — it was hard as a brick.' },
                { k: 'Inference', q: 'Why did Malik laugh out loud when he read the notebook?', a: 'He found out that even Grandpa had failed many times before getting it right.', w: ['Grandpa\'s handwriting was funny.', 'The recipe had a joke written in it.', 'He thought the notebook was useless.'], hint: 'Read paragraph 6, right after the notebook.', sol: '"Grandpa\'s famous cornbread had started as a disaster too." Learning that his hero also made mistakes made him laugh with relief.' },
                { k: 'Theme', q: 'Which sentence best states the theme?', a: 'Mistakes are part of learning, even for experts.', w: ['Cornbread is the best birthday food.', 'Children should never cook.', 'Store-bought cakes are easier than homemade food.'], hint: 'What did both Malik and Grandpa need before they got it right?', sol: 'Grandpa needed six tries and Malik needed three. The first choice is an opinion and the others are not what the story teaches.' },
                { k: 'Inference — use evidence', q: 'What does Malik\'s note "Perfect, too" show about how he feels? Use evidence.', open: 'It shows Malik is proud and feels connected to Grandpa. He copied Grandpa\'s style of writing each try in the notebook, and "too" shows he sees himself following in Grandpa\'s footsteps. Grandpa\'s nod and "Who taught you to make this?" show the cornbread really was perfect.', check: EVIDENCE, lines: 3, hint: 'Whose notebook is it? Why does Malik write "too"?', sol: 'Good answers mention pride and the link to Grandpa\'s notebook.' },
            ],
        },
        {
            title: 'The Quiet Dog',
            text: P(
                `Zoe had made a list before she and her dad drove to the Riverside Animal Shelter: young, playful, fluffy, and able to catch a frisbee. She had practiced throwing frisbees in the backyard all week.`,
                `The shelter was loud. Dogs barked and jumped against their gates, tails wagging so hard their whole bodies shook. Zoe walked down the row, checking her list. A spotted puppy leaped and yipped. A golden one did a spin. Zoe laughed and tried to decide.`,
                `In the last kennel, an old brown dog lay on a blanket with her chin on her paws. The card on her gate said BISCUIT — 8 YEARS OLD — CALM, GENTLE, GOOD WITH KIDS. Biscuit did not bark. She had watched many families walk past her gate, and she had learned not to hope too hard. Still, she lifted her head when the girl stopped.`,
                `Zoe almost kept walking. Biscuit was not young, and she was not fluffy. But the dog looked at her with soft, steady eyes, as if she were waiting to hear what Zoe had to say.`,
                `"Can we meet her?" Zoe asked a volunteer.`,
                `In the visiting room, the puppies would have been bouncing off the walls. Biscuit walked over slowly, sniffed Zoe's sneakers, and leaned her whole warm weight against Zoe's leg. Zoe's dad raised his eyebrows. He had been worried that a puppy would be too much for their small apartment, but he had not wanted to spoil Zoe's excitement by saying so.`,
                `Zoe sat on the floor. Biscuit put her head in Zoe's lap and sighed, a long, happy sigh, the kind a person makes after setting down a heavy bag.`,
                `Zoe looked at her list. Then she folded it and put it in her pocket.`,
                `"She can't catch a frisbee," Dad said gently.`,
                `"That's okay," Zoe said, scratching behind Biscuit's ears. "I'll teach her something else. Or she can teach me."`,
                `That night, in a home that smelled like popcorn and laundry soap, Biscuit fell asleep at the foot of a bed for the first time in a year. She had learned not to hope too hard. It turned out she had not needed to stop hoping at all.`),
            qs: [
                { k: 'Point of view', q: 'How can you tell the narrator is third person omniscient?', a: 'The narrator tells the private thoughts and feelings of Zoe, her dad and Biscuit.', w: ['Zoe says "I" when she talks.', 'Biscuit tells the story herself.', 'The narrator tells only what Zoe is thinking.'], hint: 'Whose secret thoughts do we learn in paragraphs 3 and 6?', sol: 'We learn what Biscuit had learned (paragraph 3) and what Dad was secretly worried about (paragraph 6), plus Zoe\'s thoughts. An outside narrator who knows several minds is omniscient. Zoe\'s "I" is only in dialogue.' },
                { k: 'Character — evidence', q: 'Which detail best shows that Biscuit had been disappointed before?', a: '"she had learned not to hope too hard"', w: ['"an old brown dog lay on a blanket"', '"Biscuit walked over slowly, sniffed Zoe\'s sneakers"', '"CALM, GENTLE, GOOD WITH KIDS"'], hint: 'Which detail is about Biscuit\'s past experiences with families?', sol: 'She had watched many families walk past and "learned not to hope too hard" — she had been passed over many times.' },
                { k: 'Figurative language', q: 'The puppies "would have been bouncing off the walls." This idiom means they would have been —', a: 'wild and full of energy', w: ['actually crashing into the walls', 'trying hard to escape', 'feeling sick'], hint: 'Think about how the puppies acted in paragraph 2.', sol: 'It is an idiom for being extremely excited and energetic, like the leaping, yipping puppies — not literally hitting walls.' },
                { k: 'Inference', q: 'Why did Zoe fold up her list and put it in her pocket?', a: 'She decided Biscuit was the right dog even though Biscuit did not match the list.', w: ['She lost interest in getting a dog.', 'She wanted to show the list to the volunteer later.', 'Her dad told her to put it away.'], hint: 'What had just happened between Zoe and Biscuit in paragraph 7?', sol: 'Biscuit leaned on her and laid her head in her lap; Zoe no longer needed a list because she had chosen Biscuit. She later says "That\'s okay" about the frisbee.' },
                { k: 'Compare & contrast', q: 'How is Biscuit different from the puppies?', a: 'Biscuit is calm and quiet, while the puppies are loud and jumpy.', w: ['Biscuit is loud and jumpy, while the puppies are calm.', 'Biscuit can catch a frisbee, but the puppies cannot.', 'Biscuit is young and fluffy like the puppies.'], hint: 'Compare paragraph 2 with paragraph 3.', sol: 'The puppies "leaped and yipped," but Biscuit "did not bark" and walked over slowly.' },
                { k: 'Detail', q: 'What was Dad secretly worried about?', a: 'that a puppy would be too much for their small apartment', w: ['that Zoe would choose the golden puppy', 'that Biscuit was too old', 'that the shelter was too loud'], hint: 'This is one of the thoughts only an omniscient narrator could tell you. See paragraph 6.', sol: 'Paragraph 6: "He had been worried that a puppy would be too much for their small apartment."' },
                { k: 'Theme — use evidence', q: 'State the theme of the story in a full sentence. Support it with one detail.', open: 'The best choice is not always the one that matches your plans. Zoe wanted a young, fluffy dog that could catch a frisbee, but she chose quiet old Biscuit after Biscuit leaned against her, and she folded up her list because she knew Biscuit was right for her.', check: ['States the theme as a full sentence about life (not one word)', 'Supports it with a detail from the story', 'Explains how the detail shows the theme'], lines: 3, hint: 'Think about Zoe\'s list and what happened to it.', sol: 'Other good themes: "Don\'t judge by first appearances," "Be open to surprises." Each needs a supporting detail.' },
            ],
        },
        {
            title: 'Why Owl Watches the Night',
            text: P(
                `Long ago, when the forest was young, Owl was the proudest bird in the sky. He had the widest wings and the sharpest eyes, and he never let anyone forget it. "My eyes are so sharp," he boasted, "I can count the whiskers on a mouse from the top of the tallest pine."`,
                `The other birds grew tired of his bragging. Little Wren, who was clever though she was small, decided Owl needed a lesson.`,
                `"Owl," she said one morning, "since your eyes are the best in the forest, surely you can stare at the Sun without blinking. The rest of us would never dare."`,
                `Owl puffed out his feathers. He did not stop to think that the Sun was not a mouse. "Watch me," he said, and he flew up into the bright morning sky and fixed his great eyes on the Sun.`,
                `He stared until the whole world turned white and burning. When at last he tumbled back to his branch, he could see nothing in the daylight but dazzling spots. From then on, his eyes stayed tender and sore in the light.`,
                `Owl hid in the deep shade of a hollow tree, ashamed. The day was too bright for him now. But when evening came and the light faded to blue and gray, Owl discovered something surprising. In the soft dark, his eyes worked better than ever. He could see the beetle under the leaf and the mouse beneath the grass, while the other birds stumbled and tucked their heads under their wings.`,
                `From that night on, Owl kept watch while the forest slept. He warned the sleeping birds when the fox crept near, and in time they forgave his bragging. Owl, for his part, learned to speak less and listen more.`,
                `And that is why, to this day, Owl sleeps through the bright day and keeps his wise watch at night — and why he says only one word, over and over, as if still asking himself, "Who? Who? Who was I to boast?"`),
            qs: [
                { k: 'Genre & purpose', q: 'What kind of story is this?', a: 'a pourquoi tale — a story that explains why something in nature is the way it is', w: ['a biography of a real bird', 'a science article about owls', 'realistic fiction'], hint: 'Read the first words of paragraph 8: "And that is why…"', sol: 'It tells a made-up reason why owls are awake at night and say "Who?" — that is a pourquoi ("why") tale. Talking birds rule out a biography, a science article and realistic fiction.' },
                { k: 'Cause & effect', q: 'What caused Owl\'s eyes to become sore in the daylight?', a: 'He stared at the Sun to show off.', w: ['Wren pecked at his eyes.', 'He stayed awake too many nights.', 'The fox attacked him.'], hint: 'Reread paragraphs 4 and 5.', sol: 'Owl "fixed his great eyes on the Sun" to prove he could, and afterward his eyes "stayed tender and sore in the light." Staying up at night came AFTER, as an effect.' },
                { k: 'Character', q: 'Which words best describe Owl at the beginning of the story?', a: 'proud and boastful', w: ['shy and quiet', 'wise and humble', 'lazy and sleepy'], hint: 'What does Owl do in paragraph 1? Be careful: Owl changes later.', sol: 'He was "the proudest bird" and "boasted" about his eyes. "Wise and humble" describes him at the END.' },
                { k: 'Inference', q: 'Why did Wren dare Owl to stare at the Sun?', a: 'She knew his pride would make him try something foolish.', w: ['She wanted him to win a contest.', 'She thought it would make his eyes stronger.', 'She wanted to see the Sun herself.'], hint: 'Paragraph 2 says what Wren decided Owl needed.', sol: 'Wren "decided Owl needed a lesson" and used flattery ("your eyes are the best") to trick his pride.' },
                { k: 'Point of view', q: 'Which best describes the narrator?', a: 'A third-person narrator who knows what different characters think and feel', w: ['Owl, telling his own story in first person', 'Wren, telling the story in first person', 'A narrator who tells only Wren\'s thoughts'], hint: 'Is there an "I" telling the story? Whose thoughts are we told?', sol: 'The narrator uses he and she and knows Wren\'s plan, Owl\'s shame, and the other birds\' feelings — third person omniscient.' },
                { k: 'Theme', q: 'Which sentence best states the theme?', a: 'Bragging can lead to trouble, but a person can change and find a way to help others.', w: ['Birds should sleep during the day.', 'Small animals are always smarter than big ones.', 'You should never look at the Sun.'], hint: 'What did Owl learn by the end of paragraph 7?', sol: 'Owl\'s boasting hurt him, but he learned to "speak less and listen more" and became the forest\'s helper. The third choice overgeneralizes ("always"), and the last is a safety tip, not the story\'s life lesson.' },
                { k: 'Character change — use evidence', q: 'How does Owl change from the beginning to the end? Use evidence.', open: 'At the beginning Owl is a show-off who brags that he can count a mouse\'s whiskers from the tallest pine. By the end he is humble and helpful: he keeps watch at night, warns the birds when the fox comes, and "learned to speak less and listen more."', check: ['Tells what Owl is like at the beginning', 'Tells what Owl is like at the end', 'Uses a detail or quotation for each'], lines: 3, hint: 'Compare paragraph 1 with paragraph 7.', sol: 'Strong answers describe the change from boastful to humble/helpful with evidence for both.' },
            ],
        },
        {
            title: 'Snow Day Swap',
            text: P(
                `When the radio announced that Lakeview schools were closed for snow, Maya and her older brother, Theo, both cheered — but for very different reasons.`,
                `Maya, who was nine, pictured a snow fort with two rooms and a flag on top. She had been drawing plans for it in the margins of her math homework all week.`,
                `Theo, who was thirteen, had a different plan. He was secretly worried about the science test that had been scheduled for that day, and now he had one more day to study. He imagined spreading his notes across the kitchen table, where it was warm and quiet.`,
                `Then their mother came in, holding her phone. "Grandpa called," she said. "His driveway is buried, and his shoulder still hurts from his fall. Could one of you go shovel?"`,
                `Maya's face fell. If she went, the fort would have to wait, and the good packing snow might turn to ice by afternoon. Across the table, Theo was thinking almost the same thing about his test.`,
                `For a long moment, neither of them spoke. The kitchen clock ticked loudly.`,
                `Finally Theo pushed back his chair. "We'll both go," he said. "It'll take half the time." What he didn't say was that he planned to quiz himself on the planets while he shoveled.`,
                `Maya blinked. She hadn't expected that. "Okay," she said slowly, "but after, you have to help with the fort."`,
                `At Grandpa's house, they shoveled side by side while Theo muttered "Mercury, Venus, Earth, Mars…" under his breath. Maya started saying the planets with him, just to be silly. By the time the driveway was clear, she knew all eight in order.`,
                `Grandpa paid them in hot cocoa and a bag of oatmeal cookies. That afternoon, the fort got built — two rooms, a flag, and a sign that read SCIENCE LAB: NO PARENTS ALLOWED.`),
            qs: [
                { k: 'Point of view', q: 'Which point of view is used in this story?', a: 'Third person omniscient — the narrator tells both Maya\'s and Theo\'s private thoughts.', w: ['First person — Maya tells the story.', 'Third person limited — the reader learns only Maya\'s thoughts.', 'Third person limited — the reader learns only Theo\'s thoughts.'], hint: 'Is there an "I" outside the quotation marks? Then look for thoughts: whose do you learn?', sol: 'There is no narrator "I." We learn Maya\'s thoughts (paragraphs 2 and 5) AND Theo\'s secret worry and plan (paragraphs 3 and 7), so the narrator is omniscient.' },
                { k: 'Compare & contrast', q: 'How were Maya\'s and Theo\'s reasons for cheering different?', a: 'Maya wanted to build a snow fort; Theo wanted more time to study for a test.', w: ['Maya wanted more time to study; Theo wanted to build a snow fort.', 'Both of them wanted to visit Grandpa.', 'Maya wanted to sleep late; Theo wanted to go sledding.'], hint: 'Reread paragraphs 2 and 3.', sol: 'Paragraph 2 is about Maya\'s fort; paragraph 3 is about Theo\'s test. The first wrong choice flips them.' },
                { k: 'Cause & effect', q: 'Why did Grandpa need help?', a: 'His driveway was buried, and his shoulder still hurt from a fall.', w: ['He had lost his snow shovel.', 'He wanted company on a snow day.', 'His car would not start in the cold.'], hint: 'Reread what Mom says in paragraph 4.', sol: 'Mom says the driveway is buried and his shoulder "still hurts from his fall."' },
                { k: 'Inference', q: 'Why didn\'t Theo tell Maya about his plan to study while shoveling?', a: 'He was keeping his worry about the test a secret.', w: ['He had already finished studying.', 'He wanted Maya to do all the shoveling.', 'He had forgotten about the test.'], hint: 'Paragraph 3 uses the word "secretly." What was secret?', sol: 'Paragraph 3 says Theo was "secretly worried" about the test, so he kept that part to himself. He did not forget it—he quizzed himself on the planets.' },
                { k: 'Figurative language', q: 'In paragraph 5, "Maya\'s face fell" means that Maya —', a: 'looked disappointed', w: ['tripped and fell down', 'fell asleep at the table', 'looked excited'], hint: 'What was Maya about to lose if she went to Grandpa\'s?', sol: 'This idiom means a person\'s expression suddenly shows disappointment. Maya was afraid her fort would have to wait.' },
                { k: 'Theme', q: 'Which sentence best states the theme of the story?', a: 'Helping family can turn out better than you expect.', w: ['Snow forts should always have two rooms.', 'Studying is more important than playing.', 'Older brothers always know best.'], hint: 'Both kids gave up something to help. How did the day end for them?', sol: 'They helped Grandpa, still studied AND built the fort, and Maya even learned the planets. The other choices are too narrow or not supported.' },
                { k: 'Summarize — use evidence', q: 'How does the problem in the story get solved? Use two details from the story.', open: 'Both kids want to use the snow day for themselves, but Grandpa needs his driveway shoveled. Theo solves it by saying, "We\'ll both go," so it takes half the time, and he quizzes himself on the planets while they work. Afterward, there is still time to build Maya\'s fort.', check: EVIDENCE, lines: 4, hint: 'What is the problem in paragraph 4? What does Theo say in paragraph 7? What happens in paragraph 10?', sol: 'A strong answer names the problem, Theo\'s solution, and how both kids still got what they wanted.' },
            ],
        },
        {
            title: 'The Map in the Attic',
            text: P(
                `Grandma's attic smelled like cedar and old newspapers. I was supposed to be finding the box of holiday lights, but my flashlight landed on something more interesting: a rolled-up paper tied with a faded red ribbon.`,
                `I untied it carefully. It was a hand-drawn map of our neighborhood — but not the neighborhood I knew. Where the grocery store stands now, someone had drawn a pond with tiny ducks. Where our street ends, there was a dotted line labeled "Path to the Orchard." In the corner, in shaky letters, it said: <i>Drawn by Ruthie, age 10, 1961.</i>`,
                `Ruthie. That was Grandma's name.`,
                `I climbed down the ladder so fast that I nearly missed a step. Grandma was in the kitchen, rolling out pie dough. When she saw the map, she put down her rolling pin and wiped her hands on her apron. For a moment she didn't say anything. Her eyes looked shiny.`,
                `"I made that the summer we moved here," she said quietly. "There were only six houses on this street then. My friends and I caught tadpoles in that pond every single day."`,
                `"What happened to it?" I asked.`,
                `"The town filled it in when they built the store. I was grown by then." She traced the dotted line with one floury finger. "The orchard's gone too. But a few of the apple trees are still standing in Hartley Park, behind the ball fields. Most people don't know what they are."`,
                `That Saturday, Grandma and I walked to Hartley Park with the map. Behind the ball fields, just where she said, stood four gnarled old trees, their branches heavy with small, lumpy apples. Grandma picked one, polished it on her sleeve, and handed it to me.`,
                `It was so sour that my whole face scrunched up. Grandma laughed so hard she had to sit down on the grass.`,
                `"Exactly how I remember it," she said.`),
            qs: [
                { k: 'Point of view', q: 'Who is the narrator of this story?', a: 'Ruthie\'s grandchild, telling the story in first person', w: ['Grandma Ruthie, telling about her own childhood', 'an outside narrator who knows everyone\'s thoughts', 'one of Ruthie\'s childhood friends'], hint: 'The narrator says "I" and talks about "Grandma." Who calls Ruthie "Grandma"?', sol: 'The narrator says "Grandma\'s attic" and finds out that Ruthie "was Grandma\'s name." So the "I" is her grandchild — first person.' },
                { k: 'Inference', q: 'Why did Grandma\'s eyes look shiny in paragraph 4?', a: 'Seeing the map brought back strong memories of her childhood.', w: ['She had flour in her eyes.', 'She was angry that the narrator went into the attic.', 'She was tired from baking all day.'], hint: 'What does Grandma talk about right after she sees the map?', sol: 'She becomes quiet, then remembers the summer she moved and catching tadpoles — she is moved by the memories. Nothing suggests anger or flour in her eyes.' },
                { k: 'Compare & contrast', q: 'How is the neighborhood on the map different from the neighborhood today?', a: 'The map shows a pond and a path to an orchard where there are now a store and more houses.', w: ['The map shows more stores than there are today.', 'The map shows exactly the same streets and buildings.', 'The map shows the ball fields in Hartley Park.'], hint: 'Reread paragraphs 2, 5 and 7.', sol: 'The pond is now the grocery store, the orchard is gone, and the street once had only six houses.' },
                { k: 'Sequence', q: 'What did the narrator do right after finding out who drew the map?', a: 'hurried down the ladder to show Grandma', w: ['walked to Hartley Park', 'found the box of holiday lights', 'picked an apple from an old tree'], hint: 'Read paragraph 4.', sol: 'Right after paragraph 3, the narrator "climbed down the ladder so fast" to show Grandma. The park trip came that Saturday.' },
                { k: 'Vocabulary', q: 'In paragraph 8, the trees are <b>gnarled</b>. This word most likely means —', a: 'twisted and knobby from age', w: ['brand-new and straight', 'painted bright colors', 'cut down to stumps'], hint: 'The trees are "old," and they come from an orchard planted long ago.', sol: '"Old" is a context clue: gnarled describes trees that are twisted and lumpy with age. They are still standing, so they were not cut down.' },
                { k: 'Theme', q: 'Which sentence best states the theme?', a: 'Places change, but memories can keep the past alive.', w: ['Never go into an attic without permission.', 'Apples from stores taste better than apples from trees.', 'Maps are always correct.'], hint: 'The pond and orchard are gone. What is still there?', sol: 'The neighborhood changed, but the map and the old trees bring Grandma\'s memories back — and she shares them with her grandchild.' },
                { k: 'Character — use evidence', q: 'How does Grandma feel about the past? Use two details from the story.', open: 'Grandma loves remembering the past. When she sees the map, her eyes look shiny and she talks about catching tadpoles "every single day." At the park she laughs and says the sour apple is "exactly how I remember it," which shows that the memory makes her happy.', check: EVIDENCE, lines: 4, hint: 'Look at how she reacts in paragraphs 4–5 and 9–10.', sol: 'Strong answers use her shiny eyes, her stories, and her laughter at the end.' },
            ],
        },
        {
            title: 'Tryouts',
            text: P(
                `Leo had been dribbling a basketball in his driveway every night for three months, but as he walked into the gym for tryouts, his hands felt like they belonged to someone else.`,
                `Thirty kids were warming up. Some of them were a whole head taller than Leo. One boy in bright red sneakers was sinking shot after shot from the three-point line as if it were nothing. Leo swallowed hard. There were only twelve spots on the team.`,
                `Coach Ramirez blew her whistle. "Layup line! Let's go!"`,
                `Leo's first layup bounced off the rim. So did his second. His cheeks burned, and he was sure everyone was watching him. He thought about walking out the side door and never coming back.`,
                `Then he remembered what his older sister, Carmen, had told him the night before: "Coaches don't just watch the ball. They watch what you do after you miss."`,
                `So Leo hustled. He sprinted back on defense every single time. He dove for a loose ball and skidded across the floor. When a player fell during the scrimmage, Leo was the first to offer a hand. And on the last drill, he made three layups in a row.`,
                `At the end, Coach Ramirez gathered everyone at center court and said she would post the team list online that evening. Leo couldn't read anything on her face.`,
                `That night, he refreshed the page eleven times. At 8:14, the list appeared. He scanned it once, too fast, and didn't see his name. He scanned it again, slowly. Number eleven: Leo Castillo.`,
                `Under the list, Coach Ramirez had written a short note: "Skills can be taught. Effort can't. Congratulations to everyone who gave their all today."`,
                `Leo read the note three times. Then he went to find Carmen.`),
            qs: [
                { k: 'Point of view', q: 'This story is told in third person. Whose thoughts and feelings does the reader learn?', a: 'only Leo\'s', w: ['only Coach Ramirez\'s', 'both Leo\'s and Carmen\'s', 'the thoughts of the boy in red sneakers'], hint: 'Find sentences about what someone felt or thought inside. Whose are they?', sol: 'We learn that Leo swallowed hard, felt his cheeks burn, and "was sure everyone was watching him." Leo "couldn\'t read anything" on the coach\'s face, so we don\'t learn hers. This is third person limited.' },
                { k: 'Figurative language', q: '"His hands felt like they belonged to someone else" shows that Leo —', a: 'was so nervous that his hands felt clumsy and strange', w: ['had hurt his hands', 'was wearing someone else\'s gloves', 'felt calm and confident'], hint: 'This is a simile. How would your hands work if they felt like someone else\'s?', sol: 'The simile shows how nervousness made his well-practiced hands feel awkward. Nothing says he was hurt.' },
                { k: 'Character', q: 'Which words best describe Leo at tryouts?', a: 'nervous but determined', w: ['confident and bored', 'lazy and rude', 'angry and unfair'], hint: 'How does Leo feel at the start? What does he do after he misses?', sol: 'He is nervous (swallowing hard, cheeks burning) but keeps going and hustles — determined.' },
                { k: 'Cause & effect', q: 'Why did Leo start hustling after he missed his layups?', a: 'He remembered Carmen\'s advice that coaches watch what you do after you miss.', w: ['Coach Ramirez yelled at him to try harder.', 'The boy in red sneakers dared him.', 'He already knew he had made the team.'], hint: 'Read paragraph 5, then the first words of paragraph 6.', sol: 'Paragraph 6 begins "So Leo hustled" right after he remembers Carmen\'s words.' },
                { k: 'Inference', q: 'Why does Leo most likely go to find Carmen at the end?', a: 'to share the good news and thank her for her advice', w: ['to ask her to fix the computer', 'to complain about the coach', 'to practice layups in the dark'], hint: 'Whose advice helped Leo? What did the coach\'s note praise?', sol: 'The coach praised effort — exactly what Carmen told him to show. He wants to tell her it worked.' },
                { k: 'Theme', q: 'Which sentence best states the theme?', a: 'Effort and attitude can matter as much as talent.', w: ['Tall players always make the team.', 'It is better not to try out than to fail.', 'Expensive sneakers make you a better player.'], hint: 'Reread the coach\'s note in paragraph 9.', sol: '"Skills can be taught. Effort can\'t." Leo made the team because of his hustle, not his first layups.' },
                { k: 'Use evidence', q: 'How does Coach Ramirez\'s note connect to Leo making the team? Use evidence from the story.', open: 'The coach writes, "Skills can be taught. Effort can\'t." Leo missed his first layups, but then he sprinted back on defense, dove for a loose ball, and helped a fallen player up. The note shows that the coach chose players who showed effort, and that is why Leo made the team.', check: EVIDENCE, lines: 4, hint: 'Match the words of the note with what Leo did in paragraph 6.', sol: 'A strong answer quotes the note and connects it to at least one thing Leo did.' },
            ],
        },
    ];

    // ── Nonfiction passages: reviews, opinion pieces, articles, a biography, a letter ──
    const NONFICTION = [
        {
            title: 'Book Review: <i>The Clockwork Garden</i>',
            text: P(
                `I almost didn't pick up <i>The Clockwork Garden</i> by J. M. Torres. The cover — a tin robot holding a watering can — looked a little babyish for a sixth grader. I am very glad I gave it a chance, because it is the best adventure novel I have read this year.`,
                `The story follows Rosa Vega, a twelve-year-old who inherits her great-uncle's greenhouse. Inside, she finds a rusty robot named Sprocket who has been tending the plants alone for forty years. When a builder threatens to knock the greenhouse down, Rosa and Sprocket have thirty days to prove it is worth saving.`,
                `What makes the book special is Sprocket. He takes everything literally, so when Rosa tells him to "break a leg" before a big speech, he becomes very worried about her safety. Moments like this made me laugh out loud. But Sprocket also has a gentle side, and the chapter where he explains why he talks to the tomatoes every morning is one of the most touching scenes I have ever read.`,
                `The book is not perfect. The middle drags a little, with three chapters about soil testing that could have been one. Some readers may also guess the big surprise early.`,
                `Still, these are small problems in a big-hearted story. <i>The Clockwork Garden</i> is 312 pages long and is the first book in a planned series. If you like robots, mysteries, or stories about standing up for something you love, check it out from your library. You will not be sorry.`),
            qs: [
                { k: 'Author\'s purpose', q: 'What is the reviewer\'s main purpose?', a: 'to persuade readers to read the book by telling what is good about it', w: ['to entertain readers with a story about a robot', 'to teach readers how to grow tomatoes', 'to inform readers about the life of J. M. Torres'], hint: 'Read the last two sentences. What does the reviewer want you to do?', sol: 'The reviewer praises the book and ends "check it out… You will not be sorry." Entertaining with a robot story is the NOVEL\'s purpose, not the review\'s.' },
                { k: 'Fact & opinion', q: 'Which sentence from the review states a fact?', a: '"<i>The Clockwork Garden</i> is 312 pages long and is the first book in a planned series."', w: ['"…it is the best adventure novel I have read this year."', '"The middle drags a little…"', '"…these are small problems in a big-hearted story."'], hint: 'Which statement could you check by looking at the book itself?', sol: 'You can count the pages and check the publisher\'s plans. "Best," "drags," and "big-hearted" are the reviewer\'s judgments.' },
                { k: 'Author\'s attitude', q: 'Which best describes the reviewer\'s attitude toward the book?', a: 'enthusiastic, but honest about a few weaknesses', w: ['enthusiastic, and finds nothing wrong with it at all', 'disappointed and bored', 'angry that the book was so babyish'], hint: 'Paragraph 4 begins "The book is not perfect."', sol: 'The reviewer loves the book ("best adventure novel… this year") but admits the middle drags. The second choice ignores paragraph 4; the cover only LOOKED babyish.' },
                { k: 'Figurative language', q: 'Why does Sprocket worry when Rosa tells him to "break a leg"?', a: 'He takes the idiom literally, but it really means "good luck."', w: ['Rosa really has hurt her leg.', 'He thinks her speech is too long.', 'He is afraid of speaking in public.'], hint: 'The reviewer says Sprocket "takes everything literally."', sol: '"Break a leg" is an idiom that performers use for "good luck." Sprocket thinks she will actually get hurt.' },
                { k: 'Point of view', q: 'The review is written in first person ("I almost didn\'t…"). What does that tell readers?', a: 'The reviewer is sharing personal opinions and experiences with the book.', w: ['The review is the story of the reviewer\'s life.', 'The review contains only facts.', 'Rosa Vega wrote the review.'], hint: 'Who is "I"? What do the "I" sentences tell you?', sol: 'The "I" is the reviewer, telling how they reacted ("made me laugh out loud"). Reviews are mainly opinion.' },
                { k: 'Main idea', q: 'What is the main idea of paragraph 4?', a: 'The book has a couple of small weaknesses.', w: ['The book has three chapters about soil testing.', 'The book is not worth reading.', 'Readers will love the surprise ending.'], hint: 'What do the two details in paragraph 4 have in common?', sol: 'A slow middle and a guessable surprise are both weaknesses. The soil-testing detail is too narrow; "not worth reading" goes against the review.' },
                { k: 'Use evidence', q: 'Would the reviewer recommend this book to a friend who loves robots? Explain with evidence.', open: 'Yes. The reviewer calls it "the best adventure novel I have read this year" and says Sprocket the robot is "what makes the book special." In the last paragraph the reviewer says that if you like robots, you should check it out because "you will not be sorry."', check: EVIDENCE, lines: 3, hint: 'Look at paragraphs 3 and 5.', sol: 'Strong answers quote the review\'s praise of Sprocket or its final recommendation.' },
            ],
        },
        {
            title: 'Let Students Sleep',
            text: P(
                `Every school morning, my alarm goes off at 6:05. By the time the bus picks me up at 6:50, it is still dark, and half the kids on board are asleep against the windows. Our middle school starts at 7:40. I believe that is far too early, and our district should move the start time to 8:30.`,
                `The science is on my side. During the tween and teen years, the body's inner clock shifts later. Many students simply cannot fall asleep before 10:30 or 11 at night, no matter how hard they try. Doctors recommend that kids our age get about nine hours of sleep or more. If you fall asleep at 11 and wake at 6, you get only seven.`,
                `Missing sleep is not a small thing. Tired students have a harder time paying attention, remembering what they learned, and controlling their moods. The American Academy of Pediatrics, a group of children's doctors, has recommended that middle and high schools start no earlier than 8:30 a.m. Some districts that moved their start times later have reported better attendance and fewer students falling asleep in class.`,
                `Some people argue that a later start would cause problems with buses, sports, and parents' work schedules. These concerns are real. However, other districts have solved them by changing bus routes and holding practices a little later. If they can figure it out, so can we.`,
                `A later start is not about being lazy. It is about letting our brains work the way they are built to work. Please come to the school board meeting on March 12 and tell the board: let students sleep.`),
            qs: [
                { k: 'Author\'s purpose', q: 'Why did the author write this piece?', a: 'to persuade readers that school should start later', w: ['to inform readers about how school buses work', 'to entertain readers with a funny story about mornings', 'to explain how to fall asleep faster'], hint: 'Look at the last sentence of paragraphs 1 and 5.', sol: 'The author states an opinion ("our district should move the start time"), gives reasons, and asks readers to come to the meeting. That is persuasion.' },
                { k: 'Main idea', q: 'What is the main idea of the whole piece?', a: 'The school day should start later because students need more sleep.', w: ['The author\'s alarm goes off at 6:05.', 'Sleep is important for everyone.', 'A later start would cause problems with buses and sports.'], hint: 'Which choice is big enough to cover every paragraph, but not bigger?', sol: 'The alarm detail is too narrow, "sleep is important for everyone" is too broad, and the bus problem is the other side\'s argument.' },
                { k: 'Fact & opinion', q: 'Which sentence states an opinion?', a: '"I believe that is far too early, and our district should move the start time to 8:30."', w: ['"Our middle school starts at 7:40."', '"If you fall asleep at 11 and wake at 6, you get only seven."', '"The American Academy of Pediatrics… has recommended that middle and high schools start no earlier than 8:30 a.m."'], hint: 'Look for clue words like <i>believe</i> and <i>should</i>.', sol: '"I believe" and "should" signal the author\'s opinion. The others can be checked: the school schedule, simple math, and the doctors\' group\'s published advice.' },
                { k: 'Cause & effect', q: 'According to paragraph 2, why can\'t many students fall asleep early?', a: 'Their inner body clock shifts later during the tween and teen years.', w: ['They stay up late doing homework.', 'The bus comes too early in the morning.', 'They drink too much soda.'], hint: 'Find the sentence right before "Many students simply cannot fall asleep…"', sol: 'The text says "the body\'s inner clock shifts later." Homework and soda are never mentioned, and the early bus is a different problem.' },
                { k: 'Author\'s point of view', q: 'In paragraph 4, how does the author treat people who disagree?', a: 'The author admits their worries are real, then explains how they could be solved.', w: ['The author makes fun of them.', 'The author ignores what they say.', 'The author agrees that the start time should not change.'], hint: 'Find the words "These concerns are real" and the word "However."', sol: 'The author fairly states the other side ("These concerns are real") and then answers it with examples from other districts.' },
                { k: 'Vocabulary', q: 'In paragraph 4, the word <b>concerns</b> means —', a: 'worries', w: ['answers', 'schedules', 'celebrations'], hint: 'Try each choice in the sentence "These ___ are real."', sol: 'The problems with buses, sports and work are things people worry about.' },
                { k: 'Evaluate — use evidence', q: 'Which reason in the piece do you think is the strongest? Explain why, using evidence.', open: 'The strongest reason is the doctors\' recommendation. The American Academy of Pediatrics, a group of children\'s doctors, says middle schools should start no earlier than 8:30. That is expert evidence, not just the author\'s feelings, so it is hard to argue with.', check: ['Names one reason from the piece', 'Quotes or retells the evidence for it', 'Explains why it is convincing'], lines: 3, hint: 'Reasons based on science or experts are often stronger than personal stories.', sol: 'Accept any reason from the piece if it is supported and explained.' },
            ],
        },
        {
            title: 'Mae Jemison: Reaching for the Stars',
            text: P(
                `When Mae Jemison was a little girl in Chicago in the 1960s, she loved to look up at the stars. She has said that when she told a teacher she wanted to be a scientist, the teacher asked, "Don't you mean a nurse?" Mae knew exactly what she meant.`,
                `Jemison was born in Decatur, Alabama, in 1956, and her family moved to Chicago when she was three. She loved science, but she also loved dance, and she studied ballet, jazz, and African dance for years. She never believed she had to choose just one passion.`,
                `She was only sixteen when she started college at Stanford University. There she earned a degree in chemical engineering and also studied African American history and culture. Next, she went to medical school at Cornell University and became a doctor. For a few years she worked with the Peace Corps in Sierra Leone and Liberia, in West Africa, caring for the health of volunteers.`,
                `Jemison had never forgotten the stars. In 1987, NASA chose her to train as an astronaut, out of about 2,000 people who applied. On September 12, 1992, she rode the space shuttle <i>Endeavour</i> into orbit and became the first African American woman in space. During the eight-day mission, she ran science experiments, including studies of how living things react to weightlessness.`,
                `After leaving NASA in 1993, Jemison started a company, taught at a university, and created programs to get young people excited about science. She often tells students not to let anyone else's limited imagination limit their dreams.`,
                `Few people manage to be an engineer, a doctor, a dancer, and an astronaut in a single lifetime. Jemison's remarkable story shows that curiosity does not have to fit in just one box.`),
            qs: [
                { k: 'Text structure', q: 'How is this biography mainly organized?', a: 'in time order, from childhood to later life', w: ['as a problem and its solution', 'by comparing two people', 'as a list of opinions about space travel'], hint: 'Look at the years and time words: 1956, sixteen, next, 1987, 1992, after.', sol: 'The paragraphs move through her life in order. That is chronological (time-order) structure, the usual structure for a biography.' },
                { k: 'Sequence', q: 'Which of these happened first?', a: 'Jemison became a doctor.', w: ['NASA chose her to train as an astronaut.', 'She flew on the space shuttle <i>Endeavour</i>.', 'She started a company.'], hint: 'Medical school is in paragraph 3. When did NASA choose her?', sol: 'She became a doctor before 1987 (paragraph 3), was chosen by NASA in 1987, flew in 1992, and started a company after 1993.' },
                { k: 'Author\'s attitude', q: 'How does the author feel about Mae Jemison?', a: 'admiring', w: ['doubtful', 'jealous', 'bored'], hint: 'Look at the words the author chooses in the last paragraph.', sol: 'The author calls her story "remarkable" and says "Few people manage" all she did — clear admiration.' },
                { k: 'Vocabulary', q: 'In paragraph 2, the word <b>passion</b> means —', a: 'something a person loves doing very much', w: ['a job that pays well', 'a kind of dance', 'a subject taught in school'], hint: 'What two things did she love? The sentence says she did not have to choose just one of them.', sol: 'Her passions were science and dance — things she loved deeply.' },
                { k: 'Inference', q: 'What does the teacher\'s question "Don\'t you mean a nurse?" suggest?', a: 'The teacher did not expect a girl to want to be a scientist.', w: ['Mae had said "nurse" by mistake.', 'The teacher was a nurse.', 'The teacher thought nursing was a kind of science.'], hint: 'Mae "knew exactly what she meant." So why would the teacher ask?', sol: 'Mae meant scientist, but the teacher assumed a girl must mean the job many people then thought of as a "girl\'s job." Mae went on to prove the teacher wrong.' },
                { k: 'Main idea', q: 'What is the main idea of the passage?', a: 'Mae Jemison followed many interests and became the first African American woman in space.', w: ['Mae Jemison studied ballet, jazz, and African dance.', 'Many people want to become astronauts.', 'NASA chooses its astronauts very carefully.'], hint: 'Pick the choice that covers the whole biography.', sol: 'The dance choice is too narrow, "many people want to be astronauts" is too broad, and the NASA choice is not the point of the passage.' },
                { k: 'Fact & opinion — use evidence', q: 'Copy one fact and one opinion from the passage. Explain how you can tell which is which.', open: 'Fact: "On September 12, 1992, she rode the space shuttle Endeavour into orbit." It can be checked in NASA\'s records. Opinion: "Jemison\'s remarkable story shows that curiosity does not have to fit in just one box." The word "remarkable" is the author\'s judgment, and not everyone would have to agree.', check: ['Copies a fact that can be proven', 'Copies an opinion (a judgment or feeling)', 'Explains how to tell them apart'], lines: 4, hint: 'A fact can be checked. An opinion often has judging words like remarkable, best, or should.', sol: 'Any checkable date, place or event is a fact; the last paragraph holds the clearest opinion.' },
            ],
        },
        {
            title: 'When the Wolves Came Back',
            text: P(
                `For most of the twentieth century, Yellowstone National Park had no wolves. Hunters and government programs had killed the park's gray wolves by the 1920s, because people saw them as dangerous pests that attacked farm animals. For about seventy years, no wolf packs howled in the park.`,
                `Without wolves, the park's elk had few predators. Their herds grew large, and they spent long hours grazing in open river valleys. Elk love to nibble young willow and aspen trees. Along many streams, so many shoots were eaten that few young trees grew tall.`,
                `In 1995 and 1996, scientists brought dozens of gray wolves from Canada and released them in Yellowstone. The wolves quickly formed packs and began hunting elk.`,
                `What happened next surprised many people. Elk numbers dropped, and the elk that remained moved around more and lingered less in some river valleys. In certain places, willows and aspens began to grow back. Where willows returned, beavers had more food and building material, so more beaver dams appeared. The ponds behind those dams made homes for fish, frogs, and birds. Scientists call a chain of effects like this a <i>trophic cascade</i> — a change at the top of the food web that tumbles all the way down.`,
                `However, the story is not quite that simple. Scientists still debate how much of the change was caused by wolves. Dry years, a growing number of bears, and human hunting outside the park also affected the elk. And in many valleys, the trees have not bounced back at all.`,
                `What most researchers agree on is this: wolves are an important part of the Yellowstone system, and bringing them back gave scientists a rare chance to watch an ecosystem change. The wolves are still there today, and so are the scientists — watching, measuring, and asking new questions.`),
            qs: [
                { k: 'Cause & effect', q: 'Why were there no wolves in Yellowstone for most of the twentieth century?', a: 'People had killed them because they saw them as pests.', w: ['The elk drove them away.', 'Beaver ponds flooded their dens.', 'Scientists moved them to Canada.'], hint: 'Reread paragraph 1, especially the word "because."', sol: 'Hunters and government programs killed the wolves "because people saw them as dangerous pests." Wolves were later brought FROM Canada, not sent there.' },
                { k: 'Cause & effect chain', q: 'Which shows the chain of effects in the correct order?', a: 'wolves return → elk move around more → some willows grow back → more beaver dams', w: ['beavers return → wolves return → elk eat more willows', 'willows grow back → elk herds grow → wolves leave', 'more beaver dams → elk move around more → wolves return'], hint: 'Start with what scientists did in 1995 and follow paragraph 4.', sol: 'Paragraph 4 lays out the chain from the top of the food web (wolves) down to willows and beavers. The other chains are scrambled or reversed.' },
                { k: 'Vocabulary', q: 'According to the article, a <i>trophic cascade</i> is —', a: 'a chain of effects that starts at the top of the food web and tumbles down', w: ['a waterfall in Yellowstone', 'a kind of beaver dam', 'a large pack of wolves'], hint: 'The definition comes right after the dash in paragraph 4.', sol: 'The author defines it: "a change at the top of the food web that tumbles all the way down." This is a definition context clue.' },
                { k: 'Author\'s attitude', q: 'Which best describes the author\'s attitude toward the wolf story?', a: 'curious and careful — the author explains both the surprising changes and the doubts', w: ['completely certain that wolves fixed everything', 'angry at the scientists', 'afraid of wolves'], hint: 'Read paragraph 5. Does the author say everything is settled?', sol: 'The author shares the exciting chain of effects but adds "the story is not quite that simple." The first choice is too extreme; nothing shows anger or fear.' },
                { k: 'Main idea', q: 'What is the main idea of paragraph 5?', a: 'Scientists are not sure how much of the change the wolves caused.', w: ['Bears in Yellowstone eat elk.', 'Wolves made no difference at all.', 'The trees grew back everywhere in the park.'], hint: 'What does the first sentence after "However" say?', sol: 'The paragraph is about the debate. "Bears" is one detail (too narrow); "no difference" and "grew back everywhere" go against the text.' },
                { k: 'Compare & contrast', q: 'How did elk behave differently after the wolves returned?', a: 'They moved around more and spent less time in some river valleys.', w: ['They spent longer hours grazing in the river valleys.', 'Their herds grew larger than ever.', 'They began building dams.'], hint: 'Compare paragraph 2 (before) with paragraph 4 (after).', sol: 'Before the wolves, elk "spent long hours grazing in open river valleys"; after, they "moved around more and lingered less." The first two choices describe the time BEFORE the wolves.' },
                { k: 'Summarize', q: 'Write a two- or three-sentence summary of the article.', open: 'Wolves were wiped out of Yellowstone by the 1920s, and without them the elk ate so many young trees along the streams that few could grow. After wolves were brought back in 1995 and 1996, the elk changed and in some places trees, beavers and other animals returned. Scientists still debate how much of this the wolves caused.', check: ['Tells why the wolves were gone and what that did', 'Tells what changed after they returned', 'Mentions that scientists still disagree', 'Uses your own words and leaves out small details'], lines: 4, hint: 'Before → after → what scientists still argue about.', sol: 'A good summary covers the whole article, not just the exciting middle.' },
            ],
        },
        {
            title: 'Row, Row, Row Your… Pumpkin?',
            text: P(
                `Every October, in a few towns in Canada and the United States, something very strange floats across the local lake: a fleet of enormous orange pumpkins, each with a grinning person sitting inside, paddling furiously. Welcome to the pumpkin regatta, possibly the silliest boat race on Earth.`,
                `The boats begin as giant pumpkins. Not the kind you carve for Halloween — these are a special variety that growers baby all summer long, watering, feeding, and even shading them with umbrellas. The biggest can weigh more than 1,000 pounds, heavier than most pianos.`,
                `To turn a pumpkin into a boat, racers cut a hole in the top and scoop out the insides. This takes hours and creates a mountain of slimy seeds and pulp. A hollow pumpkin floats because, with all that air inside, it is lighter than the water it pushes aside. It does not, however, float gracefully. Pumpkins are round, so they love to spin in circles. Racers learn quickly that steering a pumpkin is like steering a shopping cart with one wobbly wheel.`,
                `Paddlers often wear costumes — pirates, superheroes, and at least one person dressed as a slice of pie. Crowds line the shore, cheering for every captain who tips over into the chilly water. Nobody seems to mind getting wet. In fact, the splashiest crashes usually get the loudest applause.`,
                `Is a pumpkin regatta a serious sport? Absolutely not. But it brings neighbors together, celebrates the hard work of local gardeners, and often raises money for community causes. And it proves that, with enough imagination, even a vegetable can set sail. (Technically, a pumpkin is a fruit. But that is an argument for another day.)`),
            qs: [
                { k: 'Author\'s attitude', q: 'Which word best describes the author\'s attitude toward pumpkin regattas?', a: 'amused', w: ['annoyed', 'worried', 'bored'], hint: 'Look at phrases like "possibly the silliest boat race on Earth" and the joke at the very end.', sol: 'The author jokes throughout (the pie costume, the shopping-cart comparison, the fruit joke) and clearly enjoys the event.' },
                { k: 'Author\'s purpose', q: 'What is the author\'s main purpose?', a: 'to inform readers about pumpkin regattas in an entertaining way', w: ['to persuade readers to stop growing giant pumpkins', 'to give exact step-by-step directions for building a boat', 'to tell a made-up story about a pirate'], hint: 'The article has real facts AND jokes. Which choice includes both?', sol: 'It gives true information (how pumpkins float, how big they grow) with humor. Authors can have more than one purpose.' },
                { k: 'Figurative language', q: '"Steering a pumpkin is like steering a shopping cart with one wobbly wheel." This simile means that pumpkin boats are —', a: 'hard to control', w: ['fast', 'sold in stores', 'built on wheels'], hint: 'Have you ever pushed a cart with a bad wheel? What happens?', sol: 'Such a cart keeps veering off course, just as a round pumpkin "loves to spin in circles."' },
                { k: 'Cause & effect', q: 'According to the article, why does a hollow pumpkin float?', a: 'With air inside, it is lighter than the water it pushes aside.', w: ['It is round, so it spins.', 'Growers shade it with umbrellas.', 'The racers wear costumes.'], hint: 'Find the word "because" in paragraph 3.', sol: '"A hollow pumpkin floats because, with all that air inside, it is lighter than the water it pushes aside." Being round explains the spinning, not the floating.' },
                { k: 'Fact & opinion', q: 'Which statement is an opinion?', a: '"…possibly the silliest boat race on Earth."', w: ['"The biggest can weigh more than 1,000 pounds."', '"…racers cut a hole in the top and scoop out the insides."', '"Technically, a pumpkin is a fruit."'], hint: 'Which one is a judgment that people could disagree about?', sol: '"Silliest" is a judgment. The pumpkin\'s weight, how the boats are made and the fact that a pumpkin is a fruit can all be checked.' },
                { k: 'Vocabulary', q: 'In paragraph 2, growers "baby" their pumpkins. Here <b>baby</b> means —', a: 'take extra-careful care of', w: ['carry in their arms', 'feed milk to', 'ignore'], hint: 'What do the growers do all summer? Read the rest of the sentence.', sol: 'Watering, feeding and shading them with umbrellas shows very careful care — the way people care for a baby.' },
                { k: 'Detail — use evidence', q: 'According to paragraph 5, what good things does a pumpkin regatta do for a town? Name two in your own words.', open: 'It helps neighbors get together and have fun, and it can raise money for good causes in the community. It also honors local gardeners for their hard work.', check: ['Names a first benefit from paragraph 5', 'Names a second benefit', 'Uses your own words'], lines: 2, hint: 'Paragraph 5 lists three things after the word "But."', sol: 'Any two: brings neighbors together, celebrates gardeners, raises money for community causes.' },
            ],
        },
        {
            title: 'The Great Straw Debate',
            text: P(
                `A plastic straw is used for a few minutes and then thrown away. Yet in recent years, this tiny tube has started a big argument. Some cities and businesses have banned plastic straws or stopped handing them out unless customers ask. Others say the bans go too far. Who is right? Each side has a point.`,
                `People who support the bans point to the ocean. Plastic does not rot the way paper or food does. It breaks into smaller and smaller pieces that can last for hundreds of years. Straws are light, so they blow out of trash cans and wash into rivers and seas, where animals such as sea turtles and seabirds may swallow them. Supporters say that giving up straws is an easy first step that gets people thinking about all the plastic they use.`,
                `People who question the bans make different arguments. First, straws are a very small part of all the plastic in the ocean; fishing nets and other large items make up much more. Second, some people with disabilities need bendable plastic straws to drink safely, and paper or metal straws do not work as well for them. Critics worry that bans focus attention on a small problem while bigger ones are ignored.`,
                `Both sides agree on some things. Both want cleaner oceans. Both agree that recycling alone has not solved the plastic problem. And many people on both sides support a middle path: keep plastic straws available for those who need them, but hand them out only when asked.`,
                `The straw debate shows something important about solving problems. A small change can be a useful start, but only if it leads to bigger changes — and only if it does not leave anyone out.`),
            qs: [
                { k: 'Text structure', q: 'How is this article mainly organized?', a: 'It compares and contrasts two sides of a debate.', w: ['It tells events in time order.', 'It describes only one side of the argument.', 'It tells a made-up story about a sea turtle.'], hint: 'Look at how paragraphs 2, 3 and 4 begin.', sol: 'Paragraph 2 gives supporters\' reasons, paragraph 3 gives critics\' reasons, and paragraph 4 tells what both agree on — compare and contrast.' },
                { k: 'Author\'s attitude', q: 'Which best describes the author\'s point of view?', a: 'balanced — the author presents both sides fairly', w: ['strongly against straw bans', 'strongly in favor of straw bans', 'bored by the whole topic'], hint: 'Read the last sentence of paragraph 1.', sol: 'The author says "Each side has a point" and gives each side a full paragraph without taking a side.' },
                { k: 'Compare & contrast', q: 'Which idea do BOTH sides share?', a: 'They both want cleaner oceans.', w: ['They both think straws are the biggest cause of ocean plastic.', 'They both want every straw banned.', 'They both think paper straws work well for everyone.'], hint: 'Paragraph 4 lists what both sides agree on.', sol: '"Both want cleaner oceans." The other choices are each untrue of at least one side.' },
                { k: 'Detail', q: 'According to paragraph 3, why do some people with disabilities need plastic straws?', a: 'Bendable plastic straws help them drink safely.', w: ['Metal straws are too expensive for them.', 'They cannot recycle paper straws.', 'They live near the ocean.'], hint: 'Find the word "Second" in paragraph 3.', sol: 'The text says they "need bendable plastic straws to drink safely, and paper or metal straws do not work as well for them."' },
                { k: 'Cause & effect', q: 'Why do plastic straws often end up in rivers and seas?', a: 'They are light, so they blow out of trash cans.', w: ['Sea turtles carry them there.', 'They rot quickly in the trash.', 'Fishing boats use them as nets.'], hint: 'Look for the word "so" in paragraph 2.', sol: '"Straws are light, so they blow out of trash cans and wash into rivers and seas." Plastic does NOT rot.' },
                { k: 'Main idea', q: 'What is the main idea of the last paragraph?', a: 'Small changes help only if they lead to bigger ones and do not leave anyone out.', w: ['Plastic straws should be banned everywhere.', 'Plastic lasts for hundreds of years.', 'Debates are a waste of time.'], hint: 'Read paragraph 5 again. What lesson does it draw from the debate?', sol: 'Paragraph 5 sums up a lesson about problem-solving. The first choice takes a side the author never takes; the second is a detail from paragraph 2.' },
                { k: 'Point of view — use evidence', q: 'Write one sentence a supporter of straw bans might say and one a critic might say. Use a reason from the article for each.', open: 'Supporter: "We should give up plastic straws, because they blow into the sea and sea turtles can swallow them." Critic: "Banning straws hurts people with disabilities who need them to drink safely, and straws are only a tiny part of ocean plastic."', check: ['Writes a supporter\'s sentence with a reason from paragraph 2', 'Writes a critic\'s sentence with a reason from paragraph 3', 'Each sentence clearly shows that side\'s point of view'], lines: 4, hint: 'Paragraph 2 = supporters. Paragraph 3 = critics.', sol: 'Each sentence must use a reason the article actually gives for that side.' },
            ],
        },
        {
            title: 'Dancing Directions',
            text: P(
                `Imagine trying to give a friend directions to the best ice cream shop in town — but you cannot speak, write, or point. Honeybees solve this problem every day. When a worker bee finds a field full of flowers, she flies home and tells her sisters exactly where it is. She does it by dancing.`,
                `Scientists did not always understand this. Beginning in the 1920s, an Austrian scientist named Karl von Frisch spent many years watching bees in glass-walled hives. He marked bees with tiny dots of paint and set out dishes of sugar water at different distances. Slowly, he cracked the code. In 1973, his work helped earn him a Nobel Prize.`,
                `Von Frisch found that bees use two main dances. When food is close to the hive, a bee does a "round dance," running in small circles. This tells the others, "Food nearby — go look around!" When the food is farther away, she does a "waggle dance." She runs in a straight line while shaking her body from side to side, then loops around and does it again, tracing a shape like a figure eight.`,
                `The waggle dance is amazing because it works like a map. The direction of the straight run shows the direction of the food compared to the sun. If the bee waggles straight up the honeycomb, the food is toward the sun. If she waggles a little to the right of straight up, the food is a little to the right of the sun. The longer she waggles, the farther away the food is.`,
                `There is one more clue. The dancing bee carries the scent of the flowers on her body, and she shares tastes of the nectar she collected. Because the hive is dark inside, the other bees crowd close and follow the dance by feeling its movements.`,
                `A hive holds thousands of workers, yet they find food without a single word. When it comes to teamwork, these tiny insects may be some of the best communicators on the planet.`),
            qs: [
                { k: 'Main idea', q: 'What is the main idea of the article?', a: 'Honeybees use dances to tell other bees where to find food.', w: ['Karl von Frisch won a Nobel Prize.', 'Insects are interesting animals.', 'The inside of a beehive is dark.'], hint: 'Which choice is what almost every paragraph is about?', sol: 'The Nobel Prize and the dark hive are single details (too narrow); "insects are interesting" is too broad.' },
                { k: 'Compare & contrast', q: 'How is the round dance different from the waggle dance?', a: 'The round dance means food is close; the waggle dance means food is farther away.', w: ['The round dance means food is far away; the waggle dance means food is close.', 'The round dance warns of danger; the waggle dance tells about food.', 'The round dance is done outside the hive; the waggle dance is done inside.'], hint: 'Reread paragraph 3.', sol: 'Paragraph 3: round dance when "food is close," waggle dance when "the food is farther away." The first wrong choice reverses them.' },
                { k: 'Detail', q: 'If a bee waggles straight up the honeycomb, where is the food?', a: 'in the direction of the sun', w: ['straight up in the sky above the hive', 'in the direction away from the sun', 'right next to the hive'], hint: 'Read paragraph 4 carefully.', sol: '"If the bee waggles straight up the honeycomb, the food is toward the sun."' },
                { k: 'Author\'s craft', q: 'Why does the author begin with giving directions to an ice cream shop?', a: 'to help readers understand the bees\' problem by comparing it to something familiar', w: ['to persuade readers to buy ice cream', 'to show that bees like sweet foods', 'to describe one of von Frisch\'s experiments'], hint: 'What problem do you and the bee share in paragraph 1?', sol: 'The opening helps readers imagine having to give directions with no words, which is exactly what bees must do.' },
                { k: 'Author\'s attitude', q: 'Which word best describes how the author feels about honeybees?', a: 'impressed', w: ['disgusted', 'doubtful', 'bored'], hint: 'Look at words like "amazing" and "best communicators on the planet."', sol: 'The author calls the dance "amazing" and praises bees as possibly "the best communicators on the planet."' },
                { k: 'Figurative language', q: 'In paragraph 2, von Frisch "cracked the code." This idiom means he —', a: 'figured out what the bee dances meant', w: ['broke open a beehive', 'found a secret password', 'made a big mistake'], hint: 'What had scientists NOT understood before him?', sol: 'To "crack a code" is to figure out a hidden meaning. He worked out the meaning of the dances.' },
                { k: 'Explain — use evidence', q: 'The hive is dark. How do the other bees get the information from the dancer? Use details from paragraph 5.', open: 'They crowd close to the dancing bee and follow the dance by feeling its movements, since they cannot see it in the dark. They also smell the flower scent on her body and taste the nectar she shares, which tells them what kind of flower to look for.', check: ['Explains feeling the dance up close', 'Mentions the scent or the taste of nectar', 'Uses details from paragraph 5'], lines: 3, hint: 'Paragraph 5 names three senses the bees use.', sol: 'A full answer mentions touch (feeling the movements) and smell or taste.' },
            ],
        },
        {
            title: 'A Letter to the Town Council',
            text: `<p class="np">Dear Members of the Maple Falls Town Council,</p>` + P(
                `My name is Daniel Osei, and I am a fifth grader at Maple Falls Elementary. I am writing because I heard that the council plans to close the public library on Saturdays to save money. I understand that the town budget is tight. Still, I believe closing on Saturdays would be a serious mistake.`,
                `Saturday is the only day many families can visit the library. My parents both work during the week, and by the time they get home, the library is closed. Last year, my family went almost every Saturday. That is where I found the books that made me love reading, including a whole series about ocean explorers that I read three times.`,
                `The library is also more than books. On Saturday mornings, it hosts a free coding club, a story time for little kids, and help sessions for adults learning English. The librarian told me that more than 150 people come through the doors on a typical Saturday. Where will they go if the doors are locked?`,
                `I know the council must find ways to save money. Could the library close on a weekday morning instead, when fewer people visit? Could volunteers help on Saturdays? Many students in my class would gladly volunteer, and so would I.`,
                `Please vote to keep the library open on Saturdays. For many of us, it is the best place in Maple Falls.`) + `<p class="np">Sincerely,<br>Daniel Osei</p>`,
            qs: [
                { k: 'Author\'s purpose', q: 'Why did Daniel write this letter?', a: 'to persuade the council to keep the library open on Saturdays', w: ['to inform readers about a coding club', 'to entertain readers with a story about ocean explorers', 'to thank the librarian for his favorite books'], hint: 'Read the first sentence of paragraph 5.', sol: 'He states his opinion, gives reasons, suggests solutions and asks the council to "vote to keep the library open." That is persuasion.' },
                { k: 'Author\'s attitude', q: 'Which best describes Daniel\'s attitude toward the council?', a: 'respectful but concerned', w: ['angry and rude', 'uninterested', 'afraid of them'], hint: 'Notice "I understand that the town budget is tight" and "I know the council must find ways to save money."', sol: 'He shows he understands their money problem (respectful) while arguing strongly that closing would be "a serious mistake" (concerned).' },
                { k: 'Fact & opinion', q: 'Which sentence from the letter states a fact?', a: '"On Saturday mornings, it hosts a free coding club, a story time for little kids, and help sessions for adults learning English."', w: ['"Still, I believe closing on Saturdays would be a serious mistake."', '"For many of us, it is the best place in Maple Falls."', '"Please vote to keep the library open on Saturdays."'], hint: 'Which one could you check by looking at the library\'s schedule?', sol: 'The schedule can be checked. "I believe… a serious mistake" and "the best place" are opinions, and "Please vote" is a request.' },
                { k: 'Cause & effect', q: 'According to paragraph 2, why can Daniel\'s family visit the library only on Saturdays?', a: 'His parents work during the week, and the library is closed by the time they get home.', w: ['The library has more books on Saturdays.', 'Daniel has soccer practice on weekdays.', 'The coding club meets only on Saturdays.'], hint: 'Find Daniel\'s reason in paragraph 2.', sol: '"My parents both work during the week, and by the time they get home, the library is closed." Soccer is never mentioned.' },
                { k: 'Main idea', q: 'What is the main idea of paragraph 4?', a: 'Daniel suggests other ways to save money without closing on Saturdays.', w: ['Daniel wants to become a librarian.', 'The council should spend more money.', 'Daniel\'s classmates have too much free time.'], hint: 'Both questions in paragraph 4 are ideas. Ideas for what?', sol: 'He offers two solutions: close on a weekday morning or use volunteers.' },
                { k: 'Inference', q: 'Why does Daniel include the number "more than 150 people"?', a: 'to show how many people would be affected if the library closed on Saturdays', w: ['to show that the library is too crowded', 'to show that the library needs 150 volunteers', 'to tell how many books he has read'], hint: 'What question does he ask right after the number?', sol: 'He follows it with "Where will they go if the doors are locked?" — the number shows the closing would hurt many people.' },
                { k: 'Evaluate — use evidence', q: 'In paragraph 4, Daniel offers solutions instead of only complaining. Why might this make his letter more convincing? Explain.', open: 'It shows Daniel understands the council\'s real problem — saving money — and gives them a way to say yes. By suggesting closing on a weekday morning "when fewer people visit" or using volunteers, he makes it easier for the council to keep Saturdays open without spending more.', check: ['Explains that solutions answer the council\'s money problem', 'Mentions at least one of Daniel\'s solutions', 'Explains why that makes the council more likely to agree'], lines: 3, hint: 'Think about what the council is worried about.', sol: 'A persuasive writer answers the other side\'s worry; strong answers say how Daniel does that.' },
            ],
        },
        {
            title: 'Black Blizzards: The Dust Bowl',
            text: P(
                `On the afternoon of April 14, 1935, the sky over the southern Great Plains turned black. A towering wall of dust rolled across Oklahoma and Texas, swallowing the sun. People caught outside could barely see their own hands. Birds flew ahead of the cloud, trying to escape it. That day became known as Black Sunday, one of the worst of the "black blizzards" of the Dust Bowl.`,
                `The disaster had begun years earlier. In the early 1900s, farmers moved onto the plains and plowed up millions of acres of native grass to plant wheat. For a while, rain was plentiful and wheat sold for good prices. But the deep roots of the prairie grasses had held the soil in place for thousands of years. Once the grass was gone, nothing anchored the earth.`,
                `Then, in the early 1930s, a terrible drought struck. Crops dried up. The bare topsoil turned to powder, and the strong plains winds picked it up and carried it away. Some dust storms blew all the way to cities on the East Coast. Families stuffed wet rags around their windows, but dust still covered their beds and dishes. Many people, especially children, became sick from breathing it.`,
                `Thousands of families lost their farms. Many packed everything they owned into old cars and headed west, hoping to find work in California.`,
                `The government responded. In 1935, it created the Soil Conservation Service to teach farmers new methods. Farmers learned to plow in curves that followed the shape of the land, which slowed wind and water. They planted cover crops to protect bare soil and rows of trees, called shelterbelts, to break the wind. When the rains returned at the end of the 1930s, the land slowly began to heal.`,
                `The Dust Bowl is a painful chapter in American history, but it taught a lasting lesson: soil is not just dirt beneath our feet. It is a precious resource, and it must be protected.`),
            qs: [
                { k: 'Cause & effect', q: 'What were the two main causes of the Dust Bowl?', a: 'Farmers plowed up the grass whose roots held the soil, and then a long drought struck.', w: ['Black Sunday caused a drought, and the drought caused farmers to plow.', 'Families moved to California, and the farms were left empty.', 'The Soil Conservation Service taught farmers to plow in curves.'], hint: 'Read paragraphs 2 and 3. What happened to the grass? What happened to the rain?', sol: 'Without grass roots "nothing anchored the earth," and the drought turned the topsoil to powder for the wind. The first wrong choice reverses causes and effects; moving west was an EFFECT; curved plowing was part of the cure.' },
                { k: 'Sequence', q: 'Which of these happened last?', a: 'The rains returned, and the land slowly began to heal.', w: ['Farmers plowed up the native grass.', 'A terrible drought struck.', 'Black Sunday darkened the sky.'], hint: 'The article starts in the middle of the story (1935), then goes back in time. Use the dates.', sol: 'Plowing (early 1900s) → drought (early 1930s) → Black Sunday (1935) → rains return (end of the 1930s). The story is not told in time order, so check the dates.' },
                { k: 'Figurative language', q: 'The dust storms were called "black blizzards." This metaphor compares dust storms to —', a: 'snowstorms', w: ['nighttime', 'tornadoes', 'ocean waves'], hint: 'What is a blizzard?', sol: 'A blizzard is a blinding snowstorm with strong wind. The dust storms were just as blinding — but black instead of white.' },
                { k: 'Vocabulary', q: 'In paragraph 2, the word <b>anchored</b> means —', a: 'held firmly in place', w: ['watered', 'floated away', 'dug up'], hint: 'What did the roots do for the soil, according to the sentence before?', sol: 'The roots "had held the soil in place," so once they were gone, nothing anchored (held down) the earth.' },
                { k: 'Author\'s attitude', q: 'Which best describes the author\'s attitude toward the Dust Bowl?', a: 'serious and sympathetic', w: ['amused', 'uncaring', 'angry at the families who moved away'], hint: 'Notice words like "terrible," "painful," and the details about sick children.', sol: 'The author describes the suffering with care and calls it "a painful chapter." Nothing is joking or blaming.' },
                { k: 'Main idea', q: 'What is the main idea of the last paragraph?', a: 'The Dust Bowl taught people that soil must be protected.', w: ['Black Sunday was the worst dust storm.', 'History is full of painful chapters.', 'Farmers should never plow the land again.'], hint: 'Look at what comes after the colon in paragraph 6.', sol: 'The lesson is "soil… must be protected." The second choice is too broad; the last is too extreme — farmers learned to plow differently, not to stop.' },
                { k: 'Explain — use evidence', q: 'Explain one new farming method from paragraph 5 and how it helped protect the soil.', open: 'Farmers planted shelterbelts, which are rows of trees. The trees broke the force of the wind, so it could not blow away as much topsoil.', check: ['Names a method from paragraph 5 (curved plowing, cover crops or shelterbelts)', 'Explains how it protected the soil', 'Uses your own words'], lines: 2, hint: 'Paragraph 5 names three methods and what each one did.', sol: 'Curved plowing slowed wind and water; cover crops protected bare soil; shelterbelts broke the wind.' },
            ],
        },
        {
            title: 'Katherine Johnson: The Woman Who Checked the Numbers',
            text: P(
                `In 1962, astronaut John Glenn was about to become the first American to orbit Earth. His flight path had been worked out by NASA's new electronic computers. But Glenn was not ready to trust a machine with his life. According to many accounts, he asked the engineers to have Katherine Johnson check the numbers by hand. If she said they were right, he said, he was ready to go.`,
                `Johnson was born in 1918 in White Sulphur Springs, West Virginia. She loved numbers so much that she counted everything — steps, dishes, stars. She was so far ahead in school that she started high school at age ten. At eighteen, she graduated from college with degrees in mathematics and French.`,
                `In 1953, Johnson went to work for the government agency that would later become NASA. At first she worked as one of the "computers" — people who did long math calculations by hand. Because of unfair laws at the time, Black women mathematicians like Johnson worked in a separate office from their white coworkers. Johnson later said she did not let that stop her. She asked questions, went to meetings where women were not usually invited, and focused on her work.`,
                `Her skill was hard to ignore. Johnson calculated the flight path for Alan Shepard, the first American in space, in 1961. After she checked John Glenn's numbers, his flight went smoothly, and he circled Earth three times. Later, she helped with calculations for Apollo 11, the mission that landed people on the moon in 1969.`,
                `In 2015, President Barack Obama awarded Johnson the Presidential Medal of Freedom, the nation's highest honor for a civilian. She died in 2020 at the age of 101.`,
                `Katherine Johnson's story is a powerful reminder that talent can shine through even the most unfair barriers. Her careful, brilliant work helped carry Americans into space — and her example still inspires young mathematicians today.`),
            qs: [
                { k: 'Main idea', q: 'What is the main idea of this passage?', a: 'Katherine Johnson was a gifted mathematician whose work helped make early American spaceflights possible.', w: ['John Glenn circled Earth three times in 1962.', 'Many people have worked at NASA.', 'Electronic computers never make mistakes.'], hint: 'Pick the choice that covers the whole passage — not one detail, and not something too general.', sol: 'Glenn\'s orbit is one detail (too narrow); "many people worked at NASA" is too broad; the last choice is not in the passage.' },
                { k: 'Author\'s attitude', q: 'How does the author feel about Katherine Johnson?', a: 'deeply admiring', w: ['doubtful about her skills', 'mildly amused', 'completely neutral'], hint: 'Look at the words in the last paragraph.', sol: 'Words like "powerful reminder," "talent can shine," and "brilliant work" show admiration — not a neutral list of facts.' },
                { k: 'Fact & opinion', q: 'Which sentence states an OPINION?', a: '"Katherine Johnson\'s story is a powerful reminder that talent can shine through even the most unfair barriers."', w: ['"In 2015, President Barack Obama awarded Johnson the Presidential Medal of Freedom…"', '"Johnson was born in 1918 in White Sulphur Springs, West Virginia."', '"…she started high school at age ten."'], hint: 'Which one is the author\'s judgment rather than something you could look up?', sol: '"Powerful reminder" is the author\'s judgment. The others are dates and events that can be checked.' },
                { k: 'Cause & effect', q: 'Why did John Glenn want Johnson to check the numbers?', a: 'He did not yet trust the new electronic computers with his life.', w: ['The computers had already made a mistake on his flight.', 'Johnson had worked on Alan Shepard\'s moon landing.', 'He wanted to meet a famous mathematician.'], hint: 'Reread paragraph 1.', sol: 'Paragraph 1 says Glenn "was not ready to trust a machine with his life." Shepard did not land on the moon — that was Apollo 11.' },
                { k: 'Sequence', q: 'Which event happened FIRST?', a: 'Johnson went to work for the agency that would become NASA.', w: ['Johnson checked John Glenn\'s flight numbers.', 'Apollo 11 landed people on the moon.', 'Johnson received the Presidential Medal of Freedom.'], hint: 'Put the dates in order: 1953, 1962, 1969, 2015.', sol: 'She started work in 1953, before Glenn\'s flight (1962), the moon landing (1969), and the medal (2015).' },
                { k: 'Vocabulary (context clues)', q: 'In paragraph 3, the people called "computers" were —', a: 'people who did long math calculations by hand', w: ['electronic machines', 'astronauts in training', 'teachers at a college'], hint: 'The definition comes right after the dash.', sol: 'The dash gives a definition clue: "computers — people who did long math calculations by hand."' },
                { k: 'Author\'s purpose — use evidence', q: 'Why do you think the author begins with John Glenn\'s flight instead of Johnson\'s birth? Use evidence.', open: 'The author begins with Glenn\'s flight to hook the reader with an exciting, important moment. It shows right away how much people trusted Johnson: a famous astronaut would not fly until she said the numbers were right. That makes readers want to find out who she was.', check: EVIDENCE, lines: 3, hint: 'Which is more exciting to read first? What does the Glenn story show about Johnson?', sol: 'Strong answers explain that the opening is a hook and that it shows how trusted Johnson was.' },
            ],
        },
        {
            title: 'In Defense of the Humble Pigeon',
            text: P(
                `Pigeons get no respect. People shoo them off benches, call them "rats with wings," and grumble when they gather on statues. I am here to argue that the pigeon is one of the most underappreciated birds on the planet.`,
                `First, consider the pigeon's amazing sense of direction. Homing pigeons can find their way home from hundreds of miles away, even from places they have never been before. Scientists are still studying how they do it. They think pigeons may use the position of the sun, Earth's magnetic field, and even smells and sounds to find their way. Meanwhile, most of us need a phone to find a new pizza place.`,
                `Second, pigeons have been heroes. For thousands of years, people used them to carry messages. During World War I, a pigeon named Cher Ami carried a message that helped rescue nearly 200 trapped American soldiers — even though the bird had been badly wounded on the way. France awarded Cher Ami a medal for bravery.`,
                `Third, pigeons are smarter than they look. In experiments, pigeons have learned to recognize letters of the alphabet and even to tell the difference between paintings by different artists. In another study, pigeons memorized hundreds of different pictures and could still pick them out months later. Not bad for a bird with a brain smaller than a grape.`,
                `Now, I will admit that pigeons are not perfect. Their droppings can damage buildings and make a mess of sidewalks, and cities spend real money cleaning up after them. That is a fair complaint.`,
                `But the next time a pigeon waddles past your bench, bobbing its head like a tiny, feathery bobblehead, give it a nod of respect. You are looking at a navigator, a war hero, and an art critic — all in one gray package.`),
            qs: [
                { k: 'Author\'s attitude', q: 'Which words best describe the author\'s attitude toward pigeons?', a: 'admiring and playful', w: ['angry and bitter', 'bored and uninterested', 'frightened and worried'], hint: 'Look at the jokes and at the words "heroes" and "respect."', sol: 'The author praises pigeons ("heroes," "smarter than they look") and jokes ("feathery bobblehead," "art critic").' },
                { k: 'Author\'s purpose', q: 'What is the author\'s main purpose?', a: 'to persuade readers that pigeons deserve more respect', w: ['to inform readers about how to clean statues', 'to entertain readers with a made-up story about a pigeon', 'to warn readers that pigeons are dangerous'], hint: 'Reread the last sentence of paragraph 1.', sol: 'The author says, "I am here to argue…" and gives three reasons. Cher Ami is a real bird, not a made-up story.' },
                { k: 'Fact & opinion', q: 'Which sentence states a FACT?', a: '"During World War I, a pigeon named Cher Ami carried a message that helped rescue nearly 200 trapped American soldiers…"', w: ['"Pigeons get no respect."', '"…the pigeon is one of the most underappreciated birds on the planet."', '"You are looking at a navigator, a war hero, and an art critic…"'], hint: 'Which one could be checked in a history book?', sol: 'Cher Ami\'s mission is a historical event that can be checked. The others are the author\'s judgments.' },
                { k: 'Figurative language', q: '"Bobbing its head like a tiny, feathery bobblehead" is an example of —', a: 'a simile', w: ['a metaphor', 'an idiom', 'personification'], hint: 'Which small word joins the two things being compared?', sol: 'It compares the pigeon to a bobblehead using "like," so it is a simile.' },
                { k: 'Text structure', q: 'How does the author organize paragraphs 2–4?', a: 'as a list of reasons, using First, Second, and Third', w: ['as events in time order', 'as a problem and its solution', 'as a comparison of pigeons and crows'], hint: 'Look at the first word of each paragraph.', sol: '"First," "Second," and "Third" signal three reasons that support the author\'s opinion.' },
                { k: 'Author\'s point of view', q: 'Why does the author include paragraph 5?', a: 'to admit a fair point on the other side, which makes the argument more believable', w: ['to show that the author has changed sides', 'to persuade readers to feed pigeons', 'to give one more reason pigeons are heroes'], hint: 'The paragraph begins, "Now, I will admit…" What happens in paragraph 6?', sol: 'The author admits a real problem, then returns to the argument with "But…" — admitting the other side builds trust.' },
                { k: 'Evaluate — use evidence', q: 'Which of the author\'s three reasons is most convincing to you? Explain using evidence.', open: 'The most convincing reason is that pigeons have been heroes. The author gives a real example: during World War I, Cher Ami carried a message that helped rescue nearly 200 soldiers, even though the bird was wounded. A true event like that is strong evidence.', check: EVIDENCE, lines: 3, hint: 'The three reasons are in paragraphs 2, 3 and 4. Which one has the strongest facts?', sol: 'Any of the three reasons works if the answer uses evidence from that paragraph and explains why it convinces.' },
            ],
        },
        {
            title: 'The Garbage Patch That Isn\'t an Island',
            text: P(
                `You may have heard that there is a floating island of trash in the Pacific Ocean, as big as a country. The truth is both less dramatic and more worrying.`,
                `The Great Pacific Garbage Patch is a huge area of ocean between Hawaii and California where floating plastic collects. Scientists estimate that it covers an area more than twice the size of Texas. But if you sailed through it, you would not see a solid island. Most of the plastic has broken into small pieces, many smaller than a grain of rice, spread through the water like pepper in soup.`,
                `Why does the trash gather there? Ocean currents in the North Pacific move in a giant, slow circle called a gyre. Plastic that washes into the ocean from beaches, rivers, and ships gets pulled into this circle and trapped, the way leaves collect in the middle of a swirling pool.`,
                `Plastic is a problem because it does not rot the way wood or paper does. Sunlight and waves crack it into smaller and smaller bits, but those bits can last for hundreds of years. Sea turtles, seabirds, and fish sometimes mistake plastic for food. Other animals get tangled in old fishing nets, which make up a large part of the patch's weight.`,
                `Cleaning up the patch is hard, because the tiny pieces are spread over such a large area. Some groups are testing long floating barriers that collect plastic as the currents push it along. Many scientists say the most important step is to stop new plastic from reaching the ocean in the first place.`,
                `That is where everyone can help. Using refillable bottles, picking up litter near streams and beaches, and recycling correctly all keep plastic out of the water. The patch did not form overnight, and it will not disappear overnight — but every piece of plastic that stays on land is one less piece in the sea.`),
            qs: [
                { k: 'Main idea', q: 'What is the main idea of the passage?', a: 'The garbage patch is a huge area of mostly tiny plastic pieces, and keeping new plastic out of the ocean is the key to fixing it.', w: ['The garbage patch is a solid island of trash.', 'Sea turtles sometimes eat plastic.', 'The ocean is very large.'], hint: 'Which choice covers what the patch is AND what can be done about it?', sol: 'The first wrong choice is the myth the article corrects, the turtle detail is too narrow, and "the ocean is very large" is too broad.' },
                { k: 'Compare & contrast', q: 'How is the real garbage patch different from what many people imagine?', a: 'It is mostly tiny pieces spread through the water, not a solid island.', w: ['It is a solid island, not tiny pieces.', 'It is much smaller than people think.', 'It is in the Atlantic Ocean, not the Pacific.'], hint: 'Reread paragraphs 1 and 2.', sol: 'People imagine an island, but the article says you "would not see a solid island" — the plastic is in small pieces. It is huge, not small.' },
                { k: 'Cause & effect', q: 'Why does plastic collect in this part of the ocean?', a: 'A slow, circling ocean current called a gyre pulls it in and traps it.', w: ['Ships dump all their trash in that spot.', 'The water there is colder than anywhere else.', 'Islands block the plastic from floating away.'], hint: 'Paragraph 3 asks and answers this question.', sol: 'The gyre pulls plastic in from beaches, rivers and ships and traps it. The other causes are not in the article.' },
                { k: 'Figurative language', q: 'The plastic is spread through the water "like pepper in soup." This simile helps the reader picture —', a: 'many tiny pieces scattered all through the water', w: ['a thick, solid layer on top of the water', 'plastic that tastes spicy to fish', 'a few large objects floating together'], hint: 'Think about how pepper looks in a bowl of soup.', sol: 'Pepper is many tiny specks spread everywhere — just like the small bits of plastic.' },
                { k: 'Author\'s attitude', q: 'Which words best describe the author\'s attitude toward the problem?', a: 'concerned but hopeful', w: ['amused and joking', 'furious and hopeless', 'bored and uninterested'], hint: 'Look at "more worrying" in paragraph 1 and at the last paragraph.', sol: 'The author calls the truth "more worrying" (concerned) but ends with ways everyone can help (hopeful). "Hopeless" ignores the ending.' },
                { k: 'Vocabulary (context clues)', q: 'In paragraph 3, the word <b>gyre</b> means —', a: 'a giant, slow circle of ocean currents', w: ['a kind of fishing net', 'an island made of trash', 'a floating barrier'], hint: 'Read the words just before "called a gyre."', sol: 'The sentence defines it: currents "move in a giant, slow circle called a gyre."' },
                { k: 'Author\'s purpose — use evidence', q: 'What does the author want readers to do, and how does the article lead up to it? Use evidence.', open: 'The author wants readers to keep plastic out of the ocean by using refillable bottles, picking up litter, and recycling correctly. The article leads up to this by explaining that plastic lasts "for hundreds of years," harms turtles and seabirds, and is very hard to clean up, so "the most important step is to stop new plastic from reaching the ocean."', check: EVIDENCE, lines: 4, hint: 'Find the actions in the last paragraph. Then find the facts in paragraphs 4–5 that explain why they matter.', sol: 'A strong answer names at least one action and connects it to facts about why plastic is a problem.' },
            ],
        },
    ];

    // ── First or third person? [text, answer, why] ──
    const FT = ['First person', 'Third person'];
    const POV1 = [
        ['I slipped the note into my backpack before anyone could see it.', 1, 'The narrator says <i>I</i> and <i>my</i> outside of any quotation marks.'],
        ['Rosa slipped the note into her backpack before anyone could see it.', 3, 'The narrator tells about Rosa using <i>her</i>; no narrator "I" appears.'],
        ['"I\'m not scared," Marcus said, but his voice shook.', 3, '<i>I</i> is only inside Marcus\'s spoken words. The narrator says <i>Marcus said</i> and <i>his voice</i>.'],
        ['We raced down the hill, our sleds bumping over every lump of snow.', 1, '<i>We</i> and <i>our</i> mean the narrator is one of the sledders.'],
        ['The twins raced down the hill, their sleds bumping over every lump of snow.', 3, 'The narrator tells about the twins with <i>their</i>.'],
        ['My grandmother says I was born during the biggest snowstorm of the year.', 1, 'The narrator says <i>my grandmother</i> and <i>I was born</i>.'],
        ['Ms. Patel asked, "Can I borrow a pencil?" and the class giggled.', 3, '<i>I</i> is inside Ms. Patel\'s question. The narrator is outside the story.'],
        ['Before the game, Theo tied his lucky laces twice. He was sure they would help.', 3, 'The narrator tells about Theo with <i>he</i> and <i>his</i>.'],
        ['Our team had never won a game, so when the buzzer sounded, we just stared at the scoreboard.', 1, '<i>Our</i> and <i>we</i> show the narrator is on the team.'],
        ['Lena hated the dark, but she would never admit it to her brother.', 3, 'The narrator tells about Lena with <i>she</i> and <i>her</i>.'],
        ['Nobody believed me when I said I\'d seen a moose in the parking lot.', 1, 'The narrator says <i>me</i> and <i>I</i>.'],
        ['"I found it!" shouted Kenji, holding up the missing key.', 3, '<i>I</i> is only in Kenji\'s spoken words; the narrator says <i>shouted Kenji</i>.'],
        ['As soon as I opened the door, the smell of fresh bread wrapped around me.', 1, 'The narrator says <i>I</i> and <i>me</i>.'],
        ['Amara told her mom, "I want to join the robotics club," and her mom smiled.', 3, 'The <i>I</i> is inside Amara\'s words. The narrator calls her Amara and uses <i>her</i>.'],
        ['My best friend and I built a couch-cushion fort that was taller than my dad.', 1, '<i>My</i> and <i>I</i> outside quotation marks = first person.'],
        ['Carlos wondered whether the new kid liked baseball.', 3, 'The narrator tells Carlos\'s thoughts from outside, using his name.'],
        ['I wondered whether the new kid liked baseball.', 1, 'The narrator tells his or her own thoughts with <i>I</i>.'],
        ['The puppy chewed one of Grandpa\'s slippers and hid the other under the porch.', 3, 'An outside narrator tells what the puppy did; there is no narrator "I."'],
        ['When Dad burned the pancakes, we ate cereal and pretended not to notice.', 1, '<i>We</i> includes the narrator, who is part of the family.'],
        ['"We should go home," said Priya. "I think it\'s going to rain."', 3, 'Both <i>we</i> and <i>I</i> are inside Priya\'s words. The narrator says <i>said Priya</i>.'],
        ['Hana\'s hands shook as she stepped onto the stage.', 3, 'The narrator tells about Hana with <i>she</i>.'],
        ['My hands shook as I stepped onto the stage.', 1, 'The narrator says <i>my</i> and <i>I</i>.'],
        ['Our class took a field trip to the aquarium, and I touched a stingray.', 1, '<i>Our</i> and <i>I</i> show the narrator was on the trip.'],
        ['The explorers paddled for three days before they saw the waterfall.', 3, 'The narrator tells about the explorers with <i>they</i>.'],
        ['I have never been so happy to see a slice of pizza in my life.', 1, 'The narrator says <i>I</i> and <i>my</i>.'],
        ['Jamal smiled to himself. He had finally solved the puzzle.', 3, 'The narrator tells about Jamal with <i>he</i> and <i>himself</i>.'],
        ['The coach blew her whistle and yelled, "I need everyone on the field!"', 3, '<i>I</i> is inside the coach\'s words; the narrator says <i>her whistle</i>.'],
        ['Last summer my cousins and I spent a week on a farm in Iowa.', 1, '<i>My</i> and <i>I</i> = the narrator was there.'],
        ['Sofia and her dad planted tomatoes, beans, and one very stubborn pumpkin.', 3, 'The narrator tells about Sofia and her dad from outside.'],
        ['I\'ll never forget the day our basement flooded.', 1, '<i>I\'ll</i> (I will) and <i>our</i> show a first-person narrator.'],
        ['Ben couldn\'t sleep. Tomorrow was the spelling bee, and he kept spelling words in his head.', 3, 'The narrator knows Ben\'s thoughts but still calls him <i>he</i> — third person.'],
        ['"Did I win?" Maya asked, staring at the judges.', 3, '<i>I</i> is inside Maya\'s question. The narrator says <i>Maya asked</i>.'],
        ['We could hear the waves before we could see them.', 1, '<i>We</i> includes the narrator.'],
        ['The giraffe bent its long neck and took the leaf right out of Leo\'s hand.', 3, 'An outside narrator tells about the giraffe and Leo.'],
        ['My little sister thinks she is the boss of the whole house.', 1, '<i>She</i> is the sister, but <i>my</i> shows the narrator is a character — first person.'],
        ['He told me to wait by the gate, so I did.', 1, '<i>He</i> is another character; <i>me</i> and <i>I</i> show the narrator is in the story.'],
        ['She said she would meet them at the library at noon.', 3, 'Only <i>she</i> and <i>them</i>; no narrator "I."'],
        ['Grandma winked at Ellie and whispered, "I made your favorite."', 3, '<i>I</i> is inside Grandma\'s whisper; the narrator stays outside.'],
        ['Mom handed me the map and said it was my turn to lead.', 1, '<i>Me</i> and <i>my</i> show the narrator is the one leading.'],
        ['Our neighbor\'s rooster wakes us up at five every morning.', 1, '<i>Our</i> and <i>us</i> include the narrator.'],
        ['The rain stopped, and the children ran outside to jump in puddles.', 3, 'The narrator tells about the children from outside.'],
        ['"I can\'t reach it," said Owen, so his big sister lifted him up.', 3, '<i>I</i> is inside Owen\'s words; the narrator says <i>his big sister</i>.'],
        ['Before the race, I tied my shoelaces twice, just to be safe.', 1, 'The narrator says <i>I</i> and <i>my</i> outside of any quotation marks.'],
        ['"I\'ll be right back," Dad said, and he grabbed his keys.', 3, '<i>I</i> is only in Dad\'s spoken words. The narrator says <i>Dad said</i> and <i>he grabbed</i>.'],
        ['Our science teacher let us hold a real snake, and I didn\'t even scream.', 1, '<i>Our</i>, <i>us</i> and <i>I</i> show the narrator is in the class.'],
        ['The firefighters rolled up the hose and waved to the cheering crowd.', 3, 'An outside narrator tells about the firefighters; there is no narrator "I."'],
        ['Keisha opened the letter, read it twice, and let out a whoop.', 3, 'The narrator tells about Keisha by name; no I, me or my appears.'],
        ['When my uncle visits, he always brings a bag of oranges from his tree.', 1, '<i>He</i> is the uncle, but <i>my uncle</i> shows the narrator is part of the family.'],
        ['When their uncle visits, he always brings a bag of oranges from his tree.', 3, '<i>Their</i>, <i>he</i> and <i>his</i> are all about other people. No narrator "I."'],
        ['"Can we keep him?" the girls begged, pointing at the scruffy kitten.', 3, '<i>We</i> is inside the girls\' words. The narrator says <i>the girls begged</i>.'],
        ['We named the scruffy kitten Pickles, and he slept on my pillow that very night.', 1, '<i>We</i> and <i>my</i> outside quotation marks = first person.'],
        ['The old man fed the ducks every morning, and they waited for him by the bench.', 3, 'The narrator tells about the man and the ducks from outside.'],
        ['Mr. Okoye told us that the bridge was over a hundred years old.', 1, '<i>Us</i> shows the narrator was one of the listeners.'],
        ['Mr. Okoye told the class that the bridge was over a hundred years old.', 3, 'The narrator tells about Mr. Okoye and the class from outside; no I, me or us.'],
        ['I could hardly believe it: the letter was addressed to me.', 1, 'The narrator says <i>I</i> and <i>me</i>.'],
        ['Talia whispered, "I think the library is haunted," and her friends laughed.', 3, '<i>I</i> is inside Talia\'s whisper. The narrator says <i>Talia whispered</i> and <i>her friends</i>.'],
        ['Nobody on the team knew that the coach had a twin brother.', 3, 'The narrator tells about the team and the coach; there is no narrator "I."'],
        ['My cousins taught me how to catch crabs with a piece of string.', 1, '<i>My</i> and <i>me</i> show the narrator is the one learning.'],
        ['The astronauts floated through the station, waving at the camera.', 3, 'The narrator tells about the astronauts with <i>the astronauts</i>; no I or we.'],
        ['Will and his grandfather spent the whole afternoon fixing the fence.', 3, 'The narrator tells about Will with <i>his</i>.'],
        ['Grandpa and I spent the whole afternoon fixing the fence.', 1, '<i>I</i> outside quotation marks = the narrator is one of the workers.'],
        ['Every night, we read one chapter before lights out.', 1, '<i>We</i> includes the narrator.'],
        ['"We won! We won!" the players shouted as they piled onto the field.', 3, '<i>We</i> is only in the players\' shout. The narrator says <i>the players shouted</i> and <i>they</i>.'],
        ['The baker smiled at me and slipped an extra cookie into the bag.', 1, '<i>Me</i> shows the narrator is the customer in the story.'],
        ['The baker smiled at Luca and slipped an extra cookie into his bag.', 3, 'The narrator tells about Luca with <i>his</i>.'],
        ['They told me the cave was safe, but I still held my breath.', 1, '<i>They</i> are other people, but <i>me</i>, <i>I</i> and <i>my</i> are the narrator.'],
        ['They told Rosa the cave was safe, but she still held her breath.', 3, 'The narrator tells about Rosa with <i>she</i> and <i>her</i>.'],
        ['After the concert, the musicians bowed, and the audience clapped for five minutes.', 3, 'An outside narrator tells about the musicians and the audience.'],
    ];

    // ── First person, third limited, or third omniscient? ──
    const PV3 = ['First person', 'Third person limited', 'Third person omniscient'];
    const POV3 = [
        ['Ava stared at the test. She knew the answer to number five, but her mind had gone blank. Across the room, Mr. Lee tapped his pen on the desk.', 2, 'We know only Ava\'s thoughts. Mr. Lee is shown only from the outside (tapping his pen).'],
        ['Ava stared at the test, her mind blank. Across the room, Mr. Lee worried that he had made the test too hard.', 3, 'We learn Ava\'s state of mind AND Mr. Lee\'s private worry — two minds.'],
        ['I stared at the test. My mind had gone completely blank.', 1, 'The narrator says <i>I</i> and <i>my</i>.'],
        ['Diego wanted the last slice of pizza, but he didn\'t say so. His sister picked it up and took a big bite.', 2, 'Only Diego\'s wish is told; his sister is shown only through her actions.'],
        ['Diego wanted the last slice of pizza. His sister wanted it too, but she thought Diego deserved it after his long day.', 3, 'We learn what Diego wants and what his sister thinks — more than one mind.'],
        ['The kitten crouched behind the couch. She was sure the red dot was a bug she could catch. Sam laughed and moved the flashlight again.', 2, 'Only the kitten\'s thoughts are told; Sam is shown only from outside.'],
        ['The kitten was sure the red dot was a bug. Sam knew it was only a flashlight, and he felt a little guilty for tricking her.', 3, 'We learn the kitten\'s belief and Sam\'s guilty feeling.'],
        ['I moved the flashlight beam across the floor, and the kitten pounced on it every time.', 1, 'The narrator says <i>I</i>.'],
        ['Nadia hoped no one would notice the stain on her shirt. She kept her arms crossed all through lunch while her friends chatted about the movie.', 2, 'Only Nadia\'s hope is told; her friends are shown only chatting.'],
        ['Nadia hoped no one would notice the stain on her shirt. Her friend Jo noticed right away but decided not to say anything, because she didn\'t want Nadia to feel embarrassed.', 3, 'We learn Nadia\'s hope and Jo\'s private decision and reason.'],
        ['Grandpa squinted at the crossword. He was sure the answer was "ocean," but it had too many letters. Mia handed him a cup of tea.', 2, 'Only Grandpa\'s thoughts; Mia is shown through her action.'],
        ['Grandpa was sure the answer was "ocean." Mia knew the real answer was "sea," but she wanted him to figure it out himself.', 3, 'We learn what Grandpa believes and what Mia knows and wants.'],
        ['We waited at the bus stop for twenty minutes. I was sure we had missed it.', 1, 'The narrator says <i>we</i> and <i>I</i>.'],
        ['Owen\'s heart pounded as the dog trotted toward him. It was huge. The dog\'s owner whistled, and the dog sat down.', 2, 'We feel only Owen\'s fear. The dog and owner are shown from outside.'],
        ['Owen\'s heart pounded as the huge dog trotted toward him. The dog only wanted to sniff the sandwich in Owen\'s hand, and it couldn\'t understand why the boy looked so scared.', 3, 'We learn Owen\'s fear and what the dog wants and thinks.'],
        ['Lucy practiced her speech in the mirror. She worried that her voice would squeak. Downstairs, her parents were setting the table.', 2, 'Only Lucy\'s worry is told; her parents are shown only setting the table.'],
        ['Lucy worried her voice would squeak during her speech. Downstairs, her mother was worrying too — she remembered how nervous she had been at Lucy\'s age.', 3, 'We learn the worries of both Lucy and her mother.'],
        ['I practiced my speech in the mirror twelve times. By the twelfth time, even the mirror looked bored.', 1, 'The narrator says <i>I</i> and <i>my</i>.'],
        ['The captain studied the dark clouds and decided to turn the ship around. The sailors pulled the ropes as he shouted orders.', 2, 'Only the captain\'s decision is told; the sailors are shown only working.'],
        ['The captain decided to turn the ship around. The sailors were relieved; they had been afraid to admit how much the clouds frightened them.', 3, 'We learn the captain\'s decision and the sailors\' hidden fear.'],
        ['Ravi couldn\'t believe his luck. A twenty-dollar bill lay on the sidewalk. A woman hurried past, digging through her purse.', 2, 'Only Ravi\'s feelings are told; the woman is shown only from outside.'],
        ['Ravi couldn\'t believe his luck when he saw the twenty-dollar bill. The woman hurrying past was frantic; it was her lunch money, and she had no idea where she had dropped it.', 3, 'We learn Ravi\'s feeling and the woman\'s private panic.'],
        ['My brother and I found a twenty-dollar bill on the sidewalk, and we argued the whole way home about what to do with it.', 1, 'The narrator says <i>my</i>, <i>I</i> and <i>we</i>.'],
        ['Tia was sure the new girl didn\'t like her. The new girl sat alone at recess, reading a book.', 2, 'Only Tia\'s belief is told; the new girl is shown only reading.'],
        ['Tia was sure the new girl didn\'t like her. The new girl, meanwhile, wished someone would ask her to play, but she was too shy to ask first.', 3, 'We learn Tia\'s belief and the new girl\'s secret wish.'],
        ['When I first saw the ocean, I thought it was the biggest thing in the whole world.', 1, 'The narrator says <i>I</i>.'],
        ['Coach Harris paced the sideline, thinking about the next play. The players huddled and whispered.', 2, 'Only the coach\'s thoughts are told; the players are shown from outside.'],
        ['Coach Harris wondered if his players were tired. The players, though, were thinking only about the last two minutes and how badly they wanted to win.', 3, 'We learn what the coach wonders and what the players are thinking.'],
        ['Ms. Diaz hoped the class had studied. She handed back the tests and watched the students\' faces.', 2, 'Only Ms. Diaz\'s hope is told; the students are only watched from outside.'],
        ['Ms. Diaz hoped the class had studied. In the back row, Leo was praying he had remembered the difference between a simile and a metaphor.', 3, 'We learn Ms. Diaz\'s hope and Leo\'s private worry.'],
        ['When we reached the top of the mountain, I forgot all about my sore feet.', 1, 'The narrator says <i>we</i>, <i>I</i> and <i>my</i>.'],
        ['Jin wished the rain would stop so the game could go on. His coach stood under an umbrella, checking the sky.', 2, 'Only Jin\'s wish is told; the coach is shown only from outside (standing, checking the sky).'],
        ['Jin wished the rain would stop. His coach, under the umbrella, was secretly hoping the game would be canceled, because half the team had colds.', 3, 'We learn Jin\'s wish AND the coach\'s secret hope and reason — two minds.'],
        ['I wished the rain would stop so our game could go on.', 1, 'The narrator says <i>I</i> and <i>our</i>.'],
        ['Maribel tasted the soup and frowned. It needed salt, she decided. Her brother set the table, humming.', 2, 'Only Maribel\'s thoughts are told; her brother is shown only setting the table and humming.'],
        ['Maribel thought the soup needed salt. Her brother thought it was perfect, but he didn\'t want to argue with the cook.', 3, 'We learn what Maribel thinks AND what her brother thinks and wants.'],
        ['The goat eyed the farmer\'s straw hat. It looked delicious. The farmer bent down to fix the gate, whistling.', 2, 'Only the goat\'s thought ("It looked delicious") is told; the farmer is shown only from outside.'],
        ['The goat thought the farmer\'s straw hat looked delicious. The farmer, meanwhile, was thinking about lunch and never noticed the goat creeping closer.', 3, 'We learn the goat\'s thought AND what the farmer was thinking about.'],
        ['Ana opened the box and gasped. It was the telescope she had wanted for years! Her parents smiled at each other across the room.', 2, 'Only Ana\'s feelings are told; her parents are shown only smiling.'],
        ['Ana gasped when she saw the telescope. Her parents were relieved; for weeks they had worried that she might have outgrown her love of stars.', 3, 'We learn Ana\'s surprise AND her parents\' private worry.'],
        ['When I opened the box and saw the telescope, I gasped.', 1, 'The narrator says <i>I</i>.'],
        ['Felix was sure everyone was staring at his cast. The teacher wrote the date on the board.', 2, 'Only Felix\'s belief is told; the teacher is shown only writing.'],
        ['Felix was sure everyone was staring at his cast. Actually, his classmates were wondering how he had broken his arm and hoping he would tell the story.', 3, 'We learn Felix\'s belief AND what his classmates were wondering and hoping.'],
    ];

    // ── Author's attitude from word choice ──
    const ATT = [
        ['The new playground is a wonderland of twisty slides, rope bridges, and a climbing wall that kids will love.', 'enthusiastic', ['disappointed', 'worried', 'bored'], '"Wonderland" and "kids will love" are strongly positive words.'],
        ['Sadly, the old theater, which stood on Main Street for ninety years, was torn down last week. Nothing will ever replace it.', 'sad', ['excited', 'amused', 'proud'], '"Sadly" and "Nothing will ever replace it" show a sense of loss.'],
        ['The "improved" lunch menu offers soggy fries and gray mystery meat. What an upgrade.', 'sarcastic', ['grateful', 'admiring', 'neutral'], 'The author says the opposite of what is meant: "soggy" and "mystery meat" are not an upgrade.'],
        ['The museum is open from 9 a.m. to 5 p.m., Tuesday through Sunday. Admission is free for children under twelve.', 'neutral', ['thrilled', 'annoyed', 'sad'], 'Only facts, with no feeling words at all.'],
        ['Every time a monarch butterfly drifts across my garden, I am amazed that something so delicate can fly thousands of miles.', 'amazed', ['bored', 'fearful', 'disgusted'], 'The author says "I am amazed" and admires how "delicate" the butterfly is.'],
        ['Hundreds of people left their trash on the beach after the festival. It is shameful that we treat our shore this way.', 'disapproving', ['pleased', 'amused', 'neutral'], '"Shameful" shows the author thinks this behavior is wrong.'],
        ['Watching my little brother wrap a present is like watching a cat try to fold laundry. Tape everywhere. Paper everywhere. Pure comedy.', 'amused', ['angry', 'worried', 'respectful'], '"Pure comedy" and the silly cat comparison show the author finds it funny.'],
        ['If the dam is not repaired before the spring rains, the town could flood. Officials must act now.', 'concerned', ['relaxed', 'amused', 'bored'], '"Could flood" and "must act now" show worry and urgency.'],
        ['Dr. Ortiz has volunteered at the free clinic every Saturday for twenty years. Her kindness has touched thousands of lives.', 'admiring', ['jealous', 'critical', 'doubtful'], '"Her kindness has touched thousands of lives" praises Dr. Ortiz.'],
        ['Some companies claim their sneakers will make you jump higher. I\'ll believe it when I see the proof.', 'doubtful', ['convinced', 'excited', 'sad'], '"I\'ll believe it when I see the proof" means the author does not believe the claim yet.'],
        ['Volcanoes form where hot, melted rock called magma rises through cracks in Earth\'s crust.', 'neutral', ['frightened', 'delighted', 'angry'], 'This is a plain scientific explanation with no feeling words.'],
        ['The field trip was canceled again. That\'s the third time this year, and nobody has even explained why.', 'frustrated', ['grateful', 'amused', 'calm'], '"Again," "the third time," and "nobody has even explained" show frustration.'],
        ['I could not put this book down. Every chapter ended with a surprise that made me gasp.', 'enthusiastic', ['bored', 'confused', 'disappointed'], '"Could not put this book down" is high praise.'],
        ['Our volunteer firefighters gave up their holiday to battle the blaze. We owe them more thanks than words can say.', 'grateful', ['annoyed', 'doubtful', 'amused'], '"We owe them more thanks than words can say" expresses gratitude.'],
        ['The penguin waddled up to the camera, tilted its head, and seemed to ask, "And who are you?" It was impossible not to giggle.', 'amused', ['frightened', 'critical', 'sad'], '"Impossible not to giggle" shows the author found it funny and charming.'],
        ['To save money, the city cut three bus routes. Now many older residents cannot reach the grocery store. This decision was a mistake.', 'critical', ['approving', 'amused', 'neutral'], '"This decision was a mistake" criticizes the city.'],
        ['Honestly, I expected the science fair to be boring. Instead, I spent two hours talking to kids who built robots, rockets, and a solar oven. I was wrong — and glad to be.', 'pleasantly surprised', ['disappointed', 'angry', 'uninterested'], 'The author expected boredom but was "glad to be" wrong.'],
        ['The bridge was built in 1932 and is 1,200 feet long.', 'neutral', ['proud', 'scared', 'amused'], 'Two facts and no feeling words.'],
        ['Every year the trail gets more crowded, the litter piles higher, and the wildlife moves farther away. I fear we are loving this park to death.', 'worried', ['cheerful', 'amused', 'proud'], '"I fear" shows the author is worried about the park\'s future.'],
        ['With her clever inventions and her refusal to give up, Hedy Lamarr proved she was far more than a movie star.', 'admiring', ['jealous', 'bored', 'doubtful'], '"Clever," "refusal to give up," and "far more than" praise her.'],
        ['The ad promises "the world\'s tastiest cereal." I tried it. It tasted like cardboard sprinkled with sugar.', 'unimpressed', ['delighted', 'grateful', 'frightened'], 'Comparing it to cardboard shows the author did not like it.'],
        ['Last night the northern lights rippled across the sky in ribbons of green and violet. I stood in the freezing cold for an hour and never once wished to go inside.', 'awestruck', ['bored', 'annoyed', 'worried'], 'Staying out in freezing cold for an hour shows the author was filled with wonder.'],
        ['Students who bike to school deserve praise. They save gas, get exercise, and help keep our air clean.', 'approving', ['disapproving', 'worried', 'amused'], '"Deserve praise" shows approval.'],
        ['The company promised the new phone battery would last all day. Mine dies by lunch. I want my money back.', 'dissatisfied', ['pleased', 'amused', 'neutral'], '"I want my money back" shows the author is unhappy with the phone.'],
        ['Shh — step softly. The baby deer is curled in the tall grass, so small and still that you could walk right past it.', 'tender', ['angry', 'mocking', 'bored'], '"Step softly" and "so small and still" show gentle care.'],
        ['Many scientists believe the plan could work, but others say more testing is needed before anyone decides.', 'balanced', ['completely convinced', 'furious', 'excited'], 'The author gives both views and takes no side.'],
        ['Our soccer team lost 7–0, but they never stopped running, never stopped cheering for each other, and walked off the field with their heads held high.', 'proud', ['ashamed', 'angry', 'bored'], 'The author focuses on the team\'s effort and spirit, not the score.'],
        ['Thousands of plastic bags end up in our rivers every year. We can do better, and we must.', 'determined', ['amused', 'satisfied', 'uninterested'], '"We can do better, and we must" shows determination to fix the problem.'],
        ['The lighthouse keeper\'s diary is full of storms, shipwrecks, and lonely winters, yet every page ends with the same words: "Light still burning."', 'respectful', ['mocking', 'bored', 'angry'], 'The author honors the keeper\'s faithfulness through hard times.'],
        ['Tuesday\'s math test covers fractions and decimals from chapters 4 and 5.', 'neutral', ['excited', 'nervous', 'angry'], 'This is plain information with no feeling words.'],
        ['The town spent a fortune on a fountain that worked for exactly three days. Bravo.', 'sarcastic', ['proud', 'grateful', 'neutral'], '"Bravo" says the opposite of what the author means: the fountain was a waste.'],
        ['When my grandmother tells stories about growing up in Puerto Rico, the whole family goes quiet to listen.', 'affectionate', ['bored', 'annoyed', 'doubtful'], 'Everyone eagerly listening shows love and respect for Grandmother.'],
        ['Is it really necessary to hold a three-hour assembly about saving time?', 'sarcastic', ['grateful', 'neutral', 'frightened'], 'The question pokes fun at a long assembly about saving time — it means the opposite of what it seems to ask.'],
        ['The clinic opens at 8 a.m. Patients should bring a photo ID and their insurance card.', 'neutral', ['worried', 'cheerful', 'annoyed'], 'Plain directions, no feeling words.'],
        ['The school bake sale raised $600 for the animal shelter. Every cookie, every cupcake, and every volunteer made a difference. Thank you, Maple Grove!', 'grateful', ['angry', 'doubtful', 'bored'], '"Thank you" and "every volunteer made a difference" show thanks.'],
        ['The trail is four miles long and climbs 900 feet. It is open from May to October.', 'neutral', ['excited', 'worried', 'annoyed'], 'Only facts you could check on a map or sign — no feeling words.'],
        ['The new skate park is cracked, the ramps wobble, and the lights don\'t work. Whoever approved this design should try riding it.', 'critical', ['admiring', 'grateful', 'neutral'], 'The author lists the park\'s faults and blames "whoever approved this design."'],
        ['Coral reefs are dying faster than scientists expected. If ocean warming continues, many reefs could vanish within our lifetimes.', 'alarmed', ['amused', 'calm', 'proud'], '"Dying faster than… expected" and "could vanish" show the author is alarmed.'],
        ['My grandfather fixed radios for forty years. He could hear a loose wire the way a doctor hears a heartbeat. I never met anyone so patient.', 'admiring', ['jealous', 'annoyed', 'doubtful'], 'Comparing him to a doctor and "I never met anyone so patient" praise the grandfather.'],
        ['The ad says this toothpaste makes your teeth "ten times whiter in one day." Ten times whiter than what? I have my doubts.', 'skeptical', ['convinced', 'delighted', 'frightened'], '"Ten times whiter than what?" and "I have my doubts" show the author does not believe the ad.'],
        ['Oh, wonderful. Another rainy recess spent watching the same movie for the fifth time.', 'sarcastic', ['thrilled', 'grateful', 'neutral'], '"Wonderful" means the opposite here: watching a movie for the fifth time is not wonderful.'],
        ['The first snowflakes drifted past the window like tiny feathers, and the whole street went soft and quiet. I could have watched for hours.', 'enchanted', ['annoyed', 'worried', 'bored'], 'The gentle description and "I could have watched for hours" show delight and wonder.'],
        ['Leaving trash at a campsite is lazy and selfish. Pack it in, pack it out — no excuses.', 'disapproving', ['amused', 'grateful', 'uncertain'], '"Lazy and selfish" and "no excuses" show strong disapproval.'],
        ['Some people say homework helps students practice. Others say it takes time away from rest and play. Both sides make good points.', 'balanced', ['angry', 'one-sided', 'amused'], 'The author gives both views and says "Both sides make good points."'],
        ['When my baby sister laughs, her whole body shakes, and she snorts like a tiny pig. It is the best sound in the world.', 'affectionate', ['annoyed', 'worried', 'neutral'], '"The best sound in the world" shows love for the sister; the pig snort is said fondly.'],
        ['The playground has been closed for repairs since March. It is now October, and the fence is still up. How much longer must kids wait?', 'impatient', ['satisfied', 'amused', 'grateful'], 'Counting the months and asking "How much longer must kids wait?" show impatience.'],
        ['Our team practiced in the rain, in the heat, and in the dark. Today we won the city championship, and I could not be prouder.', 'proud', ['ashamed', 'bored', 'worried'], '"I could not be prouder" says it directly.'],
        ['Sharks have lived in Earth\'s oceans for more than 400 million years. Most kinds of sharks are harmless to people.', 'neutral', ['terrified', 'amused', 'angry'], 'Two facts a scientist could check, with no feeling words.'],
        ['The fireworks show was supposed to last twenty minutes. It lasted four, and half of those were smoke. What a letdown.', 'disappointed', ['thrilled', 'grateful', 'frightened'], '"What a letdown" shows disappointment.'],
        ['Maria Tallchief grew up in a small town in Oklahoma and became one of the greatest ballerinas in America. Her grace and hard work still inspire dancers today.', 'admiring', ['critical', 'bored', 'doubtful'], '"One of the greatest" and "still inspire" praise her.'],
        ['The robot vacuum bumped into the couch, spun in a circle, and then chased the cat across the room. Our cat has not forgiven it.', 'amused', ['angry', 'worried', 'respectful'], 'The silly picture of a vacuum chasing a cat, and a cat holding a grudge, is meant to be funny.'],
        ['Thank goodness the lifeguard spotted the struggling swimmer in time. Everyone on the beach could breathe again.', 'relieved', ['bored', 'angry', 'amused'], '"Thank goodness" and "could breathe again" show relief.'],
    ];

    // ── Name that skill ──
    const SK = { mi: 'Main idea', det: 'Supporting details', voc: 'Vocabulary (context clues & word parts)', seq: 'Sequence', ce: 'Cause & effect', cc: 'Compare & contrast', inf: 'Inference', se: 'Story elements', sum: 'Summarizing', th: 'Theme', ap: 'Author\'s purpose', fo: 'Fact & opinion', fig: 'Figurative language', pov: 'Point of view' };
    const SKILLQ = [
        ['What is this passage mostly about?', 'mi', ['seq', 'fig', 'pov'], 'mostly about'],
        ['What happened right after Maya found the key?', 'seq', ['th', 'fo', 'voc'], 'right after'],
        ['Why did the town close the bridge?', 'ce', ['pov', 'fig', 'sum'], 'Why'],
        ['In paragraph 3, the word <i>reluctant</i> means —', 'voc', ['seq', 'th', 'ap'], 'the word … means'],
        ['How are frogs and toads alike?', 'cc', ['pov', 'fo', 'seq'], 'alike'],
        ['Which sentence from the passage can be proven true?', 'fo', ['th', 'seq', 'fig'], 'can be proven true'],
        ['The author most likely wrote this passage to —', 'ap', ['seq', 'voc', 'cc'], 'wrote this passage to'],
        ['What lesson does Owl learn that people can use in their own lives?', 'th', ['fo', 'voc', 'seq'], 'lesson … in their own lives'],
        ['Who is telling this story — a character or an outside narrator?', 'pov', ['ce', 'fo', 'mi'], 'Who is telling this story'],
        ['"Her voice was music to my ears." This is an example of —', 'fig', ['seq', 'ce', 'fo'], 'is an example of'],
        ['Which is the best summary of the story?', 'sum', ['voc', 'pov', 'fig'], 'best summary'],
        ['Based on the clues, how does Ravi most likely feel?', 'inf', ['seq', 'fo', 'ap'], 'Based on the clues … most likely'],
        ['Where and when does the story take place?', 'se', ['fo', 'fig', 'ap'], 'Where and when'],
        ['What is the main problem the characters must solve?', 'se', ['voc', 'fo', 'fig'], 'main problem'],
        ['Which detail supports the idea that bees are good communicators?', 'det', ['pov', 'seq', 'fig'], 'Which detail supports'],
        ['What can you conclude about the town from the clues in paragraph 2?', 'inf', ['seq', 'fig', 'pov'], 'conclude … from the clues'],
        ['What does the prefix <i>un-</i> mean in the word <i>unbreakable</i>?', 'voc', ['th', 'seq', 'cc'], 'the prefix … mean'],
        ['Unlike the city mouse, the country mouse —', 'cc', ['fig', 'fo', 'pov'], 'Unlike'],
        ['Which word makes this sentence an opinion? "Tacos are the best lunch."', 'fo', ['seq', 'se', 'ce'], 'makes this sentence an opinion'],
        ['What happened as a result of the drought?', 'ce', ['pov', 'th', 'fig'], 'as a result of'],
        ['Which event happened first?', 'seq', ['fo', 'fig', 'pov'], 'happened first'],
        ['How does the author feel about the new park?', 'pov', ['seq', 'voc', 'ce'], 'How does the author feel'],
        ['Why did the author include a numbered list of steps?', 'ap', ['fig', 'th', 'cc'], 'Why did the author include'],
        ['What is the main idea of paragraph 4?', 'mi', ['fig', 'pov', 'fo'], 'main idea'],
        ['"The wind howled all night." What is being given a human quality?', 'fig', ['fo', 'sum', 'seq'], 'given a human quality'],
        ['Write two sentences that tell only the most important events.', 'sum', ['fig', 'pov', 'fo'], 'only the most important events'],
        ['Which words best describe Grandpa\'s personality?', 'se', ['seq', 'fo', 'ap'], 'describe … personality'],
        ['What message about friendship does the story teach?', 'th', ['voc', 'seq', 'fo'], 'message … the story teach'],
        ['Is the story told in first person or third person?', 'pov', ['ce', 'cc', 'seq'], 'first person or third person'],
        ['Which words help you figure out what <i>enormous</i> means in "The elephant was enormous, bigger than a truck"?', 'voc', ['th', 'seq', 'pov'], 'figure out what … means'],
        ['What will Lena most likely do next?', 'inf', ['fo', 'fig', 'ap'], 'most likely do next'],
        ['Which detail does NOT support the main idea of the paragraph?', 'det', ['pov', 'fig', 'th'], 'does NOT support the main idea'],
        ['What does the author want readers to do after reading?', 'ap', ['seq', 'fig', 'cc'], 'want readers to do'],
        ['Which signal word shows that two things are different?', 'cc', ['pov', 'th', 'fo'], 'shows that two things are different'],
        ['Why did the bakery run out of bread?', 'ce', ['pov', 'voc', 'th'], 'Why'],
        ['Put these events in the order they happened.', 'seq', ['fo', 'th', 'pov'], 'the order they happened'],
        ['Which sentence from the passage states a fact?', 'fo', ['th', 'seq', 'fig'], 'states a fact'],
        ['Which title best fits the whole passage?', 'mi', ['seq', 'fig', 'pov'], 'best fits the whole passage'],
        ['What caused the river to flood?', 'ce', ['th', 'fig', 'pov'], 'caused'],
        ['How was the second experiment different from the first one?', 'cc', ['th', 'fig', 'pov'], 'different from'],
        ['What does the simile "as quiet as a mouse" tell you about Ana?', 'fig', ['seq', 'fo', 'mi'], 'simile'],
        ['Which word in paragraph 2 means the opposite of <i>ancient</i>?', 'voc', ['seq', 'th', 'ce'], 'means the opposite of'],
        ['What did Grandpa do before he opened the gate?', 'seq', ['fig', 'th', 'fo'], 'before'],
        ['Through whose eyes do we see the events of the story?', 'pov', ['seq', 'fo', 'cc'], 'Through whose eyes'],
        ['What is the author\'s attitude toward city parks?', 'pov', ['seq', 'voc', 'ce'], 'the author\'s attitude'],
        ['What does the reader know that the main character does not know?', 'pov', ['seq', 'cc', 'voc'], 'know that the main character does not know'],
        ['Why did Felix most likely hide the broken vase?', 'inf', ['fo', 'fig', 'voc'], 'most likely'],
        ['What is the setting of the story?', 'se', ['fo', 'fig', 'ap'], 'setting'],
        ['How does the main character change from the beginning to the end?', 'se', ['fo', 'voc', 'ap'], 'main character change'],
        ['Which sentence best states the theme of the fable?', 'th', ['fo', 'voc', 'seq'], 'theme'],
        ['Which choice tells the most important events of the story in a few words?', 'sum', ['fig', 'pov', 'voc'], 'most important events … in a few words'],
        ['Is the author mainly trying to inform, persuade, or entertain?', 'ap', ['cc', 'fig', 'seq'], 'inform, persuade, or entertain'],
        ['Which fact from paragraph 3 best supports the idea that bats are helpful?', 'det', ['pov', 'seq', 'fig'], 'best supports the idea'],
        ['Which sentence is the topic sentence of paragraph 1?', 'mi', ['fig', 'seq', 'pov'], 'topic sentence'],
    ];
    const SKWHY = {
        mi: 'main-idea questions ask for the big point that covers the whole passage or paragraph.',
        det: 'these questions ask about the small facts that back up a bigger idea.',
        voc: 'these questions ask what a word or a word part means.',
        seq: 'these questions ask about the order in which things happen.',
        ce: 'these questions ask why something happened, or what happened because of it.',
        cc: 'these questions ask how two things are alike or different.',
        inf: 'these questions ask you to figure out something the text does not say outright, using clues.',
        se: 'these questions ask about characters, the setting, or the problem and solution.',
        sum: 'these questions ask you to retell only the most important parts, in a few words.',
        th: 'these questions ask for a lesson or message about life.',
        ap: 'these questions ask WHY the author wrote the text or included a part.',
        fo: 'these questions ask what can be proven and what is only someone\'s belief.',
        fig: 'these questions ask about words that mean something different from their everyday meaning.',
        pov: 'these questions ask who is telling the story, whose thoughts we see, or how the author feels.',
    };

    // ── Mixed review: a short paragraph + one question from any skill of the course ──
    const IOF = ['To inform', 'To persuade', 'To entertain'];
    const FO = ['Fact', 'Opinion'];
    const MIXED = [
        { p: 'Octopuses are escape artists. Because they have no bones, they can squeeze through any opening bigger than their beak. Aquarium workers have found octopuses that slipped out of their tanks at night, crept across the floor, and helped themselves to crabs in a nearby tank. Some have even learned to unscrew jar lids to reach food inside.', qs: [
            { k: 'Main idea', q: 'What is the main idea?', a: 'Octopuses are very good at getting out of tight places.', w: ['Octopuses eat crabs.', 'Aquariums have many kinds of animals.', 'Octopuses have beaks.'], hint: 'The first sentence is a topic sentence. Do the details all support it?', sol: 'Every detail (squeezing through holes, escaping tanks, opening lids) supports "escape artists." The other choices are single details or too broad.' },
            { k: 'Cause & effect', q: 'Why can octopuses squeeze through small openings?', a: 'They have no bones.', w: ['They can unscrew jar lids.', 'They are hungry for crabs.', 'Aquarium workers let them out.'], hint: 'Find the word "Because."', sol: '"Because they have no bones, they can squeeze through…" Hunger is why they WANT to escape, not why they CAN.' },
        ] },
        { p: 'Saturn is the sixth planet from the Sun. It has rings made mostly of chunks of ice and rock. In my opinion, it is the most beautiful planet in the solar system, and everyone should see it through a telescope at least once.', qs: [
            { k: 'Fact & opinion', q: 'Which part of the paragraph is an opinion?', a: 'it is the most beautiful planet in the solar system', w: ['Saturn is the sixth planet from the Sun', 'It has rings made mostly of chunks of ice and rock'], hint: 'Which one is a judgment that people could disagree about?', sol: '"Most beautiful" is a judgment. The planet\'s position and what its rings are made of can be checked by scientists.' },
            { k: 'Fact & opinion', q: 'Which words in the last sentence are clues that it is an opinion?', a: '"In my opinion" and "should"', w: ['"sixth" and "Sun"', '"rings" and "rock"', '"telescope" and "once"'], hint: 'Opinion signal words tell how someone feels or what they think people ought to do.', sol: '"In my opinion" and "should" are opinion signal words; so is "most beautiful."' },
        ] },
        { p: 'Jada set her backpack by the door the night before. She laid out her new sneakers, checked the bus schedule twice, and asked her mom three times whether she would know anyone in her class. Finally, she lay in bed staring at the ceiling.', qs: [
            { k: 'Inference', q: 'What is most likely happening tomorrow?', a: 'Jada is starting at a new school.', w: ['Jada is going on a beach vacation.', 'Jada is having a birthday party.', 'Jada is staying home sick.'], hint: 'Why would she wonder whether she will "know anyone in her class"?', sol: 'A backpack, the bus schedule, and worrying about knowing anyone in her class all point to a first day at a new school.' },
            { k: 'Character', q: 'How does Jada most likely feel?', a: 'nervous', w: ['bored', 'angry', 'sleepy'], hint: 'Why would someone check things twice, ask three times, and lie awake?', sol: 'Repeated checking and staring at the ceiling instead of sleeping are clues that she is nervous.' },
        ] },
        { p: 'By the end of the hike, my backpack weighed a ton. My legs were rubber bands, and the sun beat down on us like a hammer. When we finally reached the lake, I jumped in with my shoes still on.', qs: [
            { k: 'Figurative language', q: '"My backpack weighed a ton" is an example of —', a: 'hyperbole', w: ['simile', 'personification', 'a fact'], hint: 'Could a backpack really weigh 2,000 pounds?', sol: 'It is an extreme exaggeration to show how heavy the pack felt — hyperbole.' },
            { k: 'Figurative language', q: '"My legs were rubber bands" means the narrator\'s legs —', a: 'felt weak and wobbly', w: ['were stretched very long', 'were strong and bouncy', 'were made of rubber'], hint: 'How would legs feel after a long, hot hike?', sol: 'This metaphor compares tired legs to floppy rubber bands: weak and shaky.' },
        ] },
        { p: 'The power went out during the storm, so the refrigerator stopped working. By morning, the ice cream in the freezer had melted into a sticky puddle. Dad had to mop the kitchen floor before breakfast.', qs: [
            { k: 'Cause & effect', q: 'What event started this chain of causes and effects?', a: 'The power went out during the storm.', w: ['The ice cream melted.', 'Dad mopped the floor.', 'Someone left the freezer door open.'], hint: 'Follow the chain backward from the mopping.', sol: 'Power out → refrigerator stopped → ice cream melted → Dad mopped. The open door is not in the text.' },
            { k: 'Sequence', q: 'Which happened last?', a: 'Dad mopped the kitchen floor.', w: ['The power went out.', 'The refrigerator stopped working.', 'The ice cream melted.'], hint: 'Use the time words: "during the storm," "by morning," "before breakfast."', sol: 'Mopping came last, in the morning after the ice cream had melted.' },
        ] },
        { p: 'The hikers were famished after walking all day. They gobbled down three bowls of stew each and still asked for more bread.', qs: [
            { k: 'Vocabulary', q: 'What does <b>famished</b> mean?', a: 'very hungry', w: ['very tired', 'very lost', 'very cold'], hint: 'What did they do with the stew and bread?', sol: 'People who gobble three bowls of stew and still want bread must be very hungry.' },
        ] },
        { p: 'Rabbit bragged that he could build a house in one day. He piled up sticks and leaves and called it done by lunchtime. Turtle spent a whole week stacking stones, one by one. That night a storm blew through the meadow. In the morning, Rabbit knocked on Turtle\'s door, soaking wet.', qs: [
            { k: 'Theme', q: 'What is the theme of this fable?', a: 'Work done carefully lasts longer than work done in a rush.', w: ['Rabbits are faster than turtles.', 'Storms are dangerous.', 'Never build a house by yourself.'], hint: 'Whose house survived the storm, and how was it built?', sol: 'Turtle\'s slow, careful stone house survived; Rabbit\'s rushed one did not.' },
            { k: 'Compare & contrast', q: 'How is Turtle different from Rabbit?', a: 'Turtle works slowly and carefully, while Rabbit rushes.', w: ['Turtle rushes, while Rabbit works carefully.', 'Turtle brags more than Rabbit.', 'Turtle is afraid of storms, but Rabbit is not.'], hint: 'Compare how long each one took.', sol: 'Rabbit finished "by lunchtime"; Turtle took "a whole week… one by one."' },
        ] },
        { p: 'I watched from the window as my sister tried to teach our dog, Pepper, to fetch. Every time she threw the stick, Pepper ran the other way. Finally she gave up and fetched the stick herself — and Pepper trotted happily behind her.', qs: [
            { k: 'Point of view', q: 'Who is telling this story?', a: 'a family member watching from the window, in first person', w: ['the sister, in first person', 'an outside narrator, in third person', 'Pepper the dog, in first person'], hint: 'Who says "I watched"? Who is "she"?', sol: 'The narrator says "I watched" and "my sister" — a first-person narrator who is not the one throwing the stick.' },
            { k: 'Inference', q: 'Why is the ending funny?', a: 'The sister ends up doing the fetching instead of the dog.', w: ['The dog learns to fetch perfectly.', 'The narrator falls out of the window.', 'The stick breaks in half.'], hint: 'Who is supposed to fetch? Who actually does?', sol: 'The joke is a role switch: the person fetches and the dog follows along.' },
        ] },
        { p: 'Sea otters sometimes hold paws while they sleep so they don\'t drift apart. They also wrap themselves in strands of kelp to stay in place. Honestly, they are the cutest animals in the ocean.', qs: [
            { k: 'Fact & opinion', q: 'Which sentence is an opinion?', a: 'Honestly, they are the cutest animals in the ocean.', w: ['Sea otters sometimes hold paws while they sleep so they don\'t drift apart.', 'They also wrap themselves in strands of kelp to stay in place.'], hint: 'Which one can\'t be proven?', sol: '"Cutest" is a personal judgment. The other two can be observed and checked.' },
            { k: 'Cause & effect', q: 'Why do sea otters hold paws while they sleep?', a: 'so they don\'t drift apart', w: ['to stay warm', 'to find kelp', 'because they are cute'], hint: 'Look for "so" in the first sentence.', sol: 'The text gives the reason right after "so": "they don\'t drift apart."' },
        ] },
        { p: 'Recycling one aluminum can saves enough energy to run a TV for about three hours. Aluminum can be recycled again and again without wearing out. A recycled can may be back on a store shelf in as little as two months.', qs: [
            { k: 'Main idea', q: 'What is the main idea?', a: 'Recycling aluminum cans is useful and works well.', w: ['Aluminum cans can power a TV.', 'Stores sell many cans.', 'Everyone should stop drinking soda.'], hint: 'What do all three facts have in common?', sol: 'All three facts show benefits of recycling cans. A can does not literally power a TV, and soda is never mentioned.' },
        ] },
        { p: 'Steam rose from the mugs of cocoa. Outside the cabin window, the pine branches sagged under a heavy white load, and the only sound was the crackle of the fire. Grandpa pulled on his boots and grabbed the shovel.', qs: [
            { k: 'Setting', q: 'When does this scene most likely take place?', a: 'on a winter day', w: ['on a summer afternoon', 'during a spring rain', 'on a fall day at the beach'], hint: 'What is the "heavy white load" on the branches?', sol: 'Snow on the pines, hot cocoa, a fire and a shovel all point to winter.' },
            { k: 'Inference', q: 'What will Grandpa most likely do next?', a: 'shovel snow', w: ['go swimming', 'plant a garden', 'take a nap'], hint: 'Why would someone put on boots and grab a shovel in this setting?', sol: 'Boots + shovel + snow = shoveling snow.' },
        ] },
        { p: 'To plant a seed, first fill a cup with soil. Next, poke a hole about as deep as your fingertip. Drop in the seed and cover it gently. Water it until the soil is damp, then set the cup in a sunny window.', qs: [
            { k: 'Sequence', q: 'What should you do right after you cover the seed?', a: 'Water it until the soil is damp.', w: ['Poke a hole in the soil.', 'Fill a cup with soil.', 'Set the cup in a sunny window.'], hint: 'Find "cover it gently." What is the next step?', sol: 'The order is fill, poke, drop and cover, water, then the window.' },
            { k: 'Author\'s purpose', q: 'Why did the author write this paragraph?', a: 'to explain how to do something', w: ['to persuade readers to start a garden', 'to entertain with a story about a seed', 'to compare two kinds of seeds'], hint: 'Notice the signal words first, next, then.', sol: 'It gives step-by-step directions — a how-to, which is a kind of informing.' },
        ] },
        { p: 'Alligators and crocodiles look alike, but you can tell them apart. An alligator has a wide, U-shaped snout. A crocodile\'s snout is narrower and shaped more like a V. Also, when a crocodile closes its mouth, you can still see some of its lower teeth.', qs: [
            { k: 'Compare & contrast', q: 'How is a crocodile\'s snout different from an alligator\'s?', a: 'It is narrower and shaped like a V.', w: ['It is wider and shaped like a U.', 'It is exactly the same shape.', 'It has no teeth.'], hint: 'Read sentences 2 and 3 carefully. Don\'t mix them up!', sol: 'The alligator\'s snout is wide and U-shaped; the crocodile\'s is narrower and V-shaped.' },
            { k: 'Compare & contrast', q: 'Write the one word in the first sentence that signals a contrast.', text: ['but'], hint: 'Contrast words show a difference: but, however, unlike…', sol: '"But" signals that the two animals are different even though they look alike.' },
        ] },
        { p: 'The new library is a gift to our town. Its sunny reading rooms, cozy corners, and shelves of fresh books invite everyone to stay a while.', qs: [
            { k: 'Author\'s attitude', q: 'How does the author feel about the new library?', a: 'delighted', w: ['disappointed', 'worried', 'uninterested'], hint: 'Look at the words "gift," "sunny," and "cozy."', sol: 'Every description is warm and positive.' },
            { k: 'Fact & opinion', q: '"The new library is a gift to our town." Is this a fact or an opinion?', fixed: FO, a: 'Opinion', hint: 'Could you prove it is "a gift"? Could someone disagree?', sol: 'It is the author\'s judgment; someone else might think the money should have gone elsewhere.' },
        ] },
        { p: '"I can\'t find my glasses!" Grandma called from the kitchen. Ellie giggled. The glasses were sitting right on top of Grandma\'s head.', qs: [
            { k: 'Point of view', q: 'Is this story told in first person or third person?', fixed: FT, a: 'Third person', hint: 'Is the word "I" inside or outside the quotation marks?', sol: '"I" is only in Grandma\'s words. The narrator talks about Grandma and Ellie from outside.' },
            { k: 'Inference', q: 'Why did Ellie giggle?', a: 'She could see the glasses on top of Grandma\'s head.', w: ['Grandma told her a joke.', 'Ellie had hidden the glasses.', 'Ellie was watching a funny show.'], hint: 'Read the last sentence.', sol: 'Ellie could see what Grandma couldn\'t: the "lost" glasses were on her head.' },
        ] },
        { p: 'Lia wanted to win the art contest, so she painted every afternoon for a month. The day before the contest, her little brother spilled juice on her painting. Lia was upset, but she turned the purple stain into a sunset. Her painting won second place.', qs: [
            { k: 'Summarize', q: 'Which is the best summary?', a: 'Lia worked hard on a painting, fixed it after an accident, and won second place.', w: ['Lia\'s brother spilled juice.', 'Lia likes art.', 'Lia painted a purple sunset.'], hint: 'A summary covers the beginning, middle and end.', sol: 'The right choice covers the whole story. The others are single details or too general.' },
            { k: 'Character', q: 'Which words best describe Lia?', a: 'creative and determined', w: ['lazy and careless', 'angry and mean', 'shy and fearful'], hint: 'What did she do every afternoon? What did she do with the stain?', sol: 'She practiced every day (determined) and turned a stain into a sunset (creative).' },
        ] },
        { p: 'Because the bakery\'s oven broke on Friday morning, there was no fresh bread for the weekend. The owner hung a sign on the door: "Sorry! Cookies only until Monday."', qs: [
            { k: 'Cause & effect', q: 'Why was there no fresh bread for the weekend?', a: 'The oven broke.', w: ['The owner went on vacation.', 'Customers bought all the bread.', 'Cookies were more popular.'], hint: 'Find the word "Because."', sol: '"Because the bakery\'s oven broke… there was no fresh bread."' },
            { k: 'Cause & effect', q: 'What did the owner do as a result?', a: 'hung a sign saying there would be only cookies until Monday', w: ['fixed the oven on Friday', 'closed the bakery forever', 'baked extra bread'], hint: 'Read the second sentence.', sol: 'The sign was the owner\'s response to the broken oven.' },
        ] },
        { p: 'The wind whispered through the tall grass, and the old barn door groaned on its hinges. Above, the clouds raced each other across the sky.', qs: [
            { k: 'Figurative language', q: 'What kind of figurative language does this paragraph use?', a: 'personification', w: ['simile', 'hyperbole', 'idiom'], hint: 'Can wind really whisper? Can a door groan?', sol: 'The wind, the door and the clouds all do things people do — personification.' },
            { k: 'Figurative language', q: 'What does "the clouds raced each other across the sky" tell you?', a: 'The clouds were moving quickly.', w: ['The clouds were having a contest.', 'It was about to snow.', 'The clouds were not moving.'], hint: 'What do racers do?', sol: 'Racing suggests speed: the clouds were blowing fast across the sky.' },
        ] },
        { p: 'When Dev saw the size of his science project, he realized he had bitten off more than he could chew. He called two friends, and together they finished it the night before it was due.', qs: [
            { k: 'Figurative language', q: 'What does "bitten off more than he could chew" mean?', a: 'taken on more than he could handle', w: ['eaten too much food', 'bitten his friends', 'finished his work early'], hint: 'This is an idiom. It is not about food at all.', sol: 'The idiom means trying to do more than you are able to.' },
            { k: 'Cause & effect', q: 'What did Dev do because of this problem?', a: 'He asked two friends to help him.', w: ['He quit the project.', 'He asked his teacher for more time.', 'He made the project smaller.'], hint: 'Read the second sentence.', sol: 'He "called two friends, and together they finished it."' },
        ] },
        { p: 'Nico practiced free throws every evening, even when it was cold and nobody was watching. At first he missed most of them. By spring, he made eight out of ten. When the big game came down to his two free throws, his hands were steady.', qs: [
            { k: 'Theme', q: 'What is the theme?', a: 'Hard work and practice pay off.', w: ['Basketball is the best sport.', 'Cold weather is bad for sports.', 'Winning is all that matters.'], hint: 'How did Nico improve?', sol: 'Daily practice took him from missing most shots to steady hands in the big game.' },
            { k: 'Inference', q: 'Why were Nico\'s hands steady at the big game?', a: 'His long practice had made him confident.', w: ['He did not care about the game.', 'It was a warm day.', 'Nobody was watching him.'], hint: 'Think about what he did all winter.', sol: 'Practicing every evening built skill and confidence. The text says "nobody was watching" only during practice.' },
        ] },
        { p: 'Mr. Fuzzles, our class hamster, has a secret life. By day he naps. By night he runs a marathon on his wheel, rearranges his bedding like an interior decorator, and stuffs his cheeks with enough seeds to feed a small army.', qs: [
            { k: 'Author\'s purpose', q: 'What is the author\'s main purpose?', fixed: IOF, a: 'To entertain', hint: 'Is the author mostly teaching facts, trying to change your mind, or trying to make you smile?', sol: 'Playful phrases like "secret life," "runs a marathon," and "interior decorator" are meant to amuse.' },
            { k: 'Figurative language', q: '"Enough seeds to feed a small army" is an example of —', a: 'hyperbole', w: ['simile', 'personification', 'idiom'], hint: 'Could one hamster\'s cheeks really hold that much?', sol: 'It is a wild exaggeration — hyperbole. (The "interior decorator" part is the simile.)' },
        ] },
        { p: 'Every student should learn to swim. Swimming is great exercise, it is fun, and it could even save your life. Ask your parents to sign you up for lessons this summer!', qs: [
            { k: 'Author\'s purpose', q: 'What is the author\'s main purpose?', fixed: IOF, a: 'To persuade', hint: 'Look at "should" and the last sentence.', sol: 'The author states an opinion, gives reasons, and tells readers what to do.' },
            { k: 'Author\'s purpose', q: 'What does the author want readers to do?', a: 'sign up for swimming lessons', w: ['buy a swimsuit', 'go to the beach this summer', 'become lifeguards'], hint: 'Read the last sentence.', sol: '"Ask your parents to sign you up for lessons this summer!"' },
        ] },
        { p: 'A hummingbird\'s wings can beat about 50 to 80 times a second. Its heart can beat more than 1,000 times a minute. To get enough energy, a hummingbird must eat almost all day long, visiting hundreds of flowers.', qs: [
            { k: 'Main idea', q: 'Which sentence best states the main idea?', a: 'A hummingbird\'s body works very fast and needs a lot of energy.', w: ['Hummingbirds visit flowers.', 'Birds are interesting animals.', 'Hummingbirds have the biggest hearts of all birds.'], hint: 'The main idea is not stated in one sentence. What do all three sentences add up to?', sol: 'Fast wings and a fast heart require lots of food — that sums it up. "Biggest hearts" is not in the text.' },
        ] },
        { p: 'The magician made the coin seem to vanish, then reappear behind my ear. I still don\'t know how he did it — the trick seemed impossible.', qs: [
            { k: 'Word parts', q: 'The prefix <b>re-</b> in <i>reappear</i> means —', a: 'again', w: ['not', 'before', 'under'], hint: 'Think of redo, rewrite, replay.', sol: 'Re- means "again": reappear = appear again.' },
            { k: 'Vocabulary', q: 'What does <b>vanish</b> mean?', a: 'disappear', w: ['shine', 'grow', 'spin'], hint: 'The coin vanished and then reappeared. What is the opposite of appear?', sol: 'Something that vanishes and then reappears must have disappeared first.' },
        ] },
        { p: 'The parking lot was packed. People wearing blue and orange jerseys streamed toward the gates, waving foam fingers. From inside the stadium, a huge roar rose up.', qs: [
            { k: 'Inference', q: 'Where are these people most likely going?', a: 'to a sports game', w: ['to the library', 'to a doctor\'s office', 'to the grocery store'], hint: 'Jerseys, foam fingers, a stadium…', sol: 'Team jerseys, foam fingers and a roaring stadium are clues to a sports game.' },
        ] },
        { p: 'Marco was sure his speech had gone terribly. He slumped in his seat and didn\'t even look up. He had no idea that Ms. Kim had already written "Excellent!" at the top of his paper.', qs: [
            { k: 'Point of view', q: 'What does the reader know that Marco does not?', a: 'Ms. Kim thought his speech was excellent.', w: ['Marco\'s speech was too short.', 'The class laughed at Marco.', 'Marco forgot his speech.'], hint: 'Read the last sentence.', sol: 'The narrator tells us something Marco "had no idea" about — Ms. Kim wrote "Excellent!"' },
        ] },
        { p: 'The Pacific is the largest ocean on Earth. It covers about one-third of the planet\'s surface. It is also the most exciting ocean to explore.', qs: [
            { k: 'Fact & opinion', q: 'Which statement is an opinion?', a: 'It is also the most exciting ocean to explore.', w: ['The Pacific is the largest ocean on Earth.', 'It covers about one-third of the planet\'s surface.'], hint: 'Which statement uses a judging word?', sol: '"Most exciting" is a judgment. Size and area can be measured.' },
            { k: 'Fact & opinion', q: '"The Pacific is the largest ocean on Earth." Is this a fact or an opinion?', fixed: FO, a: 'Fact', hint: 'Can it be measured and checked?', sol: '"Largest" here is about measurable size, so it can be proven — a fact. Not every "-est" word is an opinion!' },
        ] },
        { p: 'When the new student dropped her lunch tray, Omar was the first one out of his seat. He picked up her apple, handed her his own napkin, and said, "That happens to everyone. Want to sit with us?"', qs: [
            { k: 'Character', q: 'Which word best describes Omar?', a: 'kind', w: ['rude', 'lazy', 'shy'], hint: 'Look at what Omar does and says.', sol: 'He helps right away, shares his napkin and invites her to sit with him — he is kind.' },
        ] },
        { p: 'Kira stood at the top of the diving board. Two years earlier, she had been too scared even to put her face in the water. Last summer, she had finally learned to swim the length of the pool. Now she took a deep breath and jumped.', qs: [
            { k: 'Sequence', q: 'Which happened first?', a: 'Kira was too scared to put her face in the water.', w: ['Kira learned to swim the length of the pool.', 'Kira stood at the top of the diving board.', 'Kira jumped.'], hint: 'The story starts in the present and then jumps back. Use "two years earlier" and "last summer."', sol: 'Two years earlier (scared) → last summer (learned to swim) → now (stood, jumped).' },
            { k: 'Theme', q: 'What is the theme?', a: 'With time and courage, you can overcome a fear.', w: ['Diving boards are dangerous.', 'Everyone should take swimming lessons.', 'Summer is the best season.'], hint: 'How did Kira change over two years?', sol: 'She went from fearing water to jumping off a diving board.' },
        ] },
        { p: 'Some people love e-books because one small device can hold hundreds of titles. Others prefer paper books because they like turning real pages and never need to charge a battery.', qs: [
            { k: 'Text structure', q: 'How is this paragraph organized?', a: 'compare and contrast', w: ['time order', 'problem and solution', 'steps in a process'], hint: 'What two things are being set side by side?', sol: 'It shows how two kinds of books differ — compare and contrast.' },
            { k: 'Detail', q: 'According to the paragraph, why do some people prefer paper books?', a: 'They never need to charge a battery.', w: ['They hold hundreds of titles.', 'They are cheaper.', 'They are lighter to carry.'], hint: 'Read the second sentence.', sol: 'Paper-book fans like real pages and no batteries. "Hundreds of titles" is an e-book reason.' },
        ] },
        { p: 'In 1928, the scientist Alexander Fleming noticed mold growing in one of his dishes of bacteria. Around the mold, the bacteria had died. Fleming realized the mold made something that killed germs. That discovery led to penicillin, one of the first antibiotic medicines.', qs: [
            { k: 'Detail', q: 'What did Fleming notice around the mold?', a: 'The bacteria had died.', w: ['The bacteria had grown faster.', 'The dish had cracked.', 'More mold was growing.'], hint: 'Read the second sentence.', sol: '"Around the mold, the bacteria had died."' },
            { k: 'Summarize', q: 'Which is the best summary?', a: 'Fleming noticed mold killing bacteria, a discovery that led to the medicine penicillin.', w: ['Fleming had dishes of bacteria in 1928.', 'Scientists make many discoveries.', 'Mold can grow in dishes.'], hint: 'Include the key discovery and why it mattered.', sol: 'The right choice tells the main event and its result; the others are details or too broad.' },
        ] },
        { p: 'I have visited a lot of zoos, but Riverbend Wildlife Park is different. Instead of small cages, the animals roam huge, natural spaces. I spent an hour watching two otters play tag, and I could have stayed all day.', qs: [
            { k: 'Author\'s attitude', q: 'How does the author feel about Riverbend Wildlife Park?', a: 'impressed', w: ['disappointed', 'bored', 'angry'], hint: 'Look at "I could have stayed all day."', sol: 'The author praises the natural spaces and wanted to stay longer.' },
            { k: 'Compare & contrast', q: 'According to the author, how is Riverbend different from other zoos?', a: 'The animals roam huge, natural spaces instead of small cages.', w: ['It has more otters than other zoos.', 'It is open all day.', 'It is smaller than other zoos.'], hint: 'Find "Instead of."', sol: '"Instead of small cages, the animals roam huge, natural spaces."' },
        ] },
        { p: 'Until the late 1800s, clocks in different towns did not match. Each town set its clocks by the sun, so noon in one town could be a few minutes different from noon in the next. When railroads spread, this caused confusing train schedules. In 1883, American railroads created standard time zones.', qs: [
            { k: 'Cause & effect', q: 'What problem led the railroads to create time zones?', a: 'Each town\'s different clock time made train schedules confusing.', w: ['Trains were too slow.', 'People did not own clocks.', 'The sun stopped at noon.'], hint: 'Look for "this caused."', sol: 'Towns setting clocks by the sun → confusing schedules → standard time zones in 1883.' },
        ] },
        { p: 'The giant sequoia is one of the largest living things on Earth. Some sequoias are more than 3,000 years old. Their spongy bark can be up to two feet thick, which helps protect them from forest fires.', qs: [
            { k: 'Cause & effect', q: 'According to the paragraph, what helps protect sequoias from forest fires?', a: 'their thick, spongy bark', w: ['their great age', 'their great height', 'the other trees around them'], hint: 'Find the words "helps protect."', sol: 'The bark "can be up to two feet thick, which helps protect them from forest fires." Age and height are true facts, but the paragraph does not say they protect the trees.' },
            { k: 'Main idea', q: 'What is the main idea?', a: 'Giant sequoias are huge, very old trees with fire-resistant bark.', w: ['Sequoias have bark.', 'Forest fires are dangerous.', 'Trees are living things.'], hint: 'Which choice covers all three sentences — not just one, and not something too general?', sol: 'The right choice sums up size, age and bark. "Sequoias have bark" is too narrow; the other two are too broad.' },
        ] },
        { p: 'Every Saturday, I help my grandmother at her flower stand. I arrange the tulips in buckets, and she counts the change. Last week, a little boy spent his whole allowance on one sunflower for his mom. Grandma gave him a second one for free.', qs: [
            { k: 'Point of view', q: 'Who is telling this story?', a: 'the grandmother\'s grandchild, in first person', w: ['the grandmother, in first person', 'the little boy, in first person', 'an outside narrator, in third person'], hint: 'Who says "I help my grandmother"?', sol: 'The narrator says "I" and "my grandmother," so the narrator is her grandchild, telling the story in first person. The boy and Grandma are described from outside.' },
            { k: 'Inference', q: 'Why did Grandma most likely give the boy a second sunflower?', a: 'She was touched that he spent all his money on a gift for his mom.', w: ['The first sunflower was broken.', 'The boy asked her for another one.', 'She wanted to get rid of old flowers.'], hint: 'What had the boy just done with his allowance, and for whom?', sol: 'The boy spent "his whole allowance" on a gift for his mom; Grandma rewards his kindness. Nothing in the text supports the other choices.' },
        ] },
        { p: 'The rain had not stopped for six days. The creek behind the school rose higher and higher until it spilled over its banks. By Thursday, water covered the soccer field. On Friday morning, the principal canceled outdoor recess.', qs: [
            { k: 'Cause & effect', q: 'Why did the creek spill over its banks?', a: 'It had rained for six days.', w: ['The principal canceled recess.', 'The soccer field was too low.', 'Someone opened a dam.'], hint: 'Read the first sentence. What made the creek rise?', sol: 'Six days of rain made the creek rise "higher and higher" until it overflowed. Canceled recess is an EFFECT, not a cause.' },
            { k: 'Sequence', q: 'Which happened last?', a: 'The principal canceled outdoor recess.', w: ['The creek rose higher and higher.', 'The creek spilled over its banks.', 'Water covered the soccer field.'], hint: 'Use the time words: "for six days," "by Thursday," "on Friday morning."', sol: 'Rain → creek rises → creek overflows → field floods (by Thursday) → recess is canceled (Friday morning).' },
        ] },
        { p: 'Tomás thought the old man next door was grumpy because he never waved back. One day, Tomás saw him on his porch, running his fingers across the bumpy dots of a braille book. The man had not been ignoring anyone. He simply could not see the waves.', qs: [
            { k: 'Inference', q: 'Why didn\'t the neighbor wave back?', a: 'He could not see Tomás waving.', w: ['He was grumpy and did not like Tomás.', 'He was too busy reading.', 'He could not hear Tomás.'], hint: 'What kind of book was he reading? Who uses braille?', sol: 'Braille is read by touch by people who are blind or cannot see well. The last sentence confirms it: "He simply could not see the waves."' },
            { k: 'Theme', q: 'What lesson does Tomás learn?', a: 'Don\'t judge people before you understand them.', w: ['Always wave to your neighbors.', 'Reading is fun.', 'Old people are grumpy.'], hint: 'What did Tomás think at first? Was he right?', sol: 'Tomás judged the man as grumpy, but he was wrong once he understood. The last choice is the very mistake the story corrects.' },
        ] },
        { p: 'Butterflies and moths are both insects with scaly wings. Most butterflies fly during the day and rest with their wings folded up over their backs. Most moths fly at night and rest with their wings spread flat.', qs: [
            { k: 'Compare & contrast', q: 'How are butterflies and moths alike?', a: 'Both are insects with scaly wings.', w: ['Both fly mainly at night.', 'Both rest with their wings folded up.', 'Both rest with their wings spread flat.'], hint: 'Look for the word "both."', sol: 'The first sentence says they are "both insects with scaly wings." The other choices are true of only one of them.' },
            { k: 'Compare & contrast', q: 'How do most moths rest?', a: 'with their wings spread flat', w: ['with their wings folded up over their backs', 'with one wing open and one wing closed', 'while flapping their wings'], hint: 'Read the last sentence. Don\'t mix up the two insects!', sol: 'Moths "rest with their wings spread flat." Wings folded up is how butterflies rest.' },
        ] },
        { p: 'Our town\'s fireworks show lasted eight minutes this year, and half of the rockets fizzled out. For the price of the tickets, I expected far more. Next year, I am watching from my porch.', qs: [
            { k: 'Author\'s attitude', q: 'How does the author feel about the fireworks show?', a: 'disappointed', w: ['delighted', 'frightened', 'grateful'], hint: 'Look at "fizzled out" and "I expected far more."', sol: 'The author expected more for the price and plans to skip the tickets next year — clear disappointment.' },
            { k: 'Fact & opinion', q: '"The show lasted eight minutes this year." Is this a fact or an opinion?', fixed: FO, a: 'Fact', hint: 'Could you check it with a clock?', sol: 'The length of the show can be measured and checked, so it is a fact.' },
        ] },
        { p: 'Dmitri glanced at the clock: 2:58. Two more minutes until the bell, and then the weekend! His math book was already zipped into his backpack, and his jacket was on.', qs: [
            { k: 'Inference', q: 'How does Dmitri most likely feel?', a: 'eager for school to end', w: ['sad that the weekend is coming', 'confused about his math homework', 'afraid of the bell'], hint: 'Why would someone pack up and put on a jacket before the bell?', sol: 'He is watching the clock, is already packed, and has his jacket on — he can\'t wait for the weekend.' },
            { k: 'Point of view', q: 'Is this paragraph told in first person or third person?', fixed: FT, a: 'Third person', hint: 'Does the narrator say I or my, or he and his?', sol: 'The narrator tells about Dmitri with <i>his</i> — there is no narrator "I."' },
        ] },
        { p: 'To make a paper airplane, fold a sheet of paper in half the long way, then unfold it. Next, fold the top corners down to the center line. Fold the new slanted edges to the center again. Finally, fold the plane in half and bend down the wings.', qs: [
            { k: 'Sequence', q: 'What should you do right after folding the top corners down to the center line?', a: 'Fold the new slanted edges to the center again.', w: ['Fold the paper in half the long way.', 'Bend down the wings.', 'Unfold the paper.'], hint: 'Find "top corners," then read the next sentence.', sol: 'The steps go: fold and unfold, fold the corners, fold the new edges, then fold in half and bend the wings.' },
            { k: 'Text structure', q: 'How is this paragraph organized?', a: 'steps in order', w: ['compare and contrast', 'problem and solution', 'cause and effect'], hint: 'Notice the signal words: then, next, finally.', sol: 'It gives directions one step at a time, using sequence words — steps in order.' },
        ] },
        { p: 'Wildfire smoke turned the sky orange over Pine Ridge on Tuesday. Officials closed the hiking trails and asked people to stay indoors. Schools held recess in their gyms.', qs: [
            { k: 'Cause & effect', q: 'Why did schools hold recess in their gyms?', a: 'Smoke from a wildfire made it unsafe to be outdoors.', w: ['It was raining.', 'The hiking trails were closed.', 'The gyms were brand-new.'], hint: 'What did officials ask people to do, and why?', sol: 'The smoke led officials to ask people to stay indoors, so recess moved inside. Closed trails were another effect of the smoke, not the cause.' },
            { k: 'Author\'s purpose', q: 'What is the author\'s main purpose?', fixed: IOF, a: 'To inform', hint: 'Is the author giving facts, trying to change your mind, or telling a funny story?', sol: 'The paragraph reports what happened, like a news story, without opinions — it informs.' },
        ] },
        { p: 'Hold the door for the person behind you. Say thank you to the bus driver. Pick up a piece of litter you didn\'t drop. Small kindnesses take only seconds, but they make a whole town a better place to live.', qs: [
            { k: 'Author\'s purpose', q: 'What is the author\'s main purpose?', fixed: IOF, a: 'To persuade', hint: 'What does the author want YOU to do?', sol: 'Every sentence tells readers what to do, and the last one gives a reason — the author is persuading.' },
            { k: 'Main idea', q: 'What is the main idea?', a: 'Small acts of kindness are worth doing because they make a town better.', w: ['Bus drivers work hard.', 'Litter is a big problem.', 'Doors should always be held open.'], hint: 'Read the last sentence. Do the first three sentences give examples of it?', sol: 'The first three sentences are examples; the last sentence states the main idea.' },
        ] },
        { p: 'The detective knelt and peered at the muddy footprints. They were small, with four round toe marks and no claw marks. "Our thief," she announced, "is the neighbor\'s cat." Behind her, the cat licked cream from its whiskers.', qs: [
            { k: 'Inference', q: 'Which clue in the LAST sentence shows the detective is right?', a: 'The cat is licking cream from its whiskers.', w: ['The footprints are muddy.', 'The detective knelt down.', 'The prints have four toe marks.'], hint: 'Read only the last sentence.', sol: 'Licking cream from its whiskers suggests the cat just ate the stolen cream. The other clues are not in the last sentence.' },
            { k: 'Vocabulary', q: 'What does <b>peered</b> mean?', a: 'looked closely', w: ['walked quickly', 'laughed loudly', 'pointed'], hint: 'The detective knelt down to do this to the footprints.', sol: 'A detective studying small footprints would look at them closely.' },
        ] },
        { p: 'At first, Rin hated her new glasses. She thought they made her look like an owl. Then she realized she could read the board without squinting and see every leaf on the trees. By Friday, she was choosing a frame color for her next pair.', qs: [
            { k: 'Character', q: 'How do Rin\'s feelings about her glasses change?', a: 'She goes from hating them to liking them.', w: ['She goes from liking them to hating them.', 'She hates them the whole time.', 'She never thinks about them.'], hint: 'Compare the first sentence with the last one.', sol: 'She "hated" them at first, but by Friday she was happily picking out a frame color for her next pair.' },
            { k: 'Figurative language', q: '"They made her look like an owl" is an example of —', a: 'a simile', w: ['a metaphor', 'hyperbole', 'personification'], hint: 'Look for the comparison word.', sol: 'It compares Rin to an owl using <i>like</i>, so it is a simile.' },
        ] },
        { p: 'Lightning is hotter than the surface of the sun. A single bolt can heat the air around it to about 50,000 degrees Fahrenheit. That sudden heat makes the air expand so fast that it creates a booming sound: thunder.', qs: [
            { k: 'Cause & effect', q: 'What causes thunder?', a: 'Air heated by lightning expands very fast.', w: ['Clouds bump into each other.', 'The sun heats the ground.', 'Rain hits the ground hard.'], hint: 'Read the last sentence.', sol: 'Lightning heats the air so suddenly that it expands fast and booms. The other choices are not in the paragraph (and the cloud idea is a myth).' },
            { k: 'Fact & opinion', q: '"Lightning is hotter than the surface of the sun." Is this a fact or an opinion?', fixed: FO, a: 'Fact', hint: 'Can temperatures be measured?', sol: 'Scientists can measure both temperatures, so this is a fact — even though it sounds amazing.' },
        ] },
        { p: 'Mia and her brother split the chores. Mia liked washing the dishes because she could listen to music. Her brother liked taking out the trash because it was over in two minutes. Neither of them liked folding laundry.', qs: [
            { k: 'Compare & contrast', q: 'What do Mia and her brother have in common?', a: 'Neither of them likes folding laundry.', w: ['Both like washing the dishes.', 'Both like taking out the trash.', 'Both listen to music while they work.'], hint: 'Look for the word "Neither."', sol: '"Neither of them liked folding laundry" is the one thing they share. The other choices are true of only one of them.' },
            { k: 'Detail', q: 'Why does Mia\'s brother like taking out the trash?', a: 'It is over in two minutes.', w: ['He can listen to music.', 'Mia asked him to.', 'He likes being outside.'], hint: 'Find the sentence about the brother.', sol: 'He liked it "because it was over in two minutes." Listening to music is Mia\'s reason.' },
        ] },
        { p: 'The kitchen smelled like cinnamon. A tray of rolls sat cooling on the counter, and someone had stuck a note on it: "Do NOT touch!" Next to the note, one roll had a single bite missing.', qs: [
            { k: 'Inference', q: 'What most likely happened?', a: 'Someone could not resist taking a bite of a roll.', w: ['The rolls were burned.', 'Nobody touched the rolls.', 'The rolls were bought at a store.'], hint: 'What is missing from one roll?', sol: 'A roll with "a single bite missing," right next to a "Do NOT touch!" note, shows someone sneaked a taste.' },
            { k: 'Inference', q: 'Why did someone leave the note?', a: 'to keep people from eating the rolls before they were ready', w: ['to say the rolls were for sale', 'to warn that the rolls were too salty', 'to ask someone to bake more rolls'], hint: 'The rolls were still "cooling." What did the note-writer want people NOT to do?', sol: '"Do NOT touch!" on cooling rolls means the baker wanted them left alone for now.' },
        ] },
        { p: 'Some people think video games are a waste of time. However, some studies suggest that certain games can improve problem-solving and hand-eye coordination. Of course, too much screen time can still cut into sleep and exercise.', qs: [
            { k: 'Author\'s attitude', q: 'Which best describes the author\'s point of view?', a: 'balanced — the author gives more than one side', w: ['strongly against video games', 'strongly in favor of video games', 'angry at people who play games'], hint: 'Does the author give only good points, only bad points, or both?', sol: 'The author mentions a criticism, a benefit, and a warning, without taking a strong side.' },
            { k: 'Text structure', q: 'Which word in the second sentence signals that the author is turning to the other side?', a: '"However"', w: ['"some"', '"certain"', '"improve"'], hint: 'Contrast words include but, however, and on the other hand.', sol: '"However" signals a contrast: after the complaint about games comes a point in their favor.' },
        ] },
    ];

    // ── Rewrite in third person: [first-person sentence, name, answer, other accepted answers] ──
    const REW = [
        ['I grabbed my umbrella and ran to the bus.', 'Maya (she)', 'Maya grabbed her umbrella and ran to the bus.'],
        ['I told my brother that I would help him with his homework.', 'Leo (he)', 'Leo told his brother that he would help him with his homework.'],
        ['I lost my mittens, so my mom bought me a new pair.', 'Ava (she)', 'Ava lost her mittens, so her mom bought her a new pair.'],
        ['I was proud of myself when I finished the race.', 'Sam (he)', 'Sam was proud of himself when he finished the race.'],
        ['My dog follows me everywhere I go.', 'Priya (she)', 'Priya\'s dog follows her everywhere she goes.'],
        ['I think my science project is the best one I have ever made.', 'Omar (he)', 'Omar thinks his science project is the best one he has ever made.'],
        ['I forgot my lunch, so I ate an apple from my backpack.', 'Jada (she)', 'Jada forgot her lunch, so she ate an apple from her backpack.'],
        ['I am learning to play the violin, and I practice every day.', 'Kai (he)', 'Kai is learning to play the violin, and he practices every day.'],
        ['I built a snow fort in my backyard with my cousins.', 'Nora (she)', 'Nora built a snow fort in her backyard with her cousins.'],
        ['I was nervous, but I raised my hand anyway.', 'Diego (he)', 'Diego was nervous, but he raised his hand anyway.'],
        ['I have two sisters, and they both borrow my clothes.', 'Mia (she)', 'Mia has two sisters, and they both borrow her clothes.'],
        ['I wrapped the gift myself and hid it under my bed.', 'Theo (he)', 'Theo wrapped the gift himself and hid it under his bed.'],
        ['I don\'t like spinach, but I eat it to make my grandma happy.', 'Zoe (she)', 'Zoe doesn\'t like spinach, but she eats it to make her grandma happy.', ['Zoe does not like spinach, but she eats it to make her grandma happy.']],
        ['I asked my teacher if I could read my poem to the class.', 'Ben (he)', 'Ben asked his teacher if he could read his poem to the class.'],
        ['I was so tired that I fell asleep on the couch.', 'Lily (she)', 'Lily was so tired that she fell asleep on the couch.'],
        ['I keep my favorite rocks in a box under my desk.', 'Jamal (he)', 'Jamal keeps his favorite rocks in a box under his desk.'],
        ['I go to the library every Saturday with my dad.', 'Hana (she)', 'Hana goes to the library every Saturday with her dad.'],
        ['I helped my neighbor carry her groceries up the stairs.', 'Ravi (he)', 'Ravi helped his neighbor carry her groceries up the stairs.'],
        ['I can\'t find my shoes, and I\'m already late!', 'Tess (she)', 'Tess can\'t find her shoes, and she\'s already late!', ['Tess can\'t find her shoes, and she is already late!', 'Tess cannot find her shoes, and she is already late!', 'Tess cannot find her shoes, and she\'s already late!']],
        ['I scored my first goal, and my team cheered for me.', 'Luis (he)', 'Luis scored his first goal, and his team cheered for him.'],
        ['I am saving my allowance to buy a telescope.', 'Amara (she)', 'Amara is saving her allowance to buy a telescope.'],
        ['I taught myself to juggle by watching videos.', 'Felix (he)', 'Felix taught himself to juggle by watching videos.'],
        ['I wish my summer vacation would never end.', 'Grace (she)', 'Grace wishes her summer vacation would never end.'],
        ['I feed my fish every morning before I leave for school.', 'Noah (he)', 'Noah feeds his fish every morning before he leaves for school.'],
        ['I wanted to win, but I was happy for my friend when he won.', 'Sofia (she)', 'Sofia wanted to win, but she was happy for her friend when he won.'],
        ['I fix my own bike when the chain falls off.', 'Ivy (she)', 'Ivy fixes her own bike when the chain falls off.'],
        ['I always carry my notebook in case I get a good idea.', 'Marcus (he)', 'Marcus always carries his notebook in case he gets a good idea.'],
        ['I had never seen snow until I moved to Minnesota.', 'Lucia (she)', 'Lucia had never seen snow until she moved to Minnesota.'],
        ['I brush my teeth before I read my comic books.', 'Andre (he)', 'Andre brushes his teeth before he reads his comic books.'],
        ['I wash my hands before I help my dad cook dinner.', 'Elena (she)', 'Elena washes her hands before she helps her dad cook dinner.'],
        ['I tripped on my shoelace and dropped my tray.', 'Owen (he)', 'Owen tripped on his shoelace and dropped his tray.'],
        ['My grandpa taught me how to whistle with two fingers.', 'Kenji (he)', 'Kenji\'s grandpa taught him how to whistle with two fingers.'],
        ['I am the tallest player on my team, so I play center.', 'Bella (she)', 'Bella is the tallest player on her team, so she plays center.'],
        ['I made myself a sandwich and sat on the porch.', 'Malik (he)', 'Malik made himself a sandwich and sat on the porch.'],
        ['I have a pet lizard, and I named him Spike.', 'Rosa (she)', 'Rosa has a pet lizard, and she named him Spike.'],
        ['I walk my neighbor\'s dog after school every day.', 'Caleb (he)', 'Caleb walks his neighbor\'s dog after school every day.'],
        ['My aunt sends me a postcard from every city she visits.', 'Nina (she)', 'Nina\'s aunt sends her a postcard from every city she visits.'],
        ['I was scared of the dark until I got my own flashlight.', 'Eli (he)', 'Eli was scared of the dark until he got his own flashlight.'],
        ['I do my homework at the kitchen table while my brother cooks.', 'Aisha (she)', 'Aisha does her homework at the kitchen table while her brother cooks.'],
        ['I won the art contest, and my painting hangs in the school hallway.', 'Hugo (he)', 'Hugo won the art contest, and his painting hangs in the school hallway.'],
        ['I haven\'t finished my book yet, but I love it so far.', 'Mei (she)', 'Mei hasn\'t finished her book yet, but she loves it so far.', ['Mei has not finished her book yet, but she loves it so far.']],
        ['I carry my little brother on my shoulders at the parade.', 'Jonah (he)', 'Jonah carries his little brother on his shoulders at the parade.'],
        ['I try to read one new book every week.', 'Clara (she)', 'Clara tries to read one new book every week.'],
        ['I watched the eclipse through my special glasses with my class.', 'Arjun (he)', 'Arjun watched the eclipse through his special glasses with his class.'],
        ['I\'m going to the dentist, so I can\'t come to practice today.', 'Lena (she)', 'Lena is going to the dentist, so she can\'t come to practice today.', ['Lena is going to the dentist, so she cannot come to practice today.', 'Lena\'s going to the dentist, so she can\'t come to practice today.', 'Lena\'s going to the dentist, so she cannot come to practice today.']],
        ['I fixed the broken fence by myself.', 'Marco (he)', 'Marco fixed the broken fence by himself.'],
        ['I miss my old friends, but I am making new ones at my new school.', 'Yuki (she)', 'Yuki misses her old friends, but she is making new ones at her new school.', ['Yuki misses her old friends, but she\'s making new ones at her new school.']],
        ['I always ask my coach for extra drills because I want to get better.', 'Tariq (he)', 'Tariq always asks his coach for extra drills because he wants to get better.'],
        ['I read my little brother a story every night, and he falls asleep before the end.', 'Freya (she)', 'Freya reads her little brother a story every night, and he falls asleep before the end.'],
        ['I go swimming at the lake whenever my cousins visit me.', 'Dante (he)', 'Dante goes swimming at the lake whenever his cousins visit him.'],
        ['I was born in Texas, but my family moved to Oregon when I was six.', 'Ruby (she)', 'Ruby was born in Texas, but her family moved to Oregon when she was six.'],
    ];
    /** Explain a rewrite by listing each word that changed (same word count), e.g. "I → Maya, my → her". */
    function rewriteWhy(from, to, name) {
        const a = from.split(/\s+/), b = to.split(/\s+/);
        const bare = w => w.replace(/[.,!?;:]+$/, '');
        if (a.length !== b.length) return `Use <b>${name}</b> for the first <i>I</i>, then the matching he/she, his/her and him/her words, and make each verb agree.`;
        const seen = new Set(), pairs = [];
        a.forEach((w, i) => {
            const p = `${bare(w)} → ${bare(b[i])}`;
            if (bare(w) !== bare(b[i]) && !seen.has(p)) { seen.add(p); pairs.push(p); }
        });
        const pron = /^(I|my|My|me|myself)$/;
        const verbsSame = pairs.every(p => pron.test(p.split(' → ')[0]));
        return `Change each first-person word${verbsSame ? '' : ' and make the verbs agree'}: ${pairs.join(', ')}.${verbsSame ? ' No verb needs to change here: each one already fits its new subject.' : ''}`;
    }

    // ── Retell from another point of view (open) ──
    const OTHER = [
        ['Jonah\'s little sister knocked over his tall block tower. Jonah yelled, and she started to cry.', 'the little sister', 'I just wanted to see how tall Jonah\'s tower was, so I reached up to touch the top. It wobbled and crashed, and Jonah yelled so loudly that I started to cry. I didn\'t mean to wreck it.'],
        ['The class hamster escaped during reading time. Twenty kids crawled under desks looking for him while Ms. Bell checked the closet.', 'the hamster', 'Someone forgot to latch my cage, so I squeezed out for an adventure. Suddenly twenty giant faces were peering under the desks at me! I hid behind the bookshelf until things calmed down.'],
        ['Mira\'s family moved to a new city. On the first day of school, a boy named Sam showed her where the lunchroom was.', 'Sam', 'I noticed a new girl standing in the hallway, looking lost. I remembered how scary my first day was, so I asked if she wanted me to show her the lunchroom. She looked so relieved when I said she could sit with us.'],
        ['The referee called a foul on Kevin. Kevin threw up his hands and argued, but the call stood.', 'the referee', 'I saw Kevin push the other player from behind, so I blew my whistle. He argued, but my job is to call what I see fairly. I kept the call.'],
        ['Grandpa taught Ana to ride a bike. She fell three times before she finally rolled all the way down the driveway.', 'Grandpa', 'I held the back of Ana\'s seat and ran beside her until my knees ached. Each time she fell, she got right back up. When she rolled all the way down the driveway by herself, I cheered louder than anyone.'],
        ['A squirrel stole a muffin from Lena\'s picnic blanket and raced up a tree.', 'the squirrel', 'I smelled something sweet on the blanket below my tree. When the girl looked away, I dashed down, grabbed the muffin, and ran straight up the trunk. It was the best breakfast I\'ve had all week.'],
        ['Dev forgot his lines in the school play. His friend Kim whispered them from behind the curtain.', 'Kim', 'I was waiting backstage when I saw Dev freeze in the middle of his big scene. I knew his lines because we had practiced together, so I leaned close to the curtain and whispered them. He kept going, and nobody in the audience noticed.'],
        ['During the storm, the power went out. Mom lit candles, and the family played cards until bedtime.', 'Mom', 'When the lights went out, I could hear the kids starting to panic, so I found the candles in the drawer. I suggested a card game to keep everyone calm. It turned into one of our best family nights.'],
        ['The new puppy chewed Dad\'s favorite slipper. Dad found it under the couch, full of holes.', 'the puppy', 'I found the softest, best-smelling toy in the whole house — it smelled just like my favorite person. I chewed it until it was perfect and hid it under the couch for later. Then the man found it and made a sad face.'],
        ['Rosa won the spelling bee. Her best friend Jen, who came in second, hugged her.', 'Jen', 'I really wanted to win, and for a second I felt disappointed when I missed my word. But when Rosa spelled the last word right, I was happy for her. I hugged her because she had studied so hard.'],
        ['The bus driver waited an extra minute while Tyler ran down the street, waving his arms.', 'the bus driver', 'I was about to close the doors when I saw a boy running down the street, waving like crazy. I know how it feels to be late, so I waited one more minute. He climbed on, out of breath, and thanked me.'],
        ['A lost tourist asked Maria for directions in Spanish. Maria, who speaks Spanish, walked her to the museum.', 'the tourist', 'I was lost and nobody seemed to understand my questions. Then a girl answered me in Spanish and even walked me all the way to the museum. I felt so grateful.'],
        ['Malik\'s team lost the championship game. On the bus home, Coach Ruiz told them she was proud of them.', 'Coach Ruiz', 'I watched my players give everything they had, even though we lost. On the bus, they all looked so sad. I told them how proud I was, because effort and teamwork matter more than one score.'],
        ['A baby bird fell from its nest. Two kids gently placed it back with a soft cloth while its mother watched from a branch.', 'the mother bird', 'My baby tumbled out of the nest, and I couldn\'t lift it back. Two huge creatures came near, and I was terrified. But they gently put my baby back, and I flew straight down to check on it.'],
        ['Owen was the last one picked for the kickball team. Then he kicked a home run.', 'the team captain', 'I picked Owen last because I had never seen him play. Then he kicked the ball over everyone\'s heads for a home run. Next time, I\'m picking him first.'],
        ['Ella\'s grandma visited from Korea and cooked dinner for the whole family.', 'Grandma', 'I flew all the way from Korea to see my family. I wanted to share the dishes I used to cook for Ella\'s father when he was little. Watching everyone ask for seconds made the long trip worth it.'],
        ['Noah\'s kite got stuck high in a tree. A neighbor brought a ladder and got it down for him.', 'the neighbor', 'I was raking leaves when I heard a boy groan. His red kite was tangled high in the oak tree, so I fetched my ladder and climbed up carefully. When I handed it to him, his grin made my whole afternoon.'],
        ['At the science fair, Lucy\'s volcano erupted too early and splashed the judge\'s shoes.', 'the judge', 'I leaned in to look at the volcano just as it fizzed over and soaked my shoes. The girl looked so horrified that I had to laugh. To be honest, it was the most exciting project I saw all day.'],
        ['A goldfish watched as Amir cleaned its tank and put in a new plastic castle.', 'the goldfish', 'A giant face peered into my water, and then a huge hand scooped out all the old gravel. I hid in the corner, worried. When the water cleared, there was a brand-new castle, and I swam through every window.'],
        ['Grace\'s little brother hid her diary and would not tell her where it was. She searched for an hour.', 'the little brother', 'I hid Grace\'s diary behind the cereal boxes just to see what she would do. At first it was funny watching her look under every cushion. But after an hour she looked really upset, and I started to wish I had never hidden it.'],
        ['A cafeteria worker gave Marcus an extra roll because he looked so hungry after gym class.', 'the cafeteria worker', 'A red-faced boy came through my line, looking starved after gym. I remembered how hungry my own kids get, so I slipped an extra roll onto his tray. His surprised "Thank you!" made me smile.'],
        ['A cat watched from the windowsill as the family packed boxes to move to a new house.', 'the cat', 'All day the humans put my favorite things into boxes while I watched from the windowsill, my tail twitching. Why was everything disappearing? I decided to sleep inside the biggest box so they could not leave without me.'],
        ['In the class election, Ben voted for his friend Ana instead of for himself. Ana won by one vote.', 'Ana', 'I was sure Ben would vote for himself, since he was running too. When the teacher announced that I had won by one vote, I couldn\'t believe it. Later Ben told me he had voted for me, and I felt lucky to have a friend like him.'],
        ['Firefighters rescued a kitten from a storm drain while a crowd of neighbors cheered.', 'the kitten', 'I was cold and wet, and the drain was too deep to climb out of. Then a big gloved hand reached down and lifted me into the light. People were cheering, but all I wanted was a warm towel.'],
        ['Isabel painted a picture of her grandfather\'s farm. He told her it was the best gift he had ever gotten.', 'the grandfather', 'When I unwrapped Isabel\'s painting, I saw the red barn and the cows I had cared for my whole life. My eyes filled with tears. I told her it was the best gift I had ever gotten, and I meant every word.'],
        ['Kofi, a new student, was nervous about speaking English in class. His classmate Lily helped him practice at recess.', 'Kofi', 'I knew a lot of English words, but I was afraid to say them out loud in class. At recess, a girl named Lily asked if I wanted to practice with her. She was so patient that by the end of the week, I raised my hand.'],
    ];

    // ── Which phrase shows the author's attitude? [paragraph, attitude, right phrase, three neutral phrases] ──
    const AEV = [
        ['The city marathon starts at 7 a.m. on Sunday. Runners will cover 26.2 miles through six neighborhoods. Watching thousands of ordinary people push themselves to the finish line is truly inspiring.', 'admiring', 'truly inspiring', ['starts at 7 a.m. on Sunday', '26.2 miles', 'through six neighborhoods']],
        ['The school added ten minutes to lunch this year. Lunch now runs from 11:30 to 12:10. The extra time is a welcome relief for students who used to gulp their food.', 'pleased', 'a welcome relief', ['added ten minutes', 'from 11:30 to 12:10', 'this year']],
        ['Since 2015, the factory has released water into Clear Creek. Fish counts have dropped by half. The once sparkling stream is now a sad, gray trickle.', 'upset', 'a sad, gray trickle', ['Since 2015', 'released water into Clear Creek', 'Fish counts have dropped by half']],
        ['The town fair will have a pie contest, pony rides, and a dunk tank. Admission is five dollars. The principal will sit in the dunk tank, and I can hardly wait.', 'excited', 'I can hardly wait', ['Admission is five dollars', 'a pie contest, pony rides', 'a dunk tank']],
        ['The new video game costs sixty dollars. It has twelve levels and takes about six hours to finish. That is a lot of money for a game you will beat in one afternoon.', 'unimpressed', 'a lot of money for a game you will beat in one afternoon', ['costs sixty dollars', 'has twelve levels', 'about six hours to finish']],
        ['Ms. Alvarez has taught at Pine Elementary for thirty years. She coaches the chess club and runs the school garden. Generations of students have been lucky to learn from her.', 'admiring', 'lucky to learn from her', ['for thirty years', 'coaches the chess club', 'runs the school garden']],
        ['The museum\'s dinosaur hall reopened on Monday. It now includes a full <i>Triceratops</i> skeleton. Sadly, the hands-on fossil dig that kids loved has been removed.', 'disappointed about one change', 'Sadly', ['reopened on Monday', 'a full <i>Triceratops</i> skeleton', 'dinosaur hall']],
        ['Our neighborhood pool closes on Labor Day. Lifeguards are on duty from noon to six. Lazy afternoons floating there are the very best part of summer.', 'fond', 'the very best part of summer', ['closes on Labor Day', 'from noon to six', 'Lifeguards are on duty']],
        ['The highway project will take three years and cost $40 million. Drivers will use detours on Oak Street. Frankly, the plan is a costly headache that nobody asked for.', 'annoyed', 'a costly headache that nobody asked for', ['three years', '$40 million', 'detours on Oak Street']],
        ['Monarch butterflies can travel up to 3,000 miles to Mexico each fall. Each one weighs less than a paper clip. It is astonishing that such fragile creatures can make the journey.', 'amazed', 'It is astonishing', ['up to 3,000 miles', 'to Mexico each fall', 'less than a paper clip']],
        ['The robotics team meets on Tuesdays and Thursdays. This year they built a robot that can stack cups. Watching them work together is a joy.', 'delighted', 'a joy', ['on Tuesdays and Thursdays', 'stack cups', 'This year']],
        ['The park has 14 picnic tables and two grills. Most of the tables are covered in graffiti. It is a shameful way to treat a public space.', 'disapproving', 'a shameful way to treat', ['14 picnic tables', 'two grills', 'Most of the tables']],
        ['The new phone has a larger screen and a faster chip. It costs $200 more than last year\'s model. I\'m not convinced the upgrade is worth it.', 'doubtful', 'I\'m not convinced', ['a larger screen', 'a faster chip', '$200 more']],
        ['Chef Rosa opened her bakery in 1998. She bakes 400 loaves of bread a day. Her cinnamon rolls are, quite simply, heavenly.', 'admiring', 'quite simply, heavenly', ['in 1998', '400 loaves of bread a day', 'opened her bakery']],
        ['The town voted to close the old pool. It was built in 1960 and needs major repairs. Many of us will miss the place where we learned to swim.', 'sad', 'Many of us will miss', ['voted to close', 'built in 1960', 'needs major repairs']],
        ['The documentary is ninety minutes long. It follows a family of elephants for one year. I laughed, I cried, and I would watch it again tomorrow.', 'enthusiastic', 'I would watch it again tomorrow', ['ninety minutes long', 'a family of elephants', 'for one year']],
        ['Our school\'s food drive collected 2,300 cans. Students in every grade took part. I have never been prouder of our school.', 'proud', 'I have never been prouder', ['2,300 cans', 'in every grade', 'food drive']],
        ['The movie theater raised ticket prices to $15. Popcorn now costs $9. At these prices, a family night out is nearly impossible.', 'frustrated', 'nearly impossible', ['to $15', 'costs $9', 'raised ticket prices']],
        ['Volunteers planted 500 trees along the river. The work took two weekends. Thanks to their hard work, families will enjoy the shade for generations.', 'grateful', 'Thanks to their hard work', ['500 trees', 'along the river', 'two weekends']],
        ['The storm dropped six inches of rain in two hours. Several roads flooded. I worry about what will happen if the old levee fails.', 'worried', 'I worry', ['six inches of rain', 'in two hours', 'Several roads flooded']],
        ['The comic book convention had 300 booths. Fans waited in line for hours. Where else can you see a dozen Spider-Men buying lemonade at one stand? I loved every silly minute.', 'amused', 'I loved every silly minute', ['300 booths', 'waited in line', 'for hours']],
        ['The city added bike lanes on Elm Street last spring. The lanes run for two miles. Riding there now feels safe and easy.', 'approving', 'feels safe and easy', ['last spring', 'two miles', 'on Elm Street']],
        ['The Amazon rainforest covers more than two million square miles. It is home to millions of kinds of living things. Every acre lost to logging is a tragedy for the planet.', 'alarmed', 'a tragedy for the planet', ['more than two million square miles', 'millions of kinds of living things', 'The Amazon rainforest']],
        ['The marching band practices at 6 a.m. Some members carry instruments that weigh up to 30 pounds. Their dedication is remarkable.', 'impressed', 'Their dedication is remarkable', ['at 6 a.m.', 'up to 30 pounds', 'The marching band practices']],
        ['The cafeteria now serves salads on Mondays. Each salad has lettuce, carrots, and beans. Unfortunately, the lettuce is usually brown and wilted.', 'disappointed', 'Unfortunately', ['on Mondays', 'lettuce, carrots, and beans', 'now serves']],
        ['The lighthouse was built in 1871. It is 110 feet tall. Standing at its top, with the wind roaring and the sea spread out like silver, I felt like the luckiest person alive.', 'thrilled', 'the luckiest person alive', ['built in 1871', '110 feet tall', 'Standing at its top']],
        ['Mount Everest is about 29,000 feet tall. Hundreds of climbers try to reach the top each year. It is heartbreaking that so many leave piles of trash on its slopes.', 'troubled', 'It is heartbreaking', ['about 29,000 feet', 'Hundreds of climbers', 'each year']],
        ['The bridge was finished in 1937. It is more than a mile long. Its graceful towers glowing in the sunset still take my breath away.', 'awed', 'still take my breath away', ['finished in 1937', 'more than a mile long', 'in the sunset']],
        ['Thousands of people visit the beach each summer. The town has placed 20 trash cans along the boardwalk. Thank goodness someone finally did something about the litter.', 'relieved', 'Thank goodness', ['Thousands of people', '20 trash cans', 'along the boardwalk']],
        ['The puppy class meets for six weeks and costs $90. Dogs learn to sit, stay, and come. Mine also learned to steal the trainer\'s shoelaces, which made the whole class laugh.', 'amused', 'which made the whole class laugh', ['meets for six weeks', 'costs $90', 'sit, stay, and come']],
        ['The new library opened on Main Street in June. It has 40,000 books and a maker space with 3-D printers. It is the best thing to happen to our town in years.', 'enthusiastic', 'the best thing to happen to our town in years', ['opened on Main Street in June', '40,000 books', 'a maker space with 3-D printers']],
        ['The school canceled the spring play. Rehearsals had run for six weeks, and the sets were already built. It is a shame that so much hard work will go unseen.', 'disappointed', 'It is a shame', ['canceled the spring play', 'for six weeks', 'the sets were already built']],
        ['A sea turtle lays about 100 eggs in each nest. The babies hatch after about two months. Watching the tiny turtles race toward the waves is an unforgettable sight.', 'amazed', 'an unforgettable sight', ['about 100 eggs', 'after about two months', 'in each nest']],
        ['The town plans to cut down twelve oak trees to widen Bay Road. The trees are more than a hundred years old. Destroying them to save drivers a few seconds is foolish.', 'critical', 'is foolish', ['twelve oak trees', 'to widen Bay Road', 'more than a hundred years old']],
        ['Our class hamster, Nugget, weighs four ounces. He runs about five miles a night on his wheel. Honestly, he is the hardest-working member of our class.', 'amused', 'the hardest-working member of our class', ['weighs four ounces', 'about five miles a night', 'on his wheel']],
        ['The water park opens at 10 a.m. and has eight slides. The tallest slide is 60 feet high. I am not sure I will ever be brave enough to try it.', 'nervous', 'I am not sure I will ever be brave enough', ['opens at 10 a.m.', 'eight slides', '60 feet high']],
        ['Our community garden has 30 plots. Neighbors grow beans, tomatoes, and sunflowers there. It warms my heart to see people of every age digging side by side.', 'happy', 'It warms my heart', ['30 plots', 'beans, tomatoes, and sunflowers', 'Our community garden']],
        ['The ferry ride to the island takes 45 minutes. Tickets cost $8. Sadly, the ferry will stop running after this summer.', 'sad', 'Sadly', ['takes 45 minutes', 'Tickets cost $8', 'after this summer']],
        ['The spelling bee lasted four hours and 23 rounds. The winner spelled <i>chrysanthemum</i> correctly. Her calm focus was incredible to watch.', 'impressed', 'incredible to watch', ['four hours', '23 rounds', 'spelled <i>chrysanthemum</i> correctly']],
        ['The factory will close next month. Three hundred workers will lose their jobs. My heart goes out to every family facing such a hard time.', 'sympathetic', 'My heart goes out to every family', ['next month', 'Three hundred workers', 'The factory will close']],
        ['The science museum added a planetarium. Shows run every hour and last 25 minutes. Lying back under that dome full of stars felt like floating in space.', 'awestruck', 'felt like floating in space', ['added a planetarium', 'every hour', 'last 25 minutes']],
        ['The bus company changed the schedule last week. The 7:15 bus now comes at 7:40. Thanks to this brilliant idea, half the students are now late for school.', 'sarcastic', 'Thanks to this brilliant idea', ['last week', 'The 7:15 bus', 'now comes at 7:40']],
        ['A ruby-throated hummingbird weighs about as much as a penny. Each spring, many fly about 500 miles across the Gulf of Mexico without stopping. Such tiny birds with such enormous courage leave me speechless.', 'amazed', 'leave me speechless', ['about as much as a penny', 'about 500 miles', 'across the Gulf of Mexico']],
        ['The town council meeting lasted five hours. Members argued about parking for most of that time. Not one decision was made, which is simply unacceptable.', 'frustrated', 'simply unacceptable', ['five hours', 'about parking', 'for most of that time']],
        ['Our neighbor, Mr. Bailey, is 84 years old. Every morning he walks two miles and waters the flowers in the park. What an example he sets for all of us.', 'admiring', 'What an example he sets', ['84 years old', 'two miles', 'waters the flowers']],
        ['The class trip to the farm is on Friday. Buses leave at 8:30. I can\'t wait to finally meet the goat everyone talks about.', 'excited', 'I can\'t wait', ['on Friday', 'leave at 8:30', 'The class trip to the farm']],
        ['A wildfire burned 2,000 acres near the canyon last week. Firefighters have it half contained. I fear for the families whose homes still lie in its path.', 'worried', 'I fear for the families', ['2,000 acres', 'last week', 'half contained']],
        ['The old train station was restored last year. Its clock tower is 90 feet tall. Walking through those grand halls feels like stepping back in time, and I love it.', 'delighted', 'and I love it', ['restored last year', '90 feet tall', 'Its clock tower']],
        ['The band\'s new uniforms cost $12,000. They arrived three weeks late. Still, seeing the band march in them at the parade made the wait completely worth it.', 'pleased', 'made the wait completely worth it', ['cost $12,000', 'three weeks late', 'at the parade']],
        ['The ice rink closes at 9 p.m. Skate rentals are $5. Gliding across the ice under the twinkling lights is pure magic.', 'delighted', 'pure magic', ['closes at 9 p.m.', 'Skate rentals are $5', 'across the ice']],
    ];

    const mixedItems = MIXED.flatMap(m => m.qs.map(x => ({ p: m.p, x })));

    LA.register({
        course: 'reading',
        id: 12,
        goals: [
            'Tell whether a story is told in <b>first person</b> or <b>third person</b> — and not get fooled by an "I" inside quotation marks.',
            'Tell <b>third person limited</b> (one character\'s thoughts) from <b>third person omniscient</b> (many characters\' thoughts).',
            'Name an <b>author\'s attitude</b> (admiring, worried, amused, sarcastic, neutral…) and point to the words that show it.',
            'Retell an event from a <b>different point of view</b>.',
            'Put <b>every reading skill</b> of this course together on mixed, test-style passages — and back up answers with evidence.',
        ],
        reminder: 'I/me/my/we OUTSIDE quotation marks = first person; he/she/they + names = third person. Limited = one character\'s thoughts; omniscient = many. Author\'s attitude: find the feeling words. On every question: look back, cross out wrong choices, prove it with the text.',
        tutorial: [
            {
                h: 'Who is telling the story?',
                html: `<p>Every story has a <b>narrator</b> — the voice telling it. The narrator is not always the author! The author is the
                    real person who wrote the book. The narrator can be a character inside the story, or a voice outside it.
                    <b>Point of view</b> means whose eyes we see the story through.</p>
                    <table><tr><th>Point of view</th><th>Who tells it?</th><th>Clue words (in the narration)</th><th>Example</th></tr>
                    <tr><td><b>First person</b></td><td>A character in the story, telling what happened to them</td><td>I, me, my, we, us, our</td><td><span class="hl1">I</span> grabbed <span class="hl1">my</span> skates and raced to the pond.</td></tr>
                    <tr><td><b>Third person</b></td><td>A narrator outside the story</td><td>he, she, they, him, her, their + characters\' names</td><td><span class="hl3">Kim</span> grabbed <span class="hl3">her</span> skates and raced to the pond.</td></tr></table>
                    <div class="la-key">Ask: <b>Is the narrator IN the story?</b> If the storyteller says "I" about themself, it is first person.
                    If the storyteller only talks ABOUT the characters, it is third person.</div>
                    <div class="la-tip"><b>Why it matters:</b> a first-person narrator can only tell what <i>they</i> see, think and know — and
                    they might not be fair! When Jonah says Priya is "showing off," that is his jealous view, not necessarily the truth.</div>
                    <div class="la-tip"><b>Good to know:</b> a first-person narrator is not always the main character. In <i>The Weather Prophet</i>,
                    the "I" is Leo's older sibling, telling a story that is really about Leo. Ask: <i>who is the "I"?</i> — and look for clues like
                    "my little brother" or a name.</div>`,
            },
            {
                h: 'The quotation-mark trap',
                html: `<p>The most common mistake: seeing the word <b>I</b> and shouting "first person!" Check <b>where</b> the I is.</p>
                    <div class="la-cols"><div><h4>Third person (a trap!)</h4><p>"<span class="hl2">I</span> can't find my glasses!" Grandma called. <span class="hl3">Ellie</span> giggled.</p>
                    <p>The I is <b>inside quotation marks</b> — Grandma is <i>talking</i>. The narrator says "Grandma called" and "Ellie giggled." → third person.</p></div>
                    <div><h4>First person</h4><p><span class="hl1">My</span> little sister thinks <span class="hl2">she</span> is the boss of the whole house.</p>
                    <p>"She" is the sister, but "<b>my</b>" is the narrator talking about their own family, outside any quotes. → first person.</p></div></div>
                    <div class="la-warn"><b>Common mistake:</b> Dialogue does not decide the point of view. Cover up everything inside
                    quotation marks, then look for I/me/my/we in what is left.</div>
                    <div class="la-rule">Cover the quotes → find the pronouns → I/we = first person; he/she/they only = third person.</div>`,
            },
            {
                h: 'Third person: limited or omniscient?',
                html: `<p>A third-person narrator can still tell what characters are thinking. The question is: <b>how many minds</b> can it see into?</p>
                    <table><tr><th>Kind</th><th>What the narrator knows</th><th>Example</th></tr>
                    <tr><td><b>Third person limited</b></td><td>The thoughts and feelings of <b>one</b> character. Everyone else is seen only from the outside (what they say and do).</td>
                    <td>Ava <span class="hl1">hoped no one would notice the stain</span>. Her friends chatted about the movie.</td></tr>
                    <tr><td><b>Third person omniscient</b> ("all-knowing")</td><td>The thoughts and feelings of <b>many</b> characters — sometimes things no character knows.</td>
                    <td>Ava <span class="hl1">hoped no one would notice the stain</span>. Her friend Jo <span class="hl4">noticed but decided not to say anything</span>.</td></tr></table>
                    <div class="la-tip"><b>Trick:</b> highlight every sentence that tells a private thought or feeling (<i>wondered, hoped, was sure,
                    worried, remembered, knew</i>). Then count whose thoughts they are: one character → limited; two or more → omniscient.</div>
                    <p>In <i>The Quiet Dog</i>, we learn what Zoe wants, what her dad secretly worries about, and what the old dog Biscuit has
                    learned not to hope for. Three minds → omniscient. In <i>The Bridge Builders</i>, we only hear Amir's thoughts; Dee just talks → limited.</p>`,
            },
            {
                h: 'Seeing it from another side',
                html: `<p>The same event can look completely different depending on who tells it. Changing the point of view changes
                    <b>what we know</b> and <b>how we feel</b>.</p>
                    <div class="la-cols"><div><h4>Jonah's view</h4><p>"My little sister knocked over my tower! I spent an hour on it, and she wrecked it in one second."</p></div>
                    <div><h4>The sister's view</h4><p>"I only wanted to touch the top of Jonah's amazing tower. It wobbled and fell, and he yelled at me. I didn't mean to!"</p></div></div>
                    <p>To retell from another point of view:</p>
                    <ol><li>Become that character: use <b>I, me, my</b> for them.</li>
                    <li>Keep the <b>same events</b> — don't change what happened.</li>
                    <li>Add what <b>that</b> character would see, want, think and feel.</li></ol>
                    <div class="la-warn"><b>Don't mix up</b> a character's opinion with the author's. In <i>The Missing Trophy</i>, Jasmine
                    is sure Dylan is guilty — but the story shows she is wrong.</div>`,
            },
            {
                h: 'The author\'s attitude (author\'s point of view)',
                html: `<p>Nonfiction writers have a point of view too: how they <b>feel</b> about their subject. They rarely say "I feel…" —
                    you find their attitude in their <b>word choice</b>.</p>
                    <table><tr><th>Positive</th><th>Negative</th><th>In between / other</th></tr>
                    <tr><td>admiring, enthusiastic, delighted, grateful, proud, amazed, fond</td>
                    <td>critical, disapproving, worried, frustrated, disappointed, doubtful</td>
                    <td>neutral (just facts), balanced (both sides), amused, sarcastic (says the opposite of what is meant), sympathetic</td></tr></table>
                    <div class="la-model">"Watching thousands of ordinary people push themselves to the finish line is <span class="hl1">truly inspiring</span>."
                    → admiring.<br>"The town spent a fortune on a fountain that worked for exactly three days. <span class="hl2">Bravo.</span>" → sarcastic.</div>
                    <div class="la-warn"><b>Watch out for extreme choices.</b> If the author gently points out a problem, the answer is
                    "concerned," not "furious" or "horrified." Pick the word the text actually supports. And a passage of plain facts
                    with no feeling words is <b>neutral</b>.</div>`,
            },
            {
                h: 'Putting it all together: your reading toolkit',
                html: `<p>This step is the capstone of the course. Test passages mix questions on <b>every</b> skill you have learned.
                    First figure out <b>which skill</b> a question is asking about — then use that skill's strategy.</p>
                    <table><tr><th>If the question says…</th><th>The skill</th><th>Your strategy</th></tr>
                    <tr><td>"mostly about," "main idea," "best title"</td><td>Main idea (Step 2)</td><td>Not too narrow, not too broad — covers every detail.</td></tr>
                    <tr><td>"In paragraph 3, the word ___ means"</td><td>Context clues & word parts (Step 3)</td><td>Read around the word; try each choice in its place.</td></tr>
                    <tr><td>"first," "right after," "last"</td><td>Sequence (Step 4)</td><td>Use time words and dates — told order may not be real order.</td></tr>
                    <tr><td>"Why…?", "as a result"</td><td>Cause & effect (Step 5)</td><td>Cause = why; effect = what happened. Don't flip them!</td></tr>
                    <tr><td>"alike," "different," "both," "unlike"</td><td>Compare & contrast (Step 6)</td><td>"Both" answers must be true of BOTH things.</td></tr>
                    <tr><td>"most likely," "you can tell," "conclude"</td><td>Inference (Step 7)</td><td>Clues + what you know. Always find the clue.</td></tr>
                    <tr><td>"describe ___," "the problem," "where/when"</td><td>Story elements (Step 8)</td><td>Traits come from what characters say and do.</td></tr>
                    <tr><td>"best summary," "lesson," "theme"</td><td>Summary & theme (Step 9)</td><td>Summary = whole text, short. Theme = a life lesson in a full sentence.</td></tr>
                    <tr><td>"wrote this to," "fact," "opinion"</td><td>Purpose, fact & opinion (Step 10)</td><td>PIE: persuade, inform, entertain. Facts can be proven.</td></tr>
                    <tr><td>"is an example of," "what does ___ mean"</td><td>Figurative language (Step 11)</td><td>Name the type, then say what it really means.</td></tr>
                    <tr><td>"who is telling," "the author feels"</td><td>Point of view (this step)</td><td>Cover the quotes; find the feeling words.</td></tr></table>`,
            },
            {
                h: 'Test strategy: cross out, then prove it',
                html: `<p>Wrong answer choices on reading tests are not random. They are built from the same few mistakes. Learn to spot them:</p>
                    <table><tr><th>Trap</th><th>What it looks like</th></tr>
                    <tr><td><b>Too narrow</b></td><td>A true detail, but only one small part ("Octopuses eat crabs").</td></tr>
                    <tr><td><b>Too broad</b></td><td>So general it could fit a hundred texts ("Animals are interesting").</td></tr>
                    <tr><td><b>Not in the text</b></td><td>Sounds reasonable, but the passage never says it.</td></tr>
                    <tr><td><b>Flipped</b></td><td>Cause and effect reversed, or two characters swapped.</td></tr>
                    <tr><td><b>Too extreme</b></td><td>"always," "never," "furious," "completely" when the text is milder.</td></tr></table>
                    <p>For written answers, use <b>RACE</b>:</p>
                    <ol><li><b>R</b>estate the question in your answer.</li><li><b>A</b>nswer it clearly.</li>
                    <li><b>C</b>ite evidence: a detail or quotation from the text ("In paragraph 4, …").</li>
                    <li><b>E</b>xplain how the evidence proves your answer.</li></ol>
                    <div class="la-key"><b>Checklist for every passage:</b> ① Read the questions first. ② Read the passage; notice the narrator and the
                    author's feeling words. ③ For each question, name the skill. ④ Look back — paragraph numbers help. ⑤ Cross out the traps.
                    ⑥ Prove your answer with the text.</div>`,
            },
        ],
        summary: [
            { topic: 'Narrator', points: ['First person: I/me/my/we in the narration', 'Third person: he/she/they + names', 'An "I" inside quotation marks does not count'] },
            { topic: 'Third person', points: ['Limited: one character\'s thoughts', 'Omniscient: many characters\' thoughts'] },
            { topic: 'Author\'s attitude', points: ['Find the feeling words (inspiring, shameful, Bravo…)', 'Facts only = neutral; both sides = balanced', 'Don\'t choose an extreme word the text doesn\'t support'] },
            { topic: 'Every question', points: ['Name the skill being tested', 'Cross out: too narrow, too broad, not in text, flipped, extreme', 'RACE: restate, answer, cite, explain'] },
        ],
        examples: [
            {
                title: 'First or third person?', q: 'Which point of view? <i>"I\'ll carry the cooler," said Marcus, lifting it with a grunt.</i>',
                steps: ['Cover the words inside quotation marks: <i>"…," said Marcus, lifting it with a grunt.</i>', 'What is left has no I, me, my or we — only <i>Marcus</i> and <i>it</i>.', 'The "I" belonged to Marcus speaking, not to the narrator.'],
                answer: '<b>Third person</b> — the narrator is outside the story.',
            },
            {
                title: 'Limited or omniscient?', q: '<i>Marcus hoped the storm would pass before the picnic. Grandma watched the dark clouds and quietly decided to move the food indoors, but she didn\'t want to spoil his hopes just yet.</i>',
                steps: ['No I/we in the narration, so it is third person.', 'Private thoughts: "Marcus hoped…" (Marcus\'s mind) and "quietly decided… didn\'t want to spoil his hopes" (Grandma\'s mind).', 'Two different minds → the narrator knows more than one character\'s thoughts. (If we only knew Marcus\'s hope and saw Grandma just <i>watching the clouds</i>, it would be limited.)'],
                answer: '<b>Third person omniscient</b>',
            },
            {
                title: 'The author\'s attitude', q: '"This summer, 900 kids signed up for the library\'s reading program. Seeing so many young readers racing to fill their sticker charts is simply wonderful." How does the author feel? (A) neutral (B) worried (C) delighted (D) furious',
                steps: ['Separate facts from feelings: "900 kids signed up" is a fact anyone could check.', 'Find the feeling words: <i>simply wonderful</i>, <i>racing to fill</i>. They are warm and positive.', 'Cross out (A): there ARE feeling words, so it is not neutral. Cross out (B) and (D): nothing worried or angry.'],
                answer: '<b>(C) Delighted</b>',
            },
            {
                title: 'Rewrite in third person', q: 'Rewrite in third person. Use <b>Lila</b>, then <b>she</b>: <i>I think my garden is the prettiest one I have ever planted.</i>',
                steps: ['Replace the first <i>I</i> with the name: <i>Lila think…</i>', 'Fix the verb so it agrees: <i>Lila thinks</i>. Later, <i>I have</i> → <i>she has</i>.', 'Change <i>my</i> → <i>her</i>. Keep every other word and the period.'],
                answer: '<b>Lila thinks her garden is the prettiest one she has ever planted.</b>',
            },
            {
                title: 'Name the skill, cross out the traps',
                passage: '<p class="np">Camels are built for the desert. Their humps store fat, which they can use for energy when food is scarce. Long eyelashes keep blowing sand out of their eyes, and wide, padded feet keep them from sinking into the sand.</p>',
                q: 'What is the main idea? (A) Camels have long eyelashes. (B) Animals live in many places. (C) A camel\'s body is well suited to desert life. (D) Camels store water in their humps.',
                steps: ['Name the skill: "main idea" → find the big point that covers every detail.', 'Cross out A: true, but too narrow (one detail). Cross out B: too broad.', 'Cross out D: not in the text — the humps store <i>fat</i>, not water. (This trap uses something many people wrongly believe.)', 'C covers the humps, the eyelashes and the feet.'],
                answer: '<b>(C)</b> A camel\'s body is well suited to desert life.',
            },
            {
                title: 'Retell from another point of view', q: 'Retell from the point of view of <b>the little brother</b>: <i>The night before Maya\'s poster was due, her little brother spilled blue paint on it. Maya cried, and then the two of them turned the spill into an ocean.</i>',
                steps: ['Become the little brother: use <b>I, me, my</b> for him, and <b>she</b> or <b>Maya</b> for his sister.', 'Keep the same events: the spill, Maya crying, the two of them fixing it together.', 'Add what HE saw, wanted, thought and felt: why was he near the poster? How did he feel when she cried?'],
                answer: '<i>I only wanted to help Maya paint her poster, but I knocked over the blue paint. When she started crying, I felt terrible. Then I said the spill looked like water, and we turned it into an ocean together.</i>',
            },
            {
                title: 'An evidence answer with RACE', q: 'In <i>The Missing Trophy</i>, how is Kai different from Jasmine? Use evidence.',
                steps: ['<b>R</b>estate: "Kai is different from Jasmine because…"', '<b>A</b>nswer: Jasmine blames Dylan right away, but Kai wants proof.', '<b>C</b>ite: Jasmine says, "I bet it was Dylan." Kai says, "Saying something isn\'t the same as doing it."', '<b>E</b>xplain: Kai checks the facts by asking Coach Rivera, so he is fairer than Jasmine.'],
                answer: 'Kai is different from Jasmine because she blames Dylan right away ("I bet it was Dylan"), but Kai says "Saying something isn\'t the same as doing it" and goes to find out the truth. This shows he is fair-minded.',
            },
        ],
        practice: [
            {
                id: 'first-third', name: 'First or third person?', level: 1,
                directions: 'Is each sentence told in first person or third person? Remember: an "I" inside quotation marks does not count. Circle the answer.',
                gen(rng) {
                    const [t, n, why] = rng.pick(POV1);
                    return {
                        q: t, ans: LA.mc(null, n === 1 ? FT[0] : FT[1], FT, { keepOrder: true, inline: true }),
                        hint: 'Cover anything inside quotation marks. Is there an I, me, my, we or our left in the narration?',
                        sol: why,
                    };
                },
            },
            {
                id: 'attitude-word', name: 'The author\'s attitude', level: 1,
                directions: 'Read what the author wrote. Circle the word that best describes the author\'s attitude.',
                gen(rng) {
                    const [t, right, wrong, why] = rng.pick(ATT);
                    return {
                        q: `<i>${t}</i><br>The author\'s attitude is —`, ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'Look for feeling words. If there are none, the author is just giving facts.',
                        sol: why,
                    };
                },
            },
            {
                id: 'skill-name', name: 'Name that skill', level: 1,
                directions: 'Each question comes from a reading test. Which reading skill is it testing? Circle the letter.',
                gen(rng) {
                    const [q, k, wr, clue] = rng.pick(SKILLQ);
                    return {
                        q: `Test question: "${q}"`, ans: LA.mc(rng, SK[k], wr.map(w => SK[w])),
                        hint: 'Find the key words in the question (why, alike, mostly about, means, first, lesson, feels…) and match them to a skill.',
                        sol: `The clue words "<i>${clue}</i>" point to <b>${SK[k]}</b> — ${SKWHY[k]}`,
                    };
                },
            },
            {
                id: 'fiction', name: 'Fiction & poetry: mixed review', level: 2, passage: true,
                directions: 'Read the story or poem. Then answer the questions. The skill each question tests is in (parentheses).',
                gen: passageGen(FICTION),
            },
            {
                id: 'nonfiction', name: 'Nonfiction: mixed review', level: 2, passage: true,
                directions: 'Read the nonfiction passage. Then answer the questions. Watch for the author\'s point of view.',
                gen: passageGen(NONFICTION),
            },
            {
                id: 'limited-omni', name: 'Limited or omniscient?', level: 2,
                directions: 'Which point of view is used? Circle first person, third person limited (one character\'s thoughts), or third person omniscient (more than one character\'s thoughts).',
                gen(rng) {
                    const [t, n, why] = rng.pick(POV3);
                    return {
                        q: `<i>${t}</i>`, ans: LA.mc(null, PV3[n - 1], PV3, { keepOrder: true, inline: true }),
                        hint: 'First check for I/we. If there is none, underline every private thought or feeling and count whose they are.',
                        sol: why,
                    };
                },
            },
            {
                id: 'mixed-review', name: 'Mixed skills: short paragraphs', level: 2,
                directions: 'Read each short paragraph and answer the question. The skill is in (parentheses).',
                gen(rng) {
                    const { p, x } = rng.pick(mixedItems);
                    const it = makeItem(rng, x);
                    return { ...it, topic: 'mx-' + MIXED.findIndex(m => m.p === p), q: `<div class="la-passage"><p class="np">${p}</p></div>${it.q}` };
                },
            },
            {
                id: 'attitude-evidence', name: 'Find the attitude words', level: 3,
                directions: 'Read the paragraph. Circle the phrase that best shows the author\'s attitude. (The other phrases are just facts.)',
                gen(rng) {
                    const [t, att, right, wrong] = rng.pick(AEV);
                    return {
                        q: `<i>${t}</i><br>Which phrase best shows the author\'s attitude (<b>${att}</b>)?`,
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Facts like numbers, dates and places do not show feelings. Find the words that judge or react.',
                        sol: `"${right}" is a judgment or reaction, so it shows the author is ${att}. The other phrases are facts (numbers, dates, places, events) that anyone could check.`,
                    };
                },
            },
            {
                id: 'rewrite-third', name: 'Rewrite in third person', level: 3,
                directions: 'Rewrite each sentence in third person. Use the name given instead of the first I (or the name + \'s instead of the first my), then use the pronoun given after that. Change the verbs so they agree, and keep the same punctuation.',
                gen(rng) {
                    const [s, who, right, more] = rng.pick(REW);
                    const [, name, pro] = who.match(/^(\S+) \((\w+)\)$/);
                    return {
                        q: `${s}<br><span style="font-size:0.92em">Use: <b>${name}</b>, then <b>${pro}</b></span>`, ans: LA.rewrite(right, [right, ...(more || [])]),
                        hint: 'I → the name, then he/she. my → his/her. me → him/her. myself → himself/herself. Check verbs: I go → she goes, I am → he is.',
                        sol: rewriteWhy(s, right, name),
                    };
                },
            },
            {
                id: 'other-view', name: 'Tell it from another point of view', level: 3,
                directions: 'Retell the event in 2–3 sentences from the point of view of the character named. Use I, me and my for that character.',
                gen(rng) {
                    const [s, who, sample] = rng.pick(OTHER);
                    return {
                        q: `<i>${s}</i><br>Retell this from the point of view of <b>${who}</b>.`,
                        ans: LA.open(sample, [`Uses I, me, my for ${who}`, 'Keeps the same events', `Tells what ${who} sees, thinks or feels`, 'Is 2–3 complete sentences'], { lines: 4 }),
                        hint: `Imagine you ARE ${who}. What did you see? What did you want? How did you feel?`,
                        sol: 'Any retelling works if it keeps the events and shows that character\'s thoughts and feelings in first person.',
                    };
                },
            },
        ],
        assignment: [['first-third', 5], ['attitude-word', 4], ['skill-name', 4], ['fiction', 1], ['nonfiction', 1], ['limited-omni', 3], ['mixed-review', 7], ['attitude-evidence', 4], ['rewrite-third', 4], ['other-view', 2]],
    });
})();
