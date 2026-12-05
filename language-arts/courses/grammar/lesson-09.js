/* Grammar · Step 9 · Adverbs, Negatives & Prepositions (grades 4–5). */
(function () {
    'use strict';
    const b = LA.b;

    // ── Adverbs: [sentence, adverb, what it tells, word it describes, non-adverb words from the sentence] ──
    // Each sentence has exactly ONE adverb, so the other words are safe wrong choices.
    const ADV = [
        ['The turtle crawled slowly across the warm sand.', 'slowly', 'how', 'crawled', ['turtle', 'crawled', 'warm']],
        ['Grandpa carefully glued the broken plate.', 'carefully', 'how', 'glued', ['Grandpa', 'glued', 'broken']],
        ['The choir sang beautifully at the spring concert.', 'beautifully', 'how', 'sang', ['choir', 'sang', 'concert']],
        ['Ana quickly finished her math worksheet.', 'quickly', 'how', 'finished', ['finished', 'math', 'worksheet']],
        ['The puppy barked loudly at the mail carrier.', 'loudly', 'how', 'barked', ['puppy', 'barked', 'carrier']],
        ['Our team played bravely in the final game.', 'bravely', 'how', 'played', ['team', 'played', 'final']],
        ['The baby slept peacefully in her crib.', 'peacefully', 'how', 'slept', ['baby', 'slept', 'crib']],
        ['Leo gently placed the egg in the basket.', 'gently', 'how', 'placed', ['placed', 'egg', 'basket']],
        ['The friendly dog wagged its tail happily.', 'happily', 'how', 'wagged', ['friendly', 'wagged', 'tail']],
        ['The lovely swan glided gracefully across the pond.', 'gracefully', 'how', 'glided', ['lovely', 'glided', 'pond']],
        ['Maya whispered softly to her little brother.', 'softly', 'how', 'whispered', ['whispered', 'little', 'brother']],
        ['The hungry fox crept silently through the field.', 'silently', 'how', 'crept', ['hungry', 'crept', 'field']],
        ['Dad drove the old truck safely through the snow.', 'safely', 'how', 'drove', ['drove', 'old', 'truck']],
        ['The cheetah ran fast across the plain.', 'fast', 'how', 'ran', ['cheetah', 'ran', 'plain']],
        ['Kai worked hard on his science project.', 'hard', 'how', 'worked', ['Kai', 'worked', 'project']],
        ['Rosa answered every question correctly.', 'correctly', 'how', 'answered', ['Rosa', 'answered', 'question']],
        ['The early bird sang cheerfully on the fence.', 'cheerfully', 'how', 'sang', ['early', 'bird', 'fence']],
        ['We will visit the aquarium tomorrow.', 'tomorrow', 'when', 'will visit', ['visit', 'aquarium', 'will']],
        ['Yesterday the class planted sunflower seeds.', 'Yesterday', 'when', 'planted', ['class', 'planted', 'seeds']],
        ['The bus arrived early for the field trip.', 'early', 'when', 'arrived', ['bus', 'arrived', 'trip']],
        ['Our cousins arrived late for dinner.', 'late', 'when', 'arrived', ['cousins', 'arrived', 'dinner']],
        ['I will finish my book soon.', 'soon', 'when', 'will finish', ['finish', 'book', 'will']],
        ['Lena always brushes her teeth before bed.', 'always', 'when (how often)', 'brushes', ['Lena', 'brushes', 'teeth']],
        ['We often eat pancakes on Saturday.', 'often', 'when (how often)', 'eat', ['eat', 'pancakes', 'Saturday']],
        ['My grandmother never forgets a birthday.', 'never', 'when (how often)', 'forgets', ['grandmother', 'forgets', 'birthday']],
        ['Now the race begins.', 'Now', 'when', 'begins', ['race', 'begins']],
        ['Sam sometimes rides his bike to school.', 'sometimes', 'when (how often)', 'rides', ['Sam', 'rides', 'bike']],
        ['The mail came today.', 'today', 'when', 'came', ['mail', 'came']],
        ['The library opens later on Sundays.', 'later', 'when', 'opens', ['library', 'opens', 'Sundays']],
        ['Jamal finished his chores first.', 'first', 'when', 'finished', ['Jamal', 'finished', 'chores']],
        ['The children ran outside after lunch.', 'outside', 'where', 'ran', ['children', 'ran', 'lunch']],
        ['Mom left her keys here.', 'here', 'where', 'left', ['Mom', 'left', 'keys']],
        ['The gray cat is sleeping upstairs.', 'upstairs', 'where', 'is sleeping', ['gray', 'cat', 'sleeping']],
        ['A hawk circled overhead.', 'overhead', 'where', 'circled', ['hawk', 'circled']],
        ['The dog buried its bone somewhere.', 'somewhere', 'where', 'buried', ['dog', 'buried', 'bone']],
        ['We looked everywhere for the missing puzzle piece.', 'everywhere', 'where', 'looked', ['looked', 'missing', 'piece']],
        ['The red ball rolled away.', 'away', 'where', 'rolled', ['red', 'ball', 'rolled']],
        ['Our new neighbors live nearby.', 'nearby', 'where', 'live', ['new', 'neighbors', 'live']],
        ['The explorers traveled north.', 'north', 'where', 'traveled', ['explorers', 'traveled']],
        ['The scouts camped there for two nights.', 'there', 'where', 'camped', ['scouts', 'camped', 'nights']],
        ['The shiny bubbles floated upward.', 'upward', 'where', 'floated', ['shiny', 'bubbles', 'floated']],
        ['Grandpa went downstairs for a snack.', 'downstairs', 'where', 'went', ['Grandpa', 'went', 'snack']],
        ['The soup was very hot.', 'very', 'how much (to what extent)', 'hot', ['soup', 'was', 'hot']],
        ['This puzzle is too hard for me.', 'too', 'how much (to what extent)', 'hard', ['puzzle', 'is', 'hard']],
        ['The movie was really funny.', 'really', 'how much (to what extent)', 'funny', ['movie', 'was', 'funny']],
        ['Our trip to the zoo was quite exciting.', 'quite', 'how much (to what extent)', 'exciting', ['trip', 'zoo', 'exciting']],
        ['The tiny ant is extremely strong.', 'extremely', 'how much (to what extent)', 'strong', ['tiny', 'ant', 'strong']],
        ['The water in the lake was almost frozen.', 'almost', 'how much (to what extent)', 'frozen', ['water', 'lake', 'frozen']],
        ['That joke was rather silly.', 'rather', 'how much (to what extent)', 'silly', ['joke', 'was', 'silly']],
        ['My little sister is incredibly smart.', 'incredibly', 'how much (to what extent)', 'smart', ['little', 'sister', 'smart']],
        ['The baby elephant was completely covered in mud.', 'completely', 'how much (to what extent)', 'covered', ['baby', 'elephant', 'mud']],
        ['The new playground is fairly large.', 'fairly', 'how much (to what extent)', 'large', ['new', 'playground', 'large']],
    ];
    const TELLS = ['how', 'when', 'where', 'how much (to what extent)'];
    const tellsKey = t => t.startsWith('when') ? 'when' : t;
    const QWORD = { how: 'How?', when: 'When? (or How often?)', where: 'Where?', 'how much (to what extent)': 'How much? (To what extent?)' };

    // ── Adjective or adverb? [sentence with ___, right, wrong, word it describes, kind]
    // kind: v = describes an action verb → adverb; n = describes a noun → adjective;
    //       l = after a linking/sense verb, describes the subject → adjective; a = describes an adjective → adverb.
    const AA = [
        ['The turtle moved ___ across the sand.', 'slowly', 'slow', 'moved', 'v'],
        ['Please speak ___ in the library.', 'quietly', 'quiet', 'speak', 'v'],
        ['The chef chopped the onions ___.', 'quickly', 'quick', 'chopped', 'v'],
        ['Our class worked ___ on the mural.', 'carefully', 'careful', 'worked', 'v'],
        ['The lion roared ___ at the crowd.', 'fiercely', 'fierce', 'roared', 'v'],
        ['Mia answered the riddle ___.', 'correctly', 'correct', 'answered', 'v'],
        ['The snow fell ___ on the rooftops.', 'softly', 'soft', 'fell', 'v'],
        ['The children waited ___ for the show to start.', 'patiently', 'patient', 'waited', 'v'],
        ['Tomás ___ opened the gift.', 'eagerly', 'eager', 'opened', 'v'],
        ['The old car rattled ___ down the road.', 'noisily', 'noisy', 'rattled', 'v'],
        ['The hikers walked ___ along the cliff.', 'cautiously', 'cautious', 'walked', 'v'],
        ['Grandma smiled ___ at the baby.', 'warmly', 'warm', 'smiled', 'v'],
        ['The fans cheered ___ when the team scored.', 'wildly', 'wild', 'cheered', 'v'],
        ['The clock ticked ___ in the empty room.', 'steadily', 'steady', 'ticked', 'v'],
        ['Write your name ___ at the top of the page.', 'neatly', 'neat', 'write', 'v'],
        ['The deer leaped ___ over the fence.', 'gracefully', 'graceful', 'leaped', 'v'],
        ['The river rose ___ after the heavy rain.', 'rapidly', 'rapid', 'rose', 'v'],
        ['Ella hummed ___ while she painted.', 'cheerfully', 'cheerful', 'hummed', 'v'],
        ['Zoe explained the rules ___.', 'clearly', 'clear', 'explained', 'v'],
        ['The kitten crept ___ toward the yarn.', 'silently', 'silent', 'crept', 'v'],
        ['Dad looked ___ at the map.', 'carefully', 'careful', 'looked', 'v'],
        ['The cook tasted the sauce ___.', 'carefully', 'careful', 'tasted', 'v'],
        ['The ___ turtle finally reached the pond.', 'slow', 'slowly', 'turtle', 'n'],
        ['A ___ breeze blew through the window.', 'gentle', 'gently', 'breeze', 'n'],
        ['We heard a ___ crash in the kitchen.', 'loud', 'loudly', 'crash', 'n'],
        ['The ___ puppy curled up on the rug.', 'sleepy', 'sleepily', 'puppy', 'n'],
        ['That was a ___ answer.', 'correct', 'correctly', 'answer', 'n'],
        ['The ___ runner won the race.', 'quick', 'quickly', 'runner', 'n'],
        ['Jada gave a ___ speech at the assembly.', 'confident', 'confidently', 'speech', 'n'],
        ['A ___ owl sat on the branch.', 'quiet', 'quietly', 'owl', 'n'],
        ['It was a ___ day for a picnic.', 'perfect', 'perfectly', 'day', 'n'],
        ['The fresh bread smells ___.', 'delicious', 'deliciously', 'bread', 'l'],
        ['This lemonade tastes ___.', 'sour', 'sourly', 'lemonade', 'l'],
        ['The kitten’s fur feels ___.', 'soft', 'softly', 'fur', 'l'],
        ['Dad looked ___ after the long trip.', 'tired', 'tiredly', 'Dad', 'l'],
        ['The music sounds ___ from the hallway.', 'loud', 'loudly', 'music', 'l'],
        ['The baby seems ___ today.', 'happy', 'happily', 'baby', 'l'],
        ['The sky grew ___ before the storm.', 'dark', 'darkly', 'sky', 'l'],
        ['Maria felt ___ of her science project.', 'proud', 'proudly', 'Maria', 'l'],
        ['The room became ___ when the lights went out.', 'quiet', 'quietly', 'room', 'l'],
        ['The puzzle looked ___ at first.', 'easy', 'easily', 'puzzle', 'l'],
        ['The garden smells ___ after the rain.', 'sweet', 'sweetly', 'garden', 'l'],
        ['The water was ___ cold.', 'really', 'real', 'cold', 'a'],
        ['This backpack is ___ heavy.', 'terribly', 'terrible', 'heavy', 'a'],
        ['The movie was ___ long.', 'extremely', 'extreme', 'long', 'a'],
        ['The spelling test was ___ easy.', 'surprisingly', 'surprising', 'easy', 'a'],
        ['Our new puppy is ___ cute.', 'incredibly', 'incredible', 'cute', 'a'],
        ['The thunder was ___ loud last night.', 'awfully', 'awful', 'loud', 'a'],
        ['The baby giggled ___ at the puppy.', 'happily', 'happy', 'giggled', 'v'],
        ['The magician bowed ___ to the audience.', 'politely', 'polite', 'bowed', 'v'],
        ['The kids shared the snacks ___.', 'equally', 'equal', 'shared', 'v'],
        ['The puppy ran ___ around the yard.', 'playfully', 'playful', 'ran', 'v'],
        ['Omar read the poem ___ to the class.', 'proudly', 'proud', 'read', 'v'],
        ['The storm ended ___.', 'suddenly', 'sudden', 'ended', 'v'],
        ['The nurse spoke ___ to the scared child.', 'kindly', 'kind', 'spoke', 'v'],
        ['The squirrel ___ grabbed the acorn.', 'greedily', 'greedy', 'grabbed', 'v'],
        ['Our teacher ___ explained the new game.', 'patiently', 'patient', 'explained', 'v'],
        ['The ___ hikers reached the top of the hill.', 'tired', 'tiredly', 'hikers', 'n'],
        ['A ___ snowflake landed on my mitten.', 'perfect', 'perfectly', 'snowflake', 'n'],
        ['The ___ crowd waited for the parade.', 'patient', 'patiently', 'crowd', 'n'],
        ['We took a ___ walk after dinner.', 'peaceful', 'peacefully', 'walk', 'n'],
        ['A ___ gust of wind knocked over our umbrella.', 'sudden', 'suddenly', 'gust', 'n'],
        ['The soup smells ___.', 'wonderful', 'wonderfully', 'soup', 'l'],
        ['The puppy looks ___ in its new sweater.', 'proud', 'proudly', 'puppy', 'l'],
        ['The cookies taste ___ when they are warm.', 'delicious', 'deliciously', 'cookies', 'l'],
        ['The blanket feels ___ against my cheek.', 'smooth', 'smoothly', 'blanket', 'l'],
        ['Grandma seemed ___ about the big box.', 'curious', 'curiously', 'Grandma', 'l'],
        ['The old bridge looks ___.', 'shaky', 'shakily', 'bridge', 'l'],
        ['The hallway was ___ quiet.', 'strangely', 'strange', 'quiet', 'a'],
        ['This puzzle is ___ difficult.', 'truly', 'true', 'difficult', 'a'],
        ['The newborn kitten is ___ tiny.', 'unbelievably', 'unbelievable', 'tiny', 'a'],
    ];
    const aaWhy = ([, right, , target, kind]) => ({
        v: `<b>${right}</b> is an adverb. It describes the action verb <i>${target}</i> (it tells how). Verbs take adverbs.`,
        n: `<b>${right}</b> is an adjective. It describes the noun <i>${target}</i>. Nouns take adjectives.`,
        l: `Here the verb is a linking (sense) verb. The word after it describes <i>${target}</i>, a noun, so use the adjective <b>${right}</b>.`,
        a: `<b>${right}</b> is an adverb. It tells how much about the adjective <i>${target}</i>. Only an adverb can describe an adjective.`,
    })[kind];
    const aaHint = kind => kind === 'l'
        ? 'Is the verb an action, or does it link the subject to a describing word (is, seems, smells, tastes, feels, looks)?'
        : 'Which word does the missing word describe? A noun takes an adjective; a verb, adjective or adverb takes an adverb.';

    // ── good/well and bad/badly: [sentence with ___, right, wrong, why]
    const GW = [
        ['Maya sings ___.', 'well', 'good', 'tells how Maya <i>sings</i> (a verb)'],
        ['That was a ___ song.', 'good', 'well', 'describes the noun <i>song</i>'],
        ['The pizza tastes ___.', 'good', 'well', 'comes after the sense verb <i>tastes</i> and describes the pizza'],
        ['You did ___ on the spelling test.', 'well', 'good', 'tells how you <i>did</i> (a verb)'],
        ['Our team played ___ today.', 'well', 'good', 'tells how the team <i>played</i>'],
        ['This is a ___ book about sharks.', 'good', 'well', 'describes the noun <i>book</i>'],
        ['Leo writes ___ in cursive.', 'well', 'good', 'tells how Leo <i>writes</i>'],
        ['Grandpa cooks ___.', 'well', 'good', 'tells how Grandpa <i>cooks</i>'],
        ['The new playground is ___.', 'good', 'well', 'comes after the linking verb <i>is</i> and describes the playground'],
        ['Ava swims ___ for a beginner.', 'well', 'good', 'tells how Ava <i>swims</i>'],
        ['She is a ___ swimmer.', 'good', 'well', 'describes the noun <i>swimmer</i>'],
        ['The plan worked ___.', 'well', 'good', 'tells how the plan <i>worked</i>'],
        ['These cookies smell ___!', 'good', 'well', 'comes after the sense verb <i>smell</i> and describes the cookies'],
        ['Did you sleep ___ last night?', 'well', 'good', 'tells how you <i>slept</i>'],
        ['The band marched ___ in the parade.', 'well', 'good', 'tells how the band <i>marched</i>'],
        ['It was a ___ idea to bring umbrellas.', 'good', 'well', 'describes the noun <i>idea</i>'],
        ['Kim speaks Spanish ___.', 'well', 'good', 'tells how Kim <i>speaks</i>'],
        ['My dog is ___ at catching flying disks.', 'good', 'well', 'comes after <i>is</i> and describes the dog'],
        ['Your plan sounds ___.', 'good', 'well', 'comes after the sense verb <i>sounds</i> and describes the plan'],
        ['The old car runs ___ since Dad fixed it.', 'well', 'good', 'tells how the car <i>runs</i>'],
        ['Ben listened ___ to the directions.', 'well', 'good', 'tells how Ben <i>listened</i>'],
        ['The doctor says Rosa is ___ enough to go back to school.', 'well', 'good', 'means <i>healthy</i> here — when <i>well</i> means healthy, it is an adjective'],
        ['Mr. Ortiz had the flu, but now he is ___ again.', 'well', 'good', 'means <i>healthy</i> here — when <i>well</i> means healthy, it is an adjective'],
        ['Jun drew a ___ picture of the bridge.', 'good', 'well', 'describes the noun <i>picture</i>'],
        ['Jun draws bridges very ___.', 'well', 'good', 'tells how Jun <i>draws</i>'],
        ['Nora knows her lines ___.', 'well', 'good', 'tells how Nora <i>knows</i> them'],
        ['I feel ___ that I forgot your birthday.', 'bad', 'badly', 'comes after the linking verb <i>feel</i> and describes how I am (sorry)'],
        ['Our team played ___ in the first half.', 'badly', 'bad', 'tells how the team <i>played</i>'],
        ['The old milk smells ___.', 'bad', 'badly', 'comes after the sense verb <i>smells</i> and describes the milk'],
        ['The roof was ___ damaged in the storm.', 'badly', 'bad', 'tells how much the roof was <i>damaged</i>'],
        ['That was a ___ storm.', 'bad', 'badly', 'describes the noun <i>storm</i>'],
        ['He sang ___ because he had a cold.', 'badly', 'bad', 'tells how he <i>sang</i>'],
        ['The fish tasted ___, so we threw it away.', 'bad', 'badly', 'comes after the sense verb <i>tasted</i> and describes the fish'],
        ['Leo wanted a puppy ___.', 'badly', 'bad', 'tells how much Leo <i>wanted</i> it'],
        ['The weather looks ___ for our picnic.', 'bad', 'badly', 'comes after the linking verb <i>looks</i> and describes the weather'],
        ['The puppy behaved ___ at the vet.', 'badly', 'bad', 'tells how the puppy <i>behaved</i>'],
        ['Rain is ___ news for a picnic.', 'bad', 'badly', 'describes the noun <i>news</i>'],
        ['My little brother writes ___ when he rushes.', 'badly', 'bad', 'tells how he <i>writes</i>'],
        ['Ana plays the violin ___.', 'well', 'good', 'tells how Ana <i>plays</i>'],
        ['That is a ___ question.', 'good', 'well', 'describes the noun <i>question</i>'],
        ['The soup tastes ___ with a little salt.', 'good', 'well', 'comes after the sense verb <i>tastes</i> and describes the soup'],
        ['Our garden grew ___ this summer.', 'well', 'good', 'tells how the garden <i>grew</i>'],
        ['Your new haircut looks ___.', 'good', 'well', 'comes after the linking verb <i>looks</i> and describes the haircut'],
        ['The twins get along ___.', 'well', 'good', 'tells how the twins <i>get along</i>'],
        ['Grandma is a ___ storyteller.', 'good', 'well', 'describes the noun <i>storyteller</i>'],
        ['Everyone did ___ on the science quiz.', 'well', 'good', 'tells how everyone <i>did</i>'],
        ['The cool breeze feels ___.', 'good', 'well', 'comes after the sense verb <i>feels</i> and describes the breeze'],
        ['Mateo kicks the ball ___ with his left foot.', 'well', 'good', 'tells how Mateo <i>kicks</i>'],
        ['It was a ___ day for flying kites.', 'good', 'well', 'describes the noun <i>day</i>'],
        ['The new glue holds ___.', 'well', 'good', 'tells how the glue <i>holds</i>'],
        ['Max explained the rules ___.', 'well', 'good', 'tells how Max <i>explained</i>'],
        ['Those boots fit you ___.', 'well', 'good', 'tells how the boots <i>fit</i>'],
        ['Lena painted a ___ picture of her cat.', 'good', 'well', 'describes the noun <i>picture</i>'],
        ['Lena paints cats ___.', 'well', 'good', 'tells how Lena <i>paints</i>'],
        ['Mia scraped her knee ___ on the sidewalk.', 'badly', 'bad', 'tells how much Mia <i>scraped</i> it'],
        ['That was a ___ joke.', 'bad', 'badly', 'describes the noun <i>joke</i>'],
        ['The garbage smells ___.', 'bad', 'badly', 'comes after the sense verb <i>smells</i> and describes the garbage'],
        ['The old radio works ___.', 'badly', 'bad', 'tells how the radio <i>works</i>'],
        ['Our team needs a win ___.', 'badly', 'bad', 'tells how much the team <i>needs</i> it'],
        ['Jin felt ___ about breaking the vase.', 'bad', 'badly', 'comes after the linking verb <i>felt</i> and describes how Jin was (sorry)'],
        ['The paint job looks ___.', 'bad', 'badly', 'comes after the linking verb <i>looks</i> and describes the paint job'],
        ['The singer forgot the words and sang ___.', 'badly', 'bad', 'tells how the singer <i>sang</i>'],
        ['A ___ cold kept Omar home from school.', 'bad', 'badly', 'describes the noun <i>cold</i>'],
        ['The kite string was ___ tangled in the tree.', 'badly', 'bad', 'tells how much the string was <i>tangled</i>'],
        ['This yogurt tastes ___.', 'bad', 'badly', 'comes after the sense verb <i>tastes</i> and describes the yogurt'],
        ['The car was ___ parked across two spaces.', 'badly', 'bad', 'tells how the car was <i>parked</i>'],
    ];
    const gwSol = ([, right, , why]) => {
        if (/healthy/.test(why)) return `<b>${right}</b>: the word ${why}.`;
        return right === 'good' || right === 'bad'
            ? `<b>${right}</b>: the word ${why}. Use the adjective (good, bad) for nouns and after linking verbs.`
            : `<b>${right}</b>: the word ${why}. Use the adverb (well, badly) to tell how something is done.`;
    };

    // ── Double negatives: the word in [wrong>right] is the one to fix. ──
    const NEG = [
        'I don’t have [no>any] homework tonight.',
        'Nobody [never>ever] calls me on Saturdays.',
        'She [can’t>can] hardly wait for the trip.',
        'We couldn’t find [nothing>anything] in the attic.',
        'There isn’t [nobody>anybody] at the door.',
        'The puppy won’t eat [no>any] dry food.',
        'I haven’t [never>ever] seen a real whale.',
        'He didn’t go [nowhere>anywhere] over the weekend.',
        'We [can’t>can] barely see the stage from here.',
        'Mom doesn’t want [none>any] of that candy.',
        'There wasn’t [no>any] milk left in the fridge.',
        'My brother never eats [nothing>anything] green.',
        'Ali [couldn’t>could] scarcely believe his eyes.',
        'Don’t tell [nobody>anybody] about the surprise party.',
        'The store doesn’t sell [no>any] kites.',
        'I don’t like [neither>either] of those colors.',
        'We aren’t going [nowhere>anywhere] today.',
        'There [isn’t>is] hardly any juice left.',
        'The baby hasn’t eaten [nothing>anything] all day.',
        'Jin won’t [never>ever] forget his first soccer goal.',
        'The kittens didn’t make [no>any] noise.',
        'I [can’t>can] hardly lift this box.',
        'Nobody [wasn’t>was] in the gym.',
        'There aren’t [no>any] clouds in the sky.',
        'Our cat doesn’t [never>ever] go outside.',
        'You shouldn’t [never>ever] touch a hot stove.',
        'He didn’t say [nothing>anything] about the test.',
        'The old car won’t go [nowhere>anywhere].',
        'I asked for crackers, but they don’t have [none>any].',
        'Nothing [never>ever] happens on this quiet street.',
        'I haven’t seen [nobody>anybody] on the trail.',
        'The bakery doesn’t have [no>any] more muffins.',
        'Zara [can’t>can] scarcely reach the top shelf.',
        'There isn’t [nothing>anything] to worry about.',
        'My sister won’t share [none>any] of her crayons.',
        'Don’t [never>ever] give up on your dreams.',
        'We didn’t see [no>any] deer on our hike.',
        'Nobody [can’t>can] find the remote.',
        'I couldn’t go [nowhere>anywhere] without my map.',
        'Grandpa doesn’t need [no>any] help with the garden.',
        'The team [wasn’t>was] hardly tired after practice.',
        'No one [never>ever] sits in that old chair.',
        'He hasn’t told [nobody>anybody] his secret.',
        'We don’t need [no>any] more chairs.',
        'I didn’t hear [nothing>anything] during the night.',
        'The twins haven’t [never>ever] ridden a roller coaster.',
        'Nobody [hasn’t>has] finished the puzzle yet.',
        'My dad [can’t>can] barely fit in the tiny car.',
        'There weren’t [no>any] seats left on the bus.',
        'She doesn’t know [nobody>anybody] at her new school.',
        'We didn’t go [nowhere>anywhere] during the snowstorm.',
        'I won’t [never>ever] eat that much cake again.',
        'The baby birds [can’t>can] hardly fly yet.',
        'Our class didn’t win [none>any] of the prizes.',
        'Nothing [can’t>can] stop our team now.',
        'Ms. Patel doesn’t allow [no>any] phones in class.',
        'He [wasn’t>was] barely awake when the bus came.',
        'There isn’t [nowhere>anywhere] to sit in the crowded gym.',
        'I haven’t told [no one>anyone] about my wish.',
        'Don’t [never>ever] run near the pool.',
    ];
    const SYN = { anybody: ['anyone'], anyone: ['anybody'] };
    const negParts = s => {
        const m = s.match(/\[([^>]+)>([^\]]+)\]/);
        return { wrong: m[1], right: m[2], bad: s.replace(m[0], m[1]), good: s.replace(m[0], m[2]), show: s.replace(m[0], `<b>${m[1]}</b>`), blank: s.replace(m[0], LA.blank) };
    };
    const negWhy = p => /hardly|barely|scarcely/.test(p.bad) && /n’t$/.test(p.wrong)
        ? `<i>Hardly, barely</i> and <i>scarcely</i> are already negative words, so <i>${p.wrong}</i> makes a double negative. Use <b>${p.right}</b>.`
        : `The sentence already has a negative word, so <i>${p.wrong}</i> makes a double negative. Swap in the positive word <b>${p.right}</b>.`;

    // ── Prepositional phrases: [phrase] with {object}. Each sentence has exactly one. ──
    const PREP = [
        'The keys are [under the {mat}].', 'A robin built a nest [in the old {oak}].', 'We ate lunch [beside the {lake}].',
        'The cat jumped [onto the {counter}].', 'Marcus hid the present [behind the {couch}].', 'The kite flew [above the {trees}].',
        '[During {recess}], Lila read a comic book.', 'The bridge stretches [across the {river}].', 'Our class walked [through the {museum}].',
        'The pencils are [inside the blue {box}].', 'The squirrel ran [up the {tree}].', 'The dog slept [near the {fireplace}].',
        'A letter arrived [from {Japan}].', 'The game starts [at {noon}].', 'The shoes [by the {door}] are wet.',
        'The girl [with the red {backpack}] is my cousin.', 'Fish swim [below the {ice}].', 'The plane flew [over the {mountains}].',
        'Jamal left his jacket [on the {bus}].', 'The puppy crawled [under the {fence}].', 'The coins rolled [off the {table}].',
        'Mom planted tulips [along the {path}].', 'The library is [across the {street}].', '[After {dinner}], we played a board game.',
        'The ducks paddled [toward the {shore}].', 'A spider spun a web [outside my {window}].', 'Ella practiced piano [until {dinner}].',
        'The new student sat [beside {me}].', 'Coach Kim was proud [of {us}].', 'The bakery [on the {corner}] sells bagels.',
        'The bus drove [past the {school}].', 'A frog hopped [into the {pond}].', 'The children played [in the {snow}].',
        'The boat drifted [around the {island}].', 'We hiked [to the {waterfall}].', 'The picture [above the {fireplace}] is crooked.',
        'The baby giggled [during the puppet {show}].', 'Thunder rumbled [in the {distance}].', 'The hikers rested [under a shady {tree}].',
        'The museum is closed [on {Mondays}].', 'The lid [of the {jar}] is stuck.', 'The firefighter climbed [down the {ladder}].',
        'A rainbow appeared [after the {storm}].', 'The note [inside the {envelope}] was a surprise.', 'The kids stood [behind the {teacher}].',
        'The ball bounced [against the {wall}].', 'Ravi lives [near the {library}].', 'Sophie wrote a story [about a brave {dragon}].',
        'The mouse squeezed [through a tiny {hole}].', 'Our cat sleeps [beneath the {bed}].', 'The scouts camped [by the {river}].',
        'The puppy ran [toward {them}].',
    ];
    const prepParts = s => {
        const phrase = s.match(/\[([^\]]+)\]/)[1].replace(/[{}]/g, '');
        const object = s.match(/\{([^}]+)\}/)[1];
        const plain = s.replace(/[[\]{}]/g, '');
        const prep = phrase.split(' ')[0];
        const shown = s.replace(/\[([^\]]+)\]/, (_, p) => `<u>${p.replace(/[{}]/g, '')}</u>`).replace(/[{}]/g, '');
        return { phrase, object, plain, prep, shown };
    };
    const PRONOUN_OBJ = ['me', 'us', 'them', 'him', 'her'];

    // ── Preposition or adverb? [sentence, word, kind, object?]
    const PA = [
        ['Come inside.', 'inside', 'adverb'], ['We waited inside the tent.', 'inside', 'preposition', 'tent'],
        ['The kids played outside.', 'outside', 'adverb'], ['The kids played outside the cabin.', 'outside', 'preposition', 'cabin'],
        ['The balloon floated up.', 'up', 'adverb'], ['The cat climbed up the ladder.', 'up', 'preposition', 'ladder'],
        ['Please sit down.', 'down', 'adverb'], ['We rolled down the hill.', 'down', 'preposition', 'hill'],
        ['The puppy spun around.', 'around', 'adverb'], ['We walked around the lake.', 'around', 'preposition', 'lake'],
        ['The old fence fell over.', 'over', 'adverb'], ['The horse jumped over the fence.', 'over', 'preposition', 'fence'],
        ['Max fell behind.', 'behind', 'adverb'], ['Max hid behind the tree.', 'behind', 'preposition', 'tree'],
        ['From the bridge, we watched the boats below.', 'below', 'adverb'], ['The fish swam below the ice.', 'below', 'preposition', 'ice'],
        ['Stars twinkled above.', 'above', 'adverb'], ['Stars twinkled above the barn.', 'above', 'preposition', 'barn'],
        ['The bird flew off.', 'off', 'adverb'], ['The bird flew off the branch.', 'off', 'preposition', 'branch'],
        ['Jada swam across.', 'across', 'adverb'], ['Jada swam across the pool.', 'across', 'preposition', 'pool'],
        ['Bring your little sister along.', 'along', 'adverb'], ['We walked along the beach.', 'along', 'preposition', 'beach'],
        ['I have seen this movie before.', 'before', 'adverb'], ['Wash your hands before dinner.', 'before', 'preposition', 'dinner'],
        ['Please come in.', 'in', 'adverb'], ['Our cat sleeps in the basket.', 'in', 'preposition', 'basket'],
        ['A truck rumbled by.', 'by', 'adverb'], ['A truck rumbled by the school.', 'by', 'preposition', 'school'],
        ['A bus rushed past.', 'past', 'adverb'], ['A bus rushed past the park.', 'past', 'preposition', 'park'],
        ['The guard waved us through.', 'through', 'adverb'], ['We walked through the forest.', 'through', 'preposition', 'forest'],
        ['The box looked empty, but a gift was hidden underneath.', 'underneath', 'adverb'], ['The gift was hidden underneath the bed.', 'underneath', 'preposition', 'bed'],
        ['The show must go on.', 'on', 'adverb'], ['The book is on the shelf.', 'on', 'preposition', 'shelf'],
        ['Stay near so you don’t get lost.', 'near', 'adverb'], ['The baby ducks swam near the dock.', 'near', 'preposition', 'dock'],
    ];
    const boldWord = (s, w) => s.replace(new RegExp(`\\b${w}\\b`, 'i'), m => `<b>${m}</b>`);

    // ── Comparing with adverbs: [sentence, base adverb, answer, other accepted answers]
    const CMP = [
        ['A cheetah runs ___ than a horse.', 'fast', 'faster'], ['Of all the runners, Kai ran the ___.', 'fast', 'fastest'],
        ['Jada practiced ___ than anyone else on the team.', 'hard', 'harder'], ['Who worked the ___ on the science fair project?', 'hard', 'hardest'],
        ['The eagle flew ___ than the hawk.', 'high', 'higher'], ['Of all the kids, Leo jumped the ___.', 'high', 'highest'],
        ['The sun rises ___ in June than in December.', 'early', 'earlier'], ['Mia woke up the ___ of everyone in the family.', 'early', 'earliest'],
        ['Our bus arrived ___ than yours.', 'late', 'later'], ['Of the three friends, Ben stayed up the ___.', 'late', 'latest'],
        ['Grandpa can hold his breath ___ than I can.', 'long', 'longer'], ['Which of the three candles burned the ___?', 'long', 'longest'],
        ['The pizza arrived ___ than we expected.', 'soon', 'sooner'],
        ['Ana colors ___ than her little brother does.', 'carefully', 'more carefully'], ['Of all the painters, Jun worked the ___.', 'carefully', 'most carefully'],
        ['The swan glided ___ than the duck.', 'gracefully', 'more gracefully'], ['Of all the dancers, Rosa moved the ___.', 'gracefully', 'most gracefully'],
        ['The cat waited ___ than the dog.', 'patiently', 'more patiently'], ['Of all the campers, Zoe sang the ___.', 'cheerfully', 'most cheerfully'],
        ['Kim faced the big wave ___ than her cousin did.', 'bravely', 'more bravely'], ['The puppies ate ___ than the old dog.', 'eagerly', 'more eagerly'],
        ['The teacher spoke ___ than the excited kids.', 'calmly', 'more calmly'], ['Of all the singers, Amara sang the ___.', 'beautifully', 'most beautifully'],
        ['Hold the baby chick ___ than that!', 'gently', 'more gently'], ['Water flows ___ in spring than in fall.', 'rapidly', 'more rapidly'],
        ['Of all the archers, Ravi aimed the ___.', 'accurately', 'most accurately'], ['This year our team trained ___ than last year.', 'seriously', 'more seriously'],
        ['Lila reads ___ than she did last year.', 'well', 'better'], ['Of all the cooks in our family, Grandpa makes soup the ___.', 'well', 'best'],
        ['Our team played ___ today than last week.', 'badly', 'worse'], ['Of all the players, I bowled the ___ today.', 'badly', 'worst'],
        ['Sam threw the ball ___ than Jay did.', 'far', 'farther', ['further']], ['Who can kick the ball the ___?', 'far', 'farthest', ['furthest']],
        ['Tia explained the problem ___ than the book did.', 'clearly', 'more clearly'],
        ['The tortoise moved ___ than the hare.', 'slowly', 'more slowly'], ['Of all the animals in the race, the snail moved the ___.', 'slowly', 'most slowly'],
        ['Our dog barks ___ than the neighbor’s dog.', 'loudly', 'more loudly'], ['Of all the fans, Uncle Joe cheered the ___.', 'loudly', 'most loudly'],
        ['Leo finished the test ___ than I did.', 'quickly', 'more quickly'], ['Of all the swimmers, Nia swam the ___.', 'fast', 'fastest'],
        ['A rocket flies ___ than a jet.', 'high', 'higher'], ['Of all the planes at the air show, the red one flew the ___.', 'high', 'highest'],
        ['My alarm rang ___ than yours.', 'early', 'earlier'], ['Dad worked ___ tonight than last night.', 'late', 'later'],
        ['Of all the guests, Aunt Bea arrived the ___.', 'late', 'latest'], ['The second movie lasted ___ than the first one.', 'long', 'longer'],
        ['Which of the four teams practiced the ___?', 'hard', 'hardest'], ['I can whistle ___ than my brother.', 'well', 'better'],
        ['Ty spells ___ than he did in second grade.', 'well', 'better'], ['My old shoes fit ___ than my new ones.', 'badly', 'worse'],
        ['Of all the kids, Ava threw the ball the ___.', 'far', 'farthest', ['furthest']], ['Of all the students, Kenji spoke the ___.', 'clearly', 'most clearly'],
        ['Of all the hikers, Grandpa walked the ___.', 'steadily', 'most steadily'],
    ];
    const cmpWhy = ([s, base, ans]) => {
        const two = / than /.test(s);
        if (base === 'well' || base === 'badly' || base === 'far') return `<i>${base}</i> is irregular: ${base} → ${base === 'well' ? 'better → best' : base === 'badly' ? 'worse → worst' : 'farther → farthest'}. ${two ? 'Two things are compared' : 'Three or more are compared'}, so use <b>${ans}</b>.`;
        if (/ly$/.test(base)) return `<i>${base}</i> ends in -ly, so use <b>${two ? 'more' : 'most'}</b> instead of an ending. ${two ? 'Two are compared (than).' : 'Three or more are compared (of all).'}`;
        return `<i>${base}</i> is a short adverb, so add <b>-${two ? 'er' : 'est'}</b>${base === 'early' ? ' (change y to i)' : ''}. ${two ? 'Two are compared (than).' : 'Three or more are compared.'}`;
    };

    // ── Correct the sentence (Daily-Language-Review style): [wrong, right, errors, why, hint, other accepted answers]
    const DLR = [
        ['the turtle moved slow across the road', 'The turtle moved slowly across the road.', 3, 'Capital <i>T</i>; <i>slow → slowly</i> (it tells how the turtle moved); period at the end.', 'Check the capital, a word that tells how, and the end mark.'],
        ['jada didnt get no sleep last night.', 'Jada didn\'t get any sleep last night.', 3, 'Capital <i>J</i>; apostrophe in <i>didn\'t</i>; <i>no → any</i> (one negative is enough).', 'Check the capital, an apostrophe, and a double negative.', ['Jada got no sleep last night.']],
        ['you did good on your test', 'You did well on your test.', 3, 'Capital <i>Y</i>; <i>good → well</i> (it tells how you did); period.', 'Check the capital, good or well, and the end mark.'],
        ['the apple pie smells well', 'The apple pie smells good.', 3, 'Capital <i>T</i>; <i>well → good</i> (after the sense verb <i>smells</i>, use an adjective); period.', 'Check the capital, good or well, and the end mark.'],
        ['i cant hardly wait for saturday', 'I can hardly wait for Saturday.', 4, 'Capital <i>I</i>; <i>cant → can</i> (hardly is already negative); capital <i>Saturday</i>; period.', 'Check capitals (two), a double negative, and the end mark.'],
        ['nobody never sits in that chair', 'Nobody ever sits in that chair.', 3, 'Capital <i>N</i>; <i>never → ever</i>; period.', 'Check the capital, a double negative, and the end mark.'],
        ['maya sings real good', 'Maya sings really well.', 4, 'Capital <i>M</i>; <i>real → really</i> (it describes an adverb); <i>good → well</i> (it tells how Maya sings); period.', 'Check the capital, two describing words, and the end mark.'],
        ['the puppy felt badly after eating the sock', 'The puppy felt bad after eating the sock.', 3, 'Capital <i>T</i>; <i>badly → bad</i> (after the linking verb <i>felt</i>, use an adjective); period.', 'Check the capital, bad or badly, and the end mark.'],
        ['dad drives very careful in the snow', 'Dad drives very carefully in the snow.', 3, 'Capital <i>D</i>; <i>careful → carefully</i> (it tells how Dad drives); period.', 'Check the capital, a word that tells how, and the end mark.'],
        ['we didnt see nobody at the park on sunday', 'We didn\'t see anybody at the park on Sunday.', 5, 'Capital <i>W</i>; apostrophe in <i>didn\'t</i>; <i>nobody → anybody</i>; capital <i>Sunday</i>; period.', 'Check capitals (two), an apostrophe, a double negative, and the end mark.', ['We didn\'t see anyone at the park on Sunday.']],
        ['ms. lee speaks spanish good', 'Ms. Lee speaks Spanish well.', 5, 'Capitals in <i>Ms.</i>, <i>Lee</i> and <i>Spanish</i>; <i>good → well</i>; period.', 'Check capitals (three), good or well, and the end mark.'],
        ['that was a terrible loud thunderstorm', 'That was a terribly loud thunderstorm.', 3, 'Capital <i>T</i>; <i>terrible → terribly</i> (it tells how loud); period.', 'Check the capital, a word that describes an adjective, and the end mark.'],
        ['the kittens played quiet under the porch', 'The kittens played quietly under the porch.', 3, 'Capital <i>T</i>; <i>quiet → quietly</i> (it tells how they played); period.', 'Check the capital, a word that tells how, and the end mark.'],
        ['there isnt nothing in the box', 'There isn\'t anything in the box.', 4, 'Capital <i>T</i>; apostrophe in <i>isn\'t</i>; <i>nothing → anything</i>; period.', 'Check the capital, an apostrophe, a double negative, and the end mark.', ['There is nothing in the box.']],
        ['leo and i ran quick to the bus', 'Leo and I ran quickly to the bus.', 4, 'Capitals in <i>Leo</i> and <i>I</i>; <i>quick → quickly</i>; period.', 'Check capitals (two), a word that tells how, and the end mark.'],
        ['our team played bad in the first game', 'Our team played badly in the first game.', 3, 'Capital <i>O</i>; <i>bad → badly</i> (it tells how they played); period.', 'Check the capital, bad or badly, and the end mark.'],
        ['does this soup taste well to you', 'Does this soup taste good to you?', 3, 'Capital <i>D</i>; <i>well → good</i> (after the sense verb <i>taste</i>); question mark.', 'Check the capital, good or well, and the end mark (is it asking?).'],
        ['grandma doesnt want no help in the kitchen', 'Grandma doesn\'t want any help in the kitchen.', 4, 'Capital <i>G</i>; apostrophe in <i>doesn\'t</i>; <i>no → any</i>; period.', 'Check the capital, an apostrophe, a double negative, and the end mark.'],
        ['the hikers walked careful along the cliff', 'The hikers walked carefully along the cliff.', 3, 'Capital <i>T</i>; <i>careful → carefully</i>; period.', 'Check the capital, a word that tells how, and the end mark.'],
        ['emma answered every question correct', 'Emma answered every question correctly.', 3, 'Capital <i>E</i>; <i>correct → correctly</i> (it tells how she answered); period.', 'Check the capital, a word that tells how, and the end mark.'],
        ['i havent never been to chicago', 'I haven\'t ever been to Chicago.', 5, 'Capital <i>I</i>; apostrophe in <i>haven\'t</i>; <i>never → ever</i>; capital <i>Chicago</i>; period.', 'Check capitals (two), an apostrophe, a double negative, and the end mark.', ['I have never been to Chicago.']],
        ['the band played so good at the parade', 'The band played so well at the parade.', 3, 'Capital <i>T</i>; <i>good → well</i> (it tells how the band played); period.', 'Check the capital, good or well, and the end mark.'],
        ['you jumped real high on the trampoline', 'You jumped really high on the trampoline.', 3, 'Capital <i>Y</i>; <i>real → really</i> (it describes the adverb <i>high</i>); period or exclamation point.', 'Check the capital, a word that describes another describing word, and the end mark.'],
        ['the baby slept peaceful in her crib', 'The baby slept peacefully in her crib.', 3, 'Capital <i>T</i>; <i>peaceful → peacefully</i>; period.', 'Check the capital, a word that tells how, and the end mark.'],
        ['my brother cant find his shoes nowhere', 'My brother can\'t find his shoes anywhere.', 4, 'Capital <i>M</i>; apostrophe in <i>can\'t</i>; <i>nowhere → anywhere</i>; period.', 'Check the capital, an apostrophe, a double negative, and the end mark.'],
        ['the class listened good to the speaker', 'The class listened well to the speaker.', 3, 'Capital <i>T</i>; <i>good → well</i>; period.', 'Check the capital, good or well, and the end mark.'],
        ['the music in the gym was awful loud', 'The music in the gym was awfully loud.', 3, 'Capital <i>T</i>; <i>awful → awfully</i> (it tells how loud); period.', 'Check the capital, a word that describes an adjective, and the end mark.'],
        ['nobody cant open this jar', 'Nobody can open this jar.', 3, 'Capital <i>N</i>; <i>cant → can</i> (nobody is already negative); period.', 'Check the capital, a double negative, and the end mark.'],
        ['sam doesnt never eat breakfast before school', 'Sam doesn\'t ever eat breakfast before school.', 4, 'Capital <i>S</i>; apostrophe in <i>doesn\'t</i>; <i>never → ever</i>; period.', 'Check the capital, an apostrophe, a double negative, and the end mark.', ['Sam never eats breakfast before school.']],
        ['the chorus sang beautiful at the spring concert', 'The chorus sang beautifully at the spring concert.', 3, 'Capital <i>T</i>; <i>beautiful → beautifully</i>; period.', 'Check the capital, a word that tells how, and the end mark.'],
        ['her new bike works good', 'Her new bike works well.', 3, 'Capital <i>H</i>; <i>good → well</i> (it tells how the bike works); period.', 'Check the capital, good or well, and the end mark.'],
        ['we waited patient for the movie to start', 'We waited patiently for the movie to start.', 3, 'Capital <i>W</i>; <i>patient → patiently</i>; period.', 'Check the capital, a word that tells how, and the end mark.'],
        ['did you sleep good last night', 'Did you sleep well last night?', 3, 'Capital <i>D</i>; <i>good → well</i>; question mark.', 'Check the capital, good or well, and the end mark (is it asking?).'],
        ['there wasnt no snow in denver this winter', 'There wasn\'t any snow in Denver this winter.', 5, 'Capital <i>T</i>; apostrophe in <i>wasn\'t</i>; <i>no → any</i>; capital <i>Denver</i>; period.', 'Check capitals (two), an apostrophe, a double negative, and the end mark.', ['There was no snow in Denver this winter.']],
        ['the lemonade tastes sweetly', 'The lemonade tastes sweet.', 3, 'Capital <i>T</i>; <i>sweetly → sweet</i> (after the sense verb <i>tastes</i>, use an adjective); period.', 'Check the capital, a word after a sense verb, and the end mark.'],
        ['why did the dog bark so loud', 'Why did the dog bark so loudly?', 3, 'Capital <i>W</i>; <i>loud → loudly</i> (it tells how the dog barked); question mark.', 'Check the capital, a word that tells how, and the end mark.'],
    ];
    const withBang = list => list.flatMap(s => /\.$/.test(s) ? [s, s.replace(/\.$/, '!')] : [s]);

    // ── Open writing prompts ──
    const WRITE = [
        ['when', 'a morning at school', 'Tomorrow our class will plant beans <u>in the garden</u>.', 'Tomorrow'],
        ['where', 'a pet', 'My cat curled up <u>on the warm windowsill</u> and slept there all afternoon.', 'there'],
        ['how', 'a sport', 'Kendra dribbled the ball skillfully <u>down the court</u>.', 'skillfully'],
        ['how', 'the weather', 'The snow fell silently <u>over the sleeping town</u>.', 'silently'],
        ['when', 'a trip', 'Last summer we finally drove <u>to the Grand Canyon</u>.', 'finally'],
        ['where', 'a hiding place', 'My little brother hid upstairs <u>under his bed</u>.', 'upstairs'],
        ['how', 'cooking', 'Dad stirred the soup slowly <u>with a wooden spoon</u>.', 'slowly'],
        ['how much', 'an animal', 'The baby giraffe was very wobbly <u>on its long legs</u>.', 'very'],
        ['when', 'a holiday', 'We always eat dumplings <u>on New Year’s Day</u>.', 'always'],
        ['where', 'a playground', 'The kids raced outside and climbed <u>up the rope ladder</u>.', 'outside'],
        ['how', 'a musician', 'The drummer played loudly <u>during the parade</u>.', 'loudly'],
        ['where', 'a lost item', 'I looked everywhere <u>for my library book</u>.', 'everywhere'],
        ['when', 'a birthday', 'Soon we will light the candles <u>on the cake</u>.', 'Soon'],
        ['how much', 'a meal', 'The tacos <u>at the fair</u> were really spicy.', 'really'],
        ['how', 'a storm', 'The wind blew fiercely <u>through the trees</u>.', 'fiercely'],
        ['when', 'a hobby', 'We often go fishing <u>with Grandpa</u>.', 'often'],
    ];

    LA.register({
        course: 'grammar',
        id: 9,
        goals: [
            'Find <b>adverbs</b> and tell whether they say <b>how, when, where</b> or <b>how much</b>.',
            'Choose between an adjective and an adverb — including <b>good/well</b> and <b>bad/badly</b> — and compare with adverbs.',
            'Spot and fix <b>double negatives</b>: one "no" word per idea is enough.',
            'Find <b>prepositional phrases</b>, their prepositions and objects, and tell a preposition from an adverb.',
        ],
        reminder: 'Adverbs tell how, when, where or how much (slowly, tomorrow, here, very). Verbs take adverbs (sang well); nouns and linking verbs take adjectives (smells good). One negative per idea (don’t have any). A prepositional phrase = preposition + object (under the bed).',
        tutorial: [
            {
                h: 'Adverbs: words that tell more about verbs',
                html: `<p>An <b>adverb</b> describes a <b>verb</b>, an <b>adjective</b>, or another <b>adverb</b>. Most adverbs answer one of
                    four questions:</p>
                    <table><tr><th>Question</th><th>Examples</th><th>In a sentence</th></tr>
                    <tr><td><b>How?</b></td><td>slowly, carefully, loudly, fast, hard, well</td><td>The turtle crawled <span class="hl1">slowly</span>.</td></tr>
                    <tr><td><b>When?</b> (How often?)</td><td>now, today, tomorrow, soon, later, first, always, often, never</td><td>We will swim <span class="hl2">tomorrow</span>.</td></tr>
                    <tr><td><b>Where?</b></td><td>here, there, outside, upstairs, nearby, away, everywhere</td><td>The kids ran <span class="hl3">outside</span>.</td></tr>
                    <tr><td><b>How much?</b> (To what extent?)</td><td>very, too, so, quite, really, almost, extremely</td><td>The soup is <span class="hl4">very</span> hot.</td></tr></table>
                    <div class="la-key"><b>How to find one:</b> find the verb first. Then ask "How? When? Where?" about it. The word that answers is an adverb.
                    The "how much" adverbs usually sit right in front of an adjective or another adverb: <i>very hot, too fast, really well</i>.</div>
                    <div class="la-warn"><b>Careful with -ly!</b> Many adverbs end in <b>-ly</b> (quickly, softly), but not all do (<i>fast, soon,
                    here, never, very</i>). And some -ly words are <b>adjectives</b>: a <i>friendly</i> dog, a <i>lovely</i> day, a <i>lonely</i> owl.
                    Always ask what the word describes.</div>`,
            },
            {
                h: 'Adjective or adverb? Ask what it describes',
                html: `<p>Adjectives and adverbs are often twins: <i>quick/quickly, careful/carefully, quiet/quietly</i>. To choose, find the word being described.</p>
                    <div class="la-cols"><div><h4>Describes a NOUN → adjective</h4><p>a <span class="hl1">careful</span> driver<br>a <span class="hl1">quiet</span> owl<br>a <span class="hl1">slow</span> turtle</p></div>
                    <div><h4>Describes a VERB → adverb</h4><p>She drives <span class="hl3">carefully</span>.<br>The owl hooted <span class="hl3">quietly</span>.<br>The turtle moved <span class="hl3">slowly</span>.</p></div></div>
                    <p><b>Linking verbs are the trick.</b> Verbs like <i>is, are, was, seem, become, grow</i> and the sense verbs <i>look, feel, smell, taste,
                    sound</i> often do not show action. They link the subject to a word that describes it — so that word is an <b>adjective</b>.</p>
                    <table><tr><th>Linking verb (describes the subject)</th><th>Action verb (tells how)</th></tr>
                    <tr><td>The bread smells <b>delicious</b>. (the bread is delicious)</td><td>The dog smelled the bread <b>eagerly</b>.</td></tr>
                    <tr><td>Dad looked <b>tired</b>. (Dad was tired)</td><td>Dad looked <b>carefully</b> at the map.</td></tr>
                    <tr><td>The soup tastes <b>salty</b>.</td><td>The cook tasted the soup <b>carefully</b>.</td></tr></table>
                    <div class="la-tip"><b>The "is" test:</b> try putting <i>is</i> or <i>was</i> in place of the verb. "The bread <u>is</u> delicious" makes sense,
                    so <i>smells</i> is linking and the adjective is right.</div>
                    <div class="la-warn"><b>Real vs. really:</b> <i>real</i> is an adjective (a real diamond). To say "how much," use <b>really</b>:
                    "The water was <b>really</b> cold," not "real cold."</div>`,
            },
            {
                h: 'good or well? bad or badly?',
                html: `<div class="la-rule">good = adjective (a good song) &nbsp;|&nbsp; well = adverb (sings well)</div>
                    <ul><li><b>Good</b> describes nouns: a <i>good</i> book, a <i>good</i> idea. It also follows linking verbs: The pizza tastes <i>good</i>. Your plan sounds <i>good</i>.</li>
                    <li><b>Well</b> tells <i>how</i> something is done: She sings <i>well</i>. You did <i>well</i> on the test. The plan worked <i>well</i>.</li>
                    <li><b>Special case:</b> when <i>well</i> means <b>healthy</b>, it is an adjective: "I had a cold, but now I am <i>well</i>."</li></ul>
                    <p>The same pattern works for <b>bad</b> (adjective) and <b>badly</b> (adverb):</p>
                    <div class="la-chips"><span>a bad storm</span><span>The milk smells bad.</span><span>I feel bad about it.</span><span>He sang badly.</span><span>The roof was badly damaged.</span></div>
                    <div class="la-warn"><b>Classic mistakes:</b> "You did <s>good</s> on the test" → <b>well</b>. "I feel <s>badly</s>" → <b>bad</b> (feel is a linking verb here).</div>`,
            },
            {
                h: 'Comparing with adverbs',
                html: `<p>Adverbs can compare actions, just like adjectives compare things (Step 8). Use the <b>-er</b> or <b>more</b> form for <b>two</b>,
                    and the <b>-est</b> or <b>most</b> form for <b>three or more</b>.</p>
                    <table><tr><th>Kind of adverb</th><th>Two</th><th>Three or more</th></tr>
                    <tr><td>Short adverbs: fast, hard, high, late, soon, long</td><td>fast<b>er</b></td><td>fast<b>est</b></td></tr>
                    <tr><td>early (y → i)</td><td>earl<b>ier</b></td><td>earl<b>iest</b></td></tr>
                    <tr><td>Adverbs ending in -ly</td><td><b>more</b> carefully</td><td><b>most</b> carefully</td></tr>
                    <tr><td>Irregular: well</td><td>better</td><td>best</td></tr>
                    <tr><td>Irregular: badly</td><td>worse</td><td>worst</td></tr>
                    <tr><td>Irregular: far</td><td>farther</td><td>farthest</td></tr></table>
                    <div class="la-warn">Never use both: "more faster" ✗ and "most carefullyest" ✗. Pick <i>-er</i> <b>or</b> <i>more</i>.</div>
                    <div class="la-tip"><b>Clue words:</b> <i>than</i> usually means two are compared ("ran faster <u>than</u> Leo"). <i>Of all</i> means three or more ("ran the fastest <u>of all</u>").</div>`,
            },
            {
                h: 'Negatives: one "no" is enough',
                html: `<p>A <b>negative</b> is a word that means "no." Use only <b>one</b> negative to say one "no" idea. Two negatives together make a
                    <b>double negative</b>, which is a mistake in school English (and in math, two negatives cancel out!).</p>
                    <div class="la-cols"><div><h4>Negative words</h4><p>no, not, -n’t (don’t, can’t, won’t), never, none, nobody, no one, nothing, nowhere, neither,
                    <b>hardly, barely, scarcely</b></p></div>
                    <div><h4>Positive partners</h4><p>any, ever, anyone / anybody, anything, anywhere, either — and <i>can, could, is, was</i> (without n’t)</p></div></div>
                    <table><tr><th>Double negative ✗</th><th>Fix 1: change one word to positive ✓</th><th>Fix 2: drop the n’t ✓</th></tr>
                    <tr><td>I don’t have <b>no</b> homework.</td><td>I don’t have <b>any</b> homework.</td><td>I have <b>no</b> homework.</td></tr>
                    <tr><td>Nobody <b>never</b> calls.</td><td>Nobody <b>ever</b> calls.</td><td>—</td></tr>
                    <tr><td>She <b>can’t</b> hardly wait.</td><td colspan="2">She <b>can</b> hardly wait. (<i>hardly</i> is already negative!)</td></tr></table>
                    <div class="la-warn"><b>Sneaky negatives:</b> <i>hardly, barely</i> and <i>scarcely</i> do not look negative, but they are. Never put
                    <i>-n’t</i> with them: "I <s>can’t</s> <b>can</b> barely see."</div>`,
            },
            {
                h: 'Prepositions and prepositional phrases',
                html: `<p>A <b>preposition</b> shows how a noun or pronoun is related to another word in the sentence — often <i>where</i> or <i>when</i>.</p>
                    <div class="la-chips"><span>about</span><span>above</span><span>across</span><span>after</span><span>along</span><span>around</span><span>at</span><span>before</span><span>behind</span><span>below</span><span>beneath</span><span>beside</span><span>between</span><span>by</span><span>down</span><span>during</span><span>for</span><span>from</span><span>in</span><span>inside</span><span>into</span><span>near</span><span>of</span><span>off</span><span>on</span><span>onto</span><span>outside</span><span>over</span><span>past</span><span>through</span><span>to</span><span>toward</span><span>under</span><span>until</span><span>up</span><span>with</span></div>
                    <div class="la-tip"><b>Squirrel trick:</b> many prepositions tell where a squirrel can go with a tree: <i>up</i> the tree, <i>around</i> the tree,
                    <i>behind</i> the tree, <i>under</i> the tree, <i>into</i> the tree, <i>near</i> the tree. (Time words like <i>during, after, until</i> are prepositions too.)</div>
                    <p>A <b>prepositional phrase</b> starts with a preposition and ends with a noun or pronoun called the <b>object of the preposition</b>.</p>
                    <div class="la-rule">preposition + (describing words) + object &nbsp;→&nbsp; <span class="hl3">under</span> the old wooden <span class="hl1">bridge</span></div>
                    <ul><li>The keys are <u><span class="hl3">under</span> the <span class="hl1">mat</span></u>.</li>
                    <li><u><span class="hl3">During</span> <span class="hl1">recess</span></u>, we played tag.</li>
                    <li>The girl <u><span class="hl3">with</span> the red <span class="hl1">backpack</span></u> is my cousin.</li></ul>
                    <div class="la-warn">When the object is a pronoun, use an <b>object pronoun</b>: <i>with <b>me</b>, beside <b>her</b>, for <b>us</b>, between you and <b>me</b></i> — not "with I."</div>`,
            },
            {
                h: 'Preposition or adverb?',
                html: `<p>Some words, like <i>inside, outside, up, down, around, behind, over, below, before</i>, can be <b>either</b> a preposition or an adverb.</p>
                    <div class="la-key"><b>The object test:</b> look right after the word. Is there a noun or pronoun that answers "what?"
                    Then it is a <b>preposition</b>. If nothing follows, it is an <b>adverb</b>.</div>
                    <table><tr><th>Adverb (no object)</th><th>Preposition (has an object)</th></tr>
                    <tr><td>Come <b>inside</b>.</td><td>Come <b>inside</b> the <u>tent</u>.</td></tr>
                    <tr><td>The balloon floated <b>up</b>.</td><td>The cat climbed <b>up</b> the <u>ladder</u>.</td></tr>
                    <tr><td>I have seen this movie <b>before</b>.</td><td>Wash your hands <b>before</b> <u>dinner</u>.</td></tr></table>`,
            },
            {
                h: 'Putting it together: a checklist',
                html: `<ol><li><b>Find the verb.</b> Is it an action verb or a linking verb (is, seems, looks, smells, feels, tastes)?</li>
                    <li><b>Action verb?</b> Words telling <i>how</i> it is done are adverbs: <i>sang <b>well</b>, ran <b>quickly</b></i>.</li>
                    <li><b>Linking verb or noun?</b> Use an adjective: <i>smells <b>good</b>, a <b>quick</b> runner</i>.</li>
                    <li><b>Comparing?</b> Two → -er / more. Three or more → -est / most. Never both.</li>
                    <li><b>Count the negatives.</b> More than one "no" word in one idea? Change one to <i>any, ever, anything, anywhere</i> — or drop the n’t.</li>
                    <li><b>Prepositions:</b> the phrase runs from the preposition to its object. No object? It is an adverb.</li></ol>
                    <div class="la-model">Yesterday our class walked <u>to the pond</u>. We moved quietly, but the frogs heard us anyway and hopped away.
                    Nobody saw <i>anything</i> for a while. Then Mia whispered, "Look <u>under the lily pad</u>!" A tiny frog sat very still. It was a really good day.</div>`,
            },
        ],
        summary: [
            { topic: 'Adverbs', points: ['Tell how, when, where, how much', 'slowly, tomorrow, outside, very', 'Not every -ly word is an adverb (friendly)'] },
            { topic: 'Adjective or adverb?', points: ['Noun or linking verb → adjective (smells good)', 'Action verb → adverb (sings well)', 'good/well, bad/badly, real/really'] },
            { topic: 'Negatives', points: ['One negative per idea', 'don’t … any, never … anything', 'hardly, barely, scarcely are negative already'] },
            { topic: 'Prepositions', points: ['Phrase = preposition + object (under the bed)', 'Object pronouns: with me, for us', 'No object → it is an adverb'] },
        ],
        examples: [
            { title: 'Find the adverb', q: 'Find the adverb: "The puppy barked loudly at the mail carrier."', steps: ['Find the verb: <i>barked</i>.', 'Ask: barked how? → <i>loudly</i>.', '<i>Loudly</i> tells how, so it is an adverb.'], answer: '<b>loudly</b> (tells how)' },
            { title: 'Adjective or adverb?', q: 'Choose: "The fresh bread smells (delicious / deliciously)."', steps: ['Find the verb: <i>smells</i>.', 'Try the "is" test: "The bread <u>is</u> delicious." It makes sense, so <i>smells</i> is a linking verb.', 'A linking verb is followed by an adjective that describes the subject.'], answer: '<b>delicious</b>' },
            { title: 'good or well?', q: 'Choose: "You did (good / well) on the spelling test."', steps: ['The missing word tells <i>how</i> you did.', '<i>Did</i> is an action verb, so it needs an adverb.', '<i>Well</i> is the adverb; <i>good</i> is the adjective.'], answer: '<b>well</b>' },
            { title: 'Compare with an adverb', q: 'Write the correct form: "The swan glided ___ than the duck. (gracefully)"', steps: ['<i>than</i> means two things are compared.', '<i>gracefully</i> ends in -ly, so do not add -er.', 'Use <i>more</i> in front of it.'], answer: '<b>more gracefully</b>' },
            { title: 'Fix a double negative', q: 'Fix: "We couldn’t find nothing in the attic."', steps: ['Count the negatives: <i>couldn’t</i> and <i>nothing</i> — two!', 'Change one to its positive partner: <i>nothing → anything</i>.', 'Read it again: one "no" idea, one negative word.'], answer: '<b>We couldn’t find anything in the attic.</b> (or: We found nothing in the attic.)' },
            { title: 'Prepositional phrase', q: 'Find the prepositional phrase and its object: "The girl with the red backpack is my cousin."', steps: ['Look for a preposition: <i>with</i>.', 'Go right until you reach the noun it points to: <i>with the red backpack</i>.', 'The noun at the end is the object: <i>backpack</i>.'], answer: 'Phrase: <b>with the red backpack</b>; object: <b>backpack</b>' },
            { title: 'Preposition or adverb?', q: 'Is <b>inside</b> a preposition or an adverb? (a) "Come inside." (b) "We waited inside the tent."', steps: ['(a) Nothing comes after <i>inside</i> — no object. So it is an adverb (tells where).', '(b) <i>inside</i> is followed by <i>the tent</i>, a noun. That is its object.', 'A word with an object is a preposition.'], answer: '(a) <b>adverb</b>; (b) <b>preposition</b>' },
        ],
        practice: [
            {
                id: 'find-adverb', name: 'Find the adverb', level: 1,
                directions: 'Circle the letter of the word that is an adverb.',
                gen(rng) {
                    const e = rng.pick(ADV);
                    const [s, adv, tells, target, others] = e;
                    return {
                        topic: 'adv-' + ADV.indexOf(e),
                        q: `Which word in this sentence is an adverb?<br>"${s}"`,
                        ans: LA.mc(rng, adv, rng.sample(others, 2), { inline: true }),
                        hint: 'Find the verb (or a describing word). Which word tells how, when, where or how much about it?',
                        sol: `<b>${adv}</b> tells ${tellsKey(tells) === 'how much (to what extent)' ? 'how much' : tellsKey(tells)} about <i>${target}</i>, so it is an adverb.`,
                    };
                },
            },
            {
                id: 'adverb-tells', name: 'How, when, where or how much?', level: 1,
                directions: 'What does the underlined adverb tell? Circle the letter.',
                gen(rng) {
                    const e = rng.pick(ADV);
                    const [s, adv, tells, target] = e;
                    const t = tellsKey(tells);
                    return {
                        topic: 'adv-' + ADV.indexOf(e),
                        q: `"${s.replace(new RegExp(`\\b${adv}\\b`), LA.u(adv))}"`,
                        ans: LA.mc(null, t, TELLS, { keepOrder: true, inline: true }),
                        hint: `Ask a question about <i>${target}</i>: How? When? Where? How much? Which one does <i>${adv}</i> answer?`,
                        sol: `<i>${adv}</i> answers "${QWORD[t]}" about <i>${target}</i>.${tells.includes('often') ? ' Words like always, often and never tell when (how often).' : ''}`,
                    };
                },
            },
            {
                id: 'negative-choose', name: 'One negative only', level: 1,
                directions: 'Choose the word that completes the sentence without a double negative.',
                gen(rng) {
                    const n = rng.pick(NEG);
                    const p = negParts(n);
                    return {
                        topic: 'neg-' + NEG.indexOf(n),
                        q: p.blank,
                        ans: LA.mc(rng, p.right, [p.wrong], { inline: true }),
                        hint: 'Count the negative words (no, not, -n’t, never, nobody, nothing, nowhere, none, hardly, barely, scarcely). You may use only one.',
                        sol: negWhy(p),
                    };
                },
            },
            {
                id: 'prep-find', name: 'Find the preposition', level: 1,
                directions: 'Write the preposition in each sentence.',
                gen(rng) {
                    const pr = rng.pick(PREP);
                    const p = prepParts(pr);
                    return {
                        topic: 'prep-' + PREP.indexOf(pr),
                        q: `"${p.plain}"`,
                        ans: LA.text(p.prep.toLowerCase(), [p.prep]),
                        hint: 'Look for a small word that shows where or when — like the ways a squirrel can go with a tree (up, under, near…).',
                        sol: `<b>${p.prep.toLowerCase()}</b> is the preposition. It begins the phrase <i>${p.phrase}</i>, and its object is <i>${p.object}</i>.`,
                    };
                },
            },
            {
                id: 'adj-or-adv', name: 'Adjective or adverb?', level: 2,
                directions: 'Choose the word that correctly completes each sentence.',
                gen(rng) {
                    const e = rng.pick(AA);
                    const [s, right, wrong, , kind] = e;
                    const q = s.startsWith('___') ? LA.cap(s) : s;
                    return { q: q.replace('___', LA.blank), ans: LA.mc(rng, right, [wrong], { inline: true }), topic: 'aa-' + AA.indexOf(e), hint: aaHint(kind), sol: aaWhy(e) };
                },
            },
            {
                id: 'good-well', name: 'good/well, bad/badly', level: 2,
                directions: 'Choose the word that correctly completes each sentence.',
                gen(rng) {
                    const e = rng.pick(GW);
                    const [s, right, wrong, why] = e;
                    return {
                        q: s.replace('___', LA.blank), ans: LA.mc(rng, right, [wrong], { inline: true }), topic: 'gw-' + GW.indexOf(e),
                        hint: /well|good/.test(right) ? 'Does the word describe a noun (or come after is, seems, tastes, smells…)? Or does it tell how something is done?' : 'Does the word come after a linking verb (feel, smell, look, taste) or tell how something is done?',
                        sol: gwSol(e),
                    };
                },
            },
            {
                id: 'compare-adverb', name: 'Comparing with adverbs', level: 2,
                directions: 'Write the correct form of the adverb in ( ) to complete the sentence.',
                gen(rng) {
                    const e = rng.pick(CMP);
                    const [s, base, ans, alt] = e;
                    return {
                        q: `${s.replace('___', LA.blank)} (${b(base)})`,
                        ans: LA.text(ans, [ans, ...(alt || [])]),
                        hint: / than /.test(s) ? 'How many actions are compared? Does the adverb end in -ly, or is it a short word — or irregular (well, badly, far)?' : 'Are three or more compared? Does the adverb end in -ly, or is it a short word — or irregular (well, badly, far)?',
                        sol: cmpWhy(e),
                    };
                },
            },
            {
                id: 'prep-phrase', name: 'Write the prepositional phrase', level: 2,
                directions: 'Write the whole prepositional phrase from each sentence.',
                gen(rng) {
                    const pr = rng.pick(PREP);
                    const p = prepParts(pr);
                    return {
                        topic: 'prep-' + PREP.indexOf(pr),
                        q: `"${p.plain}"`,
                        ans: LA.text(p.phrase, [p.phrase], { wide: true }),
                        hint: 'Find the preposition, then keep going until you reach the noun or pronoun it points to.',
                        sol: `The phrase starts with the preposition <i>${p.prep.toLowerCase()}</i> and ends with its object <i>${p.object}</i>: <b>${p.phrase}</b>.`,
                    };
                },
            },
            {
                id: 'prep-object', name: 'Object of the preposition', level: 2,
                directions: 'The prepositional phrase is underlined. Write the object of the preposition.',
                gen(rng) {
                    const pr = rng.pick(PREP);
                    const p = prepParts(pr);
                    return {
                        topic: 'prep-' + PREP.indexOf(pr),
                        q: `"${p.shown}"`,
                        ans: LA.text(p.object),
                        hint: 'The object is the noun or pronoun at the end of the phrase. Ask: "' + p.prep.toLowerCase() + ' what?" or "' + p.prep.toLowerCase() + ' whom?"',
                        sol: `${LA.cap(p.prep.toLowerCase())} what? → <b>${p.object}</b>. ${PRONOUN_OBJ.includes(p.object) ? 'It is an object pronoun, which is the kind that follows a preposition.' : 'Words like the, a and describing words are not the object.'}`,
                    };
                },
            },
            {
                id: 'prep-or-adverb', name: 'Preposition or adverb?', level: 3,
                directions: 'Is the word in bold a preposition or an adverb? Circle the letter.',
                gen(rng) {
                    const [s, w, kind, obj] = rng.pick(PA);
                    return {
                        q: `"${boldWord(s, w)}"`,
                        ans: LA.mc(null, kind, ['preposition', 'adverb'], { keepOrder: true }),
                        hint: `Look right after <i>${w}</i>. Is there a noun or pronoun that answers "${w} what?"`,
                        sol: kind === 'preposition' ? `<i>${w}</i> has an object (<i>${obj}</i>), so it is a <b>preposition</b>.` : `Nothing answers "${w} what?" — there is no object. <i>${w}</i> tells where or when about the verb, so it is an <b>adverb</b>.`,
                    };
                },
            },
            {
                id: 'fix-negative', name: 'Fix the double negative', level: 3,
                directions: 'Each sentence has a double negative. Rewrite it, changing the word in bold so only one negative is left.',
                gen(rng) {
                    const n = rng.pick(NEG);
                    const p = negParts(n);
                    const alts = [p.good, ...(SYN[p.right] || []).map(x => p.good.replace(new RegExp(`\\b${p.right}\\b`), x))];
                    return {
                        q: p.show,
                        ans: LA.rewrite(p.good, alts), topic: 'neg-' + NEG.indexOf(n),
                        hint: 'Change the bold word to its positive partner: no → any, nothing → anything, never → ever, nobody → anybody, nowhere → anywhere, can’t → can.',
                        sol: negWhy(p),
                    };
                },
            },
            {
                id: 'fix-word', name: 'Find and fix the describing word', level: 3,
                directions: 'One word in each sentence is used incorrectly. Write the correct word.',
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const e = rng.pick(AA);
                        const [s, right, wrong, , kind] = e;
                        let bad = s.replace('___', wrong);
                        bad = LA.cap(bad);
                        return { q: `"${bad}"`, ans: LA.text(right), topic: 'aa-' + AA.indexOf(e), hint: aaHint(kind), sol: `<i>${wrong}</i> should be <b>${right}</b>. ${aaWhy(e)}` };
                    }
                    const e = rng.pick(GW);
                    const [s, right, wrong] = e;
                    return { q: `"${s.replace('___', wrong)}"`, ans: LA.text(right), topic: 'gw-' + GW.indexOf(e), hint: 'Check good/well or bad/badly. What does the word describe?', sol: `<i>${wrong}</i> should be <b>${right}</b>. ${gwSol(e)}` };
                },
            },
            {
                id: 'dlr-edit', name: 'Correct the sentence', level: 3,
                directions: 'Each sentence has the number of mistakes shown in ( ). Rewrite it correctly. (A missing capital, apostrophe or end mark counts as one mistake; so does a wrong word.)',
                gen(rng) {
                    const [wrong, right, n, why, hint, alts] = rng.pick(DLR);
                    return {
                        q: `${wrong} <b>(${n} mistakes)</b>`,
                        ans: LA.rewrite(right, withBang([right, ...(alts || [])])),
                        hint,
                        sol: why,
                    };
                },
            },
            {
                id: 'write-adverb', name: 'Write your own', level: 3,
                directions: 'Write one sentence for each prompt. Underline the prepositional phrase.',
                gen(rng) {
                    const [kind, topic, sample, adv] = rng.pick(WRITE);
                    return {
                        q: `Write a sentence about <b>${topic}</b> that has an adverb telling <b>${kind}</b> and a prepositional phrase.`,
                        ans: LA.open(`${sample} (adverb: <i>${adv}</i>)`, [`It has an adverb that tells ${kind}.`, 'It has a prepositional phrase: preposition + object.', 'It is a complete sentence with a capital and an end mark.', 'There is no double negative.'], { lines: 2 }),
                        hint: kind === 'how much' ? 'Use very, really, quite or too in front of an adjective. Add a phrase starting with in, on, under, across…' : `Pick an adverb that answers "${kind}?" Then add a phrase starting with a preposition like in, on, under, across or to.`,
                        sol: 'Check: one adverb of the right kind, one prepositional phrase that ends with a noun or pronoun.',
                    };
                },
            },
        ],
        assignment: [
            ['find-adverb', 4], ['adverb-tells', 4], ['negative-choose', 4], ['prep-find', 3],
            ['adj-or-adv', 5], ['good-well', 5], ['compare-adverb', 4], ['prep-phrase', 4], ['prep-object', 3],
            ['prep-or-adverb', 3], ['fix-negative', 3], ['fix-word', 3], ['dlr-edit', 3], ['write-adverb', 1],
        ],
    });
})();
