/* Vocabulary · Step 11 · Idioms, Proverbs & Sayings (idioms learned as items, in families; proverbs; fixed pairs).
 * None of the idioms here is taught in reading 11 (figurative language); that lesson's idioms are left alone. */
(function () {
    'use strict';

    // ── Bank A: idioms ─────────────────────────────────────────────────────────
    // i: the idiom, with the "frozen" key word in [brackets]   m: meaning
    // lit / opp / x: wrong meanings (the literal picture, the opposite, a tempting near-miss)
    // why: the picture behind it   s: a natural sentence (idiom underlined, key word in [ ])
    // pm: plain words that can replace the underlined part of s   bad: a wrong word for "fix the broken idiom"
    // fit: a situation the idiom describes   fw: three idioms that do NOT fit it   mis: a sentence that misuses it
    const ID = [
        // Body
        { i: 'lend a [hand]', m: 'help', lit: 'give someone your hand to keep', opp: 'refuse to help', x: 'shake hands with someone',
            why: 'A helper uses their hands to work beside you, so lending a hand means helping.',
            s: 'Could you <u>lend me a [hand]</u> with these heavy grocery bags?', pm: 'help me', bad: 'foot',
            fit: 'Grandpa is carrying ten bags of soil to the garden all by himself.', fw: ['drag your feet', 'turn a blind eye', 'sit on the fence'],
            mis: 'Jada <u>lent a hand</u> by napping on the couch while her dad cleaned the whole garage.' },
        { i: 'have your [hands] full', m: 'be very busy', lit: 'be holding things in both hands', opp: 'have nothing to do', x: 'be good at making things',
            why: 'When both hands are full, you cannot pick up one more thing. When your day is full, you cannot take on one more job.',
            s: 'With new twin babies, Mrs. Ruiz really <u>has her [hands] full</u>.', pm: 'is very busy', bad: 'arms',
            fit: 'Coach Lee is running practice, fixing a broken net, and answering parents\' questions all at the same time.', fw: ['all thumbs', 'a couch potato', 'tongue-tied'],
            mis: 'Leo <u>had his hands full</u>, so he spent the whole empty afternoon lying in the hammock.' },
        { i: 'get out of [hand]', m: 'become hard to control', lit: 'fall out of someone\'s grip', opp: 'stay calm and under control', x: 'be handed to someone else',
            why: 'If you lose your grip, things slip out of your hand. A situation that gets out of hand slips out of anyone\'s control.',
            s: 'The pillow fight <u>got out of [hand]</u> when feathers covered the whole room.', pm: 'became wild and hard to stop', bad: 'arm',
            fit: 'The class party started with a few balloons, but soon kids were shrieking, running, and knocking over the snack table.', fw: ['in the nick of time', 'cool as a cucumber', 'learn by heart'],
            mis: 'The quiet reading hour <u>got out of hand</u>, so everyone read calmly until the bell.' },
        { i: 'keep your [chin] up', m: 'stay cheerful when things are hard', lit: 'hold your head so your chin points up', opp: 'give up hope', x: 'stand up straight and tall',
            why: 'Sad people often look down at the ground. Lifting your chin is the opposite of hanging your head.',
            s: '<u>Keep your [chin] up</u>, Sam. You\'ll do better on the next test.', pm: 'Stay hopeful', bad: 'nose',
            fit: 'Ana\'s soccer team has lost five games in a row, and she feels like quitting. Her big sister wants to cheer her on.', fw: ['see red', 'sit on the fence', 'jump the gun'] },
        { i: 'learn by [heart]', m: 'memorize', lit: 'study with your heart instead of your brain', opp: 'forget completely', x: 'learn to love something',
            why: 'Long ago, people believed the heart was where thinking and memory lived. Something learned "by heart" stays with you.',
            s: 'By Friday, Ines had <u>learned</u> all fifty state capitals <u>by [heart]</u>.', pm: 'memorized … completely', bad: 'head',
            fit: 'Kiri practiced his lines for the play so many times that he can say every one without looking at the script.', fw: ['slip your mind', 'in one ear and out the other', 'jump the gun'],
            mis: 'Pablo <u>learned the song by heart</u>, so he had to read every word off the paper.' },
        { i: 'keep your [fingers] crossed', m: 'hope for good luck', lit: 'twist your fingers into a knot', opp: 'expect bad luck', x: 'promise to tell the truth',
            why: 'Crossing your fingers is an old good-luck sign, so the phrase means hoping things go well.',
            s: 'I\'m <u>keeping my [fingers] crossed</u> that it won\'t rain on field day.', pm: 'hoping', bad: 'toes',
            fit: 'Tomorrow the art contest winners will be announced, and Rosa hopes with all her might that her painting wins.', fw: ['put your foot down', 'a wet blanket', 'sit on the fence'] },
        { i: 'all [thumbs]', m: 'clumsy with your hands', lit: 'having only thumbs', opp: 'very skillful with your hands', x: 'giving a thumbs-up to everything',
            why: 'Imagine tying your shoes if all your fingers were thumbs. You would fumble and drop things.',
            s: 'I\'m <u>all [thumbs]</u> today; I\'ve dropped my pencil five times.', pm: 'very clumsy', bad: 'fingers',
            fit: 'Every time Theo tries to thread the needle, he misses the hole and drops the needle on the floor.', fw: ['on your toes', 'the lion\'s share', 'a night owl'],
            mis: 'Mai is <u>all thumbs</u>, so she built a perfect tiny ship inside a bottle.' },
        { i: 'turn a blind [eye]', m: 'pretend not to notice', lit: 'close one eye', opp: 'watch very closely', x: 'make a funny face',
            why: 'An eye that cannot see notices nothing. Turning a blind eye means choosing not to see.',
            s: 'Grandma <u>turned a blind [eye]</u> to the crumbs on the couch because it was my birthday.', pm: 'pretended not to notice', bad: 'ear',
            fit: 'Dad saw the puppy chewing an old sock, but he acted as if he hadn\'t noticed.', fw: ['keep your eye on the ball', 'learn by heart', 'tickled pink'],
            mis: 'The lifeguard <u>turned a blind eye</u> and watched every swimmer very closely.' },
        { i: 'on the tip of my [tongue]', m: 'almost remembered, but not quite', lit: 'resting on the end of my tongue', opp: 'easy to remember right away', x: 'too spicy to eat',
            why: 'The word feels so close that it is almost out of your mouth, sitting right on the end of your tongue.',
            s: 'Her name is <u>on the tip of my [tongue]</u>. Is it Mara? Maya?', pm: 'almost in my memory', bad: 'nose',
            fit: 'Jin knows the name of the singer. He can almost say it, but it just won\'t come to him.', fw: ['make up your mind', 'a bird\'s-eye view', 'cool as a cucumber'] },
        { i: '[tongue]-tied', m: 'too shy or nervous to speak', lit: 'having a knot in your tongue', opp: 'talking easily and confidently', x: 'unable to taste food',
            why: 'If your tongue were tied in a knot, you could not get any words out.',
            s: 'When the famous author asked Leo a question, he got <u>[tongue]-tied</u> and just smiled.', pm: 'too nervous to speak', bad: 'mouth',
            fit: 'Priya practiced her speech all week, but when she faced the whole school, no words would come out.', fw: ['all thumbs', 'a night owl', 'the coast is clear'],
            mis: 'Ben was so <u>tongue-tied</u> that he talked for an hour without stopping.' },
        { i: 'head in the [clouds]', m: 'daydreaming and not paying attention', lit: 'very, very tall', opp: 'paying close attention', x: 'feeling very proud',
            why: 'Picture someone so lost in their thoughts that their head floats up among the clouds.',
            s: 'Zara had her <u>head in the [clouds]</u> and walked right past her own house.', pm: 'mind somewhere else', bad: 'stars',
            fit: 'During math, Omar stared out the window, imagining he was a pilot, and didn\'t hear the teacher call his name.', fw: ['on the ball', 'on your toes', 'see red'],
            mis: 'Kim had her <u>head in the clouds</u>, so she noticed every tiny detail of the lesson.' },
        { i: 'drag your [feet]', m: 'be slow on purpose because you don\'t want to do something', lit: 'scrape your shoes along the ground', opp: 'hurry to do something eagerly', x: 'feel tired after a long race',
            why: 'A kid who does not want to go somewhere walks slowly, scraping their shoes. The phrase means delaying on purpose.',
            s: 'Tomás <u>dragged his [feet]</u> about cleaning his room until it was almost bedtime.', pm: 'kept putting off', bad: 'toes',
            fit: 'Every time Mom says it is time to practice piano, Lucy suddenly needs a snack, a drink, and a different pencil.', fw: ['an eager beaver', 'on the dot', 'tickled pink'],
            mis: 'Eva was so excited about the trip that she <u>dragged her feet</u> and was ready an hour early.' },
        { i: 'put your [foot] down', m: 'firmly say no', lit: 'step onto the floor', opp: 'give in and say yes', x: 'stand very still',
            why: 'Picture someone stamping a foot to show, "That\'s final!"',
            s: 'When we asked for a fourth bowl of ice cream, Dad <u>put his [foot] down</u>.', pm: 'firmly said no', bad: 'shoe',
            fit: 'Ella\'s little brother keeps begging to stay up until midnight. Their mom says no, and this time she will not change her answer.', fw: ['turn a blind eye', 'sit on the fence', 'go bananas'],
            mis: 'Mom <u>put her foot down</u> and said, “Sure, stay up as late as you like!”' },
        { i: 'on your [toes]', m: 'alert and ready', lit: 'standing on the tips of your feet', opp: 'sleepy and not paying attention', x: 'sneaking around quietly',
            why: 'Players stand on their toes so they can move the instant something happens.',
            s: 'Surprise quizzes keep us <u>on our [toes]</u> in science class.', pm: 'alert and ready', bad: 'knees',
            fit: 'In dodgeball, Kai watches every player so he can jump aside the instant a ball flies his way.', fw: ['head in the clouds', 'a couch potato', 'tongue-tied'],
            mis: 'The sleepy guard was <u>on his toes</u>, so he missed everything that happened.' },
        { i: 'get on someone\'s [nerves]', m: 'annoy someone', lit: 'step on someone\'s body', opp: 'make someone feel calm and happy', x: 'make someone nervous before a test',
            why: 'Your nerves carry feelings through your body. Something that gets on your nerves keeps rubbing against them.',
            s: 'That squeaky door is starting to <u>get on my [nerves]</u>.', pm: 'annoy me', bad: 'bones',
            fit: 'Ava\'s little brother hums the same song over and over while she is trying to read.', fw: ['tickled pink', 'cool as a cucumber', 'learn by heart'] },
        { i: 'a long [face]', m: 'a sad, gloomy look', lit: 'a face that is very tall', opp: 'a big, happy grin', x: 'a surprised look',
            why: 'When people are sad, their mouth droops and their whole face seems to stretch downward.',
            s: 'Why the <u>long [face]</u>? Did your team lose?', pm: 'sad look', bad: 'nose',
            fit: 'After hearing the zoo trip was canceled, Mia slumped in her chair, frowning, with her eyes on the floor.', fw: ['tickled pink', 'an eager beaver', 'on the ball'],
            mis: 'Grinning from ear to ear, Luis wore <u>a long face</u> all through his birthday party.' },
        { i: 'slip your [mind]', m: 'be forgotten', lit: 'slide off a shelf', opp: 'be remembered easily', x: 'make you change your plans',
            why: 'An idea that slips is like a bar of soap sliding out of your hands: it slides right out of your memory.',
            s: 'Sorry I didn\'t call; it completely <u>slipped my [mind]</u>.', pm: 'was forgotten by me', bad: 'head',
            fit: 'Dev meant to bring his library book back, but when he got to school he realized he had not thought about it once.', fw: ['learn by heart', 'turn a blind eye', 'jump the gun'] },
        { i: 'make up your [mind]', m: 'decide', lit: 'build a new brain', opp: 'stay unsure', x: 'invent a story',
            why: 'Your mind is where you think. Making it up means putting your thoughts together into one choice.',
            s: 'I can\'t <u>make up my [mind]</u> between the blue bike and the red one.', pm: 'decide', bad: 'brain',
            fit: 'After thinking about it all week, Liam finally chose the guitar over the drums.', fw: ['sit on the fence', 'slip your mind', 'drag your feet'] },
        { i: 'in one ear and out the [other]', m: 'heard but not remembered', lit: 'passing straight through someone\'s head', opp: 'remembered carefully', x: 'too loud to hear',
            why: 'Picture words flying in one ear, through your head, and out the other side without stopping.',
            s: 'I told my brother to feed the fish, but it went <u>in one ear and out the [other]</u>.', pm: 'unheeded and forgotten', bad: 'nose',
            fit: 'Mr. Park reminded the class three times to bring their permission slips, but almost nobody remembered.', fw: ['learn by heart', 'on your toes', 'the lion\'s share'],
            mis: 'Ana listened so carefully that the directions went <u>in one ear and out the other</u>, and she followed every step.' },

        // Animals
        { i: 'a fish out of [water]', m: 'someone who feels out of place', lit: 'a fish that jumped out of a pond', opp: 'someone who feels right at home', x: 'someone who is very thirsty',
            why: 'A fish belongs in water. On land it flops around, uncomfortable and lost.',
            s: 'On her first day at the new school, Lin felt like <u>a fish out of [water]</u>.', pm: 'someone who didn\'t belong', bad: 'air',
            fit: 'Ray has always lived in the city. Now he is spending a week on a farm and has no idea how to feed the goats.', fw: ['an early bird', 'a bookworm', 'an eager beaver'],
            mis: 'Mila has swum on the team for six years and feels like <u>a fish out of water</u> at the pool, where she is happiest.' },
        { i: 'a bird\'s-eye [view]', m: 'a view from high above', lit: 'a close-up picture of a bird\'s eye', opp: 'a view from close to the ground', x: 'a quick look',
            why: 'Birds fly high, so they see the land spread out below them like a map.',
            s: 'From the top of the Ferris wheel, we had <u>a bird\'s-eye [view]</u> of the whole fair.', pm: 'a view from high above', bad: 'picture',
            fit: 'From the airplane window, Carmen could see the whole city laid out below like a tiny map.', fw: ['a needle in a haystack', 'out of the woods', 'miss the boat'] },
        { i: 'a wild goose [chase]', m: 'a hopeless search for something you won\'t find', lit: 'running after a goose', opp: 'a quick, easy find', x: 'a fun race',
            why: 'Wild geese fly away fast. Chasing one on foot gets you nowhere.',
            s: 'The fake treasure map led us on <u>a wild goose [chase]</u> all over the park.', pm: 'a useless search', bad: 'race',
            fit: 'The flyer said the free puppy show was at the library. The library sent Jay to the park, and the park sent him to the mall. There was no puppy show anywhere.', fw: ['the icing on the cake', 'a night owl', 'the lion\'s share'] },
        { i: 'the lion\'s [share]', m: 'the biggest part', lit: 'the food a lion eats', opp: 'the smallest part', x: 'something that belongs to a king',
            why: 'In an old fable, the lion takes most of the food because it is the strongest animal.',
            s: 'My brother ate <u>the lion\'s [share]</u> of the popcorn.', pm: 'most', bad: 'piece',
            fit: 'Out of twelve slices of pizza, Max ate eight, and the other four kids shared the rest.', fw: ['a wild goose chase', 'a white lie', 'the tip of the iceberg'] },
        { i: 'cry [wolf]', m: 'give a false alarm', lit: 'howl like a wolf', opp: 'warn people about real danger', x: 'cry very loudly',
            why: 'In an old fable, a shepherd boy shouts "Wolf!" as a joke so many times that nobody believes him when a real wolf comes.',
            s: 'If you <u>cry [wolf]</u> every time you have a sniffle, no one will believe you when you\'re really sick.', pm: 'pretend something is wrong', bad: 'bear',
            fit: 'Sami keeps yelling “Spider!” to scare his sister, even though there is never a spider.', fw: ['learn by heart', 'a head start', 'on the dot'],
            mis: 'When the smoke alarm really went off, Nora <u>cried wolf</u> and helped everyone get outside safely.' },
        { i: 'a wolf in sheep\'s [clothing]', m: 'someone harmful who looks harmless', lit: 'a wolf in a costume', opp: 'someone kind who looks scary', x: 'a very brave sheep',
            why: 'In the fable, a wolf hides under a sheep\'s skin so the flock will trust it.',
            s: 'The “free prize” website was <u>a wolf in sheep\'s [clothing]</u>; it tried to steal our passwords.', pm: 'something harmful pretending to be friendly', bad: 'pajamas',
            fit: 'The new kid smiled sweetly at the teacher, but as soon as she turned around, he started taking other kids\' snacks.', fw: ['an eager beaver', 'a bookworm', 'an early bird'] },
        { i: 'a night [owl]', m: 'someone who likes to stay up late', lit: 'a bird that hunts at night', opp: 'someone who goes to bed early', x: 'someone who is very wise',
            why: 'Owls are awake at night, so people who love staying up late are called night owls.',
            s: 'Aunt Jo is <u>a night [owl]</u>; she paints until two in the morning.', pm: 'someone who stays up late', bad: 'bat',
            fit: 'Every night, Ben reads under his blanket with a flashlight until long after midnight.', fw: ['an early bird', 'a couch potato', 'all thumbs'],
            mis: 'Grandpa is <u>a night owl</u>; he is always asleep by eight o\'clock.' },
        { i: 'an early [bird]', m: 'someone who gets up or arrives early', lit: 'a bird that sings at dawn', opp: 'someone who sleeps late', x: 'someone who eats breakfast',
            why: 'Many birds start singing at dawn, before most people are awake.',
            s: 'Grandpa is <u>an early [bird]</u>; he\'s up before the sun every day.', pm: 'someone who gets up early', bad: 'robin',
            fit: 'Every school day, Hana is waiting at the classroom door half an hour before anyone else arrives.', fw: ['a night owl', 'a couch potato', 'a wet blanket'] },
        { i: 'cat got your [tongue]?', m: 'Why are you so quiet?', lit: 'Did a cat take your tongue?', opp: 'Why are you talking so much?', x: 'Are you afraid of cats?',
            why: 'It is a playful way to ask why someone is not talking, as if a cat had run off with their tongue.',
            s: '“What\'s the matter? <u>Cat got your [tongue]?</u>” Grandma teased when I didn\'t answer.', pm: 'Why are you so quiet?', bad: 'nose',
            fit: 'Usually chatty, Nia just stares at her shoes when her aunt asks her about the school play.', fw: ['when pigs fly', 'a bull in a china shop', 'the coast is clear'] },
        { i: 'when pigs [fly]', m: 'never', lit: 'when pigs grow wings', opp: 'very soon', x: 'on a windy day',
            why: 'Pigs cannot fly, so something that will happen "when pigs fly" will never happen.',
            s: '“I\'ll eat broccoli for breakfast <u>when pigs [fly]</u>,” said Max.', pm: 'never', bad: 'swim',
            fit: 'Hana\'s brother says he will clean his room without being asked. Hana laughs, because she knows it will never happen.', fw: ['in the nick of time', 'on the dot', 'around the clock'] },
        { i: 'a bull in a china [shop]', m: 'a clumsy person in a place full of breakable things', lit: 'a farm animal loose in a store', opp: 'a careful, graceful person', x: 'an angry shopper',
            why: 'Picture a huge bull stomping between shelves of fragile plates. Crash!',
            s: 'Our big puppy was <u>a bull in a china [shop]</u> at Grandma\'s house, knocking over two vases.', pm: 'clumsy and breaking things', bad: 'store',
            fit: 'Tall, bouncy Marco squeezed through the crowded glass shop, bumping shelves and knocking over a crystal bowl.', fw: ['cool as a cucumber', 'a bookworm', 'a night owl'] },
        { i: 'an eager [beaver]', m: 'someone who works hard and is very keen', lit: 'a hungry beaver', opp: 'someone lazy who avoids work', x: 'someone who chews on pencils',
            why: 'Beavers work almost nonstop, building and repairing their dams.',
            s: 'Liam is <u>an eager [beaver]</u>; he finished his project a week early.', pm: 'a keen, hard worker', bad: 'bunny',
            fit: 'Rina volunteered to stay after school, sort the books, wash the paintbrushes, and water the class plants.', fw: ['a couch potato', 'a wet blanket', 'drag your feet'],
            mis: 'Jake is <u>an eager beaver</u>; he always does as little work as he possibly can.' },
        { i: 'a [book]worm', m: 'someone who loves to read', lit: 'a worm that eats paper', opp: 'someone who never reads', x: 'someone who writes books',
            why: 'Picture a worm living inside the pages of a book, never wanting to leave.',
            s: 'Juno is such <u>a [book]worm</u> that she reads at breakfast.', pm: 'a great reader',
            fit: 'Arlo has read every book in his classroom library and is now asking for more.', fw: ['a couch potato', 'a wet blanket', 'a night owl'] },
        { i: 'barking up the wrong [tree]', m: 'looking in the wrong place or blaming the wrong person', lit: 'a dog barking at a tree', opp: 'looking in exactly the right place', x: 'making too much noise',
            why: 'A hunting dog that thinks a raccoon is up one tree barks there, while the raccoon is in another.',
            s: 'If you think I ate your cookies, you\'re <u>barking up the wrong [tree]</u>; it was the dog!', pm: 'blaming the wrong person', bad: 'bush',
            fit: 'Kim is sure her brother hid her headphones, but they are actually in her own backpack.', fw: ['the icing on the cake', 'on the dot', 'an early bird'] },

        // Food
        { i: 'cool as a [cucumber]', m: 'very calm', lit: 'cold from the refrigerator', opp: 'very nervous', x: 'very stylish',
            why: 'The inside of a cucumber stays cool even on a hot day.',
            s: 'Even with the whole school watching, the goalie stayed <u>cool as a [cucumber]</u>.', pm: 'very calm', bad: 'pickle',
            fit: 'The power went out during the concert, but the conductor calmly told everyone to stay seated and kept the music going.', fw: ['go bananas', 'see red', 'tongue-tied'],
            mis: 'Shaking and sweating before his speech, Ty was <u>cool as a cucumber</u>.' },
        { i: 'go [bananas]', m: 'go wild with excitement or anger', lit: 'turn yellow', opp: 'stay calm and quiet', x: 'get very hungry',
            why: 'Picture excited monkeys leaping around a pile of bananas.',
            s: 'The crowd <u>went [bananas]</u> when the home team scored.', pm: 'went wild', bad: 'apples',
            fit: 'When the band walked on stage, the fans screamed, jumped, and waved their arms.', fw: ['cool as a cucumber', 'sit on the fence', 'in a nutshell'] },
        { i: 'in a [nutshell]', m: 'in a few words', lit: 'inside the shell of a nut', opp: 'with every single detail', x: 'in a safe place',
            why: 'A nutshell is tiny, so an idea put "in a nutshell" is squeezed into very few words.',
            s: '<u>In a [nutshell]</u>, the movie is about a robot who learns to paint.', pm: 'Briefly', bad: 'eggshell',
            fit: 'Ms. Choi asked Raj to tell the whole long story of his weekend in just one sentence.', fw: ['around the clock', 'a wild goose chase', 'a bird\'s-eye view'] },
        { i: 'a tough [nut] to crack', m: 'a hard problem or a person who is hard to figure out', lit: 'a nut with a hard shell', opp: 'an easy problem', x: 'a very strong person',
            why: 'Some nuts need a hammer to open. A hard problem takes the same kind of effort.',
            s: 'That last riddle was <u>a tough [nut] to crack</u>, but we solved it.', pm: 'very hard to solve', bad: 'egg',
            fit: 'The whole class worked on the brain-teaser for twenty minutes, and only one student finally figured it out.', fw: ['the icing on the cake', 'a couch potato', 'in a nutshell'] },
        { i: 'the icing on the [cake]', m: 'an extra good thing on top of something already good', lit: 'sugar frosting', opp: 'an extra bad thing', x: 'the most boring part',
            why: 'A cake is already good; icing makes it even better.',
            s: 'We won the game, and the pizza party afterward was <u>the icing on the [cake]</u>.', pm: 'an extra treat', bad: 'cookie',
            fit: 'Ana won the spelling bee, and then the principal said the winner would get to ride in the town parade, too.', fw: ['the tip of the iceberg', 'a wet blanket', 'back to square one'],
            mis: 'My bike got a flat tire, and then it started to rain, which was <u>the icing on the cake</u> of a perfect day.' },
        { i: 'a couch [potato]', m: 'someone who sits around watching TV a lot', lit: 'a potato left on a sofa', opp: 'someone who is always active', x: 'someone who loves to cook',
            why: 'A potato just sits there without moving, like someone parked on the couch all day.',
            s: 'Dad says I\'ll turn into <u>a couch [potato]</u> if I watch one more cartoon.', pm: 'someone who sits and watches TV all day', bad: 'tomato',
            fit: 'All summer, Uncle Ray sat on the sofa watching shows from breakfast until bedtime.', fw: ['an eager beaver', 'on your toes', 'an early bird'],
            mis: 'Gina is <u>a couch potato</u>; she runs, swims, and bikes every single day.' },
        { i: 'walk on [eggshells]', m: 'be very careful not to upset someone', lit: 'step on broken shells', opp: 'act without caring about others\' feelings', x: 'walk slowly in the kitchen',
            why: 'Eggshells crack at the lightest step, so you must move very, very carefully.',
            s: 'My sister was so grumpy that we all <u>walked on [eggshells]</u> around her.', pm: 'were very careful not to upset her', bad: 'peanuts',
            fit: 'Leo\'s friend gets upset easily about her drawings, so Leo chooses every word very carefully when he talks about them.', fw: ['go bananas', 'jump the gun', 'a long face'] },
        { i: 'put all your eggs in one [basket]', m: 'risk everything on one plan', lit: 'carry all your eggs in one basket', opp: 'have a backup plan', x: 'be careful with things that can break',
            why: 'If you drop that one basket, every single egg breaks.',
            s: 'Don\'t <u>put all your eggs in one [basket]</u>; apply to more than one summer camp.', pm: 'count on just one choice', bad: 'box',
            fit: 'Dina tried out only for the lead role in the play. When she didn\'t get it, she had no other part at all.', fw: ['the best of both worlds', 'in the nick of time', 'cool as a cucumber'] },
        { i: 'not my cup of [tea]', m: 'not something I enjoy', lit: 'a cup that belongs to someone else', opp: 'my favorite thing', x: 'too hot to drink',
            why: 'If you don\'t like a drink, it is not "your cup of tea." The phrase grew to mean anything you don\'t care for.',
            s: 'Scary movies are <u>not my cup of [tea]</u>; I prefer comedies.', pm: 'not something I like', bad: 'milk',
            fit: 'Everyone in Kai\'s family loves fishing, but Kai finds it boring and would rather read.', fw: ['the icing on the cake', 'on the ball', 'tickled pink'] },

        // Weather and nature
        { i: 'the tip of the [iceberg]', m: 'a small sign of a much bigger problem', lit: 'the top of a floating mountain of ice', opp: 'the whole problem', x: 'the coldest part',
            why: 'Most of an iceberg is hidden under the water. You see only its small top.',
            s: 'The leaky faucet was just <u>the tip of the [iceberg]</u>; the whole kitchen needed new pipes.', pm: 'a small part of a big problem', bad: 'glacier',
            fit: 'Mom found one sock under Jaden\'s bed. When she looked closer, there were twenty socks, three plates, and a moldy sandwich.', fw: ['the icing on the cake', 'in a nutshell', 'a head start'] },
        { i: 'on thin [ice]', m: 'in a risky spot, close to trouble', lit: 'standing on a frozen pond', opp: 'completely safe', x: 'very cold',
            why: 'Thin ice could crack at any moment, so being on it means danger is close.',
            s: 'After being late twice, Rafi was <u>on thin [ice]</u> with the coach.', pm: 'close to being in trouble', bad: 'snow',
            fit: 'Nell has forgotten her library book three weeks in a row. One more time, and she will lose her library card.', fw: ['out of the woods', 'tickled pink', 'the best of both worlds'] },
        { i: 'come rain or [shine]', m: 'no matter what happens', lit: 'only when the weather changes', opp: 'only if everything goes well', x: 'only in the summer',
            why: 'Rain or sunshine, it does not matter: it will happen anyway.',
            s: 'Coach Diaz will be at practice, <u>come rain or [shine]</u>.', pm: 'no matter what', bad: 'snow',
            fit: 'Mr. Gomez has walked his dog every morning for ten years, whether it\'s freezing, pouring, or boiling hot.', fw: ['once in a while', 'jump the gun', 'when pigs fly'] },
        { i: 'out of the [woods]', m: 'past the danger or the worst part', lit: 'walked out of a forest', opp: 'still in serious trouble', x: 'lost and confused',
            why: 'Long ago, forests were where travelers got lost. Once you were out of the woods, you were safe.',
            s: 'The vet says our puppy is <u>out of the [woods]</u> and will be fine.', pm: 'past the danger', bad: 'trees',
            fit: 'Grandpa was very sick last week, but the doctor says the worst is over and he will soon be home.', fw: ['on thin ice', 'the tip of the iceberg', 'a needle in a haystack'] },
        { i: 'the coast is [clear]', m: 'no one is watching, so it is safe to go ahead', lit: 'the beach is empty', opp: 'someone is watching', x: 'the weather is sunny',
            why: 'Sneaky sailors waited until no guard ships were near the shore, when "the coast was clear."',
            s: 'When Mom left the kitchen, my brother whispered, “<u>The coast is [clear]</u>. Let\'s hide her present!”', pm: 'No one is looking', bad: 'empty',
            fit: 'The twins peeked around the corner. Dad had gone upstairs, so they could finally sneak his birthday cake into the fridge.', fw: ['a long face', 'all thumbs', 'cry wolf'] },
        { i: 'turn over a new [leaf]', m: 'make a fresh start and change your behavior', lit: 'flip a leaf from a tree', opp: 'keep making the same mistakes', x: 'start a new hobby',
            why: 'A "leaf" is also a page in a book. Turning to a new, clean page means starting fresh.',
            s: 'After forgetting his homework all month, Jamal <u>turned over a new [leaf]</u> and started using a planner.', pm: 'changed his habits', bad: 'branch',
            fit: 'Ivy used to leave her bike in the rain every night. This year she has put it away in the garage every single day.', fw: ['back to square one', 'go bananas', 'a wild goose chase'] },
        { i: 'a needle in a [haystack]', m: 'something almost impossible to find', lit: 'a sewing needle lost in hay', opp: 'something easy to spot', x: 'something sharp and dangerous',
            why: 'A thin needle in a huge pile of hay is almost invisible.',
            s: 'Finding my earring on the beach was like looking for <u>a needle in a [haystack]</u>.', pm: 'something nearly impossible to find', bad: 'barn',
            fit: 'Luca dropped one tiny blue bead into a giant bucket full of thousands of beads of every color.', fw: ['a bird\'s-eye view', 'the lion\'s share', 'on the dot'] },
        { i: 'make a mountain out of a [molehill]', m: 'treat a small problem as if it were huge', lit: 'build a big pile of dirt', opp: 'treat a big problem as if it were tiny', x: 'work very hard on a project',
            why: 'A molehill is the little pile of dirt a mole pushes up. Turning it into a mountain makes it far bigger than it is.',
            s: 'It\'s only a tiny scratch on your shoe; don\'t <u>make a mountain out of a [molehill]</u>.', pm: 'act like it\'s a huge problem', bad: 'anthill',
            fit: 'Sid got one spelling word wrong and cried that his whole school year was ruined.', fw: ['cool as a cucumber', 'a blessing in disguise', 'on the ball'] },
        { i: 'miss the [boat]', m: 'be too late to get a chance', lit: 'arrive after a boat has left', opp: 'catch a chance just in time', x: 'feel seasick',
            why: 'If you get to the dock late, the boat sails without you, and so does your chance.',
            s: 'The tickets sold out in one hour, and we <u>missed the [boat]</u>.', pm: 'were too late', bad: 'canoe',
            fit: 'Ezra wanted to join the robotics club, but he waited too long, and all the spots were filled.', fw: ['in the nick of time', 'an early bird', 'on the dot'] },
        { i: 'out of the [blue]', m: 'suddenly, with no warning', lit: 'falling from the sky', opp: 'after a long warning', x: 'feeling sad',
            why: 'The "blue" is a clear sky. Something out of the blue is like lightning from a cloudless sky: totally unexpected.',
            s: '<u>Out of the [blue]</u>, my old friend from camp called me.', pm: 'Suddenly and unexpectedly', bad: 'green',
            fit: 'Lena was eating breakfast on an ordinary Tuesday when a letter arrived saying she had won a trip to the space center.', fw: ['on the dot', 'come rain or shine', 'back to the drawing board'] },

        // Colors
        { i: 'feeling [blue]', m: 'feeling sad', lit: 'turning blue from the cold', opp: 'feeling cheerful', x: 'feeling jealous',
            why: 'For hundreds of years, English speakers have linked the color blue with a sad, low mood.',
            s: 'Ana was <u>feeling [blue]</u> after her best friend moved away.', pm: 'sad', bad: 'purple',
            fit: 'Ever since his grandpa went home after the long visit, Tomas has been quiet and gloomy.', fw: ['tickled pink', 'green with envy', 'see red'],
            mis: 'Carla was <u>feeling blue</u>, so she laughed and danced all the way home.' },
        { i: 'see [red]', m: 'become very angry', lit: 'look at something red', opp: 'feel calm', x: 'feel embarrassed',
            why: 'When people are furious, their faces get red and hot, as if they were seeing everything in red.',
            s: 'When Leo saw that someone had scribbled on his drawing, he <u>saw [red]</u>.', pm: 'got furious', bad: 'pink',
            fit: 'When Kat found out her brother had read her secret diary, her face got hot and she stomped across the room.', fw: ['tickled pink', 'cool as a cucumber', 'feeling blue'] },
        { i: 'green with [envy]', m: 'very jealous', lit: 'painted green', opp: 'happy for someone', x: 'feeling sick',
            why: 'Long ago, people linked a greenish face with jealousy and sickness. Writers have used "green" for jealousy for hundreds of years.',
            s: 'When Kim got a new skateboard, her brother was <u>green with [envy]</u>.', pm: 'very jealous', bad: 'anger',
            fit: 'Ali\'s cousin got the exact video game Ali wanted, and Ali couldn\'t stop wishing it were his.', fw: ['tickled pink', 'feeling blue', 'caught red-handed'] },
        { i: 'caught [red]-handed', m: 'caught in the act of doing something wrong', lit: 'caught with paint on your hands', opp: 'never found out', x: 'catching a ball with bare hands',
            why: 'The saying first described someone caught with the evidence still on their hands.',
            s: 'The raccoon was <u>caught [red]-handed</u> with its paws in the trash can.', pm: 'caught in the act', bad: 'blue',
            fit: 'Mom walked into the kitchen just as Lola was reaching into the cookie jar before dinner.', fw: ['the coast is clear', 'green with envy', 'out of the woods'] },
        { i: 'tickled [pink]', m: 'very pleased', lit: 'tickled until your face turns pink', opp: 'very disappointed', x: 'very embarrassed',
            why: 'Someone laughing hard at being tickled turns pink with delight.',
            s: 'Grandma was <u>tickled [pink]</u> by the card we made for her.', pm: 'delighted', bad: 'purple',
            fit: 'When the class sang “Happy Birthday” to the bus driver, he beamed and said it was the nicest surprise ever.', fw: ['feeling blue', 'see red', 'a long face'],
            mis: 'Owen was <u>tickled pink</u> when his favorite toy broke.' },
        { i: 'a white [lie]', m: 'a small untrue thing said to be kind', lit: 'a lie written on white paper', opp: 'a lie told to hurt someone', x: 'a very scary story',
            why: 'White is often a sign of something harmless. A white lie is a tiny fib meant to protect someone\'s feelings.',
            s: 'Dad told <u>a white [lie]</u> when he said he loved my burnt toast.', pm: 'a kind fib', bad: 'joke',
            fit: 'Aunt May knitted Jo a scratchy orange sweater. Jo didn\'t really like it, but she said, “It\'s lovely!” to be kind.', fw: ['cry wolf', 'caught red-handed', 'read between the lines'] },
        { i: 'with flying [colors]', m: 'with great success', lit: 'while waving flags', opp: 'with a terrible result', x: 'with lots of paint',
            why: 'Ships coming home after a victory flew their flags, called "colors," high in the wind.',
            s: 'Mateo passed his swimming test <u>with flying [colors]</u>.', pm: 'easily and very well', bad: 'flags',
            fit: 'Nora studied hard for the big spelling test and got every single word right.', fw: ['back to square one', 'miss the boat', 'drop the ball'] },

        // Sports and games
        { i: 'the ball is in your [court]', m: 'it is your turn to act or decide', lit: 'a ball has landed on your side', opp: 'you have to wait for someone else', x: 'you won the game',
            why: 'In tennis, once the ball lands on your side, it\'s your job to hit it back.',
            s: 'I\'ve said I\'m sorry. Now <u>the ball is in your [court]</u>.', pm: 'it\'s your turn to decide', bad: 'yard',
            fit: 'Lia has offered to trade two stickers for Max\'s shiny one. Now Max has to decide whether to accept.', fw: ['the coast is clear', 'a white lie', 'out of the blue'] },
        { i: 'drop the [ball]', m: 'make a careless mistake by not doing your part', lit: 'let a ball fall', opp: 'do a job perfectly', x: 'quit a team',
            why: 'A player who drops the ball lets the whole team down.',
            s: 'I <u>dropped the [ball]</u> and forgot to bring the snacks for the party.', pm: 'made a mistake', bad: 'bat',
            fit: 'Jules was in charge of bringing the tent on the camping trip, but he left it in the garage.', fw: ['with flying colors', 'on the ball', 'an eager beaver'] },
        { i: 'on the [ball]', m: 'alert and quick to understand', lit: 'standing on a ball', opp: 'slow and confused', x: 'good at sports',
            why: 'A good player watches the ball every second and is ready to act fast.',
            s: 'Our new class helper is really <u>on the [ball]</u>; she spots problems before anyone else.', pm: 'sharp and alert', bad: 'bat',
            fit: 'The moment the fire drill started, Ruby grabbed the class list and lined everyone up before the teacher even asked.', fw: ['head in the clouds', 'all thumbs', 'drag your feet'] },
        { i: 'get the [ball] rolling', m: 'start something', lit: 'push a ball', opp: 'stop something', x: 'play outside',
            why: 'Once you give a ball a push, it keeps rolling on its own.',
            s: 'Let\'s <u>get the [ball] rolling</u> on our class mural.', pm: 'get started', bad: 'rock',
            fit: 'Nobody knew how to begin planning the class trip, so Pedro stood up and wrote the first idea on the board.', fw: ['sit on the fence', 'drop the ball', 'a wet blanket'] },
        { i: 'keep your eye on the [ball]', m: 'stay focused on what matters', lit: 'watch a ball', opp: 'get distracted', x: 'be greedy',
            why: 'Batters must watch the ball every second to hit it.',
            s: 'Don\'t worry about the noise outside; <u>keep your eye on the [ball]</u> and finish your test.', pm: 'stay focused', bad: 'bat',
            fit: 'With friends calling her to play, Esme reminds herself that her science project is due tomorrow and keeps working.', fw: ['head in the clouds', 'jump the gun', 'turn a blind eye'] },
        { i: 'back to square [one]', m: 'starting all over again', lit: 'back at the first square of a game', opp: 'finished at last', x: 'standing in a corner',
            why: 'In some board games, an unlucky move sends you back to the first square.',
            s: 'The glue didn\'t hold, so we were <u>back to square [one]</u> with our bridge.', pm: 'starting over', bad: 'two',
            fit: 'Jin\'s computer crashed before he saved his story, so he had to begin again with an empty page.', fw: ['the icing on the cake', 'with flying colors', 'out of the woods'] },
        { i: 'jump the [gun]', m: 'start something too soon', lit: 'leap over a toy', opp: 'wait for the right moment', x: 'get scared by a loud noise',
            why: 'Racers must wait for the starting signal. Starting before it is called jumping the gun.',
            s: 'Ezra <u>jumped the [gun]</u> and opened his present before the party started.', pm: 'acted too soon', bad: 'whistle',
            fit: 'Before the teacher finished reading the directions, Ava started the test and answered the questions the wrong way.', fw: ['in the nick of time', 'sleep on it', 'drag your feet'] },

        // Time and everyday life
        { i: 'around the [clock]', m: 'all day and all night', lit: 'in a circle around a clock', opp: 'only for a short time', x: 'exactly on time',
            why: 'The hands of a clock go all the way around, through every hour.',
            s: 'Doctors and nurses work <u>around the [clock]</u> at the hospital.', pm: 'day and night', bad: 'watch',
            fit: 'During the big snowstorm, the plow drivers cleared the roads all day and all night without stopping.', fw: ['on the dot', 'in the nick of time', 'out of the blue'] },
        { i: 'in the nick of [time]', m: 'just in time', lit: 'with a cut on a clock', opp: 'much too late', x: 'a long time ago',
            why: 'A nick is a tiny cut, so "the nick of time" is the tiniest sliver of time left.',
            s: 'We reached the bus stop <u>in the nick of [time]</u>, just as the doors were closing.', pm: 'just in time', bad: 'minute',
            fit: 'Ari caught the falling glass a second before it hit the floor.', fw: ['miss the boat', 'around the clock', 'jump the gun'] },
        { i: 'on the [dot]', m: 'exactly on time', lit: 'standing on a spot', opp: 'very late', x: 'in a big hurry',
            why: 'Picture the clock hand landing exactly on the dot for the hour.',
            s: 'The movie starts at seven <u>on the [dot]</u>, so don\'t be late.', pm: 'exactly', bad: 'point',
            fit: 'The tour starts at 9:00, not 9:01, so the guide closes the door the second the clock says nine.', fw: ['around the clock', 'out of the blue', 'when pigs fly'] },
        { i: 'a blessing in [disguise]', m: 'something that seems bad at first but turns out to be good', lit: 'a gift wearing a costume', opp: 'something that seems good but turns out bad', x: 'a secret present',
            why: 'The good thing is "dressed up" as a bad thing, so at first you don\'t recognize it.',
            s: 'Missing the bus was <u>a blessing in [disguise]</u>; on the walk home I saw a family of deer.', pm: 'a good thing that looked bad', bad: 'costume',
            fit: 'Rain canceled the picnic, so the family played board games at home and had the best afternoon of the summer.', fw: ['the tip of the iceberg', 'a wild goose chase', 'on thin ice'] },
        { i: 'back to the drawing [board]', m: 'time to plan again after a plan failed', lit: 'back to art class', opp: 'the plan worked perfectly', x: 'time to draw a picture',
            why: 'Builders and inventors sketch plans on a drawing board. When a plan fails, they go back to it.',
            s: 'Our paper boat sank, so it was <u>back to the drawing [board]</u>.', pm: 'time to make a new plan', bad: 'table',
            fit: 'The class\'s egg-drop box broke on the first try, so the team sat down to design a brand-new one.', fw: ['with flying colors', 'the icing on the cake', 'come rain or shine'] },
        { i: 'sit on the [fence]', m: 'not choose a side', lit: 'perch on a wooden rail', opp: 'quickly pick a side', x: 'wait outside',
            why: 'A fence divides two yards. Sitting on top of it means not stepping into either one.',
            s: 'Most kids voted for pizza or tacos, but Noah <u>sat on the [fence]</u>.', pm: 'didn\'t choose either', bad: 'wall',
            fit: 'Half the class wants a pet fish and half wants a hamster. When asked to vote, Mira says she can\'t pick.', fw: ['make up your mind', 'put your foot down', 'jump the gun'],
            mis: 'Ari <u>sat on the fence</u> and shouted his vote for the hamster right away.' },
        { i: 'read between the [lines]', m: 'figure out the hidden meaning', lit: 'read the empty spaces on a page', opp: 'understand only the exact words', x: 'read very fast',
            why: 'The words on the lines say one thing; the meaning "between" them is what the person doesn\'t say out loud.',
            s: 'Mom said my room was “interesting.” I <u>read between the [lines]</u> and cleaned it.', pm: 'understood what she really meant', bad: 'words',
            fit: 'When Pia asked if Sam liked her poem, he said, “Well, it\'s long.” Pia guessed he didn\'t like it much.', fw: ['learn by heart', 'out of the blue', 'cry wolf'] },
        { i: 'ring a [bell]', m: 'sound familiar', lit: 'make a bell ding', opp: 'sound completely new', x: 'tell everyone it\'s time to go',
            why: 'A familiar name "rings" in your memory the way a bell rings in your ears.',
            s: 'The name Harriet Tubman <u>rings a [bell]</u>; we read about her last year.', pm: 'sounds familiar', bad: 'whistle',
            fit: 'Tia hears a song on the radio. She can\'t name it, but she\'s sure she has heard it somewhere before.', fw: ['learn by heart', 'out of the woods', 'cool as a cucumber'] },
        { i: '[sleep] on it', m: 'wait until tomorrow to decide', lit: 'lie down on top of something', opp: 'decide right away', x: 'take a short nap',
            why: 'After a night\'s sleep, your mind is fresh and the choice often looks clearer.',
            s: 'Dad told me to <u>[sleep] on it</u> before choosing which camp to go to.', pm: 'wait a night', bad: 'nap',
            fit: 'Cora can\'t choose between two kittens at the shelter, so she decides to wait until tomorrow morning to pick.', fw: ['jump the gun', 'put your foot down', 'in the nick of time'] },
        { i: 'start from [scratch]', m: 'begin from the very beginning, with nothing ready-made', lit: 'begin by scratching an itch', opp: 'use something already made', x: 'start a race',
            why: 'Long ago, a race\'s starting line was a line scratched in the dirt. Starting "from scratch" meant from the very start.',
            s: 'Instead of using a box mix, Grandpa made the cake <u>from [scratch]</u>.', pm: 'with basic ingredients, from the beginning', bad: 'scraps',
            fit: 'Instead of buying a kit, Rafa cut the wood, hammered the nails, and painted his birdhouse all by himself.', fw: ['the icing on the cake', 'cut corners', 'in a nutshell'] },
        { i: 'easier said than [done]', m: 'harder to do than it sounds', lit: 'easy to say out loud', opp: 'easier to do than to talk about', x: 'not worth trying',
            why: 'Saying "I\'ll just fix it" takes a second; really doing it can take hours.',
            s: 'Keeping my baby brother quiet is <u>easier said than [done]</u>.', pm: 'harder than it sounds', bad: 'made',
            fit: 'Gabe told his friends he would simply teach his cat to sit. Three weeks later, the cat still ignores him.', fw: ['the icing on the cake', 'on the dot', 'a bird\'s-eye view'] },
        { i: 'the best of both [worlds]', m: 'the good parts of two different things at once', lit: 'two whole planets', opp: 'the worst parts of two things', x: 'a great vacation',
            why: 'Instead of choosing one "world," you get the best part of each.',
            s: 'Living between the beach and the mountains gives us <u>the best of both [worlds]</u>.', pm: 'the good things of both', bad: 'places',
            fit: 'Ken\'s new school has a big garden and a robotics lab, so he can do both of the things he loves.', fw: ['put all your eggs in one basket', 'back to square one', 'on thin ice'] },
        { i: 'a wet [blanket]', m: 'someone who spoils other people\'s fun', lit: 'a soggy cover for a bed', opp: 'someone who makes everything more fun', x: 'someone who cries a lot',
            why: 'People once threw a wet blanket over a fire to put it out. A wet blanket "puts out" the fun.',
            s: 'Don\'t be <u>a wet [blanket]</u>; come dance with us!', pm: 'someone who ruins the fun', bad: 'towel',
            fit: 'Everyone was excited about the snow fort until Gus kept complaining that it was too cold and the whole thing was dumb.', fw: ['an eager beaver', 'tickled pink', 'a bookworm'],
            mis: 'Everyone loves Ruby at parties because she\'s such <u>a wet blanket</u> and starts all the games.' },
        { i: 'through thick and [thin]', m: 'in good times and bad times', lit: 'through thick and thin bushes', opp: 'only when things are easy', x: 'whether big or small',
            why: 'Long ago, travelers went through thick woods and thin woods. A friend who goes through both stays with you everywhere.',
            s: 'My best friend has stuck by me <u>through thick and [thin]</u>.', pm: 'in good times and bad', bad: 'small',
            fit: 'Ever since kindergarten, Zoe and Pam have helped each other through moves, lost pets, and broken arms, and celebrated every birthday together.', fw: ['a wild goose chase', 'once in a while', 'on thin ice'] },
        { i: 'cut [corners]', m: 'do something the quick, careless way', lit: 'trim the edges of paper', opp: 'do something carefully and completely', x: 'take a shortcut across a park',
            why: 'Cutting across a corner saves a few steps, but you skip part of the path.',
            s: 'Don\'t <u>cut [corners]</u> on your science project; do every step.', pm: 'skip steps', bad: 'edges',
            fit: 'To finish fast, Liv skipped rinsing the paintbrushes and stuffed them in the jar still full of paint.', fw: ['start from scratch', 'on your toes', 'with flying colors'] },
        { i: 'spread your [wings]', m: 'try new things on your own', lit: 'open your arms wide', opp: 'stay safely with what you know', x: 'fly in an airplane',
            why: 'A young bird spreads its wings to leave the nest and fly for the first time.',
            s: 'At summer camp, Hiro <u>spread his [wings]</u> and tried rock climbing.', pm: 'tried new things', bad: 'arms',
            fit: 'This year Malia joined the chess club, tried out for the play, and took a pottery class, all for the very first time.', fw: ['a couch potato', 'sit on the fence', 'drag your feet'] },
        { i: 'go with the [flow]', m: 'relax and accept what happens', lit: 'float down a river', opp: 'fight against every change', x: 'go for a swim',
            why: 'A raft that drifts with the river\'s current has an easy ride.',
            s: 'When the picnic moved indoors, we just <u>went with the [flow]</u> and had fun anyway.', pm: 'relaxed and accepted it', bad: 'stream',
            fit: 'The museum was closed, so the family calmly walked to the park instead and had a great time.', fw: ['see red', 'make a mountain out of a molehill', 'put your foot down'] },
        { i: 'rock the [boat]', m: 'cause trouble by upsetting the way things are', lit: 'make a boat sway', opp: 'keep things calm and peaceful', x: 'go sailing',
            why: 'If one person rocks a small boat, everyone in it might tip over.',
            s: 'Everyone liked the plan, so Ty didn\'t want to <u>rock the [boat]</u> by complaining.', pm: 'cause trouble', bad: 'ship',
            fit: 'The team had finally agreed on a name. Kai didn\'t like it much, but he kept quiet so the arguing wouldn\'t start again.', fw: ['make up your mind', 'cut corners', 'jump the gun'] },
        { i: 'smell a [rat]', m: 'suspect that something is wrong or a trick', lit: 'notice a stinky animal', opp: 'trust completely', x: 'clean up a messy room',
            why: 'A cat smells a hidden rat before it sees it. You "smell" a trick before you can prove it.',
            s: 'When my brother offered to do my chores for free, I <u>smelled a [rat]</u>.', pm: 'suspected a trick', bad: 'mouse',
            fit: 'Ben\'s sister said, “Close your eyes and hold out your hand,” and giggled. Ben was sure she had a trick planned.', fw: ['cool as a cucumber', 'a white lie', 'on the dot'] },
        { i: 'clear the [air]', m: 'talk about a problem to end bad feelings', lit: 'open the windows to let smoke out', opp: 'keep a secret grudge', x: 'speak loudly',
            why: 'After a storm, the air feels fresh and clean. A good talk does the same after an argument.',
            s: 'After our argument, Maya and I talked it over to <u>clear the [air]</u>.', pm: 'end the bad feelings', bad: 'sky',
            fit: 'Ali and Jess hadn\'t spoken since their fight, so they sat down and honestly talked about what happened.', fw: ['rock the boat', 'sit on the fence', 'turn a blind eye'] },
        { i: 'on the right [track]', m: 'doing something the correct way, heading toward success', lit: 'riding on train rails', opp: 'going the wrong way', x: 'running very fast',
            why: 'A train on the right track will reach the right station.',
            s: 'Your answer isn\'t finished, but you\'re <u>on the right [track]</u>.', pm: 'doing it correctly so far', bad: 'rail',
            fit: 'Halfway through the math problem, Mr. Bell looked at Zoe\'s work and nodded: her first steps were correct.', fw: ['back to square one', 'barking up the wrong tree', 'miss the boat'] },
        { i: 'in the [dark]', m: 'not knowing about something', lit: 'with the lights off', opp: 'knowing all about it', x: 'feeling scared',
            why: 'In the dark you can\'t see what\'s around you, just as you can\'t "see" news nobody has told you.',
            s: 'Mom kept us <u>in the [dark]</u> about where we were going on vacation.', pm: 'from knowing', bad: 'night',
            fit: 'Everyone else knew about the surprise party, but nobody told the birthday girl anything.', fw: ['on the ball', 'a bird\'s-eye view', 'the coast is clear'] },
        { i: '[hands] down', m: 'easily, without any question', lit: 'with arms lowered', opp: 'just barely', x: 'giving up',
            why: 'A jockey so far ahead that he could drop his hands and stop urging his horse won "hands down."',
            s: 'Lola\'s pie was <u>[hands] down</u> the best one at the fair.', pm: 'easily', bad: 'arms',
            fit: 'Everyone agreed, without even needing to vote, that Ming\'s drawing was the best in the show.', fw: ['on thin ice', 'sit on the fence', 'by the skin of your teeth'] },
        { i: 'a head [start]', m: 'an early advantage', lit: 'starting with your head', opp: 'a late start', x: 'a quick idea',
            why: 'In a race, a runner given a head start begins ahead of the others.',
            s: 'Reading the chapter early gave Ana <u>a head [start]</u> on the project.', pm: 'an early advantage', bad: 'begin',
            fit: 'Ruben started training for the race two months before his friends did.', fw: ['miss the boat', 'back to square one', 'jump the gun'] },
        { i: 'catch someone\'s [eye]', m: 'get someone\'s attention', lit: 'grab someone\'s eyeball', opp: 'go unnoticed', x: 'wink at someone',
            why: 'Something that "catches" your eye pulls your eyes toward it.',
            s: 'The bright red kite <u>caught my [eye]</u> from across the park.', pm: 'got my attention', bad: 'nose',
            fit: 'Among all the gray rocks on the beach, a shiny purple shell made Dara stop and look.', fw: ['turn a blind eye', 'in the dark', 'out of the woods'] },
        { i: 'have a [ball]', m: 'have a great time', lit: 'own a ball', opp: 'have a miserable time', x: 'play soccer',
            why: 'A "ball" is also a big, fancy dance party, a place to have a wonderful time.',
            s: 'We <u>had a [ball]</u> at the roller rink.', pm: 'had a great time', bad: 'bat',
            fit: 'At the family reunion, the cousins played games, swam, and laughed all day long.', fw: ['a long face', 'feeling blue', 'on thin ice'] },
        { i: 'take [heart]', m: 'feel encouraged and keep going', lit: 'carry a heart', opp: 'give up hope', x: 'be very kind',
            why: 'Long ago, people thought courage lived in the heart. "Taking heart" means taking courage.',
            s: '<u>Take [heart]</u>: every great skater falls a hundred times.', pm: 'Be encouraged', bad: 'mind',
            fit: 'Ming fell three times learning to ride her bike. Her mom told her that everyone falls at first and she will get it.', fw: ['see red', 'a wet blanket', 'when pigs fly'] },
        { i: 'once in a [while]', m: 'sometimes, but not often', lit: 'once in a long word', opp: 'all the time', x: 'right away',
            why: 'A "while" is a stretch of time; something that happens once in a while happens once in each long stretch.',
            s: 'We eat at the noodle shop <u>once in a [while]</u>, usually on birthdays.', pm: 'sometimes', bad: 'week',
            fit: 'Most nights Dad cooks, but every few months the family gets take-out as a treat.', fw: ['around the clock', 'come rain or shine', 'on the dot'] },
    ];
    // Idioms that appear only as wrong choices in "fits" items (kept in the bank above): check they exist.
    const clean = s => s.replace(/\[|\]/g, '');
    const blankK = s => s.replace(/\[[^\]]+\]/g, LA.blank);
    const NAME = d => clean(d.i);
    const FIT = ID.filter(d => d.fit);
    const MIS = ID.filter(d => d.mis);
    const BAD = ID.filter(d => d.bad);
    const keyOf = d => (d.i.match(/\[([^\]]+)\]/) || [])[1];
    const sKey = d => (d.s.match(/\[([^\]]+)\]/) || [])[1];

    // ── Literal or idiom? [sentence, 'Literal' | 'Idiom', explanation] ──
    const LIT = [
        ['The sign warned skaters not to go out <u>on thin ice</u> near the middle of the pond.', 'Literal', 'The skaters could really fall through the ice. Here the words mean exactly what they say.'],
        ['After forgetting his homework three days in a row, Liam was <u>on thin ice</u> with Ms. Grant.', 'Idiom', 'There is no ice in a classroom. Liam is close to being in trouble.'],
        ['From the ship, the sailors could see only <u>the tip of the iceberg</u>; the rest was hidden underwater.', 'Literal', 'Sailors at sea really can see the top of an iceberg.'],
        ['The spilled juice was just <u>the tip of the iceberg</u>; the whole kitchen was a mess.', 'Idiom', 'No ice here: the juice was a small sign of a much bigger mess.'],
        ['After a two-hour hike, the scouts came <u>out of the woods</u> into a sunny meadow.', 'Literal', 'The scouts really walked out of a forest.'],
        ['Grandpa is still in the hospital, but the doctor says he is <u>out of the woods</u>.', 'Idiom', 'Grandpa is in a hospital, not a forest. He is past the danger.'],
        ['Ava <u>turned over a new leaf</u> on the bean plant and found a ladybug underneath.', 'Literal', 'She really flipped a young leaf on a plant.'],
        ['After a messy start to the year, Ben <u>turned over a new leaf</u> and kept his desk tidy.', 'Idiom', 'Ben didn\'t touch a leaf. He made a fresh start.'],
        ['We got to the dock five minutes late and <u>missed the boat</u> to the island.', 'Literal', 'There was a real boat at a real dock, and it left without them.'],
        ['Tryouts ended yesterday, so if you didn\'t sign up, you <u>missed the boat</u>.', 'Idiom', 'Tryouts have nothing to do with boats. It means you were too late for the chance.'],
        ['Farmer Ruth <u>put all the eggs in one basket</u> and carried them carefully to the kitchen.', 'Literal', 'A farmer really can carry eggs in a basket.'],
        ['Don\'t <u>put all your eggs in one basket</u>; apply to more than one camp.', 'Idiom', 'Camps have nothing to do with eggs. It means don\'t risk everything on one plan.'],
        ['At the traffic light, the driver <u>saw red</u> and stopped the car.', 'Literal', 'The driver really saw a red light.'],
        ['When Kai\'s brother broke his model plane, Kai <u>saw red</u>.', 'Idiom', 'Nothing red is in the story. Kai became very angry.'],
        ['Every morning at eight, the janitor <u>rings a bell</u> to start the school day.', 'Literal', 'There is a real bell, and it really rings.'],
        ['Your name <u>rings a bell</u>. Have we met before?', 'Idiom', 'No bell is ringing. The name sounds familiar.'],
        ['When Mom put the new blanket on my bed, the cat curled up to <u>sleep on it</u>.', 'Literal', 'The cat really slept on top of the blanket.'],
        ['You don\'t have to choose your science project tonight. <u>Sleep on it</u>.', 'Idiom', 'You can\'t lie on a choice. It means wait until tomorrow to decide.'],
        ['In the board game, Mia landed on the slide and had to go <u>back to square one</u>.', 'Literal', 'A board game really has a first square.'],
        ['Our block tower fell down, so we were <u>back to square one</u>.', 'Idiom', 'There are no squares in this story. They had to start over.'],
        ['When you\'re batting, <u>keep your eye on the ball</u> until it hits the bat.', 'Literal', 'A batter really must watch the ball.'],
        ['Stop worrying about the noise outside and <u>keep your eye on the ball</u>: finish your essay.', 'Idiom', 'There is no ball in an essay. It means stay focused.'],
        ['Give the bowling ball a gentle push to <u>get the ball rolling</u> down the lane.', 'Literal', 'A real ball is really rolling.'],
        ['Let\'s <u>get the ball rolling</u> on our class play by choosing the parts.', 'Idiom', 'A play has no ball. It means get started.'],
        ['At the circus, the seal balanced <u>on the ball</u> while the crowd cheered.', 'Literal', 'The seal was really on top of a ball.'],
        ['Our new goalie is really <u>on the ball</u>; she stops every shot.', 'Idiom', 'The goalie isn\'t standing on a ball. She is alert and quick.'],
        ['We found <u>a fish out of water</u> flopping on the dock, so we gently put it back in the lake.', 'Literal', 'A real fish was really out of the water.'],
        ['At the fancy dinner, Leo felt like <u>a fish out of water</u>.', 'Idiom', 'Leo is a boy, not a fish. He felt out of place.'],
        ['The dog was <u>barking up the wrong tree</u>; the squirrel had jumped into the next one.', 'Literal', 'A real dog was barking at a real tree.'],
        ['If you think I took your pencil, you\'re <u>barking up the wrong tree</u>.', 'Idiom', 'Nobody is barking. It means you are blaming the wrong person.'],
        ['The photographer said, “<u>Keep your chin up</u> so the light shines on your face.”', 'Literal', 'The photographer really wants your chin lifted for the picture.'],
        ['<u>Keep your chin up</u>, Mia. You\'ll make the team next year.', 'Idiom', 'This is about cheering up, not about where Mia holds her head.'],
        ['At the top of the misty mountain, the hikers had their <u>heads in the clouds</u>.', 'Literal', 'High on a mountain, people really can stand inside clouds.'],
        ['Omar has his <u>head in the clouds</u> and keeps forgetting his lunch.', 'Idiom', 'Omar is daydreaming, not standing in a cloud.'],
        ['To stop your scooter, <u>put your foot down</u> on the ground.', 'Literal', 'You really push your foot onto the ground to stop.'],
        ['When we begged for a fourth cookie, Mom <u>put her foot down</u>.', 'Idiom', 'Mom firmly said no. Her feet have nothing to do with it.'],
        ['Ballet dancers can spin <u>on their toes</u>.', 'Literal', 'Dancers really balance on the tips of their feet.'],
        ['The surprise quizzes keep us <u>on our toes</u>.', 'Idiom', 'Students sit at desks. The quizzes keep them alert.'],
        ['A horse has <u>a long face</u> and big, gentle eyes.', 'Literal', 'A horse\'s face really is long.'],
        ['Why <u>the long face</u>? Did you lose your library book?', 'Idiom', 'The speaker is asking why someone looks sad.'],
        ['<u>The icing on the cake</u> was pink and swirly.', 'Literal', 'This is real frosting on a real cake.'],
        ['We won the game, and the pizza party afterward was <u>the icing on the cake</u>.', 'Idiom', 'There is no cake. The party was an extra good thing.'],
        ['The walnut was <u>a tough nut to crack</u>, so we used a nutcracker.', 'Literal', 'A real walnut really was hard to open.'],
        ['That math puzzle was <u>a tough nut to crack</u>.', 'Idiom', 'A puzzle isn\'t a nut. It was a hard problem.'],
        ['After the picnic in the rain, we hung <u>a wet blanket</u> over the porch rail.', 'Literal', 'It is a real blanket, really soaked with rain.'],
        ['Don\'t be <u>a wet blanket</u>; come play the game with us!', 'Idiom', 'A person can\'t be a blanket. It means someone who spoils the fun.'],
        ['The second hand ticked <u>around the clock</u>.', 'Literal', 'The hand really moves around the clock face.'],
        ['The firefighters worked <u>around the clock</u> to put out the fire.', 'Idiom', 'They worked all day and all night.'],
        ['The ladybug landed right <u>on the dot</u> in the middle of the page.', 'Literal', 'There is a real dot, and the ladybug is on it.'],
        ['The bus arrives at 7:30 <u>on the dot</u>.', 'Idiom', 'It means exactly on time.'],
        ['“<u>Hands down</u>, please,” said the teacher. “Let me finish the question first.”', 'Literal', 'The teacher really wants the students to lower their hands.'],
        ['Grandma\'s soup is <u>hands down</u> the best soup I\'ve ever tasted.', 'Idiom', 'No hands are moving. It means easily, without question.'],
        ['Our cat likes to <u>sit on the fence</u> and watch the birds.', 'Literal', 'The cat really sits on top of a fence.'],
        ['Theo can\'t decide which team to cheer for, so he\'s <u>sitting on the fence</u>.', 'Idiom', 'There is no fence. Theo won\'t choose a side.'],
        ['We stopped paddling and let our raft <u>go with the flow</u> of the river.', 'Literal', 'The raft really floats along with the moving water.'],
        ['When our plans changed, we decided to <u>go with the flow</u>.', 'Idiom', 'No water here. They relaxed and accepted the change.'],
        ['The big waves began to <u>rock the boat</u>, so we sat down.', 'Literal', 'Real waves really made a boat sway.'],
        ['Everyone was happy with the plan, so Ella didn\'t want to <u>rock the boat</u>.', 'Idiom', 'There is no boat. Ella didn\'t want to cause trouble.'],
        ['Our barn cat can <u>smell a rat</u> hiding behind the hay bales.', 'Literal', 'A cat really can smell a rat.'],
        ['When my brother offered to do my chores for free, I <u>smelled a rat</u>.', 'Idiom', 'There is no rat. The speaker suspected a trick.'],
        ['Dad opened all the windows to <u>clear the air</u> after the toast burned.', 'Literal', 'He really let the smoky air out.'],
        ['After their argument, the two friends had a long talk to <u>clear the air</u>.', 'Idiom', 'They talked to end the bad feelings.'],
        ['After the repair, the train was back <u>on the right track</u>.', 'Literal', 'A real train runs on real rails.'],
        ['You haven\'t solved the puzzle yet, but you\'re <u>on the right track</u>.', 'Idiom', 'There is no track. It means you are doing it the correct way.'],
        ['When the power went out, we sat <u>in the dark</u> and told stories.', 'Literal', 'The lights were really off.'],
        ['Mom kept us <u>in the dark</u> about the surprise trip.', 'Idiom', 'The lights were on. It means they didn\'t know about the trip.'],
        ['The baby robin <u>spread its wings</u> and flew for the first time.', 'Literal', 'A real bird really opened its wings.'],
        ['In middle school, my sister wants to <u>spread her wings</u> and join new clubs.', 'Idiom', 'People don\'t have wings. It means trying new things.'],
        ['Please don\'t <u>drag your feet</u> on the floor; you\'ll scuff your new shoes.', 'Literal', 'The shoes are really scraping the floor.'],
        ['Sam <u>dragged his feet</u> about cleaning his room all weekend.', 'Idiom', 'Sam was putting the job off on purpose.'],
        ['Every player on the team <u>has a ball</u> to practice with.', 'Literal', 'Each player really owns or holds a ball.'],
        ['We <u>had a ball</u> at the beach party.', 'Idiom', 'It means they had a great time.'],
        ['The squirrel hid a tiny seed <u>in a nutshell</u> under the leaves.', 'Literal', 'A real seed was really inside a real shell.'],
        ['<u>In a nutshell</u>, the story is about a girl who saves her town.', 'Idiom', 'It means "in a few words."'],
    ];

    // ── Bank B: proverbs ───────────────────────────────────────────────────────
    // p: the proverb ([key] word)   m: the life lesson   lit: a literal-picture reading   x: a tempting wrong lesson
    // t: tags (two proverbs that share a tag could fit the same story, so they are never wrong choices for each other)
    // st: a short story that the proverb fits as its moral
    const PV = [
        { p: 'Actions speak louder than [words].', m: 'What you do shows more about you than what you say.', lit: 'Doing things makes more noise than talking.', x: 'You should always speak up loudly.', t: ['deeds'],
            st: 'Theo always said he would help clean up after art class. But every day, when the bell rang, he was first out the door. Mina never talked about helping. She just stayed and washed the brushes.' },
        { p: 'A stitch in time saves [nine].', m: 'Fix a small problem now, before it grows into a big one.', lit: 'Sewing quickly saves nine minutes.', x: 'Always be on time.', t: ['prevent', 'now'],
            st: 'Rosa noticed a tiny hole in her backpack. She meant to sew it but forgot. A week later, the hole was so big that her books fell out on the bus.' },
        { p: 'Don\'t judge a book by its [cover].', m: 'Don\'t decide what someone or something is like just from how it looks.', lit: 'Read the whole book before you buy it.', x: 'Books with plain covers are the best.', t: ['looks'],
            st: 'The new boy, Felix, wore old, patched clothes, and some kids didn\'t want to sit with him. Then Felix built the best robot in the science club and taught everyone how it worked.' },
        { p: 'The early bird catches the [worm].', m: 'People who start early get the best chances.', lit: 'Birds that wake up early find food.', x: 'Eating breakfast is important.', t: ['now'],
            st: 'The library put out fifty free planetarium tickets at nine o\'clock. Kai got there at a quarter to nine and got one. By nine-thirty, every ticket was gone.' },
        { p: 'Two heads are better than [one].', m: 'Two people working together can solve a problem better than one alone.', lit: 'An animal with two heads is stronger.', x: 'Being smart is better than being strong.', t: ['team'],
            st: 'Ana couldn\'t solve the last riddle in her puzzle book, and neither could her brother. When they worked on it together, Ana spotted a pattern and her brother found the missing clue.' },
        { p: 'Practice makes [perfect].', m: 'Doing something again and again is how you get really good at it.', lit: 'Practicing is a perfect way to have fun.', x: 'Only people who are already perfect should practice.', t: ['persist'],
            st: 'When Dev started juggling, he dropped the balls every few seconds. He practiced fifteen minutes every day. By the end of summer, he juggled five balls at the talent show.' },
        { p: 'Look before you [leap].', m: 'Think about what could happen before you act.', lit: 'Always look down before you jump over a puddle.', x: 'Watch what others do and copy them.', t: ['careful'],
            st: 'Jada was so excited that she signed up for four clubs without checking the schedule. Later she found out that three of them met at the same time on Tuesdays.' },
        { p: 'He who hesitates is [lost].', m: 'If you wait too long to decide, you may miss your chance.', lit: 'People who stop walking get lost.', x: 'It is always best to take your time.', t: ['now'],
            st: 'Owen wanted the last blue jersey at the team store, but he kept going back and forth between blue and green. While he was thinking, another kid bought the blue one.' },
        { p: 'Many hands make light [work].', m: 'When many people share a job, it becomes easy.', lit: 'People with many hands can lift heavy boxes.', x: 'Working with your hands is easy.', t: ['team'],
            st: 'Cleaning up the park looked like a job that would take all day. Then thirty neighbors showed up with rakes and bags, and they were finished before lunch.' },
        { p: 'Too many cooks spoil the [broth].', m: 'When too many people try to be in charge, the job gets messed up.', lit: 'Soup tastes bad if many cooks make it.', x: 'Cooking is too hard for most people.', t: ['toomany'],
            st: 'Five friends tried to plan one birthday party. Each one wanted a different theme, a different cake, and different games. In the end, the party was a confusing mess that nobody enjoyed.' },
        { p: 'Honesty is the best [policy].', m: 'Telling the truth is always the wisest choice.', lit: 'Honest people should write the rules.', x: 'Rules should always be short.', t: ['honest'],
            st: 'Lucas broke his neighbor\'s flowerpot with a soccer ball. He could have run away, but he knocked on her door and told her. She thanked him, and they replanted the flowers together.' },
        { p: 'Where there\'s a will, there\'s a [way].', m: 'If you want something badly enough, you will find a way to do it.', lit: 'Every road leads somewhere.', x: 'There is only one right way to do anything.', t: ['persist', 'invent'],
            st: 'Maya wanted a garden, but her apartment had no yard. She filled her windowsill and balcony with pots and grew tomatoes, herbs, and even strawberries.' },
        { p: 'Rome wasn\'t built in a [day].', m: 'Big, important things take time.', lit: 'Building a city takes many workers.', x: 'Old cities are the most beautiful.', t: ['persist', 'steady'],
            st: 'Leo wanted to read a 300-page book, but after the first night he had read only twenty pages. His dad reminded him that a chapter every night would get him to the end.' },
        { p: 'Birds of a feather flock [together].', m: 'People who are alike tend to spend time together.', lit: 'Birds with the same feathers fly in groups.', x: 'Friends should share everything.', t: ['alike'],
            st: 'At recess, the kids who love soccer always end up on the field together, and the kids who love drawing always end up at the picnic table with their sketchbooks.' },
        { p: 'A penny saved is a penny [earned].', m: 'Saving money is just as good as earning it.', lit: 'Pennies are the most important coins.', x: 'Spend your money before you lose it.', t: ['money'],
            st: 'Instead of buying a snack from the machine every day, Ines brought fruit from home. By the end of the month, she had saved enough for the book she wanted.' },
        { p: 'Haste makes [waste].', m: 'Rushing leads to mistakes.', lit: 'Fast cooks throw away a lot of food.', x: 'Never waste a single minute.', t: ['careful', 'steady'],
            st: 'Ravi raced through his math homework so he could go outside. He made so many careless mistakes that he had to do the whole page again.' },
        { p: 'Better safe than [sorry].', m: 'It is wiser to be careful than to risk trouble.', lit: 'A locked safe is better than an apology.', x: 'Always say you are sorry.', t: ['careful'],
            st: 'The sky looked a little gray, so Kim packed a raincoat for the field trip even though it was sunny when she left. In the afternoon a storm rolled in, and she stayed dry.' },
        { p: 'When in Rome, do as the Romans [do].', m: 'When you visit a new place, follow the customs of the people there.', lit: 'Visitors to Rome should eat Italian food.', x: 'Always do what your friends do.', t: ['customs'],
            st: 'At his friend\'s house, Sam noticed that everyone took off their shoes at the door. His own family doesn\'t do that, but Sam took his shoes off too.' },
        { p: 'Two wrongs don\'t make a [right].', m: 'Doing something bad back to someone who hurt you doesn\'t fix anything.', lit: 'Two wrong answers don\'t add up to a right one.', x: 'Everyone makes mistakes sometimes.', t: ['revenge'],
            st: 'Jonah\'s little sister scribbled on his homework. Jonah grabbed a marker to scribble on her drawing and get even. Then he stopped, put the marker down, and asked his mom for help.' },
        { p: 'The grass is always greener on the other side of the [fence].', m: 'What other people have often looks better than what you have, even when it isn\'t.', lit: 'Your neighbor\'s lawn gets more rain.', x: 'Take good care of your own garden.', t: ['envy'],
            st: 'Mia always wished she had a big family like her friend Lola. After one noisy weekend at Lola\'s, where she had to wait an hour for the bathroom, Mia was happy to go home.' },
        { p: 'Every cloud has a silver [lining].', m: 'There is something good in almost every bad situation.', lit: 'Clouds shine silver when the sun is behind them.', x: 'Bad weather never lasts long.', t: ['hope'],
            st: 'Ben broke his leg and couldn\'t play baseball all summer. Stuck at home, he started drawing comics, and now he wants to be an artist.' },
        { p: 'Don\'t bite the hand that [feeds] you.', m: 'Don\'t be unkind to the people who help you.', lit: 'Don\'t let a pet bite you when you feed it.', x: 'Don\'t eat with your hands.', t: ['grateful'],
            st: 'Aunt Rita drives Nico to soccer every week. One day Nico complained loudly that her car was old and ugly. His dad reminded him how much Aunt Rita does for him.' },
        { p: 'A friend in need is a friend [indeed].', m: 'A true friend helps you when you are in trouble.', lit: 'Friends need a lot of things.', x: 'You need as many friends as possible.', t: ['friend'],
            st: 'When Alma\'s family moved, almost everyone was too busy to help. But her friend Bea spent the whole Saturday carrying boxes up three flights of stairs.' },
        { p: 'If at first you don\'t succeed, try, try [again].', m: 'Don\'t give up after one failure; keep trying.', lit: 'Always do everything twice.', x: 'Some things are just too hard to do.', t: ['persist'],
            st: 'Rina\'s first paper airplane nose-dived. Her second spun in circles. She kept changing the wings, and her seventh plane flew all the way across the gym.' },
        { p: 'Easy come, easy [go].', m: 'Things you get without effort are often lost just as easily.', lit: 'It is easy to arrive and leave.', x: 'Easy jobs are the best jobs.', t: ['easy'],
            st: 'Max found five dollars on the sidewalk. He spent it on a toy that broke the same afternoon, but he just shrugged.' },
        { p: 'Out of sight, out of [mind].', m: 'People tend to forget things they don\'t see.', lit: 'Things you can\'t see aren\'t real.', x: 'Always keep your eyes open.', t: ['forget'],
            st: 'Lena put her new puzzle in the back of the closet. She forgot all about it until she found it a year later, still in its wrapper.' },
        { p: 'Absence makes the heart grow [fonder].', m: 'We often miss and love people more when they are away.', lit: 'Your heart grows when you are absent from school.', x: 'It is bad to miss school.', t: ['miss'],
            st: 'When Grandma went to visit her sister for a month, Eli missed her bedtime stories every night. When she came home, he hugged her for a long time.' },
        { p: 'You can lead a horse to water, but you can\'t make it [drink].', m: 'You can give someone a chance, but you can\'t force them to take it.', lit: 'Horses drink only when they are thirsty.', x: 'Animals need plenty of water.', t: ['force'],
            st: 'Ms. Lopez gave Tyler a list of great books, a library card, and a cozy reading corner. But Tyler still chose not to open a single book.' },
        { p: 'Let sleeping dogs [lie].', m: 'Don\'t stir up an old problem that has settled down.', lit: 'Never wake up a sleeping dog.', x: 'Dogs need lots of sleep.', t: ['old'],
            st: 'Nora and Kate argued last year about who won a race, but they have been good friends ever since. When Nora found an old photo of the finish line, her brother told her not to start the argument again.' },
        { p: 'All that glitters is not [gold].', m: 'Something that looks shiny and wonderful isn\'t always valuable.', lit: 'Some shiny metals are not gold.', x: 'Gold is the best metal of all.', t: ['looks'],
            st: 'The toy in the ad had flashing lights and looked amazing. When it arrived, it was made of thin plastic and broke on the first day.' },
        { p: 'The squeaky wheel gets the [grease].', m: 'People who speak up about a problem get attention.', lit: 'Squeaky wheels need oil.', x: 'Noisy children get into trouble.', t: ['speak'],
            st: 'The water fountain at school had been broken for weeks. Then Amara wrote a polite letter to the principal. Two days later, the fountain was fixed.' },
        { p: 'Slow and steady wins the [race].', m: 'Working carefully and steadily is better than rushing.', lit: 'Slow runners always win.', x: 'Racing is not worth it.', t: ['steady', 'persist'],
            st: 'Two classmates built model bridges. Jay rushed and glued his in one afternoon, and it collapsed. Pia worked a little each day, letting the glue dry, and her bridge held ten books.' },
        { p: 'A leopard can\'t change its [spots].', m: 'People\'s basic nature rarely changes.', lit: 'Leopards are born with spots.', x: 'Animals should not wear costumes.', t: ['nature'],
            st: 'Every year, Uncle Dan promises he will stop telling silly jokes at dinner. And every year, by dessert, he is telling the same silly jokes again.' },
        { p: 'One good turn deserves [another].', m: 'If someone is kind to you, be kind back.', lit: 'If you turn left once, turn left again.', x: 'Always take turns in games.', t: ['grateful'],
            st: 'Last week, Mr. Chen shoveled the snow off our sidewalk. Today, when Mr. Chen\'s car wouldn\'t start, my mom drove him to work.' },
        { p: 'Strike while the iron is [hot].', m: 'Act while you have a good chance.', lit: 'Blacksmiths hammer metal while it is hot.', x: 'Be careful around hot things.', t: ['now'],
            st: 'Grandpa was in a great mood after winning at checkers. Lily decided this was the perfect moment to ask if she could have a sleepover.' },
        { p: 'Necessity is the mother of [invention].', m: 'When people really need something, they find clever new ways to make it.', lit: 'Mothers invent many things.', x: 'Every invention is necessary.', t: ['invent'],
            st: 'On a camping trip, the family realized they had forgotten the plates. Dad cut a cereal box into flat squares and folded big leaves, and everyone ate on them.' },
        { p: 'The pen is mightier than the [sword].', m: 'Words and ideas can change the world more than force can.', lit: 'Pens are stronger than swords.', x: 'Writing is harder than fighting.', t: ['words', 'speak'],
            st: 'The town planned to cut down the old oak in the park. Marisol wrote a letter to the newspaper about why the tree mattered. So many readers agreed that the town saved the tree.' },
        { p: 'Nothing ventured, nothing [gained].', m: 'If you never take a chance, you will never win anything.', lit: 'Never go on an adventure.', x: 'Never try anything risky.', t: ['bold'],
            st: 'Hana was nervous to try out for the play because she had never acted before. She auditioned anyway and won a small part with two funny lines.' },
        { p: 'Opposites [attract].', m: 'People who are very different are often drawn to each other.', lit: 'Magnets always stick together.', x: 'People should argue more.', t: ['different'],
            st: 'Quiet Arjun loves reading and chess. Loud, bouncy Zoe loves sports and singing. Somehow, they have been best friends since first grade.' },
        { p: 'A watched pot never [boils].', m: 'When you keep waiting and watching for something, it seems to take forever.', lit: 'Pots boil faster when nobody is in the kitchen.', x: 'Always watch the stove when you cook.', t: ['wait'],
            st: 'Luis checked the mailbox every ten minutes, waiting for his birthday card from Grandma. The afternoon seemed to drag on forever.' },
        { p: 'Don\'t put off until tomorrow what you can do [today].', m: 'Do your jobs now instead of delaying them.', lit: 'Never wait for tomorrow to come.', x: 'Always finish your work early in the morning.', t: ['now', 'prevent'],
            st: 'Ella\'s book report was due Friday. Every day she said, “I\'ll start tomorrow.” On Thursday night, she was up late rushing to finish it.' },
        { p: 'Laughter is the best [medicine].', m: 'Laughing helps you feel better.', lit: 'Doctors should tell jokes instead of giving medicine.', x: 'You should never be serious.', t: ['laugh'],
            st: 'Theo felt grumpy after a hard day. Then his little sister put on a silly puppet show, and he laughed so hard that his bad mood melted away.' },
        { p: 'Knowledge is [power].', m: 'The more you know, the more you can do.', lit: 'Smart people are stronger.', x: 'Only teachers have power.', t: ['learn'],
            st: 'Pia had read all about bike repair, so on the class bike trip she was the only one who knew how to fix the flat tire.' },
        { p: 'There\'s no place like [home].', m: 'Home is the most comfortable place of all.', lit: 'Every house looks different.', x: 'You should never travel.', t: ['home'],
            st: 'After two weeks of exciting travel, Ben dropped his suitcase, flopped onto his own bed, and sighed happily.' },
        { p: 'Patience is a [virtue].', m: 'Being able to wait calmly is a good quality.', lit: 'Doctors\' patients are good people.', x: 'Always be the first in line.', t: ['wait', 'steady'],
            st: 'The class planted bean seeds. Some kids dug theirs up after two days to check on them. Lin waited, watered her seed every day, and her plant grew the tallest.' },
        { p: 'Variety is the spice of [life].', m: 'Trying different things makes life more interesting.', lit: 'Spicy food is the best food.', x: 'Always stick to what you like.', t: ['variety'],
            st: 'Ravi usually eats the same cereal every morning. This week he tried a different breakfast each day: pancakes, oatmeal, eggs, and rice porridge. It was his favorite week ever.' },
        { p: 'Practice what you [preach].', m: 'Do what you tell others to do.', lit: 'Practice your speeches before you give them.', x: 'Practice every single day.', t: ['deeds'],
            st: 'Dad always tells us to put our phones away at dinner, but tonight he texted through the whole meal. Mom laughed and reminded him of his own rule.' },
        { p: 'Waste not, want [not].', m: 'If you don\'t waste things, you won\'t run short later.', lit: 'Don\'t want anything.', x: 'Throw away anything you don\'t need.', t: ['money'],
            st: 'Grandma saves every button from old shirts in a jar. When Kai lost a button on his coat, Grandma had exactly the right one.' },
        { p: 'Money doesn\'t grow on [trees].', m: 'Money is hard to get, so don\'t waste it.', lit: 'You can\'t plant coins in a garden.', x: 'Trees are worth a lot of money.', t: ['money'],
            st: 'Zack asked for a new video game, then new sneakers, then a new bike, all in one week. His mom reminded him that she works hard for every dollar.' },
        { p: 'Great minds think [alike].', m: 'Clever people often come up with the same idea (said jokingly when two people have the same idea).', lit: 'Brains all look the same.', x: 'Never copy anyone\'s idea.', t: ['alike'],
            st: 'Aiden and Sara both showed up to the costume party dressed as pineapples. They laughed and took a picture together.' },
        { p: 'All\'s well that ends [well].', m: 'If things turn out fine in the end, the problems along the way don\'t matter much.', lit: 'Every well has a bottom.', x: 'Always finish what you start.', t: ['hope'],
            st: 'The car got a flat tire, the family took a wrong turn, and it rained. But they still reached the wedding on time and danced all night.' },
        { p: 'Fortune favors the [bold].', m: 'People who are brave enough to take chances often succeed.', lit: 'Rich people are brave.', x: 'Always play it safe.', t: ['bold'],
            st: 'Nobody had ever asked the famous scientist to visit their school. Ines wrote her a letter anyway, and the scientist said yes.' },
        { p: 'You can\'t have your cake and eat it [too].', m: 'You can\'t keep something and use it up at the same time; you must choose.', lit: 'Cake should be shared.', x: 'Don\'t eat too many sweets.', t: ['choose'],
            st: 'Mo wanted to spend his birthday money on a skateboard and also keep the money saved for camp. His mom said he would have to pick one.' },
        { p: 'Beauty is in the eye of the [beholder].', m: 'Different people find different things beautiful.', lit: 'Your eyes are beautiful.', x: 'Only pretty things matter.', t: ['taste'],
            st: 'Kai thinks his lumpy clay pot is ugly. His grandma thinks it is the most beautiful pot she has ever seen and keeps it on her shelf.' },
    ];
    const PVKEY = p => (p.p.match(/\[([^\]]+)\]/) || [])[1];
    const pClean = p => clean(p.p);
    const share = (a, b) => a.t.some(t => b.t.includes(t));
    // Proverbs that give opposite advice. Wrong choices avoid every listed tag.
    const OPP = [
        ['Look before you [leap].', 'He who hesitates is [lost].', ['careful', 'now', 'bold', 'steady', 'wait']],
        ['Many hands make light [work].', 'Too many cooks spoil the [broth].', ['team', 'toomany']],
        ['Out of sight, out of [mind].', 'Absence makes the heart grow [fonder].', ['forget', 'miss']],
        ['Better safe than [sorry].', 'Nothing ventured, nothing [gained].', ['careful', 'now', 'bold', 'steady', 'wait']],
        ['Birds of a feather flock [together].', 'Opposites [attract].', ['alike', 'different']],
        ['Better safe than [sorry].', 'Fortune favors the [bold].', ['careful', 'now', 'bold', 'steady', 'wait']],
    ].map(([a, b, avoid]) => [PV.find(x => x.p === a), PV.find(x => x.p === b), avoid]);
    const OPPQ = OPP.flatMap(([a, b, avoid]) => [[a, b, avoid], [b, a, avoid]]);

    // ── Fixed pairs: [first, second, sentence with {} where the pair goes, meaning] ──
    const PAIR = [
        ['safe', 'sound', 'After the storm, the lost kitten came home {}.', 'unhurt'],
        ['odds', 'ends', 'The junk drawer is full of {}: tape, keys, and old batteries.', 'small leftover things'],
        ['sick', 'tired', 'I\'m {} of tripping over your sneakers!', 'fed up with'],
        ['fair', 'square', 'We won the game {}, without any cheating.', 'honestly, by the rules'],
        ['more', 'less', 'The project is {} finished; it just needs a title.', 'almost'],
        ['sooner', 'later', '{}, the rain will stop.', 'one day, eventually'],
        ['now', 'then', 'We visit the lake every {}.', 'sometimes'],
        ['back', 'forth', 'The puppy ran {} along the fence.', 'one way, then the other'],
        ['ups', 'downs', 'Every team has its {}.', 'good times and bad times'],
        ['pros', 'cons', 'We listed the {} of getting a hamster.', 'the good points and the bad points'],
        ['rise', 'shine', '“{}!” called Dad. “Breakfast is ready!”', 'wake up and get up'],
        ['peace', 'quiet', 'Grandpa went out to the garden for some {}.', 'calm, with no noise'],
        ['short', 'sweet', 'Keep your thank-you speech {}.', 'brief and pleasant'],
        ['give', 'take', 'A good friendship needs some {}.', 'sharing and compromise'],
        ['far', 'wide', 'People came from {} to see the comet.', 'from many places'],
        ['tried', 'true', 'Grandma\'s {} pancake recipe never fails.', 'tested and reliable'],
        ['loud', 'clear', 'I hear you {}!', 'very clearly'],
        ['wear', 'tear', 'My old sneakers show a lot of {}.', 'damage from being used'],
        ['sink', 'swim', 'On the first day of the new job, it was {}.', 'succeed or fail on your own'],
        ['live', 'learn', 'I forgot sunscreen and got a sunburn. Oh well, {}!', 'learn from your mistakes'],
        ['first', 'foremost', '{}, be kind to each other.', 'most important of all'],
        ['high', 'low', 'We searched {} for the missing remote.', 'everywhere'],
        ['trial', 'error', 'We found the best paper airplane design by {}.', 'trying things until one works'],
        ['hit', 'miss', 'My little brother\'s aim is {}: sometimes he scores, sometimes he misses by a mile.', 'sometimes good, sometimes not'],
        ['neat', 'tidy', 'Please keep your desk {}.', 'clean and in order'],
        ['bread', 'butter', 'Fixing bikes is the little shop\'s {}.', 'the main way to earn money'],
        ['by', 'large', '{}, the field trip was a success.', 'mostly, on the whole'],
        ['heart', 'soul', 'She put her {} into the painting.', 'all her feeling and effort'],
        ['alive', 'kicking', 'Grandpa is ninety and still {}.', 'still healthy and lively'],
        ['bits', 'pieces', 'We heard only {} of the story through the wall.', 'small parts'],
        ['hustle', 'bustle', 'Mia loves the {} of the busy city.', 'busy, noisy activity'],
        ['once', 'for all', 'Let\'s settle this argument {}.', 'finally, for good'],
        ['tooth', 'nail', 'The two teams fought {} for the trophy.', 'as hard as possible'],
        ['little', 'little', '{}, the snowman melted in the sun.', 'slowly, a bit at a time'],
    ];
    const pairJoin = pr => pr[1] === 'for all' ? `${pr[0]} and for all` : pr[0] === 'little' ? 'little by little' : `${pr[0]} ${['more', 'hit', 'sink', 'sooner'].includes(pr[0]) ? 'or' : 'and'} ${pr[1]}`;

    // ── Key-word families: one word completes every idiom (s = also accept the plural) ──
    const FAM = [
        { w: 'hand', acc: ['hand', 'hands'], list: [['lend a [hand]', 'help'], ['have your [hands] full', 'be very busy'], ['get out of [hand]', 'become hard to control'], ['win [hands] down', 'win easily'], ['on the other [hand]', 'looking at it another way'], ['walk [hand] in [hand]', 'walk together, holding hands']] },
        { w: 'head', acc: ['head', 'heads'], list: [['have your [head] in the clouds', 'daydream'], ['a [head] start', 'an early advantage'], ['use your [head]', 'think carefully'], ['keep your [head]', 'stay calm'], ['laugh your [head] off', 'laugh very hard'], ['keep your [head] above water', 'just barely keep up']] },
        { w: 'eye', acc: ['eye', 'eyes'], list: [['turn a blind [eye]', 'pretend not to notice'], ['a bird\'s-[eye] view', 'a view from high above'], ['catch someone\'s [eye]', 'get someone\'s attention'], ['in the blink of an [eye]', 'very quickly'], ['an [eye]-opener', 'a surprise that teaches you something'], ['keep an [eye] out', 'watch for something']] },
        { w: 'heart', acc: ['heart', 'hearts'], list: [['learn by [heart]', 'memorize'], ['take [heart]', 'feel encouraged'], ['lose [heart]', 'become discouraged'], ['a change of [heart]', 'a change in how you feel'], ['a [heart]-to-[heart]', 'an honest talk'], ['cross my [heart]', 'I promise']] },
        { w: 'time', acc: ['time', 'times'], list: [['in the nick of [time]', 'just in time'], ['kill [time]', 'do something to pass the time while waiting'], ['behind the [times]', 'old-fashioned'], ['have the [time] of your life', 'have a wonderful time'], ['from [time] to [time]', 'sometimes'], ['[time] after [time]', 'again and again']] },
        { w: 'ball', acc: ['ball', 'balls'], list: [['on the [ball]', 'alert and quick'], ['drop the [ball]', 'make a careless mistake'], ['get the [ball] rolling', 'start something'], ['the [ball] is in your court', 'it\'s your turn to act'], ['have a [ball]', 'have a great time'], ['a whole new [ball] game', 'a completely new situation']] },
        { w: 'foot', acc: ['foot', 'feet'], list: [['put your [foot] down', 'firmly say no'], ['drag your [feet]', 'be slow on purpose'], ['get off on the wrong [foot]', 'start badly'], ['find your [feet]', 'get used to something new'], ['land on your [feet]', 'end up fine after trouble'], ['think on your [feet]', 'think quickly without time to plan']] },
        { w: 'tongue', acc: ['tongue', 'tongues'], list: [['[tongue]-tied', 'too shy to speak'], ['on the tip of my [tongue]', 'almost remembered'], ['cat got your [tongue]?', 'why are you so quiet?'], ['hold your [tongue]', 'keep quiet'], ['a slip of the [tongue]', 'a mistake in speaking'], ['a [tongue] twister', 'words that are hard to say fast']] },
        { w: 'mind', acc: ['mind', 'minds'], list: [['slip your [mind]', 'be forgotten'], ['make up your [mind]', 'decide'], ['change your [mind]', 'decide differently'], ['keep in [mind]', 'remember'], ['a load off my [mind]', 'a relief'], ['great [minds] think alike', 'clever people have the same ideas']] },
    ];

    // Saying → idiom or proverb (idioms that are already full sentences are left out: they confuse the sort).
    const IDP = ID.filter(d => !/^(the coast|the ball is|cat got|easier said)/.test(d.i));

    const L = (s) => `<i>${s}</i>`;

    LA.register({
        course: 'vocabulary',
        id: 11,
        goals: [
            'Know that an <b>idiom</b> is a phrase whose meaning you cannot get by adding up its words, and learn idioms whole, by <b>picture, then meaning</b>.',
            'Learn idioms in <b>families</b>: by picture (body, animals, food, weather, colors, sports) and by key word (<i>hand, head, eye, heart…</i>).',
            'Tell when a phrase is used <b>literally</b> and when it is an idiom, and keep idioms <b>frozen</b> (<i>lend a hand</i>, never <i>lend a foot</i>).',
            'Explain a <b>proverb</b> in three steps and choose the proverb that fits a story, including proverbs that give opposite advice.',
            'Complete <b>fixed pairs</b> like <i>safe and sound</i> and use idioms in the right situation.',
        ],
        reminder: 'Idiom = a phrase you learn whole: picture it, then find the meaning (lend a hand = help). Idioms are frozen: don\'t change a word. Proverb = a short sentence of advice: picture → life lesson → when you\'d say it.',
        tutorial: [
            {
                h: 'What is an idiom?',
                html: `<p>An <b>idiom</b> is a group of words that means something different from what the words say one by one.
                    If someone says, <i>“Could you lend me a hand?”</i>, they don\'t want to borrow your hand. They want <b>help</b>.</p>
                    <div class="la-key">You cannot work out an idiom by adding up its words. Learn it <b>whole</b>, the way you learn one long word.</div>
                    <table><tr><th>Idiom</th><th>What the words say</th><th>What it really means</th></tr>
                    <tr><td>lend a hand</td><td>give someone your hand for a while</td><td>help</td></tr>
                    <tr><td>a night owl</td><td>a bird that is awake at night</td><td>a person who likes to stay up late</td></tr>
                    <tr><td>in a nutshell</td><td>inside the shell of a nut</td><td>in a few words</td></tr>
                    <tr><td>see red</td><td>look at something red</td><td>become very angry</td></tr>
                    <tr><td>when pigs fly</td><td>when pigs grow wings</td><td>never</td></tr></table>
                    <p>In the reading course you met idioms as one kind of figurative language. Here you will <b>collect</b> them,
                    like words for your word bank, and you will learn their cousins: <b>proverbs</b> and <b>fixed pairs</b>.</p>`,
            },
            {
                h: 'Picture, then meaning',
                html: `<p>Most idioms began as a <b>picture</b>. If you can see the picture, the meaning is easy to remember.</p>
                    <ol><li><b>Picture it.</b> Imagine the words really happening.</li>
                    <li><b>Ask what the picture shows.</b> What feeling or situation does it remind you of?</li>
                    <li><b>Say the meaning</b> in plain words, then check it in the sentence.</li></ol>
                    <table><tr><th>Idiom</th><th>1. The picture</th><th>2. What it shows</th><th>3. Meaning</th></tr>
                    <tr><td>drag your feet</td><td>a kid scraping their shoes, walking slowly</td><td>not wanting to go</td><td>be slow on purpose</td></tr>
                    <tr><td>a fish out of water</td><td>a fish flopping on the dock</td><td>someone uncomfortable and lost</td><td>someone out of place</td></tr>
                    <tr><td>walk on eggshells</td><td>tiptoeing so the shells don\'t crack</td><td>being super careful</td><td>be careful not to upset someone</td></tr>
                    <tr><td>the tip of the iceberg</td><td>a small piece of ice above the water, a huge piece below</td><td>most of it is hidden</td><td>a small sign of a big problem</td></tr></table>
                    <div class="la-tip"><b>Some pictures come from history or old stories.</b> <i>Cry wolf</i> comes from a fable about a boy who
                    shouted “Wolf!” as a joke. <i>The lion\'s share</i> comes from a fable in which the lion takes the biggest part.
                    <i>With flying colors</i>: ships came home from a win with their flags (their “colors”) flying.</div>`,
            },
            {
                h: 'Idioms come in families',
                html: `<p>Your brain remembers things better in groups. Sort idioms into families.</p>
                    <div class="la-cols">
                    <div><h4>By picture</h4><ul>
                    <li><b>Body:</b> all thumbs, tongue-tied, put your foot down, on your toes</li>
                    <li><b>Animals:</b> a night owl, an eager beaver, a bull in a china shop</li>
                    <li><b>Food:</b> cool as a cucumber, a couch potato, not my cup of tea</li>
                    <li><b>Weather &amp; nature:</b> on thin ice, out of the blue, come rain or shine</li>
                    <li><b>Colors:</b> feeling blue, green with envy, tickled pink</li>
                    <li><b>Sports:</b> on the ball, jump the gun, back to square one</li></ul></div>
                    <div><h4>By key word</h4><ul>
                    <li><b>hand:</b> lend a hand, have your hands full, get out of hand, win hands down</li>
                    <li><b>eye:</b> turn a blind eye, a bird\'s-eye view, catch someone\'s eye</li>
                    <li><b>heart:</b> learn by heart, take heart, lose heart, cross my heart</li>
                    <li><b>mind:</b> slip your mind, make up your mind, keep in mind</li>
                    <li><b>ball:</b> on the ball, drop the ball, get the ball rolling</li></ul></div></div>
                    <div class="la-tip"><b>Notice the color code:</b> blue = sad, red = angry, green = jealous, pink = happy.
                    Knowing the family helps you guess a new idiom in the same family.</div>`,
            },
            {
                h: 'Idioms are frozen',
                html: `<p>You can change the <i>person</i> or the <i>tense</i> (<i>I lend a hand, she lent a hand</i>), but you
                    <b>cannot change the key words</b> or their order. Change one word and the idiom breaks.</p>
                    <table><tr><th>Broken ✗</th><th>Correct ✓</th></tr>
                    <tr><td>lend a <s>foot</s></td><td>lend a <b>hand</b></td></tr>
                    <tr><td>cool as a <s>pickle</s></td><td>cool as a <b>cucumber</b></td></tr>
                    <tr><td>passed with flying <s>flags</s></td><td>passed with flying <b>colors</b></td></tr>
                    <tr><td>a bull in a china <s>store</s></td><td>a bull in a china <b>shop</b></td></tr></table>
                    <div class="la-warn"><b>Don\'t mix two idioms.</b> <i>“We\'ll cross that bridge when we come to it”</i> and
                    <i>“burn your bridges”</i> are two different idioms. <i>“We\'ll burn that bridge when we come to it”</i> mixes them
                    and means nothing.</div>
                    <h4>Literal or idiom?</h4>
                    <p>The same words can be <b>literal</b> (they mean exactly what they say) or an <b>idiom</b>. The sentence decides.</p>
                    <div class="la-cols"><div><h4>Literal</h4><p>The skaters stayed off the pond because they were <span class="hl3">on thin ice</span>.
                    (Real ice!)</p></div><div><h4>Idiom</h4><p>After being late twice, Rafi was <span class="hl1">on thin ice</span> with the coach.
                    (No ice: he is close to trouble.)</p></div></div>
                    <div class="la-tip"><b>Test:</b> Could the words really happen in this sentence? If yes, it is probably literal.
                    If it would be silly or impossible (a coach made of ice?), it is an idiom.</div>`,
            },
            {
                h: 'Using idioms well',
                html: `<p>Knowing the meaning is only half the job. You also need the right <b>situation</b>.</p>
                    <ul><li><b>Match the meaning to the moment.</b> <i>Keep your chin up</i> is for someone having a hard time, not
                    someone celebrating. <i>Tickled pink</i> is for someone delighted, not someone upset.</li>
                    <li><b>Idioms are friendly and lively</b>, so they suit stories, conversations and letters to friends. In a science
                    report, use plain words: write <i>scientists worked all day and all night</i>, not <i>around the clock</i>.</li>
                    <li><b>One at a time.</b> Three idioms in one sentence sound silly: <i>“I was on the ball, cool as a cucumber, and
                    passed with flying colors.”</i></li></ul>
                    <div class="la-warn"><b>Classic mistake:</b> taking an idiom literally. If a friend says <i>“Cat got your tongue?”</i>,
                    don\'t check for a cat. They are asking why you are so quiet.</div>
                    <div class="la-model">Plain: <i>Mom was very busy, so I helped her.</i><br>
                    With idioms: <i>Mom <b>had her hands full</b>, so I <b>lent a hand</b>.</i></div>`,
            },
            {
                h: 'Proverbs: wise little sentences',
                html: `<p>A <b>proverb</b> is a short, well-known <b>complete sentence</b> that gives advice or states something people
                    have noticed about life. An idiom is only a phrase (<i>on thin ice</i>); a proverb is a whole sentence with a lesson
                    (<i>Look before you leap.</i>).</p>
                    <div class="la-rule">To explain a proverb: (1) what the words describe → (2) the lesson for real life → (3) a time you might say it.</div>
                    <table><tr><th>Proverb</th><th>1. The picture</th><th>2. The life lesson</th><th>3. When you\'d say it</th></tr>
                    <tr><td>A stitch in time saves nine.</td><td>One stitch on a small tear now saves nine stitches later.</td><td>Fix small problems before they grow.</td><td>Your bike chain squeaks; oil it today.</td></tr>
                    <tr><td>Don\'t judge a book by its cover.</td><td>A plain cover can hold a great story.</td><td>Looks can fool you.</td><td>The quiet new kid turns out to be hilarious.</td></tr>
                    <tr><td>Rome wasn\'t built in a day.</td><td>A great city took hundreds of years.</td><td>Big things take time.</td><td>You are learning the piano and feel slow.</td></tr></table>
                    <div class="la-warn"><b>Don\'t just repeat the picture.</b> “The early bird catches the worm means birds that wake up
                    early get worms” is not an explanation. Tell the <b>human</b> lesson: people who start early get the best chances.</div>`,
            },
            {
                h: 'Proverbs that disagree, and fixed pairs',
                html: `<p>Some proverbs give <b>opposite</b> advice! That\'s because a proverb fits a <b>situation</b>; it is not a law.</p>
                    <table><tr><th>One says…</th><th>Another says…</th></tr>
                    <tr><td>Look before you leap. (Be careful.)</td><td>He who hesitates is lost. (Don\'t wait too long.)</td></tr>
                    <tr><td>Many hands make light work. (Get help.)</td><td>Too many cooks spoil the broth. (Too many bosses make a mess.)</td></tr>
                    <tr><td>Out of sight, out of mind. (We forget.)</td><td>Absence makes the heart grow fonder. (We miss them more.)</td></tr>
                    <tr><td>Birds of a feather flock together.</td><td>Opposites attract.</td></tr></table>
                    <h4>Fixed pairs</h4>
                    <p>Some word pairs always come in the <b>same order</b>. Say them the other way and they sound wrong:
                    we say <i>safe and sound</i>, never <i>sound and safe</i>.</p>
                    <div class="la-chips"><span>safe and sound</span><span>odds and ends</span><span>fair and square</span><span>sooner or later</span><span>back and forth</span><span>ups and downs</span><span>pros and cons</span><span>peace and quiet</span><span>rise and shine</span><span>trial and error</span></div>`,
            },
            {
                h: 'Putting it together: Guess – Check – Use',
                html: `<p>When you meet a saying you don\'t know:</p>
                    <ol><li><b>Guess.</b> Is it literal? If not, picture the words and ask what situation the picture shows.</li>
                    <li><b>Check.</b> Swap your plain-words meaning into the sentence. Does it still make sense?
                    (<i>The goalie stayed <s>cool as a cucumber</s> → very calm</i>. Yes!)</li>
                    <li><b>Use.</b> Write a sentence that <b>shows</b> the meaning: <i>Even with the whole school watching, the goalie
                    stayed cool as a cucumber.</i> A “could-be-anything” sentence like <i>He was cool as a cucumber</i> doesn\'t prove you
                    know it.</li></ol>
                    <div class="la-key">Checklist: ☐ literal or idiom? ☐ picture → meaning ☐ key words frozen ☐ right situation ☐ plain words in reports.</div>`,
            },
        ],
        summary: [
            { topic: 'Idioms', points: ['A phrase that means more than its words', 'Picture it, then find the meaning', 'Learn in families: body, animals, colors… or hand, eye, heart…'] },
            { topic: 'Using them', points: ['Frozen: never change the key word', 'Literal or idiom? The sentence decides', 'Right situation; plain words in reports'] },
            { topic: 'Proverbs', points: ['A complete sentence of advice', 'Picture → life lesson → when you\'d say it', 'Some proverbs disagree: each fits a situation'] },
            { topic: 'Fixed pairs', points: ['Always the same order: safe and sound, odds and ends'] },
        ],
        examples: [
            { title: 'Picture, then meaning', q: 'What does the underlined idiom mean? “Grandpa is <u>an early bird</u>; he\'s up before the sun.”',
                steps: ['Picture it: a bird singing at dawn, before anyone else is awake.', 'What does that show? Someone who is up very early.', 'Check: “Grandpa is <i>someone who gets up early</i>; he\'s up before the sun.” It makes sense.'],
                answer: '<b>someone who gets up early</b>' },
            { title: 'Literal or idiom?', q: 'Is the phrase literal or an idiom? “The dog was <u>barking up the wrong tree</u>; the squirrel was in the next one.”',
                steps: ['Could the words really happen here? Yes: a real dog, a real tree, a real squirrel.', 'So the words mean exactly what they say.', 'Compare: “If you think I took your pencil, you\'re barking up the wrong tree” would be an idiom (blaming the wrong person).'],
                answer: '<b>Literal</b>' },
            { title: 'Fix the broken idiom', q: 'One word is wrong. “The goalie stayed <u>cool as a pickle</u> during the shoot-out.”',
                steps: ['The idiom means “very calm.”', 'Idioms are frozen. The real idiom is <i>cool as a cucumber</i>.', 'So <i>pickle</i> must be replaced.'],
                answer: '<b>cucumber</b>' },
            { title: 'One word, three idioms', q: 'Which ONE word completes all three? turn a blind ___ · a bird\'s-___ view · catch someone\'s ___',
                steps: ['Read the meanings: pretend not to notice; a view from above; get attention.', 'All three are about seeing.', 'The word is <i>eye</i>: turn a blind eye, a bird\'s-eye view, catch someone\'s eye.'],
                answer: '<b>eye</b>' },
            { title: 'Explain a proverb', q: 'What does <i>A stitch in time saves nine</i> mean?',
                steps: ['The picture: one stitch on a small tear now saves nine stitches when the tear grows.', 'The life lesson: fix a small problem early, before it becomes big.', 'When you\'d say it: “Your bike tire is a little soft. Pump it up now; a stitch in time saves nine.”'],
                answer: '<b>Fix a small problem now, before it grows.</b>' },
            { title: 'Proverb for the story', q: 'Dan saw two classmates arguing over the last swing. Instead of picking a side, he walked away to the slide. Which proverb fits? (A) Better safe than sorry (B) Birds of a feather flock together (C) Too many cooks spoil the broth',
                steps: ['What is the lesson of the story? Hmm, none of these is about two people arguing… Look closer.', 'A: being careful to stay out of trouble. Dan avoided a risky argument.', 'B is about friends who are alike; C is about too many people in charge. Neither matches.'],
                answer: '<b>(A) Better safe than sorry</b>' },
            { title: 'Fixed pairs', q: 'Finish the pair: “After the storm, the cat came home safe and ___.”',
                steps: ['This is a fixed pair: two words that always go together in the same order.', 'The pair is <i>safe and sound</i>, meaning unhurt.'],
                answer: '<b>sound</b>' },
        ],
        practice: [
            {
                id: 'idiom-meaning', name: 'What does the idiom mean?', level: 1,
                directions: 'What does the underlined idiom mean? Circle the letter.',
                gen(rng) {
                    const d = rng.pick(ID);
                    return {
                        q: clean(d.s), ans: LA.mc(rng, d.m, [d.lit, d.opp, d.x]),
                        hint: 'Picture the words really happening. Then ask: in THIS sentence, what situation does that picture describe? (One choice is just the picture itself.)',
                        sol: `<i>${NAME(d)}</i> means “${d.m}.” ${d.why}`, topic: 'id-' + NAME(d),
                    };
                },
            },
            {
                id: 'finish-idiom', name: 'Finish the idiom', level: 1,
                directions: 'Write the missing word to finish the idiom. Its meaning is given in ( ).',
                gen(rng) {
                    const d = rng.pick(ID);
                    const k = keyOf(d);
                    return {
                        q: `${blankK(d.i)} &nbsp;(${d.m})`, ans: LA.text(k),
                        hint: 'Picture the meaning. Which everyday thing (a body part, an animal, a food, a color…) would make that picture?',
                        sol: `The idiom is <i>${NAME(d)}</i>. ${d.why}`, topic: 'id-' + NAME(d),
                    };
                },
            },
            {
                id: 'literal-idiom', name: 'Literal or idiom?', level: 1,
                directions: 'Is the underlined phrase used literally (the words mean exactly what they say) or as an idiom? Circle the answer.',
                gen(rng) {
                    const [s, a, why] = rng.pick(LIT);
                    return {
                        q: s, ans: LA.choice2(a, ['Literal', 'Idiom']),
                        hint: 'Could the words really happen in this sentence? If yes, it is literal. If it would be silly or impossible, it is an idiom.',
                        sol: why,
                    };
                },
            },
            {
                id: 'fixed-pair', name: 'Finish the fixed pair', level: 1,
                directions: 'Write the missing word of the fixed pair. The meaning of the pair is in ( ).',
                gen(rng) {
                    const pr = rng.pick(PAIR);
                    const full = pairJoin(pr);
                    const first = pr[0] === 'little' ? true : rng.bool();
                    const ansW = first && pr[0] !== 'little' ? pr[0] : pr[1];
                    const shown = pr[0] === 'little' ? `little by ${LA.blank}`
                        : first ? full.replace(new RegExp('^' + pr[0]), LA.blank) : full.replace(new RegExp(pr[1] + '$'), LA.blank);
                    let sent = pr[2].replace('{}', shown);
                    if (/^\{\}/.test(pr[2])) sent = sent.replace(/^little/, 'Little').replace(/^(once|by|first|sooner|rise)/, w => LA.cap(w));
                    return {
                        q: `${sent} &nbsp;(${pr[3]})`, ans: LA.text(first && pr[0] === 'little' ? 'little' : ansW),
                        hint: 'Say the sentence out loud. Which word do people always say in this pair?',
                        sol: `The fixed pair is <i>${full}</i>, meaning “${pr[3]}.” The words always come in this order.`,
                        topic: 'pair-' + pr[0],
                    };
                },
            },
            {
                id: 'idiom-or-proverb', name: 'Idiom or proverb?', level: 1,
                directions: 'Is the saying an idiom (a phrase) or a proverb (a complete sentence that gives advice or a life lesson)? Circle the answer.',
                gen(rng) {
                    if (rng.bool(0.5)) {
                        const d = rng.pick(IDP);
                        return { q: `“${NAME(d)}”`, ans: LA.choice2('Idiom', ['Idiom', 'Proverb']), hint: 'Is it a whole sentence that gives a lesson, or just a phrase you put inside a sentence?', sol: `<i>${NAME(d)}</i> is a phrase you use inside a sentence. It is an idiom meaning “${d.m}.”`, topic: 'id-' + NAME(d) };
                    }
                    const p = rng.pick(PV);
                    return { q: `“${pClean(p)}”`, ans: LA.choice2('Proverb', ['Idiom', 'Proverb']), hint: 'Is it a whole sentence that gives a lesson, or just a phrase you put inside a sentence?', sol: `It is a complete sentence with a life lesson: ${p.m} That makes it a proverb.`, topic: 'pv-' + PVKEY(p) };
                },
            },
            {
                id: 'key-word', name: 'One word, three idioms', level: 2,
                directions: 'Write the ONE word that completes all three idioms. (You may need to add -s or use its plural.)',
                gen(rng) {
                    const f = rng.pick(FAM);
                    const three = rng.sample(f.list, 3);
                    const q = three.map(([s, m]) => `${blankK(s)} <span style="color:#666">(${m})</span>`).join(' &nbsp;·&nbsp; ');
                    return {
                        q, ans: LA.text(f.w, f.acc),
                        hint: 'Read the meanings in ( ). Is there a body part, or another word, that all three could share?',
                        sol: `The word is <b>${f.w}</b>: ${three.map(([s]) => `<i>${clean(s)}</i>`).join(', ')}.`, topic: 'fam-' + f.w,
                    };
                },
            },
            {
                id: 'idiom-fits', name: 'Which idiom fits?', level: 2,
                directions: 'Read the situation. Which idiom fits it best? Circle the letter.',
                gen(rng) {
                    const d = rng.pick(FIT);
                    return {
                        q: d.fit, ans: LA.mc(rng, NAME(d), d.fw),
                        hint: 'First say in plain words what is happening. Then find the idiom with that meaning.',
                        sol: `<i>${NAME(d)}</i> means “${d.m}.” That is exactly what happens here.`, topic: 'id-' + NAME(d),
                    };
                },
            },
            {
                id: 'fix-broken', name: 'Fix the broken idiom', level: 2,
                directions: 'One word in the underlined idiom is wrong. Write the word that belongs there.',
                gen(rng) {
                    const d = rng.pick(BAD);
                    const k = sKey(d);
                    const isCap = /^[A-Z]/.test(k);
                    const q = d.s.replace(/\[[^\]]+\]/, isCap ? LA.cap(d.bad) : d.bad);
                    return {
                        q, ans: LA.text(k),
                        hint: 'Idioms are frozen. Say the idiom the way you have heard it. Which word sounds wrong?',
                        sol: `The idiom is <i>${NAME(d)}</i> (${d.m}). <i>${d.bad}</i> breaks it; the right word is <b>${k.toLowerCase()}</b>.`, topic: 'id-' + NAME(d),
                    };
                },
            },
            {
                id: 'proverb-meaning', name: 'What does the proverb mean?', level: 2,
                directions: 'What is the life lesson of the proverb? Circle the letter.',
                gen(rng) {
                    const p = rng.pick(PV);
                    const other = rng.pick(PV.filter(o => o !== p && !share(o, p)));
                    return {
                        q: `“${pClean(p)}”`, ans: LA.mc(rng, p.m, [p.lit, p.x, other.m]),
                        hint: 'Don\'t stop at the picture (birds, pots, cooks). What lesson does it teach about PEOPLE?',
                        sol: `${p.m} The proverb uses a picture to teach a lesson about how people act.`, topic: 'pv-' + PVKEY(p),
                    };
                },
            },
            {
                id: 'finish-proverb', name: 'Finish the proverb', level: 2,
                directions: 'Write the missing last word of the proverb.',
                gen(rng) {
                    const p = rng.pick(PV);
                    return {
                        q: `${blankK(p.p)} &nbsp;(${p.m})`, ans: LA.text(PVKEY(p)),
                        hint: 'Say the proverb out loud. Proverbs are frozen, just like idioms.',
                        sol: `The proverb is “${pClean(p)}” It means: ${p.m}`, topic: 'pv-' + PVKEY(p),
                    };
                },
            },
            {
                id: 'proverb-story', name: 'Proverb for the story', level: 3,
                directions: 'Read the story. Which proverb fits it best as its lesson? Circle the letter.',
                gen(rng) {
                    const p = rng.pick(PV);
                    const wrong = rng.sample(PV.filter(o => o !== p && !share(o, p)), 3).map(pClean);
                    return {
                        q: p.st, ans: LA.mc(rng, pClean(p), wrong),
                        hint: 'Say the lesson of the story in your own words first. Then find the proverb that teaches that lesson.',
                        sol: `“${pClean(p)}” means: ${p.m} That is what the story shows.`, topic: 'pv-' + PVKEY(p),
                    };
                },
            },
            {
                id: 'right-situation', name: 'Which sentence uses the idiom correctly?', level: 3,
                directions: 'Only ONE sentence uses its underlined idiom correctly. Circle the letter.',
                gen(rng) {
                    const d = rng.pick(ID);
                    const bad = rng.sample(MIS.filter(o => o !== d), 2);
                    return {
                        q: 'Which sentence uses its idiom correctly?', ans: LA.mc(rng, clean(d.s), bad.map(o => o.mis)),
                        hint: 'For each sentence, say the idiom\'s meaning. Does the situation in the sentence match that meaning?',
                        sol: `<i>${NAME(d)}</i> (${d.m}) fits its sentence. ${bad.map(o => `<i>${NAME(o)}</i> means “${o.m},” which does not match its sentence.`).join(' ')}`,
                        topic: ['id-' + NAME(d), ...bad.map(o => 'id-' + NAME(o))],
                    };
                },
            },
            {
                id: 'opposite-proverb', name: 'Proverbs that disagree', level: 3,
                directions: 'Which proverb gives the OPPOSITE advice? Circle the letter.',
                gen(rng) {
                    const [a, b, avoid] = rng.pick(OPPQ);
                    const wrong = rng.sample(PV.filter(o => o !== a && o !== b && !o.t.some(t => avoid.includes(t))), 3).map(pClean);
                    return {
                        q: `Which proverb gives the opposite advice to “${pClean(a)}”?`, ans: LA.mc(rng, pClean(b), wrong),
                        hint: `First say what “${pClean(a)}” tells you to do. Then look for a proverb that tells you the opposite.`,
                        sol: `“${pClean(a)}”: ${a.m} But “${pClean(b)}”: ${b.m} Each one fits a different situation.`, topic: 'pv-' + PVKEY(a),
                    };
                },
            },
            {
                id: 'plain-english', name: 'Say it in plain words', level: 3,
                directions: 'Rewrite the sentence in plain words. Replace the underlined idiom so the meaning stays the same.',
                gen(rng) {
                    const d = rng.pick(ID.filter(x => x.pm && !x.pm.includes('…')));
                    const plain = clean(d.s).replace(/<u>.*?<\/u>/, d.pm);
                    return {
                        q: clean(d.s),
                        ans: LA.open(plain, ['I kept the rest of the sentence the same.', `I replaced the idiom with words that mean “${d.m}.”`, 'There is no idiom left in my sentence.', 'My sentence still makes sense.'], { lines: 2 }),
                        hint: `First say what <i>${NAME(d)}</i> means. Then fit that meaning into the sentence.`,
                        sol: `<i>${NAME(d)}</i> means “${d.m}.” Many answers are possible.`, topic: 'id-' + NAME(d),
                    };
                },
            },
            {
                id: 'use-it', name: 'Use it in a sentence', level: 3,
                directions: 'Writing task. Write one or two sentences of your own that use the saying in a way that SHOWS what it means.',
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const d = rng.pick(FIT);
                        return {
                            q: `Use the idiom <b>${NAME(d)}</b> (${d.m}).`,
                            ans: LA.open(`${d.fit} <i>(Then someone says…)</i> ${clean(d.s).replace(/<\/?u>/g, '')}`, ['I used the idiom with its words unchanged (only the tense or person may change).', 'My situation shows the meaning, so a reader could guess it.', 'It is the right kind of situation for this idiom.'], { lines: 3 }),
                            hint: 'Think of a time when this would really happen. Describe it, then use the idiom.',
                            sol: `<i>${NAME(d)}</i> means “${d.m}.” A strong answer describes a situation that shows it.`, topic: 'id-' + NAME(d),
                        };
                    }
                    const p = rng.pick(PV);
                    return {
                        q: `Write a short situation that ends with the proverb <b>“${pClean(p)}”</b>`,
                        ans: LA.open(`${p.st} As the saying goes, “${pClean(p)}”`, ['My situation teaches the proverb\'s lesson.', 'I wrote the proverb with its words unchanged.', 'The proverb comes at the end, like a moral.'], { lines: 4 }),
                        hint: `The lesson is: ${p.m} Think of a time when someone learned that.`,
                        sol: `“${pClean(p)}” means: ${p.m}`, topic: 'pv-' + PVKEY(p),
                    };
                },
            },
        ],
        assignment: [
            ['idiom-meaning', 5], ['finish-idiom', 4], ['literal-idiom', 3], ['fixed-pair', 3], ['idiom-or-proverb', 2],
            ['key-word', 3], ['idiom-fits', 4], ['fix-broken', 3], ['proverb-meaning', 4], ['finish-proverb', 3],
            ['proverb-story', 4], ['right-situation', 3], ['opposite-proverb', 1], ['plain-english', 2], ['use-it', 1],
        ],
    });
})();
