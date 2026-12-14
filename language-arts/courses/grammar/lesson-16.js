/* Grammar · Step 16 · More Verb Power: Progressive Tenses, Modals & Staying in One Tense (grades 4–6). */
(function () {
    'use strict';
    const cap = LA.cap;

    // ── Verbs for progressive work: [base, -ing, he/she form, past, words after the verb] ──
    const V = [
        ['run', 'running', 'runs', 'ran', 'around the track'], ['swim', 'swimming', 'swims', 'swam', 'in the lake'],
        ['hop', 'hopping', 'hops', 'hopped', 'over the puddles'], ['sit', 'sitting', 'sits', 'sat', 'on the porch'],
        ['clap', 'clapping', 'claps', 'clapped', 'for the band'], ['plan', 'planning', 'plans', 'planned', 'a surprise party'],
        ['shop', 'shopping', 'shops', 'shopped', 'for school supplies'], ['bake', 'baking', 'bakes', 'baked', 'banana bread'],
        ['ride', 'riding', 'rides', 'rode', 'bikes in the park'], ['write', 'writing', 'writes', 'wrote', 'a story about dragons'],
        ['dance', 'dancing', 'dances', 'danced', 'in the kitchen'], ['hike', 'hiking', 'hikes', 'hiked', 'up the mountain'],
        ['make', 'making', 'makes', 'made', 'a paper boat'], ['skate', 'skating', 'skates', 'skated', 'on the frozen pond'],
        ['play', 'playing', 'plays', 'played', 'soccer in the yard'], ['read', 'reading', 'reads', 'read', 'a mystery'],
        ['paint', 'painting', 'paints', 'painted', 'the fence'], ['sing', 'singing', 'sings', 'sang', 'in the choir'],
        ['carry', 'carrying', 'carries', 'carried', 'the groceries'], ['study', 'studying', 'studies', 'studied', 'for the test'],
        ['fly', 'flying', 'flies', 'flew', 'a kite'], ['build', 'building', 'builds', 'built', 'a sandcastle'],
        ['climb', 'climbing', 'climbs', 'climbed', 'the rope'], ['draw', 'drawing', 'draws', 'drew', 'a map'],
        ['cook', 'cooking', 'cooks', 'cooked', 'dinner'], ['dig', 'digging', 'digs', 'dug', 'a hole in the sand'],
        ['jog', 'jogging', 'jogs', 'jogged', 'around the block'], ['tie', 'tying', 'ties', 'tied', 'a knot in the rope'],
        ['wash', 'washing', 'washes', 'washed', 'the car'], ['practice', 'practicing', 'practices', 'practiced', 'the piano'],
        ['feed', 'feeding', 'feeds', 'fed', 'the ducks'], ['fix', 'fixing', 'fixes', 'fixed', 'a flat tire'],
        ['watch', 'watching', 'watches', 'watched', 'the parade'], ['wave', 'waving', 'waves', 'waved', 'at the crowd'],
        ['chop', 'chopping', 'chops', 'chopped', 'carrots'], ['lie', 'lying', 'lies', 'lay', 'in the hammock'],
        ['drive', 'driving', 'drives', 'drove', 'to the beach'], ['stir', 'stirring', 'stirs', 'stirred', 'the soup'],
    ];
    // Subjects: [words, kind] — s = he/she/it, p = they/we/you, I
    const SUBJ = [
        ['I', 'I'], ['Maya', 's'], ['My brother', 's'], ['The coach', 's'], ['Grandpa', 's'], ['She', 's'], ['He', 's'], ['Leo', 's'],
        ['We', 'p'], ['They', 'p'], ['The twins', 'p'], ['My cousins', 'p'], ['You', 'p'], ['Our neighbors', 'p'],
    ];
    const lowSubj = S => (S === 'I' ? 'I' : /^(My|Our|The|He|She|We|They|You)\b/.test(S) ? S.charAt(0).toLowerCase() + S.slice(1) : S);
    const beNow = k => (k === 'I' ? 'am' : k === 's' ? 'is' : 'are');
    const bePast = k => (k === 'p' ? 'were' : 'was');
    const TENSES = ['simple present', 'simple past', 'simple future', 'present progressive', 'past progressive', 'future progressive'];
    function form(v, k, t) {
        switch (t) {
            case 'simple present': return k === 's' ? v[2] : v[0];
            case 'simple past': return v[3];
            case 'simple future': return `will ${v[0]}`;
            case 'present progressive': return `${beNow(k)} ${v[1]}`;
            case 'past progressive': return `${bePast(k)} ${v[1]}`;
            case 'future progressive': return `will be ${v[1]}`;
        }
    }
    const TWHY = {
        'simple present': 'no helper and no -ing: it tells what happens regularly → <b>simple present</b>',
        'simple past': 'one word, past form, no -ing → <b>simple past</b>',
        'simple future': '<i>will</i> + plain verb → <b>simple future</b>',
        'present progressive': '<i>am/is/are</i> + -ing → <b>present progressive</b> (happening now)',
        'past progressive': '<i>was/were</i> + -ing → <b>past progressive</b> (was going on in the past)',
        'future progressive': '<i>will be</i> + -ing → <b>future progressive</b> (will be going on)',
    };
    const ingWhy = v => /ie$/.test(v[0]) ? `ie changes to y: ${v[0]} → <b>${v[1]}</b>.`
        : v[1] === v[0].replace(/e$/, '') + 'ing' && /e$/.test(v[0]) ? `drop the silent e: ${v[0]} → <b>${v[1]}</b>.`
            : v[1].length === v[0].length + 4 ? `double the last consonant: ${v[0]} → <b>${v[1]}</b>.` : `just add -ing: <b>${v[1]}</b>.`;

    const NOW_CUE = ['Look!', 'Right now,', 'At the moment,', 'Look over there!'];
    const HABIT_CUE = ['Every Saturday', 'Every morning', 'On weekends', 'After school every day', 'Most afternoons'];
    const STATE = [
        ['I ___ the answer to that riddle.', 'know', 'am knowing'], ['Leo ___ a new bike for his birthday.', 'wants', 'is wanting'],
        ['This backpack ___ to Maya.', 'belongs', 'is belonging'], ['We ___ more glue for the project.', 'need', 'are needing'],
        ['Grandpa ___ two dogs and a parrot.', 'owns', 'is owning'], ['I ___ your new haircut!', 'like', 'am liking'],
        ['This box ___ old family photos.', 'contains', 'is containing'], ['I ___ what you mean.', 'understand', 'am understanding'],
        ['That jacket ___ forty dollars.', 'costs', 'is costing'], ['Leo ___ the song from the radio.', 'recognizes', 'is recognizing'],
        ['These shoes ___ to my brother.', 'belong', 'are belonging'], ['Grandma ___ every word of the song.', 'remembers', 'is remembering'],
        ['My sister ___ spiders.', 'hates', 'is hating'], ['We ___ a big yard with an apple tree.', 'have', 'are having'],
    ];

    // ── Modal meanings ──
    const MEAN = { ab: 'ability (can do)', pe: 'permission (allowed)', po: 'possibility (maybe)', ne: 'necessity (must do)', ad: 'advice (a good idea)' };
    const MEAN_LIST = Object.values(MEAN);
    const MWHY = {
        ab: 'it tells what someone or something is <b>able</b> to do',
        pe: 'it tells that someone is <b>allowed</b> to do something',
        po: 'it tells that something <b>may or may not</b> happen or be true',
        ne: 'it tells something that <b>has to</b> be done — a rule or a must',
        ad: 'it tells what would be a <b>good idea</b>',
    };
    const MM = [
        ['Kenji <u>can</u> juggle four oranges.', 'ab'], ['My little sister <u>can</u> count to one hundred.', 'ab'],
        ['Cheetahs <u>can</u> run faster than any other land animal.', 'ab'], ['Grandma <u>could</u> read when she was four.', 'ab'],
        ['Penguins <u>can</u> swim very fast.', 'ab'], ['Ava <u>can</u> speak three languages.', 'ab'],
        ['Some parrots <u>can</u> copy human words.', 'ab'], ['I <u>can</u> whistle with two fingers.', 'ab'],
        ['Our dog <u>can</u> open the gate with his nose.', 'ab'], ['When I was five, I <u>could</u> already ride a bike.', 'ab'],
        ['Bats <u>can</u> find insects in the dark.', 'ab'], ['Rosa <u>can</u> solve the puzzle in two minutes.', 'ab'],
        ['<u>May</u> I sharpen my pencil?', 'pe'], ['You <u>may</u> leave when you finish the test.', 'pe'],
        ['Students <u>may</u> borrow three books at a time.', 'pe'], ['<u>May</u> we feed the goats, please?', 'pe'],
        ['You <u>may</u> use a calculator on this page.', 'pe'], ['Guests <u>may</u> swim in the pool until eight.', 'pe'],
        ['Mom said we <u>may</u> stay up until nine tonight.', 'pe'], ['Visitors <u>may</u> take photos in this room.', 'pe'],
        ['You <u>may</u> open your presents now.', 'pe'], ['<u>Can</u> I borrow your eraser, please?', 'pe'],
        ['The coach said we <u>could</u> go home early.', 'pe'], ['You <u>may</u> choose any seat on the bus.', 'pe'],
        ['It <u>might</u> snow tonight.', 'po'], ['The bus <u>may</u> be late because of the storm.', 'po'],
        ['That scratching noise <u>could</u> be a raccoon.', 'po'], ['We <u>might</u> visit Grandpa on Sunday.', 'po'],
        ['The library book <u>might</u> be under your bed.', 'po'], ['The game <u>might</u> be canceled if it rains.', 'po'],
        ['The puppy <u>might</u> be hungry.', 'po'], ['Our team <u>might</u> win the trophy this year.', 'po'],
        ['Those dark clouds <u>may</u> bring rain.', 'po'], ['The store <u>might</u> close early today.', 'po'],
        ['Maya <u>may</u> be at soccer practice right now.', 'po'], ['That old bridge <u>could</u> fall down someday.', 'po'],
        ['You <u>must</u> wear a seat belt in the car.', 'ne'], ['Swimmers <u>must</u> shower before entering the pool.', 'ne'],
        ['We <u>must</u> finish the project by Friday.', 'ne'], ['Plants <u>must</u> have sunlight to grow.', 'ne'],
        ['All visitors <u>must</u> sign in at the office.', 'ne'], ['You <u>must</u> wear a helmet on the skate ramp.', 'ne'],
        ['I <u>have to</u> feed the fish before school.', 'ne'], ['Players <u>must</u> stay inside the lines.', 'ne'],
        ['Everyone <u>must</u> leave the building during a fire drill.', 'ne'], ['We <u>have to</u> be quiet in the library.', 'ne'],
        ['You <u>must</u> show your ticket at the gate.', 'ne'], ['Drivers <u>must</u> stop at a red light.', 'ne'],
        ['You <u>should</u> drink water on hot days.', 'ad'], ['You <u>should</u> wear sunscreen at the beach.', 'ad'],
        ['Leo <u>should</u> rest his sprained ankle.', 'ad'], ['We <u>ought to</u> leave early to beat the traffic.', 'ad'],
        ['You <u>should</u> read the directions first.', 'ad'], ['Maybe you <u>should</u> ask the librarian for help.', 'ad'],
        ['Kids <u>should</u> get plenty of sleep.', 'ad'], ['You <u>ought to</u> try the mango smoothie.', 'ad'],
        ['You <u>should</u> practice a little every day.', 'ad'], ['We <u>should</u> bring an umbrella just in case.', 'ad'],
        ['You <u>should</u> apologize to your sister.', 'ad'], ['Hikers <u>should</u> carry a map and a whistle.', 'ad'],
    ];
    // Choose the modal for a meaning: [sentence, meaning, right]
    const CM = [
        ['Our new puppy ___ already sit on command.', 'ab', 'can'], ['Hummingbirds ___ fly backward.', 'ab', 'can'],
        ['My grandpa ___ fix almost anything.', 'ab', 'can'], ['When she was three, Ava ___ already swim.', 'ab', 'could'],
        ['Frogs ___ breathe through their skin.', 'ab', 'can'], ['I ___ touch my toes without bending my knees.', 'ab', 'can'],
        ['Owls ___ see well in the dark.', 'ab', 'can'], ['Leo ___ type faster than his dad.', 'ab', 'can'],
        ['Long ago, people ___ not fly in airplanes.', 'ab', 'could'], ['Kangaroos ___ jump very far.', 'ab', 'can'],
        ['You ___ go outside when your room is clean.', 'pe', 'may'], ['___ I use the bathroom, please?', 'pe', 'May'],
        ['Students ___ eat lunch in the garden on Fridays.', 'pe', 'may'], ['You ___ bring one friend to the party.', 'pe', 'may'],
        ['Visitors ___ touch the starfish in this tank.', 'pe', 'may'], ['___ we play outside after dinner?', 'pe', 'May'],
        ['You ___ choose any book from the shelf.', 'pe', 'may'], ['Campers ___ swim when a lifeguard is on duty.', 'pe', 'may'],
        ['___ I borrow your blue marker?', 'pe', 'May'], ['Children ___ ride the pony with a grown-up.', 'pe', 'may'],
        ['Take a jacket. It ___ get cold tonight.', 'po', 'might'], ['Don\'t wait for me. I ___ be late.', 'po', 'might'],
        ['The baby ___ wake up if we are loud.', 'po', 'might'], ['Check the closet. Your shoes ___ be in there.', 'po', 'might'],
        ['We ___ see a whale on the boat trip.', 'po', 'might'], ['The river ___ flood after all this rain.', 'po', 'might'],
        ['Grandma ___ visit us next month.', 'po', 'might'], ['That mushroom ___ be poisonous, so don\'t touch it.', 'po', 'might'],
        ['The concert tickets ___ sell out quickly.', 'po', 'might'], ['Our flight ___ be delayed by the snow.', 'po', 'might'],
        ['You ___ stop at a red light.', 'ne', 'must'], ['Every player ___ wear shin guards.', 'ne', 'must'],
        ['We ___ return our library books by Monday.', 'ne', 'must'], ['Fish ___ have water to live.', 'ne', 'must'],
        ['All bikes ___ have a bell and a light.', 'ne', 'must'], ['Passengers ___ stay seated while the bus is moving.', 'ne', 'must'],
        ['Drivers ___ have a license.', 'ne', 'must'], ['Dogs ___ stay on a leash in the park.', 'ne', 'must'],
        ['You ___ show your pass to enter the zoo.', 'ne', 'must'], ['Every student ___ take the safety test.', 'ne', 'must'],
        ['You look tired. You ___ go to bed early.', 'ad', 'should'], ['It\'s cold outside, so you ___ wear a hat.', 'ad', 'should'],
        ['You ___ check your work before you hand it in.', 'ad', 'should'], ['We ___ thank the bus driver.', 'ad', 'should'],
        ['You ___ try the blueberry pancakes. They are great!', 'ad', 'should'], ['You ___ stretch before you run.', 'ad', 'should'],
        ['If you feel sick, you ___ tell the nurse.', 'ad', 'should'], ['You ___ save some money for the trip.', 'ad', 'should'],
        ['Before a test, you ___ get a good night\'s sleep.', 'ad', 'should'], ['You ___ wear a hat in the sun.', 'ad', 'should'],
    ];
    const CM_WRONG = { ab: ['must', 'should', 'might'], pe: ['must', 'should', 'will'], po: ['must', 'should', 'will'], ne: ['might', 'may', 'could'], ad: ['might', 'may', 'can'] };
    const CM_CUE = { ab: 'ability', pe: 'permission', po: 'possibility — not sure', ne: 'necessity — a rule', ad: 'advice — a good idea' };

    // ── Modal mistakes: [base, he/she form, past, past participle, rest] ──
    const MV = [
        ['swim', 'swims', 'swam', 'swum', 'across the pool'], ['finish', 'finishes', 'finished', 'finished', 'the puzzle'],
        ['ride', 'rides', 'rode', 'ridden', 'a unicycle'], ['bake', 'bakes', 'baked', 'baked', 'a pie'],
        ['fix', 'fixes', 'fixed', 'fixed', 'the flat tire'], ['write', 'writes', 'wrote', 'written', 'a thank-you note'],
        ['call', 'calls', 'called', 'called', 'Grandma'], ['clean', 'cleans', 'cleaned', 'cleaned', 'the hamster cage'],
        ['take', 'takes', 'took', 'taken', 'the bus'], ['bring', 'brings', 'brought', 'brought', 'a snack'],
        ['wear', 'wears', 'wore', 'worn', 'a jacket'], ['go', 'goes', 'went', 'gone', 'to the dentist'],
        ['catch', 'catches', 'caught', 'caught', 'the early train'], ['eat', 'eats', 'ate', 'eaten', 'more vegetables'],
        ['study', 'studies', 'studied', 'studied', 'for the quiz'], ['sing', 'sings', 'sang', 'sung', 'the solo'],
        ['win', 'wins', 'won', 'won', 'the race'], ['tell', 'tells', 'told', 'told', 'the truth'],
        ['feed', 'feeds', 'fed', 'fed', 'the cat'], ['buy', 'buys', 'bought', 'bought', 'the tickets'],
    ];
    const MSUBJ = ['Maya', 'My brother', 'Our coach', 'He', 'She', 'Grandpa', 'Leo', 'The new student', 'Aunt Rosa', 'Kai'];
    const MODALS = ['can', 'will', 'should', 'must', 'might', 'could', 'may'];

    // ── Tense shifts: [sentence, wrong verb, right verb(s), tense] ──
    const SHIFT = [
        ['Leo opened the gate and walks into the yard.', 'walks', ['walked'], 'past'],
        ['We packed our bags and drive to the lake.', 'drive', ['drove'], 'past'],
        ['The puppy chased the ball and brings it back.', 'brings', ['brought'], 'past'],
        ['Maya finished her homework, and then she plays outside.', 'plays', ['played'], 'past'],
        ['The bell rang, and everyone runs to the door.', 'runs', ['ran'], 'past'],
        ['Dad cooked dinner while Mom sets the table.', 'sets', ['set', 'was setting'], 'past'],
        ['The wind howled all night, and the windows shake.', 'shake', ['shook'], 'past'],
        ['Grandpa told a joke, and we laugh for ten minutes.', 'laugh', ['laughed'], 'past'],
        ['Ava found a shell and puts it in her pocket.', 'puts', ['put'], 'past'],
        ['The team scored a goal, and the crowd cheers.', 'cheers', ['cheered'], 'past'],
        ['I woke up early and eat a big breakfast.', 'eat', ['ate'], 'past'],
        ['The kitten climbed the tree but can\'t get down.', 'can\'t', ['couldn\'t', 'could not'], 'past'],
        ['Jamal grabbed his skateboard and heads to the park.', 'heads', ['headed'], 'past'],
        ['The storm knocked out the power, so we light candles.', 'light', ['lit', 'lighted'], 'past'],
        ['Rosa wrote a letter and mails it to her cousin.', 'mails', ['mailed'], 'past'],
        ['The chef tasted the sauce and adds more salt.', 'adds', ['added'], 'past'],
        ['Yesterday we visited the museum and see a dinosaur skeleton.', 'see', ['saw'], 'past'],
        ['Our class planted seeds, and two weeks later they sprout.', 'sprout', ['sprouted'], 'past'],
        ['The kids built a fort and hide inside it.', 'hide', ['hid'], 'past'],
        ['Mom opened the oven, and the smell fills the kitchen.', 'fills', ['filled'], 'past'],
        ['Last summer we went camping and sleep in a tent.', 'sleep', ['slept'], 'past'],
        ['The bus stopped, and the kids climb aboard.', 'climb', ['climbed'], 'past'],
        ['Hana dropped her lunch tray, and everyone turns around.', 'turns', ['turned'], 'past'],
        ['Lena was reading a comic when the phone rings.', 'rings', ['rang'], 'past'],
        ['We were eating dinner when the lights go out.', 'go', ['went'], 'past'],
        ['While Dad was driving, we sing songs in the back seat.', 'sing', ['sang', 'were singing'], 'past'],
        ['The scientists studied the volcano and take many photos.', 'take', ['took'], 'past'],
        ['Theo threw the ball, and the dog catches it.', 'catches', ['caught'], 'past'],
        ['Last night the owl hooted, and our dog barks back.', 'barks', ['barked'], 'past'],
        ['The coach blew the whistle, and practice begins.', 'begins', ['began'], 'past'],
        ['I knocked on the door, but nobody answers.', 'answers', ['answered'], 'past'],
        ['After school, Priya practiced piano and then does her homework.', 'does', ['did'], 'past'],
        ['The snow melted, and the river rises.', 'rises', ['rose'], 'past'],
        ['Grandma knitted a hat and gives it to me.', 'gives', ['gave'], 'past'],
        ['The puppy is sleeping when the doorbell rang.', 'is sleeping', ['was sleeping', 'was'], 'past'],
        ['Our class is taking a test when the fire alarm went off.', 'is taking', ['was taking', 'was'], 'past'],
        ['The players were stretching when the coach blows the whistle.', 'blows', ['blew'], 'past'],
        ['Every morning Mia feeds the cat and watered the plants.', 'watered', ['waters'], 'present'],
        ['On Saturdays we go to the market and bought fresh bread.', 'bought', ['buy'], 'present'],
        ['My brother usually wakes up late and missed the bus.', 'missed', ['misses'], 'present'],
        ['Every spring the ducks return to the pond and built nests.', 'built', ['build'], 'present'],
        ['Each night Dad reads a chapter, and we listened closely.', 'listened', ['listen'], 'present'],
        ['Every day the mail carrier waves and smiled at us.', 'smiled', ['smiles'], 'present'],
        ['Right now the twins are playing chess, and Leo was watching.', 'was watching', ['is watching', 'is'], 'present'],
        ['Bees visit flowers and carried pollen from plant to plant.', 'carried', ['carry'], 'present'],
        ['At recess we play tag and ran around the field.', 'ran', ['run'], 'present'],
        ['The sun rises in the east and set in the west.', 'set', ['sets'], 'present'],
        ['Look! The baby is laughing, and the puppy was licking her toes.', 'was licking', ['is licking', 'is'], 'present'],
        ['Most mornings Grandpa walks to the park and fed the pigeons.', 'fed', ['feeds'], 'present'],
        ['Owls sleep during the day and hunted at night.', 'hunted', ['hunt'], 'present'],
        ['Every Friday our class sings a song and danced in a circle.', 'danced', ['dance'], 'present'],
        ['Tomorrow we will hike to the falls and had a picnic.', 'had', ['have', 'will have'], 'future'],
        ['Next week Grandma will visit, and she brought her famous pie.', 'brought', ['will bring'], 'future'],
    ];

    // ── Proofreading paragraphs: {right|wrong} slots ──
    const PARAS = [
        { t: 'The Camping Trip', tn: 'past', s: 'Last weekend my family {drove|drives} to the mountains. Dad {pitched|pitches} the tent near a stream. My sister and I {gathered|gather} sticks for the fire. At night we {roasted|roast} marshmallows. While we {were|are} telling stories, an owl hooted. I {fell|fall} asleep to the sound of the water.' },
        { t: 'The Science Fair', tn: 'past', s: 'Last Friday our school {held|holds} a science fair. Jamal {built|builds} a model volcano. When he {added|adds} the vinegar, red foam {poured|pours} down the sides. The judges {were|are} smiling as they watched. Jamal {won|wins} a blue ribbon.' },
        { t: 'The Lost Mitten', tn: 'past', s: 'On Monday it {snowed|snows} all day. Maya {wore|wears} her red mittens to school. At recess she {built|builds} a snowman with her friends. When the bell {rang|rings}, she noticed one mitten was gone. She {searched|searches} everywhere. The next morning the snowman {was|is} wearing it!' },
        { t: 'The Bake Sale', tn: 'past', s: 'Yesterday our class {had|has} a bake sale. Leo {brought|brings} three dozen cookies. Customers {lined|line} up before we opened. Ms. Park {counted|counts} the money at the end. We {raised|raise} ninety dollars for the animal shelter. Everyone {felt|feels} proud.' },
        { t: 'The Storm', tn: 'past', s: 'Last night a big storm {rolled|rolls} in. Thunder {shook|shakes} the windows. The power {went|goes} out at nine. We {were|are} playing cards by flashlight when the lights came back on. In the morning, branches {covered|cover} the yard. Dad and I {cleaned|clean} up for hours.' },
        { t: 'At the Aquarium', tn: 'past', s: 'Our class {took|takes} a field trip to the aquarium. A diver {fed|feeds} the sharks while we watched. The octopus {hid|hides} behind a rock. My friend Ana {touched|touches} a sea star in the touch tank. We {ate|eat} lunch by the penguins. On the bus ride home, everyone {was|is} talking about the octopus.' },
        { t: 'The Lemonade Stand', tn: 'past', s: 'Last July my brother and I {opened|open} a lemonade stand. We {squeezed|squeeze} twenty lemons. Our neighbors {stopped|stop} by all afternoon. The mail carrier {bought|buys} two cups. By five o\'clock we {were|are} out of lemonade. We {gave|give} half the money to the food bank.' },
        { t: 'Grandpa\'s Garden', tn: 'past', s: 'Last spring Grandpa {planted|plants} a vegetable garden. I {helped|help} him dig the rows. Every week we {pulled|pull} weeds together. In August the tomatoes {turned|turn} red. Grandpa {picked|picks} the biggest one for me. It {tasted|tastes} like sunshine.' },
        { t: 'The Soccer Game', tn: 'past', s: 'On Saturday our team {played|plays} the Hornets. Our goalie {blocked|blocks} three shots in the first half. Just before halftime, Mia {kicked|kicks} the ball into the net. The crowd {cheered|cheers} loudly. We {were|are} winning until the last minute. The game {ended|ends} in a tie.' },
        { t: 'The Talent Show', tn: 'past', s: 'Last night our school {hosted|hosts} a talent show. Kai {juggled|juggles} five balls. The twins {sang|sing} a duet. While Rosa {was|is} dancing, the music stopped. She {kept|keeps} dancing anyway. The audience {gave|gives} her a standing ovation.' },
        { t: 'A Day at the Beach', tn: 'past', s: 'Last Sunday we {spent|spend} the day at the beach. My little brother {dug|digs} a giant hole. Mom {relaxed|relaxes} under an umbrella. Dad and I {swam|swim} past the waves. A seagull {stole|steals} my sandwich! We {stayed|stay} until sunset.' },
        { t: 'Morning on the Farm', tn: 'present', s: 'Every morning Farmer Lopez {wakes|woke} up before the sun. She {feeds|fed} the chickens first. Her dog Scout {follows|followed} her everywhere. Then she {milks|milked} the cows. Her son {collects|collected} the eggs. By seven o\'clock, everyone {is|was} eating breakfast.' },
        { t: 'How Bees Make Honey', tn: 'present', s: 'Worker bees {visit|visited} hundreds of flowers each day. They {collect|collected} sweet nectar. Back at the hive, the bees {store|stored} the nectar in wax cells. They {fan|fanned} it with their wings. Slowly the nectar {turns|turned} into thick honey. The bees {eat|ate} the honey in winter.' },
        { t: 'Our Class Pet', tn: 'present', s: 'Our class {has|had} a pet hamster named Biscuit. Every day a different student {feeds|fed} him. Biscuit {sleeps|slept} most of the morning. In the afternoon he {runs|ran} on his wheel. Right now he {is|was} stuffing seeds into his cheeks. Everyone {loves|loved} Biscuit.' },
    ];
    const slotRe = /\{([^|}]+)\|([^}]+)\}/g;

    // ── Active and passive: [passive, active, doer, alternatives for the active] ──
    const PASS = [
        ['The nest was built by two robins.', 'Two robins built the nest.', 'two robins'],
        ['The cookies were eaten by the twins.', 'The twins ate the cookies.', 'the twins'],
        ['The window was broken by a baseball.', 'A baseball broke the window.', 'a baseball'],
        ['The letter was mailed by Grandpa on Friday.', 'Grandpa mailed the letter on Friday.', 'Grandpa'],
        ['The game was won by the Tigers.', 'The Tigers won the game.', 'the Tigers'],
        ['The cake was baked by my aunt.', 'My aunt baked the cake.', 'my aunt'],
        ['The song was sung by the whole class.', 'The whole class sang the song.', 'the whole class'],
        ['The fence was painted by Leo and Ava.', 'Leo and Ava painted the fence.', 'Leo and Ava'],
        ['The mouse was caught by the cat.', 'The cat caught the mouse.', 'the cat'],
        ['The play was written by a fifth grader.', 'A fifth grader wrote the play.', 'a fifth grader'],
        ['The old oak was hit by lightning.', 'Lightning hit the old oak.', 'lightning'],
        ['The bell is rung by the principal every morning.', 'The principal rings the bell every morning.', 'the principal'],
        ['The garden is watered by Mr. Cho.', 'Mr. Cho waters the garden.', 'Mr. Cho'],
        ['The puppies are fed by the twins.', 'The twins feed the puppies.', 'the twins'],
        ['The ball was kicked by Maya.', 'Maya kicked the ball.', 'Maya'],
        ['The picture was drawn by my little brother.', 'My little brother drew the picture.', 'my little brother'],
        ['The cave was discovered by two hikers.', 'Two hikers discovered the cave.', 'two hikers'],
        ['The dishes were washed by Dad.', 'Dad washed the dishes.', 'Dad'],
        ['The glass was knocked over by the cat.', 'The cat knocked over the glass.', 'the cat', ['The cat knocked the glass over.']],
        ['The rules were explained by the coach.', 'The coach explained the rules.', 'the coach'],
        ['The treasure map was found by Rosa.', 'Rosa found the treasure map.', 'Rosa'],
        ['The leaves were raked by our neighbors.', 'Our neighbors raked the leaves.', 'our neighbors'],
        ['The poem was read by Ms. Park.', 'Ms. Park read the poem.', 'Ms. Park'],
        ['The photos were taken by my uncle.', 'My uncle took the photos.', 'my uncle'],
        ['The sandcastle was washed away by a wave.', 'A wave washed away the sandcastle.', 'a wave', ['A wave washed the sandcastle away.']],
        ['The car was fixed by a mechanic.', 'A mechanic fixed the car.', 'a mechanic'],
        ['The goal was scored by Jamal.', 'Jamal scored the goal.', 'Jamal'],
        ['The kite was carried away by the wind.', 'The wind carried away the kite.', 'the wind', ['The wind carried the kite away.']],
        ['The dog is walked by Max every evening.', 'Max walks the dog every evening.', 'Max'],
        ['The boxes were carried by the movers.', 'The movers carried the boxes.', 'the movers'],
        ['The soup was stirred by the chef.', 'The chef stirred the soup.', 'the chef'],
        ['The flowers were picked by Grandma.', 'Grandma picked the flowers.', 'Grandma'],
        ['The race was won by a girl from our school.', 'A girl from our school won the race.', 'a girl from our school'],
        ['The windows are cleaned by a crew every spring.', 'A crew cleans the windows every spring.', 'a crew'],
        ['The door was opened by a robot.', 'A robot opened the door.', 'a robot'],
        ['The mural was painted by the art club.', 'The art club painted the mural.', 'the art club'],
        ['The seeds were planted by the first graders.', 'The first graders planted the seeds.', 'the first graders'],
        ['The eggs are collected by the farmer each morning.', 'The farmer collects the eggs each morning.', 'the farmer'],
        ['The tests were graded by Mr. Ruiz.', 'Mr. Ruiz graded the tests.', 'Mr. Ruiz'],
        ['The pizza was delivered by a woman on a bike.', 'A woman on a bike delivered the pizza.', 'a woman on a bike'],
        ['The sheep are guarded by a big white dog.', 'A big white dog guards the sheep.', 'a big white dog'],
        ['The banner was hung by the student council.', 'The student council hung the banner.', 'the student council'],
    ];
    // Passive with no doer, and active sentences that look tricky (was/were + -ing)
    const PASS_NODOER = [
        'The game was canceled.', 'Paper is made from wood.', 'The treasure was never found.', 'The old bridge was built long ago.',
        'Our school was closed for snow.', 'The winners will be announced tomorrow.', 'The window was broken overnight.', 'The cookies were eaten.',
        'Rice is grown in flooded fields.', 'Many languages are spoken in India.', 'My bike was stolen last week.', 'The trash is picked up every Tuesday.',
    ];
    const ACT_TRAP = [
        ['The dog was chasing the cat.', 'was chasing'], ['The kids were running to the bus.', 'were running'], ['Maya was painting the fence.', 'was painting'],
        ['The baby is sleeping in her crib.', 'is sleeping'], ['The players were cheering for the goalie.', 'were cheering'], ['Grandpa was fixing the sink.', 'was fixing'],
        ['The birds were singing in the trees.', 'were singing'], ['We were building a fort.', 'were building'], ['The wind was blowing hard.', 'was blowing'],
        ['Leo is reading a comic book.', 'is reading'], ['The chef was tasting the soup.', 'was tasting'], ['The cat is watching the fish tank.', 'is watching'],
    ];

    const OPEN = [
        { q: 'Imagine you are in a busy place (a park, a kitchen, a gym). Write four sentences about what people are doing <b>right now</b>. Use the <b>present progressive</b> (am/is/are + -ing) in each.', sample: 'A boy is flying a red kite. Two girls are jumping rope by the fountain. An old man is feeding the pigeons. His little dog is barking at them.', check: ['Every verb uses am/is/are + an -ing verb', 'The helper agrees with the subject (is for one, are for more)', '-ing spellings are correct (flying, jumping)', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences about a moment that was <b>interrupted</b>. Use the pattern "I was ___ing when ___."', sample: 'I was brushing my teeth when the power went out. My brothers were watching a movie when the dog knocked over the lamp.', check: ['Each sentence has was/were + -ing for the longer action', 'The interruption is in the simple past (went, knocked)', 'The helper agrees (I was, they were)', 'Capitals and end marks are correct'] },
        { q: 'Write three rules for a class library. Use <b>must</b> in one, <b>may</b> in one and <b>should</b> in one.', sample: 'Students must return books within two weeks. You may borrow three books at a time. You should handle the old books gently.', check: ['must = a rule that has to be followed', 'may = something that is allowed', 'should = good advice', 'The verb after each modal is the plain form (return, borrow, handle)'] },
        { q: 'A new student is joining your class. Write three pieces of advice using <b>should</b> or <b>ought to</b>.', sample: 'You should sit with us at lunch. You ought to try out for the chess club. You should ask Mr. Ruiz if you get lost.', check: ['Each sentence gives advice', 'should / ought to is followed by the plain verb', 'No "should of" and no -s after the modal', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences about what you <b>can</b> do now and two about what you <b>could</b> or <b>could not</b> do when you were little.', sample: 'Now I can ride a bike without training wheels. I can make my own breakfast. When I was four, I could not tie my shoes. I could sing the whole alphabet song, though.', check: ['can = ability now', 'could = ability in the past', 'The verb after can/could is the plain form', 'Capitals and end marks are correct'] },
        { q: 'Write a weather report for tomorrow. Use <b>will</b> for something sure, and <b>might</b> or <b>may</b> for something possible.', sample: 'Tomorrow will be cloudy in the morning. It might rain around lunchtime. The wind may get strong in the afternoon, so hold on to your hat!', check: ['will shows something certain', 'might / may shows something possible', 'Each modal is followed by the plain verb', 'Capitals and end marks are correct'] },
        { q: 'Write a five-sentence story that stays in the <b>past tense</b>. Use at least one <b>past progressive</b> verb (was/were + -ing).', sample: 'Last Saturday my cousin and I were building a fort in the woods. Suddenly we heard a loud crack. A huge branch fell right next to us! We grabbed our tools and ran home. Mom laughed when she heard the story.', check: ['Every verb tells about the past', 'At least one was/were + -ing verb', 'The tense never slips into the present', 'The story has a beginning, middle and end'] },
        { q: 'Write three sentences about what you <b>will be doing</b> tomorrow at three different times. Use the <b>future progressive</b>.', sample: 'At eight o\'clock tomorrow I will be riding the bus. At noon I will be eating lunch with my friends. At four o\'clock I will be practicing the trumpet.', check: ['Each sentence uses will be + -ing', 'Each sentence names a time', 'The -ing verbs are spelled correctly', 'Capitals and end marks are correct'] },
        { q: 'Rewrite these passive sentences in the <b>active voice</b>: <i>The cake was baked by Ana. The candles were lit by Dad. The birthday song was sung by everyone.</i>', sample: 'Ana baked the cake. Dad lit the candles. Everyone sang the birthday song.', check: ['Each sentence starts with the doer', 'The word by is gone', 'The verb keeps the past tense', 'Each new sentence is shorter than the old one'] },
        { q: 'Write a polite note asking a grown-up for permission. Use <b>May I</b> or <b>Could I</b> at least twice.', sample: 'Dear Ms. Lopez, may I use the art room at lunch on Friday? My friends and I are painting a poster for the bake sale. Could I also borrow some markers? Thank you!', check: ['At least two polite requests (May I…? Could I…?)', 'Each question ends with a question mark', 'The verb after the modal is the plain form', 'The note is polite and clear'] },
        { q: 'Write one sentence in the <b>passive voice</b> where the doer is unknown, and one sentence in the <b>active voice</b> where you name the doer.', sample: 'Passive: My bike was stolen from the school rack. Active: A police officer found it two days later.', check: ['The passive sentence uses was/were + a past participle', 'The passive sentence does not need a "by" phrase', 'The active sentence starts with the doer', 'Capitals and end marks are correct'] },
        { q: 'Write a diary entry (4–5 sentences) about yesterday. Keep it in the past tense and use was or were + -ing at least once.', sample: 'Yesterday was the best day of the week. In the morning I was reading on the porch when a deer walked into our yard. It stared at me for a whole minute. Then it jumped over the fence and vanished. I told everyone at dinner.', check: ['Every verb tells about yesterday', 'At least one was/were + -ing verb', 'No slips into the present tense', 'Capitals and end marks are correct'] },
    ];

    function pickSV(rng) { return [rng.pick(SUBJ), rng.pick(V)]; }

    LA.register({
        course: 'grammar',
        id: 16,
        goals: [
            'Build the <b>progressive tenses</b> — am/is/are, was/were or will be + <b>-ing</b> — and choose between simple and progressive.',
            'Use <b>modal helpers</b> (can, could, may, might, must, should, will, would) to show ability, permission, possibility, necessity and advice.',
            'Follow the modal rules: plain verb after the modal, no -s, no <i>to</i>, never "should <s>of</s>".',
            'Keep a sentence or story in <b>one tense</b>, and find and fix tense shifts.',
            'Stretch: tell <b>active</b> from <b>passive</b> voice and turn passive sentences into active ones.',
        ],
        reminder: 'Progressive = be + -ing (is walking, was walking, will be walking). After a modal, use the plain verb: can swim, should have gone. Pick a tense and stay in it unless the time really changes.',
        tutorial: [
            {
                h: 'Progressive tenses: actions in progress',
                html: `<p>In Step 6 you learned the simple tenses (walk, walked, will walk). The <b>progressive</b> tenses show an action that is <b>in progress</b> — still going on.
                    Every progressive verb has two parts: a form of <b>be</b> + the <b>-ing</b> form of the main verb.</p>
                    <table><tr><th>Tense</th><th>Formula</th><th>Example</th><th>Meaning</th></tr>
                    <tr><td><span class="hl1">Present progressive</span></td><td>am / is / are + -ing</td><td>The twins <b>are swimming</b>.</td><td>happening right now</td></tr>
                    <tr><td><span class="hl2">Past progressive</span></td><td>was / were + -ing</td><td>I <b>was reading</b> when the lights went out.</td><td>was going on at a moment in the past</td></tr>
                    <tr><td><span class="hl3">Future progressive</span></td><td>will be + -ing</td><td>At noon we <b>will be hiking</b>.</td><td>will be going on at a future time</td></tr></table>
                    <div class="la-key"><b>The helper tells the time; the -ing verb tells the action.</b> is → now, was → past, will be → future.</div>
                    <div class="la-tip">Compare with the perfect tenses from Step 7: <i>has walked</i> = finished; <i>is walking</i> = still going on.</div>`,
            },
            {
                h: 'Build it right: two parts, matching helper, -ing spelling',
                html: `<p>Three things must be right in every progressive verb:</p>
                    <ol><li><b>Both parts are there.</b> "<s>He running</s>" is missing the helper → He <b>is</b> running. "<s>He is run</s>" is missing -ing → He is <b>running</b>.</li>
                    <li><b>The helper agrees with the subject.</b></li></ol>
                    <table><tr><th>Subject</th><th>Present</th><th>Past</th><th>Future</th></tr>
                    <tr><td>I</td><td>I <b>am</b> singing</td><td>I <b>was</b> singing</td><td>I <b>will be</b> singing</td></tr>
                    <tr><td>he, she, it, one person</td><td>she <b>is</b> singing</td><td>she <b>was</b> singing</td><td>she <b>will be</b> singing</td></tr>
                    <tr><td>we, you, they, more than one</td><td>they <b>are</b> singing</td><td>they <b>were</b> singing</td><td>they <b>will be</b> singing</td></tr></table>
                    <ol start="3"><li><b>The -ing form is spelled right</b> (Spelling Step 6): drop a silent e (bake → <b>baking</b>), double after one short vowel (run → <b>running</b>, plan → <b>planning</b>),
                    keep y (carry → <b>carrying</b>), ie → y (tie → <b>tying</b>, lie → <b>lying</b>).</li></ol>
                    <div class="la-warn"><b>Common mistakes:</b> "<s>We going</s>" → We <b>are</b> going. "<s>They was singing</s>" → They <b>were</b> singing. "<s>She is runing</s>" → running.</div>`,
            },
            {
                h: 'Simple or progressive?',
                html: `<p>Use the <b>simple present</b> for habits and facts. Use the <b>present progressive</b> for what is happening <b>now</b>. Clue words help.</p>
                    <div class="la-cols"><div><h4>Simple present: habits & facts</h4><p>every day, usually, often, always, on Saturdays<br>I <b>walk</b> to school every day.<br>Owls <b>hunt</b> at night.</p></div>
                    <div><h4>Present progressive: right now</h4><p>now, right now, at the moment, Look!, Listen!<br>I <b>am walking</b> to school now.<br>Look! An owl <b>is hunting</b>.</p></div></div>
                    <p>In the past, the <b>past progressive</b> shows a longer action that was going on when something else <b>interrupted</b> it. The interruption is in the simple past.</p>
                    <div class="la-rule">We <span class="hl2">were eating</span> dinner when the doorbell <span class="hl1">rang</span>. &nbsp;|&nbsp; While Dad <span class="hl2">was driving</span>, we <span class="hl1">sang</span> songs.</div>
                    <div class="la-warn"><b>Some verbs don't like -ing.</b> Verbs about knowing, wanting, liking and owning are almost always simple:
                    I <b>know</b> the answer (not <s>am knowing</s>). Leo <b>wants</b> a bike. This book <b>belongs</b> to me.</div>
                    <div class="la-chips"><span>know</span><span>understand</span><span>remember</span><span>want</span><span>need</span><span>like</span><span>love</span><span>hate</span><span>own</span><span>belong</span><span>contain</span><span>cost</span></div>`,
            },
            {
                h: 'Modal helpers add meaning',
                html: `<p><b>Modals</b> are helping verbs that add a shade of meaning to the main verb: can you? may you? must you?</p>
                    <table><tr><th>Meaning</th><th>Modals</th><th>Example</th></tr>
                    <tr><td><b>Ability</b> — able to</td><td>can, could (past)</td><td>Kenji <b>can</b> juggle. Grandma <b>could</b> read at four.</td></tr>
                    <tr><td><b>Permission</b> — allowed to</td><td>may, can, could</td><td><b>May</b> I sharpen my pencil? You <b>may</b> leave now.</td></tr>
                    <tr><td><b>Possibility</b> — maybe</td><td>might, may, could</td><td>It <b>might</b> snow tonight. That <b>could</b> be a raccoon.</td></tr>
                    <tr><td><b>Necessity</b> — have to</td><td>must, have to</td><td>You <b>must</b> wear a seat belt.</td></tr>
                    <tr><td><b>Advice</b> — a good idea</td><td>should, ought to</td><td>You <b>should</b> drink more water.</td></tr>
                    <tr><td><b>Future, promise</b></td><td>will</td><td>I <b>will</b> call you tomorrow.</td></tr>
                    <tr><td><b>Polite request, imagined result</b></td><td>would, could</td><td><b>Would</b> you help me? I <b>would</b> fly if I had wings.</td></tr></table>
                    <div class="la-cols"><div><h4>How sure?</h4><p>might → may → will<br>(less sure → certain)</p></div><div><h4>How strong?</h4><p>may → should → must<br>(allowed → good idea → required)</p></div></div>
                    <div class="la-tip"><b>can or may?</b> In formal writing and when asking a teacher, use <b>may</b> for permission: "<b>May</b> I go to the library?"
                    <i>Can</i> is about ability.</div>`,
            },
            {
                h: 'Three modal rules',
                html: `<ol><li><b>After a modal, use the plain verb</b> — no -s, no -ed, no <i>to</i>.<br>
                    She can <s>sings</s> → She can <b>sing</b>. &nbsp; We must <s>to go</s> → We must <b>go</b>. &nbsp; He will <s>went</s> → He will <b>go</b>.</li>
                    <li><b>Modals never change.</b> No -s, even with he or she: <s>He cans swim</s> → He <b>can</b> swim. (<i>Have to</i> is not a true modal, so it does change: she <b>has</b> to go.)</li>
                    <li><b>One modal at a time.</b> "<s>We might could go</s>" → We <b>might</b> go / We <b>could</b> go.</li></ol>
                    <div class="la-warn"><b>should of? No — should have!</b> When we talk fast, <i>should've</i> sounds like "should of." In writing it is always <b>have</b>:
                    should <b>have</b> gone, could <b>have</b> won, would <b>have</b> helped, must <b>have</b> forgotten, might <b>have</b> left.</div>
                    <div class="la-tip">Notice that <i>should have</i> is followed by the <b>past participle</b> (gone, eaten, written) — just like the perfect tenses in Step 7.</div>`,
            },
            {
                h: 'Stay in one tense',
                html: `<p>When you write, choose a tense at the start and <b>keep it</b>. Jumping between past and present without a reason confuses your reader.</p>
                    <table><tr><th>Shifty ✗</th><th>Steady ✓</th></tr>
                    <tr><td>We walked to the pond and <s>feed</s> the ducks.</td><td>We walked to the pond and <b>fed</b> the ducks.</td></tr>
                    <tr><td>Every morning Mia feeds the cat and <s>watered</s> the plants.</td><td>Every morning Mia feeds the cat and <b>waters</b> the plants.</td></tr>
                    <tr><td>The puppy <s>is</s> sleeping when the doorbell rang.</td><td>The puppy <b>was</b> sleeping when the doorbell rang.</td></tr></table>
                    <div class="la-key"><b>A real time change is fine.</b> "Yesterday we <b>painted</b> the fence; today it <b>looks</b> brand new." The time words
                    (<i>yesterday, today</i>) tell the reader the time changed.</div>
                    <div class="la-tip"><b>Story check:</b> most stories are told in the past. Read yours and put a finger on every verb. Does each one match the story's tense?
                    (Words inside quotation marks may be in any tense — people talk in the present.)</div>`,
            },
            {
                h: 'Stretch (grade 6): active and passive voice',
                html: `<p>In the <b>active voice</b>, the subject <b>does</b> the action. In the <b>passive voice</b>, the subject <b>receives</b> the action.</p>
                    <div class="la-cols"><div><h4>Active</h4><p><span class="hl1">The dog</span> <b>chased</b> the cat.<br><span class="hl1">Two robins</span> <b>built</b> the nest.</p></div>
                    <div><h4>Passive</h4><p><span class="hl3">The cat</span> <b>was chased</b> by the dog.<br><span class="hl3">The nest</span> <b>was built</b> by two robins.</p></div></div>
                    <div class="la-rule">Passive = a form of <b>be</b> + a <b>past participle</b> (was chased, is made, were eaten). The doer, if named, comes after <b>by</b>.</div>
                    <div class="la-warn"><b>Not every <i>was</i> is passive!</b> "The dog <b>was chasing</b> the cat" is past progressive (-ing) — the dog is still doing the action, so it is <b>active</b>.
                    Ask: <i>does the subject do the action, or does it receive it?</i></div>
                    <p><b>Active to the rescue:</b> active sentences are usually shorter and stronger. To turn passive into active, start with the doer (the word after <i>by</i>):
                    "The window was broken by a baseball" → "<b>A baseball broke</b> the window."</p>
                    <div class="la-tip">Passive is useful when the doer is unknown or unimportant: "My bike <b>was stolen</b>." "Paper <b>is made</b> from wood."</div>`,
            },
            {
                h: 'Putting it together: verb power check',
                html: `<ol><li><b>Progressive?</b> Is there a be-helper <i>and</i> an -ing verb? Does the helper agree (am/is/are, was/were)?</li>
                    <li><b>Simple or progressive?</b> Habit or fact → simple. Right now or interrupted → progressive. Knowing/wanting/owning → simple.</li>
                    <li><b>Modal?</b> Does it say what you mean (can, may, might, must, should)? Is the next verb plain? No "should of"!</li>
                    <li><b>Same tense?</b> Put a finger on every verb. Change it only when the time really changes.</li>
                    <li><b>Passive?</b> If a sentence feels wordy, try starting with the doer.</li></ol>
                    <div class="la-model">Last Saturday we <b>were waiting</b> for the bus when it <b>started</b> to rain. Mom <b>said</b> we <b>should have brought</b> umbrellas.
                    We <b>ran</b> to the library instead. The librarian <b>let</b> us stay, and she <b>showed</b> us a book about storms. Now I <b>can name</b> every kind of cloud,
                    and next time I <b>will be carrying</b> an umbrella!</div>`,
            },
        ],
        summary: [
            { topic: 'Progressive tenses', points: ['am/is/are + -ing: happening now', 'was/were + -ing: going on in the past (often interrupted)', 'will be + -ing: going on in the future'] },
            { topic: 'Simple or progressive', points: ['Habits and facts → simple (every day)', 'Right now → progressive (Look! now)', 'know, want, like, own → simple'] },
            { topic: 'Modals', points: ['can = ability · may = permission · might = possibility', 'must = necessity · should = advice', 'Plain verb after: can swim, should have gone'] },
            { topic: 'Tense and voice', points: ['Keep one tense unless the time changes', 'Passive = be + past participle; doer after by', 'Active starts with the doer: A baseball broke the window.'] },
        ],
        examples: [
            { title: 'Write the progressive form', q: 'Write the verb: "The kittens ___ (sleep, past progressive) in the basket."', steps: ['Past progressive = was/were + -ing.', '<i>Kittens</i> is plural, so use <i>were</i>.', 'sleep + ing = sleeping.'], answer: '<b>were sleeping</b>' },
            { title: 'Simple or progressive?', q: 'Choose: "Shh! The baby (sleeps / is sleeping)."', steps: ['<i>Shh!</i> tells us it is happening right now.', 'Right now → present progressive.', 'The baby is one → <i>is</i> + sleeping.'], answer: 'Shh! The baby <b>is sleeping</b>.' },
            { title: 'What does the modal mean?', q: 'What does <u>should</u> mean here? "You should wear a helmet when you skate."', steps: ['It is not a rule that you must follow (that would be <i>must</i>).', 'It is not about being able or being allowed.', 'It tells what is a good idea.'], answer: '<b>advice</b>' },
            { title: 'Fix the modal', q: 'Fix: "She can sings very well."', steps: ['<i>can</i> is a modal.', 'After a modal, use the plain verb — no -s.', 'sings → sing.'], answer: 'She can <b>sing</b> very well.' },
            { title: 'Find the tense shift', q: 'Which verb breaks the tense? "Leo opened the gate and walks in."', steps: ['<i>opened</i> is past, so the sentence is in the past.', '<i>walks</i> is present — it slipped.', 'Change it to the past: walked.'], answer: '<b>walked</b> (Leo opened the gate and walked in.)' },
            { title: 'Change the tense', q: 'Rewrite in the past progressive: "Ava paints a mural."', steps: ['Past progressive = was/were + -ing.', '<i>Ava</i> is one person → was.', 'paint + ing = painting.'], answer: 'Ava <b>was painting</b> a mural.' },
            { title: 'Passive to active', q: 'Rewrite in the active voice: "The cave paintings were found by four teenagers."', steps: ['Who did the finding? The doer is after <i>by</i>: four teenagers.', 'Start with the doer and use a past-tense verb: found.', 'The old subject (the cave paintings) becomes the object.'], answer: 'Four teenagers found the cave paintings.' },
        ],
        practice: [
            {
                id: 'name-tense', name: 'Name the tense', level: 1,
                directions: 'Name the tense of the underlined verb. Circle the letter.',
                gen(rng) {
                    const [[S, k], v] = pickSV(rng);
                    const t = rng.bool(0.6) ? rng.pick(TENSES.slice(3)) : rng.pick(TENSES.slice(0, 3));
                    const f = form(v, k, t);
                    return {
                        topic: 'v-' + v[0],
                        q: `${S} <u>${f}</u> ${v[4]}.`,
                        ans: LA.mc(null, t, TENSES, { keepOrder: true }),
                        hint: 'Is there a helper (am/is/are, was/were, will, will be)? Is there an -ing verb?',
                        sol: `<i>${f}</i>: ${TWHY[t]}.`,
                    };
                },
            },
            {
                id: 'choose-helper', name: 'Choose the helper', level: 1,
                directions: 'Choose the helping verb that completes the progressive verb.',
                gen(rng) {
                    const [[S, k], v] = pickSV(rng);
                    const past = rng.bool(0.5);
                    const cue = past ? rng.pick(['yesterday at noon', 'when the phone rang', 'last night at eight', 'when the storm began', 'all morning yesterday'])
                        : rng.pick(['right now', 'at the moment', 'today', 'this very minute']);
                    const right = past ? bePast(k) : beNow(k);
                    return {
                        topic: 'v-' + v[0],
                        q: `${S} ${LA.blank} ${v[1]} ${v[4]} ${cue}.`,
                        ans: LA.mc(null, right, ['am', 'is', 'are', 'was', 'were'], { keepOrder: true }),
                        hint: 'Is it happening now or in the past? Is the subject I, one person or thing, or more than one?',
                        sol: `<i>${cue}</i> → ${past ? 'past: was/were' : 'now: am/is/are'}. ${k === 'I' ? 'The subject is <i>I</i>' : k === 's' ? `<i>${S}</i> is one` : `<i>${S}</i> ${S === 'You' ? 'takes the plural form' : 'is more than one'}`} → <b>${right}</b>.`,
                    };
                },
            },
            {
                id: 'modal-meaning', name: 'What does the modal mean?', level: 1,
                directions: 'What does the underlined modal mean in each sentence? Circle the letter.',
                gen: LA.fromBank(MM, ([s, m]) => ({
                    q: s,
                    ans: LA.mc(null, MEAN[m], MEAN_LIST, { keepOrder: true }),
                    hint: 'Ask: is someone able to do it, allowed to do it, maybe going to do it, required to do it, or advised to do it?',
                    sol: `Here ${MWHY[m]}: <b>${MEAN[m]}</b>.`,
                })),
            },
            {
                id: 'write-prog', name: 'Write the progressive form', level: 2,
                directions: 'Write the verb in ( ) in the progressive tense named. Write both words (or all three).',
                gen(rng) {
                    const [[S, k], v] = pickSV(rng);
                    const t = rng.pick(TENSES.slice(3));
                    const ans = form(v, k, t);
                    return {
                        topic: 'v-' + v[0],
                        q: `${S} ${LA.blank} (${v[0]}, ${t}) ${v[4]}.`,
                        ans: LA.text(ans),
                        hint: `${t === 'present progressive' ? 'am/is/are' : t === 'past progressive' ? 'was/were' : 'will be'} + the -ing form. Check the subject and the -ing spelling.`,
                        sol: `${TWHY[t]}: <b>${ans}</b>. Spelling: ${ingWhy(v)}`,
                    };
                },
            },
            {
                id: 'simple-prog', name: 'Simple or progressive?', level: 2,
                directions: 'Choose the verb that fits. Look for clue words.',
                gen(rng) {
                    if (rng.bool(0.25)) {
                        const [s, right, wrong] = rng.pick(STATE);
                        return {
                            topic: 'st-' + right,
                            q: s.replace('___', LA.blank),
                            ans: LA.mc(rng, right, [wrong], { inline: true }),
                            hint: 'Is this verb an action, or is it about knowing, wanting, liking or owning?',
                            sol: `<i>${right.replace(/s$/, '')}</i> is a verb of knowing, wanting, liking or owning. These verbs are almost never progressive: <b>${right}</b>.`,
                        };
                    }
                    const [[S, k], v] = pickSV(rng);
                    const now = rng.bool(0.5);
                    const cue = now && (S === 'I' || S === 'You') ? rng.pick(['Right now,', 'At the moment,']) : rng.pick(now ? NOW_CUE : HABIT_CUE);
                    const simple = form(v, k, 'simple present'), prog = form(v, k, 'present progressive');
                    const subj = /[!]$/.test(cue) ? S : lowSubj(S);
                    return {
                        topic: 'v-' + v[0],
                        q: `${cue} ${subj} ${LA.blank} ${v[4]}.`,
                        ans: LA.mc(rng, now ? prog : simple, [now ? simple : prog], { inline: true }),
                        hint: 'Does the clue word show a habit (every…, usually) or something happening right now (Look!, right now)?',
                        sol: now ? `<i>${cue.replace(/[,!]$/, '')}</i> shows it is happening right now → present progressive: <b>${prog}</b>.`
                            : `<i>${cue}</i> shows a habit → simple present: <b>${simple}</b>.`,
                    };
                },
            },
            {
                id: 'choose-modal', name: 'Choose the modal', level: 2,
                directions: 'Choose the modal that gives the meaning in ( ).',
                gen: LA.fromBank(CM, ([s, m, right], rng) => {
                    const first = /^___/.test(s);
                    const wrong = rng.sample(CM_WRONG[m], 2).map(w => first ? cap(w) : w);
                    return {
                        topic: 'cm-' + s,
                        q: `${s.replace('___', LA.blank)} <i>(${CM_CUE[m]})</i>`,
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'ability → can/could; permission → may; possibility → might; necessity → must; advice → should.',
                        sol: `${cap(CM_CUE[m].split(' — ')[0])} → <b>${right}</b>: ${MWHY[m]}.`,
                    };
                }),
            },
            {
                id: 'fix-modal', name: 'Fix the modal mistake', level: 2,
                directions: 'Each sentence has one mistake with a modal. Rewrite the sentence correctly.',
                gen(rng) {
                    const S = rng.pick(MSUBJ);
                    const v = rng.pick(MV);
                    const kind = rng.pick(['s', 's', 'past', 'to', 'cans', 'of', 'of', 'double']);
                    let wrong, right, alts, sol;
                    if (kind === 'of') {
                        const m = rng.pick(['should', 'could', 'would', 'must', 'might']);
                        wrong = `${S} ${m} of ${v[3]} ${v[4]}.`; right = `${S} ${m} have ${v[3]} ${v[4]}.`;
                        sol = `Write <b>have</b>, not <i>of</i>: ${m} have ${v[3]}. ("${m}'ve" only sounds like "${m} of.")`;
                    } else if (kind === 'double') {
                        wrong = `${S} might could ${v[0]} ${v[4]}.`; right = `${S} might ${v[0]} ${v[4]}.`; alts = [right, `${S} could ${v[0]} ${v[4]}.`];
                        sol = 'Use only one modal at a time: <b>might</b> or <b>could</b>, not both.';
                    } else {
                        const m = kind === 'cans' ? rng.pick(['can', 'must', 'should', 'will']) : rng.pick(MODALS);
                        right = `${S} ${m} ${v[0]} ${v[4]}.`;
                        if (kind === 's') { wrong = `${S} ${m} ${v[1]} ${v[4]}.`; sol = `After <i>${m}</i>, use the plain verb with no -s: ${m} <b>${v[0]}</b>.`; }
                        else if (kind === 'past') {
                            if (v[2] === v[0]) return this.gen(rng);
                            wrong = `${S} ${m} ${v[2]} ${v[4]}.`; sol = `After <i>${m}</i>, use the plain verb, not the past form: ${m} <b>${v[0]}</b>.`;
                        } else if (kind === 'to') {
                            const mm = rng.pick(['must', 'can', 'should', 'will', 'might']);
                            right = `${S} ${mm} ${v[0]} ${v[4]}.`; wrong = `${S} ${mm} to ${v[0]} ${v[4]}.`;
                            sol = `No <i>to</i> after <i>${mm}</i>: ${mm} <b>${v[0]}</b>.`;
                        } else { wrong = `${S} ${m}s ${v[0]} ${v[4]}.`; sol = `Modals never add -s, even with he or she: <b>${m}</b> ${v[0]}.`; }
                    }
                    return {
                        topic: 'mv-' + v[0],
                        q: `"${wrong}"`,
                        ans: LA.rewrite(right, alts),
                        hint: 'Look at the modal and the verb after it. Plain verb? Only one modal? have, not of?',
                        sol: `${right} ${sol}`,
                    };
                },
            },
            {
                id: 'tense-shift', name: 'Find the tense shift', level: 2,
                directions: 'One verb slips out of the tense shown in ( ). Write that verb in the correct tense.',
                gen: LA.fromBank(SHIFT, ([s, wrong, right, tn]) => ({
                    q: `${s} <i>(${tn} tense)</i>`,
                    ans: LA.text(right[0], right),
                    hint: `The sentence should stay in the ${tn} tense. Put a finger on each verb: which one does not match?`,
                    sol: `<i>${wrong}</i> does not match the ${tn} tense of the rest of the sentence → <b>${right[0]}</b>.`,
                })),
            },
            {
                id: 'change-tense', name: 'Change the tense', level: 3,
                directions: 'Rewrite each sentence in the tense named. Keep every other word the same.',
                gen(rng) {
                    const [[S, k], v] = pickSV(rng);
                    const from = rng.pick(TENSES.slice(0, 3)), to = rng.pick(TENSES.slice(3));
                    const ans = `${S} ${form(v, k, to)} ${v[4]}.`;
                    return {
                        topic: 'v-' + v[0],
                        q: `"${S} ${form(v, k, from)} ${v[4]}." → <b>${to}</b>`,
                        ans: LA.rewrite(ans),
                        hint: `${to}: ${to === 'present progressive' ? 'am/is/are' : to === 'past progressive' ? 'was/were' : 'will be'} + -ing. Make the helper agree with the subject.`,
                        sol: `${ans} (${TWHY[to]})`,
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread for tense', level: 3,
                directions: 'Three of the underlined verbs slip into the wrong tense. Write the three correct verbs, in order, separated by commas.',
                gen(rng) {
                    const P = rng.pick(PARAS);
                    const slots = [...P.s.matchAll(slotRe)];
                    const bad = new Set(rng.sample(slots.map((_, i) => i), 3));
                    let i = 0;
                    const text = P.s.replace(slotRe, (_, r, w) => `<u>${bad.has(i++) ? w : r}</u>`);
                    const fixes = slots.map((m, k) => [k, m[1], m[2]]).filter(([k]) => bad.has(k));
                    return {
                        topic: 'para-' + P.t,
                        q: `<b>${P.t}</b> <i>(told in the ${P.tn} tense)</i><br>${text}`,
                        ans: LA.seq(fixes.map(f => f[1])),
                        hint: `The story is in the ${P.tn} tense. Check each underlined verb: does it match?`,
                        sol: fixes.map(f => `<s>${f[2]}</s> → <b>${f[1]}</b>`).join('; ') + '.',
                    };
                },
            },
            {
                id: 'active-passive', name: 'Active or passive?', level: 3,
                directions: 'Stretch: Is each sentence in the active voice or the passive voice? Circle the letter.',
                gen(rng) {
                    const r = rng.next();
                    let s, right, sol;
                    if (r < 0.35) { const e = rng.pick(PASS); s = e[0]; right = 'passive'; sol = `The subject receives the action, and the verb is be + past participle; the doer (<i>${e[2]}</i>) comes after <i>by</i>. <b>Passive.</b>`; }
                    else if (r < 0.6) { const e = rng.pick(PASS); s = e[1]; right = 'active'; sol = `The subject (<i>${e[2]}</i>) does the action. <b>Active.</b>`; }
                    else if (r < 0.8) { s = rng.pick(PASS_NODOER); right = 'passive'; sol = 'The subject receives the action: be + past participle. No doer is named. <b>Passive.</b>'; }
                    else { const e = rng.pick(ACT_TRAP); s = e[0]; right = 'active'; sol = `<i>${e[1]}</i> is a progressive verb (-ing), not a passive one. The subject is doing the action. <b>Active.</b>`; }
                    return {
                        topic: 'ap-' + s,
                        q: s,
                        ans: LA.choice2(right, ['active', 'passive']),
                        hint: 'Does the subject do the action, or receive it? Look for be + a past participle (was built, is made).',
                        sol,
                    };
                },
            },
            {
                id: 'passive-active', name: 'Make it active', level: 3,
                directions: 'Stretch: Rewrite each sentence in the active voice. Start with the doer and keep the same tense.',
                gen: LA.fromBank(PASS, ([p, a, doer, alts]) => ({
                    topic: 'ap-' + p,
                    q: p,
                    ans: LA.rewrite(a, [a, ...(alts || [])]),
                    hint: 'Who does the action? Find the words after "by." Start the sentence with them.',
                    sol: `The doer is <i>${doer}</i>, so it becomes the subject: ${a}`,
                })),
            },
            {
                id: 'write', name: 'Write with verb power', level: 3,
                directions: 'Write your answer on the lines. Then check it with the checklist.',
                gen: LA.fromBank(OPEN, o => ({
                    q: o.q,
                    ans: LA.open(o.sample, o.check, { lines: 5 }),
                    hint: 'Underline every verb. Check the helper, the -ing or plain form, and the tense.',
                    sol: 'Compare your sentences with the sample and the checklist. Many different answers are correct.',
                })),
            },
        ],
        assignment: [
            ['name-tense', 4], ['choose-helper', 4], ['modal-meaning', 5],
            ['write-prog', 4], ['simple-prog', 4], ['choose-modal', 4], ['fix-modal', 4], ['tense-shift', 4],
            ['change-tense', 3], ['proofread', 2], ['active-passive', 3], ['passive-active', 3], ['write', 1],
        ],
    });
})();
