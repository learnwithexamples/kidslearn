/* Grammar · Step 14 · Relative Clauses & Appositives: who, which, that (grades 4–6).
 * Relative pronouns (who, which, that, whose), relative adverbs (where, when, why), combining
 * sentences, needed vs extra information and its commas, appositives, and the classic mistakes. */
(function () {
    'use strict';

    // ── Sentences with a marked clause: {noun it describes} [clause]. ──
    // kind n = needed (no commas), e = extra (commas). Extra clauses describe a noun that is already
    // clear: a proper noun, or one of a kind (my mom, our principal, the sun).
    const CLAUSE = [
        ['The {soup} [that Dad made] was spicy.', 'n'],
        ['The {boy} [who sits behind me] loves chess.', 'n'],
        ['A carpenter is a {person} [who builds things out of wood].', 'n'],
        ['A compass is a {tool} [that shows which way is north].', 'n'],
        ['A library is a {place} [where you can borrow books].', 'n'],
        ['Winter is the {season} [when many animals hibernate].', 'n'],
        ['The {kite} [that got stuck in the tree] was mine.', 'n'],
        ['The {students} [who finish early] may read a book.', 'n'],
        ['I lost the {bracelet} [that Grandma gave me].', 'n'],
        ['The {dog} [that lives next door] barks at the mail carrier.', 'n'],
        ['Do you remember the {day} [when we saw the double rainbow]?', 'n'],
        ['This is the {park} [where I learned to ride a bike].', 'n'],
        ['The {girl} [whose backpack is red] is my lab partner.', 'n'],
        ['An astronaut is {someone} [who travels into space].', 'n'],
        ['The {cookies} [that we baked] are cooling on the rack.', 'n'],
        ['{Kids} [who play outside] get lots of exercise.', 'n'],
        ['The {bridge} [that crosses the river] is closed for repairs.', 'n'],
        ['We need a {volunteer} [who can carry the drum].', 'n'],
        ['I read a {book} [that made me laugh out loud].', 'n'],
        ['The {museum} [that we visited] had a real dinosaur skeleton.', 'n'],
        ['The {lifeguard} [who saved the swimmer] got a medal.', 'n'],
        ['A thermometer is a {tool} [that measures temperature].', 'n'],
        ['{Animals} [that eat only plants] are called herbivores.', 'n'],
        ['The {team} [that scores the most goals] wins the trophy.', 'n'],
        ['Is this the {bus} [that goes downtown]?', 'n'],
        ['The {puppy} [that chewed my shoe] belongs to my neighbor.', 'n'],
        ['{People} [who recycle] help the planet.', 'n'],
        ['The {house} [where my mom grew up] has a red door.', 'n'],
        ['The {painting} [that hangs in the hall] was made by a student.', 'n'],
        ['A baker is a {person} [whose job is making bread and cakes].', 'n'],
        ['The {shoes} [that I wore yesterday] are still wet.', 'n'],
        ['Tell me the {reason} [why you chose that book].', 'n'],
        ['{Mount Everest} [which is the tallest mountain on Earth] is in Asia.', 'e'],
        ['{Amelia Earhart} [who flew alone across the Atlantic Ocean] was a famous pilot.', 'e'],
        ['The {Nile} [which flows north] is one of the longest rivers in the world.', 'e'],
        ['My {dad} [who grew up on a farm] can milk a cow.', 'e'],
        ['Our {principal} [whose name is Dr. Gomez] greets us every morning.', 'e'],
        ['{Jupiter} [which is the largest planet] has dozens of moons.', 'e'],
        ['We visited {Chicago} [which is on Lake Michigan].', 'e'],
        ['{Saturn} [which has bright rings] is the sixth planet from the sun.', 'e'],
        ['Our {teacher} [who loves poetry] reads us a poem every day.', 'e'],
        ['{Ms. Rivera} [who coaches our soccer team] played in college.', 'e'],
        ['My {mom} [who is a nurse] works at night.', 'e'],
        ['{Antarctica} [which is covered in ice] is the coldest continent.', 'e'],
        ['We hiked around {Lake Tahoe} [where the water is very clear].', 'e'],
        ['Next we drove to {Boston} [where my cousins live].', 'e'],
        ['{Thomas Edison} [who invented a long-lasting light bulb] worked in New Jersey.', 'e'],
        ['The {Elm Street Library} [which opened last year] has a reading garden.', 'e'],
        ['{Grandpa Joe} [who is eighty] still rides his bike to town.', 'e'],
        ['The {sun} [which is a star] gives Earth light and heat.', 'e'],
        ['{Abraham Lincoln} [who was born in a log cabin] became the sixteenth president.', 'e'],
        ['We ate lunch at {Rosa\'s Diner} [which serves pancakes all day].', 'e'],
        ['My {best friend} [whose name is Priya] lives across the street.', 'e'],
        ['Our {school} [which is over a hundred years old] has creaky floors.', 'e'],
        ['{Earth} [which is the third planet from the sun] has one moon.', 'e'],
        ['The {Statue of Liberty} [which stands in New York Harbor] was a gift from France.', 'e'],
        ['Last summer we stayed in {Maine} [where my uncle has a cabin].', 'e'],
        ['{Coach Lee} [whose team won the championship] gave a short speech.', 'e'],
        ['The {Grand Canyon} [which is in Arizona] is over a mile deep.', 'e'],
        ['{Venus} [which is the hottest planet] is covered in thick clouds.', 'e'],
        ['I finally met {Mr. Ruiz} [who writes our school newsletter].', 'e'],
        ['{Hawaii} [which is made up of islands] became a state in 1959.', 'e'],
    ];

    // ── Appositives that give extra information (subject position): name, appositive, rest, be ──
    const APPOS = [
        ['Paris', 'the capital of France', 'is famous for its art museums.', 'is'],
        ['The cheetah', 'the fastest land animal', 'can run up to 70 miles per hour.', 'is'],
        ['Saturn', 'the sixth planet from the sun', 'has many moons.', 'is'],
        ['Mrs. Lee', 'our principal', 'visited our class today.', 'is'],
        ['Rex', 'my uncle\'s dog', 'loves to chase squirrels.', 'is'],
        ['Chess', 'my favorite game', 'takes years to master.', 'is'],
        ['The Pacific', 'the largest ocean', 'touches Asia and the Americas.', 'is'],
        ['Mercury', 'the planet closest to the sun', 'has almost no air.', 'is'],
        ['Dr. Shah', 'our dentist', 'gave me a new toothbrush.', 'is'],
        ['The blue whale', 'the largest animal on Earth', 'eats tiny shrimp called krill.', 'is'],
        ['Mr. Okafor', 'our music teacher', 'plays five instruments.', 'is'],
        ['Lima', 'the capital of Peru', 'is near the Pacific coast.', 'is'],
        ['Ottawa', 'the capital of Canada', 'is in the province of Ontario.', 'is'],
        ['Basketball', 'my brother\'s favorite sport', 'was invented in 1891.', 'is'],
        ['Pluto', 'a dwarf planet', 'is smaller than our moon.', 'is'],
        ['Maya', 'my lab partner', 'found the answer first.', 'is'],
        ['The giraffe', 'the tallest animal in the world', 'has a very long tongue.', 'is'],
        ['Mount Kilimanjaro', 'the highest mountain in Africa', 'is in Tanzania.', 'is'],
        ['Coach Ruiz', 'a former Olympic swimmer', 'teaches us to dive.', 'is'],
        ['Biscuit', 'our class hamster', 'escaped from his cage again.', 'is'],
        ['Ms. Tanaka', 'the school nurse', 'keeps ice packs in her office.', 'is'],
        ['Lucy', 'my next-door neighbor', 'walks her dog every morning.', 'is'],
        ['Sacramento', 'the capital of California', 'is on the Sacramento River.', 'is'],
        ['The Sahara', 'the largest hot desert in the world', 'covers much of northern Africa.', 'is'],
        ['Tokyo', 'the capital of Japan', 'is one of the biggest cities in the world.', 'is'],
        ['Leo', 'the captain of our team', 'scored two goals.', 'is'],
        ['Benjamin Franklin', 'an inventor and writer', 'helped write the Declaration of Independence.', 'was'],
        ['Mr. Diaz', 'our bus driver', 'always says good morning.', 'is'],
        ['Hawaii', 'the fiftieth state', 'is made up of islands.', 'is'],
        ['Kai', 'the new student', 'sits next to me.', 'is'],
        ['Pancakes', 'my favorite breakfast', 'are easy to make.', 'are'],
        ['Lightning', 'a giant spark of electricity', 'can be hotter than the surface of the sun.', 'is'],
        ['Aunt Rosa', 'a pilot', 'flies all over the world.', 'is'],
        ['The Liberty Bell', 'a symbol of freedom', 'is in Philadelphia.', 'is'],
        ['Ruby', 'my little sister', 'just learned to read.', 'is'],
        ['The octopus', 'a clever sea animal', 'can change its color.', 'is'],
        ['Dr. Lin', 'a scientist who studies sharks', 'visited our class.', 'is'],
        ['Soccer', 'the most popular sport in the world', 'is played in almost every country.', 'is'],
        ['Ms. Park', 'our librarian', 'read us a poem.', 'is'],
        ['Juneau', 'the capital of Alaska', 'cannot be reached by road.', 'is'],
        ['Jamal', 'the best speller in our class', 'won the school spelling bee.', 'is'],
        ['Sequoias', 'some of the tallest trees on Earth', 'grow in California.', 'are'],
    ];
    // Needed appositives (no commas): they tell WHICH one. [sentence with {noun} [appositive]]
    const APPOS_N = [
        'My {friend} [Kai] has a pet iguana.',
        'The {planet} [Mars] has two small moons.',
        'The {inventor} [Thomas Edison] held more than a thousand patents.',
        'My {classmate} [Jun] won the spelling bee.',
        'The {scientist} [Marie Curie] won two Nobel Prizes.',
        'Our {neighbor} [Mr. Patel] grows huge pumpkins.',
        'The {painter} [Frida Kahlo] was born in Mexico.',
        'The {president} [George Washington] never lived in the White House.',
        'The {poet} [Langston Hughes] wrote about life in Harlem.',
        'My {teammate} [Ana] scored the winning goal.',
        'The {pilot} [Bessie Coleman] learned to fly in France.',
        'My {cousin\'s friend} [Omar] can juggle five balls.',
    ];

    // Parse a marked sentence. kind: 'n' or 'e'; type: 'rel' or 'app'.
    function parse(src, kind, type) {
        const m = src.match(/^(.*?)\{(.+?)\}(.*?)\[(.+?)\](.*)$/);
        const [, pre, noun, mid, clause, post] = m;
        const bare = (pre + noun + mid + ' ' + clause + post).replace(/\s+/g, ' ').replace(/ ([.?!])/g, '$1').trim();
        const atEnd = /^[.?!]$/.test(post.trim());
        const rest = post.trim();
        const comma = (pre + noun + mid).trim() + ', ' + clause + (atEnd ? rest : ', ' + rest.replace(/^,?\s*/, ''));
        const right = kind === 'e' ? comma : bare;
        const head = (pre + noun + mid).trim();
        const versions = {
            none: bare,
            both: comma,
            first: head + ', ' + clause + (atEnd ? rest : ' ' + rest),
            second: head + ' ' + clause + (atEnd ? ',' + rest : ', ' + rest),
        };
        return { src, kind, type, noun, clause, head, rest, atEnd, bare, right, versions, topic: 'cl-' + bare.slice(0, 34) };
    }
    const ITEMS_REL = CLAUSE.map(([s, k]) => parse(s, k, 'rel'));
    const ITEMS_APP = APPOS.map(([n, a, rest]) => parse(`{${n}} [${a}] ${rest}`, 'e', 'app'))
        .concat(APPOS_N.map(s => parse(s, 'n', 'app')));
    const ITEMS_ALL = ITEMS_REL.concat(ITEMS_APP);
    const nounAccept = n => {
        const out = [n, n.replace(/^(the|my|our)\s+/i, '')];
        if (!/^(the|my|our)\s/i.test(n)) out.push('the ' + n);
        return [...new Set(out)];
    };
    const underline = (it, withCommas) => {
        const v = withCommas ? it.right : it.bare;
        return v.replace(it.clause, `<u>${it.clause}</u>`);
    };
    const whyKind = it => it.kind === 'e'
        ? `Cover <i>${it.clause}</i>: we still know exactly which one is meant (${it.noun}). The information is <b>extra</b>, so it gets commas${it.atEnd ? ' (one comma, because it ends the sentence)' : ' on both sides'}.`
        : `Cover <i>${it.clause}</i>: now we don't know which ${it.noun} is meant. The information is <b>needed</b>, so it gets <b>no commas</b>.`;

    // ── who / which / that / whose: [sentence, answer, type] ──
    // p = person; tn = thing, needed clause; te = thing, extra clause; pos = ownership
    const REL = [
        ['The pilot ___ landed the plane waved to us.', 'who', 'p'],
        ['The doctor ___ helped me was very gentle.', 'who', 'p'],
        ['My neighbor, ___ is a baker, gave us fresh bread.', 'who', 'p'],
        ['The kids ___ won the contest got medals.', 'who', 'p'],
        ['Dr. Ramos, ___ studies whales, visited our school.', 'who', 'p'],
        ['The firefighter ___ visited our class showed us her helmet.', 'who', 'p'],
        ['I have a cousin ___ can speak three languages.', 'who', 'p'],
        ['Our coach, ___ played in college, is very tough.', 'who', 'p'],
        ['The singer ___ performed tonight has a beautiful voice.', 'who', 'p'],
        ['Grandma, ___ loves puzzles, finished one in a day.', 'who', 'p'],
        ['Lifeguards are people ___ keep swimmers safe.', 'who', 'p'],
        ['The farmer ___ grows our apples sells them at the market.', 'who', 'p'],
        ['The boy ___ found my wallet returned it right away.', 'who', 'p'],
        ['Ms. Cho, ___ teaches art, painted the mural.', 'who', 'p'],
        ['An inventor is someone ___ creates new things.', 'who', 'p'],
        ['The twins ___ live on my street are in my class.', 'who', 'p'],
        ['The mayor, ___ was elected last year, opened the new park.', 'who', 'p'],
        ['Anyone ___ wants a snack can have one.', 'who', 'p'],
        ['The explorer ___ reached the South Pole first was Roald Amundsen.', 'who', 'p'],
        ['The bridge ___ crosses the river is closed.', 'that', 'tn'],
        ['I lost the hat ___ Grandma knitted for me.', 'that', 'tn'],
        ['This is the book ___ I told you about.', 'that', 'tn'],
        ['The cookies ___ Dad baked are all gone.', 'that', 'tn'],
        ['A compass is a tool ___ shows directions.', 'that', 'tn'],
        ['The bus ___ goes to the zoo leaves at nine.', 'that', 'tn'],
        ['We found a shell ___ looks like a fan.', 'that', 'tn'],
        ['The volcano ___ erupted last year is quiet now.', 'that', 'tn'],
        ['Did you see the comet ___ streaked across the sky?', 'that', 'tn'],
        ['The robot ___ we built can pick up blocks.', 'that', 'tn'],
        ['The tent ___ we borrowed has a hole in it.', 'that', 'tn'],
        ['Plants ___ grow in the desert store water.', 'that', 'tn'],
        ['The song ___ we sang is stuck in my head.', 'that', 'tn'],
        ['I want a backpack ___ has lots of pockets.', 'that', 'tn'],
        ['The puzzle ___ we finished had a thousand pieces.', 'that', 'tn'],
        ['Is this the key ___ opens the shed?', 'that', 'tn'],
        ['The storm ___ hit our town knocked down trees.', 'that', 'tn'],
        ['The recipe ___ Mom uses came from her grandmother.', 'that', 'tn'],
        ['Whales are animals ___ breathe air.', 'that', 'tn'],
        ['The bakery ___ opened downtown sells bagels.', 'that', 'tn'],
        ['The Nile, ___ flows north, is a very long river.', 'which', 'te'],
        ['Our tent, ___ is bright orange, is easy to spot.', 'which', 'te'],
        ['The city museum, ___ opens at ten, is free on Sundays.', 'which', 'te'],
        ['My bike, ___ is ten years old, still rides well.', 'which', 'te'],
        ['Mars, ___ is called the Red Planet, has two moons.', 'which', 'te'],
        ['The Harbor Point lighthouse, ___ was built in 1890, still works.', 'which', 'te'],
        ['Our backyard, ___ has a big oak tree, is always shady.', 'which', 'te'],
        ['The Grand Canyon, ___ is in Arizona, is over a mile deep.', 'which', 'te'],
        ['My lunchbox, ___ has a broken latch, keeps popping open.', 'which', 'te'],
        ['Jupiter, ___ is the largest planet, has a giant red storm.', 'which', 'te'],
        ['Pizza, ___ is my favorite food, is on the menu today.', 'which', 'te'],
        ['Our school garden, ___ we planted in April, is full of beans.', 'which', 'te'],
        ['We swam in Lake Erie, ___ is one of the Great Lakes.', 'which', 'te'],
        ['My new sneakers, ___ light up when I walk, were a birthday gift.', 'which', 'te'],
        ['The girl ___ bike was stolen called the police.', 'whose', 'pos'],
        ['I have a friend ___ dad is a chef.', 'whose', 'pos'],
        ['The author ___ book we read visited our class.', 'whose', 'pos'],
        ['Mr. Kim, ___ dog is huge, lives next door.', 'whose', 'pos'],
        ['The team ___ coach was sick still won the game.', 'whose', 'pos'],
        ['That is the boy ___ kite got stuck in the tree.', 'whose', 'pos'],
        ['The tree ___ leaves turn bright red is a maple.', 'whose', 'pos'],
        ['We met a woman ___ job is training dolphins.', 'whose', 'pos'],
        ['The student ___ project won first place is in my class.', 'whose', 'pos'],
        ['The car ___ alarm keeps beeping is parked outside.', 'whose', 'pos'],
        ['My aunt, ___ house is by the lake, invited us to visit.', 'whose', 'pos'],
        ['The bird ___ nest is in our gutter sings every morning.', 'whose', 'pos'],
        ['The family ___ cat ran away put up posters.', 'whose', 'pos'],
        ['Is this the kid ___ painting won the prize?', 'whose', 'pos'],
    ];
    const REL_CHOICES = { p: ['who', 'which', 'whose'], tn: ['who', 'that', 'whose'], te: ['who', 'which', 'whose'], pos: ['whose', 'who\'s', 'who'] };
    const REL_WHY = {
        p: 'The clause describes a <b>person</b>, so use <b>who</b>.',
        tn: 'The clause describes a <b>thing or animal</b> and tells which one (needed, no commas), so use <b>that</b>.',
        te: 'The clause describes a <b>thing</b> and adds extra information between commas, so use <b>which</b>.',
        pos: 'The clause shows <b>ownership</b> (whose bike? whose dad?), so use <b>whose</b>. (<i>Who\'s</i> means "who is.")',
    };

    // ── where / when / why ──
    const ADV = [
        ['This is the park ___ we flew our kites.', 'where'], ['The beach ___ we camped had white sand.', 'where'],
        ['I visited the town ___ my dad grew up.', 'where'], ['The kitchen is the room ___ we spend the most time.', 'where'],
        ['Show me the spot ___ you found the fossil.', 'where'], ['The library is a place ___ you can read quietly.', 'where'],
        ['We drove to the farm ___ the pumpkins grow.', 'where'], ['That is the hospital ___ I was born.', 'where'],
        ['The pond ___ the ducks swim is frozen.', 'where'], ['The cave ___ the bats sleep is dark and damp.', 'where'],
        ['This is the corner ___ the bus stops.', 'where'], ['The stage ___ the band played was huge.', 'where'],
        ['Is this the store ___ you bought your boots?', 'where'], ['The zoo is a place ___ you can see giraffes up close.', 'where'],
        ['Do you remember the day ___ we got our puppy?', 'when'], ['Summer is the season ___ we go camping.', 'when'],
        ['Noon is the time ___ we eat lunch.', 'when'], ['I miss the days ___ we lived by the sea.', 'when'],
        ['Friday is the day ___ the library gets new books.', 'when'], ['Spring is the time ___ birds build nests.', 'when'],
        ['That was the year ___ my sister was born.', 'when'], ['Morning is the time ___ I feel the most awake.', 'when'],
        ['Tell me about the moment ___ you crossed the finish line.', 'when'], ['The night ___ the power went out was spooky.', 'when'],
        ['Saturday is the day ___ we clean our rooms.', 'when'], ['Recess is the time ___ we play four square.', 'when'],
        ['Bedtime is the time ___ Dad reads to us.', 'when'],
        ['That is the reason ___ I was late.', 'why'], ['Nobody knows the reason ___ the dog barked.', 'why'],
        ['Can you tell me the reason ___ the sky is blue?', 'why'], ['The reason ___ we moved was my mom\'s new job.', 'why'],
        ['I understand the reason ___ you were upset.', 'why'], ['The coach explained the reason ___ the game was canceled.', 'why'],
        ['Rain is the reason ___ the field is muddy.', 'why'], ['Do you know the reason ___ leaves change color in the fall?', 'why'],
        ['That is the reason ___ I love summer.', 'why'], ['Tell me the reason ___ you chose that book.', 'why'],
        ['The reason ___ the store closed early was the snowstorm.', 'why'], ['Is there a reason ___ the bread is so flat?', 'why'],
    ];
    const ADV_WHY = { where: 'The clause describes a <b>place</b>', when: 'The clause describes a <b>time</b>', why: 'The clause gives a <b>reason</b> (it follows the word <i>reason</i>)' };

    // ── Agreement inside the clause: [singular, plural, rel, base verb, -s verb, rest of clause, main predicate] ──
    const AGREE = [
        ['girl', 'girls', 'who', 'sing', 'sings', 'in the choir', 'waved to us'],
        ['boy', 'boys', 'who', 'live', 'lives', 'next door', 'helped us rake leaves'],
        ['player', 'players', 'who', 'wear', 'wears', 'red socks', 'scored a goal'],
        ['dog', 'dogs', 'that', 'bark', 'barks', 'all night', 'kept me awake'],
        ['tree', 'trees', 'that', 'grow', 'grows', 'by the river', 'fell in the storm'],
        ['student', 'students', 'who', 'ride', 'rides', 'the early bus', 'arrived first'],
        ['bird', 'birds', 'that', 'visit', 'visits', 'our feeder', 'flew away'],
        ['clock', 'clocks', 'that', 'hang', 'hangs', 'in the hall', 'stopped at noon'],
        ['nurse', 'nurses', 'who', 'work', 'works', 'at the clinic', 'gave us stickers'],
        ['farmer', 'farmers', 'who', 'sell', 'sells', 'eggs at the market', 'waved hello'],
        ['robot', 'robots', 'that', 'clean', 'cleans', 'the floors', 'broke down'],
        ['window', 'windows', 'that', 'face', 'faces', 'the street', 'rattled in the wind'],
        ['kid', 'kids', 'who', 'know', 'knows', 'the answer', 'won a prize'],
        ['author', 'authors', 'who', 'write', 'writes', 'mystery books', 'visited our school'],
        ['plant', 'plants', 'that', 'need', 'needs', 'lots of sun', 'grew by the window'],
        ['coach', 'coaches', 'who', 'teach', 'teaches', 'swimming', 'blew the whistle'],
        ['pilot', 'pilots', 'who', 'fly', 'flies', 'the big jets', 'waved from the cockpit'],
        ['bus', 'buses', 'that', 'stop', 'stops', 'at the corner', 'came late'],
        ['kitten', 'kittens', 'that', 'sleep', 'sleeps', 'in the basket', 'woke up hungry'],
        ['volunteer', 'volunteers', 'who', 'help', 'helps', 'at the shelter', 'brought blankets'],
        ['river', 'rivers', 'that', 'flow', 'flows', 'through the valley', 'flooded last spring'],
        ['lamp', 'lamps', 'that', 'sit', 'sits', 'on the desk', 'flickered'],
        ['singer', 'singers', 'who', 'perform', 'performs', 'on Fridays', 'bowed to the crowd'],
        ['scientist', 'scientists', 'who', 'study', 'studies', 'volcanoes', 'gave a talk at our school'],
    ];

    // ── Combine with who/which/that/whose/where/when: [sentence 1, sentence 2, word, answer] ──
    const COMBINE = [
        ['The bridge is closed.', 'The bridge crosses the river.', 'that', 'The bridge that crosses the river is closed.'],
        ['The dog is barking.', 'The dog lives next door.', 'that', 'The dog that lives next door is barking.'],
        ['The girl is my cousin.', 'The girl won the race.', 'who', 'The girl who won the race is my cousin.'],
        ['Mount Rushmore is in South Dakota.', 'Mount Rushmore has four giant faces carved in stone.', 'which', 'Mount Rushmore, which has four giant faces carved in stone, is in South Dakota.'],
        ['I have a cousin.', 'My cousin lives in Peru.', 'who', 'I have a cousin who lives in Peru.'],
        ['The cookies are on the counter.', 'Dad baked the cookies.', 'that', 'The cookies that Dad baked are on the counter.'],
        ['Ms. Ortiz coaches our team.', 'Ms. Ortiz used to play in college.', 'who', 'Ms. Ortiz, who used to play in college, coaches our team.'],
        ['We visited Chicago.', 'Chicago is on Lake Michigan.', 'which', 'We visited Chicago, which is on Lake Michigan.'],
        ['The book was funny.', 'I borrowed the book.', 'that', 'The book that I borrowed was funny.'],
        ['My mom is a nurse.', 'My mom works at night.', 'who', 'My mom, who works at night, is a nurse.'],
        ['The boy has a drum set.', 'The boy lives next door.', 'who', 'The boy who lives next door has a drum set.'],
        ['Jupiter has dozens of moons.', 'Jupiter is the largest planet.', 'which', 'Jupiter, which is the largest planet, has dozens of moons.'],
        ['I found a shell.', 'The shell looks like a fan.', 'that', 'I found a shell that looks like a fan.'],
        ['The students may go to recess.', 'The students finished early.', 'who', 'The students who finished early may go to recess.'],
        ['Our tent is easy to spot.', 'Our tent is bright orange.', 'which', 'Our tent, which is bright orange, is easy to spot.'],
        ['The puppy belongs to my neighbor.', 'The puppy chewed my shoe.', 'that', 'The puppy that chewed my shoe belongs to my neighbor.'],
        ['Grandpa Joe still rides his bike.', 'Grandpa Joe is eighty.', 'who', 'Grandpa Joe, who is eighty, still rides his bike.'],
        ['We need a volunteer.', 'The volunteer can carry the drum.', 'who', 'We need a volunteer who can carry the drum.'],
        ['The museum had a dinosaur skeleton.', 'We visited the museum.', 'that', 'The museum that we visited had a dinosaur skeleton.'],
        ['The Nile is a very long river.', 'The Nile flows north.', 'which', 'The Nile, which flows north, is a very long river.'],
        ['The lifeguard got a medal.', 'The lifeguard saved a swimmer.', 'who', 'The lifeguard who saved a swimmer got a medal.'],
        ['I lost the bracelet.', 'Grandma gave me the bracelet.', 'that', 'I lost the bracelet that Grandma gave me.'],
        ['Antarctica is the coldest continent.', 'Antarctica is covered in ice.', 'which', 'Antarctica, which is covered in ice, is the coldest continent.'],
        ['The team wins the trophy.', 'The team scores the most goals.', 'that', 'The team that scores the most goals wins the trophy.'],
        ['We ate at Rosa\'s Diner.', 'Rosa\'s Diner serves pancakes all day.', 'which', 'We ate at Rosa\'s Diner, which serves pancakes all day.'],
        ['The farmer sells apples at the market.', 'The farmer lives down the road.', 'who', 'The farmer who lives down the road sells apples at the market.'],
        ['The robot can pick up blocks.', 'We built the robot.', 'that', 'The robot that we built can pick up blocks.'],
        ['My best friend lives across the street.', 'My best friend loves dinosaurs.', 'who', 'My best friend, who loves dinosaurs, lives across the street.'],
        ['The Statue of Liberty was a gift from France.', 'The Statue of Liberty stands in New York Harbor.', 'which', 'The Statue of Liberty, which stands in New York Harbor, was a gift from France.'],
        ['Kids get lots of exercise.', 'Kids play outside.', 'who', 'Kids who play outside get lots of exercise.'],
        ['The storm knocked down trees.', 'The storm hit our town.', 'that', 'The storm that hit our town knocked down trees.'],
        ['I read a book.', 'The book made me laugh.', 'that', 'I read a book that made me laugh.'],
        ['The girl is my lab partner.', 'The girl\'s backpack is red.', 'whose', 'The girl whose backpack is red is my lab partner.'],
        ['I have a friend.', 'My friend\'s dad is a chef.', 'whose', 'I have a friend whose dad is a chef.'],
        ['Mr. Kim lives next door.', 'Mr. Kim\'s dog is huge.', 'whose', 'Mr. Kim, whose dog is huge, lives next door.'],
        ['This is the park.', 'I learned to ride a bike in the park.', 'where', 'This is the park where I learned to ride a bike.'],
        ['Saturday is the day.', 'We clean our rooms on Saturday.', 'when', 'Saturday is the day when we clean our rooms.'],
        ['The author visited our class.', 'We read the author\'s book.', 'whose', 'The author whose book we read visited our class.'],
        ['Venus is covered in thick clouds.', 'Venus is the hottest planet.', 'which', 'Venus, which is the hottest planet, is covered in thick clouds.'],
        ['The tree is a maple.', 'The tree\'s leaves turn bright red.', 'whose', 'The tree whose leaves turn bright red is a maple.'],
        ['Abraham Lincoln became the sixteenth president.', 'Abraham Lincoln was born in a log cabin.', 'who', 'Abraham Lincoln, who was born in a log cabin, became the sixteenth president.'],
        ['We visited the town.', 'My dad grew up in the town.', 'where', 'We visited the town where my dad grew up.'],
    ];

    // ── Fix the clause or appositive: [wrong, right, other accepted answers, reason] ──
    const FIX = [
        ['The girl which won the race is my cousin.', 'The girl who won the race is my cousin.', ['The girl that won the race is my cousin.'], 'Use <b>who</b> for people, not <i>which</i>.'],
        ['The bike what I borrowed has a flat tire.', 'The bike that I borrowed has a flat tire.', ['The bike which I borrowed has a flat tire.', 'The bike I borrowed has a flat tire.'], '<i>What</i> never starts a describing clause. Use <b>that</b>.'],
        ['The boy who he lives next door has a drum set.', 'The boy who lives next door has a drum set.', ['The boy that lives next door has a drum set.'], '<i>Who</i> already stands for the boy, so the extra <i>he</i> must go.'],
        ['My aunt, who\'s dog is huge, lives on a farm.', 'My aunt, whose dog is huge, lives on a farm.', [], 'The dog belongs to her: <b>whose</b> shows ownership. <i>Who\'s</i> means "who is."'],
        ['Grandpa Joe who loves jazz plays the saxophone.', 'Grandpa Joe, who loves jazz, plays the saxophone.', [], 'We know who Grandpa Joe is, so the clause is extra: put commas on <b>both</b> sides.'],
        ['Students, who are late, must sign in at the office.', 'Students who are late must sign in at the office.', [], 'The clause tells <b>which</b> students (only the late ones), so it is needed: <b>no commas</b>.'],
        ['Mars, which is called the Red Planet has two moons.', 'Mars, which is called the Red Planet, has two moons.', [], 'An extra clause in the middle needs <b>two</b> commas, like handles.'],
        ['We went to the aquarium. Which was a lot of fun.', 'We went to the aquarium, which was a lot of fun.', [], '"Which was a lot of fun" cannot stand alone — it is a fragment. Attach it with a comma.'],
        ['The teacher that she teaches art is new.', 'The teacher who teaches art is new.', ['The teacher that teaches art is new.'], 'The relative pronoun already stands for the teacher, so the extra <i>she</i> must go.'],
        ['The puppy belongs to my neighbor that chewed my shoe.', 'The puppy that chewed my shoe belongs to my neighbor.', [], 'The puppy chewed the shoe, not the neighbor. Put the clause right after <b>puppy</b>.'],
        ['I gave the cookie to my dog that was broken.', 'I gave the cookie that was broken to my dog.', [], 'The cookie was broken, not the dog. Put the clause right after <b>cookie</b>.'],
        ['The movie that we watched it last night was scary.', 'The movie that we watched last night was scary.', ['The movie which we watched last night was scary.', 'The movie we watched last night was scary.'], '<i>That</i> already stands for the movie, so the extra <i>it</i> must go.'],
        ['The kids which live on my street ride bikes together.', 'The kids who live on my street ride bikes together.', ['The kids that live on my street ride bikes together.'], 'Kids are people: use <b>who</b>.'],
        ['Is this the coat what you lost?', 'Is this the coat that you lost?', ['Is this the coat which you lost?', 'Is this the coat you lost?'], '<i>What</i> never starts a describing clause. Use <b>that</b>.'],
        ['The Nile which flows north is a very long river.', 'The Nile, which flows north, is a very long river.', [], 'There is only one Nile, so the clause is extra: two commas.'],
        ['The man whose fixing our roof is my uncle.', 'The man who\'s fixing our roof is my uncle.', ['The man who is fixing our roof is my uncle.'], 'The man <i>is</i> fixing the roof: <b>who\'s</b> = who is. <i>Whose</i> shows ownership.'],
        ['My best friend, who loves soccer plays goalie.', 'My best friend, who loves soccer, plays goalie.', [], 'An extra clause in the middle needs a comma on <b>both</b> sides.'],
        ['The book, that I borrowed, is overdue.', 'The book that I borrowed is overdue.', [], 'A <b>that</b> clause tells which one. It is needed, so it never gets commas.'],
        ['I saw a bird on the fence that had a red head.', 'On the fence I saw a bird that had a red head.', ['On the fence, I saw a bird that had a red head.'], 'The bird had a red head, not the fence. Move the clause next to <b>bird</b> by moving "on the fence" to the front.'],
        ['Lena bakes cupcakes, who is twelve.', 'Lena, who is twelve, bakes cupcakes.', [], 'The clause describes Lena, so it goes right after her name — with two commas, because it is extra.'],
        ['The dog that it barks all night lives next door.', 'The dog that barks all night lives next door.', ['The dog which barks all night lives next door.'], '<i>That</i> already stands for the dog, so the extra <i>it</i> must go.'],
        ['Our school, which it is very old, has creaky floors.', 'Our school, which is very old, has creaky floors.', [], '<i>Which</i> already stands for the school, so the extra <i>it</i> must go.'],
        ['The scientist which discovered the comet gave a talk.', 'The scientist who discovered the comet gave a talk.', ['The scientist that discovered the comet gave a talk.'], 'A scientist is a person: use <b>who</b>.'],
        ['Mr. Lopez who owns the bakery gave us free rolls.', 'Mr. Lopez, who owns the bakery, gave us free rolls.', [], 'The name already tells who he is, so the clause is extra: two commas.'],
        ['The girls who sings in the choir practiced all week.', 'The girls who sing in the choir practiced all week.', ['The girls that sing in the choir practiced all week.'], '<i>Who</i> stands for <i>girls</i> (plural), so the verb is <b>sing</b>.'],
        ['The tree that grow by the river fell in the storm.', 'The tree that grows by the river fell in the storm.', ['The tree which grows by the river fell in the storm.'], '<i>That</i> stands for <i>tree</i> (one), so the verb is <b>grows</b>.'],
        ['My uncle has a parrot that it can say hello.', 'My uncle has a parrot that can say hello.', ['My uncle has a parrot which can say hello.'], '<i>That</i> already stands for the parrot, so the extra <i>it</i> must go.'],
        ['We hiked to the waterfall. Which was taller than a house.', 'We hiked to the waterfall, which was taller than a house.', [], 'A <i>which</i> clause alone is a fragment. Join it to the sentence with a comma.'],
        ['A thermometer is a tool, that measures temperature.', 'A thermometer is a tool that measures temperature.', ['A thermometer is a tool which measures temperature.'], 'The clause tells what kind of tool — needed, so no comma.'],
        ['The player who\'s jersey is torn needs a new one.', 'The player whose jersey is torn needs a new one.', [], 'The jersey belongs to the player: <b>whose</b>. <i>Who\'s</i> means "who is."'],
        ['The students, who finish early, may read.', 'The students who finish early may read.', [], 'Only the students who finish early may read — the clause tells which ones, so no commas.'],
        ['Venus which is the hottest planet is covered in clouds.', 'Venus, which is the hottest planet, is covered in clouds.', [], 'There is only one Venus, so the clause is extra: two commas.'],
        ['The coach what trained us was proud.', 'The coach who trained us was proud.', ['The coach that trained us was proud.'], '<i>What</i> never starts a describing clause. A coach is a person: <b>who</b>.'],
        ['The firefighter who she rescued the kitten got a medal.', 'The firefighter who rescued the kitten got a medal.', ['The firefighter that rescued the kitten got a medal.'], '<i>Who</i> already stands for the firefighter, so the extra <i>she</i> must go.'],
        ['I know a boy whose has six brothers.', 'I know a boy who has six brothers.', ['I know a boy that has six brothers.'], 'Nothing is owned here; the boy <i>has</i> brothers. Use <b>who</b>.'],
        ['Our tent which is bright orange is easy to spot.', 'Our tent, which is bright orange, is easy to spot.', [], 'We know which tent (ours), so the clause is extra: two commas.'],
        ['The cookies that Dad baked them are gone.', 'The cookies that Dad baked are gone.', ['The cookies which Dad baked are gone.', 'The cookies Dad baked are gone.'], '<i>That</i> already stands for the cookies, so the extra <i>them</i> must go.'],
        ['Dr. Shah our dentist gave me a toothbrush.', 'Dr. Shah, our dentist, gave me a toothbrush.', [], '<i>Our dentist</i> is an appositive that renames Dr. Shah. It is extra, so it needs two commas.'],
        ['Chess, my favorite game takes years to master.', 'Chess, my favorite game, takes years to master.', [], 'An appositive in the middle of a sentence needs a comma on both sides.'],
        ['The girl whose kite got stuck she climbed the tree.', 'The girl whose kite got stuck climbed the tree.', [], 'The subject is already <i>the girl</i>; the extra <i>she</i> must go.'],
        ['Paris the capital of France is famous for its museums.', 'Paris, the capital of France, is famous for its museums.', [], '<i>The capital of France</i> renames Paris and is extra: two commas.'],
    ];

    // ── Open writing ──
    const OPEN = [
        { q: 'Finish the sentence with a clause of your own: <i>A hero is someone who ___.</i>', sample: 'A hero is someone who helps other people even when it is hard or scary.', check: ['The clause starts with <i>who</i> and has its own verb', 'It tells which kind of person (needed — no commas)', 'The whole thing is one complete sentence', 'Capital at the start and a period at the end'] },
        { q: 'Finish the sentence with a clause of your own: <i>Saturday is the day when ___.</i>', sample: 'Saturday is the day when my family makes pancakes and goes to the park.', check: ['The clause starts with <i>when</i> and has a subject and a verb', 'It tells about the time (Saturday)', 'No comma before <i>when</i>', 'Capital at the start and a period at the end'] },
        { q: 'Finish the sentence with a clause of your own: <i>My favorite place is a spot where ___.</i>', sample: 'My favorite place is a spot where the creek bends and the frogs sing at night.', check: ['The clause starts with <i>where</i> and describes a place', 'It has its own subject and verb', 'No comma before <i>where</i> (it tells which spot)', 'Capital at the start and a period at the end'] },
        { q: 'Write a sentence about a famous place. Add an <b>extra</b> clause that begins with <b>which</b>. Use commas.', sample: 'The Golden Gate Bridge, which is painted bright orange, crosses the entrance to San Francisco Bay.', check: ['The clause starts with <i>which</i> and comes right after the place', 'There is a comma before and after the clause (or one comma if it ends the sentence)', 'You can lift the clause out and the sentence still works', 'Capitals for the place name'] },
        { q: 'Write a sentence about someone in your family. Add an <b>extra</b> clause that begins with <b>who</b>. Use commas.', sample: 'My mom, who loves to garden, grows tomatoes as big as softballs.', check: ['The clause starts with <i>who</i> and describes a person', 'Commas on both sides of the clause', 'The verb in the clause agrees with the person', 'Capital at the start and an end mark'] },
        { q: 'Write a sentence with an <b>appositive</b> that tells about a pet or an animal.', sample: 'Pepper, our fluffy gray cat, sleeps on my homework every night.', check: ['The appositive is a noun phrase that renames the animal', 'It comes right after the noun it renames', 'Commas set it off', 'Capital at the start and an end mark'] },
        { q: 'Write a definition of a job using <b>who</b>: <i>A ___ is a person who ___.</i>', sample: 'A veterinarian is a person who takes care of sick and injured animals.', check: ['The clause starts with <i>who</i>', 'It explains what the person does', 'No commas — the clause tells which kind of person', 'Capital at the start and a period at the end'] },
        { q: 'Write a definition of a tool using <b>that</b>: <i>A ___ is a tool that ___.</i>', sample: 'A magnifying glass is a tool that makes small things look bigger.', check: ['The clause starts with <i>that</i>', 'It explains what the tool does', 'No commas — the clause tells which kind of tool', 'Capital at the start and a period at the end'] },
        { q: 'Combine these into one sentence with <b>whose</b>: <i>I have a neighbor. My neighbor\'s garden is full of sunflowers.</i> Then write one more <b>whose</b> sentence of your own.', sample: 'I have a neighbor whose garden is full of sunflowers. The boy whose dog won the contest gave everyone a treat.', check: ['Each sentence uses <i>whose</i> to show ownership', '<i>Whose</i> comes right after the owner', 'Not <i>who\'s</i> (that means "who is")', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences about a book character: one with a <b>needed</b> clause (no commas) and one with an <b>extra</b> clause (commas).', sample: 'The girl who finds the map is the hero of the story. Captain Reed, who never smiles, finally laughs at the end.', check: ['The needed clause tells which person and has no commas', 'The extra clause is set off by commas', 'Each clause comes right after its noun', 'Capitals and end marks are correct'] },
        { q: 'Write a sentence about a holiday or season with <b>when</b>, and a sentence about a place with <b>where</b>.', sample: 'Fall is the season when the maple trees turn red. The lake where we fish is only a mile from our house.', check: ['<i>When</i> describes a time; <i>where</i> describes a place', 'Each clause has its own subject and verb', 'Each clause comes right after its noun', 'Capitals and end marks are correct'] },
        { q: 'Write a sentence with an <b>appositive</b> about your school, teacher or town.', sample: 'Ms. Grant, our principal, plays the banjo at every school assembly.', check: ['The appositive renames a noun', 'It comes right after that noun', 'It is set off with commas (two in the middle, one at the end)', 'Capitals for names'] },
        { q: 'Write a sentence about an invention. Use <b>which</b> or <b>that</b> correctly.', sample: 'The telephone, which was invented in 1876, changed how people talk to each other.', check: ['<i>Which</i> is used for extra information, with commas', 'Or <i>that</i> is used for needed information, with no commas', 'The clause comes right after the invention', 'Capitals and end marks are correct'] },
        { q: 'Finish the sentence with a clause of your own: <i>The best gift is one that ___.</i>', sample: 'The best gift is one that someone made just for you.', check: ['The clause starts with <i>that</i> and has its own verb', 'It tells which kind of gift (no commas)', 'It is one complete sentence', 'Capital at the start and a period at the end'] },
    ];

    LA.register({
        course: 'grammar',
        id: 14,
        goals: [
            'Use a <b>relative clause</b> — a clause that starts with <b>who, which, that</b> or <b>whose</b> — to describe a noun.',
            'Use the relative adverbs <b>where, when</b> and <b>why</b> to describe a place, a time or a reason.',
            'Combine two sentences by tucking one into the other as a clause or an <b>appositive</b>.',
            'Decide whether information is <b>needed</b> or <b>extra</b> — and put commas around extra information only.',
            'Fix the classic mistakes: <i>which</i> for people, <i>what</i> as a describer, an extra pronoun, and a clause far from its noun.',
        ],
        reminder: 'who = people, which = things (extra, with commas), that = things (needed, no commas), whose = belongs to. Cover the clause: if you still know which one, it is extra — use commas (two in the middle). Keep the clause right after its noun.',
        tutorial: [
            {
                h: 'Describing with a whole clause',
                html: `<p>An adjective describes a noun: the <b>red</b> kite. Sometimes one word is not enough. You can describe a noun with a
                    whole <b>clause</b> — a group of words with its own subject and verb.</p>
                    <div class="la-rule">the <b>red</b> kite → the kite <span class="hl3">that got stuck in the tree</span></div>
                    <p>A clause like this is called a <b>relative clause</b> (or <b>adjective clause</b>). It tells <i>which one</i> or
                    <i>what kind</i>, just like an adjective. It comes <b>right after</b> the noun it describes.</p>
                    <ul><li>The <span class="hl1">girl</span> <span class="hl3">who sits next to me</span> has a pet snake.</li>
                    <li>I found a <span class="hl1">shell</span> <span class="hl3">that looks like a fan</span>.</li>
                    <li><span class="hl1">Mars</span>, <span class="hl3">which is called the Red Planet</span>, has two moons.</li></ul>
                    <div class="la-key">A relative clause cannot stand alone. "Who sits next to me." is a fragment. It must be tucked into a sentence, next to its noun.</div>`,
            },
            {
                h: 'The relative pronouns: who, which, that, whose',
                html: `<p>A relative clause usually begins with a <b>relative pronoun</b>. It stands for the noun the clause describes.</p>
                    <table><tr><th>Word</th><th>Use it for</th><th>Example</th></tr>
                    <tr><td><b>who</b></td><td>people</td><td>the pilot <b>who</b> landed the plane</td></tr>
                    <tr><td><b>which</b></td><td>things and animals (extra information, with commas)</td><td>My bike, <b>which</b> is ten years old, still rides well.</td></tr>
                    <tr><td><b>that</b></td><td>things and animals (needed information, no commas)</td><td>the bridge <b>that</b> crosses the river</td></tr>
                    <tr><td><b>whose</b></td><td>ownership — for people or things</td><td>the girl <b>whose</b> bike was stolen; the tree <b>whose</b> leaves turn red</td></tr>
                    <tr><td><b>whom</b></td><td>people who <i>receive</i> the action (formal)</td><td>the coach <b>whom</b> we thanked (see lesson 13)</td></tr></table>
                    <div class="la-warn"><b>Classic mistakes:</b> "the girl <s>which</s> won" → <b>who</b> (she is a person).
                    "the bike <s>what</s> I borrowed" → <b>that</b> (<i>what</i> never starts a describing clause).
                    "the boy <s>who's</s> dog barks" → <b>whose</b> (<i>who's</i> means "who is").</div>
                    <div class="la-tip">You will also hear <i>that</i> used for people ("the girl that won"). It is fine in talk, but <b>who</b> is the better choice in writing.</div>`,
            },
            {
                h: 'The relative adverbs: where, when, why',
                html: `<p>Three more words can start a relative clause. They describe a <b>place</b>, a <b>time</b> or a <b>reason</b>.</p>
                    <div class="la-cols"><div><h4>where = a place</h4><p>the park <b>where</b> we play<br>the town <b>where</b> Dad grew up</p></div>
                    <div><h4>when = a time</h4><p>the day <b>when</b> school starts<br>the season <b>when</b> birds return</p></div>
                    <div><h4>why = a reason</h4><p>the reason <b>why</b> I was late<br>the reason <b>why</b> leaves change color</p></div></div>
                    <div class="la-tip"><b>Check:</b> <i>where</i> means "at which" or "in which" place: the park where we play = the park <i>in which</i> we play.
                    <i>When</i> means "at which time." <i>Why</i> almost always follows the word <b>reason</b>.</div>`,
            },
            {
                h: 'Combining two sentences',
                html: `<p>Two short sentences about the same noun can become one smooth sentence.</p>
                    <ol><li>Find the noun that both sentences share.</li>
                    <li>In the second sentence, replace that noun with <b>who, which, that</b> or <b>whose</b>.</li>
                    <li>Slide the new clause in <b>right after</b> the noun in the first sentence.</li></ol>
                    <table><tr><th>Two sentences</th><th>One sentence</th></tr>
                    <tr><td>The dog is barking. The dog lives next door.</td><td>The dog <b>that lives next door</b> is barking.</td></tr>
                    <tr><td>I have a cousin. My cousin lives in Peru.</td><td>I have a cousin <b>who lives in Peru</b>.</td></tr>
                    <tr><td>The girl is my lab partner. The girl's backpack is red.</td><td>The girl <b>whose backpack is red</b> is my lab partner.</td></tr>
                    <tr><td>This is the park. I learned to ride a bike in the park.</td><td>This is the park <b>where I learned to ride a bike</b>.</td></tr></table>
                    <div class="la-warn"><b>Don't repeat the noun.</b> The relative pronoun already stands for it: "the boy who <s>he</s> lives next door,"
                    "the cookies that Dad baked <s>them</s>."</div>
                    <div class="la-tip">The verb in the clause agrees with the noun before <i>who/which/that</i>: the <b>girls</b> who <b>sing</b>; the <b>girl</b> who <b>sings</b>.</div>`,
            },
            {
                h: 'Needed or extra? The comma test',
                html: `<p>Some clauses are <b>needed</b> to tell <i>which one</i>. Others just add <b>extra</b> information about a noun we already know.</p>
                    <div class="la-rule">Cover the clause with your hand. Do you still know exactly which person or thing is meant?
                    Yes → it is <b>extra</b> → use commas. No → it is <b>needed</b> → no commas.</div>
                    <table><tr><th>Sentence</th><th>Cover the clause</th><th>Commas?</th></tr>
                    <tr><td>The boy <u>who sits behind me</u> loves chess.</td><td>"The boy loves chess." Which boy? We don't know.</td><td><b>Needed</b> — no commas</td></tr>
                    <tr><td>Mr. Ortiz, <u>who coaches our team</u>, played in college.</td><td>"Mr. Ortiz played in college." We know who he is.</td><td><b>Extra</b> — commas</td></tr>
                    <tr><td>Students <u>who are late</u> must sign in.</td><td>"Students must sign in." All students? No — only the late ones.</td><td><b>Needed</b> — no commas</td></tr></table>
                    <div class="la-key">Commas around extra information work like <b>handles</b>: you can lift the clause out and the sentence still works.
                    In the middle of a sentence it takes <b>two</b> commas. At the end, one comma: "We visited Chicago<b>,</b> which is on Lake Michigan."</div>
                    <div class="la-tip"><b>Clues:</b> after a name (Mars, Ms. Rivera, the Nile) or a one-of-a-kind noun (my mom, the sun, our principal), the clause is almost
                    always extra. <b>that</b> clauses are always needed — never put commas around them. Use <b>which</b> for extra information about a thing.</div>`,
            },
            {
                h: 'Appositives: a noun that renames a noun',
                html: `<p>An <b>appositive</b> is a noun or noun phrase placed right beside another noun to rename it or tell more about it.</p>
                    <ul><li><span class="hl1">Luna</span>, <span class="hl4">our cat</span>, sleeps all day.</li>
                    <li><span class="hl1">Paris</span>, <span class="hl4">the capital of France</span>, is famous for its art.</li>
                    <li>We met <span class="hl1">Dr. Lin</span>, <span class="hl4">a scientist who studies sharks</span>.</li></ul>
                    <p>An appositive is like a relative clause with <i>who is</i> or <i>which is</i> taken out: "Luna, <s>who is</s> our cat, sleeps all day."</p>
                    <div class="la-cols"><div><h4>Extra → commas</h4><p>Chess, <b>my favorite game</b>, takes years to master.<br>I gave the card to Mrs. Lee, <b>our principal</b>.</p></div>
                    <div><h4>Needed → no commas</h4><p>My friend <b>Kai</b> has an iguana. (I have many friends — the name tells which one.)<br>The planet <b>Mars</b> has two moons.</p></div></div>
                    <p><b>Combining with an appositive:</b> "Ms. Park is our librarian. Ms. Park read us a poem." → "Ms. Park, <b>our librarian</b>, read us a poem."</p>`,
            },
            {
                h: 'Keep the clause next to its noun',
                html: `<p>A relative clause describes the noun <b>right before it</b>. Put it in the wrong place and the sentence says something silly.</p>
                    <table><tr><th>Silly</th><th>Fixed</th></tr>
                    <tr><td>I gave the cookie to my dog <s>that was broken</s>. (a broken dog?)</td><td>I gave the cookie <b>that was broken</b> to my dog.</td></tr>
                    <tr><td>The puppy belongs to my neighbor <s>that chewed my shoe</s>. (the neighbor chewed it?)</td><td>The puppy <b>that chewed my shoe</b> belongs to my neighbor.</td></tr>
                    <tr><td>I saw a bird on the fence <s>that had a red head</s>.</td><td>On the fence I saw a bird <b>that had a red head</b>.</td></tr></table>
                    <div class="la-warn"><b>Don't let the clause float away as a fragment:</b> "We went to the aquarium. <s>Which was fun.</s>" → "We went to the aquarium, <b>which was fun</b>."</div>`,
            },
            {
                h: 'Putting it together: a clause checklist',
                html: `<ol><li><b>Who or what am I describing?</b> A person → who. A thing → that or which. Ownership → whose. A place, time or reason → where, when, why.</li>
                    <li><b>Is it right after its noun?</b> If not, move it.</li>
                    <li><b>Did I repeat the noun?</b> Cross out the extra he, she, it or them.</li>
                    <li><b>Does the verb agree</b> with the noun before the clause?</li>
                    <li><b>Cover test:</b> extra information gets commas (two in the middle, one at the end); needed information gets none.</li>
                    <li><b>Can I tuck in an appositive</b> to join two short sentences?</li></ol>
                    <div class="la-model">Our town has a lighthouse <b>that</b> still works. Captain Ada Ross, <b>who</b> kept the light for forty years, lived in the little
                    house <b>where</b> the gift shop is now. The lighthouse, <b>which</b> was built in 1890, is painted red and white. Visitors <b>who</b> climb all
                    127 steps can see three islands. My uncle, <b>a park ranger</b>, gives tours every Saturday.</div>`,
            },
        ],
        summary: [
            { topic: 'The words', points: ['who = people; which/that = things; whose = ownership', 'where = place, when = time, why = reason', 'Never "what" as a describer'] },
            { topic: 'Building', points: ['The clause goes right after its noun', 'Replace the shared noun — don\'t repeat it', 'Clause verb agrees: the girls who sing'] },
            { topic: 'Commas', points: ['Cover test: still know which one? → extra → commas', 'Two commas in the middle, one at the end', 'that clauses never take commas'] },
            { topic: 'Appositives', points: ['A noun that renames a noun: Paris, the capital of France,', 'Extra → commas; needed (my friend Kai) → none'] },
        ],
        examples: [
            { title: 'who, which, that or whose?', q: 'Choose: "The baker ___ makes our bread gets up at four." (who / which / whose)', steps: ['What does the clause describe? <i>The baker</i> — a person.', 'Is anything owned? No.', 'A person → <b>who</b>.'], answer: '<b>who</b>' },
            { title: 'where, when or why?', q: 'Choose: "July is the month ___ we visit Grandma." (where / when / why)', steps: ['The clause describes <i>month</i> — a time.', 'A time → <b>when</b>.'], answer: '<b>when</b>' },
            { title: 'Find the clause', q: 'Write the relative clause and the noun it describes: "The sandwich that Leo packed was squished."', steps: ['Find the relative pronoun: <i>that</i>.', 'The clause runs from <i>that</i> to the end of its verb part: <i>that Leo packed</i>.', 'What was packed? The <i>sandwich</i> — the noun right before the clause.'], answer: '<b>that Leo packed</b> — describes <b>sandwich</b>' },
            { title: 'Combine with that', q: 'Combine using <b>that</b>: "The cake is in the fridge. Mom made the cake."', steps: ['The shared noun is <i>cake</i>.', 'In the second sentence, replace <i>the cake</i> with <i>that</i>: "that Mom made."', 'Slide it in right after <i>cake</i>. No commas — it tells which cake.'], answer: '<b>The cake that Mom made is in the fridge.</b>' },
            { title: 'Needed or extra?', q: 'Add commas if needed: "The Mississippi River which flows into the Gulf of Mexico is very wide."', steps: ['Cover the clause: "The Mississippi River is very wide." We still know which river.', 'So the clause is extra: it needs commas.', 'It is in the middle, so use two commas — one before <i>which</i> and one after <i>Mexico</i>.'], answer: '<b>The Mississippi River, which flows into the Gulf of Mexico, is very wide.</b>' },
            { title: 'Combine with an appositive', q: 'Turn the first sentence into an appositive: "Mr. Grant is our janitor. Mr. Grant fixed the swing."', steps: ['The first sentence renames Mr. Grant: <i>our janitor</i>.', 'Put <i>our janitor</i> right after the name.', 'It is extra (we know who Mr. Grant is), so use two commas.'], answer: '<b>Mr. Grant, our janitor, fixed the swing.</b>' },
            { title: 'Fix the clause', q: 'Fix the sentence: "My grandma knitted a scarf for my brother that has blue stripes."', steps: ['What has blue stripes — the scarf or my brother? The scarf!', 'Move the clause right after <i>scarf</i>.'], answer: '<b>My grandma knitted a scarf that has blue stripes for my brother.</b>' },
        ],
        practice: [
            {
                id: 'rel-pronoun', name: 'who, which, that or whose?', level: 1,
                directions: 'Choose the word that correctly begins the clause.',
                gen: LA.fromBank(REL, ([s, right, type], rng) => ({
                    topic: 'rp-' + s.slice(0, 30),
                    q: s.replace('___', LA.blank),
                    ans: LA.mc(rng, right, REL_CHOICES[type].filter(c => c !== right), { inline: true }),
                    hint: 'What does the clause describe: a person, a thing, or something that belongs to someone? Are there commas around it?',
                    sol: `${REL_WHY[type]} "${s.replace('___', `<b>${right}</b>`)}"`,
                })),
            },
            {
                id: 'rel-adverb', name: 'where, when or why?', level: 1,
                directions: 'Choose where, when or why to begin the clause.',
                gen: LA.fromBank(ADV, ([s, right]) => ({
                    topic: 'ra-' + s.slice(0, 30),
                    q: s.replace('___', LA.blank),
                    ans: LA.mc(null, right, ['where', 'when', 'why'], { keepOrder: true, inline: true }),
                    hint: 'Look at the noun right before the blank. Is it a place, a time or a reason?',
                    sol: `${ADV_WHY[right]}, so use <b>${right}</b>: "${s.replace('___', `<b>${right}</b>`)}"`,
                })),
            },
            {
                id: 'find-clause', name: 'Find the clause', level: 1,
                directions: 'Write the relative clause in each sentence (start with who, which, that, whose, where, when or why).',
                gen: LA.fromBank(ITEMS_REL, it => ({
                    topic: it.topic,
                    q: it.right,
                    ans: LA.text(it.clause),
                    hint: 'Find the word who, which, that, whose, where, when or why. The clause starts there and ends before the main verb or at the end of the sentence.',
                    sol: `The clause is <b>${it.clause}</b>. It describes <i>${it.noun}</i>.`,
                })),
            },
            {
                id: 'which-noun', name: 'Which noun does it describe?', level: 1,
                directions: 'The relative clause is underlined. Write the noun it describes.',
                gen: LA.fromBank(ITEMS_REL, it => ({
                    topic: it.topic,
                    q: underline(it, true),
                    ans: LA.text(it.noun, nounAccept(it.noun)),
                    hint: 'Look at the word or name right before the clause. What is the clause telling more about?',
                    sol: `The clause <i>${it.clause}</i> tells more about <b>${it.noun}</b>, the noun right before it.`,
                })),
            },
            {
                id: 'agree-clause', name: 'Make the clause verb agree', level: 2,
                directions: 'Choose the verb that agrees with the noun the clause describes.',
                gen(rng) {
                    const [sg, pl, rel, base, s3, rest, main] = rng.pick(AGREE);
                    const plural = rng.bool();
                    const noun = plural ? pl : sg;
                    const right = plural ? base : s3;
                    return {
                        topic: 'ag-' + sg,
                        q: `The ${noun} ${rel} ${LA.blank} ${rest} ${main}.`,
                        ans: LA.mc(null, right, [base, s3], { keepOrder: true, inline: true }),
                        hint: `<i>${LA.cap(rel)}</i> stands for the noun right before it. Is that noun one or more than one?`,
                        sol: `<i>${LA.cap(rel)}</i> stands for <i>${noun}</i>, which is ${plural ? 'plural' : 'singular'}, so the verb is <b>${right}</b>: "The ${noun} ${rel} ${right} ${rest} ${main}."`,
                    };
                },
            },
            {
                id: 'needed-extra', name: 'Needed or extra?', level: 2,
                directions: 'The commas have been left out. Is the underlined part needed to tell which one, or is it extra information?',
                gen: LA.fromBank(ITEMS_ALL, it => ({
                    topic: it.topic,
                    q: underline(it, false),
                    ans: LA.mc(null, it.kind === 'e' ? 'Extra — it needs commas' : 'Needed — no commas', ['Needed — no commas', 'Extra — it needs commas'], { keepOrder: true }),
                    hint: 'Cover the underlined part. Do you still know exactly which person or thing is meant?',
                    sol: whyKind(it),
                })),
            },
            {
                id: 'add-commas', name: 'Add the commas', level: 2,
                directions: 'Rewrite each sentence. Add commas around a clause or appositive that gives extra information. If no commas are needed, copy the sentence as it is.',
                gen: LA.fromBank(ITEMS_ALL, it => ({
                    topic: it.topic,
                    q: it.bare,
                    ans: LA.rewrite(it.right),
                    hint: 'Find the clause or appositive. Cover it: do you still know which one? Extra → commas (two in the middle, one at the end). Needed → none.',
                    sol: whyKind(it),
                })),
            },
            {
                id: 'appositive', name: 'Find the appositive', level: 2,
                directions: 'Answer each question about the appositive.',
                gen(rng) {
                    const it = rng.pick(ITEMS_APP);
                    if (rng.bool()) return {
                        topic: it.topic,
                        q: `Write the appositive: <i>${it.right}</i>`,
                        ans: LA.text(it.clause),
                        hint: 'Look for a noun or noun phrase that sits right beside another noun and renames it.',
                        sol: `<b>${it.clause}</b> renames <i>${it.noun}</i>.`,
                    };
                    return {
                        topic: it.topic,
                        q: `Which noun does the appositive <u>${it.clause}</u> rename? <i>${it.right}</i>`,
                        ans: LA.text(it.noun, nounAccept(it.noun)),
                        hint: 'An appositive sits right beside the noun it renames.',
                        sol: `<i>${it.clause}</i> is another name for <b>${it.noun}</b>.`,
                    };
                },
            },
            {
                id: 'combine', name: 'Combine with a clause', level: 2,
                directions: 'Combine the two sentences. Turn the second sentence into a clause that begins with the word in ( ), and put it right after the noun it describes. Use commas only if the clause gives extra information.',
                gen: LA.fromBank(COMBINE, ([s1, s2, w, r]) => ({
                    topic: 'cb-' + s1.slice(0, 30),
                    q: `${s1} ${s2} <b>(${w})</b>`,
                    ans: LA.rewrite(r),
                    hint: `Find the noun both sentences share. Replace it in the second sentence with <i>${w}</i>, then slide the clause in right after that noun in the first sentence.`,
                    sol: `"${r}" ${/,/.test(r) ? 'The clause is extra (we already know which one), so it has commas.' : 'The clause tells which one, so it has no commas.'}`,
                })),
            },
            {
                id: 'which-correct', name: 'Which is punctuated correctly?', level: 3,
                directions: 'Choose the sentence that is punctuated correctly.',
                gen(rng) {
                    const it = rng.pick(ITEMS_ALL);
                    const v = it.versions;
                    let wrong;
                    if (it.kind === 'n') wrong = [v.both, it.atEnd ? v.first : rng.pick([v.first, v.second])];
                    else wrong = it.atEnd ? [v.none] : [v.none, rng.pick([v.first, v.second])];
                    if (it.kind === 'e' && it.atEnd) wrong.push(it.head + ' ' + it.clause.replace(/^(\S+) /, '$1, ') + it.rest);
                    return {
                        topic: it.topic,
                        q: 'Which sentence is punctuated correctly?',
                        ans: LA.mc(rng, it.right, wrong, { exact: true }),
                        hint: 'Find the clause or appositive and do the cover test. Extra → a comma on each side (one at the end of a sentence). Needed → no commas.',
                        sol: whyKind(it),
                    };
                },
            },
            {
                id: 'combine-appositive', name: 'Combine with an appositive', level: 3,
                directions: 'Combine the two sentences. Turn the first sentence into an appositive and put it right after the name or noun. Use commas.',
                gen: LA.fromBank(APPOS, ([n, a, rest, be]) => {
                    const r = `${n}, ${a}, ${rest}`;
                    return {
                        topic: 'cl-' + `${n} ${a} ${rest}`.slice(0, 34),
                        q: `${n} ${be} ${a}. ${n} ${rest}`,
                        ans: LA.rewrite(r),
                        hint: `What does the first sentence say ${n} is? Put those words right after ${n}, between two commas.`,
                        sol: `<i>${a}</i> renames ${n}. It is extra information, so it goes between two commas: "${r}"`,
                    };
                }),
            },
            {
                id: 'fix-clause', name: 'Fix the sentence', level: 3,
                directions: 'Each sentence has one mistake with a clause or an appositive. Rewrite the sentence correctly.',
                gen: LA.fromBank(FIX, ([w, r, alts, why]) => ({
                    topic: 'fx-' + w.slice(0, 30),
                    q: `<i>${w}</i>`,
                    ans: LA.rewrite(r, [r, ...alts]),
                    hint: 'Check the clause checklist: the right word (who/which/that/whose)? Right after its noun? An extra pronoun? Does the verb agree? Commas only for extra information?',
                    sol: why,
                })),
            },
            {
                id: 'write', name: 'Write with clauses', level: 3,
                directions: 'Write your answer on the lines. Then check it with the checklist.',
                gen: LA.fromBank(OPEN, o => ({
                    q: o.q,
                    ans: LA.open(o.sample, o.check, { lines: 3 }),
                    hint: 'Put the clause right after the noun it describes, and use the cover test for commas.',
                    sol: 'Compare your sentence with the sample and the checklist. Many different answers are correct.',
                })),
            },
        ],
        assignment: [
            ['rel-pronoun', 5], ['rel-adverb', 3], ['find-clause', 4], ['which-noun', 3],
            ['agree-clause', 3], ['needed-extra', 4], ['add-commas', 5], ['appositive', 3], ['combine', 3],
            ['which-correct', 4], ['combine-appositive', 3], ['fix-clause', 3], ['write', 1],
        ],
    });
})();
