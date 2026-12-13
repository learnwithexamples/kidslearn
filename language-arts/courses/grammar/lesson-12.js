/* Grammar · Step 12 · Dialogue, Colons, Semicolons & Confused Words (grades 4–6). */
(function () {
    'use strict';
    const b = LA.b, cap = LA.cap;

    // ── Dialogue: [speaker, speaking verb, exact words, end mark of the quote]
    const DIAL = [
        ['Mom', 'said', 'Dinner is ready', '.'], ['Zoe', 'asked', 'Are you coming to the game', '?'], ['Leo', 'yelled', 'Watch out for that puddle', '!'],
        ['Coach Diaz', 'said', 'Practice starts at noon', '.'], ['Ms. Lee', 'asked', 'Who knows the answer', '?'], ['Grandpa', 'said', 'I grew up on a farm', '.'],
        ['the librarian', 'whispered', 'Please keep your voices down', '.'], ['Ava', 'shouted', 'We won the game', '!'], ['Dad', 'asked', 'Did you finish your homework', '?'],
        ['the pilot', 'announced', 'We will land in ten minutes', '.'], ['Jamal', 'said', 'My favorite animal is the octopus', '.'], ['Kim', 'asked', 'Can I borrow your ruler', '?'],
        ['the coach', 'shouted', 'Run faster', '!'], ['Grandma', 'said', 'The cookies are almost done', '.'], ['Omar', 'asked', 'Where did I leave my backpack', '?'],
        ['Mia', 'cried', 'I found my lost kitten', '!'], ['the teacher', 'said', 'Open your books to page ten', '.'], ['Raj', 'asked', 'What time does the movie start', '?'],
        ['the lifeguard', 'called', 'Everyone out of the pool', '!'], ['my sister', 'said', 'I will meet you at the library', '.'], ['Ben', 'asked', 'Is it going to rain today', '?'],
        ['Lily', 'exclaimed', 'That was the best day ever', '!'], ['the zookeeper', 'explained', 'Pandas eat mostly bamboo', '.'], ['Sofia', 'asked', 'Have you seen my blue mittens', '?'],
        ['Theo', 'shouted', 'Look at that shooting star', '!'], ['the doctor', 'said', 'You need to rest for a few days', '.'], ['Coach Diaz', 'asked', 'Who wants to be goalie', '?'],
        ['Mr. Ortiz', 'said', 'Line up quietly at the door', '.'], ['Nina', 'asked', 'May I have another pancake', '?'], ['Ana', 'whispered', 'The baby is finally asleep', '.'],
        ['Dad', 'called', 'Breakfast is ready', '!'], ['the guide', 'asked', 'Does anyone have a question', '?'], ['Max', 'groaned', 'I forgot my lunch again', '.'],
        ['Mom', 'asked', 'Who left the door open', '?'], ['Grandpa', 'said', 'You look just like your mother', '.'], ['the ranger', 'warned', 'Stay on the trail', '!'],
    ];
    const isName = s => /^[A-Z]/.test(s);
    const tagAfter = ([sp, v]) => isName(sp) ? `${v} ${sp}` : `${sp} ${v}`;
    // Quote first, then the tag:  "Dinner is ready," said Mom.
    function quoteFirst(d) {
        const [, , q, end] = d;
        const inner = end === '.' ? ',' : end;
        const right = `"${q}${inner}" ${tagAfter(d)}.`;
        const accept = end === '!' ? [right, `"${q}," ${tagAfter(d)}.`] : [right];
        return { bare: `${q} ${tagAfter(d)}`, right, accept };
    }
    // Tag first:  Mom said, "Dinner is ready."
    function tagFirst(d) {
        const [sp, v, q, end] = d;
        const right = `${cap(sp)} ${v}, "${q}${end}"`;
        const accept = end === '!' ? [right, `${cap(sp)} ${v}, "${q}."`] : [right];
        return { bare: `${cap(sp)} ${v} ${q}`, right, accept };
    }
    const INDIRECT = [
        'Mom said that dinner was ready.', 'Zoe asked if we were coming to the game.', 'Leo told us to watch out for the puddle.',
        'Coach Diaz said that practice starts at noon.', 'Ms. Lee asked who knew the answer.', 'Grandpa said that he grew up on a farm.',
        'The librarian asked us to keep our voices down.', 'Ava shouted that we had won the game.', 'Dad asked whether I had finished my homework.',
        'The pilot announced that we would land soon.', 'Kim asked if she could borrow my ruler.', 'Grandma said the cookies were almost done.',
        'Omar wondered where he had left his backpack.', 'The teacher told us to open our books.', 'Raj asked what time the movie started.',
        'My sister said she would meet me at the library.', 'Ben asked if it was going to rain.', 'The zookeeper explained that pandas eat mostly bamboo.',
        'Sofia asked if anyone had seen her mittens.', 'The doctor said I needed to rest.', 'Coach Diaz asked who wanted to be goalie.',
        'Nina asked for another pancake.', 'Ana whispered that the baby was asleep.', 'The guide asked if we had any questions.',
        'Max said he forgot his lunch again.', 'Mom wanted to know who left the door open.', 'Lily said it was the best day ever.',
        'Theo told everyone to look at the shooting star.', 'Mr. Ortiz said we should line up quietly.', 'The lifeguard told everyone to get out of the pool.',
    ];

    // ── Interrupted quotations: [part 1, mark after part 1, tag, part 2, end, two sentences?]
    const SPLIT = [
        ['If you hurry', ',', 'said Mom', 'we can catch the bus', '.'], ['Is this', ',', 'asked Kim', 'the right bottle', '?'],
        ['The best part of the trip', ',', 'said Leo', 'was the boat ride', '.'], ['When the bell rings', ',', 'Ms. Lee explained', 'please line up quietly', '.'],
        ['Do you know', ',', 'asked Raj', 'where the library is', '?'], ['I think', ',', 'said Ben', 'that we are lost', '.'],
        ['After lunch', ',', 'said Coach Diaz', 'we will practice kicking', '.'], ['Watch out', ',', 'yelled Ava', 'for the falling branch', '!'],
        ['My favorite color', ',', 'said Nina', 'is purple', '.'], ['Could you please', ',', 'asked Dad', 'pass the potatoes', '?'],
        ['If it snows tomorrow', ',', 'said Grandpa', 'we will build a snowman', '.'], ['Before you leave', ',', 'said the teacher', 'put your chairs on your desks', '.'],
        ['The octopus', ',', 'explained the guide', 'has three hearts', '.'], ['Are you sure', ',', 'asked Mia', 'that the store is open', '?'],
        ['When I grow up', ',', 'said Theo', 'I want to be a pilot', '.'], ['This puzzle', ',', 'said Omar', 'is harder than it looks', '.'],
        ['I am tired', ',', 'said Mia', 'Let’s rest for a minute', '.', 1], ['The bus is late', ',', 'said Dad', 'We will have to walk', '.', 1],
        ['Look up', '!', 'shouted Leo', 'There is a rainbow', '!', 1], ['I finished my book', ',', 'said Ana', 'Can I start a new one', '?', 1],
        ['That was fun', ',', 'said Sofia', 'Let’s do it again tomorrow', '!', 1], ['Wait for me', '!', 'called Ben', 'I can’t run that fast', '.', 1],
        ['It is cold outside', ',', 'said Mom', 'Wear your hat', '.', 1], ['Where are my keys', '?', 'asked Grandpa', 'I left them right here', '.', 1],
        ['The library', ',', 'said Ms. Lee', 'opens at nine in the morning', '.'], ['When the movie ends', ',', 'said Dad', 'we will get ice cream', '.'],
        ['Can you tell me', ',', 'asked Ava', 'where the gym is', '?'], ['If you water it every day', ',', 'said Grandpa', 'the plant will grow', '.'],
        ['Hurry up', ',', 'shouted Leo', 'or we will be late', '!'], ['My little brother', ',', 'said Sofia', 'loves dinosaurs', '.'],
        ['Do you think', ',', 'asked Omar', 'that it will snow', '?'], ['After the storm', ',', 'said Coach Diaz', 'the field will be too muddy', '.'],
        ['I love this song', ',', 'said Ana', 'Can you turn it up', '?', 1], ['The water is cold', ',', 'said Theo', 'Jump in anyway', '!', 1],
        ['We are almost there', ',', 'said Mom', 'Look for the big red barn', '.', 1], ['That is my seat', '!', 'cried Nina', 'Please move over', '.', 1],
        ['I can’t find my shoe', ',', 'said Raj', 'Have you seen it', '?', 1], ['The cake is ready', ',', 'called Grandpa', 'Come and get a slice', '!', 1],
        ['It is getting dark', ',', 'said Dad', 'We should head home', '.', 1],
    ];
    const NAMES = ['Mom', 'Dad', 'Ben', 'Kim', 'Leo', 'Ms. Lee', 'Raj', 'Coach Diaz', 'Ava', 'Nina', 'Omar', 'Grandpa', 'Mia', 'Theo', 'Sofia', 'Ana'];
    const lowerKeepNames = s => {
        let t = s.toLowerCase().replace(/\bi\b/g, 'I');
        for (const n of NAMES) t = t.replace(new RegExp(`\\b${n.toLowerCase().replace('.', '\\.')}\\b`, 'g'), n);
        return t;
    };
    function splitForms(e) {
        const [p1, m1, tag, p2, end, two] = e;
        const m1s = m1 === '!' ? ['!', ','] : [m1];
        const ends = end === '!' ? ['!', '.'] : [end];
        const p2text = two ? p2 : p2.charAt(0) === 'I' && /^I\b/.test(p2) ? p2 : p2.charAt(0).toLowerCase() + p2.slice(1);
        const build = (a, z) => two ? `"${p1}${a}" ${tag}. "${p2text}${z}"` : `"${p1}${a}" ${tag}, "${p2text}${z}"`;
        const accept = [];
        for (const a of m1s) for (const z of ends) accept.push(build(a, z));
        return { right: build(m1, end), accept, bare: lowerKeepNames(`${p1} ${tag} ${p2}`) };
    }

    // ── Direct → reported speech: [direct, reported (main form), other accepted forms, two wrong reports]
    // "that" may be left out and "if" may be "whether": those variants are added automatically.
    const REPORT = [
        ['Sam said, "I am hungry."', 'Sam said that he was hungry.', [], ['Sam said that I was hungry.', 'Sam said that he is hungry?']],
        ['Mia asked me, "Can you help me?"', 'Mia asked me if I could help her.', ['Mia asked if I could help her.'], ['Mia asked me if she could help me.', 'Mia asked me if could I help her?']],
        ['The coach said, "We will practice tomorrow."', 'The coach said that we would practice the next day.', ['The coach said that we would practice the following day.'], ['The coach said that would we practice the next day?', 'The coach said that "we will practice tomorrow."']],
        ['Ana said, "I like my new school."', 'Ana said that she liked her new school.', [], ['Ana said that I liked my new school.', 'Ana said that she liked my new school.']],
        ['Leo asked, "Is the library open?"', 'Leo asked if the library was open.', [], ['Leo asked if was the library open?', 'Leo asked that the library is open?']],
        ['Dad said, "I can fix the bike."', 'Dad said that he could fix the bike.', [], ['Dad said that I could fix the bike.', 'Dad said that he can fix the bike?']],
        ['Grandma said, "I am baking bread today."', 'Grandma said that she was baking bread that day.', [], ['Grandma said that I was baking bread that day.', 'Grandma said that she was baking bread today?']],
        ['Kim asked me, "Where is your coat?"', 'Kim asked me where my coat was.', ['Kim asked where my coat was.'], ['Kim asked me where was your coat?', 'Kim asked me where her coat was.']],
        ['Omar said, "My dog is sick."', 'Omar said that his dog was sick.', [], ['Omar said that my dog was sick.', 'Omar said that "my dog is sick."']],
        ['The teacher said, "The test will be easy."', 'The teacher said that the test would be easy.', [], ['The teacher said that "the test will be easy."', 'The teacher said that would the test be easy?']],
        ['Raj asked me, "Do you have a pencil?"', 'Raj asked me if I had a pencil.', ['Raj asked if I had a pencil.'], ['Raj asked me if he had a pencil.', 'Raj asked me do you have a pencil.']],
        ['Nina said, "I won the race."', 'Nina said that she had won the race.', ['Nina said that she won the race.'], ['Nina said that I had won the race.', 'Nina said that "I won the race."']],
        ['Mom asked, "Who wants pancakes?"', 'Mom asked who wanted pancakes.', [], ['Mom asked who wanted pancakes?', 'Mom asked that who wants pancakes.']],
        ['Ben said, "I can’t find my shoes."', 'Ben said that he couldn’t find his shoes.', ['Ben said that he could not find his shoes.'], ['Ben said that I couldn’t find my shoes.', 'Ben said that he couldn’t find my shoes.']],
        ['The guide said, "We are going to see the whales."', 'The guide said that we were going to see the whales.', [], ['The guide said that "we are going to see the whales."', 'The guide said that I was going to see the whales.']],
        ['Ms. Lee asked, "What time is it?"', 'Ms. Lee asked what time it was.', [], ['Ms. Lee asked what time is it?', 'Ms. Lee asked what time was it?']],
        ['Theo said to me, "I will call you tomorrow."', 'Theo said that he would call me the next day.', ['Theo said that he would call me the following day.'], ['Theo said that I would call you the next day.', 'Theo said that he would call you tomorrow?']],
        ['Lily asked, "Are we there yet?"', 'Lily asked if we were there yet.', [], ['Lily asked are we there yet?', 'Lily asked if were we there yet?']],
        ['Coach Diaz told us, "You played well."', 'Coach Diaz told us that we had played well.', ['Coach Diaz told us that we played well.'], ['Coach Diaz told us that you played well.', 'Coach Diaz told us that "you played well."']],
        ['Sofia said, "I have a new puppy."', 'Sofia said that she had a new puppy.', [], ['Sofia said that I had a new puppy.', 'Sofia said that "I have a new puppy."']],
        ['Grandpa asked me, "Do you want to go fishing?"', 'Grandpa asked me if I wanted to go fishing.', ['Grandpa asked if I wanted to go fishing.'], ['Grandpa asked me if he wanted to go fishing.', 'Grandpa asked me do you want to go fishing.']],
        ['Max said, "I am going to the park today."', 'Max said that he was going to the park that day.', [], ['Max said that I was going to the park that day.', 'Max said that "I am going to the park today."']],
        ['Ava asked, "Where did I leave my hat?"', 'Ava asked where she had left her hat.', ['Ava asked where she left her hat.'], ['Ava asked where did she leave her hat?', 'Ava asked where I had left my hat.']],
        ['The pilot said, "We will land soon."', 'The pilot said that we would land soon.', [], ['The pilot said that "we will land soon."', 'The pilot said that would we land soon?']],
        ['Jamal said, "I don’t like spinach."', 'Jamal said that he didn’t like spinach.', ['Jamal said that he did not like spinach.'], ['Jamal said that I didn’t like spinach.', 'Jamal said that "I don’t like spinach."']],
        ['Zoe asked me, "Can I borrow your ruler?"', 'Zoe asked me if she could borrow my ruler.', ['Zoe asked if she could borrow my ruler.'], ['Zoe asked me if I could borrow your ruler.', 'Zoe asked me can I borrow your ruler?']],
        ['The doctor told me, "You need to rest."', 'The doctor told me that I needed to rest.', [], ['The doctor told me that you needed to rest.', 'The doctor told me that "you need to rest."']],
        ['Dad asked, "Why is the door open?"', 'Dad asked why the door was open.', [], ['Dad asked why is the door open?', 'Dad asked why was the door open?']],
    ];
    const reportForms = e => {
        const out = [];
        for (const f of [e[1], ...e[2]]) {
            out.push(f);
            if (/ that /.test(f)) out.push(f.replace(/ that (?=(he|she|we|I|they|his|her|my|our|the)\b)/, ' '));
            if (/ if /.test(f)) out.push(f.replace(' if ', ' whether '));
        }
        return [...new Set(out)];
    };
    const tagOf = d => d.split(', "')[0];
    const quoteOf = d => d.slice(d.indexOf('"') + 1, d.lastIndexOf('"'));

    // ── Speaker verbs: [line with ___, best verb, wrong verbs]
    const TAGV = [
        ['"Shh, the baby is sleeping," ___ Dad.', 'whispered', ['shouted', 'cheered']], ['"Fire! Everyone get out!" ___ the guard.', 'shouted', ['whispered', 'giggled']],
        ['"What time is the game?" ___ Leo.', 'asked', ['answered', 'announced']], ['"It starts at four," Mia ___.', 'answered', ['asked', 'wondered']],
        ['"Oh no, not more homework," ___ Max.', 'groaned', ['cheered', 'giggled']], ['"That tickles!" ___ the little girl.', 'giggled', ['groaned', 'warned']],
        ['"Don’t touch the stove — it’s hot," Mom ___.', 'warned', ['giggled', 'wondered']], ['"Plants need sunlight to make food," the teacher ___.', 'explained', ['groaned', 'giggled']],
        ['"I will clean my room, I promise," Kai ___.', 'promised', ['complained', 'asked']], ['"Where could my other sock be?" Ava ___.', 'wondered', ['announced', 'promised']],
        ['"We won the championship!" ___ the team captain.', 'cheered', ['sighed', 'whispered']], ['"And bring a flashlight, too," Grandpa ___.', 'added', ['asked', 'giggled']],
        ['"I really did eat the last cookie," Omar ___.', 'admitted', ['cheered', 'asked']], ['"The library will close early today," ___ the librarian.', 'announced', ['giggled', 'groaned']],
        ['"I guess we have to wait another hour," Nina ___.', 'sighed', ['cheered', 'giggled']], ['"Leave me alone!" ___ my big brother.', 'snapped', ['whispered', 'promised']],
        ['"Dinner’s ready, everyone!" Dad ___ from the kitchen.', 'called', ['whispered', 'admitted']], ['"You have to try it — it’s the best!" Sofia ___.', 'insisted', ['whispered', 'sighed']],
        ['"Help! I’m stuck in the tree!" ___ the boy.', 'cried', ['whispered', 'explained']], ['"I don’t want to go," Raj ___ under his breath.', 'muttered', ['shouted', 'announced']],
        ['"Did anyone see my keys?" Mom ___.', 'asked', ['replied', 'admitted']], ['"Yes, they are on the table," Ben ___.', 'replied', ['asked', 'wondered']],
        ['"Be careful — the ice is thin!" the ranger ___.', 'warned', ['giggled', 'sighed']], ['"Our class trip is next Friday," Ms. Ortiz ___.', 'announced', ['muttered', 'giggled']],
        ['"I’m sorry I broke your crayon," Theo ___.', 'apologized', ['cheered', 'snapped']], ['"Goal!" ___ the crowd.', 'roared', ['whispered', 'sighed']],
        ['"First you fold the paper in half," Kim ___.', 'explained', ['groaned', 'cheered']], ['"Secret meeting in the tree house," Lily ___ to her friend.', 'whispered', ['announced', 'shouted']],
        ['"Hooray, it’s a snow day!" ___ the twins.', 'cheered', ['sighed', 'muttered']],
        ['"Quiet, please — the test has started," Mr. Ruiz ___.', 'whispered', ['shouted', 'cheered']], ['"Which way is the beach?" Eli ___.', 'asked', ['replied', 'admitted']],
        ['"Turn left at the big rock," the guide ___.', 'replied', ['wondered', 'giggled']], ['"The puppy did it, not me," Leo ___ with a grin.', 'giggled', ['groaned', 'warned']],
        ['"Stay away from the edge of the cliff!" Dad ___.', 'warned', ['giggled', 'sighed']], ['"Ugh, this backpack is so heavy," ___ Ana.', 'groaned', ['cheered', 'giggled']],
        ['"I forgot my lunch again," Mia ___, shaking her head.', 'sighed', ['cheered', 'announced']], ['"I wonder what is inside the box," Omar ___.', 'wondered', ['shouted', 'replied']],
        ['"Recess is over — line up!" ___ the teacher across the playground.', 'called', ['whispered', 'muttered']], ['"Okay, I took your pen," Kai ___.', 'admitted', ['cheered', 'asked']], ['"My legs are so tired," Jamal ___ as we climbed the last hill.', 'complained', ['cheered', 'giggled']],
    ];

    // ── New speaker, new paragraph: numbered sentences; which numbers start a new paragraph (after 1)?
    const CONVO = [
        [['"Are you ready to go?" asked Mom.', '"Almost," said Jo.', '"I just need my shoes."', '"Hurry, or we will be late," Mom said.'], [2, 4]],
        [['"Look at that bird!" said Kai.', '"It’s a blue jay," Grandpa answered.', '"How can you tell?" asked Kai.', '"See the blue crest on its head?" said Grandpa.', '"Blue jays have one."'], [2, 3, 4]],
        [['"Can I borrow a pencil?" asked Ava.', '"Sure," said Ben.', '"Here you go."', '"Thanks!" Ava said.', '"I’ll give it back after class."'], [2, 4]],
        [['"What should we name the puppy?" asked Leo.', '"How about Biscuit?" said his sister.', '"He is the color of a biscuit."', '"I love it!" Leo said.'], [2, 4]],
        [['"Look at all this rain," said Omar.', '"We can’t play outside," sighed Nina.', '"Let’s build a fort instead," said Omar.', '"Great idea!" Nina said.', '"I’ll get the blankets."'], [2, 3, 4]],
        [['"Who finished the puzzle?" asked Dad.', '"I did," said Mia.', '"It took me all afternoon."', '"Nice work," Dad said.', '"Want to start a harder one?"'], [2, 4]],
        [['"Is this seat taken?" asked the new girl.', '"No, you can sit here," said Raj.', '"My name is Raj."', '"I’m Lena," she said.', '"Thanks for letting me sit with you."'], [2, 4]],
        [['"The bus is late," said Theo.', '"Maybe it’s stuck in traffic," Sofia answered.', '"Look, here it comes now!"', '"Finally!" Theo said.'], [2, 4]],
        [['"Did you feed the fish?" Mom asked.', '"Yes," said Max.', '"I gave them a tiny pinch of food."', '"Good," Mom said.', '"Too much food can make them sick."'], [2, 4]],
        [['"I can’t find my library book," said Jada.', '"Did you check under your bed?" asked her brother.', '"Not yet."', '"Then look there first," he said.'], [2, 3, 4]],
        [['"Watch me do a cartwheel!" said Zoe.', '"Wow, that was perfect," said Coach Kim.', '"Now try one on the other side."', '"Okay!" said Zoe.'], [2, 4]],
        [['"What’s for dinner?" asked Sam.', '"Tacos," Dad said.', '"Can you set the table?"', '"Sure," said Sam.', '"I’ll get the plates."'], [2, 4]],
        [['"Let’s race to the oak tree," said Eli.', '"You’re on!" shouted Maya.', '"Ready, set, go!" Eli yelled.', '"Wait for me!" called Maya.'], [2, 3, 4]],
        [['"Excuse me, where is the science museum?" asked the tourist.', '"Go two blocks north," said the police officer.', '"It’s the big building with the dinosaur out front."', '"Thank you so much!" said the tourist.'], [2, 4]],
    ];

    // ── Colon, semicolon or comma? [sentence with ___, mark, why]
    const MARKS = ['colon ( : )', 'semicolon ( ; )', 'comma ( , )'];
    const CSC = [
        ['The movie starts at 7___30.', 0, 'A colon separates the hour and the minutes in a time.'], ['School ends at 3___15 every day.', 0, 'A colon separates the hour and the minutes.'],
        ['Our flight leaves at 10___45 in the morning.', 0, 'A colon separates the hour and the minutes.'], ['The alarm rang at 6___00 sharp.', 0, 'A colon separates the hour and the minutes.'],
        ['Bring three things to the beach___ a towel, sunscreen, and a hat.', 0, 'A complete sentence introduces a list, so use a colon.'],
        ['We need these supplies___ glue, tape, and scissors.', 0, 'A complete sentence introduces a list, so use a colon.'],
        ['I have two favorite sports___ soccer and swimming.', 0, 'A complete sentence introduces a list, so use a colon.'],
        ['The recipe needs only three ingredients___ bananas, oats, and honey.', 0, 'A complete sentence introduces a list, so use a colon.'],
        ['Our class studied four planets___ Mercury, Venus, Earth, and Mars.', 0, 'A complete sentence introduces a list, so use a colon.'],
        ['Pack the following items___ a sleeping bag, a flashlight, and a pillow.', 0, 'A complete sentence introduces a list, so use a colon.'],
        ['Dear Mayor Brooks___ <i>(the greeting of a business letter)</i>', 0, 'A business letter greeting ends with a colon.'],
        ['Dear Sir or Madam___ <i>(the greeting of a business letter)</i>', 0, 'A business letter greeting ends with a colon.'],
        ['Ana likes soccer___ her brother likes chess.', 1, 'Two complete sentences with no conjunction can be joined by a semicolon. A comma alone would make a comma splice.'],
        ['I studied hard___ therefore, I passed the test.', 1, 'Use a semicolon before <i>therefore</i> when it joins two sentences.'],
        ['The rain stopped___ however, the field was still muddy.', 1, 'Use a semicolon before <i>however</i> when it joins two sentences.'],
        ['Our cat sleeps all day___ our dog plays all day.', 1, 'Two complete sentences with no conjunction: a semicolon joins them.'],
        ['It was very cold___ nevertheless, we went swimming.', 1, 'Use a semicolon before <i>nevertheless</i> when it joins two sentences.'],
        ['Leo wanted to stay up late___ however, he had school the next day.', 1, 'Use a semicolon before <i>however</i> when it joins two sentences.'],
        ['Some birds fly south for the winter___ others stay all year.', 1, 'Two complete sentences with no conjunction: a semicolon joins them.'],
        ['Owls hunt at night___ hawks hunt during the day.', 1, 'Two complete sentences with no conjunction: a semicolon joins them.'],
        ['The first test was easy___ the second test was much harder.', 1, 'Two complete sentences with no conjunction: a semicolon joins them.'],
        ['We wanted to play outside___ however, it started to rain.', 1, 'Use a semicolon before <i>however</i> when it joins two sentences.'],
        ['The bridge was closed___ therefore, we took the long way home.', 1, 'Use a semicolon before <i>therefore</i> when it joins two sentences.'],
        ['Yes___ I can come to your party.', 2, 'Use a comma after an introductory word like <i>yes</i>.'],
        ['Dear Grandma___ <i>(the greeting of a friendly letter)</i>', 2, 'A friendly letter greeting ends with a comma.'],
        ['We moved to Tulsa___ Oklahoma, last year.', 2, 'A comma separates a city and a state.'],
        ['Kim___ please pass the salt.', 2, 'A comma sets off the name of the person being spoken to.'],
        ['My little brother was born on March 3___ 2016.', 2, 'A comma separates the day and the year.'],
        ['When the bell rang___ we ran outside.', 2, 'A comma follows an introductory clause.'],
        ['I wanted to swim___ but the pool was closed.', 2, 'A comma goes before <i>but</i> when it joins two sentences.'],
        ['Your friend___ <i>(the closing of a letter)</i>', 2, 'A letter closing ends with a comma.'],
        ['We packed apples___ grapes, and cheese.', 2, 'Commas separate items in a series.'],
        ['Well___ that was a surprise!', 2, 'Use a comma after an introductory word like <i>well</i>.'],
        ['The puppy chased the ball___ and the kitten chased the puppy.', 2, 'A comma goes before <i>and</i> when it joins two sentences.'],
        ['The bus leaves at 8___05 sharp.', 0, 'A colon separates the hour and the minutes in a time.'], ['Recess starts at 10___20.', 0, 'A colon separates the hour and the minutes.'],
        ['Our garden grows three herbs___ basil, mint, and parsley.', 0, 'A complete sentence introduces a list, so use a colon.'],
        ['You will need two things for the experiment___ a magnet and a paper clip.', 0, 'A complete sentence introduces a list, so use a colon.'],
        ['Dear Principal Gomez___ <i>(the greeting of a business letter)</i>', 0, 'A business letter greeting ends with a colon.'],
        ['Maya plays the drums___ her sister plays the flute.', 1, 'Two complete sentences with no conjunction: a semicolon joins them. A comma alone would make a comma splice.'],
        ['Lions live in Africa___ tigers live in Asia.', 1, 'Two complete sentences with no conjunction: a semicolon joins them.'],
        ['We missed the bus___ therefore, we walked to school.', 1, 'Use a semicolon before <i>therefore</i> when it joins two sentences.'],
        ['The puppy is cute___ however, it chews everything.', 1, 'Use a semicolon before <i>however</i> when it joins two sentences.'],
        ['The store was out of apples___ instead, we bought pears.', 1, 'Use a semicolon before <i>instead</i> when it joins two sentences.'],
        ['The baby was asleep___ therefore, we tiptoed past her room.', 1, 'Use a semicolon before <i>therefore</i> when it joins two sentences.'],
        ['No___ I have not seen your hat.', 2, 'Use a comma after an introductory word like <i>no</i>.'],
        ['The fair in Austin___ Texas, starts on Friday.', 2, 'A comma separates a city and a state.'],
        ['Dad___ can we go to the park?', 2, 'A comma sets off the name of the person being spoken to.'],
        ['On June 5___ 2024, our puppy came home.', 2, 'A comma separates the day and the year.'],
        ['We saw seals___ otters, and whales.', 2, 'Commas separate items in a series.'],
        ['Love___ <i>(the closing of a letter)</i>', 2, 'A letter closing ends with a comma.'],
        ['Because it was raining___ we stayed inside.', 2, 'A comma follows an introductory clause.'],
        ['The lights went out___ so we lit candles.', 2, 'A comma goes before <i>so</i> when it joins two sentences.'],
        ['We visited Austin, Texas___ Tulsa, Oklahoma; and Denver, Colorado.', 1, 'The items in this list already have commas inside them, so semicolons separate the items.'],
        ['The winners came from Reno, Nevada; Boise, Idaho___ and Salem, Oregon.', 1, 'The items already contain commas (city, state), so semicolons separate the items.'],
        ['The club has three leaders: Ana, the president___ Leo, the treasurer; and Kim, the secretary.', 1, 'Each item already has a comma inside it, so semicolons separate the items.'],
        ['Our book report was titled <i>Volcanoes___ Mountains of Fire</i>.', 0, 'A colon separates a title from its subtitle.'],
        ['Mix the paint in a ratio of 2___1, two cups of blue to one cup of white.', 0, 'A colon separates the numbers in a ratio.'],
        ['There was only one thing left to do___ run!', 0, 'A colon after a complete sentence can introduce an explanation or a single item.'],
        ['I finally knew why the dog was barking___ a squirrel was on the porch.', 0, 'A colon after a complete sentence can introduce an explanation.'],
    ];

    // ── Colons to add: times, lists, business greetings ──
    const TFRAMES = ['The movie starts at {T}.', 'School ends at {T}.', 'My alarm rings at {T} every morning.', 'The bus comes at {T}.', 'Lunch is at {T}.', 'The game begins at {T} on Saturday.', 'The museum closes at {T}.', 'Our train leaves at {T}.'];
    const LISTS = [
        ['Bring these things to camp', 'a sleeping bag, a flashlight, and bug spray.'], ['We need three ingredients', 'flour, sugar, and eggs.'],
        ['Our garden has four kinds of vegetables', 'beans, carrots, peas, and squash.'], ['I packed my favorite snacks', 'grapes, crackers, and cheese.'],
        ['The test will cover three topics', 'fractions, decimals, and percents.'], ['These animals live in the Arctic', 'polar bears, walruses, and arctic foxes.'],
        ['You will need the following tools', 'a hammer, nails, and a saw.'], ['My backpack holds the important things', 'my homework, my lunch, and my library book.'],
        ['The flag has three colors', 'red, white, and blue.'], ['We visited three national parks', 'Zion, Arches, and Yellowstone.'],
        ['Our team has one goal this year', 'the championship.'], ['The recipe calls for two spices', 'cinnamon and nutmeg.'],
        ['Please bring the following supplies', 'scissors, glue, and markers.'], ['Three planets are closer to the sun than Mars', 'Mercury, Venus, and Earth.'],
    ];
    const BIZ = ['Dear Mayor Brooks', 'Dear Ms. Patel', 'Dear Sir or Madam', 'Dear Principal Gomez', 'Dear Dr. Rivera', 'Dear Editor', 'To Whom It May Concern', 'Dear Mr. Lopez'];

    // ── Semicolon joins: [sentence 1, sentence 2, transition word that fits]
    const SEMI = [
        ['the rain stopped', 'the field was still muddy', 'however'], ['I studied hard', 'I passed the test', 'therefore'], ['it was very cold', 'we went swimming', 'however'],
        ['Leo wanted to stay up late', 'he had school the next day', 'however'], ['the bridge was closed', 'we took the long way home', 'therefore'],
        ['our team practiced every day', 'we won the championship', 'therefore'], ['the museum was crowded', 'we still saw every exhibit', 'however'],
        ['Mia forgot her umbrella', 'she got soaked on the way home', 'therefore'], ['the store was out of apples', 'we bought pears', 'instead'],
        ['you should wear a helmet', 'you could get hurt', 'otherwise'], ['the puppy is cute', 'it chews everything', 'however'], ['the road was icy', 'school started late', 'therefore'],
        ['Dad cooked dinner', 'Mom set the table', 'meanwhile'], ['the movie was long', 'nobody got bored', 'however'], ['we missed the bus', 'we walked to school', 'therefore'],
        ['finish your homework first', 'you cannot watch TV', 'otherwise'], ['Raj does not like peas', 'he loves carrots', 'however'], ['the river flooded', 'the town built a new wall', 'therefore'],
        ['we did not go to the beach', 'we went to the zoo', 'instead'], ['the baby was asleep', 'we tiptoed past her room', 'therefore'], ['the test was hard', 'everyone passed', 'however'],
        ['the bakery closed early', 'we made our own cookies', 'instead'], ['the hikers were tired', 'they kept climbing', 'however'], ['Kim practiced for hours', 'she played perfectly at the recital', 'therefore'],
    ];
    const TRANS = { however: 'shows a contrast', therefore: 'shows a result', instead: 'shows a replacement', otherwise: 'means "if not"', meanwhile: 'means "at the same time"' };

    // ── Confused words. Easy set: [sentence with ___, right, wrong choices]
    const EASY = [
        ['I want ___ go to the park.', 'to', ['too', 'two']], ['Can I come ___?', 'too', ['to', 'two']], ['We have ___ cats and a dog.', 'two', ['to', 'too']],
        ['This soup is ___ hot to eat.', 'too', ['to', 'two']], ['Mia walked ___ school with her brother.', 'to', ['too', 'two']], ['It takes ___ hours to drive there.', 'two', ['to', 'too']],
        ['The kids put on ___ coats.', 'their', ['there', 'they’re']], ['___ going to the zoo tomorrow.', 'They’re', ['Their', 'There']], ['Put the box over ___.', 'there', ['their', 'they’re']],
        ['___ are five ducks in the pond.', 'There', ['Their', 'They’re']], ['My cousins said ___ dog can do tricks.', 'their', ['there', 'they’re']], ['I hope ___ not late for the bus.', 'they’re', ['their', 'there']],
        ['Is this ___ backpack?', 'your', ['you’re']], ['___ the fastest runner in our class.', 'You’re', ['Your']], ['Don’t forget ___ lunch!', 'your', ['you’re']],
        ['Let me know when ___ ready.', 'you’re', ['your']], ['The dog wagged ___ tail.', 'its', ['it’s']], ['___ raining again.', 'It’s', ['Its']],
        ['The bird built ___ nest in the tree.', 'its', ['it’s']], ['I think ___ time for lunch.', 'it’s', ['its']], ['The team lost ___ first game.', 'its', ['it’s']],
        ['___ fun to play in the snow.', 'It’s', ['Its']], ['Did you ___ that noise?', 'hear', ['here']], ['Please come ___ and sit down.', 'here', ['hear']],
        ['Do you ___ the answer?', 'know', ['no']], ['There is ___ milk left.', 'no', ['know']], ['I ___ the answer right away.', 'knew', ['new']],
        ['Ava got a ___ bike for her birthday.', 'new', ['knew']], ['Please ___ your name at the top.', 'write', ['right']], ['Turn ___ at the stop sign.', 'right', ['write']],
        ['This present is ___ you.', 'for', ['four']], ['A dog has ___ legs.', 'four', ['for']], ['We need to ___ more milk.', 'buy', ['by', 'bye']],
        ['The library is ___ the school.', 'by', ['buy', 'bye']], ['Jamal ___ the ball to his dog.', 'threw', ['through']], ['We walked ___ the dark tunnel.', 'through', ['threw']],
        ['Our team ___ the game!', 'won', ['one']], ['I have only ___ sister.', 'one', ['won']], ['A spider has ___ legs.', 'eight', ['ate']],
        ['We ___ pancakes for breakfast.', 'ate', ['eight']], ['Can you ___ the moon tonight?', 'see', ['sea']], ['The ship sailed across the ___.', 'sea', ['see']],
        ['The wind ___ my hat away.', 'blew', ['blue']], ['The sky is bright ___ today.', 'blue', ['blew']], ['A ___ of cows grazed in the field.', 'herd', ['heard']],
        ['I ___ thunder last night.', 'heard', ['herd']], ['There are seven days in a ___.', 'week', ['weak']], ['After the flu, I felt ___.', 'weak', ['week']],
        ['Let’s ___ at the park after school.', 'meet', ['meat']], ['Lions eat ___.', 'meat', ['meet']], ['Mix the ___ and the sugar.', 'flour', ['flower']],
        ['A bee landed on the ___.', 'flower', ['flour']],
        ['I ate ___ slices of pizza.', 'two', ['to', 'too']], ['My little brother wants to come ___.', 'too', ['to', 'two']], ['Give the note ___ your teacher.', 'to', ['too', 'two']],
        ['The music is ___ loud!', 'too', ['to', 'two']], ['The twins rode ___ bikes to the park.', 'their', ['there', 'they’re']], ['I left my hat over ___.', 'there', ['their', 'they’re']],
        ['Watch out — ___ coming this way!', 'they’re', ['their', 'there']], ['___ is a spider on the ceiling!', 'There', ['Their', 'They’re']], ['___ dog barks at every squirrel.', 'Their', ['There', 'They’re']],
        ['Thank you for ___ help.', 'your', ['you’re']], ['I think ___ right about that.', 'you’re', ['your']], ['___ going to love this movie!', 'You’re', ['Your']],
        ['Put on ___ boots before you go out.', 'your', ['you’re']], ['The kitten licked ___ paw.', 'its', ['it’s']], ['___ too cold to swim today.', 'It’s', ['Its']],
        ['The tree lost all of ___ leaves.', 'its', ['it’s']], ['I hope ___ sunny tomorrow.', 'it’s', ['its']], ['I can ___ the birds singing.', 'hear', ['here']],
        ['Your shoes are right ___.', 'here', ['hear']], ['___, thank you. I am full.', 'No', ['Know']], ['Did you ___ that owls can turn their heads so far?', 'know', ['no']],
        ['I bought a new ___ of sneakers.', 'pair', ['pear']], ['A ___ is a sweet, juicy fruit.', 'pear', ['pair']], ['The ___ is shining brightly.', 'sun', ['son']], ['Mr. Park and his ___ fixed the fence.', 'son', ['sun']],
        ['I need a ___ of paper.', 'piece', ['peace']], ['The two countries signed a ___ treaty.', 'peace', ['piece']],
    ];
    // Harder set (grades 5–6)
    const HARD = [
        ['___ jacket is this?', 'Whose', ['Who’s']], ['___ coming to the party?', 'Who’s', ['Whose']], ['I know ___ turn it is.', 'whose', ['who’s']],
        ['Tell me ___ ready to go.', 'who’s', ['whose']], ['A cheetah is faster ___ a horse.', 'than', ['then']], ['First we ate lunch, and ___ we played.', 'then', ['than']],
        ['My sister is taller ___ my brother.', 'than', ['then']], ['Finish your homework, and ___ you can play.', 'then', ['than']],
        ['The cold weather will ___ the race.', 'affect', ['effect']], ['What ___ does sunlight have on plants?', 'effect', ['affect']],
        ['Loud music can ___ how well you sleep.', 'affect', ['effect']], ['The medicine had a good ___.', 'effect', ['affect']],
        ['Everyone came ___ Leo, who was sick.', 'except', ['accept']], ['Please ___ this small gift.', 'accept', ['except']],
        ['I like all fruit ___ bananas.', 'except', ['accept']], ['The store will not ___ torn dollar bills.', 'accept', ['except']],
        ['Don’t ___ your library card.', 'lose', ['loose']], ['My tooth is ___ and wiggly.', 'loose', ['lose']],
        ['If we ___ this game, we are out of the tournament.', 'lose', ['loose']], ['The puppy got ___ and ran down the street.', 'loose', ['lose']],
        ['Please be ___ in the library.', 'quiet', ['quite']], ['The test was ___ easy.', 'quite', ['quiet']], ['The ___ is sunny and warm today.', 'weather', ['whether']],
        ['I don’t know ___ to bring a coat.', 'whether', ['weather']], ['We had ice cream for ___.', 'dessert', ['desert']],
        ['Camels can live in the hot, dry ___.', 'desert', ['dessert']], ['We drove ___ the old red barn.', 'past', ['passed']], ['Mia ___ her spelling test.', 'passed', ['past']],
        ['In the ___, people wrote with quill pens.', 'past', ['passed']], ['The bus ___ our house without stopping.', 'passed', ['past']],
        ['We are ___ to go!', 'all ready', ['already']], ['I have ___ finished my homework.', 'already', ['all ready']], ['Take a deep ___.', 'breath', ['breathe']],
        ['Fish ___ through their gills.', 'breathe', ['breath']], ['Yesterday I ___ the red bike.', 'chose', ['choose']], ['You may ___ any book you like.', 'choose', ['chose']],
        ['We had ___ of fun at camp.', 'a lot', ['alot']], ['We ___ won if we had more time.', 'could have', ['could of']],
        ['You ___ told me it was your birthday!', 'should have', ['should of']], ['I ___ finished the race if I had not tripped.', 'would have', ['would of']],
        ['This bag has ___ cookies than that one.', 'fewer', ['less']], ['I drank ___ milk than my brother.', 'less', ['fewer']],
        ['There are ___ students in our class this year.', 'fewer', ['less']], ['Please use ___ water when you brush your teeth.', 'less', ['fewer']],
        ['The ___ of the school gave a speech.', 'principal', ['principle']], ['Honesty is an important ___.', 'principle', ['principal']],
        ['___ shoes are these by the door?', 'Whose', ['Who’s']], ['___ been eating my cookies?', 'Who’s', ['Whose']], ['Do you know ___ bringing the snacks?', 'who’s', ['whose']],
        ['The girl ___ kite got stuck is my cousin.', 'whose', ['who’s']], ['Our school is bigger ___ yours.', 'than', ['then']], ['We hiked to the top, and ___ we ate lunch.', 'then', ['than']],
        ['I would rather read ___ watch TV.', 'than', ['then']], ['Brush your teeth, and ___ get into bed.', 'then', ['than']],
        ['Lack of sleep can ___ your mood.', 'affect', ['effect']], ['The storm had a big ___ on the town.', 'effect', ['affect']],
        ['How will the rain ___ our picnic?', 'affect', ['effect']], ['The magician’s trick had an amazing ___ on the crowd.', 'effect', ['affect']],
        ['Will you ___ my invitation?', 'accept', ['except']], ['The shop is open every day ___ Sunday.', 'except', ['accept']],
        ['Everyone ___ Grandpa went swimming.', 'except', ['accept']], ['Our team will gladly ___ the trophy.', 'accept', ['except']],
        ['Hold the leash tight so you don’t ___ the dog.', 'lose', ['loose']], ['These pants are too ___ around my waist.', 'loose', ['lose']],
        ['The room was so ___ that I could hear the clock tick.', 'quiet', ['quite']], ['That was ___ a long hike!', 'quite', ['quiet']],
        ['Check the ___ before you go hiking.', 'weather', ['whether']], ['Ask Mom ___ we can stay up late.', 'whether', ['weather']],
        ['The Sahara is the biggest hot ___ in the world.', 'desert', ['dessert']], ['Apple pie is my favorite ___.', 'dessert', ['desert']],
        ['Leo ___ the ball to Mia.', 'passed', ['past']], ['It is ten minutes ___ three.', 'past', ['passed']],
        ['The cookies are ___ gone!', 'already', ['all ready']], ['The players were ___ for the big game.', 'all ready', ['already']],
        ['Hold your ___ and dive under the wave.', 'breath', ['breathe']], ['It is hard to ___ at the top of a tall mountain.', 'breathe', ['breath']],
        ['Last week we ___ a name for our puppy.', 'chose', ['choose']], ['Which game will you ___ today?', 'choose', ['chose']],
        ['You ___ seen the look on his face!', 'should have', ['should of']], ['I ___ helped if you had asked.', 'would have', ['would of']],
        ['We have ___ apples than oranges.', 'fewer', ['less']], ['There is ___ snow this winter than last winter.', 'less', ['fewer']],
        ['Can you give me some ___ about my science project?', 'advice', ['advise']], ['I ___ you to wear a helmet.', 'advise', ['advice']],
        ['Grandma always gives good ___.', 'advice', ['advise']], ['The coach will ___ us on how to practice.', 'advise', ['advice']],
        ['Put your dirty ___ in the laundry basket.', 'clothes', ['cloth']], ['Wipe the table with a damp ___.', 'cloth', ['clothes']],
        ['We packed warm ___ for the camping trip.', 'clothes', ['cloth']], ['The flag is made of red and white ___.', 'cloth', ['clothes']],
    ];
    const WHYW = {
        to: '<i>to</i> shows direction or goes with a verb (to go)', too: '<i>too</i> means "also" or "more than enough"', two: '<i>two</i> is the number 2',
        their: '<i>their</i> means "belonging to them"', there: '<i>there</i> is a place (it has <i>here</i> inside it) or starts "there is/are"', 'they’re': '<i>they’re</i> = they are',
        your: '<i>your</i> means "belonging to you"', 'you’re': '<i>you’re</i> = you are', its: '<i>its</i> means "belonging to it" (no apostrophe, like his and hers)', 'it’s': '<i>it’s</i> = it is (or it has)',
        hear: 'you <i>hear</i> with your <b>ear</b>', here: '<i>here</i> is a place (like there and where)', know: '<i>know</i> means to understand (knowledge)', no: '<i>no</i> is the opposite of yes',
        knew: '<i>knew</i> is the past of know', new: '<i>new</i> is the opposite of old', write: 'you <i>write</i> with a pencil', right: '<i>right</i> is a direction or means "correct"',
        for: '<i>for</i> is a small connecting word', four: '<i>four</i> is the number 4', buy: 'you <i>buy</i> things with money', by: '<i>by</i> means near or beside', bye: '<i>bye</i> is short for goodbye',
        threw: '<i>threw</i> is the past of throw', through: '<i>through</i> means in one side and out the other', won: '<i>won</i> is the past of win', one: '<i>one</i> is the number 1',
        eight: '<i>eight</i> is the number 8', ate: '<i>ate</i> is the past of eat', see: 'you <i>see</i> with your eyes', sea: 'the <i>sea</i> is a big body of salt water',
        blew: '<i>blew</i> is the past of blow', blue: '<i>blue</i> is a color', herd: 'a <i>herd</i> is a group of animals', heard: '<i>heard</i> is the past of hear (it has <i>ear</i> in it)',
        week: 'a <i>week</i> is seven days', weak: '<i>weak</i> is the opposite of strong', meet: 'to <i>meet</i> is to get together', meat: '<i>meat</i> is food from animals',
        flour: '<i>flour</i> is used for baking', flower: 'a <i>flower</i> grows on a plant',
        whose: '<i>whose</i> asks who owns something', 'who’s': '<i>who’s</i> = who is (or who has)', than: '<i>than</i> compares', then: '<i>then</i> tells when (next)',
        affect: '<i>affect</i> is usually a verb: to change something (<b>A</b> for <b>A</b>ction)', effect: '<i>effect</i> is usually a noun: the result (<b>E</b> for <b>E</b>nd result)',
        accept: '<i>accept</i> means to take or agree to', except: '<i>except</i> means "but not" or "leaving out" (EXcept EXcludes)',
        lose: '<i>lose</i> means to misplace or not win', loose: '<i>loose</i> means not tight (it rhymes with goose)', quiet: '<i>quiet</i> means silent', quite: '<i>quite</i> means very or completely',
        weather: '<i>weather</i> is rain, sun and wind', whether: '<i>whether</i> means "if" (one choice or another)', dessert: '<i>dessert</i> is a sweet treat (two s’s, because you want seconds)',
        desert: 'a <i>desert</i> is a dry, sandy place', past: '<i>past</i> means earlier times, or by/beyond', passed: '<i>passed</i> is the past tense of the verb pass',
        'all ready': '<i>all ready</i> means completely ready', already: '<i>already</i> means "by now" or "before this"', breath: '<i>breath</i> (short e) is a noun: the air you take in',
        breathe: '<i>breathe</i> (long e) is the verb: to take in air', chose: '<i>chose</i> is the past tense', choose: '<i>choose</i> is the present (rhymes with shoes)',
        'a lot': '<i>a lot</i> is always two words — "alot" is not a word', 'could have': 'it is <i>could have</i> (could’ve), never "could of"', 'should have': 'it is <i>should have</i> (should’ve), never "should of"',
        'would have': 'it is <i>would have</i> (would’ve), never "would of"', fewer: 'use <i>fewer</i> for things you can count', less: 'use <i>less</i> for things you cannot count one by one',
        sun: 'the <i>sun</i> is the star that lights the sky', son: 'a <i>son</i> is someone’s boy child',
        piece: 'a <i>piece</i> is a part of something (a <b>pie</b>ce of <b>pie</b>)', peace: '<i>peace</i> means calm, with no fighting',
        pair: 'a <i>pair</i> is a set of two', pear: 'a <i>pear</i> is a fruit (you <b>ea</b>t a p<b>ea</b>r)',
        advice: '<i>advice</i> (ends with an s sound) is a noun: a helpful suggestion', advise: '<i>advise</i> (ends with a z sound) is the verb: to give advice',
        cloth: '<i>cloth</i> is fabric, or a piece of it', clothes: '<i>clothes</i> are the things you wear',
        principal: 'the <i>principal</i> is your pal who runs the school', principle: 'a <i>principle</i> is a rule or belief',
    };
    const whyOf = w => WHYW[w.toLowerCase()] || WHYW[w];

    // ── Correct the sentence: [wrong, right, mistakes, why, hint, other accepted]
    const DLR = [
        ['are you coming asked zoe', '"Are you coming?" asked Zoe.', 5, 'Quotation marks around the exact words; capital <i>A</i>; question mark inside the quotes; capital <i>Zoe</i>; period at the end.', 'Quotation marks, two capitals, and two end marks.'],
        ['mom said dinner is ready', 'Mom said, "Dinner is ready."', 5, 'Capital <i>Mom</i>; comma after <i>said</i>; quotation marks; capital <i>D</i> to start the quote; period inside the closing mark.', 'Quotation marks, two capitals, a comma, and an end mark.'],
        ['"its time for lunch" said Dad.', '"It\'s time for lunch," said Dad.', 2, '<i>its → It\'s</i> (it is); comma inside the closing quotation mark.', 'A confused word and a comma.'],
        ['the show starts at 715', 'The show starts at 7:15.', 3, 'Capital <i>T</i>; colon in the time; period.', 'A capital, a colon, and an end mark.'],
        ['bring these items a towel sunscreen and a hat', 'Bring these items: a towel, sunscreen, and a hat.', 5, 'Capital <i>B</i>; colon before the list; commas after <i>towel</i> and <i>sunscreen</i>; period.', 'A capital, a colon, two commas, and an end mark.'],
        ['i studied hard therefore i passed', 'I studied hard; therefore, I passed.', 5, 'Capital <i>I</i> (twice); semicolon before <i>therefore</i>; comma after it; period.', 'Two capitals, a semicolon, a comma, and an end mark.'],
        ['your the best friend ever said maya', '"You\'re the best friend ever," said Maya.', 5, 'Quotation marks; <i>your → You\'re</i> (you are); comma inside the quotes; capital <i>Maya</i>; period.', 'Quotation marks, a confused word, a comma, a capital, and an end mark.', ['"You\'re the best friend ever!" said Maya.']],
        ['their going to the zoo on saturday', 'They\'re going to the zoo on Saturday.', 3, '<i>their → They\'re</i> (they are); capital <i>Saturday</i>; period.', 'A confused word, a capital, and an end mark.'],
        ['the dog wagged it\'s tail', 'The dog wagged its tail.', 3, 'Capital <i>T</i>; <i>it\'s → its</i> (belonging to it); period.', 'A capital, a confused word, and an end mark.'],
        ['who\'s backpack is this asked the teacher', '"Whose backpack is this?" asked the teacher.', 4, 'Quotation marks; <i>who\'s → Whose</i> (asks who owns it); question mark inside the quotes; period at the end.', 'Quotation marks, a confused word, and two end marks.'],
        ['the cold weather will effect the race', 'The cold weather will affect the race.', 3, 'Capital <i>T</i>; <i>effect → affect</i> (a verb: to change); period.', 'A capital, a confused word, and an end mark.'],
        ['i like every fruit accept bananas', 'I like every fruit except bananas.', 3, 'Capital <i>I</i>; <i>accept → except</i> (leaving out); period.', 'A capital, a confused word, and an end mark.'],
        ['my tooth is lose', 'My tooth is loose.', 3, 'Capital <i>M</i>; <i>lose → loose</i> (not tight); period.', 'A capital, a confused word, and an end mark.'],
        ['a cheetah is faster then a horse', 'A cheetah is faster than a horse.', 3, 'Capital <i>A</i>; <i>then → than</i> (comparing); period.', 'A capital, a confused word, and an end mark.'],
        ['we could of won the game', 'We could have won the game.', 3, 'Capital <i>W</i>; <i>could of → could have</i>; period.', 'A capital, a wrong word, and an end mark.'],
        ['lets go outside said Leo', '"Let\'s go outside," said Leo.', 5, 'Quotation marks; capital <i>L</i>; apostrophe in <i>Let\'s</i> (let us); comma inside the quotes; period at the end.', 'Quotation marks, a capital, an apostrophe, a comma, and an end mark.', ['"Let\'s go outside!" said Leo.']],
        ['the alarm rang at 600 so we got up', 'The alarm rang at 6:00, so we got up.', 4, 'Capital <i>T</i>; colon in the time; comma before <i>so</i> (compound sentence); period.', 'A capital, a colon, a comma, and an end mark.'],
        ['we had alot of fun at the beach', 'We had a lot of fun at the beach.', 3, 'Capital <i>W</i>; <i>alot → a lot</i> (two words); period.', 'A capital, a wrong word, and an end mark.'],
        ['the weather was cold however we went sledding', 'The weather was cold; however, we went sledding.', 4, 'Capital <i>T</i>; semicolon before <i>however</i>; comma after it; period.', 'A capital, a semicolon, a comma, and an end mark.'],
        ['mr. ortiz asked who knows the answer', 'Mr. Ortiz asked, "Who knows the answer?"', 6, 'Capitals <i>Mr.</i> and <i>Ortiz</i>; comma after <i>asked</i>; quotation marks; capital <i>W</i>; question mark inside the quotes.', 'Three capitals, a comma, quotation marks, and an end mark.'],
        ['did you here the thunder asked grandpa', '"Did you hear the thunder?" asked Grandpa.', 6, 'Quotation marks; capital <i>D</i>; <i>here → hear</i>; question mark inside; capital <i>Grandpa</i>; period.', 'Quotation marks, two capitals, a confused word, and two end marks.'],
        ['please be quite in the library', 'Please be quiet in the library.', 3, 'Capital <i>P</i>; <i>quite → quiet</i> (silent); period.', 'A capital, a confused word, and an end mark.'],
        ['the movie was to long', 'The movie was too long.', 3, 'Capital <i>T</i>; <i>to → too</i> (more than enough); period.', 'A capital, a confused word, and an end mark.'],
        ['we need three things flour sugar and eggs', 'We need three things: flour, sugar, and eggs.', 5, 'Capital <i>W</i>; colon before the list; commas after <i>flour</i> and <i>sugar</i>; period.', 'A capital, a colon, two commas, and an end mark.'],
        ['i dont know weather it will rain', 'I don\'t know whether it will rain.', 4, 'Capital <i>I</i>; apostrophe in <i>don\'t</i>; <i>weather → whether</i>; period.', 'A capital, an apostrophe, a confused word, and an end mark.'],
        ['the puppy got loose and ran passed our house', 'The puppy got loose and ran past our house.', 3, 'Capital <i>T</i>; <i>passed → past</i> (by/beyond); period.', 'A capital, a confused word, and an end mark.'],
        ['we had cake for desert', 'We had cake for dessert.', 3, 'Capital <i>W</i>; <i>desert → dessert</i> (the sweet treat); period.', 'A capital, a confused word, and an end mark.'],
        ['watch out yelled the lifeguard', '"Watch out!" yelled the lifeguard.', 4, 'Quotation marks; capital <i>W</i>; exclamation point inside the quotes; period at the end.', 'Quotation marks, a capital, and two end marks.', ['"Watch out," yelled the lifeguard.']],
        ['everyone came to the party accept sam', 'Everyone came to the party except Sam.', 4, 'Capital <i>E</i>; <i>accept → except</i>; capital <i>Sam</i>; period.', 'Two capitals, a confused word, and an end mark.'],
        ['the team lost it\'s first game', 'The team lost its first game.', 3, 'Capital <i>T</i>; <i>it\'s → its</i>; period.', 'A capital, a confused word, and an end mark.'],
        ['ana asked whose ready for lunch', 'Ana asked, "Who\'s ready for lunch?"', 5, 'Capital <i>Ana</i>; comma after <i>asked</i>; quotation marks; <i>whose → Who\'s</i> (who is); question mark inside.', 'A capital, a comma, quotation marks, a confused word, and an end mark.'],
        ['dear mayor brooks <i>(business letter)</i>', 'Dear Mayor Brooks:', 4, 'Capitals <i>D</i>, <i>Mayor</i>, <i>Brooks</i>; a colon after a business-letter greeting.', 'Three capitals and the mark after a business greeting.'],
        ['can we go now asked lily', '"Can we go now?" asked Lily.', 5, 'Quotation marks around the exact words; capital <i>C</i>; question mark inside the quotes; capital <i>Lily</i>; period at the end.', 'Quotation marks, two capitals, and two end marks.'],
        ['dad said its time for bed', 'Dad said, "It\'s time for bed."', 5, 'Capital <i>Dad</i>; comma after <i>said</i>; quotation marks; <i>its → It\'s</i> (it is — with a capital, because it starts the quote); period inside the closing mark.', 'A capital, a comma, quotation marks, a confused word, and an end mark.'],
        ['the train leaves at 945', 'The train leaves at 9:45.', 3, 'Capital <i>T</i>; colon in the time; period.', 'A capital, a colon, and an end mark.'],
        ['we need three colors red blue and yellow', 'We need three colors: red, blue, and yellow.', 5, 'Capital <i>W</i>; colon before the list; commas after <i>red</i> and <i>blue</i>; period.', 'A capital, a colon, two commas, and an end mark.'],
        ['the snow was deep however the bus still came', 'The snow was deep; however, the bus still came.', 4, 'Capital <i>T</i>; semicolon before <i>however</i>; comma after it; period.', 'A capital, a semicolon, a comma, and an end mark.'],
        ['your going to love this book said aunt rosa', '"You\'re going to love this book," said Aunt Rosa.', 6, 'Quotation marks; <i>your → You\'re</i> (you are); comma inside the quotes; capitals <i>Aunt</i> and <i>Rosa</i>; period.', 'Quotation marks, a confused word, a comma, two capitals, and an end mark.', ['"You\'re going to love this book!" said Aunt Rosa.']],
        ['there dog is bigger then ours', 'Their dog is bigger than ours.', 3, '<i>there → Their</i> (belonging to them, with a capital at the start); <i>then → than</i> (comparing); period.', 'Two confused words and an end mark.'],
        ['who\'s turn is it asked omar', '"Whose turn is it?" asked Omar.', 5, 'Quotation marks; <i>who\'s → Whose</i> (asks who owns it); question mark inside the quotes; capital <i>Omar</i>; period at the end.', 'Quotation marks, a confused word, a capital, and two end marks.'],
        ['the loud music will effect my sleep', 'The loud music will affect my sleep.', 3, 'Capital <i>T</i>; <i>effect → affect</i> (a verb: to change); period.', 'A capital, a confused word, and an end mark.'],
        ['i would of called but my phone died', 'I would have called, but my phone died.', 4, 'Capital <i>I</i>; <i>would of → would have</i>; comma before <i>but</i> (compound sentence); period.', 'A capital, a wrong word, a comma, and an end mark.'],
        ['owls hunt at night hawks hunt by day', 'Owls hunt at night; hawks hunt by day.', 3, 'Capital <i>O</i>; a semicolon joins the two complete sentences; period.', 'A capital, a mark between two sentences, and an end mark.', ['Owls hunt at night. Hawks hunt by day.']],
        ['please accept my apology said ben', '"Please accept my apology," said Ben.', 5, 'Quotation marks; capital <i>P</i>; comma inside the quotes; capital <i>Ben</i>; period at the end.', 'Quotation marks, two capitals, a comma, and an end mark.'],
        ['dear dr. rivera <i>(business letter)</i>', 'Dear Dr. Rivera:', 4, 'Capitals <i>D</i>, <i>Dr.</i>, <i>Rivera</i>; a colon after a business-letter greeting.', 'Three capitals and the mark after a business greeting.'],
        ['my bike has less gears than yours', 'My bike has fewer gears than yours.', 3, 'Capital <i>M</i>; <i>less → fewer</i> (gears can be counted); period.', 'A capital, a wrong word, and an end mark.'],
        ['we past the old mill on our way to the lake', 'We passed the old mill on our way to the lake.', 3, 'Capital <i>W</i>; <i>past → passed</i> (the verb); period.', 'A capital, a confused word, and an end mark.'],
        ['is this you\'re jacket asked the coach', '"Is this your jacket?" asked the coach.', 5, 'Quotation marks; capital <i>I</i>; <i>you\'re → your</i> (belonging to you); question mark inside the quotes; period at the end.', 'Quotation marks, a capital, a confused word, and two end marks.'],
        ['the game starts at 630 so eat dinner early', 'The game starts at 6:30, so eat dinner early.', 4, 'Capital <i>T</i>; colon in the time; comma before <i>so</i>; period.', 'A capital, a colon, a comma, and an end mark.'],
        ['first we ate lunch and than we went swimming', 'First we ate lunch, and then we went swimming.', 4, 'Capital <i>F</i>; comma before <i>and</i> (compound sentence); <i>than → then</i> (tells when); period.', 'A capital, a comma, a confused word, and an end mark.'],
        ['the twins brought there own snacks', 'The twins brought their own snacks.', 3, 'Capital <i>T</i>; <i>there → their</i> (belonging to them); period.', 'A capital, a confused word, and an end mark.'],
        ['i cant decide weather to wear boots', 'I can\'t decide whether to wear boots.', 4, 'Capital <i>I</i>; apostrophe in <i>can\'t</i>; <i>weather → whether</i>; period.', 'A capital, an apostrophe, a confused word, and an end mark.'],
        ['pack these things a toothbrush pajamas and socks', 'Pack these things: a toothbrush, pajamas, and socks.', 5, 'Capital <i>P</i>; colon before the list; commas after <i>toothbrush</i> and <i>pajamas</i>; period.', 'A capital, a colon, two commas, and an end mark.'],
    ];

    // ── Open writing: a short conversation ──
    const WRITE = [
        ['two friends planning a picnic', '"What should we bring to the picnic?" asked Jada.<br>"Let’s pack sandwiches, grapes, and lemonade," said Omar.<br>"Great idea!" Jada said. "I’ll bring the blanket."'],
        ['a kid and a parent looking for a lost shoe', '"Mom, have you seen my other sneaker?" asked Leo.<br>"Did you look under your bed?" Mom asked.<br>"Not yet," Leo said, "but I will look right now."'],
        ['a student asking a librarian for a book', '"Excuse me," said Nina, "do you have any books about volcanoes?"<br>"Yes, they’re on the second shelf," the librarian answered.<br>"Thank you so much!" Nina whispered.'],
        ['two teammates before a big game', '"I’m so nervous," said Ava.<br>"Don’t worry," Kai said. "We practiced all week."<br>"You’re right," Ava answered. "Let’s go win this!"'],
        ['a child and a grandparent talking about the old days', '"Grandpa, what was school like when you were my age?" asked Mia.<br>"We wrote on little chalkboards," Grandpa said.<br>"That sounds messy!" Mia laughed.'],
        ['two siblings choosing a movie', '"Can we watch the space movie?" asked Theo.<br>"We watched that one last week," his sister said.<br>"Then you choose," Theo said, "but nothing scary."'],
        ['a customer and a baker', '"Which muffin is the most popular?" asked the customer.<br>"Our blueberry muffins sell out every morning," the baker said.<br>"Then I’ll take two, please," the customer said.'],
        ['a new student and a classmate on the first day of school', '"Hi, I’m Leo. Is this seat taken?" asked the new student.<br>"No, you can sit here," Priya said. "Do you like art?"<br>"I love it!" Leo answered.'],
        ['two friends who find a lost puppy', '"Look, a puppy!" shouted Zoe.<br>"It has a collar," Max said. "Can you read the tag?"<br>"It says Biscuit," Zoe answered, "and there is a phone number."'],
        ['a kid asking a parent for a later bedtime', '"Can I stay up until nine tonight?" asked Kai.<br>"You have a test tomorrow," Dad reminded him.<br>"Okay," Kai sighed, "but can I read in bed for ten minutes?"'],
        ['a reporter and an astronaut', '"What was it like to float in space?" the reporter asked.<br>"It felt like swimming without water," the astronaut explained.<br>"Wow! What did you miss most?" asked the reporter.'],
        ['two cousins building a sandcastle', '"Let’s build a castle with four towers," said Ana.<br>"We need wetter sand," her cousin said. "Can you fill the bucket?"<br>"Sure!" Ana called. "I’ll be right back."'],
        ['a camper and a park ranger', '"Is it safe to swim in the lake?" asked Ravi.<br>"Yes, but only near the lifeguard stand," the ranger said.<br>"Thanks!" Ravi said. "We’ll stay close."'],
    ];

    LA.register({
        course: 'grammar',
        id: 12,
        goals: [
            'Punctuate dialogue: quotation marks around exact words, a capital to start the quote, and commas, periods, ? and ! <b>inside</b> the closing marks.',
            'Punctuate interrupted quotations and tell direct quotations from indirect ones.',
            'Use a <b>colon</b> for times, lists and business greetings, and a <b>semicolon</b> to join two related sentences (also before <i>however</i> and <i>therefore</i>).',
            'Turn a direct quotation into reported speech (and back), and start a new paragraph for each new speaker.',
            'Choose correctly between look-alike words: <i>its/it’s, their/there/they’re, who’s/whose, than/then, affect/effect, accept/except, lose/loose</i> and more.',
        ],
        reminder: '"Exact words," said Mom. Mom said, "Exact words." "Are you ready?" asked Kim. Colon: 7:30, a list after a full sentence, Dear Sir: · Semicolon: It rained; however, we played. its = belonging to it; it’s = it is.',
        tutorial: [
            {
                h: 'Quotation marks show exact words',
                html: `<p><b>Dialogue</b> is the words people say in a story. Put <b>quotation marks</b> around a speaker’s <b>exact words</b> — and only those words.
                    The <b>speaker tag</b> (<i>said Mom, Zoe asked</i>) stays outside the marks.</p>
                    <table><tr><th>Tag at the end</th><th>Tag at the start</th></tr>
                    <tr><td>"<span class="hl1">Dinner is ready</span><b>,</b>" <span class="hl3">said Mom</span>.</td><td><span class="hl3">Mom said</span><b>,</b> "<span class="hl1">Dinner is ready</span><b>.</b>"</td></tr>
                    <tr><td>A <b>comma</b> (not a period) ends the quote, inside the marks. The period comes at the very end.</td><td>A <b>comma</b> follows the tag. The period goes <b>inside</b> the closing mark.</td></tr></table>
                    <div class="la-rule">Commas and periods ALWAYS go inside the closing quotation mark.</div>
                    <ul><li>Start the quote with a <b>capital letter</b>: Mom said, "<b>D</b>inner is ready."</li>
                    <li>The speaker tag starts with a lowercase letter when it comes after the quote: "Dinner is ready," <b>s</b>aid Mom.</li></ul>
                    <div class="la-tip"><b>Picture it:</b> the quotation marks are a pair of hands holding the speaker’s words <i>and</i> the little mark that ends them.</div>`,
            },
            {
                h: 'Questions, exclamations and split quotes',
                html: `<p>If the quote is a <b>question</b> or an <b>exclamation</b>, its <b>?</b> or <b>!</b> goes inside the marks and takes the place of the comma.</p>
                    <ul><li>"Are you coming<b>?</b>" asked Zoe. &nbsp;(not <s>"Are you coming?," asked Zoe.</s>)</li>
                    <li>"Watch out<b>!</b>" yelled Leo.</li>
                    <li>Zoe asked, "Are you coming<b>?</b>"</li></ul>
                    <p><b>Split (interrupted) quotes.</b> Sometimes the tag comes in the middle.</p>
                    <table><tr><th>One sentence, split</th><th>Two separate sentences</th></tr>
                    <tr><td>"I think," said Ben, "<b>t</b>hat we are lost."</td><td>"I am tired," said Mia. "<b>L</b>et’s rest."</td></tr>
                    <tr><td>Comma after the tag; the second part starts <b>lowercase</b> because it continues the sentence.</td><td>Period after the tag; the second part starts with a <b>capital</b> because it is a new sentence.</td></tr></table>
                    <div class="la-key"><b>Test:</b> put the two quoted parts together without the tag. "I think that we are lost" is one sentence → lowercase <i>that</i>.
                    "I am tired. Let’s rest." is two sentences → capital <i>Let’s</i>.</div>`,
            },
            {
                h: 'Writing a conversation',
                html: `<p>Start a <b>new paragraph</b> every time a different person speaks. That is how readers keep track of who is talking.</p>
                    <div class="la-model">"Is this the way to the lake?" asked Ravi.<br>"Yes, but stay on the trail," the ranger said.<br>"Thanks!" Ravi said. "We will."</div>
                    <p><b>Direct or indirect?</b> A <b>direct quotation</b> gives the exact words and needs quotation marks. An <b>indirect quotation</b> only reports what
                    someone said — often with <i>that, if</i> or <i>whether</i> — and gets <b>no</b> quotation marks.</p>
                    <div class="la-cols"><div><h4>Direct ✔ "  "</h4><p>Mom said, "Dinner is ready."<br>Zoe asked, "Are you coming?"</p></div>
                    <div><h4>Indirect — no marks</h4><p>Mom said <b>that</b> dinner was ready.<br>Zoe asked <b>if</b> we were coming.</p></div></div>
                    <div class="la-tip"><b>Use strong speaker verbs</b> instead of <i>said</i> every time. Each one tells HOW the words were said:</div>
                    <div class="la-chips"><span>whispered</span><span>shouted</span><span>replied</span><span>asked</span><span>answered</span><span>muttered</span><span>called</span><span>groaned</span><span>giggled</span><span>warned</span><span>explained</span><span>promised</span><span>wondered</span><span>cried</span><span>added</span><span>insisted</span><span>admitted</span><span>announced</span><span>sighed</span><span>snapped</span></div>
                    <p><b>A quotation inside a quotation</b> uses <b>single</b> marks: "Did she say <b>'</b>wait here<b>'</b> or <b>'</b>come along<b>'</b>?" asked Ben.</p>`,
            },
            {
                h: 'Reporting speech: from direct to indirect',
                html: `<p>To turn a <b>direct</b> quotation into <b>reported</b> (indirect) speech, you retell it in your own words. Follow the steps:</p>
                    <table><tr><th>Step</th><th>Direct</th><th>Reported</th></tr>
                    <tr><td>1. Drop the quotation marks; add <b>that</b> (or <b>if/whether</b> for a yes/no question, or keep the question word).</td><td>Leo asked, "Is the library open?"</td><td>Leo asked <b>if</b> the library was open.</td></tr>
                    <tr><td>2. Change the <b>pronouns</b> to fit who is telling.</td><td>Sam said, "<b>I</b> am hungry."</td><td>Sam said that <b>he</b> was hungry.</td></tr>
                    <tr><td>3. Move the verb <b>back one step</b> in time: is/am → was, are → were, will → would, can → could, like → liked.</td><td>The coach said, "We <b>will</b> practice."</td><td>The coach said that we <b>would</b> practice.</td></tr>
                    <tr><td>4. Change <b>time words</b>: today → that day, tomorrow → the next day.</td><td>"…practice <b>tomorrow</b>."</td><td>…practice <b>the next day</b>.</td></tr>
                    <tr><td>5. A reported question uses <b>statement order</b> and ends with a <b>period</b>.</td><td>Ms. Lee asked, "What time <b>is it</b>?"</td><td>Ms. Lee asked what time <b>it was</b>.</td></tr></table>
                    <div class="la-warn"><b>Common mistakes:</b> keeping the question mark (<s>Mia asked if I could help her?</s>), keeping question order (<s>Leo asked if was the library open</s>),
                    or keeping quotation marks with <i>that</i> (<s>Sam said that "I am hungry."</s>).</div>
                    <div class="la-tip"><b>Going the other way?</b> To turn a report into dialogue, give the speaker back their own words: <i>Sam said that he was hungry</i> → Sam said, "I am hungry."</div>`,
            },
            {
                h: 'Colons',
                html: `<p>A <b>colon</b> ( : ) says "here comes something." Use it in three places:</p>
                    <table><tr><th>Use</th><th>Example</th></tr>
                    <tr><td>Between hours and minutes</td><td>The movie starts at 7<b>:</b>30.</td></tr>
                    <tr><td>After a <b>complete sentence</b> that introduces a list</td><td>Bring three things<b>:</b> a towel, sunscreen, and a hat.</td></tr>
                    <tr><td>After the greeting of a <b>business</b> letter</td><td>Dear Mayor Brooks<b>:</b> (a friendly letter uses a comma: Dear Grandma,)</td></tr>
                    <tr><td>After a complete sentence, before an <b>explanation</b></td><td>There was only one thing to do<b>:</b> run!</td></tr>
                    <tr><td>Between a <b>title and subtitle</b>, and in <b>ratios</b></td><td><i>Volcanoes<b>:</b> Mountains of Fire</i> · mix 2<b>:</b>1</td></tr></table>
                    <div class="la-warn"><b>No colon after a verb or a preposition.</b> "My favorite colors are<s>:</s> red, blue, and green." ✘ — "My favorite colors are" is not a complete
                    sentence, so no colon. Write: "My favorite colors are red, blue, and green." Or: "I have three favorite colors<b>:</b> red, blue, and green."</div>
                    <div class="la-tip"><b>Colon test:</b> cover everything after the colon. Is what is left a complete sentence? Then the colon may stay.</div>`,
            },
            {
                h: 'Semicolons',
                html: `<p>A <b>semicolon</b> ( ; ) is stronger than a comma but softer than a period. It joins two <b>complete sentences</b> that are closely related —
                    without a FANBOYS word.</p>
                    <ul><li>Owls hunt at night<b>;</b> hawks hunt during the day.</li><li>Ana likes soccer<b>;</b> her brother likes chess.</li></ul>
                    <p>Use a semicolon before connecting words like <i>however, therefore, instead, otherwise, meanwhile</i> — and put a <b>comma after</b> them:</p>
                    <div class="la-rule">sentence <b>;</b> however <b>,</b> sentence</div>
                    <ul><li>The rain stopped<b>; however,</b> the field was still muddy. (contrast)</li><li>I studied hard<b>; therefore,</b> I passed. (result)</li></ul>
                    <p><b>Semicolons in a big list.</b> When the items in a list already have commas inside them, use semicolons between the items so the reader can tell them apart:
                    "We visited Austin, Texas<b>;</b> Tulsa, Oklahoma<b>;</b> and Denver, Colorado."</p>
                    <div class="la-warn"><b>A comma is not enough!</b> "The rain stopped, however the field was muddy." is a comma splice (Step 10). Use the semicolon.
                    And after a semicolon, keep going in <b>lowercase</b> (unless the word is <i>I</i> or a name).</div>`,
            },
            {
                h: 'Confused words, part 1: the everyday trio',
                html: `<p>These words sound alike but mean different things. Check the meaning every time.</p>
                    <table><tr><th>Word</th><th>Meaning</th><th>Example</th><th>Trick</th></tr>
                    <tr><td>its / it’s</td><td>belonging to it / it is</td><td>The dog wagged <b>its</b> tail. <b>It’s</b> raining.</td><td>Read it as "it is." If that works, use <b>it’s</b>.</td></tr>
                    <tr><td>your / you’re</td><td>belonging to you / you are</td><td><b>Your</b> coat is here. <b>You’re</b> late!</td><td>Try "you are."</td></tr>
                    <tr><td>their / there / they’re</td><td>belonging to them / a place / they are</td><td><b>They’re</b> putting <b>their</b> bikes over <b>there</b>.</td><td>th<b>ere</b> has h<b>ere</b> in it (a place); th<b>e</b>ir has <b>i</b> (I own it).</td></tr>
                    <tr><td>to / too / two</td><td>toward / also, very / 2</td><td><b>Two</b> kids went <b>to</b> the park <b>too</b>.</td><td><i>too</i> has an extra o — "more than enough."</td></tr>
                    <tr><td>hear / here</td><td>with your ears / this place</td><td>Did you <b>hear</b> that? Come <b>here</b>.</td><td>You h<b>ear</b> with your <b>ear</b>.</td></tr></table>
                    <div class="la-key"><b>Apostrophe = missing letters.</b> In <i>it’s, you’re, they’re, who’s</i>, the apostrophe stands for letters left out of <i>is</i> or <i>are</i>.
                    Possessive pronouns (<i>its, your, their, whose</i>) <b>never</b> use an apostrophe.</div>`,
            },
            {
                h: 'Confused words, part 2: grades 5–6',
                html: `<table><tr><th>Pair</th><th>How to choose</th><th>Example</th></tr>
                    <tr><td>who’s / whose</td><td>who’s = who is; whose = who owns</td><td><b>Whose</b> jacket is this? <b>Who’s</b> coming?</td></tr>
                    <tr><td>than / then</td><td>th<b>a</b>n comp<b>a</b>res; th<b>e</b>n tells wh<b>e</b>n</td><td>taller <b>than</b> Leo; first lunch, <b>then</b> recess</td></tr>
                    <tr><td>affect / effect</td><td><b>A</b>ffect = <b>A</b>ction (verb); <b>E</b>ffect = <b>E</b>nd result (noun)</td><td>Rain will <b>affect</b> the game. The <b>effect</b> was huge.</td></tr>
                    <tr><td>accept / except</td><td>accept = take; <b>ex</b>cept = <b>ex</b>clude</td><td><b>Accept</b> the gift. Everyone <b>except</b> Leo.</td></tr>
                    <tr><td>lose / loose</td><td>lose = misplace or not win; loose = not tight (rhymes with goose)</td><td>Don’t <b>lose</b> it. A <b>loose</b> tooth.</td></tr>
                    <tr><td>quiet / quite</td><td>quiet = silent; quite = very</td><td>Be <b>quiet</b>. <b>Quite</b> easy.</td></tr>
                    <tr><td>desert / dessert</td><td>de<b>ss</b>ert has two s’s — you want seconds!</td><td>ice cream for <b>dessert</b>; a dry <b>desert</b></td></tr>
                    <tr><td>past / passed</td><td>passed is a verb (past of pass); past = earlier or beyond</td><td>She <b>passed</b> the test. We drove <b>past</b> it.</td></tr>
                    <tr><td>fewer / less</td><td>fewer for things you can count; less for amounts</td><td><b>fewer</b> cookies; <b>less</b> milk</td></tr>
                    <tr><td>advice / advise</td><td>advi<b>c</b>e (s sound) is the noun; advi<b>s</b>e (z sound) is the verb</td><td>good <b>advice</b>; I <b>advise</b> you to rest.</td></tr>
                    <tr><td>breath / breathe</td><td>breath (short e) is the noun; breath<b>e</b> (long e) is the verb</td><td>Take a deep <b>breath</b>. Fish <b>breathe</b> with gills.</td></tr>
                    <tr><td>cloth / clothes</td><td>cloth = fabric; clothes = what you wear</td><td>a soft <b>cloth</b>; clean <b>clothes</b></td></tr>
                    <tr><td>choose / chose</td><td>choose (rhymes with shoes) = now; chose (rhymes with nose) = past</td><td><b>Choose</b> one. Yesterday I <b>chose</b> red.</td></tr></table>
                    <div class="la-warn"><b>Never write</b> "could of," "should of," "would of" — it is <b>could have</b> (could’ve). And "alot" is not a word: <b>a lot</b>.</div>`,
            },
            {
                h: 'Putting it together: a proofreading routine',
                html: `<ol><li><b>Find the exact words</b> someone said. Put quotation marks around them — capital to start, punctuation inside.</li>
                    <li><b>Check the tag.</b> Tag after → quote ends with comma, ? or !. Tag before → comma after the tag. Tag in the middle → lowercase if the sentence continues.</li>
                    <li><b>New speaker?</b> New paragraph.</li>
                    <li><b>Colon?</b> Only for times, after a complete sentence before a list, and after a business greeting.</li>
                    <li><b>Semicolon?</b> Only between two complete sentences; comma after however/therefore.</li>
                    <li><b>Sound-alikes:</b> read <i>it’s, you’re, they’re, who’s</i> as two words to check them; use the tricks for the rest.</li></ol>
                    <div class="la-model">"Whose turn is it?" asked Kai.<br>"It’s mine," said Ana, "but you can go first."<br>"Thanks!" Kai said. "I’ll be quick; however, the timer starts at 3:15."</div>`,
            },
        ],
        summary: [
            { topic: 'Dialogue', points: ['"Exact words," said Mom. / Mom said, "Exact words."', 'Punctuation inside the closing marks', 'Split quote: lowercase if the sentence continues', 'New speaker → new paragraph', 'Reported: Sam said that he was hungry. (no marks, pronoun and tense shift)'] },
            { topic: 'Colons', points: ['Times: 7:30', 'After a complete sentence before a list or an explanation', 'Business greeting: Dear Ms. Lee:', 'Never right after a verb: are red, blue…'] },
            { topic: 'Semicolons', points: ['Join two complete, related sentences', '; however, / ; therefore,', 'Not with a FANBOYS word'] },
            { topic: 'Confused words', points: ['its/it’s, your/you’re, their/there/they’re', 'whose/who’s, than/then, affect/effect, accept/except', 'could have (never could of), a lot'] },
        ],
        examples: [
            { title: 'Tag at the end', q: 'Punctuate: <i>The bus is late again said Omar</i>', steps: ['The exact words are "The bus is late again" — put quotation marks around them.', 'The tag comes after, so the quote ends with a comma inside the marks.', 'End the whole sentence with a period.'], answer: '<b>"The bus is late again," said Omar.</b>' },
            { title: 'A question', q: 'Punctuate: <i>Are you coming asked Zoe</i>', steps: ['"Are you coming" is a question, so it gets a question mark.', 'The ? goes inside the closing quotation mark and replaces the comma.', 'Finish with a period after the tag.'], answer: '<b>"Are you coming?" asked Zoe.</b>' },
            { title: 'A split quote', q: 'Punctuate: <i>i think said Ben that we are lost</i>', steps: ['Put the parts together: "I think that we are lost" — one sentence.', 'Close the first part with a comma, then the tag, then another comma.', 'The second part continues the sentence, so <i>that</i> stays lowercase.'], answer: '<b>"I think," said Ben, "that we are lost."</b>' },
            { title: 'Colon or not?', q: 'Which needs a colon? (a) <i>Bring three things a towel, sunscreen, and a hat.</i> (b) <i>My favorite colors are red, blue, and green.</i>', steps: ['Cover the list in (a): "Bring three things" is a complete sentence → colon OK.', 'Cover the list in (b): "My favorite colors are" is not complete → no colon.', 'A colon never comes right after a verb like <i>are</i>.'], answer: '(a) <b>Bring three things: a towel, sunscreen, and a hat.</b>' },
            { title: 'Semicolon with however', q: 'Join with a semicolon and <b>however</b>: "The rain stopped. The field was still muddy."', steps: ['Both parts are complete sentences that contrast.', 'Put a semicolon after the first part, then <i>however</i>.', 'Put a comma after <i>however</i>; keep <i>the</i> lowercase.'], answer: '<b>The rain stopped; however, the field was still muddy.</b>' },
            { title: 'Direct to reported', q: 'Rewrite as reported speech: <i>Mia asked me, "Can you help me?"</i>', steps: ['It is a yes/no question, so use <b>if</b> and drop the quotation marks.', 'Pronouns: "you" is me (the listener) → <b>I</b>; "me" is Mia → <b>her</b>.', 'Move the verb back: can → <b>could</b>. Use statement order and end with a period.'], answer: '<b>Mia asked me if I could help her.</b>' },
            { title: 'Semicolons in a big list', q: 'Punctuate: <i>The winners came from Reno Nevada Boise Idaho and Salem Oregon.</i>', steps: ['Each item is a city and a state, which already needs a comma: Reno, Nevada.', 'With commas inside the items, separate the items with semicolons.', 'Keep a semicolon before the last <i>and</i> too.'], answer: '<b>The winners came from Reno, Nevada; Boise, Idaho; and Salem, Oregon.</b>' },
            { title: 'Confused words', q: 'Choose: "(Who’s / Whose) jacket is this?"', steps: ['Try "who is": "Who is jacket is this?" — makes no sense.', 'The sentence asks who <i>owns</i> the jacket.', 'Ownership → <i>whose</i> (no apostrophe).'], answer: '<b>Whose</b>' },
            { title: 'Correct the sentence', q: 'Fix: <i>whose ready for lunch asked Ana</i> (5 mistakes)', steps: ['"whose" here means "who is" → <i>Who’s</i>, with a capital (start of the quote).', 'It is a question: ? inside the quotation marks.', 'Quotation marks around the exact words; capital <i>Ana</i>; period at the end.'], answer: '<b>"Who’s ready for lunch?" asked Ana.</b>' },
        ],
        practice: [
            {
                id: 'direct-indirect', name: 'Quotation marks or not?', level: 1,
                directions: 'Does the sentence need quotation marks? Circle Yes or No.',
                gen(rng) {
                    if (rng.bool()) {
                        const d = rng.pick(DIAL); const f = tagFirst(d);
                        return {
                            topic: 'dial-' + DIAL.indexOf(d),
                            q: f.right.replace(/"/g, ''), ans: LA.mc(null, 'Yes', ['Yes', 'No'], { keepOrder: true, inline: true }),
                            hint: 'Are these the speaker’s exact words, or a report of what was said (with that, if or whether)?',
                            sol: `These are the speaker’s exact words, so they need quotation marks: ${f.right}`,
                        };
                    }
                    const s = rng.pick(INDIRECT);
                    return {
                        q: s, ans: LA.mc(null, 'No', ['Yes', 'No'], { keepOrder: true, inline: true }),
                        hint: 'Are these the speaker’s exact words, or a report of what was said (with that, if or whether)?',
                        sol: 'This is an indirect quotation: it reports what someone said without their exact words. No quotation marks.',
                    };
                },
            },
            {
                id: 'colon-semi-choose', name: 'Colon, semicolon or comma?', level: 1,
                directions: 'Which punctuation mark belongs in the blank? Circle the letter.',
                gen(rng) {
                    const [s, k, why] = rng.pick(CSC);
                    return {
                        topic: 'sx-' + s.toLowerCase().replace(/_+[\s\S]*/, '').trim(),
                        q: s.replace('___', LA.blank), ans: LA.mc(null, MARKS[k], MARKS, { keepOrder: true, inline: true }),
                        hint: 'Is it a time? A list after a complete sentence? Two complete sentences with no FANBOYS word? Or a comma job (opener, name, date, place, series, letter)?',
                        sol: why,
                    };
                },
            },
            {
                id: 'homophones', name: 'Choose the right word', level: 1,
                directions: 'Choose the word that correctly completes each sentence.',
                gen(rng) {
                    const e = rng.pick(EASY);
                    const [s, right, wrong] = e;
                    return {
                        topic: 'e-' + EASY.indexOf(e),
                        q: s.replace('___', LA.blank), ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: /’/.test(right + wrong.join('')) ? 'Try reading the word with an apostrophe as two words (it is, you are, they are). Does that make sense here?' : 'The words sound the same. Which meaning fits this sentence?',
                        sol: `<b>${right}</b>: ${whyOf(right)}.`,
                    };
                },
            },
            {
                id: 'tag-verb', name: 'Strong speaker verbs', level: 1,
                directions: 'Choose the speaker verb that fits each line best.',
                gen(rng) {
                    const e = rng.pick(TAGV);
                    const [line, right, wrong] = e;
                    return {
                        topic: 'tv-' + TAGV.indexOf(e),
                        q: line.replace('___', LA.blank), ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'Read the words in quotation marks. Are they loud or soft? A question or an answer? Happy, tired, or a warning?',
                        sol: `<b>${right}</b> fits how these words would be said. A strong speaker verb shows the reader <i>how</i> someone spoke.`,
                    };
                },
            },
            {
                id: 'quote-choose', name: 'Which is punctuated correctly?', level: 2,
                directions: 'Which sentence is punctuated correctly? Circle the letter.',
                gen(rng) {
                    const d = rng.pick(DIAL);
                    const [sp, v, q, end] = d;
                    const lc = q.charAt(0).toLowerCase() + q.slice(1);
                    const tag = tagAfter(d);
                    let right, wrong, why;
                    if (rng.bool()) {
                        right = quoteFirst(d).right;
                        wrong = end === '.' ? [`"${q}." ${tag}.`, `"${q}", ${tag}.`, `${q}, ${tag}.`]
                            : end === '?' ? [`"${q}?," ${tag}.`, `"${q}"? ${tag}.`, `"${q}." ${tag}.`]
                                : [`"${q}"! ${tag}.`, `"${q}!," ${tag}.`, `"${lc}!" ${tag}.`];
                        why = end === '.' ? 'When the tag comes after the quote, a statement ends with a <b>comma</b> (not a period), and the comma goes <b>inside</b> the closing quotation mark.'
                            : `The ${end === '?' ? 'question mark' : 'exclamation point'} belongs to the quote, so it goes <b>inside</b> the closing mark — with no extra comma. The quote starts with a capital.`;
                    } else {
                        const T = `${cap(sp)} ${v}`;
                        right = tagFirst(d).right;
                        wrong = [`${T} "${q}${end}"`, `${T}, "${lc}${end}"`, `${T}, "${q}"${end}`];
                        why = 'When the tag comes first, a <b>comma</b> follows the tag, the quote starts with a <b>capital</b>, and the end mark goes <b>inside</b> the closing quotation mark.';
                    }
                    return {
                        q: 'Which sentence is punctuated correctly?', topic: 'dial-' + DIAL.indexOf(d),
                        ans: LA.mc(rng, right, wrong, { exact: true }),
                        hint: 'Check four things: quotation marks around the exact words, a capital to start the quote, a comma (or ? or !) in the right place, and the end mark inside the closing quotation mark.',
                        sol: `<b>${right}</b> ${why}`,
                    };
                },
            },
            {
                id: 'quote-punct', name: 'Punctuate the dialogue', level: 2,
                directions: 'Rewrite each sentence. Add quotation marks and the missing commas and end marks.',
                gen(rng) {
                    const d = rng.pick(DIAL);
                    const first = rng.bool();
                    const f = first ? quoteFirst(d) : tagFirst(d);
                    return {
                        topic: 'dial-' + DIAL.indexOf(d),
                        q: f.bare, ans: LA.rewrite(f.right, f.accept),
                        hint: first ? 'The tag comes after the quote. What ends the quote — a comma, ? or ! — and is it inside or outside the closing mark?' : 'The tag comes first. Put a comma after the tag; the end mark goes inside the closing quotation mark.',
                        sol: first ? `The exact words go in quotation marks. ${d[3] === '.' ? 'A statement ends with a comma (not a period) when the tag follows' : `The ${d[3] === '?' ? 'question mark' : 'exclamation point'} stays with the quote`}, inside the closing mark; the sentence ends with a period.` : 'A comma follows the speaker tag, the quote starts with a capital, and its end mark goes inside the closing quotation mark.',
                    };
                },
            },
            {
                id: 'confused', name: 'Tricky word pairs', level: 2,
                directions: 'Choose the word that correctly completes each sentence.',
                gen(rng) {
                    const e = rng.pick(HARD);
                    const [s, right, wrong] = e;
                    return {
                        topic: 'h-' + HARD.indexOf(e),
                        q: s.replace('___', LA.blank), ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: /’/.test(right + wrong.join('')) ? 'Read who’s as "who is." Does that make sense here?' : 'Think about what the word must mean in this sentence. Use the tricks: thAn compAres, Affect = Action, EXcept EXcludes…',
                        sol: `<b>${right}</b>: ${whyOf(right)}.`,
                    };
                },
            },
            {
                id: 'report-choose', name: 'Reported speech', level: 2,
                directions: 'Circle the letter of the correct answer.',
                gen(rng) {
                    const e = rng.pick(REPORT);
                    const [d, r, , wrongs] = e;
                    const topic = 'rep-' + REPORT.indexOf(e);
                    if (rng.bool()) {
                        return {
                            topic, q: `Which sentence correctly reports what was said? <b>${d}</b>`,
                            ans: LA.mc(rng, r, wrongs, { exact: true }),
                            hint: 'Reported speech has no quotation marks, ends with a period, uses he/she/I for the right person, and moves the verb back in time (is → was, will → would, can → could).',
                            sol: `<b>${r}</b> No quotation marks; the pronouns change to fit the reporter; the verb moves back in time; a reported question ends with a period and uses statement order.`,
                        };
                    }
                    const tag = tagOf(d), quote = quoteOf(d);
                    const w1 = d.replace(', "', ' "'), w2 = d.replace(/([.?!])"$/, '"$1');
                    const w3 = `${tag}, "${r.slice(tag.length + 1).replace(/^(that|if|whether) /, '').replace(/^./, c => c.toUpperCase())}"`;
                    return {
                        topic, q: `Which line of dialogue matches this report? <i>${r}</i>`,
                        ans: LA.mc(rng, d, [w1, w2, w3], { exact: true }),
                        hint: 'The speaker’s exact words use I/we/you as the speaker would say them, in present time, with a comma after the tag and the end mark inside the closing quotation mark.',
                        sol: `<b>${d}</b> Turn the report back into the speaker’s own words (I, we, you), in present time; a comma follows the tag, and the end mark goes inside the quotation marks.`,
                    };
                },
            },
            {
                id: 'colon-use', name: 'Add a colon', level: 2,
                directions: 'Rewrite each item, adding a colon where it belongs.',
                gen(rng) {
                    const r = rng.next();
                    if (r < 0.4) {
                        const frame = rng.pick(TFRAMES), h = rng.int(1, 12), m = rng.pick(['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55']);
                        return {
                            q: frame.replace('{T}', `${h}${m}`), ans: LA.rewrite(frame.replace('{T}', `${h}:${m}`)),
                            hint: 'Find the time. Which digits are the hour, and which are the minutes?',
                            sol: `A colon separates the hour from the minutes: <b>${h}:${m}</b>.`,
                        };
                    }
                    if (r < 0.8) {
                        const [lead, list] = rng.pick(LISTS);
                        return {
                            q: `${lead} ${list}`, ans: LA.rewrite(`${lead}: ${list}`),
                            hint: 'Find where the complete sentence ends and the list begins.',
                            sol: `"${lead}" is a complete sentence that introduces what follows, so a colon goes after it.`,
                        };
                    }
                    const g = rng.pick(BIZ);
                    return {
                        q: `${g} <i>(the greeting of a business letter)</i>`, ans: LA.rewrite(`${g}:`, [`${g}:`], { lines: 1 }),
                        hint: 'Is this a friendly letter or a business letter? Which mark ends each kind of greeting?',
                        sol: 'The greeting of a business letter ends with a colon. (A friendly letter uses a comma.)',
                    };
                },
            },
            {
                id: 'semicolon-join', name: 'Join with a semicolon', level: 2,
                directions: 'Join the two sentences the way the words in ( ) tell you.',
                gen(rng) {
                    const [s1, s2, t] = rng.pick(SEMI);
                    const topic = 'sx-' + s1.toLowerCase();
                    const withT = rng.bool(0.55);
                    const right = withT ? `${cap(s1)}; ${t}, ${s2}.` : `${cap(s1)}; ${s2}.`;
                    return {
                        topic,
                        q: `${cap(s1)}. ${cap(s2)}. (${withT ? `use a semicolon and the word ${b(t)}` : 'use a semicolon'})`,
                        ans: LA.rewrite(right),
                        hint: withT ? `Semicolon, then ${t}, then a comma. Keep the next word lowercase unless it is I or a name.` : 'Replace the first period with a semicolon and make the next word lowercase (unless it is I or a name).',
                        sol: withT ? `A semicolon joins the two sentences, and a comma follows <i>${t}</i>, which ${TRANS[t]}.` : 'A semicolon joins two closely related complete sentences. The second part continues in lowercase.',
                    };
                },
            },
            {
                id: 'split-quote', name: 'Split quotations', level: 3,
                directions: 'Rewrite each sentence with correct quotation marks, commas, end marks and capitals.',
                gen(rng) {
                    const e = rng.pick(SPLIT);
                    const f = splitForms(e);
                    return {
                        q: f.bare, ans: LA.rewrite(f.right, f.accept),
                        hint: 'Find the speaker tag in the middle. Put the two quoted parts together: is it one sentence or two?',
                        sol: e[5] ? 'The quote is two separate sentences, so a period follows the tag and the second part starts with a capital.' : 'The quote is one sentence split by the tag: commas on both sides of the tag, and the second part continues in lowercase.',
                    };
                },
            },
            {
                id: 'report-write', name: 'Write it as reported speech', level: 3,
                directions: 'Rewrite each quotation as reported speech: no quotation marks; use that (or if for a yes/no question, or the question word); change the pronouns; move the verb back one step in time (is → was, will → would, can → could, am → was); change today → that day and tomorrow → the next day; end with a period.',
                gen(rng) {
                    const e = rng.pick(REPORT);
                    const forms = reportForms(e);
                    return {
                        topic: 'rep-' + REPORT.indexOf(e),
                        q: e[0], ans: LA.rewrite(e[1], forms),
                        hint: /\?"$/.test(e[0]) ? 'It is a question. Use if (yes/no question) or keep the question word — then put the words in statement order and end with a period.' : 'Start with the speaker and said that… Who is “I” in the quote? Change the pronoun, then move the verb back in time.',
                        sol: `<b>${e[1]}</b> ${forms.length > 1 ? `(Also right: ${forms.slice(1, 3).map(f => `<i>${f}</i>`).join(' · ')})` : ''}`,
                    };
                },
            },
            {
                id: 'new-paragraph', name: 'New speaker, new paragraph', level: 3,
                directions: 'This conversation is written as one paragraph. Which sentences should START a new paragraph? Write their numbers in order (do not count sentence 1).',
                gen(rng) {
                    const e = rng.pick(CONVO);
                    const [lines, starts] = e;
                    return {
                        topic: 'cv-' + CONVO.indexOf(e),
                        q: lines.map((l, i) => `<b>(${i + 1})</b> ${l}`).join(' '),
                        ans: LA.seq(starts.map(String)),
                        hint: 'Start a new paragraph each time a DIFFERENT person begins to speak. A second sentence by the same speaker stays in the same paragraph.',
                        sol: `New paragraphs begin at sentences <b>${starts.join(', ')}</b> — each time the speaker changes. ${lines.length > starts.length + 1 ? 'The other sentences continue what the same speaker (or the narrator) was saying.' : ''}`,
                    };
                },
            },
            {
                id: 'confused-fix', name: 'Fix the confused word', level: 3,
                directions: 'One word in each sentence is wrong. Write the correct word.',
                gen(rng) {
                    const easy = rng.bool();
                    const e = rng.pick(easy ? EASY : HARD);
                    const [s, right, wrong] = e;
                    const bad = rng.pick(wrong);
                    return {
                        topic: (easy ? 'e-' : 'h-') + (easy ? EASY : HARD).indexOf(e),
                        q: `"${s.replace('___', bad)}"`, ans: LA.text(right),
                        hint: 'Look for a word that sounds right but has the wrong meaning or spelling here.',
                        sol: `<i>${bad}</i> should be <b>${right}</b>: ${whyOf(right)}.`,
                    };
                },
            },
            {
                id: 'dlr-edit', name: 'Correct the sentence', level: 3,
                directions: 'Each item has the number of mistakes shown in ( ). Rewrite it correctly. (A missing pair of quotation marks counts as one mistake; so does a wrong word.)',
                gen(rng) {
                    const [wrong, right, n, why, hint, alts] = rng.pick(DLR);
                    const list = [right, ...(alts || [])];
                    if (/\.$/.test(right) && !/"/.test(right)) list.push(right.replace(/\.$/, '!'));
                    return { q: `${wrong} <b>(${n} mistakes)</b>`, ans: LA.rewrite(right, list), hint, sol: why };
                },
            },
            {
                id: 'write-dialogue', name: 'Write a conversation', level: 3,
                directions: 'Write a short conversation. Use at least three lines of dialogue.',
                gen(rng) {
                    const [topic, sample] = rng.pick(WRITE);
                    return {
                        q: `Write a conversation between <b>${topic}</b>. Use at least three lines of dialogue and at least one question.`,
                        ans: LA.open(sample, ['Quotation marks go around each speaker’s exact words.', 'Each quote starts with a capital letter.', 'Commas, periods, ? and ! are inside the closing quotation marks.', 'Each new speaker starts a new line (paragraph).', 'At least one speaker verb other than said.'], { lines: 6 }),
                        hint: 'Write who speaks first and what they say. Then the other person answers — start a new line.',
                        sol: 'Compare with the sample and check every box.',
                    };
                },
            },
        ],
        assignment: [
            ['direct-indirect', 3], ['colon-semi-choose', 3], ['homophones', 4], ['tag-verb', 3],
            ['quote-choose', 3], ['quote-punct', 5], ['confused', 5], ['report-choose', 3], ['colon-use', 3], ['semicolon-join', 3],
            ['split-quote', 3], ['report-write', 2], ['new-paragraph', 1], ['confused-fix', 4], ['dlr-edit', 4], ['write-dialogue', 1],
        ],
    });
})();
