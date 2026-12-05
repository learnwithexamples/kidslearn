/* Grammar · Step 6 · Verbs & Subject–Verb Agreement (grades 3–4). */
(function () {
    'use strict';
    const cap = LA.cap;
    const blankIn = s => s.replace('___', LA.blank);

    // ── Find the verb: one single-word verb per sentence ──
    const FIND = [
        ['The frog leaped onto a lily pad.', 'leaped'], ['Grandma knits warm scarves.', 'knits'], ['Our class planted a tree.', 'planted'],
        ['The wind howled all night.', 'howled'], ['Maya solved the riddle.', 'solved'], ['Seals swim in icy water.', 'swim'],
        ['The baby giggled at the puppy.', 'giggled'], ['I think about dinosaurs a lot.', 'think'], ['Dad grilled corn for dinner.', 'grilled'],
        ['The bell rings at noon.', 'rings'], ['The sky looks stormy.', 'looks'], ['Leo is my cousin.', 'is'],
        ['The kittens were sleepy.', 'were'], ['The soup tastes salty.', 'tastes'], ['Bees buzz around the flowers.', 'buzz'],
        ['The firefighters climbed the ladder.', 'climbed'], ['Ava remembered the answer.', 'remembered'], ['The river flows to the sea.', 'flows'],
        ['My brother snores loudly.', 'snores'], ['The crowd cheered for the team.', 'cheered'], ['Owls hunt at night.', 'hunt'],
        ['The pancakes smell delicious.', 'smell'], ['Rosa dreams about outer space.', 'dreams'], ['The band practiced after school.', 'practiced'],
        ['The volcano erupted with a roar.', 'erupted'], ['We collected shells on the beach.', 'collected'], ['Mr. Ito became our coach.', 'became'],
        ['The cat stretched in the sun.', 'stretched'], ['You seem tired today.', 'seem'], ['The astronauts floated in the capsule.', 'floated'],
        ['Jamal wondered about the stars.', 'wondered'], ['The puppy chewed my sneaker.', 'chewed'], ['Thunder rumbled in the distance.', 'rumbled'],
        ['The tomatoes are ripe.', 'are'], ['Kim painted a colorful mural.', 'painted'], ['The kids raced down the hill.', 'raced'],
        ['That joke was funny.', 'was'], ['The geese honked overhead.', 'honked'], ['Mom fixed the leaky faucet.', 'fixed'],
        ['The movie felt very long.', 'felt'], ['Penguins waddle across the ice.', 'waddle'], ['The scientist studied the fossil.', 'studied'],
        ['The children splashed in the puddles.', 'splashed'], ['A comet streaked across the sky.', 'streaked'], ['My aunt drives a yellow taxi.', 'drives'],
        ['The lemonade tasted sour.', 'tasted'], ['Our dog digs holes in the yard.', 'digs'], ['The baby seems sleepy.', 'seems'],
        ['Hector caught the ball with one hand.', 'caught'], ['The fans clapped for the singer.', 'clapped'], ['Sara hopes for snow.', 'hopes'],
        ['The squirrel nibbled an acorn.', 'nibbled'], ['Grandpa whistled a happy tune.', 'whistled'], ['The bread smells fresh.', 'smells'],
        ['Leaves fall in autumn.', 'fall'], ['The lion yawned in the shade.', 'yawned'], ['I am the line leader today.', 'am'],
        ['The ice cream melted quickly.', 'melted'], ['Kenji knows every state capital.', 'knows'], ['The kite soared above the trees.', 'soared'],
    ];

    // ── Action or linking? ──
    const AL = [
        ['The soup <u>smells</u> delicious.', 'L'], ['The dog <u>smells</u> the flowers.', 'A'], ['Kara <u>became</u> captain of the team.', 'L'],
        ['The baker <u>tasted</u> the frosting.', 'A'], ['The frosting <u>tastes</u> sweet.', 'L'], ['The sky <u>looks</u> cloudy.', 'L'],
        ['Grandpa <u>looked</u> through the telescope.', 'A'], ['The kitten <u>feels</u> soft.', 'L'], ['I <u>felt</u> the kitten\'s soft fur.', 'A'],
        ['The leaves <u>turned</u> red in October.', 'L'], ['Ben <u>turned</u> the doorknob.', 'A'], ['The music <u>sounds</u> beautiful.', 'L'],
        ['The guard <u>sounded</u> the alarm.', 'A'], ['My sister <u>is</u> a great swimmer.', 'L'], ['The cookies <u>were</u> warm.', 'L'],
        ['We <u>are</u> ready for the trip.', 'L'], ['I <u>am</u> nine years old.', 'L'], ['The twins <u>seem</u> happy.', 'L'],
        ['The sunflowers <u>grew</u> tall.', 'L'], ['Farmer Joe <u>grew</u> pumpkins.', 'A'], ['The players <u>ran</u> onto the field.', 'A'],
        ['The chef <u>chopped</u> the onions.', 'A'], ['Leo <u>was</u> late for the bus.', 'L'], ['Ana <u>kicked</u> the ball.', 'A'],
        ['The water <u>felt</u> cold.', 'L'], ['The detective <u>looked</u> for clues.', 'A'], ['The bread <u>smells</u> fresh.', 'L'],
        ['The bear <u>smelled</u> the honey.', 'A'], ['The caterpillar <u>became</u> a butterfly.', 'L'], ['Owen <u>remembered</u> his lunch.', 'A'],
        ['You <u>look</u> happy today.', 'L'], ['The chorus <u>sang</u> loudly.', 'A'], ['The lemonade <u>tasted</u> sour.', 'L'],
        ['Dad <u>tasted</u> the soup.', 'A'], ['The puppy <u>seems</u> hungry.', 'L'], ['The children <u>were</u> excited.', 'L'],
        ['Lena <u>felt</u> the bumpy bark.', 'A'], ['The ocean <u>appears</u> calm.', 'L'], ['Mia <u>thinks</u> about her answer.', 'A'],
        ['The baby <u>looks</u> sleepy.', 'L'], ['The scientists <u>studied</u> the rocks.', 'A'], ['Our dog <u>is</u> a beagle.', 'L'],
        ['The pie <u>smelled</u> wonderful.', 'L'], ['Mom <u>smelled</u> the roses.', 'A'], ['The baby <u>grew</u> sleepy after lunch.', 'L'],
        ['Rosa <u>grew</u> tomatoes on her balcony.', 'A'], ['The milk <u>turned</u> sour.', 'L'], ['Dad <u>turned</u> the steering wheel.', 'A'],
        ['The thunder <u>sounded</u> close.', 'L'], ['Max <u>sounded</u> the bell for lunch.', 'A'], ['The blanket <u>feels</u> fuzzy.', 'L'],
        ['The doctor <u>felt</u> my wrist.', 'A'], ['The puzzle <u>seemed</u> easy at first.', 'L'], ['The path <u>appeared</u> muddy.', 'L'],
        ['The chef <u>tastes</u> every sauce.', 'A'], ['These grapes <u>taste</u> sweet.', 'L'], ['Our coach <u>looks</u> worried.', 'L'],
        ['The owl <u>looked</u> down at us.', 'A'], ['The tadpole <u>became</u> a frog.', 'L'], ['I <u>was</u> the first one in line.', 'L'],
        ['The hikers <u>climbed</u> the steep hill.', 'A'], ['The storm <u>sounds</u> scary.', 'L'], ['Lucas <u>tasted</u> the salsa.', 'A'],
        ['The room <u>became</u> quiet.', 'L'], ['Nora <u>painted</u> a sunset.', 'A'], ['The kids <u>are</u> hungry.', 'L'],
    ];
    const BE = ['am', 'is', 'are', 'was', 'were'];

    // ── Helping verbs + main verb ──
    const HM = [
        ['We have finished our project.', ['have'], 'finished'], ['Sam will be leaving soon.', ['will', 'be'], 'leaving'],
        ['The kittens are sleeping in a basket.', ['are'], 'sleeping'], ['Can you hear the drums?', ['Can'], 'hear'],
        ['Maya was reading a mystery.', ['was'], 'reading'], ['The bus should arrive at eight.', ['should'], 'arrive'],
        ['I am learning the guitar.', ['am'], 'learning'], ['They had eaten all the grapes.', ['had'], 'eaten'],
        ['Our team might win the trophy.', ['might'], 'win'], ['Dad is cooking spaghetti.', ['is'], 'cooking'],
        ['You must wear a helmet.', ['must'], 'wear'], ['The birds were singing at dawn.', ['were'], 'singing'],
        ['Our class has visited the museum.', ['has'], 'visited'], ['Grandma could knit very fast.', ['could'], 'knit'],
        ['Does your dog know any tricks?', ['Does'], 'know'], ['The plane will land soon.', ['will'], 'land'],
        ['The puppies have been playing all day.', ['have', 'been'], 'playing'], ['Leo would like a sandwich.', ['would'], 'like'],
        ['The snow may melt by noon.', ['may'], 'melt'], ['The scientists were studying the volcano.', ['were'], 'studying'],
        ['I have seen that movie.', ['have'], 'seen'], ['Everyone should bring a snack.', ['should'], 'bring'],
        ['The baby is crying again.', ['is'], 'crying'], ['Ava had forgotten her lunch.', ['had'], 'forgotten'],
        ['The store will be closing early.', ['will', 'be'], 'closing'], ['Did you feed the fish?', ['Did'], 'feed'],
        ['The kids are building a sandcastle.', ['are'], 'building'], ['Jamal has practiced every day.', ['has'], 'practiced'],
        ['My cousins will visit in June.', ['will'], 'visit'], ['The crowd was cheering loudly.', ['was'], 'cheering'],
        ['You might need an umbrella.', ['might'], 'need'], ['Mom has been working late.', ['has', 'been'], 'working'],
        ['The geese were flying south.', ['were'], 'flying'], ['We can see the mountains from here.', ['can'], 'see'],
        ['The pie should cool for an hour.', ['should'], 'cool'], ['Rosa is writing a poem.', ['is'], 'writing'],
        ['They have planted tulips.', ['have'], 'planted'], ['Where did you find that shell?', ['did'], 'find'],
        ['The puppy is chewing my sock.', ['is'], 'chewing'], ['We will plant the seeds tomorrow.', ['will'], 'plant'],
        ['Have you finished your book?', ['Have'], 'finished'], ['The kids were laughing at the clown.', ['were'], 'laughing'],
        ['My sister can whistle loudly.', ['can'], 'whistle'], ['The train has left the station.', ['has'], 'left'],
        ['You should drink more water.', ['should'], 'drink'], ['Grandpa was fixing the fence.', ['was'], 'fixing'],
        ['The team had won every game.', ['had'], 'won'], ['I could hear the ocean.', ['could'], 'hear'],
        ['The leaves are falling fast.', ['are'], 'falling'], ['Will you help me with this box?', ['Will'], 'help'],
        ['The bakery might sell out soon.', ['might'], 'sell'], ['We have been waiting for an hour.', ['have', 'been'], 'waiting'],
        ['Does the library open early?', ['Does'], 'open'], ['The cat must have escaped.', ['must', 'have'], 'escaped'],
    ];

    // ── Regular verbs for tense work: [base, -s form, past, words after the verb] ──
    const REG = [
        ['walk', 'walks', 'walked', 'to the library'], ['play', 'plays', 'played', 'chess with Grandpa'], ['plant', 'plants', 'planted', 'tomatoes'],
        ['paint', 'paints', 'painted', 'pictures of birds'], ['bake', 'bakes', 'baked', 'banana bread'], ['clean', 'cleans', 'cleaned', 'the hamster cage'],
        ['watch', 'watches', 'watched', 'the soccer game'], ['fix', 'fixes', 'fixed', 'bikes in the garage'], ['carry', 'carries', 'carried', 'the groceries'],
        ['wash', 'washes', 'washed', 'the dishes'], ['visit', 'visits', 'visited', 'the aquarium'], ['help', 'helps', 'helped', 'Dad in the garden'],
        ['study', 'studies', 'studied', 'for the spelling test'], ['climb', 'climbs', 'climbed', 'the rope in gym'], ['pick', 'picks', 'picked', 'strawberries'],
        ['practice', 'practices', 'practiced', 'the piano'], ['mix', 'mixes', 'mixed', 'the pancake batter'], ['jump', 'jumps', 'jumped', 'rope at recess'],
        ['cook', 'cooks', 'cooked', 'dinner'], ['dance', 'dances', 'danced', 'in the kitchen'], ['hurry', 'hurries', 'hurried', 'to the bus stop'],
        ['kick', 'kicks', 'kicked', 'the ball'], ['rake', 'rakes', 'raked', 'the leaves'], ['stop', 'stops', 'stopped', 'at the corner'],
        ['hop', 'hops', 'hopped', 'over the puddles'], ['plan', 'plans', 'planned', 'a picnic'], ['brush', 'brushes', 'brushed', 'the horse'],
        ['fry', 'fries', 'fried', 'eggs'], ['juggle', 'juggles', 'juggled', 'three oranges'], ['open', 'opens', 'opened', 'the mail'],
        ['water', 'waters', 'watered', 'the garden'], ['call', 'calls', 'called', 'Grandma'], ['pet', 'pets', 'petted', 'the goats at the farm'],
        ['reach', 'reaches', 'reached', 'the top shelf'], ['fill', 'fills', 'filled', 'the bird feeder'], ['fold', 'folds', 'folded', 'the laundry'],
        ['copy', 'copies', 'copied', 'the spelling words'], ['scrub', 'scrubs', 'scrubbed', 'the floor'], ['shop', 'shops', 'shopped', 'for shoes'],
        ['wave', 'waves', 'waved', 'to the crowd'], ['guess', 'guesses', 'guessed', 'the answer'], ['empty', 'empties', 'emptied', 'the trash'],
        ['wrap', 'wraps', 'wrapped', 'presents'], ['skate', 'skates', 'skated', 'at the rink'], ['listen', 'listens', 'listened', 'to music'],
    ];
    // Subjects: [words, kind] kind: s = he/she/it, p = they, I, you
    const SUBJ = [
        ['Maya', 's'], ['My brother', 's'], ['The coach', 's'], ['Grandpa', 's'], ['Our teacher', 's'], ['He', 's'], ['She', 's'], ['Dr. Lee', 's'],
        ['I', 'I'], ['We', 'p'], ['The twins', 'p'], ['My cousins', 'p'], ['They', 'p'], ['Our neighbors', 'p'], ['You', 'you'],
    ];
    const CUE = {
        past: ['Yesterday', 'Last Saturday', 'Last week', 'Two days ago', 'Last summer'],
        present: ['Every Saturday', 'Every week', 'On Sundays', 'Most days', 'Every afternoon'],
        future: ['Tomorrow', 'Next Saturday', 'Next week', 'Next summer', 'Later today'],
    };
    const subjAfterCue = S => (S === 'I' ? 'I' : /^(My|Our|The|He|She|We|They|You)\b/.test(S) ? S.charAt(0).toLowerCase() + S.slice(1) : S);
    const verbFor = (v, kind, tense) => tense === 'past' ? v[2] : tense === 'future' ? `will ${v[0]}` : kind === 's' ? v[1] : v[0];

    // ── Adding -s / -es / -ies ──
    const S_VERBS = [
        ['watch', 'watches', 'ch'], ['catch', 'catches', 'ch'], ['teach', 'teaches', 'ch'], ['reach', 'reaches', 'ch'], ['push', 'pushes', 'sh'],
        ['wash', 'washes', 'sh'], ['brush', 'brushes', 'sh'], ['wish', 'wishes', 'sh'], ['kiss', 'kisses', 'ss'], ['miss', 'misses', 'ss'],
        ['guess', 'guesses', 'ss'], ['pass', 'passes', 'ss'], ['fix', 'fixes', 'x'], ['mix', 'mixes', 'x'], ['relax', 'relaxes', 'x'],
        ['carry', 'carries', 'cy'], ['hurry', 'hurries', 'cy'], ['fly', 'flies', 'cy'],
        ['cry', 'cries', 'cy'], ['try', 'tries', 'cy'], ['study', 'studies', 'cy'], ['worry', 'worries', 'cy'], ['copy', 'copies', 'cy'],
        ['play', 'plays', 'vy'], ['enjoy', 'enjoys', 'vy'], ['stay', 'stays', 'vy'], ['obey', 'obeys', 'vy'], ['say', 'says', 'vy'], ['spray', 'sprays', 'vy'],
        ['go', 'goes', 'o'], ['do', 'does', 'o'], ['have', 'has', 'irr'], ['touch', 'touches', 'ch'], ['crash', 'crashes', 'sh'], ['toss', 'tosses', 'ss'],
        ['jump', 'jumps', 'plain'], ['sing', 'sings', 'plain'], ['bake', 'bakes', 'plain'], ['swim', 'swims', 'plain'], ['read', 'reads', 'plain'],
        ['laugh', 'laughs', 'plain'], ['climb', 'climbs', 'plain'], ['skip', 'skips', 'plain'],
    ];
    const S_WHY = {
        ch: v => `<i>${v}</i> ends in ch, so add <b>-es</b>.`, sh: v => `<i>${v}</i> ends in sh, so add <b>-es</b>.`, ss: v => `<i>${v}</i> ends in ss, so add <b>-es</b>.`,
        x: v => `<i>${v}</i> ends in x, so add <b>-es</b>.`, z: v => `<i>${v}</i> ends in z, so add <b>-es</b>.`,
        cy: v => `<i>${v}</i> ends in a consonant + y: change y to i and add <b>-es</b>.`, vy: v => `<i>${v}</i> ends in a vowel + y: just add <b>-s</b>.`,
        o: v => `<i>${v}</i> ends in o, so add <b>-es</b>.`, irr: () => '<i>have</i> is special: he/she/it <b>has</b>.', plain: v => `Most verbs just add <b>-s</b>: ${v} → ${v}s.`,
    };
    const S_PEOPLE = ['he', 'she', 'Maya', 'my dad', 'Leo', 'our coach', 'Ms. Kim', 'Grandpa', 'my sister'];

    // ── Basic agreement frames ──
    const AG_SUBJ = {
        s: ['Maya', 'My brother', 'The coach', 'Our teacher', 'He', 'She', 'Grandpa', 'Dr. Lee', 'Aunt Rosa', 'Mr. Ortiz'],
        p: ['The twins', 'My cousins', 'We', 'They', 'Our neighbors', 'The kids', 'My parents', 'The players'],
        I: ['I'], you: ['You'],
    };
    const AG_V = [
        ['walk', 'walks', 'to school'], ['play', 'plays', 'chess on Fridays'], ['like', 'likes', 'spicy food'], ['need', 'needs', 'a new backpack'],
        ['want', 'wants', 'a snack'], ['read', 'reads', 'comic books'], ['ride', 'rides', 'the bus'], ['sing', 'sings', 'in the choir'],
        ['eat', 'eats', 'lunch at noon'], ['watch', 'watches', 'the stars'], ['wash', 'washes', 'the car on Saturdays'], ['fix', 'fixes', 'old bikes'],
        ['carry', 'carries', 'a water bottle'], ['study', 'studies', 'every night'], ['hurry', 'hurries', 'to the bus'], ['brush', 'brushes', 'the dog'],
        ['catch', 'catches', 'the ball'], ['teach', 'teaches', 'swimming lessons'], ['enjoy', 'enjoys', 'puzzles'], ['bake', 'bakes', 'bread'],
        ['go', 'goes', 'to bed early'], ['do', 'does', 'homework after dinner'], ['know', 'knows', 'the answer'], ['make', 'makes', 'pancakes'],
    ];
    const agreeWhy = (kind, S, right) => ({
        s: `<i>${S}</i> is one person (like <i>he</i> or <i>she</i>), so use the he/she form: <b>${right}</b>.`,
        p: `<i>${S}</i> is more than one (like <i>they</i>), so no -s: <b>${right}</b>.`,
        I: `The subject is <i>I</i>: <b>${right}</b>. (I am, I was, I have, I don't — no -s.)`,
        you: `The subject is <i>you</i>: <b>${right}</b>. (You are, you were, you have, you don't — no -s.)`,
    }[kind]);

    // ── Agreement traps: [sentence, correct, wrong, why] ──
    const TRAP = [
        ['The box of crayons ___ on the desk.', 'is', 'are', 'Cross out <i>of crayons</i>. The subject is <i>box</i> — one.'],
        ['The stories in this book ___ funny.', 'are', 'is', 'Cross out <i>in this book</i>. The subject is <i>stories</i> — more than one.'],
        ['The bag of apples ___ heavy.', 'is', 'are', 'Cross out <i>of apples</i>. The subject is <i>bag</i> — one.'],
        ['The girls in my class ___ soccer at recess.', 'play', 'plays', 'Cross out <i>in my class</i>. The subject is <i>girls</i> — more than one.'],
        ['The boy with the red sneakers ___ very fast.', 'runs', 'run', 'Cross out <i>with the red sneakers</i>. The subject is <i>boy</i> — one.'],
        ['The books on the top shelf ___ dusty.', 'are', 'is', 'Cross out <i>on the top shelf</i>. The subject is <i>books</i> — more than one.'],
        ['A bowl of cherries ___ on the counter.', 'sits', 'sit', 'Cross out <i>of cherries</i>. The subject is <i>bowl</i> — one.'],
        ['The leader of the scouts ___ a loud whistle.', 'blows', 'blow', 'Cross out <i>of the scouts</i>. The subject is <i>leader</i> — one.'],
        ['The cookies in the jar ___ chocolate chips.', 'have', 'has', 'Cross out <i>in the jar</i>. The subject is <i>cookies</i> — more than one.'],
        ['The key to the lockers ___ missing.', 'is', 'are', 'Cross out <i>to the lockers</i>. The subject is <i>key</i> — one.'],
        ['The pictures on the wall ___ crooked.', 'are', 'is', 'Cross out <i>on the wall</i>. The subject is <i>pictures</i> — more than one.'],
        ['One of my friends ___ a pet snake.', 'has', 'have', 'Cross out <i>of my friends</i>. The subject is <i>one</i>.'],
        ['The kids on the bus ___ singing.', 'are', 'is', 'Cross out <i>on the bus</i>. The subject is <i>kids</i> — more than one.'],
        ['The nest of baby birds ___ in the oak tree.', 'is', 'are', 'Cross out <i>of baby birds</i>. The subject is <i>nest</i> — one.'],
        ['The players on the team ___ blue jerseys.', 'wear', 'wears', 'Cross out <i>on the team</i>. The subject is <i>players</i> — more than one.'],
        ['The teacher of the twins ___ from Texas.', 'is', 'are', 'Cross out <i>of the twins</i>. The subject is <i>teacher</i> — one.'],
        ['The windows in the classroom ___ open.', 'are', 'is', 'Cross out <i>in the classroom</i>. The subject is <i>windows</i> — more than one.'],
        ['The color of the leaves ___ in the fall.', 'changes', 'change', 'Cross out <i>of the leaves</i>. The subject is <i>color</i> — one.'],
        ['The puppies in the window ___ at everyone.', 'bark', 'barks', 'Cross out <i>in the window</i>. The subject is <i>puppies</i> — more than one.'],
        ['The basket of kittens ___ by the fire.', 'sits', 'sit', 'Cross out <i>of kittens</i>. The subject is <i>basket</i> — one.'],
        ['Maya and Leo ___ to school.', 'walk', 'walks', 'Two subjects joined by <i>and</i> make a plural subject.'],
        ['My dog and my cat ___ on the couch.', 'sleep', 'sleeps', 'Two subjects joined by <i>and</i> make a plural subject.'],
        ['Salt and pepper ___ on the table.', 'are', 'is', 'Two subjects joined by <i>and</i> make a plural subject.'],
        ['Either Dad or my sisters ___ the dishes.', 'wash', 'washes', 'With <i>or</i>, the verb agrees with the nearer subject: <i>sisters</i> (more than one).'],
        ['Either my sisters or Dad ___ the dishes.', 'washes', 'wash', 'With <i>or</i>, the verb agrees with the nearer subject: <i>Dad</i> (one).'],
        ['Neither the cats nor the dog ___ a bath.', 'wants', 'want', 'With <i>nor</i>, the verb agrees with the nearer subject: <i>dog</i> (one).'],
        ['Neither the dog nor the cats ___ a bath.', 'want', 'wants', 'With <i>nor</i>, the verb agrees with the nearer subject: <i>cats</i> (more than one).'],
        ['Grandma or Grandpa ___ us to practice.', 'drives', 'drive', 'With <i>or</i>, only one of them drives: the nearer subject <i>Grandpa</i> is one.'],
        ['The teacher and the students ___ ready.', 'are', 'is', 'Two subjects joined by <i>and</i> make a plural subject.'],
        ['Pizza or tacos ___ fine with me.', 'are', 'is', 'With <i>or</i>, the verb agrees with the nearer subject: <i>tacos</i> (more than one).'],
        ['Tacos or pizza ___ fine with me.', 'is', 'are', 'With <i>or</i>, the verb agrees with the nearer subject: <i>pizza</i> (one).'],
        ['Ana and her brother ___ the piano.', 'play', 'plays', 'Two subjects joined by <i>and</i> make a plural subject.'],
        ['A lion and a tiger ___ at the zoo.', 'live', 'lives', 'Two subjects joined by <i>and</i> make a plural subject.'],
        ['Lena or Max ___ the class pet home each weekend.', 'takes', 'take', 'With <i>or</i>, only one of them takes it: the nearer subject <i>Max</i> is one.'],
        ['There ___ three eggs left.', 'are', 'is', 'Find the subject after the verb: <i>eggs</i> — more than one.'],
        ['There ___ a spider in the bathtub.', 'is', 'are', 'Find the subject after the verb: <i>spider</i> — one.'],
        ['Here ___ the tickets for the show.', 'are', 'is', 'Find the subject after the verb: <i>tickets</i> — more than one.'],
        ['Here ___ your library book.', 'is', 'are', 'Find the subject after the verb: <i>book</i> — one.'],
        ['There ___ two puppies in the yard.', 'are', 'is', 'Find the subject after the verb: <i>puppies</i> — more than one.'],
        ['There ___ a rainbow over the lake.', 'is', 'are', 'Find the subject after the verb: <i>rainbow</i> — one.'],
        ['There ___ many stars in the sky tonight.', 'are', 'is', 'Find the subject after the verb: <i>stars</i> — more than one.'],
        ['Here ___ the cookies you asked for.', 'come', 'comes', 'Find the subject after the verb: <i>cookies</i> — more than one.'],
        ['There ___ only one slice of pie left.', 'is', 'are', 'Find the subject after the verb: <i>slice</i> — one.'],
        ['There ___ lots of shells on this beach.', 'are', 'is', 'Find the subject after the verb: <i>shells</i> — more than one.'],
        ['___ the twins coming to the party?', 'Are', 'Is', 'In a question, find the subject after the verb: <i>twins</i> — more than one.'],
        ['___ your sister play the violin?', 'Does', 'Do', 'In a question, find the subject: <i>sister</i> — one.'],
        ['Where ___ the scissors?', 'are', 'is', 'In a question, find the subject: <i>scissors</i> — always plural.'],
        ['___ your parents know about the trip?', 'Do', 'Does', 'In a question, find the subject: <i>parents</i> — more than one.'],
        ['When ___ the bus come?', 'does', 'do', 'In a question, find the subject: <i>bus</i> — one.'],
        ['Why ___ the geese fly south?', 'do', 'does', 'In a question, find the subject: <i>geese</i> — more than one.'],
        ['___ Grandpa have a vegetable garden?', 'Does', 'Do', 'In a question, find the subject: <i>Grandpa</i> — one.'],
        ['He ___ like loud music.', "doesn't", "don't", '<i>He</i> takes <i>doesn\'t</i> (does not). "He don\'t" is a common mistake.'],
        ['My brothers ___ eat mushrooms.', "don't", "doesn't", '<i>Brothers</i> is plural, so use <i>don\'t</i> (do not).'],
        ['The puppy ___ want to take a bath.', "doesn't", "don't", '<i>Puppy</i> is one, so use <i>doesn\'t</i> (does not).'],
        ['We ___ have school on Monday.', "don't", "doesn't", '<i>We</i> takes <i>don\'t</i> (do not).'],
        ['It ___ matter who goes first.', "doesn't", "don't", '<i>It</i> takes <i>doesn\'t</i> (does not).'],
        ['Mom ___ drink coffee.', "doesn't", "don't", '<i>Mom</i> is one person, so use <i>doesn\'t</i> (does not).'],
        ['I ___ know the answer.', "don't", "doesn't", '<i>I</i> takes <i>don\'t</i> (do not).'],
        ['She ___ remember the password.', "doesn't", "don't", '<i>She</i> takes <i>doesn\'t</i> (does not).'],
        ['The flowers in the vase ___ wilting.', 'are', 'is', 'Cross out <i>in the vase</i>. The subject is <i>flowers</i> — more than one.'],
        ['The jar of pickles ___ hard to open.', 'is', 'are', 'Cross out <i>of pickles</i>. The subject is <i>jar</i> — one.'],
        ['The dogs next door ___ every morning.', 'bark', 'barks', 'Cross out <i>next door</i>. The subject is <i>dogs</i> — more than one.'],
        ['The man with the balloons ___ at the park.', 'works', 'work', 'Cross out <i>with the balloons</i>. The subject is <i>man</i> — one.'],
        ['The shoes under my bed ___ muddy.', 'are', 'is', 'Cross out <i>under my bed</i>. The subject is <i>shoes</i> — more than one.'],
        ['The sound of the drums ___ loud.', 'is', 'are', 'Cross out <i>of the drums</i>. The subject is <i>sound</i> — one.'],
        ['The students in Room 4 ___ a class pet.', 'have', 'has', 'Cross out <i>in Room 4</i>. The subject is <i>students</i> — more than one.'],
        ['A pack of wolves ___ in these woods.', 'lives', 'live', 'Cross out <i>of wolves</i>. The subject is <i>pack</i> — one group.'],
        ['My mom and my aunt ___ at the same hospital.', 'work', 'works', 'Two subjects joined by <i>and</i> make a plural subject.'],
        ['The cat and her kittens ___ in the barn.', 'sleep', 'sleeps', 'Two subjects joined by <i>and</i> make a plural subject.'],
        ['Either the twins or Leo ___ the dog.', 'walks', 'walk', 'With <i>or</i>, the verb agrees with the nearer subject: <i>Leo</i> (one).'],
        ['Either Leo or the twins ___ the dog.', 'walk', 'walks', 'With <i>or</i>, the verb agrees with the nearer subject: <i>twins</i> (more than one).'],
        ['There ___ a hole in my sock.', 'is', 'are', 'Find the subject after the verb: <i>hole</i> — one.'],
        ['There ___ ten kids on the bus.', 'are', 'is', 'Find the subject after the verb: <i>kids</i> — more than one.'],
        ['Here ___ the map of the trail.', 'is', 'are', 'Find the subject after the verb: <i>map</i> — one.'],
        ['___ the cookies ready yet?', 'Are', 'Is', 'In a question, find the subject after the verb: <i>cookies</i> — more than one.'],
        ['___ your brother like baseball?', 'Does', 'Do', 'In a question, find the subject: <i>brother</i> — one.'],
        ['Why ___ the baby cry at night?', 'does', 'do', 'In a question, find the subject: <i>baby</i> — one.'],
        ['Ms. Lee ___ have a dog.', "doesn't", "don't", '<i>Ms. Lee</i> is one person, so use <i>doesn\'t</i> (does not).'],
        ['The twins ___ like spicy food.', "don't", "doesn't", '<i>Twins</i> is plural, so use <i>don\'t</i> (do not).'],
    ];

    // ── Daily-language-review sentences ──
    const DLR = [
        { w: 'he dont know where the tickets is', r: "He doesn't know where the tickets are.", f: ['he → He', "dont → doesn't (he takes doesn't)", 'is → are (tickets is plural)', 'add a period'] },
        { w: 'my cousins was at the park on sunday', r: 'My cousins were at the park on Sunday.', f: ['my → My', 'was → were (cousins is plural)', 'sunday → Sunday', 'add a period'] },
        { w: 'there is three eggs in the basket', r: 'There are three eggs in the basket.', f: ['there → There', 'is → are (eggs is plural)', 'add a period'] },
        { w: 'the box of markers are on mrs. lopezs desk', r: "The box of markers is on Mrs. Lopez's desk.", f: ['the → The', 'are → is (the subject is box)', "mrs. lopezs → Mrs. Lopez's", 'add a period'] },
        { w: 'we was late for the bus yesterday', r: 'We were late for the bus yesterday.', f: ['we → We', 'was → were', 'add a period'] },
        { w: 'does the twins like pizza', r: 'Do the twins like pizza?', f: ['does → Do (twins is plural; capital at the start)', 'add a question mark'] },
        { w: 'maya and leo walks to school every day', r: 'Maya and Leo walk to school every day.', f: ['maya → Maya', 'leo → Leo', 'walks → walk (Maya and Leo = they)', 'add a period'] },
        { w: 'my sister dont like thunderstorms', r: "My sister doesn't like thunderstorms.", f: ['my → My', "dont → doesn't", 'add a period'] },
        { w: 'the dogs barks at the mail carrier', r: 'The dogs bark at the mail carrier.', f: ['the → The', 'barks → bark (dogs is plural)', 'add a period'] },
        { w: 'yesterday we plant tomatoes in the garden', r: 'Yesterday we planted tomatoes in the garden.', alt: ['Yesterday, we planted tomatoes in the garden.'], f: ['yesterday → Yesterday', 'plant → planted (yesterday = past)', 'add a period'] },
        { w: 'tomorrow grandpa visit us', r: 'Tomorrow Grandpa will visit us.', alt: ['Tomorrow, Grandpa will visit us.'], f: ['tomorrow → Tomorrow', 'grandpa → Grandpa', 'visit → will visit (tomorrow = future)', 'add a period'] },
        { w: 'here is the books you wanted', r: 'Here are the books you wanted.', f: ['here → Here', 'is → are (books is plural)', 'add a period'] },
        { w: 'the students in my class is having a party', r: 'The students in my class are having a party.', f: ['the → The', 'is → are (the subject is students)', 'add a period'] },
        { w: 'neither the cats nor the dog want to go outside', r: 'Neither the cats nor the dog wants to go outside.', f: ['neither → Neither', 'want → wants (nearer subject: dog)', 'add a period'] },
        { w: 'mom have a meeting on tuesday', r: 'Mom has a meeting on Tuesday.', f: ['mom → Mom', 'have → has', 'tuesday → Tuesday', 'add a period'] },
        { w: 'it dont matter who goes first', r: "It doesn't matter who goes first.", f: ['it → It', "dont → doesn't", 'add a period'] },
        { w: 'the puppy chase its tail every morning', r: 'The puppy chases its tail every morning.', f: ['the → The', 'chase → chases (puppy is one)', 'add a period'] },
        { w: 'is your parents coming to the play', r: 'Are your parents coming to the play?', f: ['is → Are (parents is plural; capital at the start)', 'add a question mark'] },
        { w: 'our teacher fixs the printer', r: 'Our teacher fixes the printer.', f: ['our → Our', 'fixs → fixes (x → add -es)', 'add a period'] },
        { w: 'the baby crys when she is hungry', r: 'The baby cries when she is hungry.', f: ['the → The', 'crys → cries (y → i + es)', 'add a period'] },
        { w: 'leo and i is building a robot', r: 'Leo and I are building a robot.', f: ['leo → Leo', 'i → I', 'is → are (Leo and I = we)', 'add a period'] },
        { w: 'the flowers in the garden smells sweet', r: 'The flowers in the garden smell sweet.', f: ['the → The', 'smells → smell (the subject is flowers)', 'add a period'] },
        { w: 'where is the scissors', r: 'Where are the scissors?', f: ['where → Where', 'is → are (scissors is plural)', 'add a question mark'] },
        { w: 'there was two deer in our yard last night', r: 'There were two deer in our yard last night.', f: ['there → There', 'was → were (two deer)', 'add a period'] },
        { w: 'ana watchs the birds at the feeder', r: 'Ana watches the birds at the feeder.', f: ['ana → Ana', 'watchs → watches (ch → add -es)', 'add a period'] },
        { w: 'last week the class visit the fire station', r: 'Last week the class visited the fire station.', alt: ['Last week, the class visited the fire station.'], f: ['last → Last', 'visit → visited (last week = past)', 'add a period'] },
        { w: 'the cookies smells delicious', r: 'The cookies smell delicious.', f: ['the → The', 'smells → smell (cookies is plural)', 'add a period'] },
        { w: 'my brothers and me plays chess', r: 'My brothers and I play chess.', f: ['my → My', 'me → I (subject pronoun)', 'plays → play (brothers and I = we)', 'add a period'] },
        { w: 'do mr. kim teach fourth grade', r: 'Does Mr. Kim teach fourth grade?', f: ['do → Does (Mr. Kim is one; capital at the start)', 'mr. kim → Mr. Kim', 'add a question mark'] },
        { w: 'the geese flies south every winter', r: 'The geese fly south every winter.', f: ['the → The', 'flies → fly (geese is plural)', 'add a period'] },
        { w: 'one of the kittens have white paws', r: 'One of the kittens has white paws.', f: ['one → One', 'have → has (the subject is one)', 'add a period'] },
        { w: 'the kittens in the basket is asleep', r: 'The kittens in the basket are asleep.', f: ['the → The', 'is → are (the subject is kittens)', 'add a period'] },
        { w: 'my dad fixs bikes on saturdays', r: 'My dad fixes bikes on Saturdays.', f: ['my → My', 'fixs → fixes (x → add -es)', 'saturdays → Saturdays', 'add a period'] },
        { w: 'there is two cats on our porch', r: 'There are two cats on our porch.', f: ['there → There', 'is → are (cats is plural)', 'add a period'] },
        { w: 'do your sister play soccer', r: 'Does your sister play soccer?', f: ['do → Does (sister is one; capital at the start)', 'add a question mark'] },
        { w: 'yesterday ava bake cookies for grandma', r: 'Yesterday Ava baked cookies for Grandma.', alt: ['Yesterday, Ava baked cookies for Grandma.'], f: ['yesterday → Yesterday', 'ava → Ava', 'bake → baked (yesterday = past)', 'grandma → Grandma', 'add a period'] },
        { w: 'the twins doesnt like peas', r: "The twins don't like peas.", f: ['the → The', "doesnt → don't (twins is plural)", 'add a period'] },
        { w: 'one of my friends live in texas', r: 'One of my friends lives in Texas.', f: ['one → One', 'live → lives (the subject is one)', 'texas → Texas', 'add a period'] },
        { w: 'tomorrow we goes to the dentist', r: 'Tomorrow we will go to the dentist.', alt: ['Tomorrow, we will go to the dentist.'], f: ['tomorrow → Tomorrow', 'goes → will go (tomorrow = future)', 'add a period'] },
        { w: 'the bus carrys forty students', r: 'The bus carries forty students.', f: ['the → The', 'carrys → carries (y → i + es)', 'add a period'] },
        { w: 'here is the keys to the car', r: 'Here are the keys to the car.', f: ['here → Here', 'is → are (keys is plural)', 'add a period'] },
        { w: 'my friends and i was at the zoo on monday', r: 'My friends and I were at the zoo on Monday.', f: ['my → My', 'i → I', 'was → were (my friends and I = we)', 'monday → Monday', 'add a period'] },
        { w: 'the teacher and the principal is in the gym', r: 'The teacher and the principal are in the gym.', f: ['the → The', 'is → are (two subjects joined by and)', 'add a period'] },
        { w: 'why does the birds sing in the morning', r: 'Why do the birds sing in the morning?', f: ['why → Why', 'does → do (birds is plural)', 'add a question mark'] },
        { w: 'either mom or my brothers walks the dog', r: 'Either Mom or my brothers walk the dog.', f: ['either → Either', 'mom → Mom', 'walks → walk (nearer subject: brothers)', 'add a period'] },
        { w: 'grandma have a garden full of roses', r: 'Grandma has a garden full of roses.', f: ['grandma → Grandma', 'have → has (Grandma is one)', 'add a period'] },
        { w: 'last night we watch a movie with dad', r: 'Last night we watched a movie with Dad.', alt: ['Last night, we watched a movie with Dad.'], f: ['last → Last', 'watch → watched (last night = past)', 'dad → Dad', 'add a period'] },
        { w: 'the bag of oranges are heavy', r: 'The bag of oranges is heavy.', f: ['the → The', 'are → is (the subject is bag)', 'add a period'] },
        { w: 'mr. ruiz teach us music on fridays', r: 'Mr. Ruiz teaches us music on Fridays.', f: ['mr. ruiz → Mr. Ruiz', 'teach → teaches (Mr. Ruiz is one)', 'fridays → Fridays', 'add a period'] },
        { w: 'next summer we visits our aunt in ohio', r: 'Next summer we will visit our aunt in Ohio.', alt: ['Next summer, we will visit our aunt in Ohio.'], f: ['next → Next', 'visits → will visit (next summer = future)', 'ohio → Ohio', 'add a period'] },
    ];

    // ── Proofreading paragraphs: {right|wrong} slots ──
    const PARAS = [
        { t: "Grandpa's Farm", s: "My grandpa {lives|live} on a farm in Iowa. Every morning, he {feeds|feed} the chickens. His cows {are|is} very friendly. The barn cats {chase|chases} mice all day. My cousins and I {visit|visits} the farm every summer. Grandpa {doesn't|don't} let us drive the tractor alone." },
        { t: 'Science Club', s: 'Our science club {meets|meet} on Thursdays. The members of the club {are|is} building a weather station. Ms. Diaz {helps|help} us read the thermometer. There {are|is} two rain gauges on the roof. Jamal and Rosa {record|records} the data. Each chart {shows|show} how much rain fell.' },
        { t: 'The Night Sky', s: 'The stars {are|is} bright tonight. My sister {points|point} to the Big Dipper. The light from the stars {takes|take} years to reach us. Owls {hoot|hoots} in the trees nearby. Dad and I {count|counts} shooting stars. It {doesn\'t|don\'t} get better than this!' },
        { t: 'At the Aquarium', s: 'Last Saturday, we {visited|visit} the aquarium. A diver {waved|waves} to us from inside the shark tank. The jellyfish {were|was} glowing pink and blue. My little brother {pressed|presses} his nose against the glass. Then we {watched|watch} the sea otters play. Everyone {was|were} tired on the ride home.' },
        { t: 'The Bake Sale', s: 'Our class {is|are} having a bake sale today. The cookies on the table {look|looks} delicious. Mia and Theo {sell|sells} lemonade. A box of brownies {costs|cost} three dollars. There {are|is} cupcakes too. Everyone {wants|want} a treat!' },
        { t: 'Soccer Practice', s: "Coach Rivera {blows|blow} the whistle at four o'clock. The players {run|runs} two laps around the field. Then each player {kicks|kick} ten balls at the goal. Our goalie {doesn't|don't} let many balls in. My friends and I {stretch|stretches} after practice. Practice {ends|end} at five." },
        { t: 'Moving Day', s: 'Yesterday my family {moved|moves} to a new house. The movers {carried|carries} the heavy boxes. My new bedroom {was|were} empty and quiet. Dad {painted|paints} the walls blue. My cats {were|was} scared at first. Now they {love|loves} their sunny new window.' },
        { t: 'Monarch Butterflies', s: 'Monarch butterflies {travel|travels} thousands of miles. Each butterfly {weighs|weigh} less than a paper clip. The wings of a monarch {are|is} orange and black. In the fall, the butterflies {fly|flies} south to Mexico. A grown monarch {doesn\'t|don\'t} eat leaves. Scientists {tag|tags} the butterflies to track them.' },
        { t: 'The Library', s: 'The library on Elm Street {opens|open} at nine. The shelves near the door {hold|holds} new books. Mr. Ruiz {reads|read} stories to little kids on Saturdays. There {is|are} a fish tank in the corner. My friends and I {check|checks} out mysteries. The librarian always {knows|know} what we will like.' },
        { t: 'The School Garden', s: 'Our school garden {is|are} behind the gym. Every spring, the third graders {plant|plants} beans and peas. Mr. Cho {waters|water} the rows on weekends. The tomatoes in the corner {grow|grows} taller than the fence. There {are|is} three scarecrows by the gate. A rabbit {sneaks|sneak} in sometimes to nibble the lettuce.' },
        { t: 'Beach Day', s: 'Last summer, my family {visited|visits} the beach. My brothers {collected|collects} shells all morning. Mom {painted|paints} a picture of the waves. The water {was|were} cold, but we swam anyway. Dad {buried|burys} my feet in the sand. We {stayed|stay} until the sun went down.' },
        { t: 'Our Robot', s: 'My friends and I {are|is} building a robot. Its arms {move|moves} up and down. Kai {writes|write} the computer code. The wheels on the bottom {roll|rolls} across the floor. Sometimes the robot {crashes|crash} into the wall. Everyone {laughs|laugh} when that happens.' },
        { t: 'Hummingbirds', s: 'Hummingbirds {are|is} the smallest birds in the world. A hummingbird {flaps|flap} its wings more than fifty times a second. Its long beak {reaches|reach} deep inside flowers. Hummingbirds {drink|drinks} nectar and eat tiny insects. A ruby-throated hummingbird {weighs|weigh} less than a nickel. Many hummingbirds {fly|flies} south for the winter.' },
        { t: 'The Fire Drill', s: "Yesterday our school {had|has} a fire drill. The alarm {buzzed|buzzes} loudly at ten o'clock. Our teacher {opened|opens} the door, and we lined up. The students in my class {walked|walks} quietly outside. We {waited|wait} on the playground. The principal {thanked|thank} everyone for following the rules." },
        { t: "Grandma's Kitchen", s: "My grandma {bakes|bake} bread every Sunday. The smell of the loaves {fills|fill} the whole house. My cousins and I {help|helps} her knead the dough. Grandma {doesn't|don't} use a recipe. The cookies in her jar {are|is} always fresh. She {says|say} cooking is a kind of magic." },
        { t: 'Emperor Penguins', s: "Emperor penguins {live|lives} in Antarctica. A father penguin {keeps|keep} the egg warm on his feet. The mothers {travel|travels} to the sea to find fish. The wind on the ice {is|are} very cold. Baby penguins {huddle|huddles} together for warmth. A penguin {doesn't|don't} fly, but it {swims|swim} very fast." },
        { t: 'The Lost Dog', s: 'Last week, our dog Rufus {escaped|escapes} from the yard. My sister and I {searched|searches} the whole neighborhood. We {knocked|knock} on every door. A kind neighbor {called|calls} us at dinnertime. Rufus {was|were} asleep on her porch! We {hugged|hug} him and carried him home.' },
        { t: 'The Recycling Team', s: "Our class {has|have} a recycling team. Every Friday, two students {collect|collects} the paper bins. The bins in the hallway {fill|fills} up fast. Ms. Ortiz {weighs|weigh} the paper on a scale. There {is|are} a chart on the wall for our totals. Our class {wants|want} to beat last year's record." },
        { t: 'The Snowstorm', s: 'On Tuesday a big snowstorm {covered|covers} our town. The schools {closed|closes} for the day. My brother and I {played|plays} in the snow for hours. Dad {shoveled|shovels} the driveway twice. The snowdrifts by the fence {were|was} taller than my dog. At night we {warmed|warm} up with cocoa.' },
        { t: 'Honeybees', s: 'Honeybees {live|lives} together in a hive. Each hive {has|have} one queen. The worker bees {gather|gathers} nectar from flowers. A bee {does|do} a special dance to show the others where the flowers are. The honey in the hive {feeds|feed} the bees all winter. Farmers {need|needs} bees to help their crops grow.' },
        { t: 'Art Class', s: 'Art class {is|are} my favorite part of Wednesday. Ms. Park {shows|show} us a new artist every week. The paints in the cabinet {smell|smells} like crayons. My best friend and I {share|shares} a table. She {mixes|mix} colors better than anyone. There {are|is} paintings by every student on the wall.' },
        { t: 'The Marathon', s: 'Last spring, Aunt Rosa {trained|trains} for a marathon. She {jogged|jogs} every morning before work. On race day, crowds {lined|line} the streets. My cousins and I {cheered|cheers} at mile twenty. Aunt Rosa {crossed|crosses} the finish line with a big smile. Afterward, we {celebrated|celebrate} with pancakes.' },
        { t: 'Volcanoes', s: "A volcano {is|are} an opening in Earth's crust. Hot melted rock {rises|rise} from deep underground. When a volcano erupts, lava {flows|flow} down its sides. Clouds of ash {fill|fills} the sky. Scientists {study|studies} volcanoes to help keep people safe. There {are|is} more than one thousand active volcanoes on Earth." },
        { t: 'Field Day', s: "Field Day {is|are} the best day of the school year. The races {start|starts} at nine o'clock. Each team {wears|wear} a different color. My friends and I {run|runs} the relay. Parents on the sidelines {cheer|cheers} for every runner. Nobody {cares|care} who wins." },
    ];
    const slotRe = /\{([^|}]+)\|([^}]+)\}/g;

    const OPEN = [
        { q: 'Write three sentences about a hobby you enjoy: one in the <b>past</b> tense, one in the <b>present</b> tense, and one in the <b>future</b> tense. Underline each verb.', sample: 'Last year I <u>learned</u> to skateboard. Now I <u>practice</u> every afternoon. Next summer I <u>will try</u> the big ramp at the park.', check: ['One sentence tells what already happened (past, often -ed)', 'One tells what happens now or usually (present)', 'One tells what will happen (will + verb)', 'Each verb agrees with its subject'] },
        { q: 'Describe your favorite food in three sentences. Use a <b>linking verb</b> in each one (is, are, looks, smells, tastes, feels, seems).', sample: 'My grandma\'s dumplings are my favorite food. They smell like ginger and garlic. The soft wrappers taste a little sweet.', check: ['Each sentence has a linking verb', 'The word after the linking verb describes or renames the subject', 'Each verb agrees with its subject', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences about your plans for the weekend. Use a <b>helping verb</b> (will, can, might, should, must) in each one. Underline the helping verb.', sample: 'On Saturday I <u>might</u> visit the science museum. My brother and I <u>will</u> build a kite on Sunday.', check: ['Each sentence has a helping verb + a main verb', 'The main verb comes last in the verb phrase', 'The sentences tell about the future', 'Capitals and end marks are correct'] },
        { q: 'Look around the room. Write one sentence that begins with <b>There is</b> and one that begins with <b>There are</b>.', sample: 'There is a globe on the teacher\'s desk. There are twenty-four chairs in our classroom.', check: ['"There is" is followed by one thing', '"There are" is followed by more than one thing', 'Each sentence tells something true about the room', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences: one with a compound subject joined by <b>and</b>, and one with two subjects joined by <b>or</b>. Use present-tense verbs that agree.', sample: 'My dad and my uncle cook dinner on Sundays. Either my sister or my cousins walk the dog after school.', check: ['The "and" sentence uses a plural verb (no -s)', 'In the "or" sentence, the verb agrees with the nearer subject', 'Both verbs are in the present tense', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences where a phrase (like <i>in the jar</i> or <i>of my friends</i>) comes between the subject and the verb. Make the verb agree with the real subject.', sample: 'The marbles in the jar sparkle in the sun. The leader of the hikers carries a map.', check: ['Each sentence has a phrase between the subject and the verb', 'The verb agrees with the subject, not the noun in the phrase', 'You can cross out the phrase and the sentence still works', 'Capitals and end marks are correct'] },
        { q: 'Write four sentences about what someone in your family does every morning. Begin each sentence with <b>He</b>, <b>She</b>, or the person\'s name, and use present-tense verbs.', sample: 'My mom wakes up at six o\'clock. She makes coffee and reads the news. She brushes her teeth while the kettle boils. Then she hurries to the bus stop.', check: ['Every verb is in the present tense', 'Every verb has -s or -es because the subject is one person', 'Spelling is correct (brushes, hurries)', 'Capitals and end marks are correct'] },
        { q: 'Write three sentences about a thunderstorm. Use strong <b>action verbs</b> instead of plain ones like <i>went</i> or <i>was</i>.', sample: 'Lightning flashed across the dark sky. Thunder rumbled and shook the windows. Rain pounded the roof all night.', check: ['Each sentence has a strong action verb', 'The verbs paint a picture (flashed, pounded, rumbled)', 'All the verbs are in the same tense', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences that use the same verb, once as an <b>action verb</b> and once as a <b>linking verb</b>. Try <i>smell, taste, feel, look</i> or <i>grow</i>.', sample: 'I smelled the fresh bread on the counter. The bread smelled warm and buttery.', check: ['The same verb is used in both sentences', 'In the action sentence, someone does something', 'In the linking sentence, you can swap in is/was and it still makes sense', 'Capitals and end marks are correct'] },
        { q: 'Write a short paragraph (3–4 sentences) about something your class did last week. Keep every verb in the <b>past tense</b>.', sample: 'Last Friday our class visited the fire station. A firefighter showed us the hoses. We climbed into the big red truck. Everyone cheered when the siren wailed.', check: ['Every verb tells about the past', 'Regular past verbs end in -ed and are spelled correctly', 'The tense never switches to present or future', 'Capitals and end marks are correct'] },
        { q: 'Write one sentence with <b>doesn\'t</b> and one sentence with <b>don\'t</b>.', sample: 'My cat doesn\'t like the vacuum cleaner. My brothers don\'t like it either.', check: ['<i>doesn\'t</i> goes with one person or thing (he, she, it)', '<i>don\'t</i> goes with I, you, we, they, or more than one', 'Open each contraction to check: does not / do not', 'Capitals and end marks are correct'] },
        { q: 'Write three questions you could ask a new classmate. Begin them with <b>Do</b>, <b>Does</b>, and <b>Are</b>.', sample: 'Do you have any pets? Does your family like camping? Are your favorite books mysteries?', check: ['<i>Does</i> is used with one person or thing', '<i>Do</i> and <i>Are</i> are used with you or more than one', 'Turn each question into a statement to check the verb', 'Each question ends with a question mark'] },
        { q: 'Write two sentences with verb phrases: one with <b>is</b> or <b>are</b> + an -ing verb, and one with <b>has</b> or <b>have</b> + a past verb. Underline each verb phrase.', sample: 'My sister <u>is practicing</u> her lines for the play. We <u>have finished</u> all of our homework.', check: ['Each sentence has a helping verb and a main verb', 'The helping verb agrees with the subject (is/has for one, are/have for more)', 'The main verb comes last in the verb phrase', 'Capitals and end marks are correct'] },
        { q: 'Write three present-tense sentences about a sport: one with a <b>singular</b> subject, one with a <b>plural</b> subject, and one with a <b>compound</b> subject joined by <b>and</b>.', sample: 'Our goalie blocks almost every shot. The players stretch before every game. Mia and Jo pass the ball quickly.', check: ['The singular subject has a verb with -s', 'The plural subject has a verb without -s', 'The compound subject (with and) has a verb without -s', 'Capitals and end marks are correct'] },
    ];

    LA.register({
        course: 'grammar',
        id: 6,
        goals: [
            'Find <b>action verbs</b>, <b>linking verbs</b> and <b>helping verbs</b> — and use the swap test to tell action from linking.',
            'Write verbs in the <b>past, present and future</b> tense, using time clues and the right spelling (-s, -es, -ies, -ed).',
            'Make every verb <b>agree</b> with its subject: <i>the dog barks</i>, <i>the dogs bark</i>.',
            'Beat the agreement traps: phrases in the middle, <i>and/or</i>, <i>here/there</i>, questions, and <i>doesn\'t/don\'t</i>.',
        ],
        reminder: 'One subject (he, she, it, Maya) → verb with -s: she runs, he doesn\'t, it is. More than one, I or you → no -s: they run, I don\'t, we are. Cross out phrases like "of crayons" to find the real subject.',
        tutorial: [
            {
                h: 'What is a verb?',
                html: `<p>Every sentence needs a <b>verb</b>. Most verbs are <b>action verbs</b>: they tell what the subject <b>does</b>.</p>
                    <div class="la-chips"><span>run</span><span>splash</span><span>giggle</span><span>build</span><span>shout</span><span>throw</span><span>climb</span></div>
                    <p>Some actions are hard to see because they happen inside your head. They are still action verbs:</p>
                    <div class="la-chips"><span>think</span><span>wonder</span><span>remember</span><span>know</span><span>dream</span><span>want</span><span>hope</span></div>
                    <ul><li>The frog <span class="hl2">leaped</span> onto a lily pad.</li><li>Ava <span class="hl2">remembered</span> the answer.</li></ul>
                    <div class="la-tip"><b>Verb test:</b> put <i>I</i>, <i>she</i> or <i>they</i> in front of the word, or <i>yesterday</i> after it.
                    "She <i>leaps</i>," "she <i>leaped</i> yesterday" — <i>leap</i> is a verb. "She <i>happy</i>" doesn't work — <i>happy</i> is not a verb.</div>`,
            },
            {
                h: 'Linking verbs and the swap test',
                html: `<p>A <b>linking verb</b> shows no action. It <b>links</b> the subject to a word that names or describes it — like an equals sign.</p>
                    <div class="la-rule">Kara <span class="hl3">is</span> captain. → Kara = captain &nbsp;|&nbsp; The soup <span class="hl3">smells</span> delicious. → soup = delicious</div>
                    <table><tr><th>Always linking</th><th>Sometimes linking</th></tr>
                    <tr><td>am, is, are, was, were (forms of <i>be</i>), seem, become</td><td>look, feel, smell, taste, sound, appear, grow, turn</td></tr></table>
                    <p>The "sometimes" verbs can also be action verbs. Use the <b>swap test</b>: replace the verb with <i>is / are / was / were</i>.</p>
                    <table><tr><th>Sentence</th><th>Swap</th><th>Kind</th></tr>
                    <tr><td>The soup <b>smells</b> delicious.</td><td>The soup <i>is</i> delicious. ✓ makes sense</td><td>linking</td></tr>
                    <tr><td>The dog <b>smells</b> the flowers.</td><td>The dog <i>is</i> the flowers. ✗ silly!</td><td>action</td></tr>
                    <tr><td>The water <b>felt</b> cold.</td><td>The water <i>was</i> cold. ✓</td><td>linking</td></tr>
                    <tr><td>Lena <b>felt</b> the bark.</td><td>Lena <i>was</i> the bark. ✗</td><td>action</td></tr></table>`,
            },
            {
                h: 'Helping verbs make verb phrases',
                html: `<p>Sometimes the verb is more than one word. A <b>helping verb</b> comes before the <b>main verb</b> to make a <b>verb phrase</b>.
                    The main verb is always <b>last</b>.</p>
                    <div class="la-rule"><span class="hl4">will be</span> <span class="hl2">leaving</span> &nbsp;|&nbsp; <span class="hl4">has</span> <span class="hl2">finished</span> &nbsp;|&nbsp; <span class="hl4">can</span> <span class="hl2">swim</span></div>
                    <table><tr><th>Helping verbs to know</th></tr>
                    <tr><td>am, is, are, was, were, be, been · has, have, had · do, does, did · can, could, will, would, shall, should, may, might, must</td></tr></table>
                    <ul><li>Sam <span class="hl4">will be</span> <span class="hl2">leaving</span> soon.</li>
                    <li>The kittens <span class="hl4">are</span> <span class="hl2">sleeping</span>.</li></ul>
                    <div class="la-warn"><b>Watch out in questions:</b> the helping verb jumps to the front and the subject sits in the middle.
                    "<span class="hl4">Can</span> you <span class="hl2">hear</span> the drums?" — the verb phrase is <i>can hear</i>.</div>
                    <div class="la-tip"><i>Is, are, was, were, has, have, do</i> can be helping verbs <b>or</b> the main verb. "She <b>is</b> tall" (main, linking).
                    "She <b>is</b> running" (helping — <i>running</i> is the main verb).</div>`,
            },
            {
                h: 'Past, present and future',
                html: `<p>The <b>tense</b> of a verb tells <b>when</b> the action happens. Time clues help you choose.</p>
                    <table><tr><th>Tense</th><th>When</th><th>Time clues</th><th>Example</th></tr>
                    <tr><td>Past</td><td>already happened</td><td>yesterday, last week, ago</td><td>Yesterday Maya <b>walked</b> home.</td></tr>
                    <tr><td>Present</td><td>happens now or usually</td><td>every day, on Sundays, now</td><td>Every day Maya <b>walks</b> home.</td></tr>
                    <tr><td>Future</td><td>will happen</td><td>tomorrow, next week, later</td><td>Tomorrow Maya <b>will walk</b> home.</td></tr></table>
                    <p><b>Spelling helpers</b> (you learn these in the spelling course too):</p>
                    <ul><li>Present with he/she/it: add <b>-s</b> (walks), or <b>-es</b> after s, ss, sh, ch, x, z, o (wishes, fixes, goes).
                    Consonant + y → <b>-ies</b> (carry → carries). <i>have</i> → <b>has</b>.</li>
                    <li>Past: add <b>-ed</b>; drop a silent e (bake → baked), change consonant + y to i (carry → carried),
                    double a final consonant after one short vowel (stop → stopped).</li>
                    <li>Future: <b>will</b> + the plain verb (will carry). Never "will carried."</li></ul>
                    <div class="la-warn"><b>Don't switch tenses</b> in the middle of a story without a reason. "Yesterday we <b>went</b> to the zoo and
                    <s>see</s> <b>saw</b> a lion." (Irregular past verbs like <i>went, saw</i> are next lesson's topic.)</div>`,
            },
            {
                h: 'Subject–verb agreement',
                html: `<p>In the present tense, the verb must <b>agree</b> with (match) its subject.</p>
                    <div class="la-key"><b>The s-swap:</b> a plural <b>noun</b> usually ends in s, so its verb does <b>not</b>. A singular noun has no s,
                    so its verb <b>takes</b> the s. Only one of them gets the s!<br>
                    The dog bark<b>s</b>. &nbsp;→&nbsp; The dog<b>s</b> bark.</div>
                    <table><tr><th>Subject</th><th>Regular verb</th><th>be (now)</th><th>be (past)</th><th>have</th><th>do</th></tr>
                    <tr><td>I</td><td>I run</td><td>I am</td><td>I was</td><td>I have</td><td>I don't</td></tr>
                    <tr><td>you, we, they, plural nouns</td><td>they run</td><td>they are</td><td>they were</td><td>they have</td><td>they don't</td></tr>
                    <tr><td>he, she, it, one person or thing</td><td>she run<b>s</b></td><td>she is</td><td>she was</td><td>she has</td><td>she doesn't</td></tr></table>
                    <div class="la-warn"><b>Common mistakes:</b> "<s>he don't</s>" → he <b>doesn't</b>; "<s>we was</s>" → we <b>were</b>;
                    "<s>she have</s>" → she <b>has</b>; "<s>they is</s>" → they <b>are</b>.</div>`,
            },
            {
                h: 'Agreement traps',
                html: `<p>Find the <b>real</b> subject first. These four traps fool lots of writers:</p>
                    <ol><li><b>A phrase in the middle.</b> Cross it out! "The box <s>of crayons</s> <b>is</b> on the desk." The subject is <i>box</i>, not <i>crayons</i>.</li>
                    <li><b>Two subjects.</b> Joined by <b>and</b> → plural: "Maya and Leo <b>walk</b>." Joined by <b>or / nor</b> → match the subject
                    <b>nearer</b> to the verb: "Either Dad or my sisters <b>wash</b> the dishes." "Either my sisters or Dad <b>washes</b> the dishes."</li>
                    <li><b>Here and There.</b> The subject comes <b>after</b> the verb. "There <b>are</b> three <i>eggs</i>." "Here <b>is</b> your <i>book</i>."</li>
                    <li><b>Questions.</b> Turn the question into a statement: "(Do / Does) your sister play?" → "Your sister <i>does</i> play" → <b>Does</b>.</li></ol>
                    <div class="la-tip"><b>doesn't or don't?</b> Open the contraction: "He <i>do not</i>" sounds wrong; "He <i>does not</i>" sounds right → <b>doesn't</b>.</div>
                    <div class="la-warn">"There's three eggs" is a very common slip in speaking. In writing, use <b>There are</b> three eggs.</div>`,
            },
            {
                h: 'Putting it together: verb checklist',
                html: `<p>When you check the verbs in your writing, ask:</p>
                    <ol><li><b>Where is the verb?</b> Find every verb and verb phrase (helping verb + main verb).</li>
                    <li><b>Is the tense right?</b> Look for time clues. Keep the same tense unless the time changes.</li>
                    <li><b>Who is the subject?</b> Cross out phrases, look after <i>here/there</i>, and turn questions into statements.</li>
                    <li><b>Do they agree?</b> One → verb with -s (is, has, doesn't). More than one, I, you → no -s (are, have, don't).</li>
                    <li><b>Is it spelled right?</b> -es after s/sh/ch/x/z, -ies after consonant + y.</li></ol>
                    <div class="la-model">Every Saturday my grandpa <b>takes</b> me fishing. The poles in his truck <b>are</b> taller than I am. There <b>is</b> a
                    quiet spot by the dock. Grandpa <b>doesn't</b> talk much, but he <b>teaches</b> me a lot. Next week we <b>will try</b> a new lake.</div>`,
            },
        ],
        summary: [
            { topic: 'Kinds of verbs', points: ['Action: shows doing (jump, think)', 'Linking: connects subject to a describing word (is, seems, tastes)', 'Swap test: replace with is/are — still makes sense? linking'] },
            { topic: 'Helping verbs', points: ['Helping + main verb = verb phrase', 'Main verb comes last: will be leaving', 'In questions, the subject splits the phrase'] },
            { topic: 'Tenses', points: ['Past: walked (yesterday)', 'Present: walk/walks (every day)', 'Future: will walk (tomorrow)'] },
            { topic: 'Agreement', points: ['One → verb + s: she runs, he doesn\'t, it is', 'More / I / you → no s: they run, I don\'t, we are', 'Cross out phrases; or/nor → nearer subject; there are + plural'] },
        ],
        examples: [
            { title: 'Find the verb', q: 'Find the verb: "The firefighters climbed the ladder."', steps: ['Ask: what did the firefighters do?', 'They <i>climbed</i>.', 'Check: "they climbed yesterday" works — it is a verb.'], answer: '<b>climbed</b> (action verb)' },
            { title: 'Action or linking?', q: 'Is <b>tastes</b> action or linking? "The frosting tastes sweet."', steps: ['Swap in <i>is</i>: "The frosting is sweet."', 'That makes sense, and <i>sweet</i> describes the frosting.', 'So <i>tastes</i> links the subject to a describing word.'], answer: '<b>linking verb</b>' },
            { title: 'Helping and main verbs', q: 'Find the verb phrase: "Sam will be leaving soon."', steps: ['The main verb is the last verb word: <i>leaving</i>.', 'The words before it that help are <i>will</i> and <i>be</i>.', 'Verb phrase: <i>will be leaving</i>.'], answer: 'helping verbs: <b>will, be</b>; main verb: <b>leaving</b>' },
            { title: 'Use the time clue', q: 'Write <b>carry</b> in the correct tense: "Tomorrow Dad ___ the groceries."', steps: ['The time clue is <i>tomorrow</i> → future.', 'Future = will + the plain verb.', 'Write <i>will carry</i>.'], answer: '<b>will carry</b>' },
            { title: 'Make it agree', q: 'Choose: "The girls in my class (play / plays) soccer."', steps: ['Cross out the phrase <i>in my class</i>.', 'The subject is <i>girls</i> — more than one.', 'Plural subject → no -s on the verb.'], answer: 'The girls in my class <b>play</b> soccer.' },
            { title: 'There is or there are?', q: 'Choose: "There (is / are) three eggs left."', steps: ['After <i>there</i>, look for the subject after the verb.', 'The subject is <i>eggs</i> — more than one.', 'Plural → <i>are</i>.'], answer: 'There <b>are</b> three eggs left.' },
            { title: 'Correct the sentence (4 errors)', q: 'Correct: "he dont know where the tickets is"', steps: ['Capital at the start: <i>He</i>.', '<i>He</i> is one person → <i>doesn\'t</i> (does not).', '<i>Tickets</i> is plural → <i>are</i>. Add a period.'], answer: '<b>He doesn\'t know where the tickets are.</b>' },
        ],
        practice: [
            {
                id: 'find-verb', name: 'Find the verb', level: 1,
                directions: 'Write the verb in each sentence.',
                gen: LA.fromBank(FIND, ([s, v]) => ({
                    q: s,
                    ans: LA.text(v),
                    hint: 'Ask: what does (or did) the subject do — or what is it? Try putting "yesterday" or "every day" in the sentence.',
                    sol: `<b>${v}</b> is the verb. ${BE.includes(v) || ['looks', 'tastes', 'smell', 'seem', 'became', 'felt', 'tasted', 'seems', 'smells'].includes(v) ? 'It is a linking verb: it connects the subject to a word that describes or renames it.' : 'It is an action verb: it tells what the subject does.'}`,
                })),
            },
            {
                id: 'action-linking', name: 'Action or linking?', level: 1,
                directions: 'Is the underlined verb an action verb or a linking verb? Circle the letter.',
                gen: LA.fromBank(AL, ([s, k]) => {
                    const v = s.match(/<u>(\w+)<\/u>/)[1];
                    const be = BE.includes(v);
                    return {
                        q: s,
                        ans: LA.mc(null, k === 'A' ? 'action verb' : 'linking verb', ['action verb', 'linking verb'], { keepOrder: true }),
                        hint: 'Swap test: replace the verb with is, are, was or were. Does the sentence still make sense?',
                        sol: be ? `<i>${v}</i> is a form of <i>be</i>. Here it connects the subject to a word that names or describes it, so it is a <b>linking verb</b>.`
                            : k === 'L' ? `Swap in <i>is/are/was</i>: it still makes sense, and the word after it describes the subject. <b>Linking verb.</b>`
                                : ['remembered', 'thinks'].includes(v) ? `<i>${v}</i> is an action you can't see — it still tells what the subject does. <b>Action verb.</b>`
                                    : `Swap in <i>is/are/was</i>: the sentence becomes silly. The subject is doing something. <b>Action verb.</b>`,
                    };
                }),
            },
            {
                id: 'helping-main', name: 'Helping verb + main verb', level: 1,
                directions: 'Write the helping verb(s) and then the main verb, in order, separated by commas.',
                gen: LA.fromBank(HM, ([s, h, m]) => ({
                    q: s,
                    ans: LA.seq([...h, m]),
                    hint: 'The main verb is the last verb word. The helping verbs come right before it (in a question, the first one jumps to the front).',
                    sol: `Helping verb${h.length > 1 ? 's' : ''}: <b>${h.join(', ')}</b>; main verb: <b>${m}</b>. Verb phrase: <i>${[...h, m].join(' ').toLowerCase()}</i>.`,
                })),
            },
            {
                id: 'tense-name', name: 'Past, present or future?', level: 1,
                directions: 'What is the tense of the underlined verb? Circle the letter.',
                gen(rng) {
                    const tense = rng.pick(['past', 'present', 'future']);
                    const v = rng.pick(REG);
                    const [S, kind] = rng.pick(SUBJ);
                    const withCue = rng.bool(0.5);
                    const verb = verbFor(v, kind, tense);
                    const q = withCue ? `${rng.pick(CUE[tense])}, ${subjAfterCue(S)} <u>${verb}</u> ${v[3]}.` : `${S} <u>${verb}</u> ${v[3]}.`;
                    return {
                        topic: 'reg-' + v[0],
                        q,
                        ans: LA.mc(null, tense, ['past', 'present', 'future'], { keepOrder: true }),
                        hint: 'Does the verb end in -ed? Does it have will in front? Or is it happening now or every day?',
                        sol: tense === 'past' ? `<i>${verb}</i> ends in -ed: it already happened → <b>past</b>.` : tense === 'future' ? `<i>${verb}</i> uses <i>will</i>: it hasn't happened yet → <b>future</b>.` : `<i>${verb}</i> tells what happens now or usually → <b>present</b>.`,
                    };
                },
            },
            {
                id: 'add-s', name: 'Add -s, -es or -ies', level: 2,
                directions: 'Write the present-tense verb that goes with the subject.',
                gen(rng) {
                    const [base, form, k] = rng.pick(S_VERBS);
                    const who = rng.pick(S_PEOPLE);
                    return {
                        topic: 'sv-' + base,
                        q: `${b(base)} → ${who} ${LA.blank}`,
                        ans: LA.text(form),
                        hint: 'Look at the end of the verb: s, ss, sh, ch, x, z or o? A consonant + y? Or just add -s?',
                        sol: `${who} <b>${form}</b>. ${S_WHY[k](base)}`,
                    };
                },
            },
            {
                id: 'tense-write', name: 'Use the time clue', level: 2,
                directions: 'Write the verb in ( ) in the tense the time clue shows.',
                gen(rng) {
                    const tense = rng.pick(['past', 'present', 'future']);
                    const v = rng.pick(REG);
                    const [S, kind] = rng.pick(SUBJ);
                    const cue = rng.pick(CUE[tense]);
                    const ans = verbFor(v, kind, tense);
                    return {
                        topic: 'reg-' + v[0],
                        q: `${cue}, ${subjAfterCue(S)} ${LA.blank} (${v[0]}) ${v[3]}.`,
                        ans: LA.text(ans),
                        hint: `The time clue is <i>${cue.toLowerCase()}</i>. Did it already happen, does it happen regularly, or will it happen? Then check the subject.`,
                        sol: tense === 'past' ? `<i>${cue}</i> → past tense: <b>${ans}</b>.` : tense === 'future' ? `<i>${cue}</i> → future tense: will + verb = <b>${ans}</b>.`
                            : `<i>${cue}</i> → present tense. ${agreeWhy(kind, S, ans)}`,
                    };
                },
            },
            {
                id: 'agree', name: 'Make the verb agree', level: 2,
                directions: 'Choose the verb that agrees with the subject.',
                gen(rng) {
                    const kind = rng.pick(['s', 's', 'p', 'p', 'I', 'you']);
                    const S = rng.pick(AG_SUBJ[kind]);
                    const t = rng.int(0, 4);
                    let q, right, choices, keep = false, topic;
                    if (t <= 1) {
                        const [base, s3, rest] = rng.pick(AG_V);
                        topic = 'agv-' + base;
                        right = kind === 's' ? s3 : base;
                        q = `${S} ${LA.blank} ${rest}.`; choices = [base, s3];
                    } else if (t === 2) {
                        const [fr, past] = rng.pick([['ready for the game.', 0], ['at the beach yesterday.', 1], ['excited about the field trip.', 0], ['in the school play last year.', 1], ['very good at chess.', 0], ['late for practice on Monday.', 1]]);
                        if (past) { right = kind === 's' || kind === 'I' ? 'was' : 'were'; choices = ['was', 'were']; }
                        else { right = kind === 'I' ? 'am' : kind === 's' ? 'is' : 'are'; choices = ['am', 'is', 'are']; keep = true; }
                        q = `${S} ${LA.blank} ${fr}`;
                    } else if (t === 3) {
                        const rest = rng.pick(['a new puppy.', 'a cold.', 'two tickets to the show.', 'a red bike.', 'a lot of homework tonight.']);
                        right = kind === 's' ? 'has' : 'have'; choices = ['has', 'have'];
                        q = `${S} ${LA.blank} ${rest}`;
                    } else {
                        const rest = rng.pick(['like spinach.', 'want to go home yet.', 'know the way to the park.', 'eat breakfast early.', 'watch scary movies.']);
                        right = kind === 's' ? "doesn't" : "don't"; choices = ["doesn't", "don't"];
                        q = `${S} ${LA.blank} ${rest}`;
                    }
                    return {
                        topic,
                        q,
                        ans: keep ? LA.mc(null, right, choices, { keepOrder: true }) : LA.mc(rng, right, choices.filter(c => c !== right), { inline: true }),
                        hint: 'Who is the subject? One person or thing (he, she, it)? More than one? Or I / you?',
                        sol: agreeWhy(kind, S, right),
                    };
                },
            },
            {
                id: 'agree-traps', name: 'Agreement traps', level: 2,
                directions: 'Find the real subject. Then choose the verb that agrees.',
                gen: LA.fromBank(TRAP, ([s, right, wrong, why], rng) => ({
                    topic: 'trap-' + s,
                    q: blankIn(s),
                    ans: LA.mc(rng, right, [wrong], { inline: true }),
                    hint: 'Cross out any phrase like "of the…" or "in the…". With here/there or a question, the subject comes after the verb. With or/nor, look at the nearer subject.',
                    sol: `${why} → <b>${right}</b>.`,
                })),
            },
            {
                id: 'fix-agree', name: 'Fix the verb', level: 3,
                directions: 'Each sentence has one verb that does not agree with its subject. Rewrite the sentence correctly.',
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const [s, right, wrong, why] = rng.pick(TRAP);
                        return { topic: 'trap-' + s, q: `"${s.replace('___', wrong)}"`, ans: LA.rewrite(s.replace('___', right)), hint: 'Find the real subject first. Is it one or more than one?', sol: `${s.replace('___', `<b>${right}</b>`)} ${why}` };
                    }
                    const kind = rng.pick(['s', 'p', 'I']);
                    const S = rng.pick(AG_SUBJ[kind]);
                    const [base, s3, rest] = rng.pick(AG_V);
                    const right = kind === 's' ? s3 : base, wrong = kind === 's' ? base : s3;
                    return {
                        topic: 'agv-' + base,
                        q: `"${S} ${wrong} ${rest}."`,
                        ans: LA.rewrite(`${S} ${right} ${rest}.`),
                        hint: 'Is the subject one (he, she, it) or more than one? Only one of them gets the -s.',
                        sol: `${S} <b>${right}</b> ${rest} ${agreeWhy(kind, S, right)}`,
                    };
                },
            },
            {
                id: 'correct-sentence', name: 'Correct the sentence', level: 3,
                directions: 'Rewrite each sentence correctly. The number tells how many errors to fix (capitals, end marks, verbs). A name like <i>Mr. Kim</i> counts as one fix.',
                gen: LA.fromBank(DLR, d => {
                    const n = d.f.length;
                    return {
                        q: `<i>${d.w}</i> <b>(${n} error${n > 1 ? 's' : ''})</b>`,
                        ans: LA.rewrite(d.r, [d.r, ...(d.alt || [])]),
                        hint: 'Check the capital at the start and for names, the end mark, the tense (time clues!), and whether each verb agrees with its subject.',
                        sol: d.f.join('; ') + '.',
                    };
                }),
            },
            {
                id: 'proofread', name: 'Proofread the paragraph', level: 3,
                directions: 'Three of the underlined verbs are wrong. Write the three correct verbs, in order, separated by commas.',
                gen(rng) {
                    const P = rng.pick(PARAS);
                    const topic = 'para-' + P.t;
                    const slots = [...P.s.matchAll(slotRe)];
                    const bad = new Set(rng.sample(slots.map((_, i) => i), 3));
                    let i = 0;
                    const text = P.s.replace(slotRe, (_, r, w) => `<u>${bad.has(i++) ? w : r}</u>`);
                    const fixes = slots.map((m, k) => [k, m[1], m[2]]).filter(([k]) => bad.has(k));
                    return {
                        topic,
                        q: `<b>${P.t}</b><br>${text}`,
                        ans: LA.seq(fixes.map(f => f[1])),
                        hint: 'For each underlined verb, find its real subject (one or more?) and check the tense of the paragraph.',
                        sol: fixes.map(f => `<s>${f[2]}</s> → <b>${f[1]}</b>`).join('; ') + '.',
                    };
                },
            },
            {
                id: 'write', name: 'Write with verbs', level: 3,
                directions: 'Write your answer on the lines. Then check it with the checklist.',
                gen: LA.fromBank(OPEN, o => ({
                    q: o.q,
                    ans: LA.open(o.sample, o.check, { lines: 4 }),
                    hint: 'Underline each verb, find its subject, and check that they agree.',
                    sol: 'Compare your sentences with the sample and the checklist. Many different answers are correct.',
                })),
            },
        ],
        assignment: [
            ['find-verb', 4], ['action-linking', 5], ['helping-main', 4], ['tense-name', 3],
            ['add-s', 4], ['tense-write', 5], ['agree', 5], ['agree-traps', 6],
            ['fix-agree', 5], ['correct-sentence', 4], ['proofread', 2], ['write', 1],
        ],
    });

    function b(s) { return `<b>${s}</b>`; }
})();
