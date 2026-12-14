/* Vocabulary · Step 5 · Word Groups: Categories, Collections & Subject Words (grades 3–5). */
(function () {
    'use strict';
    const b = LA.b;
    const blankIn = s => s.replace('___', LA.blank);
    const list = ws => ws.join(', ');

    // ── Categories ──────────────────────────────────────────────────────
    // name: finishes "They are all ___."  desc: what the members share.
    // nb: neighbor categories (members are tempting but clearly NOT in this group; checked to share no member
    //     and no meaning — e.g. fruits and trees are never neighbors, because a cherry is both).
    // broad: a true but too-wide name.  narrow: a too-narrow name; `not` lists members it clearly does not fit.
    const CATS = {
        fruit: { name: 'fruits', desc: 'the part of a plant that holds the seeds, often sweet and juicy', m: ['plum', 'mango', 'apricot', 'fig', 'melon', 'pear', 'cherry', 'peach', 'banana', 'grape'], nb: ['vegetable', 'grain', 'kitchen'], broad: 'foods', narrow: { name: 'citrus fruits', not: 'all' } },
        vegetable: { name: 'vegetables', desc: 'plant parts we eat, such as roots, leaves and stems, that are not sweet like fruit', m: ['carrot', 'spinach', 'turnip', 'celery', 'radish', 'potato', 'cabbage', 'onion', 'beet', 'lettuce', 'broccoli'], nb: ['fruit', 'grain', 'dessert'], broad: 'foods', narrow: { name: 'root vegetables', not: ['spinach', 'celery', 'cabbage', 'lettuce', 'broccoli'] } },
        grain: { name: 'grains', desc: 'grasses whose seeds we cook or grind into flour', m: ['wheat', 'rice', 'oats', 'barley', 'rye', 'millet'], nb: ['fruit', 'vegetable', 'tree', 'flower'], broad: 'plants' },
        dessert: { name: 'desserts', desc: 'sweet foods often eaten at the end of a meal', m: ['pie', 'cake', 'pudding', 'cupcake', 'cookie', 'brownie', 'sundae', 'tart'], nb: ['vegetable', 'grain', 'kitchen'], broad: 'foods', narrow: { name: 'frozen treats', not: ['pie', 'cake', 'pudding', 'cupcake', 'cookie', 'brownie', 'tart'] } },
        tool: { name: 'tools', desc: 'things that help you build or fix', m: ['hammer', 'wrench', 'pliers', 'chisel', 'drill', 'saw', 'screwdriver'], nb: ['instrument', 'furniture', 'clothing'], broad: 'objects', narrow: { name: 'cutting tools', not: ['hammer', 'wrench', 'pliers', 'screwdriver'] } },
        kitchen: { name: 'kitchen tools', desc: 'things that help you cook and prepare food', m: ['ladle', 'whisk', 'spatula', 'grater', 'colander', 'rolling pin', 'peeler'], nb: ['instrument', 'furniture', 'school', 'dessert'], broad: 'objects', narrow: { name: 'pots and pans', not: 'all' } },
        furniture: { name: 'pieces of furniture', desc: 'large things that make a room useful, like seats, tables and storage', m: ['stool', 'dresser', 'bench', 'cabinet', 'sofa', 'bookcase', 'desk', 'chair'], nb: ['tool', 'kitchen', 'instrument', 'vehicle'], broad: 'objects', narrow: { name: 'seats', not: ['dresser', 'cabinet', 'bookcase', 'desk'] } },
        clothing: { name: 'pieces of clothing', desc: 'things you wear on your body', m: ['vest', 'scarf', 'jacket', 'apron', 'sweater', 'shirt', 'skirt', 'coat', 'shorts', 'swimsuit'], nb: ['tool', 'body', 'school'], broad: 'objects', narrow: { name: 'winter clothing', not: ['apron', 'shorts', 'swimsuit'] } },
        footwear: { name: 'kinds of footwear', desc: 'things you wear on your feet', m: ['sandals', 'boots', 'slippers', 'sneakers', 'clogs', 'loafers'], nb: ['school', 'kitchen', 'instrument'], broad: 'clothing', narrow: { name: 'sports shoes', not: ['sandals', 'slippers', 'clogs', 'loafers'] } },
        instrument: { name: 'musical instruments', desc: 'things you play to make music', m: ['flute', 'cello', 'trumpet', 'drum', 'harp', 'violin', 'clarinet', 'tuba', 'banjo'], nb: ['tool', 'furniture', 'sport', 'kitchen'], broad: 'objects', narrow: { name: 'string instruments', not: ['flute', 'trumpet', 'drum', 'clarinet', 'tuba'] } },
        vehicle: { name: 'vehicles with wheels', desc: 'machines on wheels that carry people or things over land', m: ['van', 'tractor', 'tram', 'bus', 'truck', 'taxi', 'ambulance', 'motorcycle'], nb: ['furniture', 'instrument', 'building'], broad: 'things that move', narrow: { name: 'farm vehicles', not: ['tram', 'bus', 'taxi', 'ambulance', 'motorcycle'] } },
        boat: { name: 'boats', desc: 'things that carry people across water', m: ['canoe', 'raft', 'yacht', 'tugboat', 'kayak', 'ferry', 'sailboat'], nb: ['building', 'instrument', 'water'], broad: 'things that float', narrow: { name: 'sailboats', not: ['canoe', 'raft', 'tugboat', 'kayak', 'ferry'] } },
        building: { name: 'buildings', desc: 'structures with walls and a roof', m: ['barn', 'cabin', 'library', 'castle', 'lighthouse', 'school', 'hospital', 'museum'], nb: ['boat', 'vehicle', 'landform'], broad: 'places', narrow: { name: 'homes', not: ['library', 'school', 'hospital', 'museum'] } },
        house: { name: 'parts of a house', desc: 'the rooms and spaces inside a home', m: ['attic', 'pantry', 'cellar', 'hallway', 'kitchen', 'bedroom', 'closet', 'basement'], nb: ['body', 'landform', 'boat'], broad: 'places' },
        insect: { name: 'insects', desc: 'small animals with six legs and three body parts', m: ['beetle', 'moth', 'wasp', 'ant', 'grasshopper', 'ladybug', 'butterfly', 'dragonfly', 'flea'], nb: ['bird', 'reptile', 'fish', 'mammal'], broad: 'animals', narrow: { name: 'beetles', not: ['moth', 'wasp', 'ant', 'grasshopper', 'butterfly', 'dragonfly', 'flea'] } },
        bird: { name: 'birds', desc: 'animals with feathers, wings and a beak', m: ['robin', 'heron', 'sparrow', 'falcon', 'penguin', 'owl', 'parrot', 'eagle', 'ostrich', 'pelican'], nb: ['insect', 'mammal', 'reptile', 'fish'], broad: 'animals', narrow: { name: 'birds of prey', not: ['robin', 'heron', 'sparrow', 'penguin', 'parrot', 'ostrich', 'pelican'] } },
        mammal: { name: 'mammals', desc: 'animals with hair or fur that feed their babies milk', m: ['otter', 'bat', 'whale', 'fox', 'camel', 'rabbit', 'horse', 'elephant', 'squirrel', 'dolphin'], nb: ['bird', 'reptile', 'fish', 'insect'], broad: 'animals', narrow: { name: 'sea mammals', not: ['bat', 'fox', 'camel', 'rabbit', 'horse', 'elephant', 'squirrel'] } },
        reptile: { name: 'reptiles', desc: 'animals with dry, scaly skin whose bodies stay the temperature of the air around them', m: ['lizard', 'tortoise', 'python', 'gecko', 'crocodile', 'turtle', 'iguana', 'cobra', 'alligator'], nb: ['bird', 'mammal', 'fish', 'insect'], broad: 'animals', narrow: { name: 'snakes', not: ['lizard', 'tortoise', 'gecko', 'crocodile', 'turtle', 'iguana', 'alligator'] } },
        fish: { name: 'fish', desc: 'animals with gills and fins that live in water', m: ['salmon', 'trout', 'tuna', 'cod', 'goldfish', 'shark', 'catfish', 'eel'], nb: ['mammal', 'reptile', 'bird', 'insect'], broad: 'animals', narrow: { name: 'sharks', not: ['salmon', 'trout', 'tuna', 'cod', 'goldfish', 'catfish', 'eel'] } },
        tree: { name: 'trees', desc: 'tall plants with a woody trunk', m: ['oak', 'maple', 'pine', 'willow', 'birch', 'elm', 'cedar', 'spruce'], nb: ['flower', 'grain', 'vegetable'], broad: 'plants', narrow: { name: 'evergreen trees', not: ['maple', 'willow', 'birch', 'elm'] } },
        flower: { name: 'flowers', desc: 'the bright blooms of plants', m: ['tulip', 'daisy', 'lily', 'rose', 'poppy', 'sunflower', 'daffodil', 'orchid'], nb: ['tree', 'grain'], broad: 'plants' },
        weather: { name: 'kinds of weather', desc: 'what the air and sky are doing', m: ['sleet', 'fog', 'hail', 'drizzle', 'frost', 'snow', 'thunder', 'rain'], nb: ['landform', 'feeling', 'water', 'season'] },
        landform: { name: 'landforms', desc: 'natural shapes of the land on Earth', m: ['valley', 'cliff', 'canyon', 'plateau', 'mountain', 'hill', 'island', 'peninsula'], nb: ['water', 'building', 'weather'], broad: 'places', narrow: { name: 'mountains', not: ['valley', 'canyon', 'island', 'peninsula'] } },
        water: { name: 'bodies of water', desc: 'places filled with water', m: ['pond', 'bay', 'creek', 'ocean', 'lagoon', 'lake', 'river', 'sea'], nb: ['landform', 'weather', 'boat'], broad: 'places', narrow: { name: 'salt water', not: ['pond', 'creek', 'river'] } },
        metal: { name: 'metals', desc: 'hard, shiny materials from the earth that carry heat and electricity', m: ['iron', 'copper', 'silver', 'tin', 'gold', 'aluminum', 'nickel'], nb: ['gem', 'solid'], broad: 'materials', narrow: { name: 'precious metals', not: ['iron', 'copper', 'tin', 'aluminum', 'nickel'] } },
        gem: { name: 'gems', desc: 'rare, beautiful stones that are cut and polished for jewelry', m: ['ruby', 'emerald', 'diamond', 'sapphire', 'topaz', 'amethyst', 'garnet'], nb: ['metal', 'planet'], broad: 'minerals' },
        flat: { name: 'flat shapes', desc: 'shapes you can draw on paper; they have no thickness', m: ['oval', 'rectangle', 'triangle', 'square', 'circle', 'hexagon', 'pentagon', 'rhombus'], nb: ['solid', 'unit'], broad: 'shapes', narrow: { name: 'four-sided shapes', not: ['oval', 'triangle', 'circle', 'hexagon', 'pentagon'] } },
        solid: { name: 'solid shapes', desc: 'shapes that take up space and can be held, like a box or a ball', m: ['cube', 'cone', 'sphere', 'cylinder', 'pyramid', 'prism'], nb: ['flat', 'unit', 'metal'], broad: 'shapes', narrow: { name: 'spheres', not: ['cube', 'cone', 'cylinder', 'pyramid', 'prism'] } },
        unit: { name: 'units of measure', desc: 'amounts we use to measure length, weight or liquid', m: ['inch', 'liter', 'gram', 'mile', 'ounce', 'meter', 'centimeter', 'gallon', 'kilogram', 'quart'], nb: ['measure', 'flat', 'solid'], narrow: { name: 'units of length', not: ['liter', 'gram', 'ounce', 'gallon', 'kilogram', 'quart'] } },
        measure: { name: 'measuring tools', desc: 'tools that tell how long, how heavy, how hot or how much time', m: ['ruler', 'scale', 'thermometer', 'clock', 'measuring cup', 'tape measure', 'stopwatch', 'yardstick'], nb: ['unit', 'instrument', 'furniture'], broad: 'tools', narrow: { name: 'tools that measure time', not: ['ruler', 'scale', 'thermometer', 'measuring cup', 'tape measure', 'yardstick'] } },
        worker: { name: 'workers', desc: 'people named by the job they do', m: ['plumber', 'baker', 'pilot', 'surgeon', 'carpenter', 'farmer', 'chef', 'nurse', 'firefighter', 'mechanic'], nb: ['relative', 'feeling'], broad: 'people', narrow: { name: 'medical workers', not: ['plumber', 'baker', 'pilot', 'carpenter', 'farmer', 'chef', 'firefighter', 'mechanic'] } },
        relative: { name: 'relatives', desc: 'members of your family', m: ['aunt', 'nephew', 'cousin', 'grandparent', 'uncle', 'niece', 'sister', 'brother'], nb: ['worker', 'baby'], broad: 'people', narrow: { name: 'cousins', not: ['aunt', 'nephew', 'grandparent', 'uncle', 'niece', 'sister', 'brother'] } },
        feeling: { name: 'feelings', desc: 'what you feel inside', m: ['pride', 'envy', 'joy', 'worry', 'anger', 'fear', 'sadness', 'surprise'], nb: ['sense', 'weather', 'color'] },
        sense: { name: 'senses', desc: 'the ways your body learns about the world', m: ['sight', 'hearing', 'touch', 'taste', 'smell'], nb: ['feeling', 'body'] },
        body: { name: 'body parts', desc: 'parts of the human body', m: ['elbow', 'ankle', 'wrist', 'knee', 'shoulder', 'chin', 'thumb', 'forehead'], nb: ['clothing', 'sense', 'house'] },
        planet: { name: 'planets', desc: 'large worlds that travel around the sun', m: ['Mars', 'Venus', 'Saturn', 'Jupiter', 'Neptune', 'Earth'], nb: ['continent', 'gem', 'country'], broad: 'objects in space' },
        continent: { name: 'continents', desc: 'the largest areas of land on Earth', m: ['Africa', 'Asia', 'Europe', 'Antarctica', 'North America', 'South America'], nb: ['country', 'planet'], broad: 'places' },
        country: { name: 'countries', desc: 'lands with their own government and flag', m: ['Mexico', 'Canada', 'Japan', 'Brazil', 'Egypt', 'India', 'Kenya', 'Peru', 'France'], nb: ['continent', 'planet'], broad: 'places', narrow: { name: 'countries in Asia', not: ['Mexico', 'Canada', 'Brazil', 'Kenya', 'Peru', 'France'] } },
        season: { name: 'seasons', desc: 'the four parts of the year', m: ['spring', 'summer', 'autumn', 'winter'], nb: ['month', 'weather'] },
        month: { name: 'months', desc: 'the twelve parts of the calendar year', m: ['January', 'February', 'March', 'April', 'June', 'August', 'October', 'December'], nb: ['season', 'planet'] },
        color: { name: 'colors', desc: 'shades you can see, like red or blue', m: ['crimson', 'scarlet', 'turquoise', 'beige', 'maroon', 'teal', 'indigo', 'magenta'], nb: ['feeling', 'flat', 'sense'] },
        school: { name: 'school supplies', desc: 'things students use for schoolwork', m: ['pencil', 'eraser', 'notebook', 'crayon', 'glue stick', 'binder', 'marker', 'backpack'], nb: ['kitchen', 'clothing', 'footwear'], broad: 'objects', narrow: { name: 'writing tools', not: ['eraser', 'notebook', 'glue stick', 'binder', 'backpack'] } },
        home: { name: 'animal homes', desc: 'places where animals live or shelter', m: ['nest', 'den', 'burrow', 'hive', 'lodge', 'stable', 'kennel', 'coop'], nb: ['baby', 'body'], broad: 'places', narrow: { name: 'homes underground', not: ['nest', 'hive', 'lodge', 'stable', 'kennel', 'coop'] } },
        baby: { name: 'baby animals', desc: 'the young of animals', m: ['calf', 'cub', 'foal', 'kitten', 'puppy', 'chick', 'lamb', 'fawn', 'joey', 'duckling', 'piglet', 'tadpole'], nb: ['home', 'relative'], broad: 'animals', narrow: { name: 'baby birds', not: ['calf', 'cub', 'foal', 'kitten', 'puppy', 'lamb', 'fawn', 'joey', 'piglet', 'tadpole'] } },
        sport: { name: 'sports', desc: 'games and activities played for exercise or to compete', m: ['tennis', 'hockey', 'archery', 'judo', 'soccer', 'golf', 'volleyball', 'swimming', 'skiing'], nb: ['instrument', 'feeling', 'school'], broad: 'activities', narrow: { name: 'team sports', not: ['archery', 'judo', 'golf', 'swimming', 'skiing'] } },
    };
    const CK = Object.keys(CATS);
    // Self-check: no word may sit in two categories.
    (() => {
        const seen = {};
        for (const k of CK) for (const w of CATS[k].m) {
            if (seen[w]) throw new Error(`vocabulary-05: "${w}" is in ${seen[w]} and ${k}`);
            seen[w] = k;
        }
        for (const k of CK) for (const n of CATS[k].nb) if (!CATS[n]) throw new Error(`vocabulary-05: unknown neighbor ${n}`);
    })();
    const nm = k => CATS[k].name;
    /** Four members of category k (if `notAllNarrow`, at least one the narrow name does not fit). */
    function members(rng, k, n, notAllNarrow) {
        const C = CATS[k];
        for (;;) {
            const s = rng.sample(C.m, n);
            if (!notAllNarrow || !C.narrow || C.narrow.not === 'all' || s.some(w => C.narrow.not.includes(w))) return s;
        }
    }
    const theyAre = k => `They are all ${nm(k)}: ${CATS[k].desc}.`;

    // ── Ladders: general → specific (each word is a kind of the word before it) ──
    const LADDERS = [
        ['animal', 'mammal', 'dog', 'beagle'], ['animal', 'insect', 'beetle', 'ladybug'], ['animal', 'bird', 'owl', 'barn owl'],
        ['animal', 'reptile', 'snake', 'rattlesnake'], ['animal', 'fish', 'shark', 'hammerhead shark'], ['animal', 'mammal', 'bear', 'polar bear'],
        ['living thing', 'plant', 'flower', 'tulip'], ['living thing', 'animal', 'mammal', 'whale'], ['living thing', 'plant', 'tree', 'oak'],
        ['plant', 'tree', 'evergreen', 'pine'], ['food', 'fruit', 'berry', 'raspberry'], ['food', 'vegetable', 'root vegetable', 'carrot'],
        ['food', 'dessert', 'pie', 'apple pie'], ['food', 'dairy food', 'cheese', 'cheddar'], ['person', 'worker', 'teacher', 'music teacher'],
        ['person', 'relative', 'grandparent', 'grandmother'], ['person', 'worker', 'farmer', 'dairy farmer'], ['place', 'building', 'shop', 'bakery'],
        ['place', 'building', 'house', 'cabin'], ['place', 'landform', 'mountain', 'volcano'], ['place', 'body of water', 'ocean', 'Pacific Ocean'],
        ['place', 'body of water', 'river', 'Mississippi River'], ['vehicle', 'aircraft', 'airplane', 'jet'], ['clothing', 'footwear', 'boot', 'rain boot'],
        ['object', 'musical instrument', 'string instrument', 'violin'], ['object', 'toy', 'ball', 'basketball'], ['object', 'container', 'box', 'lunchbox'],
        ['activity', 'sport', 'team sport', 'soccer'], ['activity', 'game', 'board game', 'chess'], ['color', 'blue', 'dark blue', 'navy'],
        ['furniture', 'seat', 'chair', 'armchair'], ['tool', 'cutting tool', 'saw', 'hacksaw'], ['weather', 'storm', 'snowstorm', 'blizzard'],
        ['shape', 'polygon', 'quadrilateral', 'square'], ['liquid', 'drink', 'juice', 'orange juice'], ['event', 'celebration', 'party', 'birthday party'],
        ['object in space', 'planet', 'gas giant', 'Jupiter'],
    ];

    // ── Part or kind? [x, y, 'part' | 'kind'] ──
    const PK = [
        ['petal', 'flower', 'part'], ['wheel', 'car', 'part'], ['page', 'book', 'part'], ['branch', 'tree', 'part'], ['fin', 'fish', 'part'],
        ['wing', 'bird', 'part'], ['beak', 'bird', 'part'], ['roof', 'house', 'part'], ['chapter', 'book', 'part'], ['stem', 'flower', 'part'],
        ['lens', 'camera', 'part'], ['sail', 'sailboat', 'part'], ['string', 'guitar', 'part'], ['hoof', 'horse', 'part'], ['paw', 'dog', 'part'],
        ['yolk', 'egg', 'part'], ['peel', 'banana', 'part'], ['seed', 'apple', 'part'], ['screen', 'laptop', 'part'], ['sleeve', 'shirt', 'part'],
        ['heel', 'shoe', 'part'], ['chimney', 'house', 'part'], ['engine', 'car', 'part'], ['claw', 'crab', 'part'], ['spoke', 'wheel', 'part'],
        ['handle', 'mug', 'part'], ['trunk', 'tree', 'part'], ['tusk', 'elephant', 'part'], ['shell', 'turtle', 'part'], ['eraser', 'pencil', 'part'],
        ['crust', 'pizza', 'part'], ['mane', 'lion', 'part'], ['whisker', 'cat', 'part'], ['antenna', 'beetle', 'part'], ['mast', 'ship', 'part'],
        ['tulip', 'flower', 'kind'], ['convertible', 'car', 'kind'], ['novel', 'book', 'kind'], ['salmon', 'fish', 'kind'], ['eagle', 'bird', 'kind'],
        ['cottage', 'house', 'kind'], ['kayak', 'boat', 'kind'], ['violin', 'musical instrument', 'kind'], ['sandal', 'shoe', 'kind'], ['hammer', 'tool', 'kind'],
        ['mango', 'fruit', 'kind'], ['poodle', 'dog', 'kind'], ['oak', 'tree', 'kind'], ['dictionary', 'book', 'kind'], ['goldfish', 'fish', 'kind'],
        ['parrot', 'bird', 'kind'], ['sneaker', 'shoe', 'kind'], ['cabin', 'house', 'kind'], ['canoe', 'boat', 'kind'], ['spinach', 'vegetable', 'kind'],
        ['tiger', 'cat', 'kind'], ['jet', 'airplane', 'kind'], ['atlas', 'book', 'kind'], ['cello', 'musical instrument', 'kind'], ['beagle', 'dog', 'kind'],
        ['maple', 'tree', 'kind'], ['daisy', 'flower', 'kind'], ['trout', 'fish', 'kind'], ['blizzard', 'storm', 'kind'], ['ladybug', 'beetle', 'kind'],
        ['python', 'snake', 'kind'], ['banjo', 'musical instrument', 'kind'],
    ];

    // ── Collective nouns: [noun, accepted group words (first = usual), clearly wrong group words] ──
    const COLL = [
        ['wolves', ['pack'], ['pod', 'gaggle', 'bouquet', 'school', 'fleet']], ['lions', ['pride'], ['pod', 'gaggle', 'flock', 'school', 'fleet']],
        ['cattle', ['herd'], ['pod', 'swarm', 'gaggle', 'school', 'deck']], ['elephants', ['herd'], ['flock', 'swarm', 'gaggle', 'school', 'bouquet']],
        ['sheep', ['flock', 'herd'], ['pod', 'swarm', 'school', 'pride', 'deck']], ['geese', ['gaggle', 'flock'], ['pod', 'herd', 'pride', 'school', 'deck']],
        ['fish', ['school', 'shoal'], ['herd', 'pride', 'gaggle', 'flock', 'troop']], ['bees', ['swarm', 'hive', 'colony'], ['herd', 'pod', 'pride', 'gaggle', 'flock']],
        ['ants', ['colony', 'army', 'swarm'], ['pod', 'herd', 'pride', 'gaggle', 'flock']], ['puppies', ['litter'], ['pod', 'gaggle', 'swarm', 'fleet', 'school']],
        ['kittens', ['litter'], ['pod', 'gaggle', 'swarm', 'herd', 'school']], ['whales', ['pod', 'school', 'herd'], ['gaggle', 'swarm', 'pride', 'flock', 'litter']],
        ['dolphins', ['pod', 'school', 'herd'], ['gaggle', 'swarm', 'pride', 'flock', 'litter']], ['monkeys', ['troop'], ['pod', 'gaggle', 'school', 'flock', 'fleet']],
        ['kangaroos', ['mob', 'troop', 'herd'], ['pod', 'gaggle', 'school', 'flock', 'swarm']], ['camels', ['caravan', 'herd'], ['pod', 'gaggle', 'school', 'flock', 'swarm']],
        ['locusts', ['swarm', 'plague'], ['herd', 'pod', 'pride', 'gaggle', 'school']], ['cows', ['herd'], ['pod', 'swarm', 'gaggle', 'school', 'flight']],
        ['birds', ['flock', 'flight'], ['herd', 'pod', 'pride', 'school', 'litter']], ['deer', ['herd'], ['pod', 'swarm', 'gaggle', 'school', 'fleet']],
        ['piglets', ['litter'], ['pod', 'gaggle', 'swarm', 'fleet', 'school']], ['chicks', ['brood', 'clutch'], ['herd', 'pod', 'pride', 'school', 'fleet']],
        ['sailors', ['crew'], ['herd', 'bouquet', 'pod', 'flight', 'galaxy']], ['players', ['team', 'squad'], ['herd', 'bouquet', 'pod', 'flight', 'gaggle']],
        ['singers', ['choir', 'chorus'], ['fleet', 'herd', 'pod', 'deck', 'grove']], ['musicians', ['band', 'orchestra'], ['fleet', 'herd', 'pod', 'deck', 'grove']],
        ['actors', ['cast', 'troupe', 'company'], ['fleet', 'pod', 'deck', 'grove', 'swarm']], ['students', ['class'], ['fleet', 'pod', 'deck', 'grove', 'bouquet']],
        ['soldiers', ['army', 'troop', 'unit'], ['fleet', 'bouquet', 'deck', 'pod', 'gaggle']], ['people', ['crowd'], ['fleet', 'bouquet', 'deck', 'pod', 'flight']],
        ['ships', ['fleet'], ['herd', 'choir', 'bouquet', 'pride', 'litter']], ['grapes', ['bunch', 'cluster'], ['herd', 'fleet', 'choir', 'pride', 'flight']],
        ['bananas', ['bunch', 'hand'], ['herd', 'fleet', 'choir', 'pride', 'pod']], ['keys', ['bunch', 'ring', 'set'], ['herd', 'fleet', 'choir', 'pride', 'pod']],
        ['flowers', ['bouquet', 'bunch', 'bed'], ['herd', 'fleet', 'deck', 'pride', 'crew']], ['cards', ['deck', 'pack'], ['herd', 'fleet', 'bouquet', 'pride', 'pod']],
        ['trees', ['grove', 'forest', 'stand'], ['herd', 'fleet', 'deck', 'pride', 'choir']], ['mountains', ['range', 'chain'], ['herd', 'fleet', 'deck', 'bouquet', 'choir']],
        ['islands', ['chain', 'group'], ['herd', 'deck', 'bouquet', 'choir', 'pride']], ['stars', ['galaxy', 'cluster', 'constellation'], ['herd', 'fleet', 'deck', 'pod', 'choir']],
        ['stairs', ['flight'], ['herd', 'fleet', 'deck', 'bouquet', 'pride']], ['cookies', ['batch'], ['herd', 'fleet', 'choir', 'pride', 'pod']],
        ['sticks', ['bundle'], ['herd', 'fleet', 'choir', 'pride', 'pod']], ['shoes', ['pair'], ['herd', 'fleet', 'choir', 'pride', 'bouquet']],
        ['hay', ['bale'], ['herd', 'fleet', 'choir', 'pride', 'deck']],
    ];
    const COLL_NOTE = {
        pack: 'Wolves live and hunt together in a pack.', pride: 'A pride is a family group of lions.', herd: 'A herd is a big group of grazing animals that move together.',
        flock: 'A flock is a group of birds or sheep.', gaggle: 'A gaggle is a group of geese, often noisy, on the ground.', school: 'A school of fish swims together as one.',
        swarm: 'A swarm is a large, buzzing group of insects on the move.', colony: 'A colony is a group of insects that live and work together.', litter: 'A litter is all the babies born to one mother at the same time.',
        pod: 'A pod is a group of whales or dolphins that swim together.', troop: 'A troop is a group of monkeys (or soldiers).', mob: 'In Australia, a group of kangaroos is called a mob.',
        caravan: 'A caravan is a line of camels (and travelers) crossing a desert.', brood: 'A brood is a family of young birds hatched together.',
        crew: 'A crew is a group of people who work together on a ship or plane.', team: 'A team is a group of players on the same side.', choir: 'A choir is a group of singers.',
        band: 'A band is a group of musicians who play together.', cast: 'The cast is all the actors in a play or movie.', class: 'A class is a group of students who learn together.',
        army: 'An army is a large group of soldiers.', crowd: 'A crowd is a large group of people.', fleet: 'A fleet is a group of ships (or cars, planes or buses) under one owner.',
        bunch: 'A bunch is a group of things growing or held together.', bouquet: 'A bouquet is a bunch of flowers arranged to give as a gift.', deck: 'A deck is a full set of playing cards.',
        grove: 'A grove is a small group of trees.', range: 'A range is a long line of mountains.', chain: 'A chain is a line of things linked together, like islands in a row.',
        galaxy: 'A galaxy is a huge system of billions of stars.', flight: 'A flight of stairs is a set of steps between two floors.', batch: 'A batch is the amount baked at one time.',
        bundle: 'A bundle is a group of things tied together.', pair: 'A pair is a set of two that go together.', bale: 'A bale is a big tied-up block of hay.',
    };

    // ── Where would you find it? ──
    const PLACES = { kitchen: 'in a kitchen', workshop: 'in a workshop', garden: 'in a garden', doctor: "in a doctor's office", barn: 'in a barn', studio: 'in an art studio', ship: 'on a ship', lab: 'in a science lab', theater: 'in a theater', camp: 'at a campsite', airport: 'at an airport' };
    // Places that share things (tools in a barn and a workshop…) are never offered together.
    const CLASH = [['garden', 'barn'], ['workshop', 'barn'], ['workshop', 'garden'], ['kitchen', 'camp'], ['doctor', 'lab'], ['theater', 'studio'], ['workshop', 'studio'], ['garden', 'camp'], ['workshop', 'ship']];
    const clash = (a, c) => CLASH.some(([x, y]) => (x === a && y === c) || (x === c && y === a));
    const WHERE = [
        ['a ladle', 'kitchen', 'a big, deep spoon for serving soup'], ['a whisk', 'kitchen', 'a tool of wire loops for beating eggs or cream'],
        ['a colander', 'kitchen', 'a bowl with holes for draining pasta'], ['a spatula', 'kitchen', 'a flat tool for flipping pancakes'],
        ['a grater', 'kitchen', 'a metal tool with sharp holes for shredding cheese'], ['a rolling pin', 'kitchen', 'a roller for flattening dough'],
        ['a wrench', 'workshop', 'a tool for turning nuts and bolts'], ['a chisel', 'workshop', 'a metal blade for shaping wood or stone'],
        ['a vise', 'workshop', 'a clamp that holds wood steady while you saw or drill'], ['sandpaper', 'workshop', 'rough paper for smoothing wood'],
        ['pliers', 'workshop', 'a tool for gripping and bending wire'], ['a trowel', 'garden', 'a small hand shovel for planting'],
        ['a hoe', 'garden', 'a long-handled tool for chopping weeds'], ['a trellis', 'garden', 'a frame that climbing plants grow on'],
        ['compost', 'garden', 'rotted leaves and food scraps that feed the soil'], ['a watering can', 'garden', 'a can with a spout for watering plants'],
        ['a stethoscope', 'doctor', 'a tool for listening to your heart and lungs'], ['a tongue depressor', 'doctor', 'a flat wooden stick that holds your tongue down so the doctor can see your throat'],
        ['an eye chart', 'doctor', 'a chart of letters for testing eyesight'], ['hay', 'barn', 'dried grass that horses and cows eat'],
        ['a saddle', 'barn', 'a leather seat for riding a horse'], ['a pitchfork', 'barn', 'a big fork for lifting hay'],
        ['a trough', 'barn', 'a long, open box that holds food or water for animals'], ['a bridle', 'barn', "the straps on a horse's head used to guide it"],
        ['an easel', 'studio', 'a stand that holds a painting while the artist works'], ['a palette', 'studio', 'a board for mixing paints'],
        ['a smock', 'studio', 'a loose shirt that keeps paint off your clothes'], ['a kiln', 'studio', 'a very hot oven for hardening clay pots'],
        ['an anchor', 'ship', 'a heavy hook that keeps a ship from drifting'], ['a rudder', 'ship', 'a flat blade at the back that steers'],
        ['a porthole', 'ship', 'a small round window in the side of a ship'], ['a mast', 'ship', 'a tall pole that holds up the sails'],
        ['a gangplank', 'ship', 'a board for walking on and off a ship'], ['a test tube', 'lab', 'a thin glass tube for holding liquids in experiments'],
        ['a beaker', 'lab', 'a glass cup with measuring marks, used in experiments'], ['a petri dish', 'lab', 'a shallow dish for growing tiny living things'],
        ['a Bunsen burner', 'lab', 'a small gas burner for heating things in experiments'], ['a spotlight', 'theater', 'a bright lamp aimed at one performer'],
        ['a box office', 'theater', 'a booth where tickets are sold'], ['an orchestra pit', 'theater', 'a sunken space in front of the stage where musicians play'],
        ['a sleeping bag', 'camp', 'a padded bag you sleep in outdoors'], ['a canteen', 'camp', 'a bottle for carrying water on a hike'],
        ['a tent', 'camp', 'a cloth shelter held up by poles'], ['a runway', 'airport', 'a long strip where planes take off and land'],
        ['a control tower', 'airport', 'a tall building where workers guide planes'], ['a baggage claim', 'airport', 'the place where you pick up suitcases after a flight'],
    ];

    // ── Subject words ──────────────────────────────────────────────────
    // w, subject, child-friendly meaning, sentence with ___ (all choices fit its grammar), near neighbors, amb = belongs to more than one subject.
    // pl: the sentence needs the plural; choices get -s.
    const SUBJ = [
        // Math
        { w: 'sum', s: 'math', d: 'the answer when you add', t: 'The ___ of 8 and 5 is 13.', nb: ['difference', 'product'] },
        { w: 'difference', s: 'math', d: 'the answer when you subtract', t: 'The ___ between 12 and 7 is 5.', nb: ['sum', 'quotient'] },
        { w: 'product', s: 'math', d: 'the answer when you multiply', t: 'The ___ of 6 and 4 is 24.', nb: ['sum', 'quotient'] },
        { w: 'quotient', s: 'math', d: 'the answer when you divide', t: 'When you divide 20 by 4, the ___ is 5.', nb: ['product', 'remainder'] },
        { w: 'remainder', s: 'math', d: 'the amount left over after you divide', t: '17 divided by 5 is 3, with a ___ of 2.', nb: ['quotient', 'difference'] },
        { w: 'factor', s: 'math', d: 'a number you multiply by another number to get a product', t: '3 is a ___ of 12, because 3 × 4 = 12.', nb: ['multiple', 'remainder'] },
        { w: 'multiple', s: 'math', d: 'a number you get when you multiply a number by 1, 2, 3 and so on', t: '15 is a ___ of 5, because 5 × 3 = 15.', nb: ['factor', 'remainder'] },
        { w: 'digit', s: 'math', d: 'any one of the ten number symbols 0 to 9', t: 'In the number 482, the ___ 8 is in the tens place.', nb: ['fraction', 'decimal'] },
        { w: 'numerator', s: 'math', d: 'the top number of a fraction', t: 'In the fraction 3/4, the ___ is 3.', nb: ['denominator', 'quotient'] },
        { w: 'denominator', s: 'math', d: 'the bottom number of a fraction', t: 'In the fraction 2/5, the ___ is 5; it tells how many equal parts make a whole.', nb: ['numerator', 'remainder'] },
        { w: 'fraction', s: 'math', d: 'a number with a top and a bottom number, like 3/4, that names part of a whole', t: 'The ___ 1/4 stands for one of four equal parts.', nb: ['decimal', 'digit'] },
        { w: 'decimal', s: 'math', d: 'a number written with a point, like 0.5 or 2.75', t: 'One half written as a ___ is 0.5.', nb: ['fraction', 'remainder'] },
        { w: 'estimate', s: 'math', d: 'a careful guess that is close to the exact answer', t: "I didn't count every bean, but my ___ is about 50 beans in the jar.", nb: ['equation', 'remainder'] },
        { w: 'equation', s: 'math', d: 'a number sentence with an equals sign, like 5 + 3 = 8', t: 'The number sentence 9 − 4 = 5 is an ___.', nb: ['estimate', 'angle'] },
        { w: 'perimeter', s: 'math', d: 'the distance all the way around a flat shape', t: 'To find the ___ of the garden, add up the lengths of all four sides of the fence.', nb: ['area', 'volume'] },
        { w: 'area', s: 'math', d: 'the amount of flat space a shape covers, measured in square units', t: 'To know how much carpet will cover the floor, find the ___ in square feet.', nb: ['perimeter', 'volume'] },
        { w: 'volume', s: 'math', d: 'the amount of space inside a solid shape', t: 'The ___ of the box tells how many small cubes will fit inside it.', nb: ['area', 'perimeter'] },
        { w: 'angle', s: 'math', d: 'the opening between two lines that meet at a point, measured in degrees', t: 'A square corner is a right ___ of 90 degrees.', nb: ['vertex', 'equation'] },
        { w: 'vertex', s: 'math', d: 'a corner point where two or more lines or edges meet', t: 'A cube has eight corner points, and each corner point is called a ___.', nb: ['face', 'perimeter'] },
        { w: 'parallel', s: 'math', d: 'always the same distance apart, so the lines never meet', t: 'Railroad tracks are ___ lines; they run side by side and never meet.', nb: ['perpendicular', 'equal'] },
        { w: 'perpendicular', s: 'math', d: 'meeting to make square corners (right angles)', t: 'The two streets cross at square corners, so they are ___.', nb: ['parallel', 'equal'] },
        { w: 'radius', s: 'math', d: 'a line from the center of a circle to its edge', t: 'The ___ of the wheel goes from its center out to its edge, only halfway across.', nb: ['diameter', 'perimeter'] },
        { w: 'diameter', s: 'math', d: 'a line straight across a circle through its center', t: 'The ___ of the pizza goes all the way across it, through the middle.', nb: ['radius', 'perimeter'] },
        { w: 'polygon', s: 'math', d: 'a closed flat shape with three or more straight sides', t: 'Every ___ is a closed shape with straight sides, like a triangle or a hexagon.', nb: ['sphere', 'circle'] },
        { w: 'symmetry', s: 'math', d: 'when one half of a shape matches the other half, like a mirror image', t: "A butterfly's wings show ___: the left side matches the right side.", nb: ['perimeter', 'volume'], amb: true },
        { w: 'data', s: 'math', d: 'facts or numbers that are collected and studied', t: 'We made a bar graph of the ___ we collected about favorite fruits.', nb: ['estimate', 'symmetry'], amb: true },
        { w: 'average', s: 'math', d: 'the number you get when you add a set of numbers and divide by how many there are', t: 'The ___ of 2, 4 and 9 is 5.', nb: ['sum', 'product'] },
        // Science
        { w: 'organism', s: 'science', d: 'any living thing', t: 'Scientists use the word ___ for any living thing, from a germ to a whale.', nb: ['habitat', 'mineral'] },
        { w: 'habitat', s: 'science', d: 'the natural home of a plant or animal', t: 'The hot, sandy desert is the ___ of the camel.', nb: ['organism', 'orbit'] },
        { w: 'adapt', s: 'science', d: 'to change over time to fit a place or way of life', t: 'Over many years, animals ___ to their surroundings, like the arctic fox that grows white fur for winter.', nb: ['evaporate', 'condense'] },
        { w: 'predator', s: 'science', d: 'an animal that hunts other animals for food', t: 'The owl is the ___, and the mouse it hunts is its prey.', nb: ['prey', 'herbivore'] },
        { w: 'prey', s: 'science', d: 'an animal that is hunted by other animals for food', t: 'The rabbit is the ___ of the fox, which hunts it.', nb: ['predator', 'habitat'] },
        { w: 'herbivore', s: 'science', d: 'an animal that eats only plants', t: 'Cows and deer eat only plants, so they are ___.', nb: ['carnivore', 'omnivore'], pl: true },
        { w: 'carnivore', s: 'science', d: 'an animal that eats only or mostly meat', t: 'Lions and wolves eat meat, so they are ___.', nb: ['herbivore', 'omnivore'], pl: true },
        { w: 'omnivore', s: 'science', d: 'an animal that eats both plants and meat', t: 'Bears eat berries, fish and insects, so they are ___.', nb: ['herbivore', 'carnivore'], pl: true },
        { w: 'extinct', s: 'science', d: 'no longer living anywhere on Earth', t: 'Dinosaurs like T. rex are ___; none are alive today.', nb: ['endangered', 'adapted'] },
        { w: 'endangered', s: 'science', d: 'in danger of dying out', t: 'Only a few thousand tigers are left in the wild, so tigers are ___.', nb: ['extinct', 'adapted'] },
        { w: 'fossil', s: 'science', d: 'the remains or print of a living thing from long ago, hardened in rock', t: 'We found the ___ of an ancient fern pressed into the rock.', nb: ['mineral', 'habitat'] },
        { w: 'evaporate', s: 'science', d: 'to change from a liquid into a gas', t: 'On a hot day, the puddle will ___ and disappear into the air.', nb: ['condense', 'freeze'] },
        { w: 'condense', s: 'science', d: 'to change from a gas into a liquid', t: 'Water vapor in the air will ___ into drops on a cold glass of lemonade.', nb: ['evaporate', 'melt'] },
        { w: 'erosion', s: 'science', d: 'the slow wearing away of land by water, wind or ice', t: 'Over thousands of years, ___ by the river carved a deep canyon.', nb: ['evaporation', 'gravity'], amb: true },
        { w: 'orbit', s: 'science', d: 'the curved path an object travels around a planet or star', t: 'Earth takes one year to travel once around the sun in its ___.', nb: ['gravity', 'habitat'] },
        { w: 'gravity', s: 'science', d: 'the force that pulls things toward Earth (and toward each other)', t: 'When you drop a ball, ___ pulls it down to the ground.', nb: ['friction', 'energy'] },
        { w: 'friction', s: 'science', d: 'the rubbing force that slows moving things down', t: 'When you rub your hands together, ___ makes them warm.', nb: ['gravity', 'matter'] },
        { w: 'energy', s: 'science', d: 'the power to make things move, change or work', t: 'Food gives your body the ___ it needs to run and play.', nb: ['matter', 'friction'] },
        { w: 'matter', s: 'science', d: 'anything that takes up space and has mass', t: 'Solids, liquids and gases are the three states of ___.', nb: ['energy', 'friction'] },
        { w: 'circuit', s: 'science', d: 'a complete loop that electricity flows around', t: 'The bulb lit up when we closed the ___ by connecting the last wire.', nb: ['orbit', 'magnet'] },
        { w: 'magnet', s: 'science', d: 'a piece of metal that pulls iron and steel toward it', t: 'The ___ picked up the paper clips but not the plastic buttons.', nb: ['circuit', 'fossil'] },
        { w: 'weather', s: 'science', d: 'what the air is like at one place and time: hot or cold, rainy or dry', t: 'The ___ today is cold and rainy, so bring an umbrella.', nb: ['climate', 'erosion'], amb: true },
        { w: 'climate', s: 'science', d: 'the usual weather of a place over many years', t: "Scientists study thirty years of records to describe a region's ___.", nb: ['weather', 'habitat'], amb: true },
        { w: 'hypothesis', s: 'science', d: 'an idea or guess that you can test', t: 'My ___ is that plants grow faster with more sunlight; now I will test it.', nb: ['experiment', 'conclusion'] },
        { w: 'experiment', s: 'science', d: 'a careful test to find out whether an idea is true', t: 'To test our idea, we set up the ___ with two plants: one in the sun and one in the shade.', nb: ['hypothesis', 'conclusion'] },
        { w: 'conclusion', s: 'science', d: 'what you decide after studying the results of a test', t: 'After looking at the results, we wrote our ___: sunlight does help plants grow.', nb: ['hypothesis', 'experiment'] },
        { w: 'mineral', s: 'science', d: 'a natural solid from the earth that was never alive, like quartz or salt', t: 'Quartz is a ___ found in many kinds of rock.', nb: ['fossil', 'magnet'] },
        { w: 'vertebrate', s: 'science', d: 'an animal with a backbone', t: 'Fish, frogs and snakes all have backbones, so they are ___.', nb: ['invertebrate', 'herbivore'], pl: true },
        { w: 'invertebrate', s: 'science', d: 'an animal without a backbone', t: 'Worms, jellyfish and insects have no backbone, so they are ___.', nb: ['vertebrate', 'carnivore'], pl: true },
        { w: 'photosynthesis', s: 'science', d: 'the way green plants use sunlight, water and air to make their own food', t: 'Through ___, leaves use sunlight, water and air to make sugar.', nb: ['evaporation', 'erosion'] },
        { w: 'life cycle', s: 'science', d: 'the stages a living thing goes through from birth to adult', t: 'Egg, caterpillar, pupa and butterfly are the stages of the butterfly ___.', nb: ['food chain', 'orbit'] },
        { w: 'food chain', s: 'science', d: 'a path that shows which living thing eats which', t: 'Grass → rabbit → fox is a short ___.', nb: ['life cycle', 'circuit'] },
        // Social studies
        { w: 'continent', s: 'social studies', d: "one of Earth's seven largest areas of land", t: 'Africa is the second-largest ___ on Earth.', nb: ['country', 'peninsula'], amb: true },
        { w: 'border', s: 'social studies', d: 'the line where one place ends and another begins', t: 'The river forms the ___ between the two states.', nb: ['capital', 'equator'] },
        { w: 'capital', s: 'social studies', d: "the city where a state's or country's government meets", t: 'Sacramento is the ___ of California.', nb: ['border', 'continent'] },
        { w: 'equator', s: 'social studies', d: 'the imaginary line around the middle of Earth', t: 'Places near the ___ get strong, direct sunlight all year long.', nb: ['border', 'longitude'], amb: true },
        { w: 'hemisphere', s: 'social studies', d: 'one half of Earth', t: 'The United States is in the Northern ___.', nb: ['equator', 'continent'], amb: true },
        { w: 'latitude', s: 'social studies', d: 'imaginary lines that run east and west and tell how far north or south a place is', t: 'Lines of ___ run east and west, side by side with the equator.', nb: ['longitude', 'border'], amb: true },
        { w: 'longitude', s: 'social studies', d: 'imaginary lines that run from the North Pole to the South Pole and tell how far east or west a place is', t: 'Lines of ___ run from the North Pole to the South Pole.', nb: ['latitude', 'border'], amb: true },
        { w: 'peninsula', s: 'social studies', d: 'land with water on three sides', t: 'Because water surrounds it on three sides, Florida is a ___.', nb: ['plateau', 'delta'], amb: true },
        { w: 'island', s: 'social studies', d: 'land with water all around it', t: 'You can reach the ___ only by boat or plane, because water surrounds it on every side.', nb: ['peninsula', 'plateau'], amb: true },
        { w: 'plateau', s: 'social studies', d: 'a large area of high, flat land', t: 'The ___ rose high above the valley, but its top was as flat as a table.', nb: ['canyon', 'delta'], amb: true },
        { w: 'delta', s: 'social studies', d: 'flat land built up where a river drops mud and sand at its mouth', t: 'The river drops sand and mud where it meets the sea, building a ___.', nb: ['canyon', 'plateau'], amb: true },
        { w: 'rural', s: 'social studies', d: 'in the countryside, away from cities', t: 'In our ___ town, there are more cows than people.', nb: ['urban', 'capital'] },
        { w: 'urban', s: 'social studies', d: 'in or about a city', t: 'The ___ neighborhood was full of tall buildings, subways and busy sidewalks.', nb: ['rural', 'colonial'] },
        { w: 'citizen', s: 'social studies', d: 'an official member of a country, with rights such as voting', t: 'Every ___ who is 18 or older may vote in the election.', nb: ['immigrant', 'ancestor'] },
        { w: 'election', s: 'social studies', d: 'a time when people choose leaders by voting', t: "Voters will choose a new mayor in next month's ___.", nb: ['colony', 'culture'] },
        { w: 'tax', s: 'social studies', d: 'money people pay to the government for things like roads and schools', t: 'Part of the money from each sale goes to the city as ___ to pay for roads and parks.', nb: ['goods', 'services'] },
        { w: 'colony', s: 'social studies', d: 'a settlement ruled by a faraway country', t: 'Virginia began in 1607 as an English ___.', nb: ['capital', 'citizen'] },
        { w: 'immigrant', s: 'social studies', d: 'a person who moves to a new country to live there', t: 'Grandpa left Vietnam to start a new life here; he is proud to be an ___.', nb: ['ancestor', 'explorer'] },
        { w: 'ancestor', s: 'social studies', d: 'a family member who lived long ago', t: 'Our oldest known family ___ lived in Ghana more than two hundred years ago.', nb: ['immigrant', 'citizen'] },
        { w: 'decade', s: 'social studies', d: 'a period of ten years', t: 'There are ten years in a ___.', nb: ['century', 'colony'], amb: true },
        { w: 'century', s: 'social studies', d: 'a period of one hundred years', t: 'There are one hundred years in a ___.', nb: ['decade', 'colony'], amb: true },
        { w: 'culture', s: 'social studies', d: 'the way of life of a group of people: their food, music, holidays and beliefs', t: "Food, music and holidays are all part of a people's ___.", nb: ['climate', 'colony'] },
        { w: 'goods', s: 'social studies', d: 'things that are made or grown to be sold', t: 'Toys, shoes and apples are ___ that people buy and sell.', nb: ['services', 'taxes'] },
        { w: 'services', s: 'social studies', d: 'work that people do for others, usually for pay', t: 'Haircuts, bus rides and dog walking are ___ that people pay for.', nb: ['goods', 'taxes'] },
        { w: 'import', s: 'social studies', d: 'to bring goods in from another country to sell', t: 'Few bananas grow in our country, so we ___ them from countries where they grow.', nb: ['export', 'elect'] },
        { w: 'export', s: 'social studies', d: 'to send goods out to sell in another country', t: 'Farmers in Brazil grow lots of coffee and ___ it to countries all over the world.', nb: ['import', 'elect'] },
        { w: 'natural resource', s: 'social studies', d: 'something useful that comes from nature, like water, wood or coal', t: 'Water, wood and coal are each a ___, because they come from nature and people use them.', nb: ['service', 'colony'] },
        { w: 'democracy', s: 'social studies', d: 'a government in which the people rule by voting', t: 'In a ___, citizens choose their leaders by voting.', nb: ['colony', 'culture'] },
        { w: 'governor', s: 'social studies', d: 'the elected leader of a state', t: 'The ___ leads the whole state, while a mayor leads just one city.', nb: ['mayor', 'citizen'] },
        { w: 'mayor', s: 'social studies', d: 'the leader of a city or town', t: "Our town's ___ cut the ribbon to open the new library.", nb: ['governor', 'ancestor'] },
    ];
    const SW = Object.fromEntries(SUBJ.map(x => [x.w, x]));
    const MEMORY = {
        perimeter: 'Hear the word <i>rim</i> in pe<b>rim</b>eter: it is the rim around a shape.',
        area: 'Area is what a rug would cover.',
        volume: 'Volume is what you could pour inside.',
        numerator: '<b>N</b>umerator = <b>N</b>orth (on top); <b>D</b>enominator = <b>D</b>own.',
        denominator: '<b>D</b>enominator = <b>D</b>own (on the bottom).',
        latitude: 'Lat-itude lines lie <b>flat</b>, like the rungs of a ladder.',
        longitude: '<b>Long</b>itude lines are <b>long</b>: they reach from pole to pole.',
        parallel: 'The two l\'s in para<b>ll</b>el are parallel lines themselves.',
        import: '<b>Im</b>port brings goods <b>in</b>; <b>ex</b>port sends them out (like an <b>ex</b>it).',
        export: '<b>Ex</b>port sends goods out, like an <b>ex</b>it.',
        weather: 'Climate is what you expect; weather is what you get today.',
        climate: 'Climate is what you expect; weather is what you get today.',
        herbivore: '<i>Herb</i> = plant: herbivores eat plants.', carnivore: '<i>Carn</i> = meat (as in <i>chili con carne</i>).', omnivore: '<i>Omni</i> = all: omnivores eat all kinds of food.',
        radius: 'A radius is like a ray shining out from the center.', diameter: '<i>Dia</i> means "across": the diameter goes all the way across.',
        evaporate: 'E-vapor-ate: liquid turns into vapor and goes up.', condense: 'Condense: vapor squeezes back into drops.',
        predator: 'A predator preys on others: it is the hunter.', prey: 'Prey is the one that gets caught.',
        rural: 'Rural = rows of crops; urban = big city.', urban: 'Urban = big city; rural = countryside.',
        decade: 'A decathlon has ten events; a decade has ten years.', century: 'A cent is one hundredth of a dollar; a century is one hundred years.',
    };
    const memo = w => MEMORY[w] ? ' ' + MEMORY[w] : '';
    // Which school subject? Only words that clearly belong to one.
    const WHICH = SUBJ.filter(x => !x.amb);

    // ── Words with a second life (everyday meaning vs subject meaning) ──
    // [word, meaning A, meaning B, sentence using A, sentence using B]
    const LIVES = [
        ['table', 'a chart of facts or numbers set out in rows and columns', 'a piece of furniture with a flat top and legs', 'Use the multiplication <b>table</b> to find 7 × 8.', 'Please put the forks on the <b>table</b> for dinner.'],
        ['product', 'the answer to a multiplication problem', 'something that is made to be sold', 'The <b>product</b> of 9 and 3 is 27.', 'This store sells a new cleaning <b>product</b> for windows.'],
        ['volume', 'the amount of space inside something', 'how loud a sound is', 'The <b>volume</b> of the fish tank is 20 gallons.', 'Please turn down the <b>volume</b> on the TV.'],
        ['key', 'a box on a map that explains what the symbols mean', 'a small metal tool that opens a lock', 'Check the map <b>key</b> to see which symbol stands for a campground.', 'I used my <b>key</b> to unlock the front door.'],
        ['scale', 'a line on a map that shows how map distances compare with real distances', 'a tool for weighing things', 'The map <b>scale</b> shows that one inch stands for ten miles.', 'The nurse weighed me on the <b>scale</b>.'],
        ['plot', 'the events that happen in a story', 'a small piece of land', 'The <b>plot</b> of the mystery had a surprising twist at the end.', 'We grow beans in a garden <b>plot</b> behind the school.'],
        ['capital', "the city where a state's or country's government meets", 'a big letter, like A or B', 'Austin is the <b>capital</b> of Texas.', 'Begin every name with a <b>capital</b>.'],
        ['conductor', 'a material that lets heat or electricity pass through it easily', 'the leader of an orchestra or band', 'Copper is a good <b>conductor</b>, so it is used in electric wires.', 'The <b>conductor</b> raised her baton, and the orchestra began to play.'],
        ['cell', 'one of the tiny building blocks that all living things are made of', 'one of the small, six-sided spaces in a honeycomb', 'Under the microscope we saw a single <b>cell</b> from an onion skin.', 'Each wax <b>cell</b> of the honeycomb was filled with honey.'],
        ['matter', 'anything that takes up space and has mass', 'a problem or trouble', 'Rocks, water and air are all made of <b>matter</b>.', '"What\'s the <b>matter</b>?" Mom asked when she saw my sad face.'],
        ['solution', 'a mixture in which one thing dissolves evenly into another', 'the answer to a problem', 'When the salt dissolved, the water became a salty <b>solution</b>.', 'After an hour, we found the <b>solution</b> to the riddle.'],
        ['current', 'a flow of water, air or electricity', 'happening now; up to date', "The river's strong <b>current</b> carried the leaf away.", 'Our class reads a newspaper to learn about <b>current</b> events.'],
        ['mean', 'the average: add the numbers, then divide by how many there are', 'unkind', 'The <b>mean</b> of 4, 6 and 8 is 6.', 'It was <b>mean</b> to laugh at his drawing.'],
        ['face', 'a flat side of a solid shape', 'the front of the head', 'A cube has six square <b>faces</b>.', 'She washed her <b>face</b> before bed.'],
        ['yard', 'a unit of length equal to three feet', 'the land around a house', 'The ribbon is one <b>yard</b> long, which is the same as three feet.', 'The kids played tag in the <b>yard</b> after school.'],
        ['foot', 'a unit of length equal to twelve inches', 'the part of the body you stand on', 'The ruler is one <b>foot</b> long, so it shows twelve inches.', 'Ava hopped across the room on one <b>foot</b>.'],
        ['bank', 'the land along the side of a river', 'a business that keeps money safe', 'We sat on the grassy <b>bank</b> and watched the river flow by.', 'Dad took his savings to the <b>bank</b>.'],
        ['mouth', 'the place where a river flows into a larger body of water', 'the opening in the face used for eating and talking', 'The river widens at its <b>mouth</b>, where it meets the ocean.', "Don't talk with your <b>mouth</b> full!"],
        ['plate', "one of the giant slabs of rock that make up Earth's outer layer", 'a flat dish for food', "An earthquake can happen when one of Earth's <b>plates</b> slides past another.", 'He piled three pancakes on his <b>plate</b>.'],
        ['legend', 'a box that explains the symbols on a map', 'an old story that has been told for many years and may not be true', 'The map <b>legend</b> shows that a tiny tent means a campsite.', 'An old <b>legend</b> says a giant built the hills.'],
        ['range', 'the difference between the greatest and least numbers in a set', 'a long row of mountains', 'In the numbers 3, 8 and 12, the <b>range</b> is 9.', 'Snow covered every peak of the mountain <b>range</b>.'],
        ['odd', 'not able to be split into two equal groups of whole numbers, like 3, 5 or 7', 'strange or unusual', 'Seven is an <b>odd</b> number.', 'There was an <b>odd</b> smell coming from the closet.'],
        ['even', 'able to be split into two equal groups of whole numbers, like 2, 4 or 6', 'flat and smooth', 'Ten is an <b>even</b> number.', 'Dad smoothed the frosting until the top of the cake was <b>even</b>.'],
        ['operation', 'a math action such as adding, subtracting, multiplying or dividing', 'a treatment in which a doctor repairs something inside the body', 'Which <b>operation</b> would you use to share 12 apples equally among 4 friends?', 'After the <b>operation</b> on her knee, Grandma walked with crutches for a month.'],
        ['degree', 'a unit for measuring temperature or the size of an angle', 'an award a college gives to a student who finishes its studies', 'Water freezes at 32 <b>degrees</b> Fahrenheit.', 'My aunt earned a college <b>degree</b> in nursing.'],
        ['power', 'electricity or energy that makes machines work', 'the strength or right to control others', 'The storm knocked out the <b>power</b>, so all the lights went off.', 'The king had the <b>power</b> to make the laws.'],
    ];
    // Words that belong to two different groups: [word, [group, sentence], [group, sentence] (, [group, sentence])]
    const TWO = [
        ['orange', ['fruits', 'I peeled an <b>orange</b> and shared the juicy slices with my sister.'], ['colors', 'The sky turned bright <b>orange</b> at sunset.']],
        ['bat', ['animals', 'A <b>bat</b> flew out of the cave at dusk to hunt moths.'], ['sports equipment', 'Lena swung the <b>bat</b> and hit a home run.']],
        ['crane', ['birds', 'A <b>crane</b> waded through the marsh on its long, thin legs.'], ['machines', 'A tall <b>crane</b> lifted steel beams to the top of the new building.']],
        ['mouse', ['animals', 'The barn cat chased a <b>mouse</b> under the hay.'], ['computer parts', 'Click the <b>mouse</b> to open the game.']],
        ['date', ['fruits', 'Grandpa snacked on a sticky, sweet <b>date</b>.'], ['calendar words', 'What is the <b>date</b> of your birthday party?']],
        ['cricket', ['insects', 'A <b>cricket</b> chirped all night under my window.'], ['sports', 'In England and India, many people play <b>cricket</b> with a bat and a ball.']],
        ['squash', ['vegetables', 'We roasted a yellow <b>squash</b> for dinner.'], ['sports', 'My uncle plays <b>squash</b>, hitting a small rubber ball against the walls of a court.']],
        ['ruler', ['measuring tools', 'Use a <b>ruler</b> to draw a straight line that is six inches long.'], ['leaders', 'The queen was a wise <b>ruler</b> who kept her land at peace.']],
        ['trunk', ['animal body parts', 'The elephant sprayed water with its <b>trunk</b>.'], ['car parts', 'We packed our suitcases in the <b>trunk</b> of the car.'], ['tree parts', 'An owl lived in a hollow in the tree\'s <b>trunk</b>.']],
        ['palm', ['trees', 'Coconuts grow at the top of a tall <b>palm</b>.'], ['body parts', 'She held the tiny bird in the <b>palm</b> of her hand.']],
        ['lime', ['fruits', 'Squeeze a <b>lime</b> over the tacos for a sour kick.'], ['colors', 'Her new backpack is a bright shade of <b>lime</b>.']],
        ['kiwi', ['birds', 'At night, a <b>kiwi</b> pokes its long beak into the soil to find worms.'], ['fruits', 'I sliced a fuzzy brown <b>kiwi</b> into my fruit salad.']],
        ['pupil', ['parts of the eye', 'The <b>pupil</b> of your eye gets smaller in bright light.'], ['people at school', 'Each <b>pupil</b> in Ms. Diaz\'s class wrote a poem.']],
        ['boxer', ['dogs', 'Our <b>boxer</b> wagged its stubby tail and barked at the mail carrier.'], ['athletes', 'The <b>boxer</b> wore red gloves into the ring.']],
        ['club', ['sports equipment', 'The golfer chose a <b>club</b> and hit the ball onto the green.'], ['groups of people', 'Maria joined the chess <b>club</b> at school.']],
        ['mole', ['animals', 'A <b>mole</b> dug tunnels under our lawn.'], ['spots on the skin', 'Grandma has a small brown <b>mole</b> on her cheek.']],
        ['violet', ['flowers', 'A tiny <b>violet</b> bloomed in the shade of the oak.'], ['colors', 'She painted her bedroom walls a soft shade of <b>violet</b>.']],
        ['fan', ['machines', 'Turn on the <b>fan</b>; it is hot in here!'], ['people', 'Every <b>fan</b> in the stadium jumped up and cheered.']],
        ['star', ['objects in space', 'The sun is the closest <b>star</b> to Earth.'], ['famous people', 'The movie <b>star</b> signed autographs for her fans.']],
        ['spring', ['seasons', 'Tulips bloom in the <b>spring</b>.'], ['machine parts', 'The <b>spring</b> inside the pen pushes the tip back up.']],
        ['iris', ['flowers', 'A purple <b>iris</b> grew beside the garden pond.'], ['parts of the eye', 'The eye doctor looked closely at the blue <b>iris</b> around my pupil.']],
        ['pitcher', ['containers', 'Pour the lemonade from the <b>pitcher</b> into the cups.'], ['baseball players', 'The <b>pitcher</b> threw a fast ball to the batter.']],
        ['diamond', ['gems', 'The ring had one sparkling <b>diamond</b> in the middle.'], ['shapes', 'Turn a square on its corner and it looks like a <b>diamond</b>.']],
        ['pen', ['writing tools', 'Sign your name with a blue <b>pen</b>.'], ['animal homes', 'The pigs rolled in the mud in their <b>pen</b>.']],
        ['chest', ['body parts', 'Rest your hand on your <b>chest</b> to feel your heartbeat.'], ['containers', "The pirate's <b>chest</b> was full of gold coins."]],
        ['nail', ['building supplies', 'Hammer the <b>nail</b> into the board.'], ['body parts', 'She painted each <b>nail</b> on her hand a different color.']],
        ['calf', ['baby animals', 'The <b>calf</b> stayed close to its mother cow.'], ['body parts', 'Kai stretched the <b>calf</b> of his leg before the race.']],
        ['seal', ['animals', 'A <b>seal</b> barked from the rocks and slid into the waves.'], ['things that close', 'Break the <b>seal</b> on the jar before you open it.']],
    ];
    const ALLGROUPS = [...new Set(TWO.flatMap(t => t.slice(1).map(g => g[0])))];
    // Groups too close to offer as an extra wrong choice for a given right group.
    const NEAR = { animals: ['birds', 'insects', 'dogs', 'baby animals'], birds: ['animals'], insects: ['animals'], dogs: ['animals'], 'baby animals': ['animals'],
        'body parts': ['animal body parts', 'parts of the eye'], 'parts of the eye': ['body parts'], 'animal body parts': ['body parts'], fruits: ['trees', 'vegetables'], trees: ['fruits', 'tree parts'], 'tree parts': ['trees'],
        people: ['famous people', 'athletes', 'leaders', 'baseball players', 'groups of people', 'people at school'], 'famous people': ['people', 'athletes'], athletes: ['people', 'famous people', 'baseball players'],
        leaders: ['people'], 'baseball players': ['people', 'athletes'], 'groups of people': ['people'], 'people at school': ['people'], machines: ['machine parts', 'computer parts'], 'machine parts': ['machines'], 'computer parts': ['machines'],
        'sports equipment': ['sports'], sports: ['sports equipment'], containers: ['things that close'], 'things that close': ['containers'], vegetables: ['fruits'], flowers: ['colors'], colors: ['flowers'] };
    const nearTo = g => NEAR[g] || [];

    LA.register({
        course: 'vocabulary',
        id: 5,
        goals: [
            'Sort words into <b>groups</b>, name the group exactly, and find the word that does not belong — and say <i>why</i>.',
            'Climb the <b>general-to-specific ladder</b> (animal → bird → owl → barn owl) and tell a <b>part</b> from a <b>kind</b>.',
            'Use <b>collective nouns</b> such as <i>a pack of wolves</i> and <i>a fleet of ships</i>.',
            'Learn the key <b>subject words</b> of math, science and social studies, and keep near-neighbors like <i>area</i> and <i>perimeter</i> apart.',
            'Notice when an everyday word has a <b>second life</b> as a subject word (<i>table, product, key, volume</i>).',
        ],
        reminder: 'A group name is the general word; the members are specific words. Test a group with "They are all ___." For an odd one out, name what the OTHER words share. Subject words have exact meanings — check which subject you are in.',
        tutorial: [
            {
                h: 'Words live in groups',
                html: `<p>Your brain does not keep words in a long, messy list. It keeps them in <b>groups</b>, like drawers in a desk.
                    <i>Hammer, wrench</i> and <i>saw</i> go in one drawer; <i>robin, owl</i> and <i>penguin</i> go in another. A group of things that
                    share something is called a <b>category</b>.</p>
                    <table><tr><th>Category (general word)</th><th>Members (specific words)</th></tr>
                    <tr><td>tools</td><td>hammer, wrench, pliers, chisel</td></tr>
                    <tr><td>birds</td><td>robin, heron, falcon, penguin</td></tr>
                    <tr><td>bodies of water</td><td>pond, creek, bay, lagoon</td></tr>
                    <tr><td>feelings</td><td>pride, envy, joy, worry</td></tr></table>
                    <div class="la-key"><b>The group test:</b> finish the sentence "<b>They are all ___.</b>" If every word fits, you have found the group:
                    <i>plum, mango, fig, pear</i> — they are all <b>fruits</b>.</div>
                    <p>Why does this help with new words? If you meet <i>colander</i> next to <i>ladle</i> and <i>whisk</i>, you already know it is
                    probably a <b>kitchen tool</b>. That is half of its meaning before you even open a dictionary!</p>`,
            },
            {
                h: 'Name the group exactly',
                html: `<p>A good group name fits <b>all</b> the members and is as <b>exact</b> as possible. Look at <i>robin, owl, sparrow, penguin</i>:</p>
                    <table><tr><th>Name</th><th>Does it work?</th></tr>
                    <tr><td><b>birds</b></td><td>✔ Best: it fits all four and is exact.</td></tr>
                    <tr><td>animals</td><td>Too <b>wide</b>: true, but it also holds cats, snakes and frogs.</td></tr>
                    <tr><td>birds of prey</td><td>Too <b>narrow</b>: an owl hunts, but a robin and a sparrow do not.</td></tr>
                    <tr><td>insects</td><td>Wrong: none of them is an insect.</td></tr></table>
                    <div class="la-warn"><b>Two classic mistakes.</b> (1) Naming a <b>member</b> instead of the group: <i>apple</i> is a fruit, not the name
                    of the group. (2) Choosing a name so wide it says nothing: <i>things</i> or <i>stuff</i> fits everything, so it tells us nothing.</div>`,
            },
            {
                h: 'The odd one out — say the rule',
                html: `<p>In an odd-one-out puzzle, three words share something and one does not. The trick is to <b>name what the other three share</b>.</p>
                    <div class="la-rule">salmon, trout, tuna, whale → <b>whale</b> is odd: the other three are <b>fish</b> (a whale is a mammal).</div>
                    <p>A <b>strong rule</b> is about meaning: what the things <i>are</i> or <i>do</i>. A <b>weak rule</b> is about the letters ("it is the
                    longest word", "it starts with w"). Weak rules can make almost any word "odd", so they prove nothing.</p>
                    <div class="la-tip"><b>Check your answer:</b> say "<i>salmon, trout and tuna</i> are all fish, but a <i>whale</i> is not." If that
                    sentence is true, you found the odd one.</div>
                    <div class="la-warn">Watch for tricky members: a <b>whale</b> and a <b>dolphin</b> live in the sea but are <b>mammals</b>, not fish; a
                    <b>bat</b> flies but is a mammal, not a bird; a <b>penguin</b> cannot fly but <i>is</i> a bird.</div>`,
            },
            {
                h: 'The general-to-specific ladder',
                html: `<p>Words can be arranged like the rungs of a ladder. The top rung is the most <b>general</b> word; each step down is a <b>kind of</b>
                    the word above it, until you reach the most <b>specific</b> word.</p>
                    <table><tr><th>General</th><th></th><th></th><th>Specific</th></tr>
                    <tr><td>animal</td><td>bird</td><td>owl</td><td>barn owl</td></tr>
                    <tr><td>food</td><td>fruit</td><td>berry</td><td>raspberry</td></tr>
                    <tr><td>place</td><td>building</td><td>shop</td><td>bakery</td></tr>
                    <tr><td>weather</td><td>storm</td><td>snowstorm</td><td>blizzard</td></tr></table>
                    <div class="la-key">Test each rung: "A <b>barn owl</b> is a kind of <b>owl</b>. An <b>owl</b> is a kind of <b>bird</b>." If the sentence is
                    true, the order is right.</div>
                    <p>The lower you go, the clearer the picture. "I saw an <i>animal</i>" tells your reader almost nothing; "I saw a <i>barn owl</i>"
                    puts a picture in their head.</p>`,
            },
            {
                h: 'Part or kind? One word, two groups',
                html: `<p>Do not mix up a <b>part</b> with a <b>kind</b>.</p>
                    <div class="la-cols"><div><h4>Part of</h4><p>A <b>petal</b> is a part of a flower. A <b>wheel</b> is a part of a car. A <b>fin</b> is a part of a fish.</p></div>
                    <div><h4>Kind of</h4><p>A <b>tulip</b> is a kind of flower. A <b>convertible</b> is a kind of car. A <b>trout</b> is a kind of fish.</p></div></div>
                    <div class="la-tip"><b>Quick test:</b> can you point to it <i>on</i> the bigger thing? Then it is a <b>part</b>. Is it a whole thing of its own
                    that belongs in the bigger group? Then it is a <b>kind</b>.</div>
                    <p>Some words belong to <b>two</b> groups. <i>Orange</i> is a fruit and a color; a <i>bat</i> is an animal and a piece of sports
                    equipment; a <i>crane</i> is a bird and a machine. The other words in the sentence tell you which group is meant:</p>
                    <ul><li>A <b>crane</b> waded through the marsh. → bird</li><li>A <b>crane</b> lifted the steel beams. → machine</li></ul>`,
            },
            {
                h: 'Collective nouns: one word for a whole group',
                html: `<p>A <b>collective noun</b> names a whole group with one word. Many groups of animals have their own special word.</p>
                    <table><tr><th>Animals</th><th>People</th><th>Things</th></tr>
                    <tr><td>a <b>herd</b> of cattle</td><td>a <b>crew</b> of sailors</td><td>a <b>fleet</b> of ships</td></tr>
                    <tr><td>a <b>flock</b> of sheep</td><td>a <b>choir</b> of singers</td><td>a <b>bouquet</b> of flowers</td></tr>
                    <tr><td>a <b>school</b> of fish</td><td>a <b>cast</b> of actors</td><td>a <b>deck</b> of cards</td></tr>
                    <tr><td>a <b>pack</b> of wolves</td><td>a <b>team</b> of players</td><td>a <b>range</b> of mountains</td></tr>
                    <tr><td>a <b>pride</b> of lions</td><td>a <b>band</b> of musicians</td><td>a <b>flight</b> of stairs</td></tr>
                    <tr><td>a <b>pod</b> of whales</td><td>a <b>crowd</b> of people</td><td>a <b>grove</b> of trees</td></tr>
                    <tr><td>a <b>gaggle</b> of geese</td><td>a <b>class</b> of students</td><td>a <b>bunch</b> of grapes</td></tr>
                    <tr><td>a <b>litter</b> of puppies</td><td>an <b>army</b> of soldiers</td><td>a <b>batch</b> of cookies</td></tr></table>
                    <div class="la-tip"><b>Memory hooks:</b> a lion is proud, so lions live in a <b>pride</b>. Fish swim in neat rows, like a <b>school</b>.
                    A <b>litter</b> is all the babies born to one mother at the same time.</div>`,
            },
            {
                h: 'Subject words: math, science and social studies',
                html: `<p>Every school subject has its own exact words. Learn them with a picture or an example, not just a definition — and keep
                    <b>near-neighbors</b> (words that are easy to mix up) apart.</p>
                    <table><tr><th>Subject</th><th>Near-neighbors</th><th>Memory trick</th></tr>
                    <tr><td>Math</td><td><b>perimeter</b> (distance around) / <b>area</b> (space covered)</td><td>Hear the <i>rim</i> in pe<b>rim</b>eter; area is what a rug covers.</td></tr>
                    <tr><td>Math</td><td><b>numerator</b> (top) / <b>denominator</b> (bottom)</td><td><b>N</b> = North, <b>D</b> = Down.</td></tr>
                    <tr><td>Math</td><td><b>radius</b> (center to edge) / <b>diameter</b> (all the way across)</td><td><i>Dia</i> means across.</td></tr>
                    <tr><td>Science</td><td><b>predator</b> (hunter) / <b>prey</b> (hunted)</td><td>The prey is the one that gets caught.</td></tr>
                    <tr><td>Science</td><td><b>weather</b> (today) / <b>climate</b> (over many years)</td><td>Climate is what you expect; weather is what you get.</td></tr>
                    <tr><td>Science</td><td><b>evaporate</b> (liquid → gas) / <b>condense</b> (gas → liquid)</td><td>E-<i>vapor</i>-ate: it turns into vapor.</td></tr>
                    <tr><td>Social studies</td><td><b>latitude</b> (east–west lines) / <b>longitude</b> (pole-to-pole lines)</td><td>Lat lines lie <i>flat</i>; <i>long</i>itude lines are long.</td></tr>
                    <tr><td>Social studies</td><td><b>import</b> (bring in) / <b>export</b> (send out)</td><td><b>Ex</b>port goes out the <b>ex</b>it.</td></tr>
                    <tr><td>Social studies</td><td><b>rural</b> (countryside) / <b>urban</b> (city)</td><td>Urban = big city.</td></tr></table>
                    <div class="la-warn"><b>Mix-up alert:</b> the <b>sum</b> is the answer to an addition problem, the <b>difference</b> to subtraction, the
                    <b>product</b> to multiplication and the <b>quotient</b> to division.</div>`,
            },
            {
                h: 'Words with a second life — and putting it together',
                html: `<p>Many subject words are everyday words wearing a special uniform. In a math or science lesson, think of the <b>subject meaning</b> first.</p>
                    <table><tr><th>Word</th><th>Everyday meaning</th><th>Subject meaning</th></tr>
                    <tr><td>table</td><td>furniture you eat at</td><td>a chart of rows and columns (math)</td></tr>
                    <tr><td>product</td><td>something made to sell</td><td>the answer when you multiply (math)</td></tr>
                    <tr><td>volume</td><td>how loud a sound is</td><td>the space inside a solid (math)</td></tr>
                    <tr><td>key</td><td>it opens a lock</td><td>the box that explains a map's symbols</td></tr>
                    <tr><td>matter</td><td>"What's the matter?"</td><td>anything that takes up space (science)</td></tr>
                    <tr><td>mouth</td><td>you eat with it</td><td>where a river meets the sea (geography)</td></tr></table>
                    <div class="la-key"><b>Guess – Check – Use.</b> <b>Guess:</b> what group does the new word belong to? Where would you find it?
                    <b>Check:</b> put your meaning back into the sentence, or look it up. <b>Use:</b> write a sentence that <i>shows</i> the meaning:
                    "The <i>perimeter</i> of our yard is 120 feet of fence" shows the meaning; "I learned about perimeter" does not.</div>
                    <ol><li>Find what the words share; name the group exactly.</li><li>For an odd one out, say what the <i>others</i> are.</li>
                    <li>Climb the ladder: each word is a <i>kind of</i> the one above.</li><li>Part or kind? Can you point to it <i>on</i> the bigger thing?</li>
                    <li>In a subject lesson, use the subject meaning — and check the near-neighbor.</li></ol>`,
            },
        ],
        summary: [
            { topic: 'Categories', points: ['Group name = general word; members = specific words', 'Test: "They are all ___."', 'Best name fits ALL and is exact — not too wide, not too narrow'] },
            { topic: 'Odd one out & ladders', points: ['Name what the OTHER words share (a meaning rule, not a letter rule)', 'Ladder: animal → bird → owl → barn owl', 'Part (petal of a flower) ≠ kind (tulip is a flower)'] },
            { topic: 'Collective nouns', points: ['pack of wolves, pride of lions, pod of whales, school of fish', 'crew of sailors, fleet of ships, flight of stairs'] },
            { topic: 'Subject words', points: ['perimeter ≠ area, numerator ≠ denominator, weather ≠ climate, import ≠ export', 'Second-life words: table, product, volume, key, matter'] },
        ],
        examples: [
            {
                title: 'Name the group exactly',
                q: 'Choose the best name for this group: <b>tulip, daisy, poppy, sunflower</b>. (a) plants (b) flowers (c) trees',
                steps: ['Try the group test with each name: "They are all ___."', '<i>plants</i>: true, but too wide — it also takes in trees, grass and moss.', '<i>trees</i>: not true — none of them is a tree.', '<i>flowers</i>: true for all four, and exact.'],
                answer: '<b>(b) flowers</b>',
            },
            {
                title: 'Odd one out — with the rule',
                q: 'Which word does not belong, and why? <b>otter, camel, dolphin, penguin</b>',
                steps: ['Look for what three of them share. An otter, a camel and a dolphin all have hair (at least as babies) and feed their babies milk.', 'They are all <b>mammals</b>.', 'A penguin has feathers and lays eggs: it is a <b>bird</b>.', 'Check: "Otters, camels and dolphins are mammals, but a penguin is not." True!'],
                answer: '<b>penguin</b> — the other three are all mammals',
            },
            {
                title: 'Climb the ladder',
                q: 'Write these words in order from most general to most specific: <b>beetle, animal, ladybug, insect</b>',
                steps: ['Find the most general word: <i>animal</i> covers all the others.', 'An <i>insect</i> is a kind of animal.', 'A <i>beetle</i> is a kind of insect.', 'A <i>ladybug</i> is a kind of beetle — the most specific.'],
                answer: '<b>animal, insect, beetle, ladybug</b>',
            },
            {
                title: 'Part or kind?',
                q: 'Is a <b>fin</b> a part of a fish or a kind of fish?',
                steps: ['Can you point to a fin <i>on</i> a fish? Yes — it sticks out from the fish\'s body.', 'A fin cannot swim around on its own as a fish.', 'So it is a <b>part</b>, like a petal on a flower. (A <i>trout</i> would be a kind of fish.)'],
                answer: 'a <b>part</b> of a fish',
            },
            {
                title: 'Collective noun',
                q: 'Complete: "From the boat we saw a ___ of dolphins leaping through the waves." (a) pride (b) pod (c) gaggle',
                steps: ['A <i>pride</i> is a group of lions.', 'A <i>gaggle</i> is a group of geese.', 'Whales and dolphins swim in a <b>pod</b>.'],
                answer: '<b>(b) pod</b>',
            },
            {
                title: 'Near-neighbors in math',
                q: 'Sam wants to put a fence all the way around his square garden. Does he need the garden\'s <b>area</b> or its <b>perimeter</b>?',
                steps: ['A fence goes <i>around</i> the edge.', 'The distance around a shape is the <b>perimeter</b> (hear the <i>rim</i>).', 'Area is the space inside — that is what you would need to cover the garden with soil.'],
                answer: '<b>perimeter</b>',
            },
            {
                title: 'A word with a second life',
                q: 'What does <b>product</b> mean here? "The <b>product</b> of 7 and 6 is 42."',
                steps: ['The sentence talks about numbers, so think of the math meaning first.', '7 × 6 = 42, so 42 is what you get when you multiply.', 'Here <i>product</i> is not "something made to sell" — it is the answer to a multiplication problem.'],
                answer: '<b>the answer to a multiplication problem</b>',
            },
        ],
        practice: [
            {
                id: 'name-group', name: 'Name the group', level: 1,
                directions: 'What group do the words belong to? Circle the letter.',
                gen(rng) {
                    const k = rng.pick(CK);
                    const ws = members(rng, k, 4);
                    const wrong = rng.sample(CATS[k].nb, Math.min(3, CATS[k].nb.length)).map(nm);
                    return {
                        q: `What group do these words belong to? ${b(list(ws))}`,
                        ans: LA.mc(rng, nm(k), wrong),
                        hint: 'Try each choice in the sentence "They are all ___." Which one is true for every word?',
                        sol: `${theyAre(k)}`, topic: 'cat-' + k,
                    };
                },
            },
            {
                id: 'add-member', name: 'Which word belongs?', level: 1,
                directions: 'Which word belongs in the same group as the other words? Circle the letter.',
                gen(rng) {
                    const k = rng.pick(CK);
                    const ws = members(rng, k, 4);
                    const nbs = rng.sample(CATS[k].nb, Math.min(3, CATS[k].nb.length));
                    const wrong = nbs.map(n => rng.pick(CATS[n].m));
                    return {
                        q: `Which word belongs with ${b(list(ws.slice(0, 3)))}?`,
                        ans: LA.mc(rng, ws[3], wrong),
                        hint: 'First name the group: "They are all ___." Then find the choice that is one too.',
                        sol: `${theyAre(k)} <i>${ws[3]}</i> is one too. ${wrong.map(w => `<i>${w}</i>`).join(', ')}: not ${nm(k)}.`,
                        topic: 'cat-' + k,
                    };
                },
            },
            {
                id: 'where-find', name: 'Where would you find it?', level: 1,
                directions: 'Where would you most likely find each thing? Circle the letter.',
                gen(rng) {
                    const [thing, place, def] = rng.pick(WHERE);
                    const others = rng.sample(Object.keys(PLACES).filter(p => p !== place && !clash(p, place)), 3);
                    return {
                        q: `Where would you most likely find ${b(thing)}?`,
                        ans: LA.mc(rng, PLACES[place], others.map(p => PLACES[p])),
                        hint: 'Do you know what it is used for? Think of the place where people do that job.',
                        sol: `${LA.cap(thing.replace(/^an? /, ''))} is ${def}, so you would find it ${PLACES[place]}.`,
                        topic: 'where-' + thing,
                    };
                },
            },
            {
                id: 'which-subject', name: 'Which subject?', level: 1,
                directions: 'In which school subject would you most likely learn each word? Circle the letter.',
                gen(rng) {
                    const x = rng.pick(WHICH);
                    return {
                        q: `In which subject would you most likely learn the word ${b(x.w)}?`,
                        ans: LA.mc(null, x.s, ['math', 'science', 'social studies'], { keepOrder: true, inline: true }),
                        hint: 'Is it about numbers and shapes, about nature and how things work, or about people, places and government?',
                        sol: `<b>${x.w}</b> is a ${x.s} word: it means ${x.d}.`, topic: 'sw-' + x.w,
                    };
                },
            },
            {
                id: 'collective', name: 'Collective nouns', level: 1,
                directions: 'Choose the group word that is usually used. Circle the letter.',
                gen(rng) {
                    const [noun, ok, bad] = rng.pick(COLL);
                    return {
                        q: `a ${LA.blank} of ${b(noun)}`,
                        ans: LA.mc(rng, ok[0], rng.sample(bad, 3), { inline: true }),
                        hint: 'Is it a group of animals, of people, or of things? Think of the special word for this group.',
                        sol: `We say a <b>${ok[0]}</b> of ${noun}. ${COLL_NOTE[ok[0]] || ''}`.trim(), topic: 'coll-' + noun,
                    };
                },
            },
            {
                id: 'odd-rule', name: 'Odd one out — and why', level: 2,
                directions: 'Which word does not belong, and why? Circle the letter of the best answer.',
                gen(rng) {
                    const k = rng.pick(CK);
                    const n = rng.pick(CATS[k].nb);
                    const n2 = rng.pick(CATS[k].nb.filter(x => x !== n).concat(CK.filter(x => x !== k && x !== n && !CATS[k].nb.includes(x) && CATS[n].nb.includes(x))).filter(x => x !== n)) || rng.pick(CK.filter(x => x !== k && x !== n));
                    const three = members(rng, k, 3);
                    const odd = rng.pick(CATS[n].m);
                    const shown = rng.shuffle([...three, odd]);
                    const right = `<b>${odd}</b> — the other three are ${nm(k)}`;
                    const wrong = [`<b>${three[0]}</b> — the other three are ${nm(n)}`, `<b>${odd}</b> — the other three are ${nm(n2)}`, `<b>${three[1]}</b> — it has a different number of letters`];
                    return {
                        q: `${b(list(shown))}`,
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Find three words that share a meaning. Then check the rule: is it true for all three of the others?',
                        sol: `${LA.cap(list(three.slice(0, 2)))} and ${three[2]} are all ${nm(k)}, but ${odd} is not — it belongs with ${nm(n)}. A rule about letters is weak; it proves nothing about meaning.`,
                        topic: 'cat-' + k,
                    };
                },
            },
            {
                id: 'best-name', name: 'The best group name', level: 2,
                directions: 'Choose the BEST name for each group: it must fit every word and be as exact as possible. Circle the letter.',
                gen(rng) {
                    const k = rng.pick(CK.filter(x => CATS[x].broad || CATS[x].narrow));
                    const C = CATS[k];
                    const ws = members(rng, k, 4, true);
                    const wrong = [];
                    const why = [];
                    if (C.broad) { wrong.push(C.broad); why.push(`<i>${C.broad}</i> fits, but it is too wide — it also takes in many things that are not ${C.name}.`); }
                    if (C.narrow) {
                        const miss = C.narrow.not === 'all' ? ws[0] : ws.find(w => C.narrow.not.includes(w));
                        wrong.push(C.narrow.name); why.push(`<i>${C.narrow.name}</i> is too narrow: <i>${miss}</i> is not one.`);
                    }
                    for (const n of rng.shuffle(C.nb)) { if (wrong.length >= 3) break; wrong.push(nm(n)); why.push(`<i>${nm(n)}</i> does not fit.`); }
                    return {
                        q: `${b(list(ws))}`,
                        ans: LA.mc(rng, C.name, wrong),
                        hint: 'Cross out any name that is wrong for even ONE word. Of the names left, pick the most exact one.',
                        sol: `<b>${C.name}</b> fits every word and is exact. ${why.join(' ')}`, topic: 'cat-' + k,
                    };
                },
            },
            {
                id: 'sort', name: 'Sort the words', level: 2,
                directions: 'Sort the eight words into two groups. Write the four words that belong to the group in bold, separated by commas.',
                gen(rng) {
                    const k = rng.pick(CK);
                    const n = rng.pick(CATS[k].nb);
                    const a = members(rng, k, 4), c = rng.sample(CATS[n].m, 4);
                    return {
                        q: `${list(rng.shuffle([...a, ...c]))} — Write the four <b>${nm(k)}</b>.`,
                        ans: LA.set(a),
                        hint: `Test each word: "A ___ is one of the ${nm(k)}." The other four words are ${nm(n)}.`,
                        sol: `${nm(k)}: ${list(a)}. ${LA.cap(nm(n))}: ${list(c)}.`, topic: ['cat-' + k, 'cat-' + n],
                    };
                },
            },
            {
                id: 'ladder', name: 'Climb the ladder', level: 2,
                directions: 'Write the four words in order from most GENERAL to most SPECIFIC, separated by commas.',
                gen(rng) {
                    const L = rng.pick(LADDERS);
                    let sh;
                    do { sh = rng.shuffle(L); } while (sh.join() === L.join());
                    return {
                        q: `${b(list(sh))}`,
                        ans: LA.seq(L),
                        hint: 'Start with the word that covers all the others. Then ask: "Which word is a kind of that one?"',
                        sol: `${L.slice(1).map((w, i) => `A ${w} is a kind of ${L[i]}.`).join(' ')}`, topic: 'lad-' + L[3],
                    };
                },
            },
            {
                id: 'part-kind', name: 'Part or kind?', level: 2,
                directions: 'Is the first thing a PART of the second thing, or a KIND of it? Circle the letter.',
                gen(rng) {
                    const [x, y, r] = rng.pick(PK);
                    const part = `a part of ${LA.an(y)} ${y}`, kind = `a kind of ${y}`;
                    return {
                        q: `${LA.cap(LA.an(x))} ${b(x)} is ___`,
                        ans: LA.mc(null, r === 'part' ? part : kind, [part, kind], { keepOrder: true, inline: true }),
                        hint: `Can you point to ${LA.an(x)} ${x} <i>on</i> ${LA.an(y)} ${y}? Or is ${LA.an(x)} ${x} a whole ${y} of its own?`,
                        sol: r === 'part' ? `You can point to the ${x} on ${LA.an(y)} ${y}, so it is a <b>part</b> of it, not a ${y} of its own.` : `${LA.cap(LA.an(x))} ${x} is a whole ${y} of its own, so it is a <b>kind</b> of ${y}.`,
                        topic: 'pk-' + x,
                    };
                },
            },
            {
                id: 'subject-meaning', name: 'Subject-word meanings', level: 2,
                directions: 'Choose the correct answer about each subject word. Circle the letter.',
                gen(rng) {
                    const x = rng.pick(SUBJ);
                    const same = SUBJ.filter(y => y.s === x.s && y.w !== x.w && !x.nb.includes(y.w));
                    const inBank = x.nb.filter(w => SW[w]);
                    if (rng.bool()) {
                        const others = inBank.concat(rng.sample(same, 3 - inBank.length).map(y => y.w)).slice(0, 3);
                        return {
                            q: `What does ${b(x.w)} mean?`,
                            ans: LA.mc(rng, x.d, others.map(w => SW[w].d)),
                            hint: `It is a ${x.s} word. Watch out for its near-neighbor${inBank.length > 1 ? 's' : ''}${inBank.length ? ': ' + inBank.join(', ') : ''}.`,
                            sol: `<b>${x.w}</b> means ${x.d}.${memo(x.w)}`, topic: 'sw-' + x.w,
                        };
                    }
                    const others = x.nb.concat(rng.sample(same, 1).map(y => y.w)).slice(0, 3);
                    return {
                        q: `Which ${x.s} word means <i>${x.d}</i>?`,
                        ans: LA.mc(rng, x.w, others),
                        hint: 'Cross out the words you know mean something else. Near-neighbors look alike but mean different things.',
                        sol: `<b>${x.w}</b> means ${x.d}.${memo(x.w)}${inBank.length ? ' ' + inBank.map(w => `<i>${w}</i> means ${SW[w].d}.`).join(' ') : ''}`,
                        topic: 'sw-' + x.w,
                    };
                },
            },
            {
                id: 'subject-fill', name: 'Use the subject word', level: 3,
                directions: 'Choose the subject word that completes each sentence. Circle the letter.',
                gen(rng) {
                    const x = rng.pick(SUBJ);
                    const form = w => x.pl ? w + 's' : w;
                    return {
                        q: blankIn(x.t),
                        ans: LA.mc(rng, form(x.w), x.nb.map(form), { inline: true }),
                        hint: 'Read the whole sentence: which clue words tell you exactly what is meant? Rule out the near-neighbor.',
                        sol: `<b>${form(x.w)}</b>: ${x.w} means ${x.d}.${memo(x.w)}`, topic: 'sw-' + x.w,
                    };
                },
            },
            {
                id: 'two-lives', name: 'Which meaning? Which group?', level: 3,
                directions: 'Read each sentence. Choose the meaning or group that fits the word in bold. Circle the letter.',
                gen(rng) {
                    if (rng.bool(0.5)) {
                        const [w, A, B, sa, sb] = rng.pick(LIVES);
                        const useA = rng.bool();
                        return {
                            q: `${useA ? sa : sb}<br>What does <b>${w}</b> mean in this sentence?`,
                            ans: LA.mc(rng, useA ? A : B, [useA ? B : A]),
                            hint: 'Look at the other words in the sentence. Is the sentence about math, science, maps or stories — or about everyday life?',
                            sol: `Here <b>${w}</b> means ${useA ? A : B}. In other sentences it can mean ${useA ? B : A}.`, topic: 'two-' + w,
                        };
                    }
                    const t = rng.pick(TWO);
                    const [w, ...gs] = t;
                    const [g, s] = rng.pick(gs);
                    const other = gs.map(x => x[0]).filter(x => x !== g);
                    const extra = rng.pick(ALLGROUPS.filter(x => x !== g && !other.includes(x) && !nearTo(g).includes(x) && !other.some(o => nearTo(o).includes(x))));
                    return {
                        q: `${s}<br>Which group does <b>${w}</b> belong to in this sentence?`,
                        ans: LA.mc(rng, g, [...other, extra].slice(0, 3)),
                        hint: 'The word can belong to more than one group. Which clue words in the sentence tell you which one is meant?',
                        sol: `In this sentence, <b>${w}</b> belongs to <b>${g}</b>. In another sentence it could belong to ${other.join(' or ')}.`, topic: 'two-' + w,
                    };
                },
            },
            {
                id: 'make-ladder', name: 'Build a ladder', level: 3,
                directions: 'Build a ladder of FOUR words, from most general to most specific, that ends with the word given. Write the words in order.',
                gen(rng) {
                    const L = rng.pick(LADDERS);
                    return {
                        q: `Build a four-rung ladder that ends with ${b(L[3])}.`,
                        ans: LA.open(L.join(' → '), ['I wrote four words.', 'My first word is very general.', `Each word is a kind of the word before it (test: "A ___ is a kind of ___").`, `My last word is <i>${L[3]}</i>.`], { lines: 1 }),
                        hint: `Ask: "What is ${LA.an(L[3])} ${L[3]} a kind of?" Then ask the same question about your answer — twice more.`,
                        sol: `One possible ladder: ${L.join(' → ')}. Other ladders can be right too, if every word is a kind of the one before it.`,
                        topic: 'lad-' + L[3],
                    };
                },
            },
        ],
        assignment: [
            ['name-group', 3], ['add-member', 3], ['where-find', 3], ['which-subject', 3], ['collective', 3],
            ['odd-rule', 4], ['best-name', 3], ['sort', 2], ['ladder', 3], ['part-kind', 3], ['subject-meaning', 5],
            ['subject-fill', 4], ['two-lives', 5], ['make-ladder', 1],
        ],
    });
})();
