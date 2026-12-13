/* Writing · Step 10 · Explain & Inform: How-to, Reports & Summaries */
(function () {
    'use strict';
    const b = LA.b;
    const PROPER = /^(Wilbur|Orville|Earth|France|Frank|Saturn|Mount|I)\b/;
    const lc = s => (PROPER.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
    const LET = 'ABCDEFG';

    // ── How-to procedures. Every list is in a FORCED order: each step needs the one before it,
    //    so there is only one right answer when the steps are mixed up. ──
    const HOW = [
        { t: 'make a peanut butter and banana sandwich', steps: [`Take two slices of bread out of the bag.`, `Spread peanut butter on one slice of bread.`, `Lay banana slices on top of the peanut butter.`, `Put the second slice of bread on top of the bananas.`, `Cut the finished sandwich in half.`] },
        { t: 'plant a seed in a pot', steps: [`Fill a small pot with soil.`, `Poke a hole in the soil with your finger.`, `Drop the seed into the hole.`, `Cover the seed with soil.`, `Gently water the soil over the covered seed.`] },
        { t: 'brush your teeth', steps: [`Wet your toothbrush under the tap.`, `Squeeze a pea-sized dab of toothpaste onto the wet bristles.`, `Brush every tooth, front and back, for two minutes.`, `Spit out the foam.`, `Rinse your mouth and your toothbrush with water.`] },
        { t: 'fold a paper airplane', steps: [`Fold a sheet of paper in half the long way, then open it again.`, `Fold the two top corners down so they meet at the center crease.`, `Fold the new slanted edges to the center crease again.`, `Fold the whole plane in half along the first crease.`, `Fold each side down to make the wings.`] },
        { t: 'wash your hands', steps: [`Turn on the water and wet your hands.`, `Rub soap onto your wet hands.`, `Scrub your soapy hands for 20 seconds.`, `Rinse off all the soap.`, `Dry your clean hands with a towel.`] },
        { t: 'make lemonade', steps: [`Squeeze the juice from four lemons into a pitcher.`, `Pour four cups of cold water into the lemon juice.`, `Stir half a cup of sugar into the lemon water until it disappears.`, `Pour the finished lemonade into glasses of ice.`] },
        { t: 'make a bowl of cereal', steps: [`Get a clean bowl and a spoon.`, `Pour cereal into the bowl until it is half full.`, `Pour milk over the cereal.`, `Eat the cereal with your spoon.`, `Rinse the empty bowl in the sink.`] },
        { t: 'wrap a present', steps: [`Put the gift in a box and close the lid.`, `Set the box upside down on a sheet of wrapping paper.`, `Fold the paper over the box and tape it in place.`, `Fold the paper at each end into a point and tape it down.`, `Stick a bow on top of the wrapped box.`] },
        { t: 'make a paper chain', steps: [`Cut a sheet of paper into long strips.`, `Bend one strip into a loop and tape the ends together.`, `Slide a second strip through the first loop.`, `Tape the second strip into a loop, too.`, `Keep adding loops until the chain is as long as you want.`] },
        { t: 'make a fruit smoothie', steps: [`Peel a banana and break it into pieces.`, `Put the banana pieces, a cup of berries, and a cup of milk into the blender.`, `Press the lid onto the blender tightly.`, `Blend until the smoothie is smooth.`, `Pour the smoothie into a glass.`] },
        { t: 'give a dog a bath', steps: [`Fill the tub with a few inches of warm water.`, `Lift your dog into the tub.`, `Wet the dog's fur and rub in dog shampoo.`, `Rinse out all of the shampoo.`, `Lift your dog out and dry it with a big towel.`] },
        { t: 'build a snowman', steps: [`Roll a big snowball for the bottom.`, `Roll a medium snowball and lift it onto the big one.`, `Roll a small snowball and set it on top for the head.`, `Press two stones into the head for eyes.`] },
        { t: 'bake cookies from ready-made dough', steps: [`Scoop spoonfuls of cookie dough onto a baking sheet.`, `Ask an adult to put the baking sheet into the hot oven.`, `Bake the cookies for ten minutes.`, `Have the adult take the sheet out and let the cookies cool.`, `Move the cooled cookies onto a plate.`] },
        { t: 'make buttered toast', steps: [`Put a slice of bread into the toaster.`, `Push the lever down.`, `When the toast pops up, put it on a plate.`, `Spread butter on the warm toast.`] },
        { t: 'make microwave popcorn', steps: [`Put the popcorn bag in the microwave, right side up.`, `Close the door and set the timer for two minutes.`, `Stop the microwave when the pops are two seconds apart.`, `Carefully open the hot bag, pointing it away from your face.`, `Pour the popcorn into a bowl.`] },
        { t: 'make a pinecone bird feeder', steps: [`Spread peanut butter all over a pinecone.`, `Roll the sticky pinecone in birdseed.`, `Tie a string around the top of the seed-covered pinecone.`, `Hang the feeder from a tree branch by its string.`] },
        { t: 'make a baking-soda volcano', steps: [`Set an empty bottle on a tray.`, `Pour three spoons of baking soda into the bottle.`, `Add a squirt of dish soap and a few drops of red food coloring to the baking soda.`, `Pour vinegar into the bottle.`, `Step back and watch the foam bubble out.`] },
        { t: 'make a pizza', steps: [`Spread tomato sauce over the pizza dough.`, `Sprinkle cheese over the sauce.`, `Lay pepperoni slices on top of the cheese.`, `Ask an adult to bake the pizza until the cheese bubbles.`, `Let the baked pizza cool, then cut it into slices.`] },
        { t: 'check out a library book', steps: [`Find the book you want on the shelf.`, `Carry the book to the front desk.`, `Hand the librarian your library card.`, `Take the book and your card, and remember the due date.`] },
        { t: 'make juice ice pops', steps: [`Pour juice into the ice-pop molds.`, `Push a stick into each filled mold.`, `Set the molds in the freezer overnight.`, `Run warm water over the frozen molds for a few seconds.`, `Pull the ice pops out by their sticks.`] },
        { t: 'make a sock puppet', steps: [`Slide an old sock over your hand.`, `Push the toe of the sock in between your thumb and fingers to make a mouth.`, `Use a marker to draw two dots where the eyes should go.`, `Take off the sock and glue a button onto each dot.`, `Let the glue dry before you play.`] },
        { t: 'make hot cocoa', steps: [`Heat a mug of milk in the microwave for one minute.`, `Stir two spoonfuls of cocoa mix into the warm milk.`, `Drop a few marshmallows on top of the cocoa.`, `Wait until it is cool enough to sip.`] },
        { t: 'set up a small tent', steps: [`Spread the tent flat on the ground.`, `Slide the poles through the sleeves on the tent.`, `Bend the poles and push their ends into the corner rings so the tent stands up.`, `Push a stake through each corner loop into the ground.`] },
        { t: 'make a fruit salad', steps: [`Wash the fruit under cool water.`, `Cut the clean fruit into bite-size pieces.`, `Put all the pieces into a big bowl.`, `Squeeze lime juice over the fruit in the bowl.`, `Stir the fruit so the lime juice coats every piece.`] },
        { t: 'paint a picture', steps: [`Squeeze a little paint onto a paper plate.`, `Dip your brush into the paint on the plate.`, `Paint your picture on a sheet of thick paper.`, `Rinse your brush in a cup of water when you finish.`] },
        { t: 'make a bed', steps: [`Pull the bottom sheet tightly over the mattress.`, `Spread the top sheet over the bottom sheet.`, `Spread the blanket over the top sheet.`, `Fold the top edge of the sheet down over the blanket.`, `Set the pillow on top of the folded-down sheet.`] },
        { t: 'make a greeting card', steps: [`Fold a sheet of paper in half to make a card.`, `Write a message on the inside of the card.`, `Sign your name under the message.`, `Slide the card into an envelope.`] },
        { t: 'make an ice cream sundae', steps: [`Put two scoops of ice cream in a bowl.`, `Pour chocolate sauce over the ice cream.`, `Squirt whipped cream on top of the sauce.`, `Set a cherry on top of the whipped cream.`] },
        { t: 'wash a bike', steps: [`Spray the bike with the hose to rinse off loose dirt.`, `Scrub the wet bike with a soapy sponge.`, `Rinse all the soap off with the hose.`, `Dry the clean bike with an old towel.`] },
        { t: 'cut a paper snowflake', steps: [`Fold a square of paper in half to make a triangle.`, `Fold the triangle in half again.`, `Fold it in half one more time.`, `Cut small shapes out of the edges of the folded paper.`, `Unfold the paper carefully to see your snowflake.`] },
        { t: 'cook pasta', steps: [`Fill a big pot with water.`, `Have an adult heat the water until it boils.`, `Add the pasta to the boiling water.`, `Cook the pasta for ten minutes, stirring now and then.`, `Have the adult drain the cooked pasta in a colander.`] },
        { t: 'build a sand tower', steps: [`Fill a bucket with wet sand.`, `Pat the sand down hard with your hand.`, `Flip the full bucket upside down onto flat ground.`, `Lift the bucket straight up, slowly.`, `Decorate the sand tower with shells.`] },
        { t: 'make instant oatmeal', steps: [`Empty a packet of oatmeal into a bowl.`, `Pour half a cup of water over the oats.`, `Microwave the bowl for 90 seconds.`, `Stir the hot oatmeal and let it cool for a minute.`] },
        { t: 'make a paper bookmark', steps: [`Cut a strip of stiff paper about as long as your hand.`, `Punch a hole near the top of the strip.`, `Push a piece of yarn through the hole.`, `Tie the yarn in a knot so it stays in the hole.`] },
    ];
    const WORDS = n => n === 4 ? ['First', 'Next', 'Then', 'Finally'] : ['First', 'Next', 'Then', 'After that', 'Finally'];
    const howPara = (h, blankAt) => WORDS(h.steps.length).map((w, i) => (i === blankAt ? LA.blank : w) + ', ' + lc(h.steps[i])).join(' ');

    // ── Clear or vague? (the clear step is exact: what, how much, where, how long) ──
    const CLEAR = [
        ['making pancakes', `Pour one cup of milk into the bowl of flour.`, [`Put some stuff in it.`, `Add the milk thing.`]],
        ['planting a seed', `Push the seed one inch down into the soil.`, [`Put it in there.`, `Do the seed part.`]],
        ['washing a car', `Scrub the car from the roof down with a soapy sponge.`, [`Clean it off.`, `Get it all washed somehow.`]],
        ['making a sandwich', `Spread one spoonful of jam on the bread.`, [`Put on some of that.`, `Add the stuff you like.`]],
        ['feeding a goldfish', `Drop a small pinch of fish flakes onto the water.`, [`Give it food.`, `Feed it some.`]],
        ['brushing teeth', `Brush each tooth in small circles for two minutes.`, [`Brush for a while.`, `Do your teeth.`]],
        ['baking muffins', `Bake the muffins at 350°F for 20 minutes.`, [`Cook them until they are done.`, `Put them in the oven for a bit.`]],
        ['making a bird feeder', `Fill the cup halfway with sunflower seeds.`, [`Put seeds in.`, `Add a bunch of them.`]],
        ['washing your hands', `Scrub the backs of your hands and between your fingers for 20 seconds.`, [`Wash them good.`, `Rub them around.`]],
        ['making slime', `Stir two tablespoons of contact lens solution into the glue.`, [`Mix it with the other thing.`, `Add some of the stuff.`]],
        ['drawing a map', `Draw a compass rose in the top right corner of the map.`, [`Put the direction thing somewhere.`, `Draw it on there.`]],
        ['making a kite', `Tape the two sticks together in the shape of a plus sign.`, [`Stick them together.`, `Connect the parts.`]],
        ['caring for a plant', `Water the plant with one cup of water every Monday.`, [`Water it sometimes.`, `Give it water when you remember.`]],
        ['making a smoothie', `Blend the fruit and milk for 30 seconds on high.`, [`Blend it.`, `Turn it on for a while.`]],
        ['packing for a trip', `Put three shirts and three pairs of socks into your suitcase.`, [`Pack some clothes.`, `Put your things in.`]],
        ['making a card', `Write "Happy Birthday" in large letters on the front of the card.`, [`Write something on it.`, `Put the words on.`]],
        ['setting the table', `Place a fork on the left side of each plate.`, [`Put the forks out.`, `Do the forks.`]],
        ['making a paper hat', `Fold the top two corners down to the center line.`, [`Fold it.`, `Fold the corners some.`]],
        ['washing dishes', `Scrub each plate with a soapy sponge, then rinse it in warm water.`, [`Wash them.`, `Get them clean.`]],
        ['making a fort', `Drape a big blanket over the backs of two chairs.`, [`Put the blanket on things.`, `Set it up.`]],
        ['making hot cocoa', `Stir two spoonfuls of cocoa mix into one cup of warm milk.`, [`Add the mix.`, `Put some in.`]],
        ['building a tower', `Stack the largest blocks on the bottom row.`, [`Put the blocks up.`, `Build it.`]],
        ['making a sundae', `Pour two spoonfuls of chocolate sauce over the ice cream.`, [`Add the sauce.`, `Put some on top.`]],
        ['grooming a dog', `Brush the dog's back from head to tail with a soft brush.`, [`Brush it.`, `Do the fur.`]],
        ['making a collage', `Glue the magazine pictures onto the poster board.`, [`Put them on.`, `Attach the stuff.`]],
        ['cleaning your room', `Put all your dirty clothes into the laundry basket.`, [`Clean up.`, `Put things away.`]],
        ['playing a board game', `Roll the die and move your piece that many spaces.`, [`Take your turn.`, `Move.`]],
        ['making a salad', `Tear the lettuce into bite-size pieces and drop them in the bowl.`, [`Do the lettuce.`, `Get it ready.`]],
        ['sharpening a pencil', `Turn the pencil in the sharpener until the tip is pointed.`, [`Sharpen it.`, `Turn it some.`]],
        ['making a scarecrow', `Stuff the old shirt with straw until it is full.`, [`Fill it.`, `Put stuff inside.`]],
        ['filling a fish tank', `Pour room-temperature water into the tank until it is three-quarters full.`, [`Add water.`, `Fill it up.`]],
        ['making a pinwheel', `Push a pin through the four folded corners and into the eraser of a pencil.`, [`Attach it.`, `Pin it on.`]],
        ['dyeing eggs', `Lower each hard-boiled egg into the cup of dye with a spoon.`, [`Dip them.`, `Put them in the color.`]],
        ['making a scrapbook page', `Write the date and place under each photo.`, [`Label them.`, `Add some words.`]],
        ['cooking rice', `Pour two cups of water and one cup of rice into the pot.`, [`Add the rice and water.`, `Put stuff in the pot.`]],
        ['making a bracelet', `Slide twelve beads onto the string, then tie the ends together.`, [`Add beads.`, `Put them on and tie it.`]],
        ['making a paper airplane', `Fold the sheet of paper in half the long way, then open it flat again.`, [`Fold it some.`, `Do the first fold.`]],
        ['feeding a cat', `Pour half a cup of dry cat food into the cat's bowl.`, [`Give the cat some food.`, `Put the food in.`]],
        ['mailing a letter', `Stick a stamp in the top right corner of the envelope.`, [`Put the stamp on.`, `Add the stamp somewhere.`]],
        ['watering a garden', `Water each tomato plant at its base for ten seconds.`, [`Water the plants.`, `Give them a drink.`]],
        ['making a paper chain', `Bend a paper strip into a loop and tape the two ends together.`, [`Make a loop.`, `Tape it up.`]],
        ['tying a shoe', `Cross the two laces to make an X, tuck one lace under the other, and pull both ends tight.`, [`Tie the laces.`, `Do the first part of the knot.`]],
        ['making lemonade', `Stir half a cup of sugar into the pitcher of lemon juice and water.`, [`Add some sugar.`, `Put the sweet stuff in.`]],
        ['cleaning a whiteboard', `Wipe the board from top to bottom with a damp cloth.`, [`Clean it.`, `Wipe it off.`]],
        ['building a snowman', `Roll a snowball across the yard until it is as big as a beach ball.`, [`Make a big ball.`, `Roll it for a while.`]],
        ['charging a tablet', `Plug the small end of the charging cord into the bottom of the tablet.`, [`Plug it in.`, `Connect the cord.`]],
        ['making microwave popcorn', `Set the microwave timer for two minutes and press Start.`, [`Cook it.`, `Turn the microwave on for a while.`]],
        ['wrapping a present', `Cut a piece of wrapping paper big enough to cover the whole box.`, [`Cut some paper.`, `Get the paper ready.`]],
        ['making toast', `Put one slice of bread in the toaster and push the lever down.`, [`Toast it.`, `Put the bread in there.`]],
        ['returning a library book', `Drop the book into the return slot next to the front desk.`, [`Give it back.`, `Return it somewhere.`]],
        ['painting a fence', `Brush the paint on in long, smooth strokes from the top of each board to the bottom.`, [`Paint it.`, `Put the paint on.`]],
        ['planting a tree', `Dig a hole twice as wide as the tree's ball of roots.`, [`Dig a hole.`, `Make a spot for it.`]],
    ];

    // ── Report topics: topic sentence, three facts, wrong topic sentences, intruders, closing. ──
    const SETS = [
        { t: 'honeybees', ts: `Honeybees work together as a team in their hive.`, f: [`The queen bee's job is to lay eggs.`, `Worker bees gather nectar and pollen from flowers.`, `Some worker bees guard the entrance of the hive.`], broad: `Many insects live in groups.`, detail: `Worker bees carry pollen in tiny baskets on their back legs.`, opin: `Bees are the most amazing insects on Earth.`, off: `Ladybugs eat tiny insects called aphids.`, close: `Each bee has a job, and together they keep the hive running.` },
        { t: 'penguins', ts: `Penguins have special bodies for life in cold water.`, f: [`Thick layers of fat keep penguins warm.`, `Their short, stiff wings work like flippers for swimming.`, `Tightly packed feathers help keep cold water away from their skin.`], broad: `Many animals live near the ocean.`, detail: `Emperor penguins can dive deeper than 1,500 feet.`, opin: `Penguins are the cutest birds you will ever see.`, off: `Polar bears live near the North Pole.`, close: `Fat, flippers, and feathers make penguins well suited to icy seas.` },
        { t: 'volcanoes', ts: `A volcano is an opening in Earth's surface where melted rock comes out.`, f: [`Melted rock under the ground is called magma.`, `When magma flows out onto the surface, it is called lava.`, `Layers of cooled lava and ash can build a volcano into a tall mountain.`], broad: `Earth has many kinds of landforms.`, detail: `Lava can be hotter than 2,000 degrees Fahrenheit.`, opin: `Volcanoes are the scariest things in nature.`, off: `Earthquakes can make the ground shake.`, close: `Magma, lava, and ash all help shape these fiery mountains.` },
        { t: 'sloths', ts: `Sloths are slow-moving animals that live high in rain forest trees.`, f: [`Sloths spend most of their lives hanging upside down from branches.`, `They eat leaves, which give them very little energy.`, `Tiny green algae can grow in their fur and help them hide.`], broad: `Many animals live in rain forests.`, detail: `Sloths have long, curved claws.`, opin: `Sloths are the funniest animals in the jungle.`, off: `Jaguars are fast hunters in the rain forest.`, close: `Moving slowly and staying hidden help sloths survive in the treetops.` },
        { t: 'the moon', ts: `The moon is a rocky, airless world that travels around Earth.`, f: [`The moon circles Earth about once a month.`, `There is no air or liquid water on the moon's surface.`, `Space rocks that crashed into the moon left round holes called craters.`], broad: `Space is full of planets, moons, and stars.`, detail: `Astronauts first walked on the moon in 1969.`, opin: `The moon is the most beautiful thing in the night sky.`, off: `The sun is a star at the center of our solar system.`, close: `This cratered, airless world is Earth's closest neighbor in space.` },
        { t: 'dolphins', ts: `Dolphins are ocean mammals with some surprising skills.`, f: [`Dolphins breathe air through a blowhole on top of their heads.`, `They use clicking sounds to find food in dark water.`, `Dolphins live and hunt together in groups called pods.`], broad: `The ocean is home to many creatures.`, detail: `A baby dolphin is called a calf.`, opin: `Dolphins are the best animals to watch at the beach.`, off: `Sharks have several rows of sharp teeth.`, close: `Breathing air, using sound, and working in pods help dolphins live in the sea.` },
        { t: 'recycling', ts: `Recycling turns used materials into new products.`, f: [`Old newspapers can be made into new paper.`, `Plastic bottles can be turned into things like fleece jackets and park benches.`, `Aluminum cans can be recycled into new cans again and again.`], broad: `People throw away many things every day.`, detail: `In many towns, the recycling truck comes once a week.`, opin: `Recycling is the most important chore anyone can do.`, off: `Some people grow vegetables in their yards.`, close: `Paper, plastic, and metal can all get a second life through recycling.` },
        { t: 'hurricanes', ts: `Hurricanes are powerful storms that form over warm ocean water.`, f: [`Their winds spin around a calm center called the eye.`, `A storm becomes a hurricane when its winds reach 74 miles per hour.`, `Hurricanes can bring heavy rain and flooding to the coast.`], broad: `Weather changes from day to day.`, detail: `Each hurricane is given a name, like a person.`, opin: `Hurricanes are the worst kind of weather.`, off: `Snowstorms can close schools in the winter.`, close: `Fast winds, heavy rain, and a calm eye make hurricanes mighty storms.` },
        { t: 'the Wright brothers', ts: `The Wright brothers worked for years to build the first successful airplane.`, f: [`Wilbur and Orville Wright ran a bicycle shop in Dayton, Ohio.`, `They tested their ideas with kites and gliders for several years.`, `On December 17, 1903, Orville flew their airplane for 12 seconds.`], broad: `People have always wanted to fly.`, detail: `Wilbur Wright was born in 1867.`, opin: `The Wright brothers were the coolest inventors ever.`, off: `The hot-air balloon was invented in France.`, close: `Years of hard work helped the Wright brothers make the first airplane flight.` },
        { t: 'camels', ts: `Camels are well suited to life in the desert.`, f: [`Their humps store fat, which their bodies can use for energy.`, `Long eyelashes help keep blowing sand out of their eyes.`, `Wide, padded feet keep them from sinking into the sand.`], broad: `Deserts are very dry places.`, detail: `Some camels have one hump, and some have two.`, opin: `Camels are funny-looking animals.`, off: `Cactuses store water in their thick stems.`, close: `Humps, eyelashes, and wide feet make camels true desert animals.` },
        { t: 'butterflies', ts: `A butterfly goes through four stages as it grows.`, f: [`A tiny caterpillar hatches from an egg.`, `The caterpillar eats and grows, then forms a hard case called a chrysalis.`, `Inside the chrysalis, the caterpillar changes into an adult butterfly.`], broad: `Many insects change as they grow.`, detail: `Monarch caterpillars eat milkweed leaves.`, opin: `Butterflies are prettier than any other bug.`, off: `Bees make honey from nectar.`, close: `Egg, caterpillar, chrysalis, and adult are the four stages of a butterfly's life.` },
        { t: 'soccer', ts: `Soccer has a few simple rules.`, f: [`Except for throw-ins, players may not touch the ball with their hands or arms.`, `The goalkeeper may use hands, but only inside the penalty area.`, `A team scores a goal by getting the ball into the other team's net.`], broad: `People play many sports around the world.`, detail: `A professional soccer game lasts 90 minutes.`, opin: `Soccer is the most exciting sport in the world.`, off: `Basketball players dribble the ball with their hands.`, close: `Once you know these rules, you are ready to play soccer.` },
        { t: 'the water cycle', ts: `Water moves around Earth in a cycle that never ends.`, f: [`The sun heats water in oceans and lakes and turns it into water vapor.`, `The water vapor cools high in the sky and forms clouds.`, `Water falls back to Earth as rain or snow.`], broad: `Water is found all over Earth.`, detail: `Some clouds look like puffs of cotton.`, opin: `Rainy days are the most boring days.`, off: `Plants need sunlight to make food.`, close: `Evaporation, clouds, and rain keep water moving around and around.` },
        { t: 'the Statue of Liberty', ts: `The Statue of Liberty is a famous symbol of freedom in New York Harbor.`, f: [`The statue was a gift from France and was finished in 1886.`, `She holds a torch high in her right hand.`, `Visitors can climb stairs all the way up into her crown.`], broad: `The United States has many famous places.`, detail: `The statue's copper skin has turned green over time.`, opin: `The Statue of Liberty is the most beautiful statue in the world.`, off: `The Golden Gate Bridge is in San Francisco.`, close: `This gift from France still welcomes visitors to New York.` },
        { t: 'octopuses', ts: `Octopuses have clever ways to stay safe.`, f: [`An octopus can change its color to blend in with rocks.`, `It can squirt a cloud of dark ink to confuse an enemy.`, `Its soft body can squeeze into tiny cracks to hide.`], broad: `The sea has many strange animals.`, detail: `An octopus has eight arms.`, opin: `Octopuses are the weirdest animals in the ocean.`, off: `Crabs have hard shells.`, close: `Changing color, squirting ink, and squeezing into cracks keep octopuses safe.` },
        { t: 'fall leaves', ts: `Leaves change color in the fall for a reason.`, f: [`Leaves are green because of a chemical called chlorophyll.`, `In the fall, trees stop making chlorophyll as the days get shorter.`, `When the green fades, yellow and orange colors that were hidden show through.`], broad: `The seasons change during the year.`, detail: `Some maple leaves turn bright red.`, opin: `Fall is the best season of the year.`, off: `Pine trees have needles instead of flat leaves.`, close: `When the chlorophyll fades, the hidden colors of the leaves can finally be seen.` },
        { t: 'wolves', ts: `Wolves live and hunt in family groups called packs.`, f: [`A pack is usually made up of a mother, a father, and their young.`, `Pack members hunt together to catch large animals like deer.`, `Wolves howl to stay in touch with the rest of their pack.`], broad: `Many animals live in forests.`, detail: `Wolf pups are born in a den.`, opin: `Wolves are the most beautiful animals in the forest.`, off: `Foxes often hunt alone.`, close: `Living in a pack helps wolves hunt, talk, and raise their pups.` },
        { t: 'the pyramids of Egypt', ts: `The ancient Egyptians built giant pyramids.`, f: [`The pyramids were tombs for kings called pharaohs.`, `Workers moved huge stone blocks, some heavier than a car.`, `The Great Pyramid was the tallest building in the world for thousands of years.`], broad: `People have built many kinds of buildings.`, detail: `The Great Pyramid stands near the city of Cairo.`, opin: `Pyramids are the most interesting buildings to learn about.`, off: `The Romans built long, straight roads.`, close: `These giant stone tombs show how much the Egyptian builders could do.` },
        { t: 'sea turtles', ts: `Sea turtles are reptiles made for life in the ocean.`, f: [`They have flippers instead of feet.`, `They can hold their breath underwater for a long time.`, `Females come ashore only to lay their eggs in the sand.`], broad: `Reptiles live all over the world.`, detail: `Some sea turtles eat jellyfish.`, opin: `Sea turtles are the most graceful swimmers.`, off: `Lizards like to lie in the sun.`, close: `Flippers, long breaths, and sandy nests are all part of a sea turtle's ocean life.` },
        { t: 'the heart', ts: `Your heart is a strong muscle that pumps blood through your body.`, f: [`Your heart is about the size of your fist.`, `It beats about 100,000 times each day.`, `The blood it pumps carries oxygen to every part of your body.`], broad: `The human body has many parts.`, detail: `A doctor listens to your heart with a stethoscope.`, opin: `The heart is the coolest part of the body.`, off: `Your bones hold your body up.`, close: `Day and night, this fist-sized muscle keeps your blood moving.` },
        { t: 'owls', ts: `Owls are built to hunt at night.`, f: [`Their huge eyes help them see in dim light.`, `Their sharp hearing lets them find mice hidden under leaves or snow.`, `Soft edges on their feathers let them fly almost silently.`], broad: `Birds come in many shapes and sizes.`, detail: `A group of owls is called a parliament.`, opin: `Owls are the wisest birds.`, off: `Robins eat worms in the morning.`, close: `Big eyes, sharp ears, and silent wings make owls skilled night hunters.` },
        { t: 'chocolate', ts: `Chocolate begins as seeds on a cacao tree.`, f: [`Cacao trees grow in warm, rainy places near the equator.`, `Farmers pick the pods and take out the seeds, called cacao beans.`, `The beans are dried, roasted, and ground to make chocolate.`], broad: `People eat many kinds of sweets.`, detail: `Cacao pods can be yellow, orange, or red.`, opin: `Chocolate is the best treat there is.`, off: `Sugar comes from sugarcane or sugar beets.`, close: `It takes many steps to turn cacao seeds into a chocolate bar.` },
        { t: 'Antarctica', ts: `Antarctica is the coldest continent on Earth.`, f: [`Most of the land is covered by a thick sheet of ice.`, `No one lives there for good, but scientists stay for months at a time to do research.`, `Penguins and seals live along its icy coasts.`], broad: `Earth has seven continents.`, detail: `The South Pole is in Antarctica.`, opin: `Antarctica would be a terrible place for a vacation.`, off: `The Sahara is a huge desert in Africa.`, close: `Thick ice, few people, and hardy animals make Antarctica a land of cold.` },
        { t: 'giraffes', ts: `A giraffe's tall body helps it eat leaves that other animals cannot reach.`, f: [`A giraffe's neck can be about six feet long.`, `Giraffes have long, dark tongues that can wrap around branches and pull off leaves.`, `A tall giraffe can reach leaves about 18 feet above the ground.`], broad: `Africa is home to many large animals.`, detail: `A newborn giraffe is about six feet tall.`, opin: `Giraffes are the most graceful animals on the savanna.`, off: `Zebras have black and white stripes.`, close: `A long neck, a long tongue, and great height let giraffes eat from the treetops.` },
        { t: 'lightning', ts: `Lightning is a giant spark of electricity in the sky.`, f: [`Lightning forms when bits of ice bump together inside a storm cloud and build up an electric charge.`, `A lightning bolt is hotter than the surface of the sun.`, `Lightning heats the air so fast that the air bursts outward with the sound of thunder.`], broad: `Many kinds of weather happen on Earth.`, detail: `Lightning strikes somewhere on Earth many times every second.`, opin: `Lightning is the most exciting part of a storm.`, off: `Rainbows can appear after a rainstorm.`, close: `This hot, powerful spark lights up the sky and sets off the rumble of thunder.` },
        { t: 'frogs', ts: `A frog goes through big changes as it grows.`, f: [`A frog begins life as an egg in the water.`, `A tadpole hatches from the egg and breathes with gills, like a fish.`, `Over many weeks, the tadpole grows legs, loses its tail, and becomes a frog that breathes air.`], broad: `Many animals live in ponds.`, detail: `A clump of frog eggs is called frogspawn.`, opin: `Frogs are the cutest animals in the pond.`, off: `Ducks have webbed feet for paddling.`, close: `From egg to tadpole to frog, this animal changes almost completely.` },
        { t: 'beavers', ts: `Beavers are expert builders.`, f: [`Beavers cut down trees by gnawing through the trunks with their strong front teeth.`, `Beavers pile up branches, rocks, and mud to build dams across streams.`, `In the pond behind the dam, beavers build a home called a lodge with underwater entrances.`], broad: `Many animals build homes.`, detail: `A beaver's front teeth are orange.`, opin: `Beavers are the hardest-working animals in the forest.`, off: `Sea otters often float on their backs.`, close: `With strong teeth, sticks, and mud, beavers build dams and lodges.` },
        { t: 'cheetahs', ts: `Cheetahs are built for speed.`, f: [`A cheetah can sprint about 70 miles per hour for a short distance.`, `Its long, bendy spine lets it take huge strides.`, `Its long tail helps it balance and turn quickly while running.`], broad: `Many animals hunt for their food.`, detail: `Cheetahs have black spots on their fur.`, opin: `Cheetahs are the most beautiful big cats.`, off: `Lions live in groups called prides.`, close: `Strong legs, a bendy spine, and a balancing tail make the cheetah a speed champion.` },
        { t: 'the sun', ts: `The sun is a star that makes life on Earth possible.`, f: [`The sun gives plants the light they need to make food and grow.`, `Heat from the sun keeps Earth warm enough for living things.`, `The sun's heat turns water into vapor, which keeps the water cycle going.`], broad: `There are billions of stars in space.`, detail: `Light from the sun takes about eight minutes to reach Earth.`, opin: `Sunny days are the best days of the year.`, off: `The moon has many craters.`, close: `Without the sun's light and heat, nothing could live on our planet.` },
        { t: 'the Great Wall of China', ts: `The Great Wall of China is one of the largest things people have ever built.`, f: [`The Great Wall stretches for thousands of miles across northern China.`, `Builders added to it, on and off, for about 2,000 years.`, `Huge numbers of workers built it from stone, brick, and packed earth.`], broad: `People have built many famous structures.`, detail: `Some parts of the wall have towers where guards kept watch.`, opin: `The Great Wall is the most amazing place to visit.`, off: `Rome has an ancient stadium called the Colosseum.`, close: `Its great length and long history make the Great Wall a giant among buildings.` },
        { t: 'kangaroos', ts: `Kangaroos raise their babies in a special way.`, f: [`A newborn kangaroo, called a joey, is only about the size of a jelly bean.`, `Right after it is born, the joey crawls into a pouch on its mother's belly.`, `The joey stays safe in the pouch for months while it drinks milk and grows.`], broad: `Many animals take care of their young.`, detail: `An older joey sometimes pokes its head out of the pouch.`, opin: `Baby kangaroos are the cutest babies in the world.`, off: `Koalas sleep for most of the day.`, close: `A tiny joey grows big and strong inside its mother's pouch.` },
        { t: 'Saturn', ts: `Saturn is a giant planet famous for its rings.`, f: [`Saturn is the second-largest planet in our solar system.`, `Saturn's rings are made of billions of pieces of ice and rock.`, `Saturn is made mostly of gas, so it has no solid ground to stand on.`], broad: `Our solar system has eight planets.`, detail: `Saturn has more than 100 moons.`, opin: `Saturn is the prettiest planet.`, off: `Mars is called the Red Planet.`, close: `This huge ball of gas, circled by icy rings, is one of the wonders of our solar system.` },
        { t: 'cactuses', ts: `Cactuses have clever ways to survive in the desert.`, f: [`Cactuses store water in their thick, spongy stems.`, `Sharp spines protect cactuses from thirsty animals.`, `Many cactuses have wide, shallow roots that soak up rain quickly.`], broad: `Many plants grow in hot places.`, detail: `The saguaro cactus can grow taller than a house.`, opin: `Cactuses are the most interesting plants in the desert.`, off: `Camels can go for days without drinking water.`, close: `Thick stems, sharp spines, and wide roots help cactuses live where rain is rare.` },
        { t: 'Mount Everest', ts: `Mount Everest, the tallest mountain on Earth, is a very hard place to climb.`, f: [`The top of Mount Everest is more than 29,000 feet above sea level.`, `The air near the top has so little oxygen that most climbers carry tanks of it.`, `Fierce winds and freezing cold make the climb dangerous.`], broad: `There are mountains on every continent.`, detail: `Mount Everest sits on the border between Nepal and China.`, opin: `Climbing Everest is the bravest thing a person can do.`, off: `The Mississippi River flows into the Gulf of Mexico.`, close: `Great height, thin air, and harsh weather make Everest a true challenge.` },
        { t: 'the Olympic Games', ts: `The Olympic Games are a world sports festival with a very long history.`, f: [`The first Olympic Games were held in ancient Greece more than 2,700 years ago.`, `The modern Olympics began in Athens, Greece, in 1896.`, `Today, athletes from more than 200 countries compete in the Summer Olympics.`], broad: `People around the world enjoy sports.`, detail: `Winners of Olympic events receive gold medals.`, opin: `The Olympics are the most exciting event on TV.`, off: `The World Cup is a soccer tournament held every four years.`, close: `From ancient Greece to today, the Olympics have brought athletes together to compete.` },
        { t: 'bats', ts: `Bats are unusual flying mammals.`, f: [`A bat's wings are made of thin skin stretched over long finger bones.`, `Many bats find insects in the dark by listening for echoes.`, `Bats sleep during the day, often hanging upside down.`], broad: `There are many kinds of mammals.`, detail: `Some bats eat fruit.`, opin: `Bats are creepy.`, off: `Birds have feathers on their wings.`, close: `Skin wings, echoes, and upside-down naps make bats different from other mammals.` },
    ];
    const announce = s => `I am going to tell you about ${s.t}.`;
    const TRANS = ['First,', 'Also,', 'In addition,'];
    const reportSample = s => `${s.ts} ${s.f.map((x, i) => TRANS[i] + ' ' + lc(x)).join(' ')} ${s.close}`;

    // Extra opinions that could sneak into a report.
    const OPINIONS = [
        `Science class is more fun than math class.`, `Everyone should have a pet hamster.`, `Summer is the best time of year.`, `Tigers are more beautiful than lions.`,
        `Broccoli tastes terrible.`, `The school play was boring.`, `Pizza is the most delicious food ever invented.`, `Video games are a waste of time.`,
        `Sharks are scary.`, `Our town has the friendliest people in the state.`, `Spiders are disgusting.`, `Swimming is the easiest sport to learn.`,
        `The ocean is more exciting than the mountains.`, `Kids should not have homework on weekends.`, `Snakes make terrible pets.`, `Mars would be a wonderful place to live.`,
        `Cats are smarter than dogs.`, `Dinosaurs are the most interesting animals that ever lived.`, `Red is the prettiest color.`, `Playing outside is better than watching TV.`,
        `Every student should learn to play an instrument.`, `Elephants are gentle giants that deserve our love.`, `Rainy days are perfect for reading.`, `That museum is too crowded.`,
        `The library should stay open later.`, `Chess is the hardest game in the world.`, `Fireworks are the best part of a holiday.`, `Hamsters are adorable.`,
    ];
    const FACTS = SETS.flatMap(s => s.f.concat(s.detail)).filter(x => !/^(Their|They|It|Its|She|Inside|When|In the fall|On December|Pack|Workers|Farmers|The beans|The blood|The water vapor|Except|The goalkeeper|A team|Tightly|Long eyelashes|Wide|Tiny green|Soft edges|No one|Most of the land|Penguins and seals|The statue|Visitors|Females|Builders|Huge numbers|Over many weeks|Right after|The joey|In the pond|An older joey|Today|The air near|Fierce)\b/.test(x));
    const OPS = SETS.map(s => s.opin).concat(OPINIONS);
    const OPWORDS = /\b(best|worst|most|cutest|coolest|prettier|prettiest|scariest|funniest|funny-looking|weirdest|wisest|beautiful|terrible|boring|creepy|amazing|exciting|interesting|fun|delicious|disgusting|scary|smarter|easiest|hardest|wonderful|adorable|friendliest|graceful|bravest|should|better|too|perfect|gentle|waste|deserve)\b/i;

    // ── Sources for quote / paraphrase / summary. i = the sentence that is quoted or paraphrased. ──
    const SRC = [
        { a: 'Lena Park', s: [`Ants can carry objects many times heavier than their own bodies.`, `They work together to move food back to their nest.`, `Some ants even build bridges by holding on to each other.`], i: 0, para: `An ant is able to lift things that weigh much more than the ant itself.`, copy: `Ants can carry things many times heavier than their own bodies.`, wrong: `Ants are too small to carry anything heavier than a crumb.`, sum: `Ants are strong and work as a team.` },
        { a: 'Sam Okafor', s: [`A river starts as a small stream high in the mountains.`, `As more streams join it, the river grows wider.`, `Finally, it flows into a lake or an ocean.`], i: 1, para: `The river gets bigger when other streams flow into it.`, copy: `As more streams join it, the river becomes wider.`, wrong: `The river gets narrower as streams leave it.`, sum: `A river begins as a mountain stream, grows, and ends in a lake or ocean.` },
        { a: 'Ana Silva', s: [`Children need about nine to twelve hours of sleep each night.`, `Sleep helps the brain store what you learned during the day.`, `It also helps your body grow and heal.`], i: 0, para: `Kids should get somewhere between nine and twelve hours of rest every night.`, copy: `Children need about nine to twelve hours of sleep every night.`, wrong: `Children need only a few hours of sleep each night.`, sum: `Kids need lots of sleep because it helps their brains and bodies.` },
        { a: 'Ben Carter', s: [`Hummingbirds beat their wings so fast that they hum.`, `They can hover in one spot and even fly backward.`, `To get enough energy, they visit hundreds of flowers a day.`], i: 1, para: `A hummingbird is able to stay still in the air, and it can also fly in reverse.`, copy: `They can hover in one place and even fly backward.`, wrong: `Hummingbirds cannot stop in the air, so they fly in circles.`, sum: `Hummingbirds are fast, skillful fliers that need lots of flower nectar.` },
        { a: 'Rosa Diaz', s: [`A tornado is a spinning column of air that reaches from a cloud to the ground.`, `Most tornadoes last only a few minutes.`, `Their winds can be strong enough to lift cars.`], i: 1, para: `The majority of tornadoes are over in just a few minutes.`, copy: `Most tornadoes only last a few minutes.`, wrong: `Most tornadoes last for several days.`, sum: `Tornadoes are short, spinning storms with very strong winds.` },
        { a: 'Kai Nakamura', s: [`Some seeds travel far from the plant that made them.`, `Dandelion seeds float away on the wind like tiny parachutes.`, `Burrs hook onto animal fur and ride to new places.`], i: 1, para: `The wind carries dandelion seeds, which drift like little parachutes.`, copy: `Dandelion seeds float away on the wind like little parachutes.`, wrong: `Dandelion seeds hook onto animal fur to travel.`, sum: `Seeds move to new places in different ways, such as by wind or on animals.` },
        { a: 'Maya Brooks', s: [`Exercise makes your heart and muscles stronger.`, `Kids should be active for at least an hour every day.`, `Playing tag, riding a bike, and dancing all count.`], i: 1, para: `Every day, children ought to move and play for sixty minutes or more.`, copy: `Kids should be active for at least one hour every day.`, wrong: `Kids should exercise for one hour each week.`, sum: `Kids should exercise every day to build strong bodies, and playing counts.` },
        { a: 'Omar Haddad', s: [`A glacier is a huge, slow-moving river of ice.`, `It forms where more snow falls each winter than melts each summer.`, `Over many years, the snow is pressed into thick ice.`], i: 1, para: `Glaciers build up in places where the winter snow does not all melt away in the summer.`, copy: `It forms where more snow falls in winter than melts in summer.`, wrong: `Glaciers form in places where all the snow melts every summer.`, sum: `Glaciers are giant, slow rivers of ice made from snow that piles up for years.` },
        { a: 'Grace Kim', s: [`Sugar in food feeds germs that live in your mouth.`, `The germs make acid that can make holes in your teeth.`, `Brushing twice a day washes the germs away.`], i: 1, para: `Those germs produce an acid that is able to wear holes into teeth.`, copy: `The germs make an acid that can make holes in teeth.`, wrong: `The germs make your teeth harder and stronger.`, sum: `Sugar feeds mouth germs that hurt teeth, so brush twice a day.` },
        { a: 'Leo Martin', s: [`Sharks have lived in the oceans for more than 400 million years.`, `Their skeletons are made of cartilage, the same bendy material that is in your ears.`, `A shark may lose and replace thousands of teeth in its life.`], i: 1, para: `Instead of bone, a shark's skeleton is made of cartilage, the flexible stuff found in a person's ear.`, copy: `Their skeletons are made of cartilage, the same bendy stuff that is in your ears.`, wrong: `Sharks have hard bones just like people do.`, sum: `Sharks are ancient fish with bendy skeletons and teeth that keep growing back.` },
        { a: 'Nora Bell', s: [`Maple syrup comes from the sap of maple trees.`, `In early spring, farmers drill a small hole in each tree to collect the sap.`, `It takes about 40 gallons of sap to make one gallon of syrup.`], i: 2, para: `To make just one gallon of syrup, you need around forty gallons of sap.`, copy: `It takes about 40 gallons of sap to make a gallon of syrup.`, wrong: `One gallon of sap makes about 40 gallons of syrup.`, sum: `Maple syrup is made from lots of sap that farmers collect from maple trees in spring.` },
        { a: 'Theo Grant', s: [`Elephants use their trunks like a hand, a nose, and a hose.`, `They can pick up a peanut or pull down a branch.`, `They also suck up water and spray it into their mouths or over their backs.`], i: 0, para: `An elephant's trunk does the jobs of a hand, a nose, and a hose.`, copy: `Elephants use their trunks like a hand, a nose, and a water hose.`, wrong: `Elephants use their trunks only for smelling.`, sum: `An elephant's trunk can do many jobs, like grabbing things and spraying water.` },
        { a: 'Iris Chen', s: [`A rainbow appears when sunlight shines through raindrops.`, `Each drop bends the light and splits it into colors.`, `That is why you often see rainbows when the sun comes out during or after rain.`], i: 1, para: `Every raindrop bends the sunlight and separates it into different colors.`, copy: `Each drop bends the light and splits it into its colors.`, wrong: `Each raindrop adds paint-like colors to the light.`, sum: `Rainbows form when raindrops bend sunlight into colors.` },
        { a: 'Paul Rivera', s: [`A helmet protects your head if you fall off your bike.`, `It should fit snugly and sit level on your head.`, `Always buckle the strap before you ride.`], i: 1, para: `Your helmet needs to be snug and straight, not tipped back or to the side.`, copy: `It should fit snugly and sit level on top of your head.`, wrong: `A helmet should be loose so it can slide around.`, sum: `To protect your head, wear a helmet that fits well and is buckled.` },
        { a: 'Zara Ali', s: [`Spiders are not insects.`, `Insects have six legs, but spiders have eight.`, `Spiders also have only two main body parts, while insects have three.`], i: 1, para: `A spider has eight legs, while an insect has only six.`, copy: `Insects have six legs, but spiders have eight legs.`, wrong: `Spiders and insects both have six legs.`, sum: `Spiders are not insects because their legs and body parts are different.` },
        { a: 'Ella Moore', s: [`Clouds are made of tiny drops of water or bits of ice.`, `When the drops join together and grow heavy, they fall as rain.`, `Very cold clouds can drop snow instead.`], i: 1, para: `Once the droplets combine and get too heavy, they come down as rain.`, copy: `When the drops join together and get heavy, they fall as rain.`, wrong: `When the drops get lighter, they float up and become rain.`, sum: `Clouds are made of water or ice that can fall as rain or snow.` },
        { a: 'Victor Lee', s: [`Polar bears live on the sea ice of the Arctic.`, `Their white fur helps them blend in with the snow.`, `Under the fur, their skin is black, which helps soak up the sun's heat.`], i: 2, para: `Beneath their fur, polar bears have dark skin that takes in warmth from sunlight.`, copy: `Under their fur, their skin is black, which helps soak up heat from the sun.`, wrong: `Polar bears have white skin that keeps them cool.`, sum: `Polar bears are built for the icy Arctic, with white fur and black skin.` },
        { a: 'Mina Shah', s: [`Yeast is a tiny living thing used to make bread.`, `When yeast eats sugar, it gives off a gas.`, `Bubbles of this gas make the dough rise and become soft and fluffy.`], i: 2, para: `The dough puffs up and gets light because the gas forms bubbles inside it.`, copy: `Bubbles of the gas make the dough rise and get soft and fluffy.`, wrong: `The gas makes the dough shrink and turn hard.`, sum: `Yeast makes a gas that helps bread dough rise.` },
        { a: 'Jon Price', s: [`Earth spins like a top.`, `It takes 24 hours to turn all the way around once.`, `When your side of Earth faces the sun, it is daytime, and when it faces away, it is night.`], i: 1, para: `Earth needs a full day, or 24 hours, to spin around one time.`, copy: `It takes 24 hours for it to turn all the way around once.`, wrong: `Earth takes a whole year to spin around once.`, sum: `Earth's spinning causes day and night.` },
        { a: 'Lucy Adams', s: [`Before a hike, check the weather.`, `Pack water, a snack, and a map.`, `Tell an adult where you are going and when you will be back.`], i: 2, para: `Let a grown-up know your plan and the time you expect to return.`, copy: `Tell an adult where you are going and when you'll be back.`, wrong: `Do not tell anyone where you are going.`, sum: `Plan ahead and tell an adult your plans before you go hiking.` },
        { a: 'Diego Flores', s: [`Earthworms are helpful to gardens.`, `As they tunnel, they loosen the soil so air and water can reach plant roots.`, `Their waste, called castings, adds food for plants to the soil.`], i: 1, para: `The tunnels worms dig make the soil looser, so air and water can get down to the roots.`, copy: `As they dig tunnels, they loosen the soil so air and water can reach plant roots.`, wrong: `Worm tunnels pack the soil down hard so water cannot reach the roots.`, sum: `Earthworms help gardens by loosening the soil and adding plant food.` },
        { a: 'Hana Ito', s: [`Giant pandas live in the mountain forests of China.`, `Bamboo makes up almost all of their diet.`, `A panda may spend 12 hours or more a day eating.`], i: 2, para: `A panda can eat for half the day or even longer.`, copy: `A panda can spend 12 hours or more each day eating.`, wrong: `Pandas eat for only a few minutes each day.`, sum: `Giant pandas live in China and spend much of the day eating bamboo.` },
        { a: 'Ruth Evans', s: [`Lighthouses help ships find their way at night.`, `A bright lamp at the top sends out flashes of light.`, `Each lighthouse has its own pattern of flashes, so sailors can tell which one they are seeing.`], i: 2, para: `Since every lighthouse flashes in a different pattern, sailors can figure out which lighthouse it is.`, copy: `Each lighthouse has its own pattern of flashes, so sailors can tell which one they see.`, wrong: `All lighthouses flash in the same pattern so sailors never get confused.`, sum: `Lighthouses guide ships at night, and each one has its own flashing pattern.` },
        { a: 'Owen Clark', s: [`A fossil is the remains or trace of a living thing from long ago.`, `Most fossils form when a plant or animal is buried in mud or sand.`, `Over millions of years, the mud hardens into rock around it.`], i: 1, para: `Most fossils begin when mud or sand covers a dead plant or animal.`, copy: `Most fossils form when a plant or an animal gets buried in mud or sand.`, wrong: `Most fossils form when a living thing is left out in the sun.`, sum: `Fossils are the remains of ancient living things, usually kept in rock.` },
        { a: 'Ava Turner', s: [`Camels can go for days without drinking water.`, `When they do find water, they can drink about 30 gallons in a few minutes.`, `Their humps store fat, not water.`], i: 1, para: `A thirsty camel is able to gulp down roughly thirty gallons of water very quickly.`, copy: `When they find water, they can drink about 30 gallons in just a few minutes.`, wrong: `Camels can drink only a small cup of water at a time.`, sum: `Camels can go a long time without water and drink a lot when they find it.` },
        { a: 'Felix Wong', s: [`Owls cannot move their eyes the way people can.`, `Instead, an owl turns its whole head to look around.`, `Some owls can turn their heads almost all the way around to see behind them.`], i: 1, para: `To look in a different direction, an owl moves its entire head rather than its eyes.`, copy: `Instead, an owl turns its entire head to look around.`, wrong: `An owl rolls its eyes around to look behind it.`, sum: `Owls turn their heads, not their eyes, to see what is around them.` },
        { a: 'Priya Nair', s: [`Honey almost never spoils.`, `Its thick texture and low amount of water make it hard for germs to grow in it.`, `Scientists have found honey in ancient Egyptian tombs that still had not gone bad.`], i: 0, para: `Honey stays good to eat for an extremely long time.`, copy: `Honey almost never goes bad.`, wrong: `Honey spoils faster than most other foods.`, sum: `Honey lasts a very long time because germs have trouble growing in it.` },
        { a: 'Marcus Hill', s: [`The Pacific is the largest ocean on Earth.`, `It covers about one-third of the planet's surface.`, `All of Earth's land could fit inside it with room to spare.`], i: 1, para: `Roughly a third of Earth's surface lies under this ocean.`, copy: `It covers about one-third of Earth's surface.`, wrong: `It covers only a tiny part of the planet's surface.`, sum: `The Pacific is by far the biggest ocean on Earth.` },
        { a: 'Sofia Reyes', s: [`Your skin is the largest organ of your body.`, `It keeps germs out and holds water in.`, `It also helps control your body temperature by sweating when you are hot.`], i: 2, para: `When you get hot, your skin makes sweat, which keeps your body from getting too warm.`, copy: `It also helps control your body's temperature by sweating when you get hot.`, wrong: `Your skin makes you even warmer by sweating when you are hot.`, sum: `Your skin is a big organ that protects your body and helps keep it at the right temperature.` },
        { a: 'Daniel Ortiz', s: [`Venus is the hottest planet in our solar system.`, `It is even hotter than Mercury, which is closer to the sun.`, `Thick clouds around Venus trap the sun's heat like a blanket.`], i: 2, para: `A heavy layer of clouds holds the heat in, the way a blanket keeps you warm.`, copy: `Thick clouds around Venus trap the sun's heat like a quilt.`, wrong: `Thin clouds around Venus let the sun's heat escape into space.`, sum: `Venus is the hottest planet because its thick clouds trap heat.` },
        { a: 'Amara Osei', s: [`Koalas eat almost nothing but eucalyptus leaves.`, `These leaves give them very little energy, so koalas sleep up to 20 hours a day.`, `Sleeping so much helps them save energy.`], i: 0, para: `Nearly all of a koala's food comes from the leaves of eucalyptus trees.`, copy: `Koalas eat almost nothing except eucalyptus leaves.`, wrong: `Koalas eat many kinds of leaves, fruits, and insects.`, sum: `Koalas eat low-energy leaves, so they sleep most of the day to save energy.` },
        { a: 'Henry Walsh', s: [`Bicycles were invented about 200 years ago.`, `The first ones had no pedals, so riders pushed along the ground with their feet.`, `Later, inventors added pedals, chains, and rubber tires.`], i: 1, para: `Early bikes lacked pedals, so people moved them forward by kicking against the ground.`, copy: `The first bikes had no pedals, so riders pushed along the ground with their feet.`, wrong: `The first bicycles had pedals but no wheels.`, sum: `Bicycles have changed a lot since they were invented, from pushing with your feet to pedals and chains.` },
        { a: 'Lily Nguyen', s: [`Bamboo is one of the fastest-growing plants in the world.`, `Some kinds can grow almost three feet in a single day.`, `Even though it can be as tall as a tree, bamboo is actually a kind of grass.`], i: 2, para: `Bamboo may reach the height of a tree, but it really belongs to the grass family.`, copy: `Even though it can be as tall as a tree, bamboo is really a kind of grass.`, wrong: `Bamboo is a kind of tree, not a grass.`, sum: `Bamboo is a fast-growing grass that can grow as tall as a tree.` },
        { a: 'Carlos Mendez', s: [`The Sahara is the largest hot desert in the world.`, `It is almost as big as the whole United States.`, `Only a small part of it is covered by sand dunes, and much of it is rock and gravel.`], i: 1, para: `The Sahara is nearly the same size as all of the United States.`, copy: `It is almost as large as the whole United States.`, wrong: `It is about as big as one small state.`, sum: `The Sahara is a huge hot desert, and much of it is rock, not sand.` },
        { a: 'Julia Rossi', s: [`Squirrels bury nuts in the fall to eat during the winter.`, `They do not find all of the nuts they hide.`, `Some of the forgotten nuts grow into new trees.`], i: 2, para: `A few of the nuts the squirrels never dig up sprout and become young trees.`, copy: `Some of the forgotten nuts grow into brand-new trees.`, wrong: `Squirrels plant nuts on purpose to grow new trees.`, sum: `Squirrels bury nuts for winter, and the ones they forget can become trees.` },
        { a: 'Ethan Brooks', s: [`Your bones are alive and growing.`, `A baby is born with about 300 bones.`, `As the baby grows, some bones join together, so an adult has 206.`], i: 1, para: `When babies are born, they have around three hundred bones in their bodies.`, copy: `A baby is born with around 300 bones.`, wrong: `A baby is born with fewer bones than an adult.`, sum: `Babies have more bones than adults because some bones join together as they grow.` },
    ];
    const srcHTML = x => `<i>${x.s.join(' ')}</i> (by ${x.a})`;

    // ── Reliable sources ──
    const RTOPICS = [
        ['sharks', 'an aquarium'], ['volcanoes', 'a science museum'], ['the planet Mars', 'a space agency'], ['tornadoes', 'the national weather service'],
        ['elephants', 'a zoo'], ['the Civil War', 'a history museum'], ['healthy eating', `a children's hospital`], ['dinosaurs', 'a natural history museum'],
        ['bald eagles', 'a wildlife refuge'], ['the human heart', `a children's hospital`], ['coral reefs', 'an aquarium'], ['earthquakes', 'a geology museum'],
        ['ancient Egypt', 'a history museum'], ['honeybees', `a university's bee research lab`], ['the solar system', 'a planetarium'], ['rain forests', 'a botanical garden'],
        ['penguins', 'a zoo'], ['hurricanes', 'the national weather service'], ['Abraham Lincoln', 'a presidential library'], ['the Moon landing', 'a space agency'],
        ['frogs', 'a nature center'], ['recycling', `the city's recycling office`], ['wolves', 'a national park'], ['the Grand Canyon', 'a national park'],
    ];
    const goodSrc = (t, ex) => [`a nonfiction library book about ${t}`, `an encyclopedia article about ${t}`, `the website of ${ex}`];
    const badSrc = t => [`a comment about ${t} posted online with no name`, `a cartoon show that has ${t} in it`, `a guess from a friend who has never studied ${t}`, `an ad from a toy company`, `a made-up story about ${t}`];

    // ── Summary passages ──
    const PASS = [
        {
            title: 'The Monarchs’ Long Trip', kind: 'nf',
            p: [`Every fall, millions of monarch butterflies in the eastern United States and Canada begin an amazing journey. They fly south, some as far as 3,000 miles, to the mountain forests of central Mexico.`,
                `The monarchs travel because they cannot survive freezing winters. In Mexico, they crowd together on fir trees, sometimes so thickly that the branches bend. The cool mountain air lets them rest without using much energy.`,
                `In spring, the butterflies head north again. Along the way, they lay eggs on milkweed plants. It takes several generations of butterflies to finish the trip back, so the monarchs that return north are the great-grandchildren of the ones that left.`],
            main: [`Monarch butterflies make a long trip south each fall and return north over several generations in spring.`, [`Monarchs lay their eggs on milkweed plants.`, `Many animals move from place to place during the year.`]],
            sum: [`Every fall, monarch butterflies fly up to 3,000 miles to Mexico to escape the cold. In spring they head north, and it takes several generations to finish the trip.`,
                [`Every fall, millions of monarch butterflies in the eastern United States and Canada begin an amazing journey. They fly south, some as far as 3,000 miles, to the mountain forests of central Mexico.`,
                    `Monarchs fly to Mexico. They crowd on fir trees so thickly that branches bend. The air is cool. They lay eggs on milkweed. The great-grandchildren come back.`,
                    `Monarch butterflies are the prettiest insects, and they fly to Mexico every summer to find milkweed.`]],
            tiny: [`The branches sometimes bend under the butterflies.`, [`Monarchs fly south to Mexico in the fall.`, `Several generations are needed to fly back north.`]],
            sample: `Each fall, millions of monarch butterflies fly as far as 3,000 miles to the mountains of Mexico because they cannot survive freezing winters. They rest there until spring. Then they head north, laying eggs along the way, so it takes several generations to finish the trip home.`,
        },
        {
            title: 'The Popsicle Accident', kind: 'nf',
            p: [`Some inventions happen by accident. One cold night in 1905, an eleven-year-old boy named Frank Epperson mixed powdered soda with water on his back porch. He left the cup outside with the wooden stirring stick still in it.`,
                `The next morning, Frank found that the drink had frozen solid around the stick. He pulled it out and licked it. He had made a frozen treat on a stick!`,
                `Years later, as a grown man, Frank began selling his frozen treats. He first called them "Epsicles," but his children called them "Pops' sicles." That name stuck, and today people around the world enjoy Popsicles on hot days.`],
            main: [`An eleven-year-old boy invented the Popsicle by accident and later sold it as a grown-up.`, [`Frank Epperson used a wooden stirring stick.`, `People like cold treats in the summer.`]],
            sum: [`In 1905, eleven-year-old Frank Epperson left a drink outside with a stick in it, and it froze overnight. Years later he sold the treats, which became known as Popsicles.`,
                [`Some inventions happen by accident. One cold night in 1905, an eleven-year-old boy named Frank Epperson mixed powdered soda with water on his back porch.`,
                    `Frank mixed soda powder and water. It was on the porch. It was cold. There was a wooden stick. In the morning it was frozen. He licked it. Later he called them Epsicles. His kids said Pops' sicles.`,
                    `Frank Epperson was the smartest kid ever, and he invented ice cream in 1905.`]],
            tiny: [`Frank's first name for the treat was "Epsicles."`, [`The drink froze overnight around the stick.`, `Frank later sold the frozen treats.`]],
            sample: `In 1905, an eleven-year-old named Frank Epperson left a cup of soda water outside with a stick in it, and it froze overnight into a treat on a stick. Years later, he began selling the treats, and they became known as Popsicles.`,
        },
        {
            title: 'Winter Sleepers', kind: 'nf',
            p: [`When winter comes, food is hard to find. Some animals solve this problem by hibernating. Hibernation is much deeper than ordinary sleep.`,
                `A hibernating animal's body slows way down. Its heart beats slowly, it breathes only a few times a minute, and its body temperature drops. A woodchuck's heart, for example, may slow from about 80 beats a minute to only 5.`,
                `Before winter, hibernators eat as much as they can. They live off the fat stored in their bodies until spring. Woodchucks, some bats, and many ground squirrels are true hibernators. Bears sleep through much of the winter too, but they wake more easily.`],
            main: [`Some animals survive winter by hibernating, which slows their bodies down so they can live on stored fat.`, [`A woodchuck's heart can slow to 5 beats a minute.`, `Winter is the coldest season of the year.`]],
            sum: [`Some animals hibernate to survive winters with little food. Their heartbeat, breathing, and temperature drop, and they live on fat they stored up in the fall.`,
                [`When winter comes, food is hard to find. Some animals solve this problem by hibernating. Hibernation is much deeper than ordinary sleep.`,
                    `Winter has no food. Animals hibernate. Hearts beat slowly. They breathe a few times a minute. A woodchuck's heart goes from 80 to 5. They eat a lot. Bats and squirrels do it. Bears wake up easily.`,
                    `Hibernating is boring, and all animals do it because they are lazy in winter.`]],
            tiny: [`A woodchuck's heart may slow from about 80 beats a minute to 5.`, [`Hibernators live off stored fat.`, `Hibernation helps animals survive when food is scarce.`]],
            sample: `Some animals hibernate to survive winter, when food is hard to find. During hibernation, their heartbeat, breathing, and body temperature drop way down. They eat a lot before winter and live on their stored fat until spring.`,
        },
        {
            title: 'Living in Space', kind: 'nf',
            p: [`High above Earth, astronauts live and work on the International Space Station. The station circles the planet about every 90 minutes, so the crew sees about sixteen sunrises every day.`,
                `Daily life in space is different. Everything floats, so astronauts strap themselves into sleeping bags attached to the wall. Drinks come in pouches with straws, because a cup of water would float away in blobs.`,
                `Astronauts must also exercise about two hours every day. Without gravity pulling on them, their muscles and bones would grow weak. They run on a treadmill while wearing straps that hold them down.`],
            main: [`Life on the International Space Station is different because there is almost no gravity.`, [`Astronauts drink from pouches with straws.`, `Space is very far away from Earth.`]],
            sum: [`Astronauts on the space station live where everything floats, so they sleep in strapped-down bags and drink from pouches. They also exercise every day to keep their muscles and bones strong.`,
                [`High above Earth, astronauts live and work on the International Space Station. The station circles the planet about every 90 minutes, so the crew sees about sixteen sunrises every day.`,
                    `The station goes around every 90 minutes. There are sixteen sunrises. Sleeping bags are on the wall. Drinks have straws. Water floats in blobs. They run on a treadmill with straps. They exercise two hours.`,
                    `Living in space would be the most fun job ever, because astronauts get to float around and play all day.`]],
            tiny: [`The crew sees about sixteen sunrises every day.`, [`Things float on the space station.`, `Astronauts must exercise to stay strong.`]],
            sample: `On the International Space Station, everything floats, so astronauts sleep in bags strapped to the wall and drink from pouches. They also exercise about two hours a day so their muscles and bones do not grow weak.`,
        },
        {
            title: 'Cities Under the Sea', kind: 'nf',
            p: [`Coral reefs look like colorful rocks, but they are built by tiny animals called coral polyps. Each polyp makes a hard skeleton around its soft body. Over hundreds of years, millions of these skeletons pile up into a reef.`,
                `Reefs are sometimes called the cities of the sea. They cover only a small part of the ocean floor, yet about one out of every four ocean species lives on or near them. Fish, turtles, sea stars, and eels all find food and shelter there.`,
                `Today, many reefs are in danger. When ocean water gets too warm, corals can turn white and may die. Scientists are working to protect reefs and even to grow new coral.`],
            main: [`Coral reefs are built by tiny animals, are home to many sea creatures, and need protecting.`, [`Eels live on coral reefs.`, `The ocean covers most of Earth.`]],
            sum: [`Coral reefs are built over hundreds of years by tiny animals called polyps. About a quarter of all ocean species live there, but warming water puts many reefs in danger.`,
                [`Coral reefs look like colorful rocks, but they are built by tiny animals called coral polyps. Each polyp makes a hard skeleton around its soft body.`,
                    `Polyps make skeletons. They pile up. Reefs are cities. Fish, turtles, sea stars, and eels live there. Water gets warm. Corals turn white. Scientists grow coral.`,
                    `Coral reefs are just colorful rocks, and they are the most beautiful places on Earth.`]],
            tiny: [`Eels and sea stars are two of the animals found on reefs.`, [`Reefs are built by tiny coral polyps.`, `Warm water puts reefs in danger.`]],
            sample: `Coral reefs are built over hundreds of years from the skeletons of tiny animals called coral polyps. About one out of four ocean species lives on or near reefs. Today warm water is harming many reefs, so scientists are working to protect them.`,
        },
        {
            title: 'The Missing Library Book', kind: 'f',
            p: [`Jada had one day left to return <i>The Secret of Cedar Hill</i> to the library, and she could not find it anywhere. She looked under her bed, in her backpack, and even in the freezer, where her little brother once hid her shoes.`,
                `"Did you take my library book?" she asked Marcus. He shook his head, but he was giggling.`,
                `Jada decided to think like a detective. Marcus loved building forts. She checked the blanket fort in the living room, and there, holding up the roof, was her book, right between two encyclopedias.`,
                `Jada returned the book on time. Then she helped Marcus build a new roof out of cardboard instead.`],
            main: [`Jada searches for her missing library book, figures out where her brother used it, and returns it on time.`, [`Marcus giggled when Jada asked about the book.`, `Libraries let people borrow books.`]],
            sum: [`Jada needed to return a library book but could not find it. She thought like a detective and found it holding up her brother's blanket fort, so she returned it on time.`,
                [`Jada had one day left to return The Secret of Cedar Hill to the library, and she could not find it anywhere.`,
                    `Jada looked under her bed. She looked in her backpack. She looked in the freezer. Marcus giggled. She checked the fort. The book was between two encyclopedias. She made a cardboard roof.`,
                    `Jada's brother Marcus is the worst brother ever, and he stole her book on purpose and hid it in the freezer.`]],
            tiny: [`The book was between two encyclopedias.`, [`Jada could not find her library book.`, `Jada found the book in her brother's fort.`]],
            sample: `Somebody: Jada. Wanted: to return her library book on time. But: she couldn't find it. So: she thought like a detective and checked her brother's blanket fort. Then: she found the book holding up the roof and returned it on time.`,
        },
        {
            title: 'The New Goalie', kind: 'f',
            p: [`Mateo had always played forward, so when Coach Reyes asked him to be goalie for the big game, his stomach did a flip. "I've never stopped a real shot," he said.`,
                `All week, Mateo practiced. His older sister kicked ball after ball at him in the backyard. At first, most of them zoomed past him. By Friday, he was diving and catching more than he missed.`,
                `In the game, the other team took a hard shot in the last minute. Mateo leaped to his left and knocked the ball away. His team won 2 to 1, and his teammates lifted him onto their shoulders.`],
            main: [`Mateo is nervous about playing goalie, practices all week, and makes a big save to help his team win.`, [`Mateo's sister kicked balls at him in the backyard.`, `Soccer is a popular sport.`]],
            sum: [`Mateo was nervous when his coach asked him to play goalie. He practiced all week with his sister, and in the game he made a last-minute save that helped his team win.`,
                [`Mateo had always played forward, so when Coach Reyes asked him to be goalie for the big game, his stomach did a flip.`,
                    `Mateo played forward. His stomach flipped. His sister kicked balls. They zoomed past. On Friday he caught more. He leaped to his left. The score was 2 to 1. They lifted him up.`,
                    `Mateo was the best goalie in the whole league, and he was never nervous about anything.`]],
            tiny: [`The final score was 2 to 1.`, [`Mateo was nervous about being goalie.`, `Mateo practiced all week.`]],
            sample: `Somebody: Mateo. Wanted: to do well as goalie in the big game. But: he had never played goalie and was nervous. So: he practiced all week with his sister. Then: he made a last-minute save, and his team won.`,
        },
        {
            title: 'Grandpa’s Tomatoes', kind: 'f',
            p: [`Every summer, Grandpa Lee grew the biggest tomatoes on Willow Street. This year, Lin wanted to grow her own. Grandpa gave her a tiny plant in a pot.`,
                `Lin watered it every single day, sometimes twice. But instead of growing, the plant's leaves turned yellow and droopy. "I'm taking such good care of it!" Lin cried.`,
                `Grandpa poked his finger into the soggy soil. "Plants need water," he said, "but too much can drown their roots." Lin let the soil dry out a little between waterings.`,
                `By August, her plant was covered in bright red tomatoes. Lin proudly sliced one for Grandpa's sandwich.`],
            main: [`Lin learns that her tomato plant was getting too much water, fixes the problem, and grows tomatoes.`, [`Lin sliced a tomato for Grandpa's sandwich.`, `Gardens need sun and water.`]],
            sum: [`Lin wanted to grow tomatoes like her grandpa, but her plant turned yellow. Grandpa explained she was watering it too much, so she watered less, and by August it was full of tomatoes.`,
                [`Every summer, Grandpa Lee grew the biggest tomatoes on Willow Street. This year, Lin wanted to grow her own.`,
                    `Grandpa grew tomatoes. He gave Lin a pot. She watered it. She watered it twice. The leaves were yellow. Lin cried. Grandpa poked the dirt. It was August. She sliced a tomato.`,
                    `Lin forgot to water her plant all summer, so it died, and Grandpa had to buy tomatoes at the store.`]],
            tiny: [`Lin sliced a tomato for Grandpa's sandwich.`, [`Lin's plant turned yellow from too much water.`, `Lin watered less, and the plant grew tomatoes.`]],
            sample: `Somebody: Lin. Wanted: to grow tomatoes like her grandpa. But: her plant turned yellow and droopy because she watered it too much. So: Grandpa showed her the soggy soil, and she let it dry out between waterings. Then: by August, her plant was full of red tomatoes.`,
        },
        {
            title: 'The Snow Day Plan', kind: 'f',
            p: [`When the school called to say it was closed for snow, the Okonkwo twins cheered. Ada wanted to build the tallest snowman in the neighborhood. Obi wanted to go sledding on Miller Hill.`,
                `They argued all through breakfast. "We'll waste the whole day fighting," Mom warned.`,
                `Finally, Ada had an idea. They would sled in the morning, while the snow on the hill was fresh and fast. After lunch, when the snow was wetter and stickier, they would build the snowman together.`,
                `By sunset, they had raced down Miller Hill eleven times and built a snowman taller than Dad.`],
            main: [`Two twins disagree about how to spend a snow day and find a plan that lets them do both things.`, [`The twins sledded eleven times.`, `Snow days are days when school is closed.`]],
            sum: [`On a snow day, the Okonkwo twins argued about whether to sled or build a snowman. Ada suggested sledding in the morning and building after lunch, so they got to do both.`,
                [`When the school called to say it was closed for snow, the Okonkwo twins cheered. Ada wanted to build the tallest snowman in the neighborhood.`,
                    `School closed. They cheered. Ada wanted a snowman. Obi wanted Miller Hill. They argued at breakfast. Mom warned them. The snow was sticky. They went down eleven times. The snowman was taller than Dad.`,
                    `Obi always gets his way, so the twins only went sledding, and Ada was sad all day.`]],
            tiny: [`They raced down the hill eleven times.`, [`The twins argued about what to do.`, `Ada's plan let them do both activities.`]],
            sample: `Somebody: the Okonkwo twins. Wanted: Ada wanted to build a snowman, and Obi wanted to go sledding. But: they argued and were wasting their snow day. So: Ada planned to sled in the morning and build after lunch. Then: they did both and built a snowman taller than Dad.`,
        },
        {
            title: 'The Bus Stop Library', kind: 'f',
            p: [`Every morning, Noor waited at the bus stop with nothing to do. Some kids stared at the ground. Others just shivered. Noor thought the corner needed something to read.`,
                `She asked her neighbor, Mr. Bianchi, who was a carpenter, to help. Together they built a small wooden box with a door and a little roof. Noor filled it with books she had outgrown and painted a sign: <i>Take a Book, Leave a Book.</i>`,
                `At first, no one touched it. Then one day, a first grader took a picture book home. The next week, someone left two mysteries. Soon the box was so full that Mr. Bianchi had to build a second shelf.`],
            main: [`Noor builds a little library at her bus stop, and soon the neighborhood fills it with books.`, [`Mr. Bianchi built a second shelf.`, `Reading is a good way to pass the time.`]],
            sum: [`Noor wanted something to read at the bus stop, so she and her neighbor built a little book box and filled it with her old books. After a slow start, so many people shared books that they needed a second shelf.`,
                [`Every morning, Noor waited at the bus stop with nothing to do. Some kids stared at the ground. Others just shivered.`,
                    `Noor waited. Kids stared. Kids shivered. Mr. Bianchi is a carpenter. The box had a door and a roof. She painted a sign. A first grader took a picture book. Someone left two mysteries.`,
                    `Noor was bored, so she gave all her books away to the school library.`]],
            tiny: [`Someone left two mysteries in the box.`, [`Noor built a book box at the bus stop.`, `Soon people filled the box with books.`]],
            sample: `Somebody: Noor. Wanted: something to read at the bus stop. But: there was nothing there. So: she and her neighbor built a little book box and filled it with her old books. Then: after a slow start, people shared so many books that they added a second shelf.`,
        },
        {
            title: 'A Library for Seeds', kind: 'nf',
            p: [`On a snowy island far north of mainland Norway, a tunnel leads deep inside a mountain. At the end of the tunnel is the Svalbard Global Seed Vault, a kind of library for seeds.`,
                `The vault keeps seeds of crops from all over the world, such as rice, wheat, and beans. Countries send boxes of their seeds to be stored there. Today the vault holds more than a million packets of seeds.`,
                `Why save seeds? If a flood, a drought, or a plant disease wipes out a crop somewhere, farmers could lose a kind of plant forever. The vault is a backup. Inside, the seeds are kept frozen at about 0°F, so they can last for many years, ready to be planted again.`],
            main: [`The Svalbard Global Seed Vault stores seeds from around the world as a backup in case crops are lost.`, [`Rice, wheat, and beans are some of the seeds in the vault.`, `Farmers grow many kinds of crops.`]],
            sum: [`The Svalbard Global Seed Vault, inside a mountain in Norway, stores more than a million packets of seeds from around the world. The frozen seeds are a backup in case a disaster wipes out a crop.`,
                [`On a snowy island far north of mainland Norway, a tunnel leads deep inside a mountain. At the end of the tunnel is the Svalbard Global Seed Vault, a kind of library for seeds.`,
                    `There is a tunnel. It goes into a mountain. There are rice, wheat, and beans. Countries send boxes. There are floods and droughts. It is 0°F inside.`,
                    `The seed vault is the coolest building in the world, and it keeps seeds warm so they will sprout right away.`]],
            tiny: [`The vault is reached through a tunnel.`, [`The vault stores seeds from all over the world.`, `The seeds are a backup in case crops are lost.`]],
            sample: `The Svalbard Global Seed Vault, deep inside a mountain in Norway, stores more than a million packets of seeds from around the world. The seeds are kept frozen so they last for years. If a disaster wipes out a crop, the saved seeds can be planted again.`,
        },
        {
            title: 'Dancing Bees', kind: 'nf',
            p: [`When a honeybee finds a patch of flowers full of nectar, it does not keep the news to itself. It flies back to the hive and tells the other bees by dancing.`,
                `If the flowers are close by, the bee does a "round dance," circling one way and then the other. If the flowers are far away, it does a "waggle dance." It runs in a straight line while shaking its body, then loops back and does it again.`,
                `The waggle dance holds a lot of information. The direction of the straight run tells the other bees which way to fly. The longer the bee waggles, the farther away the flowers are. Soon, many bees are zooming off to find the food.`],
            main: [`Honeybees dance to tell other bees where to find flowers.`, [`In the round dance, a bee circles one way and then the other.`, `Many insects live in groups.`]],
            sum: [`A honeybee that finds flowers dances in the hive to share the news. A round dance means the flowers are close, and a waggle dance shows which way to fly and how far to go.`,
                [`When a honeybee finds a patch of flowers full of nectar, it does not keep the news to itself. It flies back to the hive and tells the other bees by dancing.`,
                    `The bee flies back. It circles one way. It circles the other way. It runs in a line. It shakes. It loops back. The bees zoom off.`,
                    `Bees are the best dancers in nature, and they dance in the hive just to have fun with their friends.`]],
            tiny: [`The bee loops back and does the waggle again.`, [`Bees dance to tell other bees where food is.`, `The waggle dance shows the direction and distance of the flowers.`]],
            sample: `Honeybees dance to tell the other bees in the hive where to find flowers. A round dance means the flowers are close by. A waggle dance shows which way to fly, and the longer the bee waggles, the farther away the flowers are.`,
        },
        {
            title: 'The Dragon Kite', kind: 'f',
            p: [`Ravi had spent all week building a kite for the Spring Kite Festival. It was shaped like a dragon, with a long tail of red ribbons.`,
                `On the morning of the festival, a gust of wind slammed the kite into a fence, and one of its wooden sticks snapped in half. Ravi's eyes filled with tears. The contest started in one hour.`,
                `His friend Bella had an idea. "My dad has thin garden stakes in his truck," she said. Together they taped a stake right where the broken stick had been and checked that the kite still balanced.`,
                `When the contest began, the dragon kite climbed high above the park. It did not win first prize, but the judges gave Ravi a ribbon for "Best Repair Job."`],
            main: [`Ravi's kite breaks right before a contest, and with a friend's help he fixes it in time to fly it.`, [`The kite was shaped like a dragon.`, `Many people enjoy flying kites in the spring.`]],
            sum: [`Ravi's dragon kite broke an hour before the kite festival. His friend Bella helped him fix it with a garden stake, and the kite flew high and won a ribbon.`,
                [`Ravi had spent all week building a kite for the Spring Kite Festival. It was shaped like a dragon, with a long tail of red ribbons.`,
                    `Ravi built a kite. It had red ribbons. The wind blew. It hit a fence. A stick snapped. Bella's dad had stakes. They used tape. The kite went up.`,
                    `Ravi was careless with his kite, and it was so badly broken that he had to watch the contest from the side.`]],
            tiny: [`The kite's tail was made of red ribbons.`, [`Ravi's kite broke right before the contest.`, `Ravi and Bella fixed the kite in time.`]],
            sample: `Somebody: Ravi. Wanted: to fly his dragon kite at the kite festival. But: an hour before the contest, the wind broke one of its sticks. So: his friend Bella helped him tape a garden stake in place of the broken stick. Then: the kite flew high, and Ravi won a ribbon for his repair.`,
        },
        {
            title: 'Amira’s Recital', kind: 'f',
            p: [`For two months, Amira practiced the same piano piece every day after school. She played it so many times that her cat left the room whenever she sat down at the piano.`,
                `At the spring recital, Amira walked onto the stage and saw rows and rows of faces. She began to play, but halfway through, her mind went blank. Her fingers stopped. The room was silent.`,
                `Then Amira remembered what her teacher, Ms. Lund, had told her: "If you get lost, take a breath and start the section again." Amira took a slow breath, found her place, and began the second half again.`,
                `This time she played all the way to the last note. The audience clapped loudly, and Ms. Lund gave her a thumbs-up from the front row.`],
            main: [`Amira forgets her piano piece during a recital, uses her teacher's advice, and finishes the song.`, [`Amira's cat left the room when she practiced.`, `Many children take music lessons.`]],
            sum: [`Amira practiced a piano piece for months, but at the recital she forgot it halfway through. She remembered her teacher's advice, took a breath, started the section again, and finished to loud clapping.`,
                [`For two months, Amira practiced the same piano piece every day after school. She played it so many times that her cat left the room whenever she sat down at the piano.`,
                    `Amira practiced. Her cat left. She saw faces. Her fingers stopped. It was silent. She took a breath. The audience clapped. Ms. Lund gave a thumbs-up.`,
                    `Amira did not practice enough, so she gave up and ran off the stage in the middle of her song.`]],
            tiny: [`Ms. Lund sat in the front row.`, [`Amira forgot her piece in the middle of the recital.`, `Amira started the section again and finished.`]],
            sample: `Somebody: Amira. Wanted: to play her piano piece well at the recital. But: halfway through, she forgot the music and stopped. So: she remembered her teacher's advice, took a breath, and started the section again. Then: she played to the end, and the audience clapped loudly.`,
        },
    ];
    const firstWords = x => x.replace(/<[^>]+>/g, '').split(' ').slice(0, 5).join(' ').replace(/[,.;:]$/, '');
    const passHTML = P => P.p.map((x, i) => `<p><span class="pn">${i + 1}</span> ${x}</p>`).join('');

    // ── How-to writing prompts ──
    const HOWTO_PROMPTS = [
        { t: 'make a paper airplane', s: `<b>How to Make a Paper Airplane</b><br>Materials: one sheet of paper.<br>First, fold the paper in half the long way and open it again. Next, fold the top two corners to the center crease. Then fold the slanted edges to the center again. After that, fold the plane in half along the first crease. Finally, fold each side down to make wings. Now your plane is ready to fly!` },
        { t: 'brush your teeth (for an alien who has never seen a toothbrush)', s: `<b>How to Brush Your Teeth</b><br>Materials: a toothbrush, toothpaste, a cup of water.<br>First, wet the bristles (the soft end) of the toothbrush. Next, squeeze a pea-sized dab of toothpaste onto the bristles. Then move the brush in small circles on every tooth, front and back, for two minutes. After that, spit the foam into the sink. Finally, rinse your mouth and the brush with water. Your teeth are now clean!` },
        { t: 'make your favorite sandwich', s: `<b>How to Make a Turkey and Cheese Sandwich</b><br>Materials: two slices of bread, mustard, two slices of turkey, one slice of cheese, a butter knife.<br>First, lay the bread on a plate. Next, spread a thin layer of mustard on one slice. Then lay the turkey on the mustard. After that, put the cheese on the turkey. Finally, put the second slice of bread on top. Enjoy your sandwich!` },
        { t: 'care for a goldfish', s: `<b>How to Care for a Goldfish</b><br>Materials: a tank with a filter, fish flakes, a small net.<br>First, feed your fish a small pinch of flakes once or twice a day. Next, watch to make sure it eats all the food in about two minutes. Then check every day that the filter is running. Once a week, ask an adult to help change about a quarter of the water. Finally, keep the tank out of direct sunlight. A healthy fish is a happy fish!` },
        { t: 'plant a seed', s: `<b>How to Plant a Seed</b><br>Materials: a small pot, soil, a seed, water.<br>First, fill the pot with soil. Next, poke a hole about one inch deep with your finger. Then drop the seed into the hole and cover it with soil. After that, water the soil gently. Finally, set the pot in a sunny window and keep the soil damp. In about a week, watch for a sprout!` },
        { t: 'get ready for school in ten minutes', s: `<b>How to Get Ready for School in Ten Minutes</b><br>Materials: clothes laid out the night before, a packed backpack.<br>First, get dressed in the clothes you set out. Next, brush your teeth and comb your hair. Then eat a quick breakfast, like a banana and a glass of milk. After that, put on your shoes and jacket. Finally, grab your backpack and head out the door. You made it on time!` },
        { t: 'give a dog a bath and stay dry', s: `<b>How to Give a Dog a Bath</b><br>Materials: dog shampoo, two towels, a cup, a raincoat for you.<br>First, put on the raincoat and fill the tub with a few inches of warm water. Next, lift the dog into the tub. Then wet its fur with the cup and rub in the shampoo. After that, rinse out all the soap. Finally, wrap the dog in a towel before it shakes. You and your dog will both be clean, but only one of you will be wet!` },
        { t: 'make a fruit smoothie', s: `<b>How to Make a Fruit Smoothie</b><br>Materials: a blender, one banana, one cup of berries, one cup of milk, a glass.<br>First, peel the banana and break it into pieces. Next, put the banana, berries, and milk into the blender. Then press the lid on tightly. After that, blend for about 30 seconds until it is smooth. Finally, pour it into a glass. Drink it right away while it is cold!` },
        { t: 'win at a game you know well', s: `<b>How to Win at Tic-Tac-Toe</b><br>Materials: paper and a pencil, a partner.<br>First, draw a grid with two lines across and two lines down. Next, if you go first, put your X in the center square. Then watch your partner's moves and block any row where they have two marks. After that, try to set up two rows that each need just one more X. Finally, finish whichever row your partner did not block. With practice, you will win or tie almost every game!` },
        { t: 'make a friend at a new school', s: `<b>How to Make a Friend at a New School</b><br>Materials: a smile and some courage.<br>First, look for someone who is alone or doing something you like. Next, walk over, smile, and say your name. Then ask a question, like "What are you drawing?" After that, listen to the answer and share something about yourself. Finally, ask if they want to sit together at lunch. Soon you will have a new friend!` },
        { t: 'make a paper snowflake', s: `<b>How to Make a Paper Snowflake</b><br>Materials: a square sheet of paper, safety scissors.<br>First, fold the paper in half to make a triangle. Next, fold the triangle in half again. Then fold it in half one more time. After that, cut small shapes out of all the edges. Finally, unfold the paper slowly. Tape your snowflake to a window!` },
        { t: 'pack a healthy lunch', s: `<b>How to Pack a Healthy Lunch</b><br>Materials: a lunch box, a water bottle, small containers.<br>First, choose a main food, like a sandwich or leftover pasta. Next, add a fruit, such as an apple or grapes. Then add a vegetable, like carrot sticks. After that, fill your water bottle. Finally, close everything tightly and put the lunch box in the refrigerator until morning. Now you have a lunch that will keep you going all afternoon!` },
        { t: 'make a bed neatly', s: `<b>How to Make a Bed</b><br>Materials: a fitted sheet, a top sheet, a blanket, a pillow.<br>First, pull the fitted sheet tightly over the corners of the mattress. Next, spread the top sheet over it. Then lay the blanket over the top sheet. After that, fold the top edge of the sheet down over the blanket. Finally, fluff the pillow and set it at the head of the bed. Your room already looks neater!` },
        { t: 'teach a younger child to wash their hands', s: `<b>How to Wash Your Hands</b><br>Materials: soap, warm water, a clean towel.<br>First, wet your hands under warm water. Next, rub on soap until it bubbles. Then scrub the fronts, backs, and between your fingers while you sing "Happy Birthday" twice. After that, rinse off all the soap. Finally, dry your hands on a clean towel. Now the germs are gone!` },
    ];
    const HOWTO_ORG = `<table class="la-organizer"><tr><th colspan="2">Title: How to …</th></tr><tr><th style="width:28%">Materials</th><td></td></tr><tr><th>Step 1 (First)</th><td></td></tr><tr><th>Step 2 (Next)</th><td></td></tr><tr><th>Step 3 (Then)</th><td></td></tr><tr><th>Step 4 (Finally)</th><td></td></tr><tr><th>Closing</th><td></td></tr></table>`;
    const REPORT_ORG = `<table class="la-organizer"><tr><th style="width:28%">Topic sentence</th><td></td></tr><tr><th>Fact 1</th><td></td></tr><tr><th>Fact 2</th><td></td></tr><tr><th>Fact 3</th><td></td></tr><tr><th>Closing sentence</th><td></td></tr></table>`;
    const SWBST_ORG = `<table class="la-organizer"><tr><th>Somebody</th><th>Wanted</th><th>But</th><th>So</th><th>Then</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>`;
    const NF_ORG = `<table class="la-organizer"><tr><th style="width:28%">Main idea</th><td></td></tr><tr><th>Key point 1</th><td></td></tr><tr><th>Key point 2</th><td></td></tr></table>`;

    // ── Accepted typed forms for times, numbers and places ──
    const timeAcc = t => {
        const out = [t];
        if (/:00$/.test(t)) out.push(t.replace(':00', ''));
        const base = out.slice();
        base.forEach(x => [' a.m.', ' am', ' p.m.', ' pm', ' o\'clock'].forEach(sfx => out.push(x + sfx)));
        return out;
    };
    const numAcc = (n, units) => [String(n), ...units.map(u => `${n} ${u}`)];
    const placeAcc = (core, preps) => [core, `the ${core}`, ...preps.map(p => `${p} the ${core}`)];

    // ── Paragraph → table. Each row: [label, shown answer, accepted answers] ──
    const TABLES = [
        { title: 'The Swim Meet', head: ['Event', 'Start time'], p: `The Saturday swim meet is packed. Warm-ups begin at 7:30, and the first race, the 50-yard freestyle, starts at 8:15. After a short break, the backstroke races begin at 9:40. The relays, which everyone looks forward to, close the meet at 11:00.`,
            rows: [['Warm-ups', '7:30', timeAcc('7:30')], ['Freestyle race', '8:15', timeAcc('8:15')], ['Backstroke races', '9:40', timeAcc('9:40')], ['Relays', '11:00', timeAcc('11:00')]] },
        { title: 'The Bake Sale', head: ['Treat', 'Price'], p: `Our bake sale has something for everyone. Chocolate chip cookies cost 50 cents each, but you can get a giant brownie for $1. Banana muffins are 75 cents, and a whole loaf of pumpkin bread costs $4.`,
            rows: [['Chocolate chip cookie', '50 cents', ['50 cents', '$0.50', '$.50', '50¢', '50 c', '50', '0.50']], ['Giant brownie', '$1', ['$1', '1', '$1.00', '1 dollar', 'one dollar']], ['Banana muffin', '75 cents', ['75 cents', '$0.75', '$.75', '75¢', '75', '0.75']], ['Loaf of pumpkin bread', '$4', ['$4', '4', '$4.00', '4 dollars', 'four dollars']]] },
        { title: 'The Trip to Grandma\'s', head: ['Stop', 'Miles from home'], p: `On our trip to Grandma's farm, we made three stops. The first stop, a gas station, was 45 miles from home. We ate lunch at a diner 120 miles from home. Grandma's farm is 210 miles away, but just before we got there, we bought peaches at a fruit stand 180 miles from home.`,
            rows: [['Gas station', '45', numAcc(45, ['miles', 'mi'])], ['Diner', '120', numAcc(120, ['miles', 'mi'])], ['Fruit stand', '180', numAcc(180, ['miles', 'mi'])], ['Grandma\'s farm', '210', numAcc(210, ['miles', 'mi'])]] },
        { title: 'Dad\'s Pancakes', head: ['Ingredient', 'Amount'], p: `Dad's famous pancakes are easy to make. He starts with 3 cups of flour in a big bowl. Then he cracks in 2 eggs and pours in 2 cups of milk. Last, he melts 4 tablespoons of butter and stirs it into the batter.`,
            rows: [['Flour', '3 cups', ['3 cups', '3', 'three cups', '3 c']], ['Eggs', '2', ['2', 'two', '2 eggs', 'two eggs']], ['Milk', '2 cups', ['2 cups', '2', 'two cups', '2 c']], ['Butter', '4 tablespoons', ['4 tablespoons', '4', 'four tablespoons', '4 tbsp', '4 T']]] },
        { title: 'Library Hours', head: ['Day', 'Opens at'], p: `The Oak Street Library opens at 9:00 on most weekdays. On Wednesdays, though, it opens at noon so the staff can have a meeting. On Saturday, the doors open at 10:00. On Sunday, the library opens at 1:00 in the afternoon.`,
            rows: [['Monday', '9:00', timeAcc('9:00')], ['Wednesday', 'noon', ['noon', 'noon 12:00', '12 noon', ...timeAcc('12:00')]], ['Saturday', '10:00', timeAcc('10:00')], ['Sunday', '1:00', timeAcc('1:00')]] },
        { title: 'Tall Animals', head: ['Animal', 'About how tall'], p: `A sign at the zoo compares the heights of some big animals. An adult male giraffe can be about 18 feet tall. An African elephant stands about 11 feet tall at the shoulder. An ostrich can reach about 9 feet, and a grizzly bear standing on its back legs is about 8 feet tall.`,
            rows: [['Giraffe', '18 feet', numAcc(18, ['feet', 'ft', 'foot'])], ['African elephant', '11 feet', numAcc(11, ['feet', 'ft', 'foot'])], ['Ostrich', '9 feet', numAcc(9, ['feet', 'ft', 'foot'])], ['Grizzly bear (standing)', '8 feet', numAcc(8, ['feet', 'ft', 'foot'])]] },
        { title: 'Field Day', head: ['Event', 'Place'], p: `Field day happens all over the school grounds. The sack race is on the blacktop, and the water-balloon toss is on the soccer field. Tug-of-war takes place behind the gym. When everyone is hungry, lunch will be served in the cafeteria.`,
            rows: [['Sack race', 'blacktop', placeAcc('blacktop', ['on'])], ['Water-balloon toss', 'soccer field', placeAcc('soccer field', ['on'])], ['Tug-of-war', 'behind the gym', ['behind the gym', 'behind gym']], ['Lunch', 'cafeteria', placeAcc('cafeteria', ['in'])]] },
        { title: 'Rosa\'s Bean Plant', head: ['Day', 'Height of the plant'], p: `Every four days, Rosa measured her bean plant. On day 4, it was just 1 centimeter tall. By day 8, it had grown to 5 centimeters. On day 12 it measured 11 centimeters, and on day 16 it reached 18 centimeters.`,
            rows: [['Day 4', '1 cm', numAcc(1, ['cm', 'centimeter', 'centimeters'])], ['Day 8', '5 cm', numAcc(5, ['cm', 'centimeters'])], ['Day 12', '11 cm', numAcc(11, ['cm', 'centimeters'])], ['Day 16', '18 cm', numAcc(18, ['cm', 'centimeters'])]] },
        { title: 'The Science Museum', head: ['Exhibit', 'Floor'], p: `The science museum has four floors. The dinosaur hall is on the first floor, right by the entrance. Climb the stairs to the second floor to see the space exhibit. The giant ocean tank fills the third floor, and the butterfly garden is on the top floor, the fourth.`,
            rows: [['Dinosaur hall', 'first', ['first', '1st', '1', 'first floor', '1st floor', 'the first floor', 'floor 1']], ['Space exhibit', 'second', ['second', '2nd', '2', 'second floor', '2nd floor', 'the second floor', 'floor 2']], ['Ocean tank', 'third', ['third', '3rd', '3', 'third floor', '3rd floor', 'the third floor', 'floor 3']], ['Butterfly garden', 'fourth', ['fourth', '4th', '4', 'fourth floor', '4th floor', 'the fourth floor', 'floor 4', 'top', 'top floor', 'the top floor']]] },
        { title: 'Maya\'s Chores', head: ['Chore', 'Pay'], p: `Maya earns money by doing chores for her neighbors. Washing a car earns her $5. She gets $2 for feeding the cat next door and $3 for raking a yard. Weeding a garden is the hardest job, so it pays the most: $6.`,
            rows: [['Washing a car', '$5', ['$5', '5', '5 dollars', 'five dollars', '$5.00']], ['Feeding the cat', '$2', ['$2', '2', '2 dollars', 'two dollars', '$2.00']], ['Raking a yard', '$3', ['$3', '3', '3 dollars', 'three dollars', '$3.00']], ['Weeding a garden', '$6', ['$6', '6', '6 dollars', 'six dollars', '$6.00']]] },
        { title: 'The Morning Train', head: ['Station', 'Time'], p: `The morning train leaves Springfield at 6:45. It reaches Maple Grove at 7:20 and stops in Riverton at 8:05. After a long run along the river, it finally pulls into Lake City at 9:30.`,
            rows: [['Springfield (leaves)', '6:45', timeAcc('6:45')], ['Maple Grove', '7:20', timeAcc('7:20')], ['Riverton', '8:05', timeAcc('8:05')], ['Lake City', '9:30', timeAcc('9:30')]] },
        { title: 'The Class Pet Vote', head: ['Pet', 'Votes'], p: `Our class voted for a class pet. The hamster got 9 votes, and the goldfish got 4. Only 2 students chose the hermit crab. The guinea pig won with 11 votes, so now we have a furry new friend named Pip.`,
            rows: [['Hamster', '9', numAcc(9, ['votes'])], ['Goldfish', '4', numAcc(4, ['votes'])], ['Hermit crab', '2', numAcc(2, ['votes'])], ['Guinea pig', '11', numAcc(11, ['votes'])]] },
        { title: 'A Week of Weather', head: ['Day', 'High temperature'], p: `Monday was chilly, with a high of only 41 degrees. Tuesday warmed up to 55 degrees, and on Wednesday the high reached 62 degrees. Then a storm rolled in on Thursday and kept the high at 48 degrees.`,
            rows: [['Monday', '41°', numAcc(41, ['degrees', '°', '°F'])], ['Tuesday', '55°', numAcc(55, ['degrees', '°', '°F'])], ['Wednesday', '62°', numAcc(62, ['degrees', '°', '°F'])], ['Thursday', '48°', numAcc(48, ['degrees', '°', '°F'])]] },
        { title: 'Camp Day', head: ['Activity', 'Time'], p: `A day at Camp Pinecone is busy from start to finish. Campers raise the flag at 8:00. Canoeing starts at 9:30, right after breakfast. Arts and crafts begin at 1:15 in the lodge, and everyone gathers at the campfire at 7:45 for songs.`,
            rows: [['Flag raising', '8:00', timeAcc('8:00')], ['Canoeing', '9:30', timeAcc('9:30')], ['Arts and crafts', '1:15', timeAcc('1:15')], ['Campfire', '7:45', timeAcc('7:45')]] },
    ];

    // ── Charts and time lines to read and turn into a paragraph ──
    // look: [question, shown answer, accepted]; open: [best opening, announcing opening, too-narrow opening]; term: [special word, two ordinary words, meaning]
    const CHARTS = [
        { title: 'The Wright Brothers: A Time Line', head: ['Year', 'What happened'], rows: [['1892', 'Wilbur and Orville open a bicycle shop in Dayton, Ohio.'], ['1899', 'They test their ideas about wings with a large kite.'], ['1900', 'They fly their first glider at Kitty Hawk, North Carolina.'], ['1903', 'On December 17, Orville makes the first powered airplane flight.']],
            look: ['In what year did the first powered airplane flight happen?', '1903', ['1903']],
            open: ['It took the Wright brothers more than ten years to go from fixing bicycles to flying the first airplane.', 'This time line is about the Wright brothers.', 'The Wright brothers flew a kite in 1899.'],
            term: ['glider', ['shop', 'kite'], 'an aircraft with no engine that rides on the wind'],
            sample: 'It took the Wright brothers more than ten years to go from fixing bicycles to flying the first airplane. In 1892, Wilbur and Orville opened a bicycle shop in Dayton, Ohio. By 1899, they were testing ideas about wings with a large kite. The next year, they flew their first glider, an aircraft with no engine, at Kitty Hawk, North Carolina. Finally, on December 17, 1903, Orville made the first powered airplane flight. Their patience changed the way the world travels.' },
        { title: 'Layers of the Earth', head: ['Layer', 'What it is like'], rows: [['Crust', 'the thin, rocky outer layer that we live on'], ['Mantle', 'the thickest layer, made of hot rock that flows very slowly'], ['Outer core', 'liquid iron and nickel'], ['Inner core', 'a solid ball of iron and nickel, the hottest layer']],
            look: ['Which layer is liquid?', 'the outer core', ['outer core', 'the outer core']],
            open: ['If you could dig to the center of the Earth, you would pass through four very different layers.', 'This chart shows the layers of the Earth.', 'The outer core is made of liquid iron and nickel.'],
            term: ['mantle', ['rock', 'layer'], 'the thick layer of hot, slowly flowing rock under the crust'],
            sample: 'If you could dig to the center of the Earth, you would pass through four very different layers. First comes the crust, the thin, rocky layer we live on. Below it is the mantle, the thickest layer, where hot rock flows very slowly. Next is the outer core, which is made of liquid iron and nickel. At the very center, the inner core is a solid ball of iron and nickel, and it is the hottest layer of all. Our planet is much more than the ground under our feet!' },
        { title: 'A Monarch Butterfly Grows', head: ['Stage', 'About how long'], rows: [['Egg', '3 to 5 days'], ['Caterpillar (larva)', '2 weeks'], ['Chrysalis (pupa)', '10 to 14 days'], ['Adult butterfly', '2 to 6 weeks in summer']],
            look: ['Which stage comes right after the caterpillar?', 'chrysalis', ['chrysalis', 'the chrysalis', 'pupa', 'the pupa', 'chrysalis pupa']],
            open: ['In about a month, a tiny monarch egg turns into a butterfly.', 'This chart is about butterflies.', 'A monarch egg hatches in 3 to 5 days.'],
            term: ['chrysalis', ['egg', 'adult'], 'the hard case in which a caterpillar changes into a butterfly'],
            sample: 'In about a month, a tiny monarch egg turns into a butterfly. The egg hatches in three to five days. The caterpillar that comes out eats and grows for about two weeks. Then it forms a chrysalis, a hard case in which its body changes. After ten to fourteen days, an adult butterfly comes out. In summer, it lives for only two to six weeks, so it has no time to waste!' },
        { title: 'Our Recycling Drive', head: ['Week', 'Pounds collected'], rows: [['Week 1', '40'], ['Week 2', '55'], ['Week 3', '70'], ['Week 4', '95']],
            look: ['How many pounds were collected in Week 3?', '70', numAcc(70, ['pounds', 'lb', 'lbs'])],
            open: ['Our class recycling drive grew bigger every single week.', 'This chart shows our recycling drive.', 'In Week 2, we collected 55 pounds.'],
            term: null,
            sample: 'Our class recycling drive grew bigger every single week. In the first week, we collected 40 pounds of paper, cans, and bottles. The total rose to 55 pounds in Week 2 and to 70 pounds in Week 3. By Week 4, we brought in 95 pounds! That is 260 pounds that did not end up in a landfill.' },
        { title: 'The Four Closest Planets', head: ['Order from the sun', 'Planet and one fact'], rows: [['1st', 'Mercury — the smallest planet'], ['2nd', 'Venus — the hottest planet'], ['3rd', 'Earth — the only planet known to have life'], ['4th', 'Mars — called the Red Planet because of its rusty dust']],
            look: ['Which planet is the hottest?', 'Venus', ['Venus']],
            open: ['The four planets closest to the sun are neighbors, but each one is very different.', 'This chart is about planets.', 'Mars is called the Red Planet.'],
            term: null,
            sample: 'The four planets closest to the sun are neighbors, but each one is very different. Mercury, the closest, is also the smallest planet. Next comes Venus, the hottest planet of all. Earth, the third planet, is the only one known to have life. Fourth is Mars, which is called the Red Planet because of its rusty dust. Each of these rocky worlds has something special about it.' },
        { title: 'The School Garden Harvest', head: ['Vegetable', 'Pounds picked'], rows: [['Tomatoes', '30'], ['Zucchini', '18'], ['Carrots', '12'], ['Green beans', '9']],
            look: ['How many pounds of zucchini were picked?', '18', numAcc(18, ['pounds', 'lb', 'lbs'])],
            open: ['Our school garden gave us a mountain of fresh vegetables this year.', 'This chart is about our garden.', 'We picked 12 pounds of carrots.'],
            term: null,
            sample: 'Our school garden gave us a mountain of fresh vegetables this year. Tomatoes were the biggest crop, with 30 pounds picked. We also harvested 18 pounds of zucchini and 12 pounds of carrots. Green beans came last, at 9 pounds. All together, that is 69 pounds of vegetables grown by students!' },
        { title: 'Our Bean Seed Experiment', head: ['Day', 'What we saw'], rows: [['Day 1', 'We planted the bean seed in wet soil.'], ['Day 3', 'The seed coat split, and a root grew down.'], ['Day 6', 'A curved shoot pushed up through the soil.'], ['Day 10', 'The first leaves opened.']],
            look: ['On what day did the shoot push up through the soil?', 'Day 6', ['6', 'day 6', 'day six', 'six']],
            open: ['In just ten days, our dry bean seed turned into a leafy little plant.', 'This chart tells about our experiment.', 'On Day 3, a root grew down.'],
            term: ['seed coat', ['soil', 'leaves'], 'the hard outer skin that protects a seed'],
            sample: 'In just ten days, our dry bean seed turned into a leafy little plant. On Day 1, we planted the seed in wet soil. By Day 3, the seed coat, the hard skin that protects the seed, had split, and a root was growing down. On Day 6, a curved shoot pushed up through the soil. Finally, on Day 10, the first leaves opened. It was amazing to watch a plant start its life.' },
        { title: 'Where Big Cats Live', head: ['Big cat', 'Home'], rows: [['Lion', 'grasslands (savannas) of Africa'], ['Tiger', 'forests of Asia'], ['Jaguar', 'rain forests of Central and South America'], ['Snow leopard', 'high, cold mountains of Central Asia']],
            look: ['Which big cat lives in high, cold mountains?', 'snow leopard', ['snow leopard', 'the snow leopard', 'snow leopards']],
            open: ['Big cats live in some of the hottest, wettest, and coldest places on Earth.', 'This chart is about big cats.', 'Tigers live in the forests of Asia.'],
            term: ['savanna', ['forest', 'mountain'], 'a wide, grassy plain with only a few trees'],
            sample: 'Big cats live in some of the hottest, wettest, and coldest places on Earth. Lions roam the savannas of Africa, wide grassy plains with only a few trees. Tigers hunt in the forests of Asia. Far away, jaguars prowl the rain forests of Central and South America. The snow leopard has the chilliest home of all: the high mountains of Central Asia. Each cat is suited to its own home.' },
        { title: 'Water Changes State', head: ['State', 'When it happens'], rows: [['Solid (ice)', 'Water freezes into ice at 32°F.'], ['Liquid (water)', 'Ice melts into liquid water above 32°F.'], ['Gas (water vapor)', 'Water boils and turns into water vapor at 212°F.']],
            look: ['At what temperature does water freeze?', '32°F', numAcc(32, ['°F', 'degrees', 'degrees F', 'degrees Fahrenheit', '°'])],
            open: ['The same water can be a solid, a liquid, or a gas — it all depends on the temperature.', 'This chart is about water.', 'Water boils at 212°F.'],
            term: ['water vapor', ['ice', 'liquid'], 'water in the form of an invisible gas'],
            sample: 'The same water can be a solid, a liquid, or a gas — it all depends on the temperature. When water gets as cold as 32°F, it freezes into solid ice. Above 32°F, ice melts back into liquid water. At 212°F, water boils and turns into water vapor, an invisible gas. That is why a puddle can be ice in the morning and gone by evening.' },
        { title: 'The Aquarium Field Trip', head: ['Time', 'Plan'], rows: [['8:30', 'Bus leaves school'], ['9:15', 'Arrive at the aquarium'], ['10:00', 'Dolphin show'], ['12:00', 'Lunch in the picnic area'], ['1:30', 'Bus returns to school']],
            look: ['What time is the dolphin show?', '10:00', timeAcc('10:00')],
            open: ['Our trip to the aquarium will be a full day of ocean fun.', 'This chart is the field trip schedule.', 'Lunch will be in the picnic area.'],
            term: null,
            sample: 'Our trip to the aquarium will be a full day of ocean fun. The bus leaves school at 8:30, and we arrive at the aquarium at 9:15. At 10:00, we will watch the dolphin show. After exploring the tanks, we will eat lunch in the picnic area at noon. The bus heads back to school at 1:30, so be ready to tell your family all about it!' },
        { title: 'How Long Animals Sleep', head: ['Animal', 'Sleep in a day'], rows: [['Koala', 'about 20 hours'], ['House cat', '12 to 16 hours'], ['Child your age', '9 to 12 hours'], ['Giraffe', 'less than 5 hours']],
            look: ['Which animal sleeps the least?', 'giraffe', ['giraffe', 'the giraffe', 'giraffes']],
            open: ['Some animals sleep most of the day, while others hardly sleep at all.', 'This chart is about sleep.', 'A house cat sleeps 12 to 16 hours.'],
            term: null,
            sample: 'Some animals sleep most of the day, while others hardly sleep at all. A koala is the champion sleeper, snoozing about 20 hours a day. House cats nap for 12 to 16 hours. Children your age need 9 to 12 hours of sleep. Giraffes, on the other hand, sleep less than 5 hours a day. Maybe that is why they never miss a leaf!' },
        { title: 'Seasons Where We Live', head: ['Months', 'Season (Northern Hemisphere)'], rows: [['December, January, February', 'Winter'], ['March, April, May', 'Spring'], ['June, July, August', 'Summer'], ['September, October, November', 'Fall']],
            look: ['In which season is July?', 'summer', ['summer']],
            open: ['Each year in the Northern Hemisphere is split into four seasons of about three months each.', 'This chart shows seasons.', 'Spring is in March, April, and May.'],
            term: ['Northern Hemisphere', ['months', 'season'], 'the half of the Earth north of the equator'],
            sample: 'Each year in the Northern Hemisphere, the half of the Earth north of the equator, is split into four seasons of about three months each. Winter covers December, January, and February. Spring follows in March, April, and May. June, July, and August are the summer months. Fall finishes the year in September, October, and November. Then the cycle starts all over again.' },
    ];

    const CELL = 'border:1px solid #555;padding:4px 8px;text-align:left;vertical-align:top';
    const chartTable = C => `<table style="border-collapse:collapse;margin:6px 0"><tr>${C.head.map(h => `<th style="${CELL};background:#f0f0f0">${h}</th>`).join('')}</tr>${C.rows.map(r => `<tr><td style="${CELL}">${r[0]}</td><td style="${CELL}">${r[1]}</td></tr>`).join('')}</table>`;

    // ── 5 Ws leads for reporting an event ──
    const LEADS = [
        ['on Saturday', 'fourth graders', 'planted 30 trees', 'in Elm Park', 'to shade the playground'],
        ['last night', 'the Riverside Rockets', 'won the city soccer championship', 'at Lincoln Field', ''],
        ['on Tuesday morning', 'firefighters', 'rescued a kitten from a tall oak tree', 'on Maple Street', ''],
        ['this Friday', 'the school band', 'will play a free concert', 'in the gym', 'to raise money for new drums'],
        ['yesterday', 'a family of ducks', 'stopped traffic', 'on Main Street', ''],
        ['on Monday', 'Ms. Diaz\'s third graders', 'hatched twelve chicks', 'in their classroom', ''],
        ['last weekend', 'volunteers', 'picked up 40 bags of trash', 'along Cedar Beach', ''],
        ['on Wednesday', 'a children\'s book author', 'visited students', 'at Hillside Library', 'to talk about writing'],
        ['early Sunday', 'a hot-air balloon', 'landed gently', 'in a cornfield near town', ''],
        ['on Thursday', 'the science club', 'launched a homemade rocket', 'behind the school', ''],
        ['last month', 'the town', 'opened a new skate park', 'next to the library', ''],
        ['on Saturday', 'more than 200 runners', 'raced in the Fun Run', 'at Lakeside Park', 'to raise money for the animal shelter'],
        ['on Friday', 'fifth graders', 'held a bake sale', 'in the school lobby', 'to help the food bank'],
        ['last Tuesday', 'a black bear', 'wandered into a backyard', 'on Hill Road', ''],
        ['yesterday afternoon', 'the Maple School chess team', 'won first place', 'at the state tournament', ''],
        ['on Earth Day', 'second graders', 'painted a mural', 'on the library wall', ''],
        ['last Saturday', 'the Green Street Garden Club', 'gave away 500 free seedlings', 'at the farmers market', ''],
        ['on Monday night', 'hundreds of people', 'watched a meteor shower', 'from the top of Sky Hill', ''],
        ['next Saturday', 'the fire station', 'will hold an open house', 'on Pine Street', 'so families can meet the firefighters'],
        ['this week', 'the zoo', 'welcomed a baby giraffe', 'in its savanna exhibit', ''],
        ['on Thursday', 'a snowstorm', 'dropped ten inches of snow', 'across the county', ''],
        ['last weekend', 'the Clark family', 'found a dinosaur footprint', 'near Red Rock Creek', ''],
        ['on Tuesday', 'the city council', 'voted to build a new bike path', 'along the river', ''],
        ['yesterday', 'third graders', 'raised $300 with a car wash', 'in the school parking lot', 'for the animal shelter'],
    ];
    const leadFull = L => `${LA.cap(L[0])}, ${L[1]} ${L[2]} ${L[3]}${L[4] ? ' ' + L[4] : ''}.`;
    const leadNoWhen = L => `${LA.cap(L[1])} ${L[2]} ${L[3]}${L[4] ? ' ' + L[4] : ''}.`;
    const leadNoWhere = L => `${LA.cap(L[0])}, ${L[1]} ${L[2]}${L[4] ? ' ' + L[4] : ''}.`;
    const leadNoWho = L => `${LA.cap(L[0])}, something exciting happened ${L[3]}.`;

    // ── Directions to a place: [destination, start, clear directions, directions missing left/right and counts] ──
    const PLACES = [
        ['the library', 'the school\'s front door', 'Walk out the front door and turn left. Go two blocks to the stop sign, then turn right. The library is the brick building on your left, across from the fire station.', 'Walk down the street and turn at the stop sign. The library is near the fire station.'],
        ['the nurse\'s office', 'Room 12', 'Turn right out of Room 12 and walk to the end of the hall. Go down the stairs. The nurse\'s office is the second door on your left, next to the water fountain.', 'Walk down the hall and take the stairs. The nurse\'s office is near a water fountain.'],
        ['the playground', 'the cafeteria', 'Leave the cafeteria through the back doors. Follow the sidewalk past the flagpole. The playground is straight ahead, behind the tall green fence.', 'Go outside and walk for a while. You will find the playground eventually.'],
        ['the bakery', 'the bus stop on Main Street', 'From the bus stop, walk one block north to the corner of Main and Pine. Turn left onto Pine. The bakery is the third shop on the right, with a red awning.', 'Walk up the street and turn onto Pine. The bakery has an awning.'],
        ['the picnic tables', 'the park entrance', 'Walk through the park gate and follow the paved path to the pond. Turn left at the pond and walk past the swings. The picnic tables are under the big oak trees.', 'Follow a path to the pond and turn. The picnic tables are under some trees.'],
        ['the art room', 'the gym', 'Leave the gym through the double doors and turn left. Walk past the library to the end of the hall. The art room is the last door on the right.', 'Go out of the gym and walk past the library. The art room is down there.'],
        ['my house', 'the school', 'Walk out of the school parking lot and turn right onto Oak Street. Go three blocks to the corner with the mailbox. My house is the yellow one with a blue door, on the left.', 'Walk down Oak Street for a few blocks. My house has a blue door.'],
        ['the soccer fields', 'the community center', 'From the community center, cross the parking lot to the walking trail. Follow the trail over the little wooden bridge. The soccer fields are on the right, just past the bridge.', 'Find the trail and cross the bridge. The soccer fields are somewhere after that.'],
        ['the reptile house', 'the zoo entrance', 'From the entrance, walk straight to the elephant yard. Turn right at the elephants and follow the signs with a green lizard. The reptile house is the round building at the end of that path.', 'Walk to the elephants and turn. The reptile house is a round building.'],
        ['the lost-and-found box', 'the front office', 'Stand facing the front office counter. Turn left and walk ten steps to the bench. The lost-and-found box is the blue bin under that bench.', 'It is near the front office, under something blue.'],
        ['the post office', 'the library', 'Walk out of the library and turn right. Go one block to the traffic light at Elm Street. Cross Elm, and the post office is the white building on the corner with the flag.', 'Walk to the traffic light and cross. The post office has a flag.'],
        ['the music room', 'the main stairs', 'Climb the main stairs to the second floor. Turn left at the top and walk past two classrooms. The music room is the third door on the left; you will hear the pianos.', 'Go upstairs and walk down the hall. You will hear pianos near the music room.'],
        ['the campfire circle', 'the cabins', 'From the cabins, take the dirt path toward the lake. When you reach the big boulder, turn left. Walk about one hundred steps, and the campfire circle is in the clearing on your right.', 'Take the path to the boulder and keep going for a while. The campfire circle is in a clearing.'],
        ['the restrooms', 'the movie theater lobby', 'From the ticket counter, walk past the popcorn stand. Turn right at the arcade games. The restrooms are at the end of that short hallway.', 'They are past the popcorn stand, around the corner.'],
        ['the swimming pool', 'the hotel lobby', 'Walk past the front desk and take the elevator to the second floor. Turn left out of the elevator. The pool is through the glass doors at the end of the hall.', 'Go up in the elevator and look for glass doors.'],
        ['the pumpkin patch', 'the farm parking lot', 'From the parking lot, walk past the red barn. Go through the white gate on the right. The pumpkin patch is the big field behind the hay bales.', 'Walk by the barn and go through a gate. The pumpkins are in a field.'],
        ['the bus loop', 'the fourth-grade classrooms', 'Walk to the end of the fourth-grade hall and go out the side door. Turn right and follow the sidewalk around the building. The bus loop is the curved driveway in front of the school.', 'Go out a door and follow the sidewalk. The buses are out there.'],
        ['the gift shop', 'the museum\'s front doors', 'Walk in the front doors and turn right. Go past the dinosaur skeleton and down the long hallway. The gift shop is the last room on the left, just before the exit.', 'Walk past the dinosaur and down a hallway. The gift shop is near the exit.'],
        ['the tennis courts', 'the town pool', 'Leave the pool through the front gate and turn left onto the sidewalk. Walk two blocks to Park Road. The tennis courts are across the street, behind the green fence.', 'Walk down the sidewalk a couple of blocks. The tennis courts have a fence.'],
        ['the science lab', 'the school library', 'Go out the library door and turn left. Take the stairs at the end of the hall up one floor. The science lab is the first door on your right, with a skeleton poster on it.', 'Go up some stairs. The science lab has a poster on the door.'],
        ['the duck pond', 'the playground', 'From the playground, follow the gravel path that starts behind the slide. Walk past the two benches and over the small hill. The duck pond is at the bottom of the hill, on the left.', 'Take a path and walk over a hill. The pond is down there.'],
        ['the drinking fountain', 'the gym doors', 'Stand with your back to the gym doors. Walk straight down the hall for about twenty steps. The drinking fountain is on the right wall, next to the trophy case.', 'Walk down the hall from the gym. It is by the trophy case.'],
        ['the bike rack', 'the main office', 'Walk out the main office door and turn right. Go out the glass doors at the end of the hall. The bike rack is on the left side of the steps, under the maple tree.', 'Go outside through some doors. The bike rack is under a tree.'],
        ['the corn maze', 'the farm stand', 'From the farm stand, walk past the tractor and follow the hay-bale path. Turn left at the scarecrow. The entrance to the corn maze is straight ahead, under the wooden arch.', 'Follow the hay bales to the scarecrow and turn. The maze has an arch.'],
        ['the train platform', 'the station ticket booth', 'From the ticket booth, go down the escalator. At the bottom, turn left and walk past the newsstand. Platform 2 is straight ahead, under the big clock.', 'Go down the escalator and walk past the newsstand. The platform has a clock.'],
        ['the snack bar', 'the pool gate', 'Walk through the pool gate and turn left. Go past the lifeguard chair and the shallow end. The snack bar is the small window under the striped umbrella.', 'Walk past the lifeguard chair. The snack bar has an umbrella.'],
    ];

    LA.register({
        course: 'writing',
        id: 10,
        goals: [
            'Write <b>how-to</b> directions with a materials list, steps in order, time-order words, and no skipped steps.',
            'Write an <b>informative paragraph</b> with a topic sentence, facts (not opinions), and a closing sentence.',
            'Choose <b>reliable sources</b> and tell a <b>quote</b>, a <b>paraphrase</b>, and a <b>summary</b> apart.',
            'Write a short <b>summary</b> in your own words that keeps the big ideas and leaves out the tiny details.',
        ],
        reminder: 'How-to: materials, then steps in order with First, Next, Then, Finally. Report: topic sentence + facts + closing, no opinions. Summary: only the big ideas, in your own words, short.',
        tutorial: [
            {
                h: 'Writing to explain and inform',
                html: `<p>Some writing tells a story. Some writing tries to change your mind. And some writing has one job:
                    to <b>teach the reader something true</b>. That is <b>informative writing</b> (also called expository writing).
                    It is <b>nonfiction</b>: it is not made up, and it is built from <b>facts</b>.</p>
                    <table><tr><th>Kind</th><th>Its job</th><th>Example title</th></tr>
                    <tr><td><b>How-to</b> (instructions)</td><td>Teach the reader to <i>do</i> something, step by step</td><td>How to Plant a Seed</td></tr>
                    <tr><td><b>Report</b> (fact paragraph)</td><td>Teach the reader <i>about</i> a topic</td><td>Penguins of the Cold Seas</td></tr>
                    <tr><td><b>Summary</b></td><td>Retell the <i>most important</i> ideas of something you read, in a few sentences</td><td>A summary of a chapter</td></tr></table>
                    <div class="la-key">In all three, the reader is counting on you. Be <b>clear</b>, be <b>complete</b>, be <b>in order</b>,
                    and be <b>true</b>.</div>`,
            },
            {
                h: 'How-to writing: the recipe pattern',
                html: `<p>Good directions look a lot like a recipe:</p>
                    <ol><li>A <b>title</b> that says what you will learn: <i>How to Make Lemonade</i>.</li>
                    <li>A list of <b>materials</b> (what you need) <b>before</b> the steps, so the reader can gather everything first.</li>
                    <li><b>Steps in order</b>, one action per step, each starting with a command verb: <i>Pour</i>, <i>Fold</i>, <i>Stir</i>.</li>
                    <li><b>Time-order words</b> that show the order: <span class="hl3">First</span>, <span class="hl3">Next</span>, <span class="hl3">Then</span>, <span class="hl3">After that</span>, <span class="hl3">Finally</span>.</li>
                    <li>A <b>closing</b> that tells what you have made or done: <i>Now your lemonade is ready to drink!</i></li></ol>
                    <div class="la-model"><b>How to Make Lemonade</b><br>Materials: four lemons, a pitcher, four cups of cold water, half a cup of sugar, a spoon, ice.<br>
                    <span class="hl3">First</span>, squeeze the juice from the lemons into the pitcher. <span class="hl3">Next</span>, pour in the cold water.
                    <span class="hl3">Then</span> stir in the sugar until it disappears. <span class="hl3">Finally</span>, pour the lemonade over ice.
                    Now you have a cold drink for a hot day!</div>`,
            },
            {
                h: 'Write directions an alien could follow',
                html: `<p>Imagine your reader is a friendly alien who has <b>never</b> done this before. The alien does <i>exactly</i> what you
                    write — nothing more. If you forget to say "take the lid off the toothpaste," the alien will squeeze a closed tube!</p>
                    <table><tr><th>Vague (the alien is confused)</th><th>Clear (the alien can do it)</th></tr>
                    <tr><td>Put some water in.</td><td>Pour <b>one cup</b> of water <b>into the pot</b>.</td></tr>
                    <tr><td>Cook it for a while.</td><td>Bake the muffins at <b>350°F</b> for <b>20 minutes</b>.</td></tr>
                    <tr><td>Do the corners.</td><td>Fold the <b>two top corners</b> down to the <b>center line</b>.</td></tr></table>
                    <div class="la-tip"><b>Ask the 3 alien questions</b> about every step: <b>What</b> exactly? <b>How much</b> or how long? <b>Where</b>?</div>
                    <div class="la-warn"><b>Classic mistakes:</b> skipping a step because it seems "obvious," putting two steps in the
                    wrong order, forgetting the materials, and using words like <i>stuff</i>, <i>thing</i>, <i>it</i>, or <i>some</i>.
                    Test your directions: read them aloud and act them out <i>exactly</i> as written.</div>
                    <p><b>Directions to a place</b> follow the same rules. Give the reader four things:</p>
                    <ul><li><b>Turns:</b> left or right — never just "turn."</li>
                    <li><b>Counts and distances:</b> <i>two blocks</i>, <i>the third door</i>, <i>about twenty steps</i>.</li>
                    <li><b>Landmarks:</b> things the visitor will see — <i>the stop sign, the red barn, the water fountain</i>.</li>
                    <li><b>The finish:</b> how to know you have arrived — <i>the yellow house with the blue door, on the left</i>.</li></ul>
                    <div class="la-model">Walk out the front door and turn <b>left</b>. Go <b>two blocks</b> to the <b>stop sign</b>, then turn <b>right</b>.
                    The library is the <b>brick building on your left</b>, across from the fire station.</div>`,
            },
            {
                h: 'The informative paragraph (a mini report)',
                html: `<p>A report paragraph teaches facts about one topic. It has three parts:</p>
                    <ul><li><span class="hl1">Topic sentence</span> — names the topic and the main idea. Not too broad (<i>Many animals live in the ocean.</i>)
                    and not too narrow (<i>A baby dolphin is called a calf.</i>).</li>
                    <li><span class="hl3">Supporting facts</span> — at least three facts that explain the main idea, linked with words like <i>also</i>, <i>in addition</i>, <i>for example</i>.</li>
                    <li><span class="hl4">Closing sentence</span> — says the main idea again in a new way.</li></ul>
                    <div class="la-model"><span class="hl1">Penguins have special bodies for life in cold water.</span>
                    <span class="hl3">Thick layers of fat keep them warm. Their short, stiff wings work like flippers for swimming. In addition,
                    tightly packed feathers keep cold water away from their skin.</span> <span class="hl4">Fat, flippers, and feathers make
                    penguins well suited to icy seas.</span></div>
                    <div class="la-warn"><b>Keep opinions out of a report.</b> A <b>fact</b> can be checked and proved (<i>Penguins
                    cannot fly.</i>). An <b>opinion</b> tells what someone thinks or feels (<i>Penguins are the cutest birds.</i>). Watch for
                    opinion words: <i>best, worst, cute, scary, boring, amazing, beautiful, should</i>. Also skip
                    "announcing" sentences like <i>I am going to tell you about penguins.</i> Just start teaching!</div>`,
            },
            {
                h: 'Research: good sources and your own words',
                html: `<p>Facts for a report come from <b>sources</b>. A good source is written by people who <b>know the topic</b> and want
                    to <b>inform</b>, not to sell or to joke.</p>
                    <div class="la-cols"><div><h4>Trust these</h4><ul><li>Nonfiction library books</li><li>Encyclopedias</li><li>Websites of museums, zoos, science or government groups</li><li>Experts (a vet, a park ranger)</li></ul></div>
                    <div><h4>Be careful with these</h4><ul><li>Ads (they want to sell)</li><li>Posts with no name</li><li>Made-up stories and cartoons</li><li>Guesses from people who don't know</li></ul></div></div>
                    <p>When you take notes, write <b>key words</b>, not whole sentences. Then write your report from your notes. This
                    keeps the words <b>yours</b>.</p>
                    <table><tr><th>Name</th><th>What it is</th><th>How to spot it</th></tr>
                    <tr><td><b>Quote</b></td><td>The author's <b>exact words</b></td><td>In "quotation marks," with the author's name</td></tr>
                    <tr><td><b>Paraphrase</b></td><td><b>One idea</b> said again in <b>your own words</b></td><td>About as long as the original sentence, but different words</td></tr>
                    <tr><td><b>Summary</b></td><td>The <b>main ideas of the whole</b> text, in your own words</td><td>Much shorter than the original</td></tr></table>
                    <div class="la-warn">Copying an author's words and pretending they are yours is called <b>plagiarism</b>. Changing just one or
                    two words is still copying! Either put the exact words in quotation marks, or truly say it your own way.</div>`,
            },
            {
                h: 'Summaries: just the big ideas',
                html: `<p>A <b>summary</b> tells the most important ideas in a few sentences. If a friend missed the reading, your summary
                    should help them understand it — quickly.</p>
                    <div class="la-rule">Summary = main idea + key points, in your own words, in order, with no opinions and no tiny details.</div>
                    <p><b>For nonfiction:</b> say what the whole text is mostly about, then add the two or three key points.<br>
                    <b>For a story:</b> use <b>Somebody – Wanted – But – So – Then</b>.</p>
                    <table><tr><th>Somebody</th><th>Wanted</th><th>But</th><th>So</th><th>Then</th></tr>
                    <tr><td>Goldilocks</td><td>a rest and some food</td><td>the bears' house wasn't hers</td><td>she tried their porridge, chairs, and beds</td><td>the bears came home, and she ran away</td></tr></table>
                    <div class="la-warn"><b>Four summary traps:</b> (1) <b>too detailed</b> — retelling every little thing; (2) <b>copied</b> — whole
                    sentences lifted from the text; (3) <b>adding opinions</b> or facts that are not in the text; (4) <b>too narrow</b> —
                    telling only one small part.</div>`,
            },
            {
                h: 'Charts, tables and news leads',
                html: `<p>Facts do not always come in sentences. Sometimes they come in a <b>chart</b>, a <b>table</b> or a <b>time line</b> — and
                    sometimes you need to turn sentences <i>into</i> a table. Good informers can go both ways.</p>
                    <div class="la-cols"><div><h4>Chart → paragraph</h4><ol><li>Open with a sentence that <b>hooks</b> the reader and covers the <b>whole</b> chart — not
                    <i>"This chart is about…"</i></li><li>Turn each row into a <b>full sentence</b>, in a sensible order (time order for a time line).</li>
                    <li>Explain any <b>special term</b> the first time you use it: <i>a glider, an aircraft with no engine</i>.</li><li>End with a <b>closing comment</b>.</li></ol></div>
                    <div><h4>Paragraph → table</h4><ol><li>Decide what goes in each column (event and time, item and price…).</li>
                    <li>Hunt for each fact in the paragraph.</li><li>Write <b>only the key fact</b> in the cell: <i>8:15</i>, not
                    <i>the first race starts at 8:15</i>.</li></ol></div></div>
                    <p><b>Taking notes</b> works the same way: write <b>key words only</b>, in your own words — <i>bats: wings = skin over finger bones</i> —
                    never whole copied sentences.</p>
                    <p><b>Reporting an event?</b> Reporters start with a <b>lead</b>: one sentence that answers the <b>5 Ws</b> —
                    <b>Who? What? When? Where?</b> and, if you can, <b>Why?</b></p>
                    <table><tr><th>Reporter's notes</th><th>Lead</th></tr>
                    <tr><td>Saturday / Elm Park / fourth graders / planted 30 trees / to shade the playground</td>
                    <td><span class="hl1">On Saturday</span>, <span class="hl2">fourth graders</span> <span class="hl3">planted 30 trees</span> <span class="hl4">in Elm Park</span> to shade the playground.</td></tr></table>
                    <div class="la-tip">Check a lead with your fingers: one finger each for who, what, when and where. Any finger left over? Add the missing W.</div>`,
            },
            {
                h: 'Putting it together: an informing checklist',
                html: `<ol><li><b>Plan</b> with an organizer: steps and materials for a how-to, topic sentence and facts for a report, the big
                    ideas for a summary.</li>
                    <li><b>Order</b>: how-to steps in the order you do them; summary ideas in the order they happened.</li>
                    <li><b>Check every sentence</b>: Is it true? Is it clear? Is it needed? Is it in my own words?</li>
                    <li><b>Cut</b> opinions, off-topic sentences, and tiny details.</li>
                    <li><b>Close</b> with a sentence that wraps it up.</li></ol>
                    <div class="la-tip"><b>Read it like a stranger.</b> Could someone who knows nothing about the topic follow your steps or
                    learn your facts? If not, add what is missing.</div>`,
            },
        ],
        summary: [
            { topic: 'How-to', points: ['Title, materials, steps in order', 'One action per step; exact words (what, how much, where)', 'First, Next, Then, Finally; a closing'] },
            { topic: 'Report paragraph', points: ['Topic sentence: not too broad or too narrow', 'Three or more facts; no opinions', 'Closing says the main idea in a new way', 'From a chart: hook, each row as a sentence, explain special terms', 'News lead: who, what, when, where (and why)'] },
            { topic: 'Sources', points: ['Trust books, encyclopedias, museums, experts', 'Quote = exact words in " "; paraphrase = one idea, new words', 'Never copy and call it yours'] },
            { topic: 'Summary', points: ['Main idea + key points, short, in order', 'Stories: Somebody–Wanted–But–So–Then', 'No tiny details, no opinions, no copying'] },
        ],
        examples: [
            {
                title: 'Put the steps in order', q: 'Put these steps for <b>building a snowman</b> in order: (A) Roll a small snowball and set it on top for the head. (B) Roll a big snowball for the bottom. (C) Press two stones into the head for eyes. (D) Roll a medium snowball and lift it onto the big one.',
                steps: ['Find the step that needs nothing before it: you must have a bottom first → <b>B</b>.', 'The medium ball goes onto the big one → <b>D</b>.', 'The head goes on top of the medium one → <b>A</b>.', 'The eyes go into the head, so the head must exist → <b>C</b>.'],
                answer: '<b>B, D, A, C</b>',
            },
            {
                title: 'Find the missing step', q: 'How to wash your hands: 1. Turn on the water and wet your hands. 2. ________ 3. Scrub your soapy hands for 20 seconds. 4. Rinse off all the soap.',
                steps: ['Step 3 talks about <i>soapy</i> hands, but no step adds soap.', 'So the missing step must put soap on the wet hands.'],
                answer: '<b>Rub soap onto your wet hands.</b>',
            },
            {
                title: 'Clear or vague?', q: 'Which step is clearer for making pancakes? (A) Put some stuff in it. (B) Pour one cup of milk into the bowl of flour.',
                steps: ['Ask the alien questions: What? How much? Where?', '(A) answers none of them: "stuff" and "it" could be anything.', '(B) says what (milk), how much (one cup), and where (into the bowl of flour).'],
                answer: '<b>(B)</b>',
            },
            {
                title: 'Fact or opinion in a report?', q: 'Which sentence does NOT belong in a report about sloths? (A) Sloths eat leaves. (B) Sloths are the funniest animals in the jungle. (C) Algae can grow in a sloth’s fur.',
                steps: ['A report uses facts that can be checked.', '(A) and (C) can be checked in a science book.', '(B) uses the opinion word <i>funniest</i>; someone else might disagree.'],
                answer: '<b>(B)</b> — it is an opinion.',
            },
            {
                title: 'Choose the topic sentence', q: 'Facts: Thick fat keeps them warm. Their wings work like flippers. Packed feathers keep water off their skin. Which is the best topic sentence? (A) Many animals live near the ocean. (B) Emperor penguins dive deep. (C) Penguins have special bodies for life in cold water.',
                steps: ['(A) is too broad: it is about many animals, not penguins.', '(B) is too narrow: it is one more detail.', '(C) covers all three facts: fat, flippers, and feathers are all body parts for cold water.'],
                answer: '<b>(C)</b>',
            },
            {
                title: 'Quote, paraphrase, or summary?', q: 'Source: "Insects have six legs, but spiders have eight." A student wrote: <i>A spider has eight legs, while an insect has only six.</i>',
                steps: ['No quotation marks, so it is not a quote.', 'It retells <b>one</b> sentence, about the same length, in new words.', 'It does not shrink a whole text down to its main idea, so it is not a summary.'],
                answer: '<b>Paraphrase</b>',
            },
            {
                title: 'Summarize a story', q: 'Summarize "The Missing Library Book": Jada can’t find her library book, which is due tomorrow. She thinks like a detective and finds it holding up her little brother’s blanket fort. She returns it on time.',
                steps: ['<b>Somebody:</b> Jada. <b>Wanted:</b> to return her book on time.', '<b>But:</b> she couldn’t find it. <b>So:</b> she thought like a detective.', '<b>Then:</b> she found it in her brother’s fort and returned it.', 'Leave out tiny details, like the encyclopedias next to it.'],
                answer: 'Jada needed to return a library book but couldn’t find it. She thought like a detective, found it holding up her brother’s fort, and returned it on time.',
            },
            {
                title: 'Write a 5 Ws lead', q: 'Notes: <b>Where:</b> at Lincoln Field / <b>Who:</b> the Riverside Rockets / <b>When:</b> last night / <b>What:</b> won the city soccer championship. Write the lead.',
                steps: ['Start with the when-part and a comma: <i>Last night,</i>', 'Add who and what: <i>the Riverside Rockets won the city soccer championship</i>', 'Finish with where: <i>at Lincoln Field</i>. Count the Ws: who, what, when, where — all four!'],
                answer: '<b>Last night, the Riverside Rockets won the city soccer championship at Lincoln Field.</b>',
            },
            {
                title: 'Paragraph to table', q: 'Fill in the table (Stop | Miles from home): <i>The first stop, a gas station, was 45 miles from home. We ate lunch at a diner 120 miles from home.</i>',
                steps: ['Find the first stop: the gas station. The number beside it is 45.', 'Find the second stop: the diner, at 120.', 'Write only the key facts in the cells.'],
                answer: '<b>Gas station | 45</b> and <b>Diner | 120</b>',
            },
        ],
        practice: [
            {
                id: 'order-steps', name: 'Put the steps in order', level: 1,
                directions: 'The steps are mixed up. Write the letters in the correct order, separated by commas.',
                gen(rng) {
                    const h = rng.pick(HOW);
                    let order;
                    do { order = rng.shuffle(h.steps.map((_, i) => i)); } while (order.every((v, i) => v === i));
                    const shown = order.map((si, k) => `<br>(${LET[k]}) ${h.steps[si]}`).join('');
                    const ans = h.steps.map((_, si) => LET[order.indexOf(si)]);
                    return {
                        topic: 'how-' + h.t,
                        q: `How to ${b(h.t)}:${shown}`,
                        ans: LA.seq(ans),
                        hint: 'Find the step that needs nothing done before it. Then ask: what has to happen next for the following step to make sense?',
                        sol: `In order: ${h.steps.map((s, i) => `${i + 1}. ${s}`).join(' ')}`,
                    };
                },
            },
            {
                id: 'fact-opinion', name: 'Fact or opinion?', level: 1,
                directions: 'Could this sentence go in a report? Write F if it is a fact or O if it is an opinion.',
                gen(rng) {
                    const isFact = rng.bool();
                    const s = rng.pick(isFact ? FACTS : OPS);
                    const w = !isFact && s.match(OPWORDS);
                    return {
                        q: s,
                        ans: LA.mc(null, isFact ? 'Fact' : 'Opinion', ['Fact', 'Opinion'], { keepOrder: true, inline: true }),
                        hint: 'Could you check it in a book or by measuring? Or does it tell what someone thinks or feels?',
                        sol: isFact ? 'It is a fact: it can be checked and proved, so it belongs in a report.' : `It is an opinion${w ? ` — the word <b>${w[0]}</b> tells what someone thinks` : ''}. Other people could disagree, so keep it out of a report.`,
                    };
                },
            },
            {
                id: 'time-word', name: 'Time-order words', level: 1,
                directions: 'Choose the time-order word that belongs in the blank.',
                gen(rng) {
                    const h = rng.pick(HOW);
                    const W = WORDS(h.steps.length);
                    const k = rng.pick([0, rng.int(1, W.length - 2), W.length - 1]);
                    const right = W[k];
                    const wrong = k === 0 ? ['Finally', 'After that'] : k === W.length - 1 ? ['First', 'To begin'] : ['To begin', 'Finally'];
                    return {
                        topic: 'how-' + h.t,
                        q: `How to ${h.t}: ${howPara(h, k)}`,
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: k === 0 ? 'Is this the first step, a middle step, or the last step?' : k === W.length - 1 ? 'Are there any steps after this one?' : 'Steps come before and after this one. Which word fits the middle?',
                        sol: k === 0 ? '<b>First</b> starts the directions.' : k === W.length - 1 ? '<b>Finally</b> signals the last step.' : `<b>${right}</b> fits a middle step; <i>To begin</i> only fits the start, and <i>Finally</i> only fits the end.`,
                    };
                },
            },
            {
                id: 'missing-step', name: 'Find the missing step', level: 2,
                directions: 'One step is missing. Choose the step that fills the gap.',
                gen(rng) {
                    const h = rng.pick(HOW);
                    const k = rng.int(1, h.steps.length - 2);
                    const others = HOW.filter(x => x !== h);
                    const other = rng.pick(others).steps[rng.int(1, 3)];
                    const already = h.steps[rng.pick([0, h.steps.length - 1])];
                    const list = h.steps.map((s, i) => `<br>${i + 1}. ${i === k ? LA.blank : s}`).join('');
                    return {
                        topic: 'how-' + h.t,
                        q: `How to ${b(h.t)}:${list}`,
                        ans: LA.mc(rng, h.steps[k], [other, already]),
                        hint: `Look at the steps just before and just after the blank. What must happen in between?`,
                        sol: `The missing step is "${h.steps[k]}" It fits between "${h.steps[k - 1]}" and "${h.steps[k + 1]}" The other choices belong to a different task or are already in the list.`,
                    };
                },
            },
            {
                id: 'clear-step', name: 'Clear or vague?', level: 2,
                directions: 'Choose the step that is clearest — the one a reader could follow exactly.',
                gen(rng) {
                    const [task, clear, vague] = rng.pick(CLEAR);
                    return {
                        q: `Which step is clearest for <b>${task}</b>?`,
                        ans: LA.mc(rng, clear, vague),
                        hint: 'Ask the alien questions: What exactly? How much or how long? Where?',
                        sol: `"${clear}" tells exactly what to do. The others leave the reader guessing what, how much, or where.`,
                    };
                },
            },
            {
                id: 'topic-sentence', name: 'Choose the topic sentence', level: 2,
                directions: 'Read the facts. Choose the best topic sentence for a report paragraph.',
                gen(rng) {
                    const s = rng.pick(SETS);
                    const facts = s.f.map(x => `<br>• ${x}`).join('');
                    return {
                        topic: 'set-' + s.t,
                        q: `Facts:${facts}<br>Best topic sentence?`,
                        ans: LA.mc(rng, s.ts, [s.broad, s.detail, announce(s)]),
                        hint: 'The topic sentence must cover ALL the facts — not too broad (about something bigger), not too narrow (just one detail), and not an announcement.',
                        sol: `"${s.ts}" covers all three facts. "${s.broad}" is too broad, "${s.detail}" is just one more detail, and "${announce(s)}" only announces the topic.`,
                    };
                },
            },
            {
                id: 'cut-sentence', name: 'What does not belong in the report?', level: 2,
                directions: 'Read the report paragraph. Choose the sentence that does NOT belong.',
                gen(rng) {
                    const s = rng.pick(SETS);
                    const opin = rng.bool();
                    const bad = opin ? s.opin : s.off;
                    const sents = s.f.slice();
                    sents.splice(rng.int(1, 3), 0, bad);
                    return {
                        topic: 'set-' + s.t,
                        q: `${s.ts} ${sents.join(' ')} ${s.close}`,
                        ans: LA.mc(rng, bad, s.f.slice()),
                        hint: 'Every sentence in a report must be a fact about the topic sentence. Look for an opinion or a sentence about something else.',
                        sol: opin ? `"${bad}" is an opinion, not a fact, so it does not belong in a report.` : `"${bad}" is a fact, but it is not about ${s.t}. It is off topic.`,
                    };
                },
            },
            {
                id: 'reliable', name: 'Choose a reliable source', level: 2,
                directions: 'Choose the source you should trust most for a report.',
                gen(rng) {
                    const [t, ex] = rng.pick(RTOPICS);
                    const right = rng.pick(goodSrc(t, ex));
                    return {
                        q: `You are writing a report about <b>${t}</b>. Which source is most reliable?`,
                        ans: LA.mc(rng, right, rng.sample(badSrc(t), 2)),
                        hint: 'Who wrote it? Do they know the topic? Are they trying to inform you, or to sell, joke, or guess?',
                        sol: `${LA.cap(right)} is written by people who know the topic and want to inform. Ads, cartoons, made-up stories, guesses, and posts with no name are not reliable.`,
                    };
                },
            },
            {
                id: 'qps', name: 'Quote, paraphrase, or summary?', level: 2,
                directions: 'Read the source and what a student wrote. Is the student’s sentence a quote, a paraphrase, or a summary?',
                gen(rng) {
                    const x = rng.pick(SRC);
                    const kind = rng.pick(['Quote', 'Paraphrase', 'Summary']);
                    const wrote = kind === 'Quote' ? `${x.a} writes, "${x.s[x.i]}"` : kind === 'Paraphrase' ? x.para : x.sum;
                    return {
                        topic: 'src-' + x.a,
                        q: `Source: ${srcHTML(x)}<br>Student wrote: <b>${wrote}</b>`,
                        ans: LA.mc(null, kind, ['Quote', 'Paraphrase', 'Summary'], { keepOrder: true, inline: true }),
                        hint: 'Quotation marks? Then it is exact words. No marks: does it retell ONE sentence in new words, or shrink the WHOLE source to its main idea?',
                        sol: kind === 'Quote' ? 'It copies the author’s exact words, in quotation marks, and names the author.' : kind === 'Paraphrase' ? `It retells one sentence ("${x.s[x.i]}") in new words, at about the same length.` : 'It shrinks the whole source down to its main idea in a short sentence.',
                    };
                },
            },
            {
                id: 'lead-5w', name: 'Choose the 5 Ws lead', level: 2,
                directions: 'A news report begins with a lead that answers Who? What? When? and Where? Circle the letter of the best lead.',
                gen(rng) {
                    const k = rng.int(0, LEADS.length - 1), L = LEADS[k];
                    if (rng.bool()) {
                        const noWhen = rng.bool();
                        const miss = noWhen ? 'When?' : 'Where?';
                        return {
                            topic: 'lead-' + k,
                            q: `This lead is missing one of the Ws. Which one? <i>${noWhen ? leadNoWhen(L) : leadNoWhere(L)}</i>`,
                            ans: LA.mc(null, miss, ['Who?', 'What?', 'When?', 'Where?'], { keepOrder: true, inline: true }),
                            hint: 'Find the who, the what, the day or time, and the place. Which one can you not find?',
                            sol: noWhen ? `It never says when it happened. A full lead: <i>${leadFull(L)}</i>` : `It never says where it happened. A full lead: <i>${leadFull(L)}</i>`,
                        };
                    }
                    return {
                        topic: 'lead-' + k,
                        q: `Which lead answers <b>who, what, when</b> and <b>where</b>?`,
                        ans: LA.mc(rng, leadFull(L), [leadNoWhen(L), leadNoWhere(L), leadNoWho(L)]),
                        hint: 'Check each choice for all four: a who, a what, a when (a day or time) and a where (a place).',
                        sol: `<i>${leadFull(L)}</i> Who: ${L[1]}. What: ${L[2]}. When: ${L[0]}. Where: ${L[3]}.${L[4] ? ` It even tells why: ${L[4]}.` : ''} Each other choice leaves out the when, the where or the who.`,
                    };
                },
            },
            {
                id: 'place-directions', name: 'Directions to a place', level: 2,
                directions: 'Which directions would get a visitor to the right place? Circle the letter.',
                gen(rng) {
                    const [dest, start, clear, half] = rng.pick(PLACES);
                    const vague = `Just head over that way. You can't miss ${dest}.`;
                    return {
                        topic: 'place-' + dest,
                        q: `A visitor at <b>${start}</b> wants to find <b>${dest}</b>. Which directions are clearest?`,
                        ans: LA.mc(rng, clear, [half, vague]),
                        hint: 'Good directions say which way to turn (left or right), how far (blocks, doors, steps) and what landmarks to look for.',
                        sol: 'The clearest directions give left and right, counts (blocks, doors, floors) and landmarks to watch for. The others leave the visitor guessing which way to turn or how far to go.',
                    };
                },
            },
            {
                id: 'para-table', name: 'Paragraph to table', level: 2, passage: true,
                directions: 'Read the paragraph. Pull out the facts and fill in the table.',
                gen(rng) {
                    const T = rng.pick(TABLES);
                    return {
                        title: T.title,
                        passage: `<p>${T.p}</p><p><i>Table columns: <b>${T.head[0]}</b> | <b>${T.head[1]}</b>. Write only the key fact for each row.</i></p>`,
                        items: T.rows.map(r => ({
                            q: `<b>${r[0]}</b> — ${T.head[1].toLowerCase()}:`,
                            ans: LA.text(r[1], r[2]),
                            hint: `Find <i>${r[0].replace(/ \(.*\)$/, '').toLowerCase()}</i> in the paragraph and look at the words right around it.`,
                            sol: `The paragraph gives ${r[1]} for ${r[0].toLowerCase()}. A table keeps just the key fact; the extra words are left behind.`,
                        })),
                    };
                },
            },
            {
                id: 'chart-read', name: 'Read a chart, plan a paragraph', level: 3, passage: true,
                directions: 'Read the chart. Answer the questions you would ask before turning it into a paragraph.',
                gen(rng) {
                    const C = rng.pick(CHARTS);
                    const table = chartTable(C);
                    const items = [
                        { q: C.look[0], ans: LA.text(C.look[1], C.look[2]), hint: 'Find the right row in the chart.', sol: `The chart shows <b>${C.look[1]}</b>.` },
                        {
                            q: 'Which is the best opening sentence for a paragraph about this chart?',
                            ans: LA.mc(rng, C.open[0], C.open.slice(1)),
                            hint: 'A good opening hooks the reader and covers the WHOLE chart. It does not just announce the topic or give one detail.',
                            sol: `"${C.open[0]}" sums up the whole chart in an interesting way. "${C.open[1]}" only announces the topic, and "${C.open[2]}" is just one detail.`,
                        },
                    ];
                    if (C.term) items.push({
                        q: 'Which word from the chart is a special term that you should explain the first time you use it?',
                        ans: LA.mc(rng, C.term[0], C.term[1], { inline: true }),
                        hint: 'Which word might a younger reader not know?',
                        sol: `<b>${C.term[0]}</b> is a special word. Explain it right away: "${C.term[0]}, ${C.term[2]}."`,
                    });
                    return { title: C.title, passage: table, items };
                },
            },
            {
                id: 'write-lead', name: 'Write a 5 Ws lead', level: 3,
                directions: 'Use the reporter\'s notes to write ONE lead sentence that answers who, what, when and where.',
                gen(rng) {
                    const k = rng.int(0, LEADS.length - 1), L = LEADS[k];
                    const notes = rng.shuffle([['When', L[0]], ['Who', L[1]], ['What', L[2]], ['Where', L[3]], ...(L[4] ? [['Why', L[4]]] : [])]);
                    return {
                        topic: 'lead-' + k,
                        q: `Notes: ${notes.map(([w, x]) => `<b>${w}:</b> ${x}`).join(' / ')}`,
                        ans: LA.open(leadFull(L), ['One sentence', 'It tells who, what, when and where' + (L[4] ? ' (and why)' : ''), 'It starts with a capital letter and ends with a period'], { lines: 2 }),
                        hint: 'Try this order: When, who, what, where. Put a comma after the when-part if it comes first.',
                        sol: 'Any order works if all the Ws are there and the sentence reads smoothly. Compare with the sample.',
                    };
                },
            },
            {
                id: 'paraphrase', name: 'Choose the best paraphrase', level: 3,
                directions: 'Choose the best paraphrase: same meaning, truly new words.',
                gen(rng) {
                    const x = rng.pick(SRC);
                    return {
                        topic: 'src-' + x.a,
                        q: `Sentence: <i>${x.s[x.i]}</i><br>Which is the best paraphrase?`,
                        ans: LA.mc(rng, x.para, [x.copy, x.wrong]),
                        hint: 'A paraphrase must keep the SAME meaning but use mostly DIFFERENT words. Check each choice for both.',
                        sol: `"${x.para}" keeps the meaning in new words. "${x.copy}" changes only a word or two, so it is still copying. "${x.wrong}" changes the meaning.`,
                    };
                },
            },
            {
                id: 'fix-order', name: 'Fix the directions', level: 3,
                directions: 'Two steps that are next to each other are switched. Write the numbers of the two steps, separated by a comma.',
                gen(rng) {
                    const h = rng.pick(HOW);
                    const k = rng.int(0, h.steps.length - 2);
                    const s = h.steps.slice();
                    [s[k], s[k + 1]] = [s[k + 1], s[k]];
                    return {
                        topic: 'how-' + h.t,
                        q: `How to ${b(h.t)}:${s.map((x, i) => `<br>${i + 1}. ${x}`).join('')}`,
                        ans: LA.set([String(k + 1), String(k + 2)]),
                        hint: 'Act out the steps in your head, one by one. Where do you get stuck because something has not happened yet?',
                        sol: `Steps ${k + 1} and ${k + 2} are switched: "${h.steps[k]}" must come before "${h.steps[k + 1]}"`,
                    };
                },
            },
            {
                id: 'summary-passage', name: 'Read and summarize', level: 3, passage: true,
                directions: 'Read the passage. Answer the questions, then write a summary.',
                gen(rng) {
                    const P = rng.pick(PASS);
                    const fic = P.kind === 'f';
                    return {
                        title: P.title,
                        passage: passHTML(P),
                        items: [
                            {
                                q: fic ? 'Which sentence best tells what the whole story is about?' : 'What is the passage mostly about?',
                                ans: LA.mc(rng, P.main[0], P.main[1]), hint: 'The main idea covers the WHOLE passage — not just one detail, and not something bigger than the passage.',
                                sol: `"${P.main[0]}" covers every paragraph. "${P.main[1][0]}" is only one detail, and "${P.main[1][1]}" is too broad.`,
                            },
                            {
                                q: 'Which is the best summary?', ans: LA.mc(rng, P.sum[0], P.sum[1]),
                                hint: 'A summary is short, uses your own words, keeps the big ideas, and adds no opinions.',
                                sol: `The best summary keeps only the big ideas, in a few sentences and new words. The choice that begins "${firstWords(P.sum[1][0])}…" copies sentences from the passage, the one that begins "${firstWords(P.sum[1][1])}…" is a list of small details, and "${P.sum[1][2]}" adds an opinion or gets the facts wrong.`,
                            },
                            {
                                q: 'Which detail is too small to put in a short summary?', ans: LA.mc(rng, P.tiny[0], P.tiny[1]),
                                hint: 'If you left this detail out, would a reader still understand what happened or what the passage teaches?',
                                sol: `"${P.tiny[0]}" is interesting, but the summary makes sense without it. The other two are key ideas.`,
                            },
                            {
                                q: fic ? 'Write a summary of the story using <b>Somebody – Wanted – But – So – Then</b>.' : 'Write a 2–3 sentence summary of the passage in your own words.',
                                ans: LA.open(P.sample, fic
                                    ? ['Names the main character (Somebody)', 'Tells what they wanted and the problem (Wanted, But)', 'Tells what they did and how it ended (So, Then)', 'Uses my own words, with no tiny details or opinions']
                                    : ['Starts with the main idea of the whole passage', 'Includes 2–3 key points, in order', 'Uses my own words — no copied sentences', 'Leaves out tiny details and my opinions'],
                                { lines: 4, organizer: fic ? SWBST_ORG : NF_ORG }),
                                hint: fic ? 'Who is the main character? What did they want? What got in the way? What did they do? How did it end?' : 'Start with what the whole passage is about. Then add the two or three most important points.',
                                sol: fic ? 'A good story summary names the main character, the goal, the problem, what they did, and how it ended, in a few sentences of your own. Compare with the sample.' : 'A good summary opens with what the whole passage is about and adds only the key points, in your own words. Compare with the sample.',
                            },
                        ],
                    };
                },
            },
            {
                id: 'write-report', name: 'Write a report paragraph', level: 3,
                directions: 'Use the facts to write an informative paragraph. Plan it in the organizer first.',
                gen(rng) {
                    if (rng.int(1, 3) === 1) {
                        const C = rng.pick(CHARTS);
                        const table = chartTable(C);
                        return {
                            topic: 'chart-' + C.title,
                            q: `Turn this chart into a report paragraph. <b>${C.title}</b>${table}`,
                            ans: LA.open(C.sample, ['An opening sentence that hooks the reader and covers the whole chart', 'Every row of the chart, as full sentences, in a sensible order', C.term ? `The special term <i>${C.term[0]}</i> explained the first time it is used` : 'Linking words (next, also, by, finally)', 'A closing comment'], { lines: 7, organizer: REPORT_ORG }),
                            hint: 'Start with what the whole chart shows. Then turn each row into a sentence. End with a comment about what it all means.',
                            sol: 'Compare with the sample: a hooking opening, the facts from the chart as full sentences, and a closing comment.',
                        };
                    }
                    const s = rng.pick(SETS);
                    return {
                        topic: 'set-' + s.t,
                        q: `Write a report paragraph about <b>${s.t}</b> using these facts:${s.f.map(x => `<br>• ${x}`).join('')}`,
                        ans: LA.open(reportSample(s), ['A topic sentence that covers all the facts', 'All three facts, in my own words', 'Linking words (also, in addition, for example)', 'No opinions', 'A closing sentence that says the main idea a new way'], { lines: 6, organizer: REPORT_ORG }),
                        hint: 'What do all three facts have in common? Put that in your topic sentence. Then give each fact and wrap it up.',
                        sol: 'Compare with the sample: topic sentence, three facts with linking words, and a closing.',
                    };
                },
            },
            {
                id: 'write-howto', name: 'Write how-to directions', level: 3,
                directions: 'Write clear how-to directions. Fill in the organizer first.',
                gen(rng) {
                    const p = rng.pick(HOWTO_PROMPTS);
                    return {
                        q: `Write directions that explain how to <b>${p.t}</b>.`,
                        ans: LA.open(p.s, ['A title that starts with "How to"', 'A list of materials', 'At least four steps in the right order, one action each', 'Time-order words (First, Next, Then, Finally)', 'Exact words: what, how much, where', 'A closing sentence'], { lines: 7, organizer: HOWTO_ORG }),
                        hint: 'Picture yourself doing it. What do you need? What do you do first? What comes after that? Did you skip anything?',
                        sol: 'Compare with the sample: materials first, numbered or time-ordered steps, exact words, and a closing.',
                    };
                },
            },
        ],
        assignment: [
            ['order-steps', 2], ['fact-opinion', 4], ['time-word', 3],
            ['missing-step', 3], ['clear-step', 3], ['topic-sentence', 3], ['cut-sentence', 2], ['reliable', 2], ['qps', 3],
            ['lead-5w', 3], ['place-directions', 2], ['para-table', 1],
            ['paraphrase', 2], ['fix-order', 2], ['chart-read', 1], ['summary-passage', 1], ['write-lead', 1], ['write-report', 1], ['write-howto', 1],
        ],
    });
})();
