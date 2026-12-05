/* Grammar · Step 10 · Conjunctions: Compound & Complex Sentences (grades 4–6). */
(function () {
    'use strict';
    const b = LA.b, cap = LA.cap;

    // ── Two complete sentences and the coordinating conjunction that joins them best.
    // Clauses are stored in "middle of a sentence" case (proper nouns and I keep their capitals).
    // The wrong choices offered for each conjunction were checked so that only one choice makes sense.
    const PAIRS = [
        ['the sun was shining', 'the birds were singing', 'and'],
        ['Leo loves soccer', 'he practices every day', 'and'],
        ['Grandma planted tomatoes', 'Grandpa built a fence around them', 'and'],
        ['the lights went down', 'the movie began', 'and'],
        ['Maya washed the dishes', 'her brother dried them', 'and'],
        ['our class visited the museum', 'we saw a dinosaur skeleton', 'and'],
        ['the puppy found a stick', 'he carried it all the way home', 'and'],
        ['Jada wrote the poem', 'Omar drew the pictures for it', 'and'],
        ['the wind howled', 'the windows rattled', 'and'],
        ['the crowd cheered', 'the players waved to their fans', 'and'],
        ['I wanted to swim', 'the pool was closed', 'but'],
        ['the puzzle was hard', 'we finished it anyway', 'but'],
        ['Max studied for hours', 'he still forgot one answer', 'but'],
        ['the hill looked steep', 'the climb was easy', 'but'],
        ['penguins are birds', 'they cannot fly', 'but'],
        ['Ella likes cats', 'she is allergic to them', 'but'],
        ['we packed a picnic', 'it rained all afternoon', 'but'],
        ['the shop was open', 'the shelves were empty', 'but'],
        ['my brother is younger', 'he is taller', 'but'],
        ['the movie was long', 'nobody got bored', 'but'],
        ['the soup smelled great', 'it was too salty', 'but'],
        ['we can play chess', 'we can read', 'or'],
        ['you can walk to school', 'you can ride the bus', 'or'],
        ['hurry up', 'we will miss the train', 'or'],
        ['we could go to the beach', 'we could visit the zoo', 'or'],
        ['Mia might join the band', 'she might try out for the play', 'or'],
        ['wear your coat', 'you will be cold', 'or'],
        ['Dad will cook dinner', 'we will order a pizza', 'or'],
        ['you can paint a picture', 'you can write a poem', 'or'],
        ['it started to rain', 'we went inside', 'so'],
        ['the baby was sleeping', 'we whispered', 'so'],
        ['I was thirsty', 'I drank some water', 'so'],
        ['the road was icy', 'Dad drove slowly', 'so'],
        ['our team won the game', 'we celebrated with pizza', 'so'],
        ['the library was closed', 'we read at home', 'so'],
        ['Ravi forgot his lunch', 'his friend shared a sandwich', 'so'],
        ['the batteries were dead', 'the flashlight would not work', 'so'],
        ['the plant needed sunlight', 'we moved it to the window', 'so'],
        ['the bus was late', 'we missed the start of the show', 'so'],
        ['it was Grandma’s birthday', 'we baked her a cake', 'so'],
        ['the cactus gets little water', 'it stays green all year', 'yet'],
        ['the ant is tiny', 'it can carry heavy crumbs', 'yet'],
        ['the test was hard', 'everyone passed', 'yet'],
        ['we wore our heavy coats', 'the wind was icy', 'for'],
        ['the farmer was worried', 'no rain had fallen for weeks', 'for'],
        ['Sam does not like peas', 'does he like carrots', 'nor'],
        ['the cat would not come down', 'would it eat its treat', 'nor'],
        ['the drummer played a beat', 'the crowd clapped along', 'and'],
        ['the volcano rumbled', 'smoke poured from the top', 'and'],
        ['the bees buzzed around the flowers', 'the butterflies floated by', 'and'],
        ['Aunt Rosa told a story', 'we all listened closely', 'and'],
        ['the map was old', 'it still showed the way', 'but'],
        ['the cake looked perfect', 'it tasted like salt', 'but'],
        ['Omar is small', 'he is the fastest runner on the team', 'but'],
        ['finish your vegetables', 'you will not get dessert', 'or'],
        ['we can take the stairs', 'we can wait for the elevator', 'or'],
        ['the cookies were hot', 'we let them cool', 'so'],
        ['Nia practiced her lines', 'she knew them by heart', 'so'],
        ['the trail was muddy', 'we wore our boots', 'so'],
        ['the hummingbird is tiny', 'it flies thousands of miles', 'yet'],
        ['the store looked closed', 'the door was unlocked', 'yet'],
        ['Jun had never skated before', 'he did not fall once', 'yet'],
        ['the campers built a fire', 'the night was cold', 'for'],
        ['the deer ran away', 'they had heard a twig snap', 'for'],
        ['the kitten did not drink its milk', 'did it touch its food', 'nor'],
    ];
    const WRONG = { and: ['but', 'or'], but: ['so', 'or'], or: ['but', 'so'], so: ['but', 'or'], yet: ['so', 'or'], for: ['so', 'or'], nor: ['so', 'or'] };
    const MEANS = {
        and: 'adds a similar idea', but: 'shows a contrast (the second idea is surprising)', or: 'gives a choice (or "otherwise")',
        so: 'shows a result', yet: 'shows a contrast, like but', for: 'gives a reason, like because', nor: 'adds another "not" idea',
    };
    const compound = ([c1, c2, k]) => `${cap(c1)}, ${k} ${c2}.`;
    const twoSent = ([c1, c2]) => `${cap(c1)}. ${cap(c2)}.`;
    const runOn = ([c1, c2]) => `${cap(c1)} ${c2}.`;
    const splice = ([c1, c2]) => `${cap(c1)}, ${c2}.`;
    const SPLIT = PAIRS.filter(p => p[2] !== 'nor');

    // ── Complex sentences: [main clause, dependent clause, subordinating conjunction]
    const CX = [
        ['we stayed inside', 'it was storming', 'because'], ['the plants wilted', 'nobody watered them', 'because'],
        ['Jamal wore a helmet', 'he wanted to stay safe', 'because'], ['the students lined up', 'the bell rang', 'when'],
        ['we ate dessert', 'we finished dinner', 'after'], ['wash your hands', 'you eat lunch', 'before'],
        ['you will feel better', 'you get some rest', 'if'], ['we had fun', 'it rained all day', 'although'],
        ['the floor is wet', 'someone spilled the juice', 'because'], ['the game will start at noon', 'it rains', 'unless'],
        ['we waited at the station', 'the train arrived', 'until'], ['Dad cooked dinner', 'I set the table', 'while'],
        ['my dog wags its tail', 'I come home', 'whenever'], ['we will leave', 'the rain stops', 'as soon as'],
        ['Kai kept running', 'his legs were tired', 'even though'], ['a puddle forms', 'water drips from the roof', 'wherever'],
        ['the crowd gasped', 'the acrobat flipped through the air', 'when'], ['the baby giggled', 'her brother made a funny face', 'when'],
        ['Mom turned on the porch light', 'it got dark', 'when'], ['we brushed our teeth', 'we went to bed', 'before'],
        ['the seeds sprouted', 'we watered the garden every day', 'because'], ['I will lend you my book', 'you promise to return it', 'if'],
        ['the store closed early', 'there was a snowstorm', 'because'], ['the cat hides under the bed', 'it thunders', 'whenever'],
        ['you cannot go outside', 'you finish your homework', 'until'], ['the team kept trying', 'they were losing', 'although'],
        ['we have lived here', 'I was five years old', 'since'], ['Grandpa told a story', 'we roasted marshmallows', 'while'],
        ['Zoe smiled', 'she saw the surprise', 'when'], ['the river flooded', 'it rained for a week', 'after'],
        ['the kids played tag', 'the bus came', 'until'], ['the flowers will bloom', 'spring arrives', 'when'],
        ['we cleaned the kitchen', 'the guests left', 'after'], ['the bridge was closed', 'workers painted the railings', 'while'],
        ['I always feel happy', 'I hear that song', 'whenever'], ['the class went outside', 'the rain had stopped', 'because'],
        ['you may have a snack', 'your chores are done', 'if'], ['the dog barked', 'the mail carrier walked by', 'when'],
        ['the pond froze', 'the temperature dropped', 'after'], ['Ana finished her project', 'it was due', 'before'],
        ['we will go to the park', 'it is too hot', 'unless'], ['the owl slept', 'the sun was up', 'while'],
    ];
    const OPTIONAL_COMMA = ['although', 'even though'];   // many writers put a comma before these even when they come second
    const depFirst = ([m, d, s]) => `${cap(s)} ${d}, ${m}.`;
    const mainFirst = ([m, d, s]) => `${cap(m)} ${s} ${d}.`;
    const mainFirstAccept = e => OPTIONAL_COMMA.includes(e[2]) ? [mainFirst(e), `${cap(e[0])}, ${e[2]} ${e[1]}.`] : [mainFirst(e)];
    const SUBS = 'after, although, as, as soon as, because, before, even though, if, since, unless, until, when, whenever, where, wherever, while';

    // ── Simple sentences (some with compound subjects or predicates, the classic traps). p = compound predicate joined by a conjunction.
    const SIMPLE = [
        ['The puppy barked and wagged its tail.', 'p', 'and'], ['We swam in the lake and played on the beach.', 'p', 'and'],
        ['Mia opened the box but found nothing inside.', 'p', 'but'], ['You can walk to school or ride the bus.', 'p', 'or'],
        ['The chef chopped the onions and stirred the soup.', 'p', 'and'], ['Dad fixed the sink but forgot to clean up.', 'p', 'but'],
        ['The campers sang songs and roasted marshmallows.', 'p', 'and'], ['Grandma knits scarves and sells them at the fair.', 'p', 'and'],
        ['Leo tripped on the step but did not fall.', 'p', 'but'], ['The robin built a nest and laid three eggs.', 'p', 'and'],
        ['We can paint the fence or wash the car.', 'p', 'or'], ['The students read the story and answered the questions.', 'p', 'and'],
        ['The rocket rumbled and rose into the sky.', 'p', 'and'], ['Ana practiced every day and won the spelling bee.', 'p', 'and'],
        ['The kitten climbed the curtain but could not get down.', 'p', 'but'], ['Max and Lily laughed and clapped.', 'p', 'and'],
        ['Max and Lily laughed at the joke.', 's'], ['Cats and dogs make good pets.', 's'], ['My sister and I built a snow fort.', 's'],
        ['Either Sam or Rosa will feed the fish.', 's'], ['The wind and rain lasted all night.', 's'],
        ['A huge whale swam past our boat.', ''], ['After lunch, we played kickball.', ''], ['During the storm, the lights flickered.', ''],
        ['The tall giraffe ate leaves from the treetop.', ''], ['Our class planted a tree in the courtyard.', ''],
        ['Before breakfast, Jun fed the chickens.', ''], ['After the game, the players shook hands.', ''],
        ['The old bridge creaked in the wind.', ''], ['Until noon, the library is closed.', ''],
    ];
    const simpleWhy = ([s, kind]) => kind === 'p' ? 'It has one subject with two verbs (a compound predicate). That is still one clause.'
        : kind === 's' ? 'It has two subjects sharing one verb part (a compound subject). That is still one clause.'
            : /^(After|Before|During|Until) [a-z]+( [a-z]+)?,/.test(s) ? `The opening words are a prepositional phrase (no subject and verb of their own), so there is only one clause.`
                : 'It has one subject and one predicate — one independent clause.';

    // ── Interjections: [interjection, rest of sentence, strong?]
    const INTJ = [
        ['Wow', 'that roller coaster is huge.', 1], ['Ouch', 'I stubbed my toe.', 1], ['Hooray', 'we won the game!', 1],
        ['Yikes', 'a spider is on my arm!', 1], ['Oops', 'I spilled the paint.', 1], ['Whoa', 'look at that lightning!', 1],
        ['Ugh', 'the bus is late again.', 1], ['Yay', 'school is closed for snow!', 1], ['Help', 'I am stuck in the tree!', 1],
        ['Uh-oh', 'the dog got out.', 1], ['Aha', 'I found the missing piece!', 1], ['Shh', 'the baby is sleeping.', 1],
        ['Phew', 'we made it just in time.', 1], ['Eek', 'a mouse ran across the floor!', 1], ['Yum', 'this soup is delicious!', 1],
        ['Wow', 'you painted the whole fence!', 1], ['Ouch', 'that bee stung me!', 1],
        ['Well', 'I think we should try again.', 0], ['Oh', 'I forgot my lunch.', 0], ['Yes', 'you may borrow my pencil.', 0],
        ['No', 'I have not seen your hat.', 0], ['Hmm', 'that is a good question.', 0], ['Um', 'I am not sure.', 0],
        ['Oh', 'that makes sense now.', 0], ['Well', 'it is time to go home.', 0], ['Ah', 'the soup is warm.', 0],
        ['Well', 'maybe we can go tomorrow.', 0], ['Oh', 'you got a haircut.', 0], ['Hmm', 'which book should I read?', 0],
        ['Whoops', 'the milk spilled everywhere.', 1], ['Wow', 'that rainbow has every color!', 1], ['Ouch', 'the stove is hot!', 1],
        ['Hooray', 'summer vacation starts today!', 1], ['Yuck', 'this milk is sour.', 1], ['Oh no', 'the kite is stuck in the tree!', 1],
        ['Bravo', 'that was a great song!', 1],
        ['Oh', 'the movie already started.', 0], ['Well', 'that was a surprise.', 0], ['Hmm', 'this puzzle is tricky.', 0],
        ['Yes', 'I would love some pie.', 0], ['No', 'thank you.', 0], ['Ah', 'now I understand.', 0], ['Um', 'where did I put my shoes?', 0],
    ];
    const intjRight = ([i, r, strong]) => strong ? `${i}! ${cap(r)}` : `${i}, ${r}`;

    // ── Correlative conjunctions: [sentence with ___, right, wrong choices]
    const CORR = [
        ['___ Sam nor Ana was late for practice.', 'Neither', ['Either', 'Both']], ['You can have ___ juice or milk with lunch.', 'either', ['neither', 'both']],
        ['___ the cat and the dog are asleep on the couch.', 'Both', ['Either', 'Neither']], ['On Saturday we will ___ go hiking or go swimming.', 'either', ['neither', 'both']],
        ['___ my brother nor I like spinach.', 'Neither', ['Either', 'Both']], ['The science museum is ___ fun and free.', 'both', ['either', 'neither']],
        ['___ Mia or Leo will read the morning announcements.', 'Either', ['Neither', 'Both']], ['The puppy ___ ate its food nor drank its water.', 'neither', ['either', 'both']],
        ['Jada plays ___ the piano and the drums.', 'both', ['either', 'neither']], ['___ the bus nor the train goes to the lake.', 'Neither', ['Either', 'Both']],
        ['Bring ___ a sweater or a jacket.', 'either', ['neither', 'both']], ['___ rain and wind are expected tonight.', 'Both', ['Either', 'Neither']],
        ['The soup was ___ too hot nor too cold.', 'neither', ['either', 'both']], ['___ the teacher and the students laughed at the joke.', 'Both', ['Either', 'Neither']],
        ['___ Omar nor his sister has seen the movie.', 'Neither', ['Either', 'Both']], ['Neither Sam ___ Ana was late.', 'nor', ['or', 'and']],
        ['Either Mia ___ Leo will feed the fish.', 'or', ['nor', 'and']], ['Both the cat ___ the dog are asleep.', 'and', ['or', 'nor']],
        ['We can either walk ___ ride our bikes.', 'or', ['nor', 'and']], ['Neither the map ___ the compass was in the bag.', 'nor', ['or', 'and']],
        ['Both Grandma ___ Grandpa came to the concert.', 'and', ['or', 'nor']], ['You may choose either the red one ___ the blue one.', 'or', ['nor', 'and']],
        ['The lizard is neither slimy ___ dangerous.', 'nor', ['or', 'and']], ['Kim speaks both English ___ Korean.', 'and', ['or', 'nor']],
    ];
    const PAIR_OF = { either: 'either … or', neither: 'neither … nor', both: 'both … and', or: 'either … or', nor: 'neither … nor', and: 'both … and' };

    // ── Correct the sentence: [wrong, right, mistakes, why, hint, other accepted]
    const DLR = [
        ['the rain stopped and the game went on', 'The rain stopped, and the game went on.', 3, 'Capital <i>T</i>; comma before <i>and</i> (two complete sentences are joined); period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['when the bell rang we lined up', 'When the bell rang, we lined up.', 3, 'Capital <i>W</i>; comma after the dependent clause that comes first; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['wow that is a huge pumpkin', 'Wow! That is a huge pumpkin.', 4, 'Capital <i>W</i>; ! after the strong interjection; capital <i>T</i> to start the new sentence; end mark.', 'Two capitals, the mark after the interjection, end mark.'],
        ['i wanted to swim but the pool was closed', 'I wanted to swim, but the pool was closed.', 3, 'Capital <i>I</i>; comma before <i>but</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['because it was raining we stayed inside', 'Because it was raining, we stayed inside.', 3, 'Capital <i>B</i>; comma after the because-clause that comes first; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['well i think we should ask mom', 'Well, I think we should ask Mom.', 5, 'Capital <i>W</i>; comma after the mild interjection; capital <i>I</i>; capital <i>Mom</i> (used as a name); period.', 'Three capitals, the mark after the interjection, end mark.'],
        ['we can play outside or we can watch a movie', 'We can play outside, or we can watch a movie.', 3, 'Capital <i>W</i>; comma before <i>or</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['after we ate lunch we went to the park', 'After we ate lunch, we went to the park.', 3, 'Capital <i>A</i>; comma after the dependent clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['ouch i bumped my head on the shelf', 'Ouch! I bumped my head on the shelf.', 4, 'Capital <i>O</i>; ! after the strong interjection; capital <i>I</i>; end mark.', 'Two capitals, the mark after the interjection, end mark.'],
        ['the puppy was tired so it took a nap', 'The puppy was tired, so it took a nap.', 3, 'Capital <i>T</i>; comma before <i>so</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['if you finish early you may read a book', 'If you finish early, you may read a book.', 3, 'Capital <i>I</i>; comma after the if-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['leo likes math and his sister likes science', 'Leo likes math, and his sister likes science.', 3, 'Capital <i>L</i>; comma before <i>and</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['although the hill was steep we kept climbing', 'Although the hill was steep, we kept climbing.', 3, 'Capital <i>A</i>; comma after the although-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['hooray our team won the championship', 'Hooray! Our team won the championship.', 4, 'Capital <i>H</i>; ! after the strong interjection; capital <i>O</i>; end mark.', 'Two capitals, the mark after the interjection, end mark.'],
        ['the store was closed so we went home', 'The store was closed, so we went home.', 3, 'Capital <i>T</i>; comma before <i>so</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['do you want pizza or would you like tacos', 'Do you want pizza, or would you like tacos?', 3, 'Capital <i>D</i>; comma before <i>or</i>; question mark.', 'Capital, a comma in a compound sentence, end mark (is it asking?).'],
        ['while dad cooked dinner i set the table', 'While Dad cooked dinner, I set the table.', 5, 'Capital <i>W</i>; capital <i>Dad</i> (used as a name); comma after the while-clause; capital <i>I</i>; period.', 'Three capitals, a comma after an opening clause, end mark.'],
        ['oh i almost forgot my backpack', 'Oh, I almost forgot my backpack.', 4, 'Capital <i>O</i>; comma after the mild interjection; capital <i>I</i>; period.', 'Two capitals, the mark after the interjection, end mark.'],
        ['penguins cannot fly but they are great swimmers', 'Penguins cannot fly, but they are great swimmers.', 3, 'Capital <i>P</i>; comma before <i>but</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['before the movie started we bought popcorn', 'Before the movie started, we bought popcorn.', 3, 'Capital <i>B</i>; comma after the before-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['the sky turned dark and thunder rumbled in the distance', 'The sky turned dark, and thunder rumbled in the distance.', 3, 'Capital <i>T</i>; comma before <i>and</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['yikes a bee is on your hat', 'Yikes! A bee is on your hat.', 4, 'Capital <i>Y</i>; ! after the strong interjection; capital <i>A</i>; end mark.', 'Two capitals, the mark after the interjection, end mark.'],
        ['unless it rains we will have a picnic on saturday', 'Unless it rains, we will have a picnic on Saturday.', 4, 'Capital <i>U</i>; comma after the unless-clause; capital <i>Saturday</i>; period.', 'Two capitals, a comma after an opening clause, end mark.'],
        ['my brother is younger but he is taller', 'My brother is younger, but he is taller.', 3, 'Capital <i>M</i>; comma before <i>but</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['when the lights went out everyone screamed', 'When the lights went out, everyone screamed.', 3, 'Capital <i>W</i>; comma after the when-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['jamal studied hard so he did well on the test', 'Jamal studied hard, so he did well on the test.', 3, 'Capital <i>J</i>; comma before <i>so</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['since it was hot outside we drank lemonade', 'Since it was hot outside, we drank lemonade.', 3, 'Capital <i>S</i>; comma after the since-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['we waited for an hour yet the bus never came', 'We waited for an hour, yet the bus never came.', 3, 'Capital <i>W</i>; comma before <i>yet</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['as soon as the bell rang the kids ran outside', 'As soon as the bell rang, the kids ran outside.', 3, 'Capital <i>A</i>; comma after the dependent clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['you can ride your bike or you can walk', 'You can ride your bike, or you can walk.', 3, 'Capital <i>Y</i>; comma before <i>or</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['whenever it snows my dog rolls in the yard', 'Whenever it snows, my dog rolls in the yard.', 3, 'Capital <i>W</i>; comma after the whenever-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['phew we made it to the bus just in time', 'Phew! We made it to the bus just in time.', 4, 'Capital <i>P</i>; ! after the strong interjection; capital <i>W</i>; end mark.', 'Two capitals, the mark after the interjection, end mark.'],
        ['if it is sunny on monday we will go to the lake', 'If it is sunny on Monday, we will go to the lake.', 4, 'Capital <i>I</i>; capital <i>Monday</i>; comma after the if-clause; period.', 'Two capitals, a comma after an opening clause, end mark.'],
        ['the owl hooted and the mice ran for cover', 'The owl hooted, and the mice ran for cover.', 3, 'Capital <i>T</i>; comma before <i>and</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['the bell rang but nobody moved', 'The bell rang, but nobody moved.', 3, 'Capital <i>T</i>; comma before <i>but</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['after the storm passed we went outside', 'After the storm passed, we went outside.', 3, 'Capital <i>A</i>; comma after the after-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['hooray we finished the puzzle', 'Hooray! We finished the puzzle.', 4, 'Capital <i>H</i>; ! after the strong interjection; capital <i>W</i>; end mark.', 'Two capitals, the mark after the interjection, end mark.'],
        ['the river was deep so we used the bridge', 'The river was deep, so we used the bridge.', 3, 'Capital <i>T</i>; comma before <i>so</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['until the rain stops we will stay in the tent', 'Until the rain stops, we will stay in the tent.', 3, 'Capital <i>U</i>; comma after the until-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['hmm i wonder where my shoes are', 'Hmm, I wonder where my shoes are.', 4, 'Capital <i>H</i>; comma after the mild interjection; capital <i>I</i>; period.', 'Two capitals, the mark after the interjection, end mark.'],
        ['our dog is old yet he still loves to play', 'Our dog is old, yet he still loves to play.', 3, 'Capital <i>O</i>; comma before <i>yet</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['if you see grandma tell her hello', 'If you see Grandma, tell her hello.', 4, 'Capital <i>I</i>; capital <i>Grandma</i> (used as a name); comma after the if-clause; end mark.', 'Two capitals, a comma after an opening clause, end mark.'],
        ['the music started and everyone danced', 'The music started, and everyone danced.', 3, 'Capital <i>T</i>; comma before <i>and</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['although it was late we finished the game', 'Although it was late, we finished the game.', 3, 'Capital <i>A</i>; comma after the although-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['oops i dropped my ice cream', 'Oops! I dropped my ice cream.', 4, 'Capital <i>O</i>; ! after the strong interjection; capital <i>I</i>; end mark.', 'Two capitals, the mark after the interjection, end mark.'],
        ['do you want to paint or would you rather draw', 'Do you want to paint, or would you rather draw?', 3, 'Capital <i>D</i>; comma before <i>or</i>; question mark.', 'Capital, a comma in a compound sentence, end mark (is it asking?).'],
        ['because the road was icy the bus came late', 'Because the road was icy, the bus came late.', 3, 'Capital <i>B</i>; comma after the because-clause; period.', 'Capital, a comma after an opening clause, end mark.'],
        ['maria loves to sing but she is shy on stage', 'Maria loves to sing, but she is shy on stage.', 3, 'Capital <i>M</i>; comma before <i>but</i>; period.', 'Capital, a comma in a compound sentence, end mark.'],
        ['when we got to the beach on sunday the tide was out', 'When we got to the beach on Sunday, the tide was out.', 4, 'Capital <i>W</i>; capital <i>Sunday</i>; comma after the when-clause; period.', 'Two capitals, a comma after an opening clause, end mark.'],
        ['well we could try the other door', 'Well, we could try the other door.', 3, 'Capital <i>W</i>; comma after the mild interjection; period.', 'Capital, the mark after the interjection, end mark.'],
    ];
    const withBang = list => list.flatMap(s => /\.$/.test(s) ? [s, s.replace(/\.$/, '!')] : [s]);

    // ── Open writing ──
    const WRITE = [
        ['a compound sentence', 'about a rainy day', 'Use <b>but</b>', 'We wanted to play outside, but the rain kept falling all afternoon.'],
        ['a compound sentence', 'about your favorite food', 'Use <b>so</b>', 'Tacos are my favorite food, so we eat them every Friday.'],
        ['a compound sentence', 'about a weekend plan', 'Use <b>or</b>', 'We might go hiking on Saturday, or we might visit the library.'],
        ['a compound sentence', 'about an animal', 'Use <b>and</b>', 'The squirrel gathered acorns, and the chipmunk filled its cheeks with seeds.'],
        ['a complex sentence', 'about school', 'Begin it with <b>When</b>', 'When the bell rings at three o’clock, I walk home with my friends.'],
        ['a complex sentence', 'about a pet', 'Begin it with <b>Because</b>', 'Because my dog loves the snow, she rolls in every drift she finds.'],
        ['a complex sentence', 'about a game', 'End it with a clause that starts with <b>although</b>', 'Our team played its best although we lost the game by one point.'],
        ['a complex sentence', 'about the weather', 'Begin it with <b>If</b>', 'If it snows tonight, we will build a snow fort tomorrow.'],
        ['a complex sentence', 'about a holiday', 'Begin it with <b>Before</b>', 'Before the guests arrived, we hung paper lanterns in the yard.'],
        ['a compound sentence', 'about a hard job', 'Use <b>yet</b>', 'The puzzle had a thousand pieces, yet we finished it in two days.'],
        ['a compound sentence', 'about a hot day', 'Use <b>for</b> (meaning <i>because</i>)', 'The players drank lots of water, for the afternoon was very hot.'],
        ['a complex sentence', 'about a trip', 'Begin it with <b>After</b>', 'After we landed in Denver, we drove to the mountains.'],
        ['a complex sentence', 'about a friend', 'End it with a clause that starts with <b>because</b>', 'I called my best friend because I wanted to share some good news.'],
        ['a compound sentence', 'about breakfast', 'Use <b>or</b>', 'We can make pancakes, or we can scramble some eggs.'],
        ['a complex sentence', 'about a storm', 'Begin it with <b>Until</b>', 'Until the thunder stopped, we stayed in the basement.'],
    ];

    LA.register({
        course: 'grammar',
        id: 10,
        goals: [
            'Tell an <b>independent clause</b> from a <b>dependent clause</b>, and a simple sentence from a compound or complex one.',
            'Join sentences with the <b>FANBOYS</b> conjunctions and a comma — and know when <i>not</i> to use the comma.',
            'Build <b>complex sentences</b> with subordinating conjunctions like <i>because, when, although</i>, and place the comma correctly.',
            'Find and fix <b>run-ons</b> and <b>comma splices</b>; punctuate <b>interjections</b>; use <i>either/or, neither/nor, both/and</i>.',
        ],
        reminder: 'Compound: sentence + comma + FANBOYS + sentence (It rained, so we stayed in). Complex: When it rained, we stayed in. / We stayed in when it rained. A comma alone cannot join two sentences (comma splice).',
        tutorial: [
            {
                h: 'Clauses: the building blocks',
                html: `<p>A <b>clause</b> is a group of words with a <span class="hl1">subject</span> and a <span class="hl3">verb</span>.</p>
                    <div class="la-cols"><div><h4>Independent clause</h4><p>Can stand alone as a sentence.</p><p><span class="hl1">The bell</span> <span class="hl3">rang</span>.</p></div>
                    <div><h4>Dependent clause</h4><p>Has a subject and verb but <b>cannot</b> stand alone. It starts with a word like <i>when, because, if</i>.</p><p><b>when</b> <span class="hl1">the bell</span> <span class="hl3">rang</span> … <i>(then what?)</i></p></div></div>
                    <table><tr><th>Kind of sentence</th><th>Made of</th><th>Example</th></tr>
                    <tr><td><b>Simple</b></td><td>one independent clause</td><td>The puppy barked and wagged its tail.</td></tr>
                    <tr><td><b>Compound</b></td><td>two independent clauses + comma + FANBOYS</td><td>The puppy barked, and the cat ran away.</td></tr>
                    <tr><td><b>Complex</b></td><td>one independent clause + one dependent clause</td><td>When the puppy barked, the cat ran away.</td></tr></table>
                    <div class="la-warn"><b>Trap:</b> a simple sentence can have two subjects (<i>Max and Lily laughed</i>) or two verbs (<i>barked and wagged</i>).
                    It is still <b>simple</b> — there is only one subject-and-verb team.</div>`,
            },
            {
                h: 'Coordinating conjunctions: FANBOYS',
                html: `<p>Seven small words join equal parts. Remember them with <b>FANBOYS</b>:</p>
                    <table><tr><th>Word</th><th>What it does</th><th>Example</th></tr>
                    <tr><td><b>F</b>or</td><td>gives a reason (like <i>because</i>)</td><td>We wore coats, <b>for</b> the wind was icy.</td></tr>
                    <tr><td><b>A</b>nd</td><td>adds a similar idea</td><td>The lights went down, <b>and</b> the movie began.</td></tr>
                    <tr><td><b>N</b>or</td><td>adds another "not" idea</td><td>Sam does not like peas, <b>nor</b> does he like carrots.</td></tr>
                    <tr><td><b>B</b>ut</td><td>shows a contrast or surprise</td><td>Penguins are birds, <b>but</b> they cannot fly.</td></tr>
                    <tr><td><b>O</b>r</td><td>gives a choice (or means "otherwise")</td><td>Hurry up, <b>or</b> we will miss the train.</td></tr>
                    <tr><td><b>Y</b>et</td><td>shows a contrast, like <i>but</i></td><td>The ant is tiny, <b>yet</b> it carries heavy crumbs.</td></tr>
                    <tr><td><b>S</b>o</td><td>shows a result</td><td>It started to rain, <b>so</b> we went inside.</td></tr></table>
                    <div class="la-tip"><b>Pick by meaning.</b> Ask how the second idea connects to the first: more of the same (<i>and</i>), a surprise (<i>but, yet</i>),
                    a choice (<i>or</i>), a result (<i>so</i>), or a reason (<i>for</i>).</div>
                    <p><b>Pairs that work together</b> (correlative conjunctions): <i>either … or</i>, <i>neither … nor</i>, <i>both … and</i>.
                    "<b>Neither</b> Sam <b>nor</b> Ana was late." Keep the partners together: neither goes with <b>nor</b>, either goes with <b>or</b>.</p>`,
            },
            {
                h: 'Compound sentences and the comma test',
                html: `<div class="la-rule">Sentence + <b>,</b> + FANBOYS + sentence</div>
                    <p>When a FANBOYS word joins two complete sentences, put a <b>comma before</b> the conjunction.</p>
                    <ul><li>The sun was shining<b>,</b> and the birds were singing.</li><li>I wanted to swim<b>,</b> but the pool was closed.</li></ul>
                    <div class="la-key"><b>The cover test:</b> cover the conjunction with your finger. Can the words on <b>both</b> sides stand alone as sentences?
                    <br>✔ Yes → use a comma. &nbsp; ✘ No → no comma.</div>
                    <table><tr><th>Two sentences → comma</th><th>One subject, two verbs → no comma</th></tr>
                    <tr><td>The puppy barked<b>,</b> and it wagged its tail.</td><td>The puppy barked and wagged its tail.</td></tr>
                    <tr><td>Leo tripped<b>,</b> but he did not fall.</td><td>Leo tripped but did not fall.</td></tr></table>
                    <p>In the right column, "wagged its tail" cannot stand alone — it has no subject. So there is no comma.</p>`,
            },
            {
                h: 'Complex sentences: subordinating conjunctions',
                html: `<p>A <b>subordinating conjunction</b> turns a sentence into a dependent clause that needs a main clause to lean on.</p>
                    <div class="la-chips"><span>after</span><span>although</span><span>as</span><span>as soon as</span><span>because</span><span>before</span><span>even though</span><span>if</span><span>since</span><span>unless</span><span>until</span><span>when</span><span>whenever</span><span>where</span><span>wherever</span><span>while</span></div>
                    <div class="la-tip"><b>Memory trick — AAAWWUBBIS:</b> <b>A</b>fter, <b>A</b>lthough, <b>A</b>s, <b>W</b>hen, <b>W</b>hile, <b>U</b>ntil, <b>B</b>ecause, <b>B</b>efore, <b>I</b>f, <b>S</b>ince.</div>
                    <div class="la-rule">Dependent clause first → comma. &nbsp;Main clause first → usually no comma.</div>
                    <table><tr><th>Dependent clause first</th><th>Main clause first</th></tr>
                    <tr><td><span class="hl2">Because it was storming</span><b>,</b> we stayed inside.</td><td>We stayed inside <span class="hl2">because it was storming</span>.</td></tr>
                    <tr><td><span class="hl2">When the bell rang</span><b>,</b> the students lined up.</td><td>The students lined up <span class="hl2">when the bell rang</span>.</td></tr></table>
                    <div class="la-warn"><b>Fragment alert!</b> A dependent clause alone is not a sentence: "<s>Because it was storming.</s>" Attach it to a main clause.</div>
                    <div class="la-warn"><b>Not every <i>after</i> starts a clause.</b> "After lunch, we played." — <i>after lunch</i> has no verb, so it is a prepositional phrase
                    and the sentence is <b>simple</b>. "After we ate lunch, we played." — <i>we ate</i> is a subject and verb, so that sentence is <b>complex</b>.</div>`,
            },
            {
                h: 'Run-ons and comma splices',
                html: `<p>A <b>run-on</b> jams two sentences together with nothing between them. A <b>comma splice</b> joins them with only a comma.
                    A comma is not strong enough to hold two sentences together by itself.</p>
                    <ul><li>Run-on ✘: <i>My cat is lazy she sleeps all day.</i></li><li>Comma splice ✘: <i>My cat is lazy, she sleeps all day.</i></li></ul>
                    <p><b>Four ways to fix it:</b></p>
                    <table><tr><th>Fix</th><th>Example</th></tr>
                    <tr><td>1. Make two sentences</td><td>My cat is lazy. She sleeps all day.</td></tr>
                    <tr><td>2. Add a comma + FANBOYS</td><td>My cat is lazy, so she sleeps all day.</td></tr>
                    <tr><td>3. Use a semicolon (grades 5–6)</td><td>My cat is lazy; she sleeps all day.</td></tr>
                    <tr><td>4. Make one part dependent</td><td>Because my cat is lazy, she sleeps all day.</td></tr></table>
                    <div class="la-tip"><b>Read it aloud.</b> If you hear two complete thoughts and your voice wants to stop in the middle, you need a period,
                    a semicolon, or a comma <i>plus</i> a conjunction.</div>`,
            },
            {
                h: 'Interjections',
                html: `<p>An <b>interjection</b> is a word that shows feeling: <i>wow, ouch, oops, hooray, well, oh, hmm</i>.</p>
                    <div class="la-cols"><div><h4>Strong feeling → !</h4><p><b>Wow!</b> That roller coaster is huge.<br><b>Ouch!</b> I stubbed my toe.</p><p>The next word starts a new sentence, so it gets a <b>capital</b>.</p></div>
                    <div><h4>Mild feeling → ,</h4><p><b>Well,</b> I think we should try again.<br><b>Oh,</b> I forgot my lunch.</p><p>The sentence keeps going, so the next word is <b>lowercase</b> (unless it is <i>I</i> or a name).</p></div></div>`,
            },
            {
                h: 'Putting it together',
                html: `<p>To check any long sentence, ask:</p>
                    <ol><li><b>How many subject-and-verb teams?</b> One → simple. Two or more → keep going.</li>
                    <li><b>Can both parts stand alone?</b> Yes → it must be joined by comma + FANBOYS (compound), or a semicolon, or split into two sentences.</li>
                    <li><b>Does one part start with a subordinating conjunction?</b> → complex. If that part comes first, put a comma after it.</li>
                    <li><b>Only a comma, or nothing, between two sentences?</b> That is a comma splice or run-on — fix it.</li></ol>
                    <div class="la-model">When the storm rolled in, the hikers hurried down the trail. The sky was dark, but they could still see the path.
                    Wow! Lightning flashed over the lake. Nobody panicked, for they knew the cabin was close. Because they had planned well, they were dry and safe by dinner.</div>`,
            },
        ],
        summary: [
            { topic: 'Compound', points: ['Two sentences + comma + FANBOYS', 'for, and, nor, but, or, yet, so', 'Cover test: both sides must stand alone'] },
            { topic: 'Complex', points: ['Main clause + dependent clause', 'because, when, if, although, after, until…', 'Dependent first → comma after it'] },
            { topic: 'Run-ons', points: ['Run-on: no punctuation; comma splice: only a comma', 'Fix: period, comma + FANBOYS, semicolon, or make one part dependent'] },
            { topic: 'Also', points: ['Strong interjection → ! (Wow! That…)', 'Mild interjection → , (Well, I…)', 'either/or, neither/nor, both/and'] },
        ],
        examples: [
            { title: 'Pick the conjunction', q: 'Choose: "I wanted to swim, ___ the pool was closed." (and / but / so)', steps: ['Read both ideas: I wanted to swim / the pool was closed.', 'The second idea is a surprise — it goes against the first.', 'A contrast calls for <i>but</i>.'], answer: '<b>but</b>' },
            { title: 'Simple, compound or complex?', q: '"Max and Lily laughed and clapped."', steps: ['Find subjects: Max, Lily. Find verbs: laughed, clapped.', 'They form ONE team: (Max and Lily) (laughed and clapped).', 'One independent clause → simple.'], answer: '<b>simple</b>' },
            { title: 'Combine with FANBOYS', q: 'Combine with <b>so</b>: "It started to rain. We went inside."', steps: ['Both parts are complete sentences.', 'Change the first period to a comma and add <i>so</i>.', 'Make <i>We</i> lowercase — it is no longer the start of a sentence.'], answer: '<b>It started to rain, so we went inside.</b>' },
            { title: 'Build a complex sentence', q: 'Combine using <b>because</b>, putting the because-part first: "We stayed inside. It was storming."', steps: ['The reason is "it was storming", so <i>because</i> goes in front of it.', 'The dependent clause comes first: <i>Because it was storming</i>.', 'Put a comma after it, then the main clause.'], answer: '<b>Because it was storming, we stayed inside.</b>' },
            { title: 'Comma or no comma?', q: 'Does this need a comma? "Leo tripped on the step but did not fall."', steps: ['Cover <i>but</i>.', 'Left side: "Leo tripped on the step" — a sentence. Right side: "did not fall" — no subject!', 'Only one side stands alone, so it is a compound predicate.'], answer: '<b>No comma</b>' },
            { title: 'Fix a comma splice', q: 'Fix with a comma and <b>so</b>: "The bus was late, we missed the show."', steps: ['Two complete sentences are held by only a comma — a comma splice.', 'Keep the comma and add a FANBOYS word after it.', 'The second part is a result, so <i>so</i> fits.'], answer: '<b>The bus was late, so we missed the show.</b>' },
            { title: 'Interjection', q: 'Punctuate: "ouch i bumped my head"', steps: ['<i>Ouch</i> shows strong feeling → exclamation point.', 'After !, a new sentence starts: capital <i>I</i>.', 'Capitalize Ouch and add an end mark.'], answer: '<b>Ouch! I bumped my head.</b>' },
        ],
        practice: [
            {
                id: 'fanboys-choose', name: 'Choose the conjunction', level: 1,
                directions: 'Circle the conjunction that best joins the two ideas.',
                gen(rng) {
                    const p = rng.pick(PAIRS);
                    const [c1, c2, k] = p;
                    return {
                        topic: 'pair-' + PAIRS.indexOf(p),
                        q: `${cap(c1)}, ${LA.blank} ${c2}.`,
                        ans: LA.mc(rng, k, WRONG[k], { inline: true }),
                        hint: 'How is the second idea connected to the first? More of the same, a surprise, a choice, a result, or a reason?',
                        sol: `<b>${k}</b> ${MEANS[k]}: ${compound(p)}`,
                    };
                },
            },
            {
                id: 'find-subconj', name: 'Find the subordinating conjunction', level: 1,
                directions: 'Write the subordinating conjunction in each sentence.',
                gen(rng) {
                    const e = rng.pick(CX);
                    const s = rng.bool() ? depFirst(e) : mainFirst(e);
                    return {
                        topic: 'cx-' + CX.indexOf(e),
                        q: `"${s}"`, ans: LA.text(e[2], [e[2]], { wide: e[2].includes(' ') }),
                        hint: 'Look for the word that starts the part that cannot stand alone (after, because, when, if, until, although…).',
                        sol: `<b>${e[2]}</b> begins the dependent clause "<i>${e[2]} ${e[1]}</i>", which cannot stand alone.`,
                    };
                },
            },
            {
                id: 'classify', name: 'Simple, compound or complex?', level: 1,
                directions: 'Is each sentence simple, compound or complex? Circle the letter.',
                gen(rng) {
                    const r = rng.next();
                    let s, right, why, topic = [];
                    if (r < 0.36) { const e = rng.pick(SIMPLE); s = e[0]; right = 'simple'; why = simpleWhy(e); }
                    else if (r < 0.68) { const p = rng.pick(PAIRS); topic = 'pair-' + PAIRS.indexOf(p); s = compound(p); right = 'compound'; why = `Two independent clauses ("${cap(p[0])}" and "${cap(p[1])}") are joined by a comma and <i>${p[2]}</i>.`; }
                    else { const e = rng.pick(CX); topic = 'cx-' + CX.indexOf(e); s = rng.bool() ? depFirst(e) : mainFirst(e); right = 'complex'; why = `"${cap(e[0])}" can stand alone, but "${e[2]} ${e[1]}" cannot — it is a dependent clause.`; }
                    return {
                        q: `"${s}"`, topic, ans: LA.mc(null, right, ['simple', 'compound', 'complex'], { keepOrder: true, inline: true }),
                        hint: 'Count the subject-and-verb teams. If there are two, can both stand alone, or does one start with a word like because, when or if?',
                        sol: why,
                    };
                },
            },
            {
                id: 'combine-fanboys', name: 'Make a compound sentence', level: 2,
                directions: 'Combine the two sentences using a comma and the conjunction in bold.',
                gen(rng) {
                    const p = rng.pick(SPLIT);
                    return {
                        topic: 'pair-' + PAIRS.indexOf(p),
                        q: `${twoSent(p)} (${b(p[2])})`,
                        ans: LA.rewrite(compound(p)),
                        hint: 'Change the first period to a comma, add the conjunction, and make the next word lowercase (unless it is I or a name).',
                        sol: `Comma + <i>${p[2]}</i> joins two complete sentences. <i>${p[2]}</i> ${MEANS[p[2]]}.`,
                    };
                },
            },
            {
                id: 'combine-complex', name: 'Make a complex sentence', level: 2,
                directions: 'Combine the two sentences using the word in bold. Follow the directions about which part comes first.',
                gen(rng) {
                    const e = rng.pick(CX);
                    const [m, d, s] = e;
                    const first = rng.bool();
                    return {
                        topic: 'cx-' + CX.indexOf(e),
                        q: `${cap(m)}. ${cap(d)}. (${b(s)} — put the <i>${s}</i> part ${first ? '<b>first</b>' : '<b>second</b>'})`,
                        ans: first ? LA.rewrite(depFirst(e)) : LA.rewrite(mainFirst(e), mainFirstAccept(e)),
                        hint: first ? `Start with "${cap(s)} …", finish that clause, then put a comma before the main clause.` : `Write the main clause, then "${s} …". No comma is needed when the dependent clause comes second.`,
                        sol: first ? `The dependent clause comes first, so a comma follows it: ${depFirst(e)}` : `The main clause comes first, so no comma is needed${OPTIONAL_COMMA.includes(s) ? ' (a comma before although / even though is also fine)' : ''}: ${mainFirst(e)}`,
                    };
                },
            },
            {
                id: 'comma-needed', name: 'Comma or no comma?', level: 2,
                directions: 'Does the sentence need a comma? Circle Yes or No.',
                gen(rng) {
                    const r = rng.next();
                    let s, right, why, hint, topic = [];
                    if (r < 0.3) {
                        const p = rng.pick(PAIRS); const [c1, c2, k] = p; topic = 'pair-' + PAIRS.indexOf(p);
                        s = `${cap(c1)} ${k} ${c2}.`; right = 'Yes';
                        why = `Both sides of <i>${k}</i> are complete sentences, so a comma goes before it: ${compound(p)}`;
                        hint = 'Cover the conjunction. Can both sides stand alone as sentences?';
                    } else if (r < 0.55) {
                        const e = rng.pick(SIMPLE.filter(x => x[1] === 'p'));
                        s = e[0]; right = 'No';
                        why = `The part after <i>${e[2]}</i> has no subject of its own — it is a compound predicate. No comma.`;
                        hint = 'Cover the conjunction. Can both sides stand alone as sentences?';
                    } else if (r < 0.8) {
                        const e = rng.pick(CX); topic = 'cx-' + CX.indexOf(e); s = depFirst(e).replace(',', ''); right = 'Yes';
                        why = `The dependent clause comes first, so put a comma after it: ${depFirst(e)}`;
                        hint = 'Does the sentence start with a dependent clause (because, when, if…)? Where does that clause end?';
                    } else {
                        const e = rng.pick(CX.filter(x => !OPTIONAL_COMMA.includes(x[2]))); topic = 'cx-' + CX.indexOf(e); s = mainFirst(e); right = 'No';
                        why = 'The main clause comes first and the dependent clause second, so no comma is needed.';
                        hint = 'Does the dependent clause (because, when, if…) come first or second?';
                    }
                    return { q: `"${s}"`, topic, ans: LA.mc(null, right, ['Yes', 'No'], { keepOrder: true, inline: true }), hint, sol: why };
                },
            },
            {
                id: 'sentence-check', name: 'Sentence, run-on, comma splice or fragment?', level: 2,
                directions: 'Is each group of words a correct sentence, a run-on, a comma splice or a fragment? Circle the letter.',
                gen(rng) {
                    const r = rng.next();
                    let s, right, why, topic = [];
                    if (r < 0.28) {
                        if (rng.bool()) { const p = rng.pick(PAIRS); topic = 'pair-' + PAIRS.indexOf(p); s = compound(p); why = 'Two sentences are joined by a comma and a FANBOYS word. Correct!'; }
                        else { const e = rng.pick(CX); topic = 'cx-' + CX.indexOf(e); s = rng.bool() ? depFirst(e) : mainFirst(e); why = 'A main clause with a dependent clause attached. Correct!'; }
                        right = 'correct sentence';
                    } else if (r < 0.52) { const p = rng.pick(SPLIT); topic = 'pair-' + PAIRS.indexOf(p); s = runOn(p); right = 'run-on'; why = `Two sentences ("${cap(p[0])}" / "${cap(p[1])}") run together with no punctuation.`; }
                    else if (r < 0.76) { const p = rng.pick(SPLIT); topic = 'pair-' + PAIRS.indexOf(p); s = splice(p); right = 'comma splice'; why = `Two sentences are joined by only a comma. Add a FANBOYS word after the comma (or use a period).`; }
                    else { const e = rng.pick(CX); topic = 'cx-' + CX.indexOf(e); s = `${cap(e[2])} ${e[1]}.`; right = 'fragment'; why = `"${cap(e[2])} ${e[1]}" is a dependent clause. It leaves you asking "then what?" It needs a main clause.`; }
                    return {
                        q: `"${s}"`, topic,
                        ans: LA.mc(null, right, ['correct sentence', 'run-on', 'comma splice', 'fragment'], { keepOrder: true, inline: true }),
                        hint: 'How many complete thoughts are there? What (if anything) joins them? Does a part start with because, when or if and stop?',
                        sol: why,
                    };
                },
            },
            {
                id: 'punct-choose', name: 'Which is punctuated correctly?', level: 2,
                directions: 'Which sentence is punctuated correctly? Circle the letter.',
                gen(rng) {
                    if (rng.bool()) {
                        const p = rng.pick(SPLIT);
                        const [c1, c2, k] = p;
                        return {
                            q: 'Which sentence is punctuated correctly?', topic: 'pair-' + PAIRS.indexOf(p),
                            ans: LA.mc(rng, compound(p), [splice(p), `${cap(c1)} ${k} ${c2}.`, `${cap(c1)} ${k}, ${c2}.`], { exact: true }),
                            hint: 'Cover the conjunction. If both sides are complete sentences, you need a comma AND the conjunction — and the comma goes before the conjunction.',
                            sol: `Two complete sentences joined by <i>${k}</i> need a comma <b>before</b> the conjunction: <b>${compound(p)}</b> A comma alone is a comma splice; no comma at all runs them together.`,
                        };
                    }
                    const e = rng.pick(CX.filter(x => !OPTIONAL_COMMA.includes(x[2])));
                    const [m, d, sc] = e;
                    const topic = 'cx-' + CX.indexOf(e);
                    if (rng.bool()) {
                        return {
                            q: 'Which sentence is punctuated correctly?', topic,
                            ans: LA.mc(rng, depFirst(e), [`${cap(sc)} ${d} ${m}.`, `${cap(sc)}, ${d} ${m}.`, `${cap(sc)} ${d}. ${cap(m)}.`], { exact: true }),
                            hint: 'Find where the dependent clause (the part starting with the conjunction) ends. When it comes first, what goes after it?',
                            sol: `The dependent clause "<i>${sc} ${d}</i>" comes first, so a comma goes right after it: <b>${depFirst(e)}</b> Do not split it off with a period — alone it is a fragment.`,
                        };
                    }
                    return {
                        q: 'Which sentence is punctuated correctly?', topic,
                        ans: LA.mc(rng, mainFirst(e), [`${cap(m)} ${sc}, ${d}.`, `${cap(m)}. ${cap(sc)} ${d}.`], { exact: true }),
                        hint: 'Does the dependent clause come first or second? Can the part that starts with the conjunction stand alone?',
                        sol: `The main clause comes first, so no comma is needed: <b>${mainFirst(e)}</b> "${cap(sc)} ${d}." cannot stand alone — it would be a fragment.`,
                    };
                },
            },
            {
                id: 'interjection', name: 'Punctuate the interjection', level: 2,
                directions: 'Rewrite each sentence with correct capitals and punctuation. The words in ( ) tell you how strong the feeling is.',
                gen(rng) {
                    const e = rng.pick(INTJ);
                    const [i, r, strong] = e;
                    const right = intjRight(e);
                    const raw = `${i} ${r}`.toLowerCase().replace(/\bi\b/g, 'i').replace(/[.!?]$/, '');
                    const accept = /[.!]$/.test(right) ? [right.replace(/[.!]$/, '.'), right.replace(/[.!]$/, '!')] : [right];
                    return {
                        q: `${raw} <i>(${strong ? 'strong feeling' : 'mild feeling'})</i>`,
                        ans: LA.rewrite(right, accept),
                        hint: strong ? 'Strong feeling: put ! after the interjection. Then a new sentence starts — capital letter!' : 'Mild feeling: put a comma after the interjection and keep going (lowercase, except I and names).',
                        sol: strong ? `<i>${i}</i> shows strong feeling, so it takes <b>!</b>, and the next word starts a new sentence with a capital.` : `<i>${i}</i> is mild, so a <b>comma</b> follows it and the sentence continues${/\bI\b/.test(r) ? ' (<i>I</i> is always a capital)' : ' in lowercase'}.`,
                    };
                },
            },
            {
                id: 'correlative', name: 'Conjunction pairs', level: 2,
                directions: 'Choose the word that completes each conjunction pair.',
                gen(rng) {
                    const [s, right, wrong] = rng.pick(CORR);
                    return {
                        q: s.replace('___', LA.blank),
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'Partners stay together: either … or, neither … nor, both … and.',
                        sol: `The pair is <b>${PAIR_OF[right.toLowerCase()]}</b>.`,
                    };
                },
            },
            {
                id: 'fix-runon', name: 'Fix the run-on', level: 3,
                directions: 'Each sentence is a run-on or a comma splice. Fix it the way the directions in ( ) say.',
                gen(rng) {
                    const p = rng.pick(SPLIT);
                    const topic = 'pair-' + PAIRS.indexOf(p);
                    const bad = rng.bool() ? runOn(p) : splice(p);
                    const kind = bad.includes(',') ? 'comma splice' : 'run-on';
                    const how = rng.pick(['period', 'conj', 'conj', 'semi']);
                    const right = how === 'period' ? twoSent(p) : how === 'semi' ? `${cap(p[0])}; ${p[1]}.` : compound(p);
                    const dir = how === 'period' ? 'make two sentences' : how === 'semi' ? 'use a semicolon' : `add a comma and the word <b>${p[2]}</b>`;
                    return {
                        topic,
                        q: `${bad} (${dir})`,
                        ans: LA.rewrite(right),
                        hint: `Find where the first complete thought ends (after "${p[0].split(' ').slice(-1)[0]}").`,
                        sol: `This is a ${kind}: two sentences are not properly joined. ${how === 'period' ? 'End the first with a period and capitalize the second.' : how === 'semi' ? 'A semicolon can join two closely related sentences; the second part stays lowercase.' : `A comma plus <i>${p[2]}</i> joins them.`}`,
                    };
                },
            },
            {
                id: 'dlr-edit', name: 'Correct the sentence', level: 3,
                directions: 'Each sentence has the number of mistakes shown in ( ). Rewrite it correctly. (A missing capital, comma or end mark counts as one mistake.)',
                gen(rng) {
                    const [wrong, right, n, why, hint, alts] = rng.pick(DLR);
                    return { q: `${wrong} <b>(${n} mistakes)</b>`, ans: LA.rewrite(right, withBang([right, ...(alts || [])])), hint, sol: why };
                },
            },
            {
                id: 'write-sentences', name: 'Write your own', level: 3,
                directions: 'Write one sentence for each prompt. Check your commas.',
                gen(rng) {
                    const [kind, topic, rule, sample] = rng.pick(WRITE);
                    const cx = kind.includes('complex');
                    return {
                        q: `Write ${kind} ${topic}. ${rule}.`,
                        ans: LA.open(sample, cx
                            ? ['It has a main clause that could stand alone.', 'It has a dependent clause that starts with the given word.', 'If the dependent clause comes first, a comma follows it.', 'It begins with a capital and ends with an end mark.']
                            : ['Both parts could stand alone as sentences.', 'There is a comma before the conjunction.', 'The conjunction fits the meaning.', 'It begins with a capital and ends with an end mark.'], { lines: 2 }),
                        hint: cx ? 'Write the dependent clause (it starts with the given word), then the main clause. Where does the comma go?' : 'Write two complete sentences about the topic, then join them with a comma and the conjunction.',
                        sol: 'Compare with the sample and check every box.',
                    };
                },
            },
        ],
        assignment: [
            ['fanboys-choose', 5], ['find-subconj', 4], ['classify', 5],
            ['combine-fanboys', 4], ['combine-complex', 4], ['comma-needed', 4], ['sentence-check', 4], ['punct-choose', 4], ['interjection', 3], ['correlative', 2],
            ['fix-runon', 5], ['dlr-edit', 4], ['write-sentences', 1],
        ],
    });
})();
