/* Grammar · Step 18 · Say What You Mean: Misplaced Modifiers & Parallel Structure (grades 5–6). */
(function () {
    'use strict';
    const strip = s => s.replace(/<[^>]+>/g, '');

    // ── Misplaced phrases and clauses ──
    // w: the faulty sentence (the phrase p sits next to the wrong word); near: what it seems to describe;
    // target: what it should describe; mv: where to move it; r: the fixed sentence (first) and other accepted versions.
    const MIS = [
        { w: 'The girl walked the dog in a red dress.', p: 'in a red dress', near: 'the dog', target: 'the girl', mv: 'right after <i>girl</i>', r: ['The girl in a red dress walked the dog.'] },
        { w: 'I saw a deer riding my bike to school.', p: 'riding my bike to school', near: 'a deer', target: 'I', mv: 'to the front of the sentence, followed by a comma', r: ['Riding my bike to school, I saw a deer.'] },
        { w: 'Dad served ice cream to the kids covered in chocolate sauce.', p: 'covered in chocolate sauce', near: 'the kids', target: 'the ice cream', mv: 'right after <i>ice cream</i>', r: ['Dad served ice cream covered in chocolate sauce to the kids.'] },
        { w: 'We gave the bone to the dog that we found in the yard.', p: 'that we found in the yard', near: 'the dog', target: 'the bone', mv: 'right after <i>bone</i>', r: ['We gave the bone that we found in the yard to the dog.'] },
        { w: 'The man walked his dog in a suit.', p: 'in a suit', near: 'his dog', target: 'the man', mv: 'right after <i>man</i>', r: ['The man in a suit walked his dog.'] },
        { w: 'I gave a sandwich to my brother wrapped in foil.', p: 'wrapped in foil', near: 'my brother', target: 'the sandwich', mv: 'right after <i>sandwich</i>', r: ['I gave a sandwich wrapped in foil to my brother.'] },
        { w: 'The teacher handed a book to the boy with a torn cover.', p: 'with a torn cover', near: 'the boy', target: 'the book', mv: 'right after <i>book</i>', r: ['The teacher handed a book with a torn cover to the boy.'] },
        { w: 'Grandma bought a puppy for my sister with floppy ears.', p: 'with floppy ears', near: 'my sister', target: 'the puppy', mv: 'right after <i>puppy</i>', r: ['Grandma bought a puppy with floppy ears for my sister.'] },
        { w: 'Leo found a wallet walking home.', p: 'walking home', near: 'a wallet', target: 'Leo', mv: 'to the front of the sentence, followed by a comma', r: ['Walking home, Leo found a wallet.'] },
        { w: 'The farmer chased the goat in his pajamas.', p: 'in his pajamas', near: 'the goat', target: 'the farmer', mv: 'right after <i>farmer</i>', r: ['The farmer in his pajamas chased the goat.'] },
        { w: 'Mom put the cake on the table with pink frosting.', p: 'with pink frosting', near: 'the table', target: 'the cake', mv: 'right after <i>cake</i>', r: ['Mom put the cake with pink frosting on the table.'] },
        { w: 'The boy fed the fish with a red cap.', p: 'with a red cap', near: 'the fish', target: 'the boy', mv: 'right after <i>boy</i>', r: ['The boy with a red cap fed the fish.'] },
        { w: 'Ava found a spider in her shoe with eight hairy legs.', p: 'with eight hairy legs', near: 'her shoe', target: 'the spider', mv: 'right after <i>spider</i>', r: ['Ava found a spider with eight hairy legs in her shoe.'] },
        { w: 'My uncle sold a bike to a neighbor with a flat tire.', p: 'with a flat tire', near: 'a neighbor', target: 'the bike', mv: 'right after <i>bike</i>', r: ['My uncle sold a bike with a flat tire to a neighbor.'] },
        { w: 'The waiter brought soup to the man in a paper cup.', p: 'in a paper cup', near: 'the man', target: 'the soup', mv: 'right after <i>soup</i>', r: ['The waiter brought soup in a paper cup to the man.'] },
        { w: 'The puppy chased a ball in a tiny sweater.', p: 'in a tiny sweater', near: 'a ball', target: 'the puppy', mv: 'right after <i>puppy</i>', r: ['The puppy in a tiny sweater chased a ball.'] },
        { w: 'I put the cookies in the jar that Grandpa baked.', p: 'that Grandpa baked', near: 'the jar', target: 'the cookies', mv: 'right after <i>cookies</i>', r: ['I put the cookies that Grandpa baked in the jar.'] },
        { w: 'The girl rode the horse wearing a helmet.', p: 'wearing a helmet', near: 'the horse', target: 'the girl', mv: 'right after <i>girl</i>', r: ['The girl wearing a helmet rode the horse.'] },
        { w: 'We bought a cage for our parrot made of bamboo.', p: 'made of bamboo', near: 'our parrot', target: 'the cage', mv: 'right after <i>cage</i>', r: ['We bought a cage made of bamboo for our parrot.'] },
        { w: 'The coach gave water bottles to the players filled with ice.', p: 'filled with ice', near: 'the players', target: 'the water bottles', mv: 'right after <i>water bottles</i>', r: ['The coach gave water bottles filled with ice to the players.'] },
        { w: 'A woman walked into the store with a parrot on her shoulder.', p: 'with a parrot on her shoulder', near: 'the store', target: 'the woman', mv: 'right after <i>woman</i>', r: ['A woman with a parrot on her shoulder walked into the store.'] },
        { w: 'Jamal returned the book to the library with a coffee stain.', p: 'with a coffee stain', near: 'the library', target: 'the book', mv: 'right after <i>book</i>', r: ['Jamal returned the book with a coffee stain to the library.'] },
        { w: 'Mom found a letter under the couch from Grandpa.', p: 'from Grandpa', near: 'the couch', target: 'the letter', mv: 'right after <i>letter</i>', r: ['Mom found a letter from Grandpa under the couch.'] },
        { w: 'The scientist studied the beetle with thick glasses.', p: 'with thick glasses', near: 'the beetle', target: 'the scientist', mv: 'right after <i>scientist</i>', r: ['The scientist with thick glasses studied the beetle.'] },
        { w: 'We watched a movie about sharks eating popcorn.', p: 'eating popcorn', near: 'sharks', target: 'we', mv: 'to the front of the sentence, followed by a comma', r: ['Eating popcorn, we watched a movie about sharks.'] },
        { w: 'Priya gave a cupcake to her friend with sprinkles on top.', p: 'with sprinkles on top', near: 'her friend', target: 'the cupcake', mv: 'right after <i>cupcake</i>', r: ['Priya gave a cupcake with sprinkles on top to her friend.'] },
        { w: 'Dad painted the fence wearing old overalls.', p: 'wearing old overalls', near: 'the fence', target: 'Dad', mv: 'to the front of the sentence, followed by a comma', r: ['Wearing old overalls, Dad painted the fence.'] },
        { w: 'The clown handed balloons to the children shaped like animals.', p: 'shaped like animals', near: 'the children', target: 'the balloons', mv: 'right after <i>balloons</i>', r: ['The clown handed balloons shaped like animals to the children.'] },
        { w: 'The kitten climbed up the curtain with white paws.', p: 'with white paws', near: 'the curtain', target: 'the kitten', mv: 'right after <i>kitten</i>', r: ['The kitten with white paws climbed up the curtain.'] },
        { w: 'The chef served pancakes to the guests dripping with syrup.', p: 'dripping with syrup', near: 'the guests', target: 'the pancakes', mv: 'right after <i>pancakes</i>', r: ['The chef served pancakes dripping with syrup to the guests.'] },
        { w: 'Grandpa told a story about a bear sitting by the campfire.', p: 'sitting by the campfire', near: 'a bear', target: 'Grandpa', mv: 'to the front of the sentence, followed by a comma', r: ['Sitting by the campfire, Grandpa told a story about a bear.'] },
        { w: 'Mr. Ortiz sold lemonade to the hikers in paper cups.', p: 'in paper cups', near: 'the hikers', target: 'the lemonade', mv: 'right after <i>lemonade</i>', r: ['Mr. Ortiz sold lemonade in paper cups to the hikers.'] },
        { w: 'We adopted a kitten from the shelter with one blue eye.', p: 'with one blue eye', near: 'the shelter', target: 'the kitten', mv: 'right after <i>kitten</i>', r: ['We adopted a kitten with one blue eye from the shelter.'] },
        { w: 'The boy carried the puppy with muddy boots.', p: 'with muddy boots', near: 'the puppy', target: 'the boy', mv: 'right after <i>boy</i>', r: ['The boy with muddy boots carried the puppy.'] },
        { w: 'Lily mailed a postcard to her cousin with a picture of a whale.', p: 'with a picture of a whale', near: 'her cousin', target: 'the postcard', mv: 'right after <i>postcard</i>', r: ['Lily mailed a postcard with a picture of a whale to her cousin.'] },
        { w: 'The firefighter rescued the cat wearing a heavy helmet.', p: 'wearing a heavy helmet', near: 'the cat', target: 'the firefighter', mv: 'right after <i>firefighter</i>', r: ['The firefighter wearing a heavy helmet rescued the cat.'] },
        { w: 'I found a shell on the beach shaped like a star.', p: 'shaped like a star', near: 'the beach', target: 'the shell', mv: 'right after <i>shell</i>', r: ['I found a shell shaped like a star on the beach.'] },
        { w: 'The students showed the robot to the principal that they had built.', p: 'that they had built', near: 'the principal', target: 'the robot', mv: 'right after <i>robot</i>', r: ['The students showed the robot that they had built to the principal.'] },
        { w: 'The dog buried the bone in the backyard with a wagging tail.', p: 'with a wagging tail', near: 'the backyard', target: 'the dog', mv: 'right after <i>dog</i>', r: ['The dog with a wagging tail buried the bone in the backyard.'] },
        { w: 'Uncle Raj bought a hat for the baby with a floppy brim.', p: 'with a floppy brim', near: 'the baby', target: 'the hat', mv: 'right after <i>hat</i>', r: ['Uncle Raj bought a hat with a floppy brim for the baby.'] },
        { w: 'The waiter carried a cake to our table with ten candles.', p: 'with ten candles', near: 'our table', target: 'the cake', mv: 'right after <i>cake</i>', r: ['The waiter carried a cake with ten candles to our table.'] },
    ];
    MIS.forEach((m, i) => { m.id = 'm' + i; });
    const boldIn = (s, p) => s.replace(p, `<b>${p}</b>`);

    // ── Dangling openers ──
    // asW: what the opener describes as written; real: who or what it should describe;
    // fix: the corrected sentence; start: words given for the rewrite (null = no rewrite item, the wording is open);
    // moved: the opener moved but still wrong; still: reworded but still dangling.
    const DANG = [
        { w: 'Walking to school, the rain soaked my sneakers.', o: 'Walking to school', asW: 'the rain', real: 'I (the writer)', fix: 'While I was walking to school, the rain soaked my sneakers.', start: 'While I was walking to school,', moved: 'The rain soaked my sneakers walking to school.', still: 'Walking to school, my sneakers got soaked by the rain.' },
        { w: 'Running for the bus, my backpack fell open.', o: 'Running for the bus', asW: 'my backpack', real: 'I (the writer)', fix: 'As I was running for the bus, my backpack fell open.', start: 'As I was running for the bus,', moved: 'My backpack fell open running for the bus.', still: 'Running for the bus, the zipper on my backpack broke.' },
        { w: 'Covered in mud, Mom washed the dog.', o: 'Covered in mud', asW: 'Mom', real: 'the dog', fix: 'Mom washed the dog, which was covered in mud.', start: 'Mom washed the dog, which', moved: 'Mom, covered in mud, washed the dog.', still: 'Covered in mud, Mom gave the dog a bath.' },
        { w: 'Looking out the window, a rainbow appeared over the lake.', o: 'Looking out the window', asW: 'a rainbow', real: 'I (the writer)', fix: 'As I was looking out the window, a rainbow appeared over the lake.', start: 'As I was looking out the window,', moved: 'A rainbow appeared over the lake looking out the window.', still: 'Looking out the window, a rainbow could be seen over the lake.' },
        { w: 'After finishing my homework, the TV was turned on.', o: 'After finishing my homework', asW: 'the TV', real: 'I (the writer)', fix: 'After I finished my homework, the TV was turned on.', start: 'After I finished my homework,', moved: 'The TV was turned on after finishing my homework.', still: 'After finishing my homework, the TV went on.' },
        { w: 'Riding the bus home, the city lights looked beautiful.', o: 'Riding the bus home', asW: 'the city lights', real: 'we (the riders)', fix: 'As we rode the bus home, the city lights looked beautiful.', start: 'As we rode the bus home,', moved: 'The city lights looked beautiful riding the bus home.', still: 'Riding the bus home, the city lights were beautiful.' },
        { w: 'While brushing my teeth, the phone rang.', o: 'While brushing my teeth', asW: 'the phone', real: 'I (the writer)', fix: 'While I was brushing my teeth, the phone rang.', start: 'While I was brushing my teeth,', moved: 'The phone rang while brushing my teeth.', still: 'While brushing my teeth, the phone started ringing.' },
        { w: 'Hiking up the trail, a deer jumped across our path.', o: 'Hiking up the trail', asW: 'a deer', real: 'we (the hikers)', fix: 'As we were hiking up the trail, a deer jumped across our path.', start: 'As we were hiking up the trail,', moved: 'A deer jumped across our path hiking up the trail.', still: 'Hiking up the trail, a deer leaped in front of us.' },
        { w: 'Tired from the game, the couch looked inviting.', o: 'Tired from the game', asW: 'the couch', real: 'I (the writer)', fix: 'Because I was tired from the game, the couch looked inviting.', start: 'Because I was tired from the game,', moved: 'The couch looked inviting, tired from the game.', still: 'Tired from the game, the couch seemed so comfy.' },
        { w: 'Excited about the trip, the suitcases were packed a week early.', o: 'Excited about the trip', asW: 'the suitcases', real: 'we (the travelers)', fix: 'Because we were excited about the trip, the suitcases were packed a week early.', start: 'Because we were excited about the trip,', moved: 'The suitcases were packed a week early, excited about the trip.', still: 'Excited about the trip, the suitcases sat by the door.' },
        { w: 'Opening the lunch box, a terrible smell came out.', o: 'Opening the lunch box', asW: 'a terrible smell', real: 'I (the writer)', fix: 'When I opened the lunch box, a terrible smell came out.', start: 'When I opened the lunch box,', moved: 'A terrible smell came out opening the lunch box.', still: 'Opening the lunch box, a terrible smell filled the room.' },
        { w: 'Flying over the city, the buildings looked like toys.', o: 'Flying over the city', asW: 'the buildings', real: 'we (the passengers)', fix: 'As we flew over the city, the buildings looked like toys.', start: 'As we flew over the city,', moved: 'The buildings looked like toys flying over the city.', still: 'Flying over the city, the buildings seemed tiny.' },
        { w: 'At the age of six, my family moved to Ohio.', o: 'At the age of six', asW: 'my family', real: 'I (the writer)', fix: 'When I was six, my family moved to Ohio.', start: 'When I was six,', moved: 'My family moved to Ohio at the age of six.', still: 'At age six, my family packed up and moved to Ohio.' },
        { w: 'Being a rainy day, we stayed inside.', o: 'Being a rainy day', asW: 'we', real: 'the day', fix: 'Because it was a rainy day, we stayed inside.', start: 'Because it was a rainy day,', moved: 'We stayed inside, being a rainy day.', still: 'Being a rainy day, we played board games inside.' },
        { w: 'Reaching for the cookie jar, the shelf wobbled.', o: 'Reaching for the cookie jar', asW: 'the shelf', real: 'I (the writer)', fix: 'As I reached for the cookie jar, the shelf wobbled.', start: 'As I reached for the cookie jar,', moved: 'The shelf wobbled reaching for the cookie jar.', still: 'Reaching for the cookie jar, the shelf began to wobble.' },
        { w: 'Waiting for the movie to start, the popcorn was all eaten.', o: 'Waiting for the movie to start', asW: 'the popcorn', real: 'we (the moviegoers)', fix: 'While we were waiting for the movie to start, the popcorn was all eaten.', start: 'While we were waiting for the movie to start,', moved: 'The popcorn was all eaten waiting for the movie to start.', still: 'Waiting for the movie to start, the popcorn disappeared.' },
        { w: 'Stepping onto the stage, the lights felt hot.', o: 'Stepping onto the stage', asW: 'the lights', real: 'I (the writer)', fix: 'When I stepped onto the stage, the lights felt hot.', start: 'When I stepped onto the stage,', moved: 'The lights felt hot stepping onto the stage.', still: 'Stepping onto the stage, the bright lights felt hot.' },
        { w: 'Barking loudly, the mail carrier hurried past our house.', o: 'Barking loudly', asW: 'the mail carrier', real: 'our dog', fix: 'While our dog was barking loudly, the mail carrier hurried past our house.', start: 'While our dog was barking loudly,', moved: 'The mail carrier hurried past our house, barking loudly.', still: 'Barking loudly, the mail carrier rushed by.' },
        { w: 'Sleeping in the sun, the boy petted the cat.', o: 'Sleeping in the sun', asW: 'the boy', real: 'the cat', fix: 'The boy petted the cat, which was sleeping in the sun.', start: 'The boy petted the cat, which', moved: 'The boy, sleeping in the sun, petted the cat.', still: 'Sleeping in the sun, the boy gave the cat a pat.' },
        { w: "Climbing the ladder, the paint can slipped out of Dad's hand.", o: 'Climbing the ladder', asW: 'the paint can', real: 'Dad', fix: 'As Dad was climbing the ladder, the paint can slipped out of his hand.', start: null, moved: "The paint can slipped out of Dad's hand climbing the ladder.", still: 'Climbing the ladder, the paint can fell.' },
        { w: 'Covered with snow, we could hardly see the car.', o: 'Covered with snow', asW: 'we', real: 'the car', fix: 'We could hardly see the car, which was covered with snow.', start: 'We could hardly see the car, which', moved: 'We, covered with snow, could hardly see the car.', still: 'Covered with snow, we barely saw the car.' },
        { w: 'Peeking out of the box, Maya saw a tiny kitten.', o: 'Peeking out of the box', asW: 'Maya', real: 'the kitten', fix: 'Maya saw a tiny kitten peeking out of the box.', start: 'Maya saw a tiny kitten', moved: 'Maya, peeking out of the box, saw a tiny kitten.', still: 'Peeking out of the box, Maya spotted a tiny kitten.' },
        { w: 'Hanging from the ceiling, we saw paper lanterns.', o: 'Hanging from the ceiling', asW: 'we', real: 'the paper lanterns', fix: 'We saw paper lanterns hanging from the ceiling.', start: 'We saw paper lanterns', moved: 'We, hanging from the ceiling, saw paper lanterns.', still: 'Hanging from the ceiling, we noticed paper lanterns.' },
        { w: 'Flying over the field, I watched the hawk.', o: 'Flying over the field', asW: 'I (the writer)', real: 'the hawk', fix: 'I watched the hawk flying over the field.', start: 'I watched the hawk', moved: 'I, flying over the field, watched the hawk.', still: 'Flying over the field, I saw the hawk.' },
        { w: 'Buzzing around the picnic table, Grandpa swatted at the bees.', o: 'Buzzing around the picnic table', asW: 'Grandpa', real: 'the bees', fix: 'Grandpa swatted at the bees buzzing around the picnic table.', start: 'Grandpa swatted at the bees', moved: 'Grandpa, buzzing around the picnic table, swatted at the bees.', still: 'Buzzing around the picnic table, Grandpa waved at the bees.' },
        { w: 'Wrapped in shiny paper, Leo opened the present.', o: 'Wrapped in shiny paper', asW: 'Leo', real: 'the present', fix: 'Leo opened the present, which was wrapped in shiny paper.', start: 'Leo opened the present, which', moved: 'Leo, wrapped in shiny paper, opened the present.', still: 'Wrapped in shiny paper, Leo tore open the present.' },
        { w: 'Melting in the sun, Jada licked her ice cream cone.', o: 'Melting in the sun', asW: 'Jada', real: 'the ice cream cone', fix: 'Jada licked her ice cream cone, which was melting in the sun.', start: 'Jada licked her ice cream cone, which', moved: 'Jada, melting in the sun, licked her ice cream cone.', still: 'Melting in the sun, Jada ate her ice cream cone.' },
        { w: 'Smelling the cookies, my mouth began to water.', o: 'Smelling the cookies', asW: 'my mouth', real: 'I (the writer)', fix: 'When I smelled the cookies, my mouth began to water.', start: 'When I smelled the cookies,', moved: 'My mouth began to water smelling the cookies.', still: 'Smelling the cookies, my mouth watered.' },
        { w: 'Turning the corner, the school came into view.', o: 'Turning the corner', asW: 'the school', real: 'we (the walkers)', fix: 'As we turned the corner, the school came into view.', start: 'As we turned the corner,', moved: 'The school came into view turning the corner.', still: 'Turning the corner, the school appeared.' },
        { w: 'Digging in the garden, an old coin was found.', o: 'Digging in the garden', asW: 'an old coin', real: 'I (the writer)', fix: 'Digging in the garden, I found an old coin.', start: null, moved: 'An old coin was found digging in the garden.', still: 'Digging in the garden, an old coin turned up.' },
        { w: "Practicing every day, Ana's piano playing got better.", o: 'Practicing every day', asW: "Ana's piano playing", real: 'Ana', fix: 'Practicing every day, Ana got better at playing the piano.', start: null, moved: "Ana's piano playing got better practicing every day.", still: "Practicing every day, Ana's playing improved." },
        { w: 'Jumping into the pool, the water splashed everywhere.', o: 'Jumping into the pool', asW: 'the water', real: 'the kids', fix: 'When the kids jumped into the pool, the water splashed everywhere.', start: 'When the kids jumped into the pool,', moved: 'The water splashed everywhere jumping into the pool.', still: 'Jumping into the pool, the water sprayed everyone.' },
        { w: 'Walking through the museum, the dinosaur skeleton amazed us.', o: 'Walking through the museum', asW: 'the dinosaur skeleton', real: 'we (the visitors)', fix: 'As we walked through the museum, the dinosaur skeleton amazed us.', start: 'As we walked through the museum,', moved: 'The dinosaur skeleton amazed us walking through the museum.', still: 'Walking through the museum, the dinosaur skeleton was amazing.' },
        { w: 'Lost in the woods, the map was our only hope.', o: 'Lost in the woods', asW: 'the map', real: 'we (the hikers)', fix: 'Because we were lost in the woods, the map was our only hope.', start: 'Because we were lost in the woods,', moved: 'The map was our only hope, lost in the woods.', still: 'Lost in the woods, the map was all we had.' },
        { w: 'Eating breakfast, the cat jumped onto the table.', o: 'Eating breakfast', asW: 'the cat', real: 'I (the writer)', fix: 'While I was eating breakfast, the cat jumped onto the table.', start: 'While I was eating breakfast,', moved: 'The cat jumped onto the table eating breakfast.', still: 'Eating breakfast, the cat leaped onto the table.' },
        { w: 'Finishing the puzzle, a piece was missing.', o: 'Finishing the puzzle', asW: 'a piece', real: 'we (the puzzle builders)', fix: 'When we finished the puzzle, a piece was missing.', start: 'When we finished the puzzle,', moved: 'A piece was missing finishing the puzzle.', still: 'Finishing the puzzle, a piece turned up missing.' },
        { w: "Hurrying to catch the train, Dad's hat blew away.", o: 'Hurrying to catch the train', asW: "Dad's hat", real: 'Dad', fix: 'As Dad hurried to catch the train, his hat blew away.', start: null, moved: "Dad's hat blew away hurrying to catch the train.", still: "Hurrying to catch the train, Dad's hat flew off." },
        { w: "Splashing in the puddles, the twins' boots got soaked.", o: 'Splashing in the puddles', asW: "the twins' boots", real: 'the twins', fix: 'While the twins were splashing in the puddles, their boots got soaked.', start: null, moved: "The twins' boots got soaked splashing in the puddles.", still: "Splashing in the puddles, the twins' boots were soaked." },
        { w: 'Shining brightly, we saw the full moon.', o: 'Shining brightly', asW: 'we', real: 'the full moon', fix: 'We saw the full moon shining brightly.', start: 'We saw the full moon', moved: 'We, shining brightly, saw the full moon.', still: 'Shining brightly, we looked up at the full moon.' },
    ];
    DANG.forEach((d, i) => { d.id = 'd' + i; });

    // ── Only / almost: sets of sentences, each with its own meaning ──
    const ONLY = [
        [['Only Maya ate the peas.', 'Nobody else ate the peas.'], ['Maya ate only the peas.', 'Maya ate nothing else.']],
        [['Only Dad drinks coffee in the morning.', 'Nobody else drinks coffee in the morning.'], ['Dad drinks only coffee in the morning.', 'Coffee is the only thing Dad drinks in the morning.'], ['Dad drinks coffee only in the morning.', 'Dad never drinks coffee at any other time of day.']],
        [['Only Kim plays the piano on Sundays.', 'Nobody else plays the piano on Sundays.'], ['Kim plays only the piano on Sundays.', 'On Sundays, Kim plays no other instrument.'], ['Kim plays the piano only on Sundays.', 'Kim plays the piano on no other day.']],
        [['Only our dog barks at the mail carrier.', 'No other dog barks at the mail carrier.'], ['Our dog barks only at the mail carrier.', 'The mail carrier is the one person our dog barks at.']],
        [['Only Ben reads comics at bedtime.', 'Nobody else reads comics at bedtime.'], ['Ben reads only comics at bedtime.', 'At bedtime, Ben reads nothing but comics.'], ['Ben reads comics only at bedtime.', 'Ben never reads comics at any other time.']],
        [['Only Rosa brought cookies to the party.', 'Nobody else brought cookies.'], ['Rosa brought only cookies to the party.', 'Rosa brought nothing else to the party.']],
        [['Only the twins swim in the lake in summer.', 'Nobody else swims in the lake in summer.'], ['The twins swim in the lake only in summer.', 'The twins never swim in the lake in other seasons.']],
        [['Only Omar answered two questions.', 'Nobody else answered two questions.'], ['Omar answered only two questions.', 'Omar answered no more than two questions.']],
        [['Only the cat sleeps on my bed at night.', 'No other pet sleeps on my bed at night.'], ['The cat sleeps on my bed only at night.', 'The cat never sleeps on my bed during the day.']],
        [['Only Jada wears her red sneakers on game days.', 'Nobody else wears her red sneakers on game days.'], ['Jada wears her red sneakers only on game days.', 'Jada never wears her red sneakers on other days.']],
        [['Only Sam cleaned his room on Saturday.', 'Nobody else cleaned a room on Saturday.'], ['Sam cleaned only his room on Saturday.', 'Sam cleaned no other room on Saturday.'], ['Sam cleaned his room only on Saturday.', 'Sam cleaned his room on no other day.']],
        [['Only Nora feeds the fish in the morning.', 'Nobody else feeds the fish in the morning.'], ['Nora feeds only the fish in the morning.', 'In the morning, the fish are the only pets Nora feeds.'], ['Nora feeds the fish only in the morning.', 'Nora never feeds the fish at any other time.']],
        [['Only Leo saw two shooting stars last night.', 'Nobody else saw two shooting stars.'], ['Leo saw only two shooting stars last night.', 'Leo saw no more than two shooting stars.']],
        [['I almost ate the whole pie.', 'I came close to eating the pie, but I ate none of it.'], ['I ate almost the whole pie.', 'I ate most of the pie, but not all of it.']],
        [['Mia almost spilled all the paint.', 'Mia nearly had an accident, but no paint spilled.'], ['Mia spilled almost all the paint.', 'Most of the paint spilled.']],
        [['Dad almost dropped all the plates.', 'Dad nearly dropped the plates, but he caught them.'], ['Dad dropped almost all the plates.', 'Dad dropped most of the plates.']],
        [['We almost lost every game this season.', 'We came close to losing, but we did not lose every game.'], ['We lost almost every game this season.', 'We lost most of our games this season.']],
        [['Ava almost forgot all her lines.', 'Ava came close to forgetting, but she remembered her lines.'], ['Ava forgot almost all her lines.', 'Ava forgot most of her lines.']],
    ];
    const ONLY_ITEMS = [];
    ONLY.forEach((set, k) => set.forEach(([s, m], i) => ONLY_ITEMS.push({ s, m, wrong: set.filter((_, j) => j !== i).map(x => x[0]), k })));

    // ── Parallel structure: template t with {0} {1} {2}; items match; odd breaks the pattern at idx; alt is another mismatch ──
    const PAR = [
        { t: 'Mia likes {0}, {1}, and {2}.', items: ['swimming', 'hiking', 'biking'], idx: 2, odd: 'to bike', alt: 'bikes', form: '-ing words' },
        { t: 'Dad {0}, {1}, and {2}.', items: ['washed the car', 'mowed the lawn', 'fed the dog'], idx: 2, odd: 'was feeding the dog', alt: 'feeding the dog', form: 'past-tense verbs' },
        { t: 'The puppy is {0}, {1}, and {2}.', items: ['playful', 'noisy', 'energetic'], idx: 2, odd: 'has lots of energy', alt: 'a bundle of energy', form: 'adjectives' },
        { t: 'We can {0}, {1}, or {2}.', items: ['walk', 'ride bikes', 'take the bus'], idx: 2, odd: 'taking the bus', alt: 'took the bus', form: 'plain verbs after <i>can</i>' },
        { t: 'A goalie needs {0}, {1}, and {2}.', items: ['speed', 'strength', 'courage'], idx: 2, odd: 'to be brave', alt: 'brave', form: 'nouns' },
        { t: 'Ana likes {0} and {1}.', items: ['to paint', 'to draw'], idx: 1, odd: 'drawing', alt: 'draws', form: '<i>to</i> + verb' },
        { t: 'The river was {0}, {1}, and {2}.', items: ['wide', 'deep', 'fast'], idx: 2, odd: 'it moved fast', alt: 'speed', form: 'adjectives' },
        { t: 'My chores are {0}, {1}, and {2}.', items: ['feeding the cat', 'setting the table', 'taking out the trash'], idx: 1, odd: 'to set the table', alt: 'I set the table', form: '-ing phrases' },
        { t: 'He worked {0}, {1}, and {2}.', items: ['quickly', 'quietly', 'carefully'], idx: 2, odd: 'with care', alt: 'careful', form: '-ly adverbs' },
        { t: 'The park is good for {0}, {1}, and {2}.', items: ['jogging', 'skating', 'flying kites'], idx: 2, odd: 'to fly kites', alt: 'kites fly', form: '-ing words' },
        { t: 'Tom is {0}, {1}, and {2}.', items: ['tall', 'friendly', 'musical'], idx: 2, odd: 'plays the drums', alt: 'a drummer', form: 'adjectives' },
        { t: 'At camp we {0}, {1}, and {2}.', items: ['swam in the lake', 'cooked over a fire', 'slept in tents'], idx: 1, odd: 'cooking over a fire', alt: 'to cook over a fire', form: 'past-tense verbs' },
        { t: 'Grandma taught me {0}, {1}, and {2}.', items: ['to knit', 'to bake bread', 'to plant seeds'], idx: 2, odd: 'planting seeds', alt: 'the planting of seeds', form: '<i>to</i> + verb' },
        { t: 'The story was {0}, {1}, and {2}.', items: ['funny', 'exciting', 'surprising'], idx: 1, odd: 'had lots of action', alt: 'an adventure', form: 'adjectives' },
        { t: 'Before bed, I {0}, {1}, and {2}.', items: ['brush my teeth', 'put on pajamas', 'read a chapter'], idx: 2, odd: 'reading a chapter', alt: 'to read a chapter', form: 'present-tense verbs' },
        { t: 'Our teacher asked us to {0}, {1}, and {2}.', items: ['sit down', 'open our books', 'be quiet'], idx: 1, odd: 'that we open our books', alt: 'opening our books', form: 'plain verbs after <i>to</i>' },
        { t: 'The hikers were {0} and {1}.', items: ['tired', 'hungry'], idx: 1, odd: 'wanted food', alt: 'hunger', form: 'adjectives' },
        { t: 'Lena loves {0}, {1}, and {2}.', items: ['singing', 'dancing', 'acting'], idx: 0, odd: 'to sing', alt: 'songs', form: '-ing words' },
        { t: 'The robot can {0}, {1}, and {2}.', items: ['walk', 'talk', 'pick up blocks'], idx: 2, odd: 'picking up blocks', alt: 'picks up blocks', form: 'plain verbs after <i>can</i>' },
        { t: 'Kai is {0}, {1}, and {2}.', items: ['kind', 'funny', 'hardworking'], idx: 2, odd: 'a hard worker', alt: 'works hard', form: 'adjectives' },
        { t: 'The recipe needs {0}, {1}, and {2}.', items: ['flour', 'sugar', 'eggs'], idx: 2, odd: 'you crack two eggs', alt: 'cracking eggs', form: 'nouns' },
        { t: 'I would rather {0} than {1}.', items: ['read a book', 'watch TV'], idx: 1, odd: 'watching TV', alt: 'to watch TV', form: 'plain verbs after <i>would rather</i>' },
        { t: '{0} is more fun than {1}.', items: ['Riding a bike', 'walking'], idx: 1, odd: 'to walk', alt: 'walk', form: '-ing words' },
        { t: 'She is not only {0} but also {1}.', items: ['smart', 'generous'], idx: 1, odd: 'gives a lot', alt: 'a giver', form: 'adjectives' },
        { t: 'We can either {0} or {1}.', items: ['stay home', 'go to the park'], idx: 1, odd: 'going to the park', alt: 'the park', form: 'plain verbs after <i>can</i>' },
        { t: 'The coach told us {0} and {1}.', items: ['to stretch', 'to drink water'], idx: 1, odd: 'that we should drink water', alt: 'drinking water', form: '<i>to</i> + verb' },
        { t: 'My dog likes {0}, {1}, and {2}.', items: ['chasing squirrels', 'digging holes', 'chewing shoes'], idx: 1, odd: 'to dig holes', alt: 'holes', form: '-ing phrases' },
        { t: 'The new playground has {0}, {1}, and {2}.', items: ['a slide', 'a climbing wall', 'three swings'], idx: 2, odd: 'you can swing', alt: 'is fun to swing on', form: 'nouns' },
        { t: 'The lesson was {0} and {1}.', items: ['short', 'clear'], idx: 1, odd: 'made sense', alt: 'clarity', form: 'adjectives' },
        { t: 'For the trip, pack {0}, {1}, and {2}.', items: ['a hat', 'sunscreen', 'a water bottle'], idx: 2, odd: 'bring a water bottle', alt: 'to bring water', form: 'nouns' },
        { t: 'The birds {0}, {1}, and {2}.', items: ['chirped', 'flapped their wings', 'flew away'], idx: 2, odd: 'were flying away', alt: 'fly away', form: 'past-tense verbs' },
        { t: 'Firefighters must be {0}, {1}, and {2}.', items: ['brave', 'strong', 'calm'], idx: 1, odd: 'have strength', alt: 'strength', form: 'adjectives' },
        { t: 'In the morning, the baby {0} and {1}.', items: ['giggled', 'clapped'], idx: 1, odd: 'was clapping', alt: 'claps', form: 'past-tense verbs' },
        { t: 'I enjoy {0} more than {1}.', items: ['reading mysteries', 'watching movies'], idx: 1, odd: 'to watch movies', alt: 'movies are watched', form: '-ing phrases' },
        { t: 'Our class voted to {0}, {1}, and {2}.', items: ['plant a garden', 'paint a mural', 'clean the park'], idx: 2, odd: 'cleaning the park', alt: 'the park cleanup', form: 'plain verbs after <i>to</i>' },
        { t: 'The kitten was {0}, {1}, and {2}.', items: ['small', 'fluffy', 'curious'], idx: 2, odd: 'liked to explore', alt: 'curiosity', form: 'adjectives' },
        { t: 'Exercise makes you {0} and {1}.', items: ['stronger', 'healthier'], idx: 1, odd: 'helps your health', alt: 'health', form: 'adjectives' },
        { t: 'The scientist {0}, {1}, and {2}.', items: ['collected rocks', 'measured them', 'wrote notes'], idx: 2, odd: 'was writing notes', alt: 'writes notes', form: 'past-tense verbs' },
        { t: 'Leo would rather {0} than {1}.', items: ['walk the dog', 'wash the dishes'], idx: 1, odd: 'washing the dishes', alt: 'washes the dishes', form: 'plain verbs after <i>would rather</i>' },
        { t: 'We spent the day {0}, {1}, and {2}.', items: ['building a fort', 'making snacks', 'telling stories'], idx: 1, odd: 'we made snacks', alt: 'to make snacks', form: '-ing phrases' },
        { t: 'The coach praised the team for {0}, {1}, and {2}.', items: ['working hard', 'passing well', 'never giving up'], idx: 2, odd: 'they never gave up', alt: 'to never give up', form: '-ing phrases' },
        { t: 'The house was {0}, {1}, and {2}.', items: ['old', 'creaky', 'dusty'], idx: 1, odd: 'it creaked', alt: 'creaking noises', form: 'adjectives' },
        { t: 'Please {0}, {1}, and {2}.', items: ['wash your hands', 'set the table', 'call your brother'], idx: 2, odd: 'calling your brother', alt: 'your brother should be called', form: 'command verbs' },
        { t: 'Neither {0} nor {1} could stop the rain.', items: ['wishing', 'hoping'], idx: 1, odd: 'to hope', alt: 'hopes', form: '-ing words' },
        { t: 'The fox was {0} and {1}.', items: ['quick', 'clever'], idx: 1, odd: 'thought cleverly', alt: 'a clever thinker', form: 'adjectives' },
        { t: 'Her goals are {0}, {1}, and {2}.', items: ['to read more', 'to run a mile', 'to learn Spanish'], idx: 1, odd: 'running a mile', alt: 'a mile run', form: '<i>to</i> + verb' },
        { t: 'The children {0} and {1} at the clown.', items: ['laughed', 'pointed'], idx: 1, odd: 'were pointing', alt: 'point', form: 'past-tense verbs' },
        { t: 'Gardening is {0}, {1}, and {2}.', items: ['relaxing', 'healthy', 'fun'], idx: 1, odd: 'keeps you healthy', alt: 'health', form: 'adjectives' },
        { t: 'To make slime, {0}, {1}, and {2}.', items: ['pour the glue', 'add the soda', 'stir slowly'], idx: 2, odd: 'stirring slowly', alt: 'you should stir slowly', form: 'command verbs' },
        { t: 'Our puppy is {0} and {1}.', items: ['curious', 'gentle'], idx: 0, odd: 'full of curiosity', alt: 'sniffs everything', form: 'adjectives' },
        { t: 'Maya wants {0} and {1}.', items: ['to travel', 'to write books'], idx: 1, odd: 'writing books', alt: 'books', form: '<i>to</i> + verb' },
        { t: 'The music was {0}, {1}, and {2}.', items: ['loud', 'fast', 'cheerful'], idx: 1, odd: 'had a fast beat', alt: 'speed', form: 'adjectives' },
    ];
    PAR.forEach((p, i) => { p.id = 'p' + i; });
    const fillT = (p, arr) => p.t.replace(/\{(\d)\}/g, (_, i) => arr[+i]);
    const withAt = (p, w) => p.items.map((x, i) => (i === p.idx ? w : x));
    const parRight = p => fillT(p, p.items);
    const parWrong = (p, w) => fillT(p, withAt(p, w || p.odd));
    const commaVariants = s => [...new Set([s, s.replace(', and ', ' and ').replace(', or ', ' or ')])];

    // ── Proofread: one misplaced modifier, one dangler, one non-parallel list ──
    const PROOF = [
        { t: 'Our Science Fair', w: 'Our class held a science fair in the gym with tables full of projects. Walking past the tables, a volcano erupted with red foam. Judges looked for projects that were neat, creative, and that explained the results.', s: 'Our class held a science fair in the gym, which was full of tables of projects. As I was walking past the tables, a volcano erupted with red foam. Judges looked for projects that were neat, creative, and clear.' },
        { t: 'Saturday Chores', w: 'Mom handed a mop to my brother with a long handle. After finishing the dishes, the floor still needed sweeping. My jobs were dusting, vacuuming, and to fold the laundry.', s: 'Mom handed a mop with a long handle to my brother. After I finished the dishes, the floor still needed sweeping. My jobs were dusting, vacuuming, and folding the laundry.' },
        { t: 'The Camping Trip', w: 'Hiking to the campsite, the backpacks felt heavy. Dad found a frog by the stream with bright green spots. At night we told stories, roasted marshmallows, and were looking at the stars.', s: 'As we hiked to the campsite, the backpacks felt heavy. Dad found a frog with bright green spots by the stream. At night we told stories, roasted marshmallows, and looked at the stars.' },
        { t: 'Our New Puppy', w: 'We brought home a puppy from the shelter with a curly tail. Chewing on my shoe, I found him under the bed. He is playful, smart, and has a lot of energy.', s: 'We brought home a puppy with a curly tail from the shelter. I found him under the bed, chewing on my shoe. He is playful, smart, and energetic.' },
        { t: 'Field Trip to the Farm', w: 'The farmer showed a calf to the students that was born last week. Riding the hay wagon, the barn looked huge. We fed the goats, petted the sheep, and were collecting eggs.', s: 'The farmer showed a calf that was born last week to the students. As we rode the hay wagon, the barn looked huge. We fed the goats, petted the sheep, and collected eggs.' },
        { t: 'The Bake Sale', w: 'Grandpa gave muffins to the customers covered in blueberries. Opening the cash box, two dollars were missing. We needed to count the money, to clean the tables, and packing the leftovers.', s: 'Grandpa gave muffins covered in blueberries to the customers. When we opened the cash box, two dollars were missing. We needed to count the money, to clean the tables, and to pack the leftovers.' },
        { t: 'Snow Day', w: 'Looking out the window, the yard was covered in snow. My sister built a snowman in her pink boots with a carrot nose. We spent the day sledding, drinking cocoa, and we watched movies.', s: 'When I looked out the window, the yard was covered in snow. In her pink boots, my sister built a snowman with a carrot nose. We spent the day sledding, drinking cocoa, and watching movies.' },
        { t: 'The School Play', w: 'The director gave a script to each actor with yellow highlights. Standing on the stage, the lights felt very bright. A good actor must speak clearly, move with purpose, and remembering every line.', s: 'The director gave a script with yellow highlights to each actor. Standing on the stage, I felt how bright the lights were. A good actor must speak clearly, move with purpose, and remember every line.' },
    ];

    const OPEN = [
        { q: 'Write a <b>silly</b> sentence with a misplaced modifier (like <i>The girl walked the dog in a red dress</i>). Then write the fixed version.', sample: 'Silly: Grandpa served soup to the guests in a big pot.<br>Fixed: Grandpa served soup in a big pot to the guests.', check: ['The silly sentence has a phrase next to the wrong word', 'The fixed sentence puts the phrase next to what it describes', 'The meaning of the fixed sentence is clear', 'Capitals and end marks are correct'] },
        { q: 'Finish each opener so it describes the word right after the comma:<br>1. <i>Climbing the tall tree, …</i><br>2. <i>Covered in sprinkles, …</i>', sample: '1. Climbing the tall tree, the squirrel dropped an acorn.<br>2. Covered in sprinkles, the cupcake looked delicious.', check: ['The word right after each comma is the one doing or being the opener', 'Nobody silly is "climbing" or "covered"', 'A comma follows each opener', 'Each sentence is complete'] },
        { q: 'Write a sentence that lists three things you like to do after school. Use three <b>-ing</b> words. Then write the same list with three <b>to</b> + verb phrases.', sample: 'After school I like reading, drawing, and skateboarding.<br>After school I like to read, to draw, and to skateboard.', check: ['The first list uses only -ing words', 'The second list uses only to + verb', 'Nothing in either list switches form', 'Commas separate the items'] },
        { q: 'Describe a pet or animal with a list of three <b>adjectives</b>. Then describe what it does with a list of three <b>past-tense verbs</b>.', sample: 'Our hamster is tiny, fluffy, and curious. Last night it climbed its wheel, stuffed its cheeks, and burrowed into the bedding.', check: ['The first list has three adjectives', 'The second list has three past-tense verbs', 'No item breaks the pattern (no "and has…" or "is…ing")', 'Commas separate the items'] },
        { q: 'Write two sentences that use <b>only</b> in different places so they mean different things. Explain each meaning in a few words.', sample: 'Only Leo ate the carrots. (Nobody else ate them.)<br>Leo ate only the carrots. (He ate nothing else.)', check: ['The two sentences use the same words', '<i>Only</i> sits right before the word it limits', 'The explanations show two different meanings', 'Capitals and end marks are correct'] },
        { q: 'Write a sentence with a pair: <b>both…and</b>, <b>either…or</b>, or <b>not only…but also</b>. Make the two parts match in form.', sample: 'This summer I want to learn not only to swim but also to dive.', check: ['The sentence uses one of the paired words', 'The words after each part have the same form', 'You can stack the two parts and they match', 'Capitals and end marks are correct'] },
        { q: 'This sentence has a dangling opener: <i>"Racing down the hill, my hat flew off."</i> Fix it two different ways.', sample: 'Racing down the hill, I lost my hat. / As I was racing down the hill, my hat flew off.', check: ['In one fix, the doer comes right after the comma', 'In the other, the opener became a clause with its own subject', 'Both fixes keep the meaning', 'Commas are correct'] },
        { q: 'Write three steps for making a sandwich as one sentence. Start every step with a <b>command verb</b>.', sample: 'Spread peanut butter on one slice, add banana slices, and press the second slice on top.', check: ['Every step starts with a command verb', 'No step switches to -ing or "you should"', 'The steps are in a sensible order', 'Commas separate the steps'] },
    ];

    LA.register({
        course: 'grammar',
        id: 18,
        goals: [
            'Put a describing word, phrase or clause <b>right next to</b> what it describes, so a sentence never says something silly.',
            'Use <b>only, almost</b> and <b>nearly</b> in the spot that gives the meaning you want.',
            'Find and fix <b>dangling openers</b>: the word right after the comma must be the one doing the action.',
            'Keep items in a list or pair in <b>parallel</b> (matching) form — all -ing words, all <i>to</i> + verb, all adjectives, all nouns.',
        ],
        reminder: 'Modifiers sit next to what they describe. Only/almost go right before the word they limit. After an opening phrase + comma, the next word must be the doer. Items in a list or pair match: swimming, hiking, and biking — not "to bike".',
        tutorial: [
            {
                h: 'What is a modifier?',
                html: `<p>A <b>modifier</b> is any word, phrase or clause that <b>describes</b> something: <i>red</i>, <i>with a long tail</i>, <i>wearing a helmet</i>,
                    <i>that Grandma baked</i>. Readers attach a modifier to the <b>nearest word it could describe</b>. If it lands next to the wrong word,
                    the sentence says something you didn't mean — often something silly.</p>
                    <div class="la-cols"><div><h4>Silly</h4><p>The girl walked the dog <span class="hl2">in a red dress</span>.<br>(The <span class="hl3">dog</span> is wearing the dress!)</p></div>
                    <div><h4>Clear</h4><p>The <span class="hl3">girl</span> <span class="hl2">in a red dress</span> walked the dog.</p></div></div>
                    <div class="la-key"><b>The magnet rule:</b> a modifier is a magnet. It sticks to whatever is next to it, so park it right beside the word it belongs to.</div>
                    <div class="la-tip"><b>Picture it!</b> Read the sentence and imagine exactly what it says. If you see a dog in a dress or a deer riding a bike, a modifier is in the wrong place.</div>`,
            },
            {
                h: 'Misplaced phrases and clauses',
                html: `<p>A <b>misplaced modifier</b> is next to the wrong word. Fix it in three steps:</p>
                    <ol><li><b>Find</b> the describing phrase or clause.</li><li><b>Ask</b>: who or what is it really describing?</li><li><b>Move</b> it right next to that word.</li></ol>
                    <table><tr><th>Misplaced</th><th>Fixed</th></tr>
                    <tr><td>Dad gave cupcakes to the kids <b>with blue frosting</b>.</td><td>Dad gave cupcakes <b>with blue frosting</b> to the kids.</td></tr>
                    <tr><td>We gave the toy to the baby <b>that we found under the couch</b>.</td><td>We gave the toy <b>that we found under the couch</b> to the baby.</td></tr>
                    <tr><td>I spotted a bear <b>driving to the cabin</b>.</td><td><b>Driving to the cabin</b>, I spotted a bear.</td></tr></table>
                    <div class="la-warn"><b>Don't change the meaning</b> when you fix it. Move the words; don't throw them away or add new ideas.</div>`,
            },
            {
                h: 'Little words that slide: only, almost, nearly, just',
                html: `<p>These little words limit the word <b>right after</b> them. Move them and the meaning changes.</p>
                    <table><tr><th>Sentence</th><th>Meaning</th></tr>
                    <tr><td><b>Only</b> Sam ate the carrots.</td><td>Nobody else ate them.</td></tr>
                    <tr><td>Sam ate <b>only</b> the carrots.</td><td>He ate nothing else.</td></tr>
                    <tr><td>Sam ate the carrots <b>only</b> at lunch.</td><td>He ate them at no other meal.</td></tr></table>
                    <table><tr><th>Sentence</th><th>Meaning</th></tr>
                    <tr><td>I <b>almost</b> ate the whole pizza.</td><td>I came close to eating it — but I ate none.</td></tr>
                    <tr><td>I ate <b>almost</b> the whole pizza.</td><td>I ate most of it.</td></tr></table>
                    <div class="la-tip"><b>Rule of thumb:</b> put <i>only, almost, nearly, just</i> directly in front of the word you want to limit — usually a noun or number, not the verb.</div>`,
            },
            {
                h: 'Dangling openers',
                html: `<p>Many sentences start with a phrase and a comma: <i>Walking to school, …</i> <i>Covered in mud, …</i> The phrase describes someone doing or being
                    something — and English expects that someone to be the <b>very next word after the comma</b>. If it isn't, the modifier <b>dangles</b>:
                    it has nothing to hold on to.</p>
                    <div class="la-cols"><div><h4>Dangling</h4><p><span class="hl2">Walking to school</span>, <span class="hl3">the rain</span> started.<br>(The rain was walking?)</p></div>
                    <div><h4>Fixed</h4><p><span class="hl2">Walking to school</span>, <span class="hl3">I</span> got caught in the rain.</p></div></div>
                    <p><b>Two ways to fix it:</b></p>
                    <ol><li><b>Name the doer right after the comma:</b> "Walking to school, <b>I</b> got caught in the rain."</li>
                    <li><b>Turn the opener into a clause</b> with its own subject: "<b>While I was walking</b> to school, the rain started."</li></ol>
                    <div class="la-warn"><b>Moving a dangler doesn't fix it.</b> "The rain started walking to school" is just as silly. The doer is still missing!
                    Watch out for <i>At the age of six, my family moved</i> (the family wasn't six) and <i>Being a rainy day, we stayed in</i> (we weren't a day).</div>
                    <div class="la-key"><b>Check:</b> Who is doing the -ing (or being the -ed)? Is that the very next noun or pronoun after the comma?</div>`,
            },
            {
                h: 'Parallel structure: matching socks',
                html: `<p>When you list things or join them with <i>and, or, but</i>, every item must have the <b>same form</b> — like a pair of matching socks.</p>
                    <table><tr><th>Form</th><th>Parallel ✓</th><th>Not parallel ✗</th></tr>
                    <tr><td>-ing words</td><td>I like swimming, hiking, and biking.</td><td>I like swimming, hiking, and <s>to bike</s>.</td></tr>
                    <tr><td><i>to</i> + verb</td><td>We want to read, to write, and to draw.</td><td>We want to read, to write, and <s>drawing</s>.</td></tr>
                    <tr><td>adjectives</td><td>The puppy is playful, noisy, and energetic.</td><td>…playful, noisy, and <s>has lots of energy</s>.</td></tr>
                    <tr><td>past-tense verbs</td><td>Dad washed the car, mowed the lawn, and fed the dog.</td><td>…and <s>was feeding</s> the dog.</td></tr>
                    <tr><td>nouns</td><td>A goalie needs speed, strength, and courage.</td><td>…speed, strength, and <s>to be brave</s>.</td></tr></table>
                    <div class="la-key"><b>The stack test:</b> write the beginning once, then stack the items under it and read each one with it.<br>
                    I like → swimming / → hiking / → <s>to bike</s> ✗ biking ✓</div>`,
            },
            {
                h: 'Parallel pairs and comparisons',
                html: `<p>Paired words — <b>both…and</b>, <b>either…or</b>, <b>neither…nor</b>, <b>not only…but also</b> — need matching parts after each half.
                    So do comparisons with <b>than</b> and <b>as</b>.</p>
                    <table><tr><th>Not parallel ✗</th><th>Parallel ✓</th></tr>
                    <tr><td>She is not only smart but also <s>gives a lot</s>.</td><td>She is not only <b>smart</b> but also <b>generous</b>.</td></tr>
                    <tr><td>We can either stay home or <s>going</s> to the park.</td><td>We can either <b>stay</b> home or <b>go</b> to the park.</td></tr>
                    <tr><td>Riding a bike is more fun than <s>to walk</s>.</td><td><b>Riding</b> a bike is more fun than <b>walking</b>.</td></tr></table>
                    <div class="la-tip">Usually you fix the <b>odd one out</b> to match the others. Keep the meaning and change only its form:
                    <i>to bike → biking</i>, <i>has lots of energy → energetic</i>, <i>with care → carefully</i>.</div>`,
            },
            {
                h: 'Putting it together: say what you mean',
                html: `<p>When you revise, read each sentence slowly and ask:</p>
                    <ol><li><b>What does each describing phrase stick to?</b> Is it next to the right word? If not, move it.</li>
                    <li><b>Where are only, almost, nearly, just?</b> Right before the word they limit?</li>
                    <li><b>Does the sentence open with a phrase and a comma?</b> Is the next word the doer? If not, name the doer or make a clause.</li>
                    <li><b>Is there a list or a pair?</b> Stack the items. Do they all match?</li>
                    <li><b>Did your fix keep the meaning?</b></li></ol>
                    <div class="la-model">Racing to catch the ferry, <b>we</b> heard the horn blow. Mom carried a basket <b>with sandwiches and fruit</b> up the ramp.
                    On the deck, we watched the gulls, felt the spray, and counted the sailboats. I ate <b>only</b> half my sandwich because I was too excited to eat.</div>`,
            },
        ],
        summary: [
            { topic: 'Misplaced modifiers', points: ['A modifier sticks to the nearest word', 'Find it → ask what it describes → move it next to that word', 'Keep the meaning when you fix it'] },
            { topic: 'only / almost', points: ['They limit the word right after them', 'Only Sam ate it ≠ Sam ate only it', 'almost ate the pie (none) ≠ ate almost the pie (most)'] },
            { topic: 'Dangling openers', points: ['Opener + comma → the doer comes next', 'Fix: name the doer, or make a clause (While I was…)', 'Moving a dangler does not fix it'] },
            { topic: 'Parallel structure', points: ['Items in a list or pair match: all -ing, all to + verb, all adjectives…', 'Stack test: read each item with the start', 'Fix the odd one out'] },
        ],
        examples: [
            { title: 'What does it describe?', q: '"Ms. Lee gave a kite to the boy with a long rainbow tail." What does <b>with a long rainbow tail</b> describe as written? What should it describe?', steps: ['The phrase sits right after <i>the boy</i>, so it sticks to the boy.', 'Picture it: a boy with a rainbow tail — silly!', 'It should describe <i>the kite</i>.'], answer: 'As written: <b>the boy</b>. Should be: <b>the kite</b>.' },
            { title: 'Move the phrase', q: 'Move the bold words right after <i>pizza</i>: "Mom ordered a pizza for the guests <b>with extra cheese</b>."', steps: ['Find the phrase: <i>with extra cheese</i>.', 'It describes the pizza, not the guests.', 'Move it right after <i>pizza</i>.'], answer: '<b>Mom ordered a pizza with extra cheese for the guests.</b>' },
            { title: 'Where does only go?', q: 'Which sentence means "Nobody except Lena finished the puzzle"? (A) Lena finished only the puzzle. (B) Only Lena finished the puzzle.', steps: ['<i>Only</i> limits the word right after it.', 'In (B), <i>only</i> is before <i>Lena</i>: Lena and nobody else.', 'In (A), it limits <i>the puzzle</i>: she finished nothing else.'], answer: '<b>(B) Only Lena finished the puzzle.</b>' },
            { title: 'Find the dangler', q: '"Biting into the apple, a worm wiggled out." As written, who or what is biting into the apple?', steps: ['The opener is <i>Biting into the apple</i>.', 'The word right after the comma is <i>a worm</i>.', 'So as written the worm is biting the apple — but the writer meant themself.'], answer: 'As written: <b>a worm</b>. (It should be <i>I</i>.)' },
            { title: 'Fix the dangler', q: 'Fix: "Biting into the apple, a worm wiggled out." Begin with <i>When I bit into the apple,</i>', steps: ['Turn the opener into a clause with its own subject: <i>When I bit into the apple</i>.', 'Now the main part can stay the same.', 'Keep the comma after the clause.'], answer: '<b>When I bit into the apple, a worm wiggled out.</b>' },
            { title: 'Find the odd sock', q: 'Which item does not match? "Our coach wants us to run, to stretch, and drinking water."', steps: ['Stack the items: to run / to stretch / drinking water.', 'Two are <i>to</i> + verb; one is an -ing phrase.', 'The odd one is <i>drinking water</i> → change it to <i>to drink water</i>.'], answer: 'Odd one: <b>drinking water</b> → Our coach wants us to run, to stretch, and to drink water.' },
            { title: 'Parallel pairs', q: 'Make it parallel: "The new library is not only big but also has lots of light." (Use: <i>bright</i>)', steps: ['After <i>not only</i> comes an adjective: <i>big</i>.', 'After <i>but also</i> we need an adjective too, not a verb phrase.', 'Replace <i>has lots of light</i> with <i>bright</i>.'], answer: '<b>The new library is not only big but also bright.</b>' },
        ],
        practice: [
            {
                id: 'what-describes', name: 'What does it describe?', level: 1,
                directions: 'Read the bold phrase. Answer the question about what it describes. Circle the letter.',
                gen(rng) {
                    const m = rng.pick(MIS), asW = rng.bool(0.5);
                    return {
                        q: `"${boldIn(m.w, m.p)}"<br>${asW ? 'As the sentence is written, what does the bold phrase describe?' : 'What <u>should</u> the bold phrase describe?'}`,
                        ans: LA.mc(null, asW ? m.near : m.target, [m.near, m.target], { keepOrder: true, inline: true }),
                        hint: asW ? 'A describing phrase sticks to the word right next to it.' : 'Picture the sentence. Who or what really has (or is) the thing in the bold phrase?',
                        sol: `The phrase sits next to <i>${m.near}</i>, so as written it describes <i>${m.near}</i> — that's silly. It should describe <b>${asW ? m.near : m.target}</b>`.replace(/<b>.*<\/b>$/, `<b>${m.target}</b>.`) + (asW ? ` As written, the answer is <b>${m.near}</b>.` : ''),
                        topic: m.id,
                    };
                },
            },
            {
                id: 'clear-or-fix', name: 'Clear or needs fixing?', level: 1,
                directions: 'Is the sentence clear, or does a describing phrase need fixing? Circle the letter.',
                gen(rng) {
                    const ok = rng.bool(0.5);
                    if (rng.bool(0.55)) {
                        const m = rng.pick(MIS);
                        return {
                            q: ok ? m.r[0] : m.w, topic: m.id,
                            ans: LA.mc(null, ok ? 'clear' : 'needs fixing', ['clear', 'needs fixing'], { keepOrder: true, inline: true }),
                            hint: 'Picture exactly what the sentence says. Is every describing phrase next to the word it describes?',
                            sol: ok ? `<b>Clear.</b> <i>${m.p}</i> sits next to ${m.target}, the word it describes.` : `<b>Needs fixing.</b> <i>${m.p}</i> sits next to ${m.near}, so it seems to describe ${m.near} instead of ${m.target}.`,
                        };
                    }
                    const d = rng.pick(DANG);
                    return {
                        q: ok ? d.fix : d.w, topic: d.id,
                        ans: LA.mc(null, ok ? 'clear' : 'needs fixing', ['clear', 'needs fixing'], { keepOrder: true, inline: true }),
                        hint: 'If the sentence starts with a phrase and a comma, is the next word the one doing it?',
                        sol: ok ? '<b>Clear.</b> Every describing part is attached to the right word.' : `<b>Needs fixing.</b> As written, <i>${d.o.toLowerCase()}</i> describes ${d.asW}, but it should describe ${d.real}.`,
                    };
                },
            },
            {
                id: 'parallel-or-not', name: 'Parallel or not?', level: 1,
                directions: 'Are the items in the list or pair parallel (all in the same form)? Circle the letter.',
                gen(rng) {
                    const p = rng.pick(PAR), ok = rng.bool(0.5);
                    return {
                        q: ok ? parRight(p) : parWrong(p, rng.bool(0.7) ? p.odd : p.alt), topic: p.id,
                        ans: LA.mc(null, ok ? 'parallel' : 'not parallel', ['parallel', 'not parallel'], { keepOrder: true, inline: true }),
                        hint: 'Stack the items under the start of the sentence. Do they all have the same form?',
                        sol: ok ? `<b>Parallel.</b> The items are all ${p.form}: ${p.items.join(' / ')}.` : `<b>Not parallel.</b> The others are ${p.form}; to match, use <i>${p.items[p.idx]}</i>.`,
                    };
                },
            },
            {
                id: 'odd-one', name: 'Find the odd sock', level: 1,
                directions: 'One item in each list or pair does not match the others. Write it.',
                gen(rng) {
                    const p = rng.pick(PAR);
                    return {
                        q: parWrong(p), topic: p.id, ans: LA.text(p.odd),
                        hint: 'Stack the items. Which one has a different form from the rest?',
                        sol: `The other items are ${p.form}, so <b>${p.odd}</b> is the odd one. Make it match: <i>${p.items[p.idx]}</i>.`,
                    };
                },
            },
            {
                id: 'which-clear', name: 'Which sentence is clear?', level: 2,
                directions: 'Choose the sentence that says what the writer means.',
                gen(rng) {
                    if (rng.bool(0.5)) {
                        const m = rng.pick(MIS);
                        return {
                            q: `Which sentence is clear?`, topic: m.id,
                            ans: LA.mc(rng, m.r[0], [m.w]),
                            hint: 'Picture each sentence. Which one puts the describing phrase next to the right word?',
                            sol: `In the clear sentence, <i>${m.p}</i> describes ${m.target}. In the other, it seems to describe ${m.near}.`,
                        };
                    }
                    const d = rng.pick(DANG);
                    return {
                        q: 'Which sentence is clear?', topic: d.id,
                        ans: LA.mc(rng, d.fix, [d.w, d.moved]),
                        hint: 'Who is doing the action in the describing phrase? Find the sentence where that is obvious and sensible.',
                        sol: `<b>${d.fix}</b> In the other two, <i>${d.o.toLowerCase()}</i> seems to describe ${d.asW}.`,
                    };
                },
            },
            {
                id: 'only-almost', name: 'Where does only (or almost) go?', level: 2,
                directions: 'Choose the sentence that has the meaning given.',
                gen: LA.fromBank(ONLY_ITEMS, (o, rng) => ({
                    q: `Meaning: <i>${o.m}</i>`, topic: 'o' + o.k,
                    ans: LA.mc(rng, o.s, o.wrong),
                    hint: '<i>Only</i> and <i>almost</i> limit the word right after them. Which word does the meaning limit?',
                    sol: `<b>${o.s}</b> The little word sits right before the part it limits.`,
                })),
            },
            {
                id: 'who-doing', name: 'Who is doing it?', level: 2,
                directions: 'Read the opening phrase. Answer the question. Circle the letter.',
                gen(rng) {
                    const d = rng.pick(DANG), asW = rng.bool(0.5);
                    return {
                        q: `"${d.w.replace(d.o, `<b>${d.o}</b>`)}"<br>${asW ? 'As the sentence is written, who or what does the bold opener describe?' : 'Who or what <u>should</u> the bold opener describe?'}`,
                        ans: LA.mc(null, asW ? d.asW : d.real, [d.asW, d.real], { keepOrder: true, inline: true }),
                        hint: asW ? 'Look at the very next word or words after the comma.' : 'Think about who could really be doing this. Is it even named in the sentence?',
                        sol: `As written, the opener describes <i>${d.asW}</i> — the words right after the comma. It should describe <i>${d.real}</i>. So the answer is <b>${asW ? d.asW : d.real}</b>.`,
                        topic: d.id,
                    };
                },
            },
            {
                id: 'fix-dangler', name: 'Fix the dangling opener', level: 2,
                directions: 'The sentence has a dangling opener. Choose the version that fixes it.',
                gen: LA.fromBank(DANG, (d, rng) => ({
                    q: `"${d.w}"`, topic: d.id,
                    ans: LA.mc(rng, d.fix, [d.moved, d.still]),
                    hint: 'In the fix, the doer must be clear: either it comes right after the comma, or the opener has its own subject.',
                    sol: `<b>${d.fix}</b> Moving the phrase or rewording the rest still leaves <i>${d.o.toLowerCase()}</i> attached to ${d.asW}.`,
                })),
            },
            {
                id: 'finish-series', name: 'Finish it in parallel', level: 2,
                directions: 'Choose the words that keep the list or pair parallel.',
                gen(rng) {
                    const p = rng.pick(PAR);
                    return {
                        q: fillT(p, p.items.map((x, i) => (i === p.idx ? LA.blank : x))), topic: p.id,
                        ans: LA.mc(rng, p.items[p.idx], [p.odd, p.alt]),
                        hint: 'Look at the other items. What form are they in? Choose the one that matches.',
                        sol: `The other items are ${p.form}, so choose <b>${p.items[p.idx]}</b>.`,
                    };
                },
            },
            {
                id: 'which-parallel', name: 'Which sentence is parallel?', level: 2,
                directions: 'Choose the sentence whose list or pair is parallel.',
                gen(rng) {
                    const p = rng.pick(PAR);
                    return {
                        q: 'Which sentence is parallel?', topic: p.id,
                        ans: LA.mc(rng, parRight(p), [parWrong(p, p.odd), parWrong(p, p.alt)]),
                        hint: 'Use the stack test on each sentence. Only one has items that all match.',
                        sol: `In the parallel sentence, the items are all ${p.form}: ${p.items.join(' / ')}.`,
                    };
                },
            },
            {
                id: 'move-phrase', name: 'Move the modifier', level: 3,
                directions: 'Rewrite each sentence, moving the bold words to the place given. Change nothing else.',
                gen(rng) {
                    const m = rng.pick(MIS);
                    return {
                        q: `"${boldIn(m.w, m.p)}" <i>(Move the bold words ${m.mv}.)</i>`, topic: m.id,
                        ans: LA.rewrite(m.r[0], m.r),
                        hint: `The bold words describe ${m.target}. Put them where the directions say, and check your capitals and commas.`,
                        sol: `<b>${m.r[0]}</b> Now <i>${m.p}</i> sits next to ${m.target}.`,
                    };
                },
            },
            {
                id: 'dangler-clause', name: 'Rewrite the dangler', level: 3,
                directions: 'Rewrite each sentence so it is clear. Begin with the words given, and keep the rest of the meaning.',
                gen(rng) {
                    let d;
                    do { d = rng.pick(DANG); } while (!d.start);
                    return {
                        q: `"${d.w}" <i>(Begin with: ${d.start} …)</i>`, topic: d.id,
                        ans: LA.rewrite(d.fix),
                        hint: 'The words given name the real doer. Then finish with the rest of the original sentence (or the rest of the description).',
                        sol: `<b>${d.fix}</b> Now it is clear that ${d.real} is the one described by <i>${d.o.toLowerCase()}</i>.`,
                    };
                },
            },
            {
                id: 'make-parallel', name: 'Make it parallel', level: 3,
                directions: 'Rewrite each sentence so it is parallel. Use the words in ( ) in place of the item that does not match.',
                gen(rng) {
                    const p = rng.pick(PAR);
                    return {
                        q: `"${parWrong(p)}" <i>(Use: ${p.items[p.idx]})</i>`, topic: p.id,
                        ans: LA.rewrite(parRight(p), commaVariants(parRight(p))),
                        hint: 'Find the odd item and swap in the words given. Keep everything else the same.',
                        sol: `<b>${parRight(p)}</b> Now the items are all ${p.form}.`,
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the paragraph', level: 3,
                directions: 'The paragraph has one misplaced modifier, one dangling opener, and one list that is not parallel. Rewrite the paragraph with all three fixed.',
                gen: LA.fromBank(PROOF, p => ({
                    q: `<b>${p.t}</b><br>${p.w}`, topic: 'pr-' + p.t,
                    ans: LA.open(p.s, ['The misplaced phrase now sits next to what it describes', 'The opener has a clear doer (or became a clause)', 'Every item in the list has the same form', 'The meaning of each sentence stayed the same'], { lines: 6 }),
                    hint: 'Sentence by sentence: Is each phrase next to its word? Is the doer right after the opening comma? Do the list items match?',
                    sol: 'Compare your paragraph with the sample. Your wording may differ — check it against the checklist.',
                })),
            },
            {
                id: 'write', name: 'Write it clearly', level: 3,
                directions: 'Write your answer on the lines. Then check it with the checklist.',
                gen: LA.fromBank(OPEN, o => ({
                    q: o.q,
                    ans: LA.open(o.sample, o.check, { lines: 4 }),
                    hint: 'Read your sentences slowly and picture them. Is every modifier next to its word? Does every list match?',
                    sol: 'Compare your sentences with the sample and the checklist. Many different answers are correct.',
                })),
            },
        ],
        assignment: [
            ['what-describes', 4], ['clear-or-fix', 4], ['parallel-or-not', 4], ['odd-one', 3],
            ['which-clear', 3], ['only-almost', 3], ['who-doing', 3], ['fix-dangler', 3], ['finish-series', 4], ['which-parallel', 3],
            ['move-phrase', 4], ['dangler-clause', 3], ['make-parallel', 4], ['proofread', 1], ['write', 1],
        ],
    });
})();
