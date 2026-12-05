/* Writing · Step 8 · Descriptive Writing. */
(function () {
    'use strict';

    const SENSES = ['Sight', 'Hearing', 'Smell', 'Touch', 'Taste'];
    const SENSE_BANK = {
        Sight: ['a sky streaked with pink and orange', 'glittering frost on the window', 'a bright red barn at the end of the road', 'tiny freckles across her nose',
            'a long shadow stretching across the floor', 'flashing blue lights on the police car', 'puffy white clouds drifting by', 'a striped orange cat on the fence',
            'a rainbow arching over the hills', 'dust floating in a beam of sunlight', 'green leaves turning gold and red', 'a crooked sign with peeling paint',
            'fireflies blinking in the dark yard', 'a tall, skinny man in a purple hat', 'the dim glow of a night-light', 'a row of shiny silver trophies'],
        Hearing: ['the sizzle of bacon in the pan', 'a dog barking far away', 'the squeak of sneakers on the gym floor', 'thunder rumbling over the hills',
            'leaves rustling in the wind', 'the whine of a mosquito near my ear', 'a baby giggling in the next room', 'the ding of the microwave',
            'rain drumming on the roof', 'the crackle and pop of a campfire', 'whispers in the back row', 'the honk of a car horn',
            'the screech of the bus brakes', 'an owl hooting in the night', 'the hum of the refrigerator', 'the jingle of keys in Dad\'s pocket'],
        Smell: ['the scent of freshly cut grass', 'the smoky smell of a campfire', 'the sweet smell of cinnamon rolls baking', 'the stink of sweaty gym socks',
            'the perfume of lilacs in the yard', 'the sharp smell of fresh paint', 'the smell of popcorn drifting from the theater', 'a skunk\'s terrible odor',
            'the smell of rain on hot pavement', 'the aroma of garlic and onions frying', 'the piney scent of the forest', 'the musty smell of the old basement',
            'the aroma of coffee brewing in the kitchen', 'the salty smell of the ocean breeze', 'the smell of a brand-new box of crayons'],
        Touch: ['soft, fuzzy kitten fur', 'a scratchy wool sweater', 'icy water on my toes', 'sticky syrup on my fingers', 'the rough bark of the oak tree',
            'warm sand under my feet', 'the sharp poke of a cactus spine', 'slimy, wet seaweed wrapped around my ankle', 'smooth, cool marble steps under my bare feet',
            'a gentle breeze on my cheeks', 'burning hot pavement under bare feet', 'my damp, soggy socks', 'a silky ribbon sliding between my fingers',
            'a heavy backpack pulling on my shoulders', 'the prickly feel of Dad\'s whiskers'],
        Taste: ['sour lemonade that made my lips pucker', 'the salty taste of potato chips', 'the bitter taste of dark chocolate', 'minty toothpaste on my tongue',
            'tangy barbecue sauce', 'the sugary taste of cotton candy', 'the tart taste of green apples', 'the buttery taste of fresh popcorn', 'the sweet taste of honey on toast',
            'a sour pickle', 'the creamy, sweet taste of vanilla ice cream', 'a mouthful of salty seawater', 'spicy salsa that set my tongue on fire'],
    };

    const FIG = {
        Simile: ["The baby's cheeks were as round as apples.", 'The snow fell like feathers from a torn pillow.', 'Her hands were as cold as ice cubes.',
            'The runner zoomed down the track like a rocket.', "The puppy's fur was as soft as a cloud.", 'The lake was as still as glass.',
            'My brother eats like a hungry bear.', 'The stars sparkled like diamonds.', 'The hallway was as quiet as a library.', 'His voice boomed like a drum.',
            'The leaves floated down the stream like tiny boats.', 'The pizza was as big as a wagon wheel.', 'The jellyfish glowed like a lantern.',
            'Her smile was as bright as the sun.', 'The kitten curled up like a ball of yarn.', 'The highway stretched like a gray ribbon across the desert.',
            'The fog was as thick as soup.', 'The bees were as busy as a factory.', 'The old bread was as hard as a brick.', 'The bubbles floated like tiny glass balloons.'],
        Metaphor: ['The pond was a mirror.', 'My little sister is a chatterbox.', 'The classroom was a zoo after lunch.', 'The stars were diamonds in the night sky.',
            "Grandpa's beard is a fluffy white cloud.", 'The snow was a white blanket over the town.', 'Her backpack is a black hole.', 'The playground was an oven in July.',
            'The moon was a silver coin.', 'My dad is a bear in the morning.', 'The road was a ribbon winding through the hills.', 'The tall trees were giant umbrellas.',
            'His bedroom is a pigsty.', 'The fireflies were tiny lanterns in the dark.', 'Our dog is a furry alarm clock.', 'The clouds were cotton balls.',
            'The city at night was a sea of lights.', 'The library is a treasure chest.', 'My feet were blocks of ice.', 'The runner was a rocket.'],
        Personification: ['The wind whispered through the trees.', 'The sun smiled down on our picnic.', 'The old stairs groaned under our feet.',
            'The flowers danced in the breeze.', 'My alarm clock yelled at me to get up.', 'The leaves waved goodbye to summer.', 'The thunder grumbled in the distance.',
            'The old car coughed and sputtered.', 'The moon peeked out from behind a cloud.', 'The stars winked at us.', 'The rain tapped its fingers on the window.',
            'My stomach complained all morning.', 'The tired old house sighed in the wind.', 'The kettle sang on the stove.', 'The daisies nodded their heads.',
            'The computer refused to turn on.', 'The snowflakes raced each other to the ground.', 'The waves chased me up the beach.', 'The hungry fire gobbled up the logs.',
            'The lamp stared at me all night.'],
    };

    // [telling, showing]
    const TELL_SHOW = [
        ['The cookie was good.', 'I bit into the warm cookie, and gooey chocolate melted on my tongue.'],
        ['The room was messy.', 'Socks, crumpled papers, and three days of cereal bowls covered the floor.'],
        ['The morning was cold.', 'Our breath puffed out in white clouds, and my fingers went numb inside my mittens.'],
        ['Max was nervous.', 'Max chewed his pencil and tapped his foot as the teacher handed out the test.'],
        ['The puppy was happy.', 'The puppy wagged its whole body and licked my face again and again.'],
        ['The beach was nice.', 'Warm sand squished between my toes, and the waves rolled in with a gentle hush.'],
        ['The storm was loud.', 'Thunder boomed so hard that the windows rattled in their frames.'],
        ['The kitchen smelled good.', 'The smell of cinnamon and warm apples drifted from the oven.'],
        ['Grandpa is old.', "Grandpa's hands are wrinkled, and his hair is as white as fresh snow."],
        ['The pizza was hot.', 'Steam rose from the pizza, and the cheese burned the roof of my mouth.'],
        ['The park was crowded.', 'Kids lined up for the slide, and every bench was full of chatting parents.'],
        ['She was tired.', 'She yawned, rubbed her eyes, and rested her head on the desk.'],
        ['The flowers were pretty.', 'Purple and yellow tulips lined the path, nodding in the breeze.'],
        ['The car was old.', 'The rusty car rattled down the road, puffing black smoke.'],
        ['The lemonade was sour.', 'One sip of lemonade made my lips pucker and my eyes squeeze shut.'],
        ['The dog was big.', 'When the dog stood on its back legs, it was taller than my dad.'],
        ['The movie was funny.', 'We laughed so hard at the movie that popcorn flew out of my mouth.'],
        ['The house was quiet.', 'The only sound in the house was the slow tick of the hallway clock.'],
        ['My sister was angry.', 'My sister stomped up the stairs and slammed her bedroom door.'],
        ['The water was cold.', 'When I jumped into the lake, the icy water made me gasp.'],
        ['The garden was beautiful.', 'Roses climbed the fence, and butterflies floated over rows of bright marigolds.'],
        ['The baby was cute.', 'The baby had chubby cheeks and giggled every time I made a silly face.'],
        ['The hike was hard.', 'By the top of the trail, my legs ached and sweat dripped into my eyes.'],
        ['The night was dark.', 'I could not see my own hand in front of my face.'],
        ['The cafeteria was loud.', 'Trays clattered, chairs scraped, and kids shouted across the tables.'],
        ['The soup was delicious.', 'The creamy tomato soup was warm and salty, and I scraped the bowl clean.'],
        ['Leo was excited.', 'Leo bounced on his toes and could not stop grinning.'],
        ['The old house was spooky.', 'The porch steps creaked, and cobwebs swayed in the broken windows.'],
        ['The fair was fun.', 'We screamed on the roller coaster and won a giant stuffed bear at the ring toss.'],
        ['The teacher was surprised.', "The teacher's eyebrows shot up, and her mouth dropped open."],
        ['The field was muddy.', 'Our cleats sank into the soggy field, and brown splashes covered our socks.'],
        ['The bread was fresh.', 'The crust crackled when I squeezed the loaf, and steam rose from the soft middle.'],
        ['The cat was lazy.', 'The cat stretched across the sunny windowsill and did not move all afternoon.'],
        ['The bus was crowded.', 'Kids squeezed three to a seat, and backpacks were piled in the aisle.'],
        ['The rain was heavy.', 'Rain poured off the roof in sheets and turned the street into a river.'],
        ['Mom was proud.', 'Mom smiled from ear to ear and hugged me as I held up my trophy.'],
        ['The sunset was pretty.', 'The sky blazed orange and pink as the sun slipped behind the hills.'],
        ['The library was quiet.', 'The only sounds in the library were pages turning and a pencil scratching.'],
        ['The test was hard.', 'I erased my answer three times, and my pencil was still stuck on question one when the timer beeped.'],
        ['The baby was sleepy.', 'The baby rubbed her eyes with her fists, and her head drooped onto my shoulder.'],
        ['The playground was hot.', 'The metal slide burned the backs of my legs, and the swing chains were too hot to hold.'],
        ['The dog was dirty.', "Mud caked the dog's paws, and twigs and burrs were tangled in his fur."],
        ['Nora was scared.', "Nora's knees shook, and she gripped the railing so hard that her knuckles turned white."],
        ['The classroom was cold.', 'We kept our jackets zipped and sat on our hands to warm our fingers.'],
        ['The strawberries were tasty.', 'Juice dribbled down my chin as I bit into each ripe red strawberry, and I reached for another.'],
        ['The game was exciting.', 'The crowd jumped to its feet and screamed as the ball sailed toward the net in the final second.'],
        ['Dad was busy.', 'Dad typed with one hand, stirred the soup with the other, and held the phone against his shoulder.'],
        ['The snow was deep.', 'When I stepped off the porch, the snow swallowed my legs up to my knees.'],
        ['My sneakers were shabby.', 'The soles of my sneakers flapped when I walked, and my big toe poked through a hole.'],
        ['The kitten was playful.', 'The kitten pounced on my shoelace, rolled onto her back, and batted at the string with all four paws.'],
        ['The street was busy.', 'Taxis honked, buses rumbled past, and people hurried along the sidewalk with coffee cups in their hands.'],
        ['The man was strong.', 'The man lifted the heavy couch onto his back and carried it up the stairs by himself.'],
        ['Ava was bored.', 'Ava sighed, drummed her fingers on the table, and stared at the clock for the tenth time.'],
        ['The kitchen was dirty.', 'Greasy pans were stacked in the sink, and crumbs crunched under my socks.'],
        ['The music was loud.', 'The drums thumped so hard that the windows buzzed and I felt the beat in my chest.'],
        ['The puppy was hungry.', 'The puppy whined, pushed his empty bowl across the floor with his nose, and stared at the food bag.'],
        ['The class was quiet.', 'You could hear the clock ticking and the soft hum of the fish tank in the corner.'],
        ['The wind was strong.', 'The wind bent the trees sideways and tore the umbrella right out of my hand.'],
        ['The roses smelled nice.', 'When I leaned close to the roses, a spicy, honey-like scent filled my nose.'],
        ['The ride was scary.', 'My stomach dropped as the cars plunged down the hill, and I squeezed my eyes shut and screamed.'],
        ['The bath water was hot.', 'Steam fogged the mirror, and I could only dip one toe in at a time.'],
        ['The car trip was long.', 'We drove past endless cornfields, played twenty rounds of I Spy, and still had three hours to go.'],
        ['The runners were thirsty.', 'The runners gulped down their water bottles and lined up at the fountain, panting.'],
        ['Grandma was glad.', 'Grandma flung open the door, threw her arms wide, and squeezed us so tight we could barely breathe.'],
        ['The sky was gloomy.', 'Thick gray clouds hid the sun, and the whole afternoon looked like evening.'],
        ['The tree was tall.', 'I tipped my head all the way back and still could not see the top of the tree.'],
        ['The pool was crowded.', 'Swimmers bumped elbows in every lane, and there was barely room to float.'],
    ];

    // [what is described, vivid sensory detail, vague detail, off-topic fact]
    const BEST_DETAIL = [
        ['a pizza', 'Bubbling cheese stretched in long strings from each hot slice.', 'The pizza was really good.', 'Pizza was first made in Italy.'],
        ['a thunderstorm', 'Thunder cracked, and rain slapped against the window.', 'The storm was very bad.', 'Some storms happen in the winter.'],
        ['a kitten', 'The kitten batted at my shoelace with tiny, soft paws.', 'The kitten was so cute.', 'Kittens are sold at some pet stores.'],
        ['a campfire', 'Orange sparks popped and floated up into the dark sky.', 'The campfire was nice.', 'Campfires need to be put out with water.'],
        ['a swimming pool', 'The cool blue water sparkled, and it smelled of chlorine.', 'The pool was fun.', 'Pools cost a lot of money to build.'],
        ['a bakery', 'Warm loaves of bread filled the air with a buttery smell.', 'The bakery was great.', 'Bakers usually wake up very early.'],
        ['a forest', 'Tall pines creaked, and needles crunched under my boots.', 'The forest was big.', 'Forests cover much of the earth.'],
        ['an old dog', "His gray muzzle rested on my knee, and his tail thumped slowly.", 'The dog was old and nice.', 'Dogs need shots from a vet.'],
        ['a beach', 'Foamy waves rushed over my ankles and pulled the sand from under my feet.', 'The beach was awesome.', 'Beaches can be found on every continent.'],
        ['a birthday cake', 'Pink frosting roses circled the top, and seven candles flickered.', 'The cake was pretty.', 'Birthday cakes can be bought at stores.'],
        ['a winter morning', 'Frost covered the windows in feathery white patterns.', 'It was a cold day.', 'Winter starts in December.'],
        ['a carnival', 'Bells clanged at the ring toss, and the air smelled of kettle corn.', 'The carnival was a lot of fun.', 'Carnivals move from town to town.'],
        ['a lemon', 'One bite made my mouth pucker and my eyes water.', 'The lemon was not sweet.', 'Lemons grow on trees.'],
        ['a garden', 'Fat tomatoes hung heavy on their vines, and bees buzzed in the squash flowers.', 'The garden looked nice.', 'Gardens need water.'],
        ['a gym during a game', 'Sneakers squeaked, and the crowd stomped on the bleachers.', 'The gym was busy.', 'Basketball was invented in 1891.'],
        ['a snowman', 'His coal eyes stared out above a crooked carrot nose.', 'The snowman was cool.', 'Snow is made of ice crystals.'],
        ['a library', 'Rows of books stretched to the ceiling, and the only sound was turning pages.', 'The library was big.', 'Libraries lend books for free.'],
        ['a horse', 'Her chestnut coat gleamed, and she snorted warm puffs of air.', 'The horse was beautiful.', 'Horses eat hay and oats.'],
        ['a rainstorm at night', 'Rain drummed on the tin roof like a thousand fingers tapping.', 'The rain was loud.', 'Rain helps crops grow.'],
        ['a sunflower', 'Its giant yellow face turned to follow the sun.', 'The sunflower was big.', 'Sunflower seeds are sold in bags.'],
        ['a cave', 'Water dripped from the rocky ceiling, and our voices echoed back at us.', 'The cave was cool.', 'Bats sometimes live in caves.'],
        ['a hot day', 'The sidewalk burned my bare feet, and my popsicle dripped down my wrist.', 'It was super hot.', 'Summer is the hottest season.'],
        ['a crowded bus', 'We squeezed in shoulder to shoulder as the bus lurched forward.', 'The bus was full.', 'City buses run on a schedule.'],
        ['a teddy bear', 'One button eye dangled by a thread, and its fur was worn smooth from hugs.', 'The teddy bear was old.', 'Teddy bears were named after a president.'],
        ['an apple orchard', 'Red apples dotted the branches, and fallen ones smelled sweet in the grass.', 'The orchard was nice.', 'Apples come in many kinds.'],
        ['a busy kitchen', 'Pots bubbled, the oven timer beeped, and onions sizzled in the pan.', 'The kitchen was busy.', 'Kitchens have sinks.'],
        ['a goldfish', 'Its orange fins fluttered like silk as it circled the bowl.', 'The goldfish was pretty.', 'Goldfish can live for many years.'],
        ['a playground', 'Kids shrieked on the swings, and the metal slide was warm from the sun.', 'The playground was fun.', 'Playgrounds are built by workers.'],
        ['a firework show', 'Gold sparks burst open with a boom that shook my chest.', 'The fireworks were amazing.', 'Fireworks were invented in China.'],
        ['an old attic', 'Dust tickled my nose, and the floorboards creaked with every step.', 'The attic was old.', 'Many houses have an attic.'],
        ['a bowl of soup', 'Steam curled up from the creamy soup and fogged my glasses.', 'The soup was good.', 'Soup can be made from many foods.'],
        ['a rooster', 'His bright red comb wobbled as he crowed at the sunrise.', 'The rooster was loud.', 'Roosters are male chickens.'],
        ['a muddy puddle', 'Brown water splashed up to my knees and soaked my socks.', 'The puddle was big.', 'Puddles form after it rains.'],
        ['a marching band', 'Drums thundered and trumpets blared as the band stepped in time.', 'The band was good.', 'Bands practice after school.'],
        ['a waterfall', 'Water thundered over the cliff and sprayed a cool mist on our faces.', 'The waterfall was awesome.', 'Some waterfalls are very famous.'],
        ['a fresh orange', 'Sticky juice squirted out as I peeled back the bumpy skin.', 'The orange was good.', 'Oranges grow in warm places.'],
        ['a school bus', 'The yellow bus wheezed to a stop, and its doors folded open with a hiss.', 'The bus was nice.', 'School buses stop at railroad crossings.'],
        ['a spider web', 'Dewdrops clung to the silver threads like tiny glass beads.', 'The web was pretty.', 'Spiders have eight legs.'],
        ['a hot-air balloon', 'The giant striped balloon roared as a burst of flame lifted it into the sky.', 'The balloon was amazing.', 'Hot-air balloons were invented more than 200 years ago.'],
        ['a parrot', 'The green parrot squawked and cracked a sunflower seed in its curved beak.', 'The parrot was neat.', 'Some parrots can live for fifty years.'],
        ['a train station', 'Brakes screeched, and a crowd of travelers rushed across the platform.', 'The station was busy.', 'Trains carry people and goods.'],
        ['a frog', 'Its bumpy green skin glistened as it puffed out its throat and croaked.', 'The frog was gross.', 'Frogs start life as tadpoles.'],
        ['a bowl of popcorn', 'Warm, buttery kernels crunched and left salt on my fingers.', 'The popcorn was yummy.', 'Popcorn is made from corn.'],
        ['a windy day', 'Leaves whirled around my ankles, and my scarf flapped behind me like a flag.', 'It was very windy.', 'Wind is moving air.'],
        ['a candle', 'The tiny flame flickered and filled the room with the smell of vanilla.', 'The candle was nice.', 'Candles are made of wax.'],
        ['a new box of crayons', 'Sixty-four sharp tips stood in neat rows, and the box smelled waxy and new.', 'The crayons were great.', 'Crayons come in many colors.'],
        ['a rainforest', 'Water dripped from giant leaves, and monkeys hooted high in the treetops.', 'The rainforest was big.', 'Rainforests get a lot of rain.'],
    ];

    // [frame with ___, right comparison, wrong, wrong]
    const SIMILE_FILL = [
        ["The old dog's fur felt as rough as ___.", 'sandpaper', 'a silk scarf', 'warm butter'],
        ["The kitten's fur was as soft as ___.", 'a cotton ball', 'a brick', 'a pinecone'],
        ['The lake was so still it looked like ___.', 'a sheet of glass', 'a bowl of popcorn', 'a bumpy road'],
        ['The hallway was as quiet as ___.', 'a sleeping mouse', 'a fire alarm', 'a marching band'],
        ['The cheetah ran as fast as ___.', 'a race car', 'a snail', 'a sleepy turtle'],
        ['The ice cube was as cold as ___.', 'a snowball', 'a cup of cocoa', 'the sun'],
        ['My backpack felt as heavy as ___.', 'a bag of bricks', 'a feather', 'a balloon'],
        ['The night sky was as dark as ___.', 'ink', 'a snowflake', 'a sunny beach'],
        ['The clean sheet was as white as ___.', 'fresh snow', 'a crow', 'a lump of coal'],
        ['The pond was as smooth as ___.', 'a mirror', 'a cactus', 'gravel'],
        ['The music was as loud as ___.', 'thunder', 'a whisper', 'a falling leaf'],
        ['The giant was as tall as ___.', 'a tree', 'a mouse', 'a teacup'],
        ['The prairie was as flat as ___.', 'a tabletop', 'a mountain', 'a basketball'],
        ['Her cheeks were as red as ___.', 'a ripe tomato', 'a cloud', 'a lime'],
        ['The hot sand felt like ___.', 'an oven', 'an ice rink', 'a cool pillow'],
        ['The tiny ant was as small as ___.', 'a grain of rice', 'an elephant', 'a bus'],
        ['The stale cookie was as hard as ___.', 'a rock', 'a marshmallow', 'a sponge'],
        ['The snail moved as slowly as ___.', 'melting ice', 'a rocket', 'lightning'],
        ['The marshmallow was as fluffy as ___.', 'a cloud', 'a nail', 'a stone'],
        ['The lemon tasted as sour as ___.', 'vinegar', 'honey', 'cotton candy'],
        ['The candy was as sweet as ___.', 'sugar', 'a pickle', 'a lemon'],
        ['The stars twinkled like ___.', 'tiny diamonds', 'mud puddles', 'old socks'],
        ['The jellyfish glowed like ___.', 'a night-light', 'a lump of coal', 'a shadow'],
        ["The lion's roar was like ___.", 'a clap of thunder', "a mouse's squeak", 'a soft hum'],
        ['The wet noodles were as slippery as ___.', 'wet soap', 'sandpaper', 'a dry sponge'],
        ['The mountain road was as twisty as ___.', 'a curly ribbon', 'a ruler', 'a straight line'],
        ['The empty gym was as silent as ___.', 'outer space', 'a rock concert', 'a busy highway'],
        ["The newborn's hand was as tiny as ___.", "a doll's hand", "a bear's paw", 'a baseball glove'],
        ['The soap bubble was as light as ___.', 'air', 'a bowling ball', 'a brick'],
        ['The old bread was as dry as ___.', 'a desert', 'a swimming pool', 'the ocean'],
        ['My little sister is as busy as ___.', 'a bee', 'a sleeping cat', 'a rock'],
        ['The trampoline was as bouncy as ___.', 'a rubber ball', 'a stone floor', 'a pile of sand'],
        ['The diamond sparkled like ___.', 'a star', 'a mud pie', 'a rain cloud'],
        ['The cave was as cold as ___.', 'a refrigerator', 'a toaster', 'a campfire'],
        ['The pillow was as soft as ___.', 'a marshmallow', 'a rock', 'a tree stump'],
        ["The parrot's feathers were as bright as ___.", 'a rainbow', 'a gray stone', 'dust'],
        ['The storm clouds were as dark as ___.', 'smoke', 'snow', 'milk'],
        ['The bubbling stew smelled as spicy as ___.', 'a bowl of hot chili', 'a glass of milk', 'a plain cracker'],
        ['The baby elephant was as gentle as ___.', 'a lamb', 'a bulldozer', 'a hurricane'],
        ['The squeaky door sounded like ___.', 'a mouse squealing', 'a soft pillow', 'a quiet library'],
        ['The tired dog was as sleepy as ___.', 'a bear in winter', 'a bouncing puppy', 'a ringing alarm clock'],
        ["The baby's laugh was as bubbly as ___.", 'a glass of soda', 'a brick wall', 'a muddy boot'],
        ['The race car zoomed by as quickly as ___.', 'a bolt of lightning', 'a slug', 'a parked bus'],
        ["The old man's face was as wrinkled as ___.", 'a raisin', 'a smooth stone', 'a new balloon'],
        ['The meadow was as green as ___.', 'a lime', 'a crow', 'a pumpkin'],
        ["The kitten's claws were as sharp as ___.", 'tiny needles', 'cotton balls', 'pillows'],
        ['The ballerina moved as gracefully as ___.', 'a swan', 'a bulldozer', 'a falling brick'],
        ['The hot cocoa warmed me like ___.', 'a cozy blanket', 'an ice pack', 'a cold wind'],
        ['The crowd was as loud as ___.', 'a jet engine', 'a sleeping kitten', 'a soft breeze'],
        ['The guard stood as still as ___.', 'a statue', 'a spinning top', 'a jumping frog'],
        ['The banana was as yellow as ___.', 'a school bus', 'a frog', 'a plum'],
        ['The rope was as strong as ___.', 'a steel chain', 'a wet noodle', 'a paper straw'],
        ['The freshly cut grass smelled as fresh as ___.', 'a spring morning', 'a garbage truck', 'a pair of old socks'],
        ['The tiny hummingbird darted around like ___.', 'a zipping dragonfly', 'a sleepy cow', 'a heavy anchor'],
    ];

    // [sentence, what it means, literal misreading, opposite]
    const FIG_MEANING = [
        ['The classroom was a zoo after lunch.', 'The classroom was wild and noisy.', 'There were real animals in the classroom.', 'The classroom was calm and quiet.'],
        ['Her voice was as soft as a feather.', 'She spoke quietly and gently.', 'Her voice was made of feathers.', 'She spoke loudly.'],
        ['My brother is a night owl.', 'He likes to stay up late.', 'He has feathers and wings.', 'He goes to bed very early.'],
        ['The snow was a white blanket over the town.', 'Snow covered the whole town.', 'Someone put a blanket over the town.', 'Only a little snow fell.'],
        ['The wind howled all night.', 'The wind made a loud, wailing sound.', 'A wolf was outside all night.', 'The wind was calm.'],
        ['He ran like the wind.', 'He ran very fast.', 'He ran on a windy day.', 'He ran slowly.'],
        ['The math quiz was a breeze.', 'The quiz was easy.', 'The quiz blew away.', 'The quiz was very hard.'],
        ["Grandpa's hands were as rough as tree bark.", "Grandpa's hands felt hard and scratchy.", "Grandpa's hands were made of wood.", "Grandpa's hands were smooth."],
        ['The stars winked at us.', 'The stars twinkled.', 'The stars had eyes.', 'The stars disappeared.'],
        ['Her backpack is a black hole.', 'Things get lost in her backpack.', 'Her backpack is in outer space.', 'Her backpack is empty and neat.'],
        ['The kitchen was an oven in July.', 'The kitchen was very hot.', 'Someone baked the kitchen.', 'The kitchen was cool.'],
        ['The leaves danced in the wind.', 'The leaves moved and swirled.', 'The leaves took dance lessons.', 'The leaves stayed still.'],
        ["The baby's cheeks were as round as apples.", 'The baby had round, chubby cheeks.', 'The baby was eating apples.', "The baby's cheeks were thin."],
        ['My alarm clock screamed at me.', 'The alarm rang very loudly.', 'The clock was angry at me.', 'The alarm was quiet.'],
        ['The pond was a mirror.', 'The water was smooth and showed reflections.', 'The pond was made of glass.', 'The water was wavy and muddy.'],
        ['Dad was a bear this morning.', 'Dad was grumpy this morning.', 'Dad turned into a furry animal.', 'Dad was cheerful this morning.'],
        ['The cookies were as hard as rocks.', 'The cookies were very hard.', 'The cookies had rocks inside.', 'The cookies were soft.'],
        ['The thunder grumbled in the distance.', 'Thunder rumbled low and far away.', 'The thunder was in a bad mood.', 'Thunder crashed right overhead.'],
        ['The fog was a gray curtain.', 'The fog was thick and hard to see through.', 'Someone hung a curtain outside.', 'The fog was thin and clear.'],
        ['He was as quiet as a mouse.', 'He made almost no noise.', 'He was small and gray.', 'He was very loud.'],
        ['The old car coughed and sputtered.', 'The car made rough, choking noises.', 'The car had a cold.', 'The car ran smoothly.'],
        ['Her smile was sunshine.', 'Her smile was warm and cheerful.', 'Her smile was hot to touch.', 'She frowned.'],
        ['The children were busy bees.', 'The children were working hard.', 'The children could fly and buzz.', 'The children were lazy.'],
        ['The sun smiled down on us.', 'The sun was shining warmly.', 'The sun had a face.', 'It was cloudy and dark.'],
        ['The waves were galloping horses.', 'The waves were fast and powerful.', 'Horses were running on the beach.', 'The waves were tiny and slow.'],
        ['My feet were blocks of ice.', 'My feet were very cold.', 'My feet were square.', 'My feet were warm.'],
        ["The puppy's fur was as soft as a cloud.", "The puppy's fur was very soft.", 'The puppy could float in the sky.', "The puppy's fur was scratchy."],
        ['The flowers nodded in the breeze.', 'The flowers bent back and forth.', 'The flowers said yes to someone.', 'The flowers stood perfectly still.'],
        ['The library was a treasure chest.', 'The library was full of wonderful things to find.', 'The library was full of gold coins.', 'The library was empty and boring.'],
        ['The runner was a rocket.', 'The runner was very fast.', 'The runner flew into space.', 'The runner was slow.'],
        ['The stairs groaned under our feet.', 'The stairs creaked loudly.', 'The stairs were hurt.', 'The stairs were silent.'],
        ['The night was as black as ink.', 'The night was very dark.', 'Ink spilled during the night.', 'The night was bright.'],
        ['The crowd roared.', 'The crowd cheered very loudly.', 'There were lions in the crowd.', 'The crowd was quiet.'],
        ['His room is a pigsty.', 'His room is very messy.', 'Pigs live in his room.', 'His room is neat and tidy.'],
        ['Time crawled during the long car ride.', 'Time seemed to pass very slowly.', 'The clock fell and crawled on the floor.', 'Time passed quickly.'],
        ['The highway was a parking lot.', 'Traffic was barely moving.', 'People parked on the highway to go shopping.', 'Cars zoomed along with no traffic.'],
        ['The thunder was a drum in the sky.', 'The thunder boomed loudly.', 'Someone played a real drum in the clouds.', 'The thunder was soft and quiet.'],
        ['The kitten was as light as a feather.', 'The kitten weighed almost nothing.', 'The kitten was covered in feathers.', 'The kitten was very heavy.'],
        ['The sun was a golden coin in the sky.', 'The sun was round, bright, and golden.', 'The sun was made of money.', 'The sun was dark and gray.'],
        ['Her words were music to my ears.', 'Her words made me very happy.', 'She sang her words with a band.', 'Her words made me upset.'],
        ['The tired old truck groaned up the hill.', 'The truck made low, straining sounds as it climbed.', 'The truck felt sad and complained out loud.', 'The truck raced up the hill easily.'],
        ['My brother was as stubborn as a mule.', 'My brother would not change his mind.', 'My brother had long ears and a tail.', 'My brother agreed to everything.'],
        ['The clouds were cotton candy.', 'The clouds looked soft and fluffy.', 'The clouds were made of sugar.', 'The clouds were dark and stormy.'],
        ['The puppy was a little tornado.', 'The puppy was wild and made a big mess.', 'The puppy spun up into the sky.', 'The puppy was calm and still.'],
    ];

    // Spatial-order scenes: [order, four sentences in that order]
    const SCENES = [
        ['top to bottom', ["A black hat sat on top of the snowman's head.", 'Below the hat, two coal eyes and a carrot nose made a funny face.', 'In the middle, three buttons ran down his round belly.', 'At the bottom, his big snowball base sank into the grass.']],
        ['left to right', ['On the left side of my desk sits a jar of colored pencils.', 'Next to the jar is my lamp, shaped like a rocket.', 'In the middle is my homework folder.', 'On the far right, my goldfish swims in its bowl.']],
        ['near to far', ['Right in front of me, ducks paddled in the pond.', 'Across the pond, kids flew kites on the hill.', 'Beyond the hill, a train rolled past.', 'Far away, the mountains were capped with snow.']],
        ['bottom to top', ['At the base of the oak tree, mushrooms poked out of the moss.', 'Halfway up the trunk, a squirrel clung to the bark.', 'Higher up, a robin sat on her nest.', 'At the very top, the thinnest branches swayed in the wind.']],
        ['outside to inside', ['Outside the cabin, a pile of firewood leaned against the wall.', 'On the front door hung a brass knocker shaped like a lion.', 'Just inside the door, muddy boots lined the mat.', 'Deep inside, a fire crackled in the stone fireplace.']],
        ['top to bottom', ['On top of the cake, six candles flickered.', 'Below the candles, my name was written in blue icing.', 'Lower down, the sides were covered in rainbow sprinkles.', 'At the bottom, the cake sat on a silver plate.']],
        ['left to right', ['On the left side of the stage, the drummer tapped his sticks.', 'In the center, the singer held the microphone.', 'To her right, the guitar player tuned his strings.', 'On the far right, the piano player waited for the signal.']],
        ['near to far', ['Right next to the fence, a goat nibbled the grass.', 'A little farther away, cows rested in the shade of an old tree.', 'Past the cows, the red barn glowed in the sun.', 'In the far distance, a tractor crawled across the field.']],
        ['top to bottom', ['On her head, Maya wore a purple headband.', 'Around her neck hung a silver whistle.', 'Below her soccer jersey, she wore black shorts with white stripes.', 'On her feet, she had muddy cleats.']],
        ['bottom to top', ['On the ground floor, there is a busy pizza shop.', 'On the second floor, the windows are full of plants.', 'On the third floor, a cat naps on the windowsill.', 'Up on the roof, tomatoes grow in big buckets.']],
        ['outside to inside', ['The outside of my backpack is covered in patches.', 'The front pocket holds my pencils and a snack.', 'Inside the big pocket are my books and folders.', 'Tucked deep inside, at the very bottom, is a crumpled note from last week.']],
        ['near to far', ['Right below my window, a hot-dog cart sells lunch.', 'Across the street, a bus stops at the corner.', 'A few blocks away, a crane lifts steel beams.', 'Far off, the bridge stretches over the river.']],
        ['left to right', ['On the left wall hangs our class calendar.', 'Next to the calendar is a map of the world.', 'In the middle of the room is the whiteboard.', 'On the right side is the reading corner with beanbags.']],
        ['top to bottom', ['At the top of the tank, bubbles pop at the surface.', 'In the middle, goldfish swim in lazy circles.', 'Near the bottom, a little castle hides a snail.', 'On the very bottom, colored pebbles cover the floor.']],
        ['bottom to top', ['At the foot of the mountain, a stream splashed over rocks.', 'Halfway up, pine trees grew close together.', 'Near the top, only small bushes clung to the rocks.', 'At the peak, snow sparkled in the sun.']],
        ['outside to inside', ['Outside the reptile house, a stone turtle statue greeted visitors.', 'As we stepped through the glass doors, the air turned warm and damp.', 'Inside, glass tanks lined the walls.', 'In the center room, a giant python slept on a branch.']],
        ['near to far', ['Right in front of me, the goalie bounced on her toes.', 'At midfield, players chased the ball.', 'Beyond the field, parents cheered from the bleachers.', 'Far behind the bleachers, the school flag waved.']],
        ['left to right', ['On the left end of the counter is the toaster.', 'Next to the toaster sits a bowl of bananas.', 'In the middle, the cutting board holds a loaf of bread.', 'On the right end, the coffee maker gurgles.']],
        ['top to bottom', ['On the top shelf, my trophies shine.', 'The second shelf holds my favorite mysteries.', 'On the third shelf, board games are stacked in a tower.', 'The bottom shelf is full of stuffed animals.']],
        ['bottom to top', ['At the base of the rocket, smoke billowed from the engines.', 'Above the engines, the fuel tank was painted white.', 'Higher up, a flag was painted on the side.', 'At the very tip, the pointed nose cone aimed at the sky.']],
        ['outside to inside', ['Outside the tent, our campfire was still glowing.', 'The tent flap was zipped shut against the wind.', 'Inside, our sleeping bags were lined up in a row.', 'In the very middle of the tent, a lantern glowed.']],
        ['near to far', ['Right beside our towel, a crab scuttled into a hole.', 'Down by the water, kids splashed in the waves.', 'Out past the waves, a sailboat bobbed.', 'On the horizon, a big ship looked as small as a toy.']],
        ['left to right', ['On the left side of the window box, red geraniums spill over the edge.', 'Next to them, a little sign says "Herbs."', 'In the middle, basil and mint grow side by side.', 'On the far right, a tiny tomato plant climbs a stick.']],
        ['top to bottom', ['At the top of the totem pole, an eagle spreads its carved wings.', 'Below the eagle is a bear with a wide, open mouth.', 'Under the bear, a frog sits with its legs tucked in.', 'At the bottom, a whale holds the whole pole on its back.']],
    ];

    // [subject, details, good topic sentence, too narrow, off topic]
    const TOPIC = [
        ['my bedroom', 'Fluffy pillows cover my bed. A soft rug lies on the floor. A small lamp glows in the corner.', 'My bedroom is the coziest place in our house.', 'My bed has fluffy pillows.', 'Our kitchen has a new stove.'],
        ['the county fair', 'Music blares from the rides. Crowds push past the food stands. Kids scream on the roller coaster.', 'The county fair is loud and crowded.', 'The roller coaster goes fast.', 'Farmers grow corn in the summer.'],
        ['the forest at night', 'Owls hoot from the branches. Shadows stretch across the path. Twigs snap under our feet.', 'The forest at night is dark and full of strange sounds.', 'Owls live in trees.', 'My school has a big library.'],
        ['our classroom during art', 'Paint splatters cover the tables. Kids chatter as they work. The room smells of glue and markers.', 'Our classroom is a busy, colorful place during art.', 'The tables have paint on them.', 'Math is my favorite subject.'],
        ['the town pool in July', 'Kids cannonball off the diving board. Sunlight sparkles on the blue water. The smell of sunscreen fills the air.', 'On a July afternoon, the town pool is sunny and full of fun.', 'The diving board is high.', 'Winter is my favorite season.'],
        ["my grandmother's garden", 'Roses climb over the fence. Bees buzz around the lavender. Ripe tomatoes hang heavy on their vines.', "Grandma's garden is bursting with color and life.", 'Bees like lavender.', 'My grandmother drives a blue car.'],
        ['the subway station', 'Trains screech as they pull in. Crowds hurry down the stairs. Announcements echo off the tile walls.', 'The subway station is noisy and always in a hurry.', 'The walls are made of tile.', 'Buses are another way to get around.'],
        ['my dog, Pepper', 'Her fur is black with one white paw. Her tail thumps the floor when I come home. Her nose is always cold and wet.', 'My dog, Pepper, is a friendly, funny furball.', 'Pepper has one white paw.', 'Cats make good pets too.'],
        ['the old attic', 'Dusty boxes are stacked to the ceiling. Cobwebs hang in every corner. The floorboards creak with every step.', 'Our attic is dusty, creaky, and full of forgotten things.', 'There are cobwebs in the corners.', 'Our basement has a washing machine.'],
        ['the thunderstorm', 'Lightning split the sky. Thunder shook the windows. Rain pounded on the roof.', 'The thunderstorm last night was wild and loud.', 'Thunder can shake windows.', 'Rainbows have seven colors.'],
        ['the bakery', 'Fresh bread cools on the racks. The air smells of cinnamon and butter. Cupcakes with swirly frosting fill the case.', 'The bakery is a sweet-smelling treasure chest of treats.', 'Bread cools on racks.', 'My uncle is a mail carrier.'],
        ['the beach at noon', 'Hot sand burns our feet. Seagulls squawk overhead. Waves crash against the shore.', 'At noon, the beach is hot, bright, and noisy.', 'Seagulls are birds.', 'My favorite food is pasta.'],
        ['the school library', 'Rows of books stretch to the ceiling. Kids read quietly on beanbags. The only sound is pages turning.', 'The school library is calm and peaceful.', 'Kids sit on beanbags.', 'Recess is twenty minutes long.'],
        ['my little brother', 'His curly hair sticks up like a bird\'s nest. His sneakers light up when he runs. He giggles at everything.', 'My little brother is a bundle of energy and giggles.', 'His sneakers light up.', 'My sister plays the violin.'],
        ['a winter morning', 'Frost covers every window. Our breath makes clouds in the air. Snow crunches under our boots.', 'On a winter morning, everything is cold and crisp.', 'Frost is on the windows.', 'Summer vacation is long.'],
        ['the farmers market', 'Baskets overflow with red apples. A man plays a fiddle by the honey stand. The smell of kettle corn floats by.', 'On Saturday mornings, the farmers market is colorful and cheerful.', 'Apples can be red.', 'My school bus is yellow.'],
        ['the toy store', 'Robots whir and beep on the shelves. Stuffed animals tumble out of a giant bin. A train circles the ceiling on a track.', 'The toy store is a wonderland of noise and color.', 'A train circles the ceiling.', 'Grocery stores sell milk.'],
        ['our campsite at night', 'The campfire crackles and pops. Stars fill the dark sky. The smell of toasted marshmallows hangs in the air.', 'Our campsite at night is cozy and peaceful.', 'Marshmallows are sweet.', 'Tents come in many sizes.'],
        ["Grandpa's workshop", 'Saws and hammers hang neatly on the wall. Sawdust covers the floor. The smell of fresh-cut wood fills the room.', "Grandpa's workshop is full of tools and the smell of wood.", 'Sawdust is on the floor.', "Grandpa's favorite food is soup."],
        ['the city park in fall', 'Orange and red leaves crunch underfoot. Squirrels race to bury acorns. A cool breeze carries the smell of wood smoke.', 'In the fall, the city park is crunchy, colorful, and busy.', 'Squirrels bury acorns.', 'Spring has lots of rain.'],
        ['the aquarium tunnel', 'Sharks glide right over our heads. Blue light ripples on the walls. Schools of fish swirl past like silver clouds.', 'Walking through the aquarium tunnel feels like walking under the sea.', 'Sharks have fins.', 'Our car has a sunroof.'],
        ['the kitchen before a big family dinner', 'Pots bubble on every burner. Pies cool on the windowsill. Everyone talks and laughs at once.', 'Before a big family dinner, our kitchen is warm, crowded, and full of good smells.', 'Pies cool on the windowsill.', 'My cousin lives in Ohio.'],
        ['the gym during a basketball game', 'Sneakers squeak on the shiny floor. The crowd stomps on the bleachers. The buzzer blares at halftime.', 'During a basketball game, the gym shakes with noise.', 'The floor is shiny.', 'Soccer is played outside.'],
        ['my favorite reading spot', 'A soft blanket covers the window seat. Pillows are piled in the corner. Rain taps gently on the glass.', 'My window seat is the perfect cozy spot for reading.', 'The window seat has pillows.', 'My math book is heavy.'],
    ];

    // [description + mood, three details that fit, one that does not]
    const ODD = [
        ['a peaceful lake at dawn', ['Mist floated just above the water.', 'A loon called softly from the far shore.', 'The water was smooth and still.'], 'A noisy speedboat roared past, blasting music.'],
        ['a spooky old house', ['Shutters banged in the wind.', 'Cobwebs hung from the porch light.', 'The windows were dark and dusty.'], 'Cheerful yellow flowers bloomed in neat rows.'],
        ['a busy airport', ['Suitcases rolled across the shiny floor.', 'Announcements boomed from the speakers.', 'Travelers hurried to their gates.'], 'The building was silent and empty.'],
        ['a hot summer day', ['The sidewalk burned my bare feet.', 'Ice cream dripped down my wrist.', 'Sweat trickled down my neck.'], 'I zipped up my warm winter coat.'],
        ['a cozy cabin in winter', ['A fire crackled in the stove.', 'Thick quilts covered the beds.', 'Cocoa steamed in our mugs.'], 'An icy wind blew through a broken window.'],
        ['a messy art room', ['Paint was splattered on the tables.', 'Glitter covered the floor.', 'Scraps of paper spilled out of the trash can.'], 'Every brush was washed and lined up neatly.'],
        ['a quiet library', ['The only sound was pages turning.', 'Readers sat curled in soft chairs.', 'Sunlight fell across rows of books.'], 'A crowd of kids shouted and chased each other.'],
        ['a crowded parade', ['Drums boomed as the band marched by.', "Kids sat on their parents' shoulders to see.", 'Confetti rained down on the street.'], 'The street was empty except for one sleepy cat.'],
        ['a gloomy, rainy afternoon', ['Gray clouds hung low over the town.', 'Raindrops slid down the window.', 'My dog sighed and rested his head on his paws.'], 'Everyone laughed and danced in the bright sunshine.'],
        ['a newborn kitten', ['Its eyes were still closed.', 'Its fur was as soft as dandelion fluff.', 'It mewed in a tiny, squeaky voice.'], 'It hunted mice all around the barn.'],
        ['a delicious pizza', ['Melted cheese stretched in long strings.', 'The crust was golden and crunchy.', 'Spicy pepperoni curled up at the edges.'], 'The crust was burned black and tasted like ashes.'],
        ['a stormy sea', ['Huge waves crashed over the deck.', 'Wind howled through the sails.', 'Lightning flashed across the black sky.'], 'The water was as flat and calm as a puddle.'],
        ['a forest in fall', ['Red and orange leaves drifted down.', 'Acorns crunched under our boots.', 'The air smelled of damp earth and pine.'], 'Bright spring tulips were just starting to bloom.'],
        ['a sleepy town at night', ['Streetlights glowed on empty sidewalks.', 'Shops were closed, their windows dark.', 'A cat padded silently across the road.'], 'Fireworks boomed, and crowds cheered in the square.'],
        ['an exciting roller coaster', ['The cars clanked slowly up the first hill.', 'Riders screamed as we zoomed down.', 'My stomach flipped on every loop.'], 'We rolled along so gently that I almost fell asleep.'],
        ['a grumpy old cat', ['He hissed when anyone came near.', 'His tail twitched with annoyance.', 'He glared at us from the top of the fridge.'], 'He purred and rubbed happily against every visitor.'],
        ['a dry desert', ['The sun blazed in a cloudless sky.', 'Cracked ground stretched for miles.', 'A lizard darted under a dry bush.'], 'Rain puddles covered the green, muddy ground.'],
        ['a cheerful birthday party', ['Balloons bobbed against the ceiling.', 'Everyone sang loudly and clapped.', 'The smell of chocolate cake filled the room.'], 'The guests sat silently, staring at the floor.'],
        ['a snowy mountaintop', ['Snow glittered in every direction.', 'The thin air was icy cold.', 'Far below, the valley looked tiny.'], 'Palm trees swayed in the warm breeze.'],
        ['a bustling city street', ['Taxis honked at the crowded corner.', 'People hurried past with shopping bags.', 'A street musician played the saxophone.'], 'A lonely road stretched past empty fields.'],
        ['a peaceful garden', ['Butterflies drifted between the flowers.', 'A fountain trickled softly.', 'Bees hummed lazily in the lavender.'], 'A lawn mower roared and sputtered right beside us.'],
        ['a dark, damp cave', ['Water dripped from the rocky ceiling.', 'Our flashlights made shaky circles on the walls.', 'The air was damp and cold.'], 'Bright sunlight warmed every corner.'],
        ['my calm grandmother', ['She speaks in a soft, slow voice.', 'She hums while she knits.', 'Nothing ever seems to rush her.'], 'She is always racing around and shouting.'],
        ['a fresh morning after the rain', ['Drops of water sparkled on the grass.', 'The air smelled clean and earthy.', 'Puddles reflected the blue sky.'], 'Dust blew across the dry, cracked yard.'],
        ['a crowded bus', ['Every seat was taken.', 'People stood shoulder to shoulder.', 'Backpacks bumped into my knees.'], 'I stretched out across three empty seats.'],
        ['a busy beehive', ['Bees zoomed in and out of the hive.', 'A low buzz filled the air.', 'Golden honey dripped from the comb.'], 'Not a single bee moved all day.'],
        ['a fancy restaurant', ['Candles flickered on white tablecloths.', 'Waiters carried silver trays.', 'Soft piano music played.'], 'Customers threw food and shouted across the room.'],
        ['a muddy soccer field', ['Our cleats sank into the soggy grass.', 'Brown splashes covered our socks.', 'The ball skidded through puddles.'], 'The field was dry and dusty.'],
        ['a fresh loaf of bread', ['Its crust crackled when I squeezed it.', 'Steam rose when we sliced it open.', 'It smelled warm and yeasty.'], 'It was hard, stale, and covered with green spots.'],
        ['a lazy summer afternoon', ['We lay in the hammock, swaying slowly.', 'Lemonade sweated in our glasses.', 'A fan hummed in the window.'], 'We raced to finish a long list of chores.'],
        ['a frosty winter morning', ['Frost sparkled on the car windows.', 'Our breath puffed out in white clouds.', 'Icicles hung from the gutter.'], 'Kids ran through the sprinkler in their swimsuits.'],
        ['a noisy construction site', ['Jackhammers pounded the pavement.', 'A crane beeped as it backed up.', 'Workers shouted over the roar of the engines.'], 'It was so quiet that I could hear a pin drop.'],
        ['a tired puppy after a long walk', ['He flopped onto his bed with a sigh.', 'His eyes drooped shut.', 'His legs twitched as he dreamed.'], 'He raced around the yard, barking at every bird.'],
        ['a clean, sparkling kitchen', ['The counters gleamed.', 'The floor smelled of lemon soap.', 'Every dish was put away.'], 'A pile of dirty pans towered in the sink.'],
        ['a sad goodbye at the airport', ['Mom wiped a tear from her cheek.', 'We hugged for a long, quiet moment.', 'I waved until the plane was out of sight.'], 'We cheered, laughed, and threw confetti in the air.'],
        ['a wild thunderstorm', ['Thunder shook the windows.', 'Lightning lit up the dark sky.', 'Rain lashed against the roof.'], 'Sunshine warmed the quiet, cloudless afternoon.'],
        ['a tiny, cramped closet', ['Coats were jammed together on the rod.', 'Boxes were piled to the ceiling.', 'I could barely squeeze inside.'], 'There was enough room to ride a bike in circles.'],
        ['an old, worn-out sneaker', ['The laces were frayed and gray.', 'A hole had opened at the big toe.', 'The sole flapped when I walked.'], 'Its bright white leather still smelled brand-new.'],
        ['a busy pizza kitchen', ['Cooks tossed dough high into the air.', 'The oven roared with heat.', 'Orders beeped on the screen.'], 'The cooks sat around with nothing to do.'],
        ['a calm, starry night', ['Crickets chirped softly in the grass.', 'Stars glittered across the sky.', 'A cool breeze barely stirred the leaves.'], 'A siren wailed as fire trucks roared down the street.'],
    ];

    // Model paragraphs: numbered sentences, all questions answered from the text.
    const ORDERS = ['Top to bottom', 'Bottom to top', 'Left to right', 'Near to far', 'Outside to inside'];
    const MODELS = [
        {
            title: "Grandma's Kitchen", order: 'Left to right', mood: ['Warm and cozy', 'Dark and scary', 'Empty and silent'],
            text: "Grandma's kitchen is the coziest room I know. On the left, a pot of chicken soup bubbles on the old white stove, and the smell of onions and garlic fills the air. In the middle of the room stands a round wooden table with a red checkered cloth. A plate of warm cinnamon rolls sits in the center, sticky with sugar. To the right, sunlight shines through a window crowded with little pots of basil and mint. Next to the window, the kettle whistles like a tiny train. When I sit down, Grandma hands me a mug of cocoa that warms my cold hands.",
            sense: ['smell', 'the smell of onions and garlic', ['a round wooden table', 'a red checkered cloth']],
            fig: ['simile', 'the kettle whistles like a tiny train', ['a round wooden table', 'sticky with sugar']],
            close: ["No wonder Grandma's warm, busy kitchen is my favorite place to be.", 'My school has a big gym with a shiny floor.', 'Grandma also has a garden with twelve tomato plants.'],
        },
        {
            title: 'The Lighthouse', order: 'Bottom to top', mood: ['Tall and strong', 'Tiny and cute', 'Busy and crowded'],
            text: 'The old lighthouse on Gull Point stands tall and strong above the sea. At its base, gray waves boom against the rocks and spray salty mist into the air. A heavy red door, with paint peeling off in curly strips, guards the bottom of the tower. Above the door, the white walls rise past three tiny round windows. Near the top, a narrow iron balcony wraps around the tower like a belt. At the very top, the great glass lamp flashes its beam across the dark water every ten seconds.',
            sense: ['hearing', 'gray waves boom against the rocks', ['three tiny round windows', 'a heavy red door']],
            fig: ['simile', 'a narrow iron balcony wraps around the tower like a belt', ['paint peeling off in curly strips', 'three tiny round windows']],
            close: ['Even in the wildest storm, the strong old lighthouse never stops shining.', 'Some people like to go fishing on weekends.', 'The town also has a museum about old ships.'],
        },
        {
            title: 'The Night Market', order: 'Near to far', mood: ['Busy and lively', 'Calm and silent', 'Cold and empty'],
            text: 'On Friday nights, the market on Pine Street is full of life. Right in front of me, a man flips dumplings in a sizzling pan, and the smell of ginger makes my stomach growl. Just past his stand, a girl sells strings of paper lanterns that glow orange and gold. Farther down the street, a band plays drums so loudly that I can feel the beat in my chest. Way at the end of the block, the Ferris wheel turns slowly, its lights twinkling like a giant necklace against the black sky.',
            sense: ['smell', 'the smell of ginger', ['paper lanterns that glow orange and gold', 'the Ferris wheel turns slowly']],
            fig: ['simile', 'its lights twinkling like a giant necklace', ['a man flips dumplings in a sizzling pan', 'strings of paper lanterns']],
            close: ['Every Friday, the bright, noisy night market feels like one big party.', 'Pine trees stay green all winter.', 'On Sundays, I go to my swimming lesson.'],
        },
        {
            title: 'My Closet', order: 'Top to bottom', mood: ['Messy and crammed full', 'Neat and empty', 'Quiet and peaceful'],
            text: 'My closet is a jungle of stuff. On the top shelf, a tower of board games leans to one side, ready to topple. Below the shelf, my jackets hang in a tangled row, their sleeves knotted together. Halfway down, a basket overflows with mismatched socks that smell a little like old cheese. On the floor, sneakers, a flat soccer ball, and a crinkly bag of pretzels are buried under a pile of T-shirts.',
            sense: ['smell', 'socks that smell a little like old cheese', ['a tower of board games', 'my jackets hang in a tangled row']],
            fig: ['metaphor', 'My closet is a jungle of stuff', ['my jackets hang in a tangled row', 'a flat soccer ball']],
            close: ['Someday I will clean out my overstuffed closet — but probably not today!', 'My cousin plays the trumpet in a band.', 'My bedroom also has a blue rug and a desk.'],
        },
        {
            title: 'The Old Barn', order: 'Outside to inside', mood: ['Quiet and peaceful', 'Loud and exciting', 'Bright and brand-new'],
            text: "The old barn at the edge of Uncle Ray's farm is the quietest place I know. Outside, its red paint has faded to a soft pink, like the inside of a seashell, and tall grass brushes against the walls. The wide wooden door creaks as I slide it open. Inside, dusty sunbeams slant through the cracks in the boards. The air smells of hay and old leather. In the back corner, a mother cat naps in a nest of straw while her three kittens tumble over one another.",
            sense: ['hearing', 'The wide wooden door creaks', ['dusty sunbeams slant through the cracks', 'tall grass brushes against the walls']],
            fig: ['simile', 'faded to a soft pink, like the inside of a seashell', ['tall grass brushes against the walls', 'a mother cat naps in a nest of straw']],
            close: ['In the old barn, the whole world seems to slow down and rest.', 'Tractors can be very expensive.', 'Uncle Ray also has a pond full of fish.'],
        },
        {
            title: 'My Grandpa', order: 'Top to bottom', mood: ['Cheerful and friendly', 'Grumpy and cold', 'Young and serious'],
            text: 'My grandpa is the friendliest-looking person in our family. On his head, he wears a squashed brown hat with a blue feather tucked into the band. Under the hat, his bushy eyebrows wiggle like caterpillars whenever he tells a joke. His white beard is so long and soft that it tickles my cheek when he hugs me. He always wears the same green sweater, which smells of pine needles and peppermints. On his feet, his muddy boots squeak on the kitchen floor.',
            sense: ['touch', 'it tickles my cheek when he hugs me', ['a blue feather tucked into the band', 'his muddy boots squeak on the kitchen floor']],
            fig: ['simile', 'his bushy eyebrows wiggle like caterpillars', ['a squashed brown hat', 'the same green sweater']],
            close: ['From his hat to his boots, Grandpa is one of a kind.', 'My neighbor has a red truck.', 'My grandma likes to knit scarves.'],
        },
        {
            title: 'The Beach at Sunrise', order: 'Near to far', mood: ['Calm and peaceful', 'Crowded and noisy', 'Stormy and wild'],
            text: 'Early in the morning, the beach is calm and still. Right at my feet, the cool, wet sand squishes between my toes. A few steps away, tiny waves fold onto the shore with a soft hush, hush. Out past the waves, a pelican glides low over the water, hunting for breakfast. Far away, at the edge of the sea, the sun rises like a glowing orange ball.',
            sense: ['hearing', 'tiny waves fold onto the shore with a soft hush, hush', ['the cool, wet sand squishes between my toes', 'a pelican glides low over the water']],
            fig: ['simile', 'the sun rises like a glowing orange ball', ['a pelican glides low over the water', 'the cool, wet sand']],
            close: ['Sunrise is the most peaceful time of day at the beach.', 'Sharks have many rows of teeth.', 'In the afternoon, we went to a restaurant.'],
        },
        {
            title: 'The Cafeteria at Noon', order: 'Left to right', mood: ['Loud and busy', 'Silent and empty', 'Dark and spooky'],
            text: 'At noon, our school cafeteria is the loudest room in the building. On the left, the lunch line stretches past steaming trays of spaghetti that smell of tomato and garlic. In the middle, long tables are packed with kids laughing, shouting, and trading snacks. A milk carton tips over and spills across one table. On the right, the trash cans are overflowing, and a lunch helper rushes to change the bags. The noise bounces off the walls like a thousand basketballs.',
            sense: ['smell', 'steaming trays of spaghetti that smell of tomato and garlic', ['kids laughing, shouting, and trading snacks', 'a lunch helper rushes to change the bags']],
            fig: ['simile', 'The noise bounces off the walls like a thousand basketballs', ['long tables are packed with kids', 'the trash cans are overflowing']],
            close: ['Lunchtime may be noisy, but it is the liveliest part of our day.', 'Our library has two computers.', 'After lunch, we have a spelling test.'],
        },
        {
            title: 'The Bakery on Elm Street', order: 'Outside to inside', mood: ['Sweet and welcoming', 'Cold and unfriendly', 'Gloomy and dusty'],
            text: 'The little bakery on Elm Street seems to invite everyone in. Outside, a striped yellow awning shades the front window, where a three-layer cake sits like a queen on her throne. When I open the door, a tiny bell jingles above my head. Inside, the warm air smells of butter, sugar, and fresh bread. Glass cases shine with rows of cupcakes topped with swirls of pink frosting. Behind the counter, the baker pulls a tray of golden rolls from the oven.',
            sense: ['hearing', 'a tiny bell jingles above my head', ['a striped yellow awning shades the front window', 'the warm air smells of butter, sugar, and fresh bread']],
            fig: ['simile', 'a three-layer cake sits like a queen on her throne', ['a striped yellow awning shades the front window', 'rows of cupcakes topped with swirls of pink frosting']],
            close: ['One step inside the bakery, and it is impossible to leave without a treat.', 'Elm trees can grow very tall.', "My dentist's office is on Oak Street."],
        },
        {
            title: 'The Snowy Backyard', order: 'Near to far', mood: ['Quiet and magical', 'Hot and sticky', 'Loud and messy'],
            text: 'After the storm, our backyard was a quiet, magical world. Right outside the back door, the snow on the steps was smooth and untouched. As I stepped out, my boots crunched, and the icy air stung my cheeks. A little farther out, the swing set wore tall white hats on every post. Beyond the swings, the pine trees bent low under the heavy snow. Far in the distance, the hills sparkled under the pale winter sun.',
            sense: ['touch', 'the icy air stung my cheeks', ['my boots crunched', 'the hills sparkled under the pale winter sun']],
            fig: ['personification', 'the swing set wore tall white hats on every post', ['the pine trees bent low under the heavy snow', 'the snow on the steps was smooth and untouched']],
            close: ['For one quiet morning, our ordinary backyard felt like a winter wonderland.', 'Polar bears live in the Arctic.', 'Next summer, we are getting a pool.'],
        },
        {
            title: 'The Giant Fish Tank', order: 'Top to bottom', mood: ['Colorful and full of life', 'Dull and empty', 'Dark and frightening'],
            text: 'The giant tank at the aquarium is an underwater rainbow. Near the surface, a school of silver fish flashes back and forth like a handful of tossed coins. In the middle of the tank, a yellow-and-blue angelfish drifts slowly past a stingray. Lower down, orange clownfish dart in and out of a waving pink sea anemone. On the sandy bottom, a crab inches across the shells. When I press my hand to the glass, it feels cool and smooth.',
            sense: ['touch', 'it feels cool and smooth', ['a school of silver fish', 'orange clownfish dart in and out']],
            fig: ['simile', 'flashes back and forth like a handful of tossed coins', ['a yellow-and-blue angelfish drifts slowly past a stingray', 'a crab inches across the shells']],
            close: ['I could watch this colorful underwater world for hours.', "My sister's birthday is in April.", 'Next, we went to the gift shop to buy a postcard.'],
        },
        {
            title: 'The Treehouse', order: 'Bottom to top', mood: ['Cozy and secret', 'Busy and crowded', 'Cold and gloomy'],
            text: 'The treehouse in our old maple tree is my secret hideout. At the bottom of the trunk, a knotted rope ladder dangles over a patch of soft moss. Halfway up, the ladder ends at a trapdoor that squeaks every time I push it open. Above the trapdoor, the little room has wooden walls covered with maps and drawings. A jar of lemonade waits in the corner, and it tastes sweet and a little sour. At the very top, the leafy branches spread over the roof like a giant green umbrella.',
            sense: ['taste', 'it tastes sweet and a little sour', ['a knotted rope ladder', 'wooden walls covered with maps and drawings']],
            fig: ['simile', 'the leafy branches spread over the roof like a giant green umbrella', ['a trapdoor that squeaks', 'a patch of soft moss']],
            close: ['High in the maple, my treehouse is the one place that belongs only to me.', 'Maple syrup comes from maple trees.', 'My best friend has a trampoline in her yard.'],
        },
        {
            title: 'The Pet Shop Window', order: 'Left to right', mood: ['Lively and playful', 'Silent and sleepy', 'Dark and gloomy'],
            text: 'The window of the Paws and Claws pet shop is the liveliest spot on Main Street. On the left, three puppies tumble over one another in a nest of shredded paper. Next to them, a gray rabbit wiggles its pink nose and nibbles a carrot. In the middle, the hamster on its wheel is a tiny runner in a race that never ends. On the right, a green parrot bobs its head and screeches hello at everyone who passes. When I lean against the window, the glass feels cool on my forehead.',
            sense: ['touch', 'the glass feels cool on my forehead', ['three puppies tumble over one another', 'a gray rabbit wiggles its pink nose']],
            fig: ['metaphor', 'the hamster on its wheel is a tiny runner in a race that never ends', ['a green parrot bobs its head', 'three puppies tumble over one another']],
            close: ['Nobody can walk past this playful window without stopping to smile.', 'Main Street also has a shoe store.', 'Goldfish need clean water to stay healthy.'],
        },
        {
            title: 'The Pumpkin Patch', order: 'Near to far', mood: ['Bright and cheerful', 'Gray and gloomy', 'Quiet and empty'],
            text: 'On a crisp October afternoon, the pumpkin patch glows like a field of orange lanterns. Right at my feet, a fat pumpkin sits on its curly vine, and its skin feels cool and bumpy under my hand. A few rows away, little kids giggle as they try to lift pumpkins bigger than their heads. Farther out, a tractor pulls a wagon full of hay and waving families. Beyond the wagon stands a red barn with a sign for hot cider. Far in the distance, the hills blaze with gold and scarlet trees.',
            sense: ['touch', 'its skin feels cool and bumpy under my hand', ['a tractor pulls a wagon full of hay', 'the hills blaze with gold and scarlet trees']],
            fig: ['simile', 'the pumpkin patch glows like a field of orange lanterns', ['a fat pumpkin sits on its curly vine', 'a red barn with a sign for hot cider']],
            close: ['Every fall, the bright, busy pumpkin patch is the happiest place in town.', 'Pumpkins are a kind of squash.', 'Next weekend, we are going bowling.'],
        },
    ];

    const WRITE_SIMILE = [
        ['a thunderstorm', 'The thunder boomed like a giant bowling ball crashing down an alley.'], ['a sleeping cat', 'The cat curled up like a fuzzy cinnamon roll.'],
        ['a hot summer sidewalk', 'The sidewalk was as hot as a frying pan.'], ['a full moon', 'The full moon glowed like a giant night-light in the sky.'],
        ['falling snow', 'The snowflakes drifted down like tiny feathers.'], ['a fast runner', 'Mia raced across the field like a cheetah chasing its dinner.'],
        ['a noisy classroom', 'The classroom buzzed like a beehive.'], ['an old, creaky door', 'The old door creaked like a rusty swing.'],
        ['a tall tree', 'The redwood stood as tall as a skyscraper.'], ['a quiet library', 'The library was as quiet as a sleeping baby.'],
        ['a bright smile', 'Her smile was as bright as a flashlight in the dark.'], ['a slow turtle', 'The turtle crept along as slowly as honey dripping from a spoon.'],
        ['a cold winter wind', 'The wind felt like a thousand tiny icicles on my cheeks.'], ['a fluffy cloud', 'The cloud looked like a giant scoop of mashed potatoes.'],
        ['a crowded bus', 'We were packed into the bus like crayons in a box.'], ['a sour lemon', 'The lemon was as sour as a mouthful of vinegar.'],
        ["a puppy's fur", "The puppy's fur was as soft as a brand-new teddy bear."], ['a crackling fire', 'The fire crackled like popcorn in a pan.'],
        ['a twisty road', 'The road twisted like a sleeping snake.'], ['a heavy backpack', 'My backpack was as heavy as a sack of bowling balls.'],
        ['a starry sky', 'The stars were scattered like glitter on black paper.'], ['a hardworking ant', 'The ant worked as hard as a tiny construction crew.'],
        ['a calm lake', 'The lake was as smooth as a sheet of glass.'], ['a crying baby', 'The baby wailed like a fire truck siren.'],
        ['a melting ice cream cone', 'The ice cream melted like a snowman in the sun.'], ['a happy dog', "The dog's tail wagged like a windshield wiper on high speed."],
        ['a tiny seed', 'The seed was as small as a grain of sand.'], ['a soaring eagle', 'The eagle glided like a kite on the wind.'],
        ['a messy room', 'My room looked like a tornado had spun through it.'], ['a dark cave', 'The cave was as dark as the inside of a closed fist.'],
    ];

    const SENSE_ORG = '<table class="la-organizer"><tr><th>👀 See</th><th>👂 Hear</th><th>👃 Smell</th><th>✋ Touch</th><th>👅 Taste</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>'
        + '<table class="la-organizer"><tr><th>Main feeling (topic sentence)</th><th>My order (top→bottom, left→right, near→far, outside→inside)</th><th>One simile or metaphor</th></tr><tr><td></td><td></td><td></td></tr></table>';

    const PROMPTS = [
        ['your bedroom, going from left to right', 'My bedroom is my own cozy cave. On the left, my bed is piled with a fuzzy blue blanket and three lumpy pillows. Next to the bed, a small lamp shaped like a rocket gives off a soft orange glow. In the middle of the room, a striped rug feels warm under my bare feet, and it is usually covered with comic books. On the right, my desk holds a jar of markers and my hamster\'s cage, where Nugget squeaks on his wheel all night. My room even smells like me — a little like crayons and a little like popcorn. It is the one place where I can always relax.', 'Moves from left to right with space words (on the left, next to, in the middle, on the right)'],
        ['your favorite outdoor spot at sunrise, going from near to far', 'At sunrise, the dock at the lake is my favorite place in the world. Right under my feet, the old wooden boards are damp and cool. Just past the dock, the water is as smooth as glass, and little fish make rings when they nibble at bugs. Farther out, a loon calls with a long, lonely cry. Far away, the sun peeks over the pine trees and paints the sky pink and gold. The air smells of pine and wet leaves. Sitting there, I feel like the whole day is waiting just for me.', 'Moves from near to far with space words (right under me, just past, farther out, far away)'],
        ['the inside of your backpack, as if it were a jungle (go from outside to inside)', 'My backpack is a wild jungle. On the outside, the zippers dangle like vines, and a key chain shaped like a monkey swings from the strap. When I unzip the front pocket, a swamp of broken crayons and sticky candy wrappers waits inside. Deeper in the main pocket, a forest of crumpled papers rustles every time I move. At the very bottom, something mysterious and squishy hides in the dark — probably last week\'s banana. It smells a little like old cheese down there. Someday I will explore it with a flashlight, but not today!', 'Goes from the outside to the inside, and keeps the jungle comparison going'],
        ['a thunderstorm, heard and felt from under a blanket', 'Last night\'s thunderstorm turned my bed into a hiding place. Under my thick quilt, the world was dark and warm. Rain drummed on the roof like a thousand tiny fingers. Every few seconds, lightning flashed so brightly that I could see it right through the blanket. Then the thunder boomed, and my bed seemed to shiver. My cat pressed her soft, warm body against my legs and purred to calm us both. By the time the storm rumbled away, I was almost asleep.', 'Focuses on what you hear and feel under the blanket, not just what you see'],
        ['the school cafeteria at noon', 'At noon, the cafeteria is the loudest room in our school. Near the door, the lunch line shuffles past trays of steaming macaroni that smell of butter and cheese. In the middle of the room, long tables are crowded with kids laughing, shouting, and trading cookies. Chairs scrape, trays clatter, and somebody always drops a spoon. By the windows, the sun makes the tables warm and shiny. The whole room buzzes like a beehive until the bell rings.', 'Tours the room in one order (near the door, then the middle, then the windows)'],
        ['a person you admire, from head to toe (do not use the person\'s name)', 'The person I admire most looks like she is always ready for an adventure. Her curly gray hair is usually tucked under a straw sun hat. Behind her round glasses, her brown eyes crinkle when she laughs, which is often. She wears a soft green sweater that smells like the lavender in her garden. Her hands are rough from planting and fixing things. On her feet, she wears muddy boots that have walked a hundred trails. When she hugs me, I feel as safe as a bird in its nest.', 'Moves from head to toe, and never names the person'],
        ['a busy kitchen before a big family dinner', 'Before a big family dinner, our kitchen is a whirlwind. On the stove, pots bubble and lids rattle like tiny drums. The oven door creaks open, and the smell of roasted chicken and garlic rolls out in a warm cloud. On the counter, my aunt chops carrots with a quick tap-tap-tap. Near the window, two pies cool, their crusts golden and flaky. Everyone talks at once, and my little cousins race in and out to steal olives. It is crowded and hot, but it is my favorite kind of noise.', 'Tours the kitchen in one order (stove, counter, window) with space words'],
        ['an old object in your house', 'In our hallway stands a tall wooden clock that is older than my grandpa. Its dark wood is smooth and shiny from years of polishing. At the top, the round face has curly black numbers and two thin golden hands. Behind a little glass door, a brass pendulum swings back and forth, tick, tock, tick, tock, like a slow heartbeat. Every hour, the clock bongs so loudly that our dog barks at it. When I put my ear to the side, I can hear the gears clicking inside. It feels like the clock is quietly guarding our home.', 'Moves over the object in one order (top to bottom or outside to inside)'],
        ['a snowy day (or a scorching hot day) in your neighborhood', 'On the snowiest day of the year, our street looked brand-new. The cars were puffy white lumps, like giant marshmallows. Snow crunched and squeaked under my boots, and the cold air made my nose tingle. Next door, the twins built a snowman with a carrot nose and a striped scarf. Farther down the block, kids zoomed down the hill on sleds, shrieking with joy. The whole neighborhood was quiet except for laughter and the scrape of shovels. It felt like a snow globe that someone had just shaken.', 'Moves through the neighborhood in one order (next door, farther down the block)'],
        ['a creature from your imagination, from head to tail', 'The Glimmerbeast is the strangest creature in the forest. On top of its head, two curly antennae glow blue like tiny lanterns. Its eyes are as big as dinner plates and blink one at a time. Its body is covered in soft purple fur that smells like grape bubble gum. Six stubby legs carry it along with a squish, squish sound. At the end of its long tail, a fluffy pom-pom sparkles like a disco ball. Although it looks odd, the Glimmerbeast is as gentle as a lamb.', 'Moves from head to tail so clearly that a reader could draw the creature'],
        ['a market or grocery store, using all five senses', 'The farmers market on Saturday morning is a feast for every sense. Tables are piled high with red apples, golden corn, and purple eggplants. A man plays a cheerful tune on his fiddle while shoppers chatter and bargain. The air smells of kettle corn, fresh bread, and flowers. I run my fingers over a fuzzy peach and a bumpy cucumber. Then the honey lady gives me a sample on a tiny spoon, and it tastes as sweet as sunshine. I never want to leave.', 'Uses all five senses: see, hear, smell, touch and taste'],
        ['your favorite place to read', 'My favorite reading spot is the window seat at the end of the hallway. A thick blue cushion covers the bench, and three squishy pillows lean against the wall. When I curl up there, the sun warms my back like a cozy blanket. Outside the glass, I can see the maple tree waving its branches and squirrels chasing each other. Inside, the house is quiet except for the turning of pages. Sometimes I bring a mug of cocoa that smells of chocolate and cinnamon. It is the perfect place to get lost in a story.', 'Includes what you see, hear and feel while you are reading there'],
        ['the playground at recess, going from near to far', 'At recess, the playground explodes with noise and color. Right by the door, kids jump rope, chanting rhymes as the rope slaps the blacktop. A little farther out, the swings creak back and forth, and someone always yells, "Higher!" Beyond the swings, a game of tag zigzags across the grass. Far at the edge of the field, a few kids hunt for bugs under the big oak tree. The air smells like cut grass and warm rubber. Recess is fifteen minutes of pure joy.', 'Moves from near to far with space words (right by the door, farther out, at the edge)'],
        ['a pet (real or imaginary), from nose to tail', 'My dog Biscuit is a furry ball of sunshine. Her wet black nose is always sniffing for snacks. Above it, her brown eyes are as round as buttons and full of mischief. Her floppy ears flap like wings when she runs. Her golden fur is soft and smells a little like popcorn after her bath. At the end of her body, her fluffy tail wags so hard that it knocks over cups. Biscuit is the happiest member of our family.', 'Moves from nose to tail with space words (above it, at the end)'],
        ['a treehouse or fort you would love to build, from bottom to top', 'My dream treehouse would be the coolest fort in the neighborhood. At the bottom of the oak tree, a rope ladder with knotted rungs would sway in the breeze. Halfway up, a wooden trapdoor would creak open into a snug little room. In that room, beanbags as soft as marshmallows would circle a crate of comic books, and a string of lights would glow like fireflies. Above the room, a lookout deck would peek over the branches, where I could feel the wind on my face and hear the leaves rustle. At the very top, a bright green flag would flap like a waving hand. Up there, I would feel like the ruler of the sky.', 'Moves from bottom to top with space words (at the bottom, halfway up, above, at the very top)'],
        ['a stormy beach, going from near to far', 'On a stormy afternoon, the beach turns wild and gray. Right at my feet, cold foam swirls around my ankles and pulls at the sand. A few steps away, seaweed lies in tangled piles that smell salty and fishy. Farther out, huge waves crash and roar like hungry lions. Beyond the waves, a lonely buoy bobs and clangs its bell. Far away, dark clouds pile up on the horizon, and lightning flickers inside them. The wind stings my cheeks with salty spray, and I know it is time to head home.', 'Moves from near to far with space words (right at my feet, farther out, beyond, far away)'],
        ['a birthday party, going around the room from left to right', 'My cousin\'s birthday party filled the living room with color and noise. On the left, a table was crowded with bowls of chips, a pitcher of pink lemonade, and a cake shaped like a rocket. Next to the table, kids took turns whacking a star-shaped piñata until candy rained down. In the middle of the room, a pile of presents in shiny paper towered as high as my shoulders. On the right, the grown-ups laughed and sang along to the music. The whole room smelled like frosting and popcorn. When the candles were lit, the party glowed like a little galaxy.', 'Moves around the room from left to right with space words (on the left, next to, in the middle, on the right)'],
        ['a busy train or bus station', 'At rush hour, the train station is a giant, rumbling beehive. Near the doors, people hurry in with dripping umbrellas and squeaky shoes. In the middle of the hall, a voice on the speaker booms, "The train to Riverside is now boarding." A coffee stand fills the air with a rich, toasty smell. Down on the platform, a silver train screeches to a stop, and its doors whoosh open. A warm gust of air pushes past my face as everyone squeezes inside. Five minutes later, the whole place fills up all over again.', 'Moves through the station in one order (the doors, then the main hall, then the platform)'],
        ['your favorite food as it is served to you', 'My grandmother\'s homemade dumplings are the best food in the world. They arrive in a bamboo basket, puffing clouds of steam that fog up my glasses. Each dumpling is plump and white, with little pleats pinched along the top like a tiny crown. The smell of ginger, garlic, and green onion rushes out at me. The skin feels soft and a little slippery between my chopsticks. When I bite in, hot, salty broth squirts onto my tongue, and the filling is juicy and warm. I always eat one more than I should.', 'Uses at least four senses, including taste'],
        ['a garden or park in spring, from the ground up to the sky', 'In spring, the community garden wakes up from the ground to the sky. Down in the dark, damp soil, earthworms wiggle between new green sprouts. Just above the dirt, rows of tulips stand straight like red and yellow soldiers. Higher up, the apple tree is covered in pink blossoms that smell like honey, and bees hum inside them. At the top of the tree, a robin sings from the highest branch. Above it all, the sky is a clean, soft blue. Everything in the garden seems to be stretching and smiling after the long winter.', 'Moves from the ground up to the sky with space words (down in the soil, just above, higher up, at the top)'],
        ['a costume or outfit you love, from top to bottom', 'My astronaut costume makes me feel ready to blast off. On my head sits a round white helmet with a clear window that fogs up when I breathe. Below the helmet, a silver collar is snapped tight around my neck. The puffy white suit crinkles like a bag of chips whenever I move, and a row of patches covers my chest. Around my waist hangs a belt with a toy radio that beeps. On my feet, heavy gray boots clomp across the floor. Whenever I wear it, I feel like the bravest explorer in the galaxy.', 'Moves from top to bottom with space words (on my head, below, around my waist, on my feet)'],
        ['a campsite at night, going from outside the tent to inside', 'Our campsite at night is a small, safe island in the dark woods. Outside the tent, the campfire has burned down to glowing orange coals that pop and hiss. The air smells of smoke and toasted marshmallows, and crickets chirp all around. The tent zipper makes a long zzzip as I crawl in. Inside, the nylon walls glow green from my flashlight. My sleeping bag is puffy and warm, and my little brother is already snoring like a tiny bear. Snug in the middle of the tent, I feel like nothing in the world could bother us.', 'Moves from outside the tent to inside with space words (outside, at the door, inside, in the middle)'],
        ['a swimming pool or lake on the hottest day of summer', 'On the hottest day of summer, the town pool is the place to be. The cement around the edge burns my feet, so I hop like a frog to the water. Sunlight sparkles on the bright blue pool, and the smell of sunscreen and chlorine hangs in the air. Kids shriek and splash as they cannonball off the diving board. When I jump in, the cool water wraps around me like a giant hug. Later, I sit on my towel and slurp a cherry snow cone that is sweet and icy. I wish summer days like this could last forever.', 'Uses at least four senses to show the heat and the cool water'],
        ['the view from the top of a hill or a tall building, going from near to far', 'From the top of Lookout Hill, the whole town looks like a toy village. Right beside me, the wind whips my hair and makes the tall grass hiss. Just below the hill, the school\'s red roof shines in the sun, and I can hear the faint ring of the bell. Farther away, cars creep along Main Street like ants following a trail. Beyond the town, the river curls like a blue ribbon through green fields. Far off on the horizon, purple mountains rest under puffy clouds. Up here, my everyday world looks small, peaceful, and brand-new.', 'Moves from near to far with space words (right beside me, just below, farther away, on the horizon)'],
        ['your classroom before the first bell, going from the door to the far wall', 'Before the first bell, our classroom is calm and waiting. Just inside the door, a row of empty hooks waits for jackets and backpacks. On the desks, the chairs are still turned upside down, their legs pointing at the ceiling like the legs of sleeping bugs. In the middle of the room, the fish tank bubbles softly, and the air smells of floor cleaner and new crayons. Along the far wall, sunlight spills through the windows and makes warm squares on the carpet. Our teacher\'s coffee mug steams on her desk. In a few minutes, the room will burst with noise, but for now it is perfectly still.', 'Moves from the door to the far wall with space words (just inside the door, in the middle, along the far wall)'],
        ['a toy or stuffed animal you have had for years', 'My stuffed rabbit, Clover, has been my best buddy since I was born. Her long ears flop over her face and are worn thin from years of rubbing between my fingers. One black button eye shines, but the other was sewn back on with green thread. Her once-white fur is now the color of weak tea and feels as soft as an old T-shirt. She smells like my pillow and a little like Mom\'s laundry soap. A tiny patch covers a hole in her belly where the stuffing once poked out. She may look tired, but to me she is perfect.', 'Moves over the toy in one order (for example, ears, then face, then body)'],
    ];

    const capNote = s => s.charAt(0).toUpperCase() + s.slice(1);
    const tellWord = t => t.replace(/[.!?]$/, '').split(' ').pop();

    LA.register({
        course: 'writing',
        id: 8,
        goals: [
            'Describe a person, place or thing so clearly that a reader can <b>see, hear, smell, touch and taste</b> it.',
            'Show, don\'t tell: replace "it was nice" with details that <b>prove</b> it.',
            'Organize a description in <b>spatial order</b> — top to bottom, left to right, near to far, or outside to inside.',
            'Use <b>similes</b>, <b>metaphors</b> and <b>personification</b> to make fresh comparisons.',
            'Write a descriptive paragraph with a topic sentence that gives the <b>main feeling</b>.',
        ],
        reminder: 'Paint a picture with words: use all five senses, show don\'t tell, move in one direction (top→bottom, left→right, near→far, outside→inside), and add a fresh simile or metaphor.',
        tutorial: [
            {
                h: 'What is descriptive writing?',
                html: `<p><b>Descriptive writing</b> paints a picture with words. You describe a <b>person</b>, a <b>place</b>, a <b>thing</b> or an
                    <b>event</b> so clearly that your reader feels they are right there with you.</p>
                    <div class="la-key">A good description has a <b>main feeling</b> (cozy, spooky, busy, peaceful…). The topic sentence names it,
                    and every detail helps the reader feel it.</div>
                    <div class="la-model"><p><b>Plain:</b> The kitchen was nice.</p>
                    <p><b>Descriptive:</b> <span class="hl1">Grandma's kitchen is the coziest room I know.</span> A pot of soup bubbles on the stove,
                    and the smell of garlic fills the air. Warm cinnamon rolls sit on the table, sticky with sugar.</p></div>
                    <p>The first sentence (in green) tells the main feeling: <i>cozy</i>. The other sentences <b>prove</b> it.</p>`,
            },
            {
                h: 'Use all five senses',
                html: `<p>Most beginning writers only tell what things <i>look</i> like. Great describers use <b>every sense</b>.</p>
                    <table><tr><th>Sense</th><th>Ask yourself</th><th>Sample words</th></tr>
                    <tr><td>👀 Sight</td><td>What colors, shapes, sizes, movements?</td><td>glittering, striped, towering, flickering</td></tr>
                    <tr><td>👂 Hearing</td><td>What sounds — loud or soft?</td><td>sizzle, creak, rustle, boom, whisper</td></tr>
                    <tr><td>👃 Smell</td><td>What does the air smell like?</td><td>smoky, sweet, musty, piney, stinky</td></tr>
                    <tr><td>✋ Touch</td><td>How does it feel — temperature, texture?</td><td>scratchy, silky, sticky, icy, prickly</td></tr>
                    <tr><td>👅 Taste</td><td>If you could taste it, what would it be?</td><td>sour, salty, tangy, bitter, sugary</td></tr></table>
                    <div class="la-tip"><b>Plan with a senses chart.</b> Make five boxes — See, Hear, Smell, Touch, Taste — and fill each one
                    before you write. You won't use every idea, but you'll have plenty to choose from.</div>`,
            },
            {
                h: 'Show, don\'t tell',
                html: `<p>In Step 4 you learned to pick vivid words. In a description, go one step further: instead of <b>telling</b> the
                    reader a feeling (<i>nice, scary, fun, good</i>), <b>show</b> the details that make them feel it.</p>
                    <table><tr><th>Telling 😴</th><th>Showing 🎬</th></tr>
                    <tr><td>The puppy was happy.</td><td>The puppy wagged its whole body and licked my face again and again.</td></tr>
                    <tr><td>It was cold outside.</td><td>Our breath puffed out in white clouds, and my fingers went numb inside my mittens.</td></tr>
                    <tr><td>The cafeteria was loud.</td><td>Trays clattered, chairs scraped, and kids shouted across the tables.</td></tr></table>
                    <div class="la-rule">Test: could a camera and a microphone record it? If yes, you are showing.</div>
                    <div class="la-warn"><b>Common mistake:</b> a pile of adjectives — "the big, nice, pretty, good house." Pick one
                    exact detail instead: "the white house with a wraparound porch and a swing."</div>`,
            },
            {
                h: 'Spatial order: move the reader\'s eyes',
                html: `<p>When you describe a place or thing, take your reader on a tour in <b>one direction</b>. Don't jump around!</p>
                    <table><tr><th>Order</th><th>Good for…</th><th>Space words</th></tr>
                    <tr><td>Top to bottom (or bottom to top)</td><td>a person, a tree, a building, a cake</td><td>on top, below, under, halfway down, at the bottom</td></tr>
                    <tr><td>Left to right</td><td>a room, a shelf, a stage, a desk</td><td>on the left, next to, in the middle, on the right</td></tr>
                    <tr><td>Near to far</td><td>an outdoor view, a field, a beach</td><td>right in front of me, a little farther, beyond, in the distance</td></tr>
                    <tr><td>Outside to inside</td><td>a building, a box, a backpack</td><td>outside, at the door, inside, deep inside</td></tr></table>
                    <div class="la-chips"><span>above</span><span>below</span><span>beside</span><span>behind</span><span>across</span><span>beyond</span><span>in the corner</span><span>next to</span><span>far away</span></div>`,
            },
            {
                h: 'Comparisons: simile, metaphor, personification',
                html: `<p>Comparing helps your reader picture something new by thinking of something they already know.</p>
                    <table><tr><th>Type</th><th>What it does</th><th>Example</th></tr>
                    <tr><td><b>Simile</b></td><td>Compares using <b>like</b> or <b>as</b></td><td>The lake was <span class="hl1">as still as glass</span>.</td></tr>
                    <tr><td><b>Metaphor</b></td><td>Says one thing <b>is</b> another (no like/as)</td><td>The pond <span class="hl2">was a mirror</span>.</td></tr>
                    <tr><td><b>Personification</b></td><td>Gives a thing or animal a <b>human</b> action or feeling</td><td>The wind <span class="hl3">whispered</span> through the trees.</td></tr></table>
                    <div class="la-key"><b>Simile = "Similar"</b> — both start with <i>simil</i>, and a simile says one thing is similar to another
                    <i>like</i> or <i>as</i>. A <b>metaphor</b> is braver: it says one thing simply <b>is</b> the other.</div>
                    <div class="la-warn"><b>Make it fit.</b> Compare things that really share a quality. "The sand was as hot as an oven" works;
                    "the sand was as hot as a pillow" does not. And try a fresh comparison instead of a worn-out one like "white as snow."</div>`,
            },
            {
                h: 'Describing a person, a place or a thing',
                html: `<div class="la-cols">
                    <div><h4>A person</h4><ul><li>Hair, face, eyes, clothes</li><li>Voice and how they move</li><li>Habits ("hums while she knits")</li><li>How they make you feel</li></ul></div>
                    <div><h4>A place</h4><ul><li>What you see in each direction</li><li>Sounds and smells in the air</li><li>Temperature and weather</li><li>The mood of the place</li></ul></div>
                    <div><h4>A thing</h4><ul><li>Size, shape, color</li><li>What it is made of</li><li>How it feels, sounds, smells</li><li>What it is used for</li></ul></div></div>
                    <div class="la-tip">Describe something unusual and make it surprising: the inside of your backpack as a jungle, the
                    cafeteria at noon, a creature you invent from head to tail.</div>`,
            },
            {
                h: 'Putting it together: plan and write',
                html: `<ol><li><b>Choose</b> one person, place or thing, and decide the <b>main feeling</b>.</li>
                    <li><b>Fill a senses chart</b>: see, hear, smell, touch, taste.</li>
                    <li><b>Pick an order</b>: top→bottom, left→right, near→far or outside→inside.</li>
                    <li><b>Write a topic sentence</b> that names what you describe and its feeling — not "I am going to describe…"</li>
                    <li><b>Write 4–6 detail sentences</b> in your order, with space words and at least one simile or metaphor.</li>
                    <li><b>Close</b> by telling the feeling again in a new way.</li></ol>
                    <div class="la-warn"><b>Classic mistakes:</b> a list of adjectives with no order; only sight details; telling ("it was nice")
                    instead of showing; a detail that doesn't fit the mood (a speedboat roaring across a "peaceful" lake).</div>`,
            },
        ],
        summary: [
            { topic: 'Five senses', points: ['See, hear, smell, touch, taste', 'Fill a senses chart before writing', 'Not just sight!'] },
            { topic: 'Show, don\'t tell', points: ['Details a camera and microphone could record', 'One exact detail beats five adjectives', 'Every detail fits the main feeling'] },
            { topic: 'Spatial order', points: ['Top→bottom, left→right, near→far, outside→inside', 'Space words: beside, beyond, below, in the distance'] },
            { topic: 'Comparisons', points: ['Simile: like / as', 'Metaphor: one thing IS another', 'Personification: a thing acts like a person'] },
        ],
        examples: [
            { title: 'Which sense?', q: 'Which sense does this detail use? <i>the sizzle of bacon in the pan</i>', steps: ['Ask: is it about how something looks, sounds, smells, feels or tastes?', '<i>Sizzle</i> is a sound word.', 'So the detail uses hearing (even though bacon also smells good, this detail is about the sound).'], answer: '<b>Hearing</b>' },
            { title: 'Simile, metaphor or personification?', q: '<i>The waves tickled my toes at the edge of the lake.</i>', steps: ['Is there <i>like</i> or <i>as</i>? No, so it is not a simile.', 'Does it say the waves <i>are</i> something else? No.', 'Waves can\'t really tickle — only people tickle. The waves are given a human action.'], answer: '<b>Personification</b>' },
            { title: 'Show, don\'t tell', q: 'Rewrite to show, not tell: <i>The cafeteria was loud.</i>', steps: ['"Loud" is the telling word. What would you HEAR that proves it is loud?', 'List sounds: trays clattering, chairs scraping, kids shouting.', 'Put them in a sentence with strong verbs.'], answer: '<b>Trays clattered, chairs scraped, and kids shouted across the tables.</b>' },
            { title: 'Spatial order', q: 'Put in order from top to bottom: (A) In the middle, three buttons ran down his belly. (B) A black hat sat on his head. (C) At the bottom, his snowball base sank into the grass. (D) Below the hat, two coal eyes made a face.', steps: ['Find the space words: <i>sat on his head</i>, <i>below the hat</i>, <i>in the middle</i>, <i>at the bottom</i>.', 'The very top is the hat (B), then just below it the face (D).', 'Then the middle (A), then the bottom (C).'], answer: '<b>B, D, A, C</b>' },
            { title: 'Best topic sentence', q: 'Details: <i>Owls hoot from the branches. Shadows stretch across the path. Twigs snap under our feet.</i> Which is the best topic sentence? (A) I am going to describe the forest. (B) The forest at night is dark and full of strange sounds. (C) Owls live in trees.', steps: ['(A) only announces the topic — it gives no feeling.', '(C) is about one detail only — too narrow.', '(B) names the place AND the main feeling that all three details prove.'], answer: '<b>(B)</b>' },
            { title: 'Write a fitting simile', q: 'Finish the simile: <i>The stale cookie was as hard as ___.</i> (a rock / a marshmallow / a sponge)', steps: ['The quality being compared is <b>hardness</b>.', 'A marshmallow and a sponge are soft — they show the opposite.', 'A rock is very hard, so the comparison fits.'], answer: '<b>a rock</b>' },
            { title: 'Does it fit the mood?', q: 'A paragraph describes <b>a peaceful lake at dawn</b>. Which detail does NOT fit? (A) Mist floated above the water. (B) A loon called softly. (C) A speedboat roared past, blasting music.', steps: ['The main feeling is <i>peaceful</i> — quiet and calm.', 'Mist and a soft loon call are calm details.', 'A roaring speedboat breaks the mood, so it does not belong.'], answer: '<b>(C)</b>' },
        ],
        practice: [
            {
                id: 'which-sense', name: 'Which sense?', level: 1,
                directions: 'Which sense does each detail appeal to? Circle one.',
                gen(rng) {
                    const sense = rng.pick(SENSES);
                    const d = rng.pick(SENSE_BANK[sense]);
                    return {
                        q: `<i>${d}</i>`,
                        ans: LA.mc(null, sense, SENSES, { keepOrder: true, inline: true }),
                        hint: 'Would you notice this with your eyes, ears, nose, skin or tongue?',
                        sol: `<i>${capNote(d)}</i> is something you would ${{ Sight: 'see', Hearing: 'hear', Smell: 'smell', Touch: 'feel with your skin', Taste: 'taste' }[sense]} — ${sense.toLowerCase()}.`,
                    };
                },
            },
            {
                id: 'figure-type', name: 'Simile, metaphor or personification?', level: 1,
                directions: 'Read each sentence. Circle the kind of comparison it uses.',
                gen(rng) {
                    const kind = rng.pick(['Simile', 'Metaphor', 'Personification']);
                    const s = rng.pick(FIG[kind]);
                    return {
                        q: `<i>${s}</i>`,
                        ans: LA.mc(null, kind, ['Simile', 'Metaphor', 'Personification'], { keepOrder: true, inline: true }),
                        hint: 'Look for like or as (simile). Does it say one thing IS another (metaphor)? Is a thing doing something only people do (personification)?',
                        sol: { Simile: 'It compares two things using <b>like</b> or <b>as</b>, so it is a simile.', Metaphor: 'It says one thing <b>is</b> another, without like or as — a metaphor.', Personification: 'It gives a thing a <b>human</b> action or feeling — personification.' }[kind],
                    };
                },
            },
            {
                id: 'tell-show', name: 'Telling or showing?', level: 1,
                directions: 'Does the sentence TELL a feeling or SHOW details? Circle one.',
                gen(rng) {
                    const [tell, show] = rng.pick(TELL_SHOW);
                    const isShow = rng.bool();
                    return {
                        q: `<i>${isShow ? show : tell}</i>`,
                        ans: LA.mc(null, isShow ? 'Showing' : 'Telling', ['Telling', 'Showing'], { keepOrder: true, inline: true }),
                        hint: 'Could a camera and a microphone record it? Or does it just name a feeling like nice, fun, cold or happy?',
                        sol: isShow ? 'It gives details you could see, hear or feel, so it <b>shows</b>. A camera and a microphone could record them.' : `It just names a quality (<b>${tellWord(tell)}</b>), so it <b>tells</b>. A showing version: <i>${show}</i>`,
                        topic: 'ts:' + tell,
                    };
                },
            },
            {
                id: 'best-detail', name: 'Pick the most vivid detail', level: 2,
                directions: 'Circle the detail that best helps the reader picture the subject.',
                gen(rng) {
                    const [what, good, vague, off] = rng.pick(BEST_DETAIL);
                    return {
                        q: `Which detail best helps a reader picture <b>${what}</b>?`,
                        ans: LA.mc(rng, good, [vague, off]),
                        hint: 'Look for details you could see, hear, smell, touch or taste — not a fact or a word like "good" or "nice."',
                        sol: `This detail uses the senses to <b>show</b> ${what}. "${vague}" only tells, and "${off}" is a fact that does not help you picture it.`,
                    };
                },
            },
            {
                id: 'simile-fit', name: 'Finish the simile', level: 2,
                directions: 'Circle the comparison that makes sense.',
                gen(rng) {
                    const [frame, right, w1, w2] = rng.pick(SIMILE_FILL);
                    return {
                        q: frame.replace('___', LA.blank),
                        ans: LA.mc(rng, right, [w1, w2], { inline: true }),
                        hint: 'What quality is being compared (hardness, size, speed, sound…)? Which choice really has a lot of that quality?',
                        sol: `<b>${capNote(right)}</b> shares the quality being described. The other choices do not have that quality (some have the opposite), so the comparison would not make sense.`,
                    };
                },
            },
            {
                id: 'spatial-order', name: 'Put the details in spatial order', level: 2,
                directions: 'Write the letters in the order given (for example: top to bottom), separated by commas.',
                gen(rng) {
                    const [order, sents] = rng.pick(SCENES);
                    const perm = rng.shuffle([0, 1, 2, 3]);
                    const L = 'ABCD';
                    const ans = [0, 1, 2, 3].map(k => L[perm.indexOf(k)]);
                    return {
                        q: `Put these details in order from <b>${order}</b>.<br>${perm.map((k, j) => `<b>${L[j]}.</b> ${sents[k]}`).join('<br>')}`,
                        ans: LA.seq(ans),
                        hint: `Find the space words in each sentence (on top, below, next to, beyond, inside…). Which one is at the ${order.split(' to ')[0]}?`,
                        sol: `${ans.join(', ')}. The space words lead the reader from ${order.split(' to ')[0]} to ${order.split(' to ')[1]}.`,
                    };
                },
            },
            {
                id: 'topic-sentence', name: 'Choose the topic sentence', level: 2,
                directions: 'Read the detail sentences. Circle the best topic sentence for the paragraph.',
                gen(rng) {
                    const [subj, details, good, narrow, off] = rng.pick(TOPIC);
                    return {
                        q: `Details: <i>${details}</i>`,
                        ans: LA.mc(rng, good, [`I am going to describe ${subj}.`, narrow, off]),
                        hint: 'A strong topic sentence names what is described AND the main feeling that all the details prove.',
                        sol: 'The best topic sentence names the subject AND the main feeling all three details prove. "I am going to describe…" only announces, one choice covers just one detail, and one is off topic.',
                    };
                },
            },
            {
                id: 'odd-detail', name: 'Which detail does not fit?', level: 2,
                directions: 'Circle the detail that does NOT fit the description.',
                gen(rng) {
                    const [what, fits, odd] = rng.pick(ODD);
                    return {
                        q: `A writer is describing <b>${what}</b>. Which detail does NOT fit?`,
                        ans: LA.mc(rng, odd, rng.sample(fits, 3)),
                        hint: `What is the main feeling of ${what}? Find the detail that breaks that feeling.`,
                        sol: `This detail breaks the feeling of ${what}. The other details all build that same main feeling, and every detail in a description should.`,
                    };
                },
            },
            {
                id: 'figure-meaning', name: 'What does the comparison mean?', level: 2,
                directions: 'Circle what the writer really means.',
                gen(rng) {
                    const [s, mean, literal, opposite] = rng.pick(FIG_MEANING);
                    return {
                        q: `<i>${s}</i> What does the writer mean?`,
                        ans: LA.mc(rng, mean, [literal, opposite]),
                        hint: 'The words are not meant literally (exactly as written). What quality is the writer pointing to?',
                        sol: `Figurative language is not meant literally; it points to a quality. "${literal}" takes the words literally, and "${opposite}" says the opposite.`,
                    };
                },
            },
            {
                id: 'model-paragraph', name: 'Read a model description', level: 3, passage: true,
                directions: 'Read the description. Answer the questions about how the writer built it.',
                gen(rng) {
                    const m = rng.pick(MODELS);
                    const sents = m.text.match(/[^.!?]+[.!?]+(\s|$)/g).map(s => s.trim());
                    const passage = `<p>${sents.map((s, k) => `<sup><b>${k + 1}</b></sup>${s}`).join(' ')}</p>`;
                    const choices4 = [m.order, ...rng.sample(ORDERS.filter(o => o !== m.order), 3)];
                    const ordered = ORDERS.filter(o => choices4.includes(o));
                    return {
                        title: m.title, passage,
                        items: [
                            {
                                q: 'What is the main feeling (impression) of this description?',
                                ans: LA.mc(rng, m.mood[0], m.mood.slice(1)),
                                hint: 'Reread sentence 1, the topic sentence. Do the other details agree with it?',
                                sol: `Sentence 1 (the topic sentence) sets up the feeling, <b>${m.mood[0].toLowerCase()}</b>, and every detail after it proves it. The other choices do not match the details.`,
                            },
                            {
                                q: 'In what order does the writer describe the details?',
                                ans: LA.mc(null, m.order, ordered, { keepOrder: true }),
                                hint: 'Find the space words at the start of the sentences (on the left, below, farther, inside…).',
                                sol: `The space words move the reader's eyes <b>${m.order.toLowerCase()}</b>.`,
                            },
                            {
                                q: `Which detail appeals to the sense of <b>${m.sense[0]}</b>?`,
                                ans: LA.mc(rng, m.sense[1], m.sense[2]),
                                hint: { sight: 'Which detail would you notice with your eyes?', smell: 'Which detail would you notice with your nose?', hearing: 'Which detail would you notice with your ears?', touch: 'Which detail would you feel with your skin?', taste: 'Which detail would you notice with your tongue?' }[m.sense[0]],
                                sol: `That detail is about ${m.sense[0]}. The other choices appeal to different senses.`,
                            },
                            {
                                q: `Which words from the paragraph are a <b>${m.fig[0]}</b>?`,
                                ans: LA.mc(rng, m.fig[1], m.fig[2]),
                                hint: { simile: 'Look for a comparison with like or as.', metaphor: 'Look for words that say one thing IS another.', personification: 'Look for a thing doing something only a person could do.' }[m.fig[0]],
                                sol: `${{ simile: 'It compares two things using like or as.', metaphor: 'It says one thing IS another.', personification: 'It gives a thing a human action.' }[m.fig[0]]} The other choices describe things exactly as they are, with no comparison.`,
                            },
                            {
                                q: 'The paragraph needs a closing sentence. Which is best?',
                                ans: LA.mc(rng, m.close[0], m.close.slice(1)),
                                hint: 'A closing sentence wraps up the SAME subject and repeats the main feeling in a new way.',
                                sol: 'It wraps up the same subject and echoes the main feeling. The others are off topic or start a new subject.',
                            },
                        ],
                    };
                },
            },
            {
                id: 'show-rewrite', name: 'Show, don\'t tell', level: 3,
                directions: 'Rewrite each telling sentence so it SHOWS. Use details a camera and a microphone could record.',
                gen(rng) {
                    const [tell, show] = rng.pick(TELL_SHOW);
                    const w = tellWord(tell);
                    return {
                        q: `<i>${tell}</i>`,
                        topic: 'ts:' + tell,
                        ans: LA.open(show, [`Does not use the telling word "${w}"`, 'Gives at least two exact details', 'Uses at least one sense besides sight, or a strong action verb', 'Is a complete sentence with a capital and an end mark'], { lines: 2 }),
                        hint: 'Ask: what would I SEE, HEAR or FEEL that proves it? Write that instead.',
                        sol: `Many answers are possible. Instead of the word <i>${w}</i>, a showing sentence gives details that prove it. Compare yours with the sample and the checklist.`,
                    };
                },
            },
            {
                id: 'write-simile', name: 'Write your own simile', level: 3,
                directions: 'Write a simile (using like or as) that describes the subject.',
                gen(rng) {
                    const [what, sample] = rng.pick(WRITE_SIMILE);
                    return {
                        q: `Write a simile about <b>${what}</b>.`,
                        ans: LA.open(sample, ['Uses like or as', 'Compares two different kinds of things', 'The two things really share a quality (size, sound, speed, feel…)', 'Is fresh — not a worn-out phrase like "white as snow"'], { lines: 2 }),
                        hint: `First decide which quality of ${what} you want to show (loud? slow? soft?). Then think of something else that has a LOT of that quality.`,
                        sol: 'Many answers are possible. Check that you used like or as and that the comparison fits.',
                    };
                },
            },
            {
                id: 'describe', name: 'Writing task: a descriptive paragraph', level: 3,
                directions: 'Writing task. Fill in the senses chart and plan, then write a descriptive paragraph of 6–8 sentences.',
                gen(rng) {
                    const [prompt, sample, special] = rng.pick(PROMPTS);
                    return {
                        q: `Describe <b>${prompt}</b>.`,
                        ans: LA.open(sample, [
                            'Topic sentence names the subject and its main feeling',
                            ...(/senses/.test(special) ? [] : ['Details for at least three different senses']),
                            special,
                            'At least one simile, metaphor or personification',
                            'Shows instead of tells (no "nice," "good," or "fun")',
                            'Closing sentence repeats the main feeling in a new way',
                        ], { lines: 9, organizer: SENSE_ORG }),
                        hint: 'Decide the main feeling first. Then fill the senses chart and pick your order before you write.',
                        sol: 'Your paragraph will be different. Use the checklist to see what to add or change.',
                    };
                },
            },
        ],
        assignment: [['which-sense', 6], ['figure-type', 5], ['tell-show', 5],
            ['best-detail', 3], ['simile-fit', 4], ['spatial-order', 2], ['topic-sentence', 2], ['odd-detail', 3], ['figure-meaning', 3],
            ['model-paragraph', 1], ['show-rewrite', 3], ['write-simile', 2], ['describe', 2]],
    });
})();
