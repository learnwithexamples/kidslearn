/* Reading · Step 3 · Word Detective: Context Clues & Word Parts */
(function () {
    'use strict';

    // ── Shared helpers ──────────────────────────────────────────────────
    function body(parts) {
        let n = 0;
        return parts.map(x => `<p><span class="pn">${++n}</span> ${x}</p>`).join('');
    }
    function item(rng, x) {
        const [t] = x;
        if (t === 'mc') { const [, q, a, w, hint, sol] = x; return { q, ans: LA.mc(rng, a, w), hint, sol }; }
        if (t === 'open') { const [, q, sample, check, hint, sol, lines] = x; return { q, ans: LA.open(sample, check, { lines: lines || 3 }), hint, sol }; }
        throw new Error('unknown item type ' + t);
    }
    const passageGen = bank => rng => {
        const p = rng.pick(bank);
        return { title: p.title, passage: body(p.parts), items: p.qs.map(x => item(rng, x)) };
    };
    const bold = (s, w) => s.replace(`**${w}**`, `<b>${w}</b>`);

    // ── Context-clue sentences ─────────────────────────────────────────
    // [sentence with **word**, word, meaning, [wrong meanings], clue type, clue words]
    const D = 'def', A = 'ant', E = 'ex', G = 'gen';
    const CLUE_NAMES = {
        def: 'Definition or synonym — the sentence tells the meaning',
        ant: 'Antonym or contrast — the sentence gives an opposite',
        ex: 'Examples — the sentence lists examples',
        gen: 'General sense — clues from the whole sentence',
    };
    const CLUE_ORDER = [D, A, E, G].map(k => CLUE_NAMES[k]);
    const CLUE_SIGNAL = {
        def: 'Look for <i>or</i>, commas, dashes, <i>which means</i>, <i>in other words</i>, or <i>is</i> right after the word.',
        ant: 'Look for contrast words like <i>but</i>, <i>unlike</i>, <i>however</i>, <i>instead of</i>, <i>while</i>, <i>rather than</i>.',
        ex: 'Look for <i>such as</i>, <i>like</i>, <i>for example</i>, <i>including</i>, or a list.',
        gen: 'Picture what is happening in the whole sentence. What would make sense?',
    };
    const CONTEXT = [
        ['The doctor said the cut would **heal**, or get better, in about a week.', 'heal', 'get better', ['get worse', 'start to bleed', 'begin to itch'], D, 'or get better'],
        ['Unlike his **timid** sister, Leo raced right up to the stage to sing.', 'timid', 'shy and easily scared', ['bold and brave', 'tall and strong', 'loud and silly'], A, 'Unlike … Leo raced right up to the stage'],
        ['**Reptiles**, such as snakes, lizards, and turtles, have dry, scaly skin.', 'Reptiles', 'a group of animals with scaly skin', ['animals with soft fur', 'birds that cannot fly', 'insects with six legs'], E, 'such as snakes, lizards, and turtles'],
        ['After the long race, the runners were so **parched** that they gulped down whole bottles of water.', 'parched', 'very thirsty', ['very hungry', 'very proud', 'very sleepy'], G, 'gulped down whole bottles of water'],
        ['Mia felt **anxious** — worried and nervous — before her piano recital.', 'anxious', 'worried and nervous', ['proud and calm', 'sleepy and bored', 'happy and excited'], D, 'worried and nervous'],
        ['The first part of the climb was **strenuous**, but the walk back down was easy.', 'strenuous', 'needing a lot of effort', ['easy and relaxing', 'short and quick', 'quiet and peaceful'], A, 'but … easy'],
        ['We packed **provisions** like bread, cheese, apples, and water for the long hike.', 'provisions', 'food and supplies for a trip', ['maps and compasses', 'heavy boots', 'tents and sleeping bags'], E, 'like bread, cheese, apples, and water'],
        ['The thunder was so **deafening** that we had to cover our ears.', 'deafening', 'extremely loud', ['very quiet', 'very bright', 'far away'], G, 'we had to cover our ears'],
        ['The **summit**, the very top of the mountain, was covered in snow.', 'summit', 'the top of a mountain', ['the bottom of a valley', 'a narrow path', 'a dark cave'], D, 'the very top of the mountain'],
        ['Kayla is usually **talkative**, but today she hardly said a word.', 'talkative', 'liking to talk a lot', ['quiet and shy', 'tired', 'grumpy'], A, 'but today she hardly said a word'],
        ['**Precipitation**, such as rain, snow, sleet, and hail, falls from clouds.', 'Precipitation', 'water that falls from the sky', ['wind that blows hard', 'clouds that block the sun', 'heat from the sun'], E, 'such as rain, snow, sleet, and hail'],
        ['The coach **bellowed** across the field so that every player could hear her.', 'bellowed', 'shouted in a loud, deep voice', ['whispered softly', 'ran quickly', 'waved her arms'], G, 'so that every player could hear her'],
        ['Our class studied **nocturnal** animals, which are animals that are active at night.', 'nocturnal', 'active at night', ['active during the day', 'living in the water', 'very large'], D, 'which are animals that are active at night'],
        ['The old sofa was **shabby**, but the new one looked neat and fresh.', 'shabby', 'worn out and old-looking', ['brand new', 'soft and comfortable', 'very expensive'], A, 'but the new one looked neat and fresh'],
        ['The garden was full of **herbs**, for example basil, mint, and parsley.', 'herbs', 'plants used to flavor food', ['weeds that should be pulled', 'trees that grow fruit', 'flowers that bloom at night'], E, 'for example basil, mint, and parsley'],
        ['The cat **pounced** on the toy mouse, landing right on top of it.', 'pounced', 'jumped suddenly to grab something', ['walked slowly away', 'stared quietly', 'meowed loudly'], G, 'landing right on top of it'],
        ['The museum had a **replica**, or exact copy, of the famous ship.', 'replica', 'an exact copy', ['a broken piece', 'a painting', 'the real thing'], D, 'or exact copy'],
        ['Instead of being **generous** and sharing his snacks, Max kept them all to himself.', 'generous', 'happy to share or give', ['selfish', 'hungry', 'forgetful'], A, 'Instead of … kept them all to himself'],
        ['**Utensils** such as forks, spoons, and spatulas hung above the stove.', 'Utensils', 'tools used for cooking and eating', ['pots of plants', 'kitchen windows', 'family photos'], E, 'such as forks, spoons, and spatulas'],
        ['The mountain road was so **treacherous** that Dad drove at a crawl and gripped the wheel with both hands.', 'treacherous', 'dangerous', ['beautiful', 'crowded', 'flat and smooth'], G, 'Dad drove at a crawl and gripped the wheel with both hands'],
        ['The bridge was **sturdy**; in other words, it was strong and solid.', 'sturdy', 'strong and solid', ['shaky and weak', 'very old', 'very long'], D, 'in other words, it was strong and solid'],
        ['The weather on Monday was **frigid**; however, by Friday it was warm enough to swim.', 'frigid', 'very cold', ['very hot', 'very rainy', 'very windy'], A, 'however, by Friday it was warm enough to swim'],
        ['Grandma loves **citrus** fruits, such as lemons, limes, oranges, and grapefruit.', 'citrus', 'a family of juicy, tangy fruits like oranges and lemons', ['small berries that grow on bushes', 'dried fruits like raisins', 'fruits that grow underground'], E, 'such as lemons, limes, oranges, and grapefruit'],
        ['The puppy’s fur was so **matted** with mud that we had to cut out the tangles.', 'matted', 'tangled in thick clumps', ['clean and shiny', 'short and smooth', 'wet and cold'], G, 'we had to cut out the tangles'],
        ['A **herbivore** is an animal that eats only plants.', 'herbivore', 'an animal that eats only plants', ['an animal that eats only meat', 'an animal that lives in trees', 'an animal that sleeps all winter'], D, 'is an animal that eats only plants'],
        ['Dad thought the movie was **dull**, but my sister found it thrilling.', 'dull', 'boring', ['exciting', 'scary', 'funny'], A, 'but my sister found it thrilling'],
        ['**Celestial** objects, including stars, planets, and moons, can be seen through a telescope.', 'Celestial', 'found in the sky or outer space', ['found deep under the ocean', 'tiny and hard to see', 'made by people'], E, 'including stars, planets, and moons'],
        ['Jamal **devoured** the pizza in three huge bites.', 'devoured', 'ate quickly and hungrily', ['cooked carefully', 'shared with friends', 'nibbled slowly'], G, 'in three huge bites'],
        ['The ship’s **cargo**, the goods it carried, included bananas and coffee.', 'cargo', 'the goods a ship or truck carries', ['the people who sail a ship', 'the sails of a ship', 'the place where ships dock'], D, 'the goods it carried'],
        ['The rabbit was **agile**, while the old turtle moved slowly and clumsily.', 'agile', 'able to move quickly and easily', ['slow and clumsy', 'old and tired', 'small and soft'], A, 'while the old turtle moved slowly and clumsily'],
        ['The store sells **apparel**, such as shirts, jackets, and pants.', 'apparel', 'clothing', ['furniture', 'toys', 'groceries'], E, 'such as shirts, jackets, and pants'],
        ['The kitten was so **inquisitive** that it poked its nose into every box and bag.', 'inquisitive', 'curious; wanting to explore and learn', ['afraid', 'lazy', 'grumpy'], G, 'poked its nose into every box and bag'],
        ['Scientists study the **habitat**, or natural home, of the river otter.', 'habitat', 'the natural home of a plant or animal', ['the food an animal eats', 'the babies of an animal', 'a cage at the zoo'], D, 'or natural home'],
        ['Some students were **reluctant** to try the new food, but others were eager to taste it.', 'reluctant', 'not wanting to do something', ['eager and excited', 'very hungry', 'quick to finish'], A, 'but others were eager to taste it'],
        ['**Rodents**, such as mice, squirrels, and beavers, have front teeth that never stop growing.', 'Rodents', 'small animals with sharp front teeth for gnawing', ['animals that live in the ocean', 'birds that build nests', 'animals with hooves'], E, 'such as mice, squirrels, and beavers'],
        ['As soon as we opened the bakery door, the **aroma** of warm bread made our mouths water.', 'aroma', 'a pleasant smell', ['a loud noise', 'a bright light', 'a long line'], G, 'opened the bakery door … warm bread made our mouths water'],
        ['Mom asked me to be **punctual**, which means being on time, for my dentist appointment.', 'punctual', 'on time', ['polite', 'late', 'quiet'], D, 'which means being on time'],
        ['The hallway is usually **chaotic**, but during the test it was calm and orderly.', 'chaotic', 'wild and messy, with no order', ['calm and orderly', 'dark and quiet', 'clean and shiny'], A, 'but during the test it was calm and orderly'],
        ['The museum showed **artifacts**, for example clay pots, arrowheads, and old coins.', 'artifacts', 'objects made by people long ago', ['paintings of animals', 'rocks from space', 'plants from the desert'], E, 'for example clay pots, arrowheads, and old coins'],
        ['We had to **evacuate** the building when the fire alarm rang, so everyone walked outside quickly.', 'evacuate', 'leave a place to be safe', ['clean a building', 'paint a building', 'lock a building'], G, 'everyone walked outside quickly'],
        ['The puppy was **drowsy** — so sleepy it could barely keep its eyes open.', 'drowsy', 'sleepy', ['playful', 'hungry', 'muddy'], D, 'so sleepy it could barely keep its eyes open'],
        ['Ana’s answer was **accurate**, but Ben’s answer had several mistakes.', 'accurate', 'correct; without mistakes', ['full of mistakes', 'very long', 'written neatly'], A, 'but Ben’s answer had several mistakes'],
        ['Strong **emotions**, like joy, anger, and fear, can make your heart beat faster.', 'emotions', 'feelings', ['muscles', 'thoughts about math', 'kinds of exercise'], E, 'like joy, anger, and fear'],
        ['The old map was so **fragile** that it tore when Ana barely touched it.', 'fragile', 'easily broken or damaged', ['very large', 'brightly colored', 'hard to read'], G, 'it tore when Ana barely touched it'],
        ['The town held a **ceremony**, a formal event with speeches and music, to open the new library.', 'ceremony', 'a formal event to mark something special', ['a sale of old books', 'a quiet reading time', 'a building plan'], D, 'a formal event with speeches and music'],
        ['Rather than **conceal** the broken vase, Jenna showed it to her mom right away.', 'conceal', 'hide', ['show', 'fix', 'drop'], A, 'Rather than … showed it'],
        ['**Vehicles**, such as cars, buses, and trucks, crowded the highway.', 'Vehicles', 'machines that carry people or things', ['people walking', 'traffic lights', 'road signs'], E, 'such as cars, buses, and trucks'],
        ['When the last song ended, the crowd leaped to its feet, and the **ovation** went on so long that the band played one more song.', 'ovation', 'a long round of clapping and cheering', ['a gift of flowers', 'a quiet thank-you', 'a request to leave'], G, 'the crowd leaped to its feet … went on so long that the band played one more song'],
        ['Fossils of **marine** animals, or sea animals, were found high in the mountains.', 'marine', 'living in the sea', ['living in the mountains', 'living in the desert', 'living long ago'], D, 'or sea animals'],
        ['The castle was **ancient**, not new like the houses around it.', 'ancient', 'very old', ['brand new', 'very tall', 'very small'], A, 'not new'],
        ['Kim enjoys **aquatic** sports such as swimming, diving, and water polo.', 'aquatic', 'done in or on water', ['played on ice', 'played with a bat', 'played indoors'], E, 'such as swimming, diving, and water polo'],
        ['When Grandpa saw the **ominous** sky, he told us to pack up the picnic and hurry to the car.', 'ominous', 'warning that something bad may happen', ['bright and sunny', 'calm and peaceful', 'pink and orange'], G, 'pack up the picnic and hurry to the car'],
        ['The **novice**, or beginner, skater held tightly to the wall as she went around the rink.', 'novice', 'a beginner', ['an expert', 'a coach', 'a judge'], D, 'or beginner'],
        ['Our old car was **sluggish** on hills, while the new one zoomed right to the top.', 'sluggish', 'slow-moving', ['very fast', 'shiny and new', 'very noisy'], A, 'while the new one zoomed right to the top'],
        ['**Mammals**, such as dogs, whales, and people, feed milk to their babies.', 'Mammals', 'a group of animals that feed milk to their babies', ['animals that lay eggs in water', 'animals with feathers', 'animals with six legs'], E, 'such as dogs, whales, and people'],
        ['The baby **whimpered** softly in her crib until her father picked her up and rocked her.', 'whimpered', 'made small, sad crying sounds', ['laughed loudly', 'slept quietly', 'clapped her hands'], G, 'until her father picked her up and rocked her'],
        ['Owen was **ecstatic** — happier than he had ever been — when his name was called as the winner.', 'ecstatic', 'extremely happy', ['very angry', 'very tired', 'very nervous'], D, 'happier than he had ever been'],
        ['The first puzzle was easy, but the second was so **complex** that it took us an hour to solve.', 'complex', 'hard to understand, with many parts', ['easy and quick', 'bright and colorful', 'small and light'], A, 'The first puzzle was easy, but'],
        ['The pond was full of **amphibians**, including frogs, toads, and salamanders.', 'amphibians', 'animals like frogs that live both in water and on land', ['fish with fins', 'birds that wade in ponds', 'insects that buzz'], E, 'including frogs, toads, and salamanders'],
        ['After the storm, the river was so **turbulent** that the canoes were tossed from side to side.', 'turbulent', 'moving wildly and roughly', ['calm and smooth', 'very shallow', 'clear and clean'], G, 'the canoes were tossed from side to side'],
        ['The **canopy**, the leafy roof of the forest, blocks most of the sunlight.', 'canopy', 'the leafy top layer of a forest', ['the forest floor', 'a river in the forest', 'a cave'], D, 'the leafy roof of the forest'],
        ['Unlike the cool, dry mountain air, the air in the jungle was hot and **humid**.', 'humid', 'damp and sticky', ['dry and cool', 'clear and bright', 'thin and windy'], A, 'Unlike the cool, dry mountain air'],
        ['Tara collects **gemstones** such as rubies, emeralds, and sapphires.', 'gemstones', 'precious stones used in jewelry', ['old coins', 'seashells', 'postage stamps'], E, 'such as rubies, emeralds, and sapphires'],
        ['The magician’s trick **baffled** the audience, and people were still guessing how the coin vanished as they walked home.', 'baffled', 'confused completely', ['bored', 'frightened', 'angered'], G, 'people were still guessing how the coin vanished'],
    ].map(([s, w, m, wrong, type, clue]) => ({ s, w, m, wrong, type, clue }));
    // Each sentence carries a topic tag, so the clue-type, meaning and explain drills never show it twice on one sheet.
    CONTEXT.forEach((c, i) => { c.topic = 'ctx-' + i; });

    // ── Prefixes ───────────────────────────────────────────────────────
    // [prefix, meaning, words as [word, base]]
    const PREFIXES = [
        ['un', 'not', [['unkind', 'kind'], ['unhappy', 'happy'], ['unsafe', 'safe'], ['unfair', 'fair'], ['unable', 'able'], ['unclear', 'clear'], ['unlucky', 'lucky'], ['unfriendly', 'friendly'], ['unusual', 'usual'], ['uneven', 'even'], ['untidy', 'tidy'], ['unwise', 'wise']]],
        ['re', 'again', [['redo', 'do'], ['reread', 'read'], ['rewrite', 'write'], ['refill', 'fill'], ['reheat', 'heat'], ['retell', 'tell'], ['rebuild', 'build'], ['repaint', 'paint'], ['replay', 'play'], ['reuse', 'use'], ['recheck', 'check'], ['reopen', 'open']]],
        ['pre', 'before', [['preheat', 'heat'], ['preview', 'view'], ['prepay', 'pay'], ['preschool', 'school'], ['pretest', 'test'], ['precut', 'cut'], ['prewash', 'wash'], ['preorder', 'order']]],
        ['mis', 'wrongly or badly', [['misspell', 'spell'], ['misread', 'read'], ['misplace', 'place'], ['misbehave', 'behave'], ['miscount', 'count'], ['mislabel', 'label'], ['misjudge', 'judge'], ['misprint', 'print']]],
        ['dis', 'not, or the opposite of', [['dislike', 'like'], ['disagree', 'agree'], ['dishonest', 'honest'], ['disobey', 'obey'], ['disappear', 'appear'], ['disloyal', 'loyal'], ['disconnect', 'connect']]],
        ['in', 'not', [['incorrect', 'correct'], ['incomplete', 'complete'], ['invisible', 'visible'], ['inactive', 'active'], ['inexpensive', 'expensive']]],
        ['im', 'not', [['impossible', 'possible'], ['impatient', 'patient'], ['imperfect', 'perfect'], ['impolite', 'polite']]],
        ['non', 'not', [['nonstop', 'stop'], ['nonfiction', 'fiction'], ['nonliving', 'living'], ['nonstick', 'stick']]],
        ['over', 'too much', [['overcook', 'cook'], ['overeat', 'eat'], ['oversleep', 'sleep'], ['overpay', 'pay'], ['overfill', 'fill'], ['overheat', 'heat']]],
        ['sub', 'under or below', [['submarine', 'marine'], ['subway', 'way'], ['subzero', 'zero'], ['subsoil', 'soil']]],
        ['tri', 'three', [['tricycle', 'cycle'], ['triangle', 'angle']]],
        ['bi', 'two', [['bicycle', 'cycle'], ['biplane', 'plane']]],
    ];
    const NOT_GROUP = ['un', 'in', 'im', 'non', 'dis'];
    const PREFIX_ITEMS = [];
    PREFIXES.forEach(([p, m, ws]) => ws.forEach(([w, b]) => PREFIX_ITEMS.push({ p, m, w, b })));
    const prefixMeanings = (p) => {
        const mine = PREFIXES.find(x => x[0] === p)[1];
        const others = PREFIXES.filter(x => x[1] !== mine && !(NOT_GROUP.includes(p) && NOT_GROUP.includes(x[0]))).map(x => x[1]);
        return [mine, [...new Set(others)].filter(m => m !== 'not, or the opposite of')];
    };
    // verbs whose prefix meaning works as "base + again / before / wrongly / too much"
    const VERB_PREFIX = { re: 'again', pre: 'before', mis: 'wrongly', over: 'too much' };
    // Word meanings for building words (unique answer for each).
    const BUILD = [
        ...PREFIX_ITEMS.filter(x => ['un', 're', 'pre', 'mis', 'in', 'im', 'over'].includes(x.p) && !['unable', 'reuse', 'preschool'].includes(x.w)).map(x => ({
            w: x.w, b: x.b, kind: 'prefix',
            mean: { un: `not ${x.b}`, in: `not ${x.b}`, im: `not ${x.b}`, re: `${x.b} again`, pre: `${x.b} before`, mis: `${x.b} wrongly`, over: `${x.b} too much` }[x.p],
            how: `${x.p}- means “${x.m}”: ${x.p} + ${x.b} = ${x.w}.`,
        })),
        ...[['honest', 'dishonest'], ['agree', 'disagree'], ['obey', 'disobey'], ['loyal', 'disloyal']].map(([b, w]) => ({ w, b, kind: 'prefix', mean: `not ${b}`, how: `dis- means “not”: dis + ${b} = ${w}.` })),
    ];

    // ── Suffixes ───────────────────────────────────────────────────────
    const SUFFIXES = [
        ['ful', 'full of', [['joyful', 'joy'], ['careful', 'care'], ['helpful', 'help'], ['hopeful', 'hope'], ['fearful', 'fear'], ['colorful', 'color'], ['playful', 'play'], ['powerful', 'power'], ['peaceful', 'peace'], ['painful', 'pain'], ['cheerful', 'cheer'], ['truthful', 'truth']]],
        ['less', 'without', [['fearless', 'fear'], ['careless', 'care'], ['helpless', 'help'], ['hopeless', 'hope'], ['painless', 'pain'], ['endless', 'end'], ['spotless', 'spot'], ['sleepless', 'sleep'], ['harmless', 'harm'], ['cloudless', 'cloud'], ['colorless', 'color']]],
        ['able', 'able to be', [['washable', 'wash', 'washed'], ['breakable', 'break', 'broken'], ['readable', 'read', 'read'], ['fixable', 'fix', 'fixed'], ['bendable', 'bend', 'bent'], ['foldable', 'fold', 'folded'], ['drinkable', 'drink', 'drunk'], ['countable', 'count', 'counted'], ['reachable', 'reach', 'reached']]],
        ['er', 'a person who', [['teacher', 'teach', 'teaches'], ['painter', 'paint', 'paints'], ['farmer', 'farm', 'farms'], ['singer', 'sing', 'sings'], ['player', 'play', 'plays'], ['builder', 'build', 'builds'], ['helper', 'help', 'helps'], ['reader', 'read', 'reads']]],
        ['or', 'a person who', [['actor', 'act', 'acts'], ['sailor', 'sail', 'sails'], ['inventor', 'invent', 'invents'], ['visitor', 'visit', 'visits'], ['collector', 'collect', 'collects'], ['editor', 'edit', 'edits']]],
        ['ness', 'the state of being', [['kindness', 'kind'], ['darkness', 'dark'], ['sadness', 'sad'], ['softness', 'soft'], ['fairness', 'fair'], ['brightness', 'bright'], ['weakness', 'weak'], ['goodness', 'good'], ['illness', 'ill'], ['loudness', 'loud']]],
        ['ly', 'in a ___ way', [['quickly', 'quick'], ['slowly', 'slow'], ['quietly', 'quiet'], ['loudly', 'loud'], ['softly', 'soft'], ['bravely', 'brave'], ['sadly', 'sad'], ['neatly', 'neat'], ['kindly', 'kind'], ['proudly', 'proud'], ['safely', 'safe'], ['calmly', 'calm']]],
    ];
    const SUFFIX_ITEMS = [];
    SUFFIXES.forEach(([s, m, ws]) => ws.forEach(([w, b, extra]) => SUFFIX_ITEMS.push({ s, m, w, b, extra })));
    const suffixMean = x => ({
        ful: `full of ${x.b}`, less: `without ${x.b}`, able: `able to be ${x.extra}`, er: `a person who ${x.extra}`, or: `a person who ${x.extra}`,
        ness: `the state of being ${x.b}`, ly: `in a ${x.b} way`,
    }[x.s]);
    BUILD.push(...SUFFIX_ITEMS.filter(x => x.s !== 'or').map(x => ({ w: x.w, b: x.b, kind: 'suffix', mean: suffixMean(x), how: `-${x.s} means “${x.m}”: ${x.b} + ${x.s} = ${x.w}.` })));

    // ── Greek and Latin roots ──────────────────────────────────────────
    // [root, meaning, [[word, meaning], …]]
    const ROOTS = [
        ['vis / vid', 'see', [['visible', 'able to be seen'], ['vision', 'the power of seeing'], ['video', 'pictures you watch on a screen'], ['invisible', 'not able to be seen']]],
        ['aud', 'hear', [['audible', 'loud enough to be heard'], ['audience', 'a group of people who listen or watch'], ['auditorium', 'a large room where people gather to hear a show'], ['audio', 'sound that is recorded or played']]],
        ['dict', 'say or speak', [['predict', 'to say what will happen before it happens'], ['dictionary', 'a book that tells what words mean and how to say them'], ['contradict', 'to say the opposite of what someone said'], ['verdict', 'what a jury says at the end of a trial']]],
        ['port', 'carry', [['portable', 'easy to carry'], ['transport', 'to carry from one place to another'], ['export', 'to send goods out of a country'], ['porter', 'a person who carries bags']]],
        ['rupt', 'break', [['erupt', 'to burst out suddenly'], ['interrupt', 'to break in while someone is talking'], ['rupture', 'a break or tear'], ['disrupt', 'to break up or disturb']]],
        ['scrib / script', 'write', [['scribble', 'to write or draw quickly and messily'], ['describe', 'to tell or write what something is like'], ['script', 'the written words of a play or movie'], ['manuscript', 'a book or paper written by hand or before printing']]],
        ['graph', 'write or draw', [['autograph', 'a person’s own signature'], ['paragraph', 'a group of written sentences about one idea'], ['photograph', 'a picture made with light by a camera'], ['biography', 'a written story of a person’s life']]],
        ['tele', 'far', [['telephone', 'a device for talking to someone far away'], ['telescope', 'a tool for seeing things that are far away'], ['television', 'a device that shows pictures sent from far away']]],
        ['phon', 'sound', [['microphone', 'a device that picks up sound'], ['headphones', 'small speakers you wear to hear sound'], ['phonics', 'the sounds that letters make'], ['symphony', 'a long piece of music for an orchestra']]],
        ['bio', 'life', [['biology', 'the study of living things'], ['biography', 'the story of a person’s life'], ['biodegradable', 'able to be broken down by living things such as bacteria']]],
        ['geo', 'earth', [['geography', 'the study of Earth’s land, water and places'], ['geology', 'the study of rocks and the earth'], ['geode', 'a round rock with crystals inside']]],
        ['micro', 'very small', [['microscope', 'a tool for seeing very small things'], ['microchip', 'a very small electronic part'], ['microbe', 'a living thing too small to see without a microscope']]],
        ['therm', 'heat', [['thermometer', 'a tool for measuring heat'], ['thermos', 'a bottle that keeps drinks hot or cold'], ['thermal', 'having to do with heat']]],
        ['spect', 'look', [['inspect', 'to look at closely'], ['spectator', 'a person who watches an event'], ['spectacles', 'eyeglasses'], ['spectacular', 'amazing to look at']]],
        ['struct', 'build', [['construct', 'to build'], ['structure', 'something that has been built'], ['construction', 'the act of building'], ['destruction', 'the act of tearing down or ruining']]],
        ['tract', 'pull or drag', [['tractor', 'a machine that pulls farm equipment'], ['attract', 'to pull toward'], ['subtract', 'to take away (pull out) a number'], ['extract', 'to pull out']]],
        ['ject', 'throw', [['eject', 'to throw out'], ['project', 'to throw forward, such as a picture onto a screen'], ['reject', 'to throw back or refuse']]],
        ['meter', 'measure', [['speedometer', 'a tool that measures speed'], ['centimeter', 'a small unit for measuring length'], ['perimeter', 'the measure of the distance around a shape']]],
        ['aqua', 'water', [['aquarium', 'a tank of water for fish'], ['aquatic', 'living or growing in water'], ['aqueduct', 'a channel or bridge that carries water']]],
        ['photo', 'light', [['photograph', 'a picture made by light hitting film or a sensor'], ['photosynthesis', 'how plants use light to make food'], ['photocopy', 'a copy made with a machine that uses light']]],
    ];
    // Roots whose meanings overlap (see / look / far-seeing / small-seeing / light / write / draw; hear / sound) never answer for each other.
    const CLUSTER = { 'vis / vid': 1, spect: 1, tele: 1, micro: 1, photo: 1, graph: 1, 'scrib / script': 1, aud: 2, phon: 2 };
    const sameCluster = (a, b) => a === b || (CLUSTER[a] && CLUSTER[a] === CLUSTER[b]);
    const ROOT_ITEMS = [];
    ROOTS.forEach(([r, m, ws]) => ws.forEach(([w, d]) => ROOT_ITEMS.push({ r, m, w, d })));

    // ── Multiple-meaning words ─────────────────────────────────────────
    // [word, [meanings], [[sentence with **word**, meaning index], …]]
    const MULTI = [
        ['bat', ['a wooden or metal stick used to hit a ball', 'a flying animal that is active at night'], [['Jada swung the **bat** and hit the ball over the fence.', 0], ['A **bat** swooped past the porch light, catching moths.', 1]]],
        ['bark', ['the sharp sound a dog makes', 'the rough outer covering of a tree'], [['The **bark** of the old oak was rough and full of cracks.', 1], ['We heard a loud **bark** when the mail carrier came to the door.', 0]]],
        ['pitcher', ['a container with a handle for pouring liquids', 'the baseball player who throws the ball to the batter'], [['Mom filled the **pitcher** with lemonade.', 0], ['The **pitcher** threw three strikes in a row.', 1]]],
        ['fair', ['treating everyone equally', 'an outdoor event with rides, games, and animals'], [['We rode the Ferris wheel at the county **fair**.', 1], ['It is not **fair** that only one person gets to choose the game.', 0]]],
        ['light', ['not heavy', 'brightness that lets us see'], [['The box was so **light** that I carried it with one hand.', 0], ['Turn on the **light** so we can read.', 1]]],
        ['ruler', ['a straight tool for measuring length', 'a king or queen who leads a country'], [['The **ruler** of the kingdom gave a speech to the people.', 1], ['Use a **ruler** to draw a straight line.', 0]]],
        ['spring', ['the season after winter', 'a coiled piece of metal that bounces back'], [['A **spring** inside the toy made it jump.', 1], ['Tulips bloom in the **spring**.', 0]]],
        ['trunk', ['an elephant’s long nose', 'the main woody stem of a tree', 'a large box for storing things'], [['The elephant sprayed water with its **trunk**.', 0], ['The squirrel ran up the **trunk** of the maple tree.', 1], ['Grandma keeps old photos in a **trunk** in the attic.', 2]]],
        ['bank', ['a place where people keep money', 'the land along the side of a river'], [['We sat on the grassy **bank** and watched the river flow.', 1], ['Dad went to the **bank** to put money in his savings account.', 0]]],
        ['seal', ['a sea animal with flippers', 'to close something tightly'], [['Please **seal** the envelope before you mail it.', 1], ['A **seal** was resting on a rock near the shore.', 0]]],
        ['match', ['a small stick that makes a flame', 'a game or contest between players'], [['Our team won the tennis **match**.', 1], ['Grandpa struck a **match** to light the campfire.', 0]]],
        ['palm', ['the inside part of your hand', 'a tall tree with large leaves at the top'], [['A coconut fell from the **palm** onto the sand.', 1], ['The ladybug crawled across my **palm**.', 0]]],
        ['jam', ['a sweet spread made from fruit', 'a crowded situation where things cannot move'], [['We were stuck in a traffic **jam** for an hour.', 1], ['I spread strawberry **jam** on my toast.', 0]]],
        ['wave', ['to move your hand back and forth', 'a moving ridge of water in the ocean'], [['A big **wave** knocked down our sandcastle.', 1], ['**Wave** goodbye to Grandma!', 0]]],
        ['crane', ['a tall bird with long legs and a long neck', 'a tall machine that lifts heavy things'], [['A **crane** lifted the steel beams to the top of the building.', 1], ['A **crane** stood on one leg in the marsh, hunting for fish.', 0]]],
        ['scale', ['a tool for weighing things', 'one of the small, thin plates that cover a fish or snake'], [['The nurse asked me to step on the **scale**.', 0], ['One shiny **scale** fell off the fish.', 1]]],
        ['story', ['a tale about people or events', 'one floor or level of a building'], [['Our apartment is on the third **story**.', 1], ['Dad told us a funny **story** at bedtime.', 0]]],
        ['bill', ['a bird’s beak', 'a paper that shows how much money you owe'], [['The duck dipped its **bill** into the pond.', 0], ['The waiter brought the **bill** after dinner.', 1]]],
        ['park', ['an outdoor area with grass and trees for people to enjoy', 'to stop a car and leave it in a place'], [['Mom had to **park** the car three blocks away.', 1], ['We fed the ducks at the **park**.', 0]]],
        ['rock', ['a hard piece of stone', 'to move gently back and forth'], [['Grandpa likes to **rock** the baby to sleep.', 1], ['I tripped over a big **rock** on the trail.', 0]]],
        ['ring', ['a band worn on a finger', 'to make the sound of a bell'], [['Aunt Gloria wears a silver **ring** on her thumb.', 0], ['The school bells **ring** at three o’clock.', 1]]],
        ['fly', ['a small insect with wings', 'to move through the air with wings'], [['A **fly** buzzed around the picnic table.', 0], ['Geese **fly** south in the fall.', 1]]],
        ['kind', ['nice and caring', 'a type or sort'], [['What **kind** of sandwich do you want?', 1], ['It was **kind** of Leo to share his umbrella with me.', 0]]],
        ['duck', ['a water bird with a flat bill', 'to lower your head quickly to avoid something'], [['**Duck** so the branch doesn’t hit you!', 1], ['A **duck** paddled across the pond with her ducklings.', 0]]],
        ['present', ['a gift', 'here; not absent'], [['Everyone in our class was **present** today, so no one was marked absent.', 1], ['I wrapped a **present** for my sister’s birthday.', 0]]],
        ['sink', ['a basin with a faucet for washing', 'to go down below the surface of water'], [['Put your dirty dishes in the **sink**.', 0], ['The heavy stone will **sink** to the bottom of the pond.', 1]]],
    ];
    const MULTI_ITEMS = [];
    MULTI.forEach(([w, ms, ss]) => ss.forEach(([s, k]) => MULTI_ITEMS.push({ w, ms, s, k })));

    // ── Real prefix or just letters? ───────────────────────────────────
    const REALFAKE = [
        ['re', 'again', ['reread', 'refill', 'rebuild', 'retell', 'reheat', 'repaint', 'replay'], ['ready', 'real', 'reach', 'reef', 'red']],
        ['un', 'not', ['unkind', 'unsafe', 'unfair', 'unhappy', 'unlucky', 'unclear'], ['uncle', 'under']],
        ['dis', 'not, or the opposite of', ['dislike', 'disagree', 'dishonest', 'disobey', 'disappear'], ['dish', 'disk']],
        ['mis', 'wrongly', ['misspell', 'misplace', 'miscount', 'misread', 'misbehave'], ['mist', 'mister', 'miss']],
        ['pre', 'before', ['preheat', 'preview', 'prepay', 'preschool', 'pretest'], ['pretty', 'press', 'prey']],
        ['in', 'not', ['incorrect', 'incomplete', 'inactive', 'inexpensive'], ['inch', 'ink', 'inn']],
    ];
    const RF_ITEMS = [];
    REALFAKE.forEach(([p, m, real, fake]) => {
        real.forEach(w => RF_ITEMS.push({ p, m, w, real: true, real_list: real, fake }));
        fake.forEach(w => RF_ITEMS.push({ p, m, w, real: false, real_list: real, fake }));
    });

    // ── Stories with challenge words ───────────────────────────────────
    const STORIES = [
        {
            title: 'Pepper the Stubborn Goat',
            parts: [
                `Nadia’s family had just bought a goat named Pepper, and Pepper was the most <b>stubborn</b> animal on the farm. When Nadia wanted her to go left, she went right. When Nadia wanted her to walk, she sat down and refused to move an inch.`,
                `One morning, Nadia needed to lead Pepper from the barn to the field. She pulled gently on the rope, but Pepper planted her hooves and would not budge. Nadia tried to <b>coax</b> her, or gently talk her into coming, by whispering, “Good girl, Pepper. Come on, now.” Pepper only yawned.`,
                `Nadia was <b>reluctant</b> to ask her big brother for help, because he always teased her. Still, she was running out of ideas. So she went to the kitchen and came back with a crisp red apple. She held it out and walked slowly backward.`,
                `Pepper sniffed the air. Her ears perked up. Then, one step at a time, she followed the apple all the way across the yard and into the field. Nadia let her munch the apple as a reward.`,
                `Nadia felt <b>triumphant</b>. She raised both arms in the air like a champion who had just won a race. From then on, she kept an apple slice in her pocket. Pepper was still stubborn, but now she was <b>predictable</b>: wherever the apples went, Pepper went too.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, what does <b>stubborn</b> mean?', 'refusing to change what it wants to do', ['very fast and playful', 'shy and easily scared', 'hungry all the time'], 'Read the examples right after the word: what does Pepper do when Nadia wants something?', 'Going right when asked to go left and refusing to move are examples of being stubborn — not wanting to change.'],
                ['mc', 'Which words in paragraph 2 tell you what <b>coax</b> means?', '“or gently talk her into coming”', ['“pulled gently on the rope”', '“Pepper only yawned”', '“from the barn to the field”'], 'Look for the word <i>or</i> right after coax.', 'The phrase after <i>or</i> is a definition clue: to coax is to gently talk someone into doing something.'],
                ['mc', 'In paragraph 3, <b>reluctant</b> means…', 'not wanting to do something', ['excited to do something', 'afraid of goats', 'too tired to move'], 'Why didn’t Nadia want to ask her brother?', 'She did not want to ask because he teased her, so reluctant means not wanting to do something.'],
                ['mc', 'How did Nadia feel when she was <b>triumphant</b>?', 'proud and happy about a success', ['worried and upset', 'tired and sleepy', 'angry at Pepper'], 'What does a champion who just won a race look like?', 'Raising both arms like a champion shows she felt proud and victorious.'],
                ['mc', '<b>Predictable</b> = pre- (before) + dict (say) + -able (able to be). What does it mean in paragraph 5?', 'easy to know ahead of time what will happen', ['hard to understand', 'able to talk', 'not able to be stopped'], 'Put the word parts together: able to be said before…', 'Pepper always follows the apples, so you can say ahead of time what she will do.'],
                ['open', 'Explain how you figured out the meaning of <b>triumphant</b>. Name the clue.', 'The clue is that she raised both arms “like a champion who had just won a race.” Champions feel proud and happy, so triumphant means feeling proud after a success.', ['I named a clue from the text.', 'I explained how the clue shows the meaning.'], 'Look at the sentence right after the word.', 'The champion comparison right after the word is the clue.'],
            ],
        },
        {
            title: 'Night Hike',
            parts: [
                `Owen had never been in the woods at night. When Aunt Jo handed him a flashlight and said, “Ready for a night hike?” his stomach did a flip. The forest was so <b>dense</b> that the trees grew close together and blocked out the moon.`,
                `They walked slowly along the trail. Aunt Jo told Owen to turn off his flashlight for a minute. At first everything was black. Then his eyes adjusted, and he could see the pale shapes of the trees and the silver stars between the branches.`,
                `Suddenly, something moved on a branch above them. Owen was so <b>startled</b> that he jumped backward and almost dropped his flashlight. Two large, round eyes stared down at him. “It’s a barred owl,” Aunt Jo whispered. “Owls are <b>nocturnal</b>. They sleep all day and hunt at night.”`,
                `The owl called, “Who cooks for you? Who cooks for you-all?” Owen giggled, and his fear began to melt away. Aunt Jo switched her flashlight back on to <b>illuminate</b> the path, and a circle of yellow light lit up the roots and rocks at their feet.`,
                `When they reached the edge of the lake, the water was perfectly still. The moon floated on its surface like a silver coin. Everything felt <b>serene</b> — calm, quiet, and peaceful. Owen sat on a log and listened. He decided the woods at night were not scary after all.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>dense</b> means…', 'crowded closely together', ['tall and thin', 'dark green', 'very old'], 'Read the rest of the sentence: what did the trees do?', 'The trees “grew close together,” so dense means crowded closely together.'],
                ['mc', 'In paragraph 3, <b>startled</b> means…', 'suddenly surprised or frightened', ['calm and relaxed', 'very sleepy', 'bored'], 'What did Owen do when something moved?', 'Jumping backward and almost dropping the flashlight show he was suddenly surprised.'],
                ['mc', 'Which kind of context clue helps you know what <b>nocturnal</b> means?', 'a definition — Aunt Jo explains it in the next sentence', ['an antonym — an opposite word', 'examples — a list of animals', 'a picture'], 'Read what Aunt Jo says right after the word.', '“They sleep all day and hunt at night” tells exactly what nocturnal means.'],
                ['mc', 'What does <b>illuminate</b> mean in paragraph 4?', 'to light up', ['to turn off', 'to walk along', 'to clean'], 'Look at what the flashlight did to the roots and rocks.', 'The light “lit up the roots and rocks,” so illuminate means to light up.'],
                ['mc', 'In paragraph 5, <b>serene</b> means…', 'calm and peaceful', ['loud and busy', 'cold and wet', 'dark and scary'], 'Look for the words after the dash.', 'The dash is followed by a definition: calm, quiet, and peaceful.'],
                ['mc', 'Which word from paragraph 5 means the OPPOSITE of <b>startled</b>?', 'serene', ['silver', 'log', 'scary'], 'Which word describes feeling calm instead of surprised?', 'Startled means suddenly frightened; serene means calm and peaceful — opposites.'],
                ['open', 'Write the meaning of <b>dense</b> in your own words. Then reread the sentence with your meaning in place of the word. Does it make sense?', 'Dense means crowded close together. “The forest was so crowded close together that the trees blocked out the moon.” Yes, it makes sense.', ['I wrote a meaning in my own words.', 'I tested it in the sentence.'], 'Try the substitution test: replace the word with your meaning.', 'Dense means thick or crowded, and the sentence still makes sense with that meaning.'],
            ],
        },
        {
            title: 'The Bake Sale Mix-Up',
            parts: [
                `The night before the school bake sale, Priya and her dad were making their famous lemon cookies. Priya read the recipe out loud while Dad measured. Everything was going well until Priya <b>misread</b> the recipe. Instead of one teaspoon of salt, she read one cup!`,
                `When they tasted the first batch, they both made terrible faces. The cookies were so salty that Priya ran for a glass of water. There were only two hours until bedtime, and lemons were <b>scarce</b> — they had used every last one.`,
                `Priya felt <b>frantic</b>. She paced around the kitchen, waving her hands and talking fast. “The bake sale is tomorrow! We have nothing!” Dad, however, stayed calm. “Let’s see what we can <b>salvage</b>,” he said. “Maybe we can save something.”`,
                `Dad found oatmeal, raisins, and a jar of cinnamon in the cupboard. Together, they mixed a new batch — and this time Priya read every amount twice. The kitchen soon smelled of warm cinnamon.`,
                `The next day, the oatmeal cookies sold out in twenty minutes. One teacher said they were the most <b>delectable</b> cookies she had ever tasted and asked for the recipe. Priya grinned. “The secret ingredient,” she said, “is reading carefully.”`,
            ],
            qs: [
                ['mc', 'The prefix <b>mis-</b> means “wrongly.” What does <b>misread</b> mean?', 'read wrongly', ['read again', 'read before', 'did not read'], 'Add the meaning of the prefix to the base word.', 'mis- (wrongly) + read = read wrongly. She read “cup” instead of “teaspoon.”'],
                ['mc', 'In paragraph 2, <b>scarce</b> means…', 'hard to find; not enough of', ['fresh and juicy', 'cheap', 'very sour'], 'What does the dash tell you about the lemons?', 'They had used every last one, so lemons were scarce — there were not enough.'],
                ['mc', 'In paragraph 3, <b>frantic</b> means…', 'wildly worried and rushed', ['calm and relaxed', 'proud', 'sleepy'], 'Look at what Priya did, and at the word <i>however</i>.', 'Pacing, waving her hands and talking fast show she was frantic. “However, Dad stayed calm” gives the opposite.'],
                ['mc', 'What does <b>salvage</b> mean in paragraph 3?', 'save something from a bad situation', ['throw away', 'buy at the store', 'bake twice as long'], 'Read Dad’s next sentence.', 'Dad says, “Maybe we can save something,” which restates salvage.'],
                ['mc', 'Which clue tells you <b>delectable</b> means “delicious”?', 'The cookies sold out, and the teacher asked for the recipe.', ['The kitchen smelled of cinnamon.', 'Priya read every amount twice.', 'They found raisins in the cupboard.'], 'Why would someone ask for a recipe?', 'People ask for a recipe when food tastes wonderful, and the cookies sold out fast.'],
                ['open', 'Which word in paragraph 3 is the opposite of <b>frantic</b>? Explain how it helps you understand frantic.', 'Calm. Dad “stayed calm,” and the word however shows he acted the opposite of Priya. So frantic must mean very upset and rushed, not calm.', ['I named the word calm.', 'I explained that however signals an opposite.'], 'Find the contrast word <i>however</i>.', 'However signals a contrast: Dad was calm, so frantic means the opposite.'],
            ],
        },
        {
            title: 'Ruby and the Robin',
            parts: [
                `On her way home from school, Ruby found a young robin on the sidewalk. One of its wings drooped at a strange angle, and it could not fly. Ruby knew the bird was <b>fragile</b>, so she lifted it very gently, as if it were made of glass.`,
                `At home, her mom called a wildlife center. A volunteer told them to put the robin in a shoebox lined with a soft towel and to keep it somewhere quiet and dark. Ruby carried the box <b>cautiously</b> to the car, taking slow, careful steps so it would not tip.`,
                `At the center, a veterinarian named Dr. Lin examined the bird. “Its wing is sprained, not broken,” she said. “It needs about two weeks to <b>recuperate</b>, or get its strength back.” Ruby was relieved. She asked if she could visit.`,
                `Each Saturday, Ruby watched through a window as the robin hopped around a large cage. At first it only fluttered. By the second week, it was flying from perch to perch. It <b>devoured</b> the worms the helpers gave it, gulping them down one after another.`,
                `On the last day, Dr. Lin let Ruby help <b>release</b> the robin. Ruby opened the box in the park where she had found it. The robin paused, looked around, and then shot into the sky, free once again.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>fragile</b> means…', 'easily hurt or broken', ['very heavy', 'brightly colored', 'loud'], 'How did Ruby pick it up, and what did she compare it to?', 'She lifted it gently “as if it were made of glass.” Glass breaks easily, so fragile means easily broken or hurt.'],
                ['mc', 'In paragraph 2, <b>cautiously</b> means…', 'carefully, to avoid danger', ['quickly and carelessly', 'happily', 'loudly'], 'Look at the words after the comma.', '“Taking slow, careful steps” explains cautiously.'],
                ['mc', 'Which kind of clue explains <b>recuperate</b>?', 'a definition after the word <i>or</i>', ['an opposite after <i>but</i>', 'a list of examples', 'a picture caption'], 'Look right after the word.', '“Or get its strength back” defines recuperate.'],
                ['mc', 'In paragraph 4, <b>devoured</b> means…', 'ate hungrily', ['ignored', 'buried', 'shared'], 'Read the rest of the sentence.', '“Gulping them down one after another” shows the robin ate hungrily.'],
                ['mc', 'What does <b>release</b> mean in paragraph 5?', 'to let go and set free', ['to catch', 'to feed', 'to put in a cage'], 'What happened to the robin at the end?', 'The robin “shot into the sky, free once again,” so release means to set free.'],
                ['mc', 'The word <b>veterinarian</b> appears in paragraph 3. Which clue helps you know what it means?', 'Dr. Lin examined the bird and talked about its wing.', ['Ruby was relieved.', 'The robin hopped in a cage.', 'Ruby asked if she could visit.'], 'What does this person do?', 'Someone who examines and treats an animal is an animal doctor — a veterinarian.'],
                ['open', 'Choose <b>fragile</b> or <b>cautiously</b>. Write its meaning and the clue words that helped you.', 'Cautiously means carefully. The clue words are “taking slow, careful steps so it would not tip.”', ['I wrote a correct meaning.', 'I copied or named the clue words.'], 'Each word has a clue right in its sentence.', 'Fragile: “as if it were made of glass.” Cautiously: “slow, careful steps.”'],
            ],
        },
        {
            title: 'Moving Day',
            parts: [
                `Lucas looked out the car window at the <b>unfamiliar</b> street. He had never seen these brick houses or the big maple tree on the corner before. Everything about the new town was strange to him.`,
                `He felt <b>apprehensive</b> about starting at a new school on Monday. What if nobody talked to him? What if he got lost in the hallways? His stomach twisted every time he thought about it.`,
                `The new house was <b>cluttered</b> with boxes. They were stacked in the hallway, piled on the kitchen counter, and crowded into every corner of his bedroom. Lucas could barely find a path to the window.`,
                `That afternoon, the doorbell rang. A girl about his age stood on the porch holding a plate of cookies. “I’m Grace. I live next door,” she said. “We’re in the same grade.” Her mom waved from the sidewalk. The neighbors were so <b>hospitable</b> that they invited Lucas’s whole family over for dinner that night.`,
                `At dinner, Grace told Lucas all about their school. “Mrs. Ortega is the nicest teacher, and I’ll show you where everything is,” she said. Her friendly words <b>reassured</b> Lucas, and his worries started to fade. For the first time all day, he smiled.`,
            ],
            qs: [
                ['mc', 'The prefix <b>un-</b> means “not.” What does <b>unfamiliar</b> mean?', 'not known or seen before', ['very friendly', 'well known', 'close to home'], 'Add the prefix meaning to <i>familiar</i>.', 'un- (not) + familiar (known) = not known. The text says he had never seen the street before.'],
                ['mc', 'In paragraph 2, <b>apprehensive</b> means…', 'worried about what might happen', ['excited and happy', 'bored', 'angry'], 'Read the questions Lucas asks himself.', 'His “what if” worries and twisting stomach show he was apprehensive — worried about the future.'],
                ['mc', 'In paragraph 3, <b>cluttered</b> means…', 'messy and crowded with things', ['empty and clean', 'freshly painted', 'very large'], 'Look at the examples of where the boxes were.', 'Boxes stacked, piled and crowded everywhere are examples showing the house was cluttered.'],
                ['mc', 'Which detail best shows what <b>hospitable</b> means?', 'They invited Lucas’s whole family over for dinner.', ['A girl stood on the porch.', 'Her mom waved from the sidewalk.', 'The doorbell rang.'], 'Hospitable describes how people treat guests.', 'Inviting new neighbors to dinner shows being welcoming and friendly to guests.'],
                ['mc', 'In paragraph 5, <b>reassured</b> means…', 'made someone feel less worried', ['made someone feel scared', 'surprised someone', 'confused someone'], 'What happened to Lucas’s worries?', 'His worries “started to fade,” so reassured means made him feel less worried.'],
                ['open', '<b>Apprehensive</b> and <b>reassured</b> are almost opposites in this story. Explain how Lucas changes from one to the other.', 'At first Lucas is apprehensive — worried about the new school. Then Grace tells him about the school and offers to show him around, which reassures him, so his worries fade and he smiles.', ['I explained what each word means.', 'I used what happens in the story.'], 'Compare paragraph 2 and paragraph 5.', 'He goes from worried (apprehensive) to comforted (reassured) because of Grace’s kindness.'],
            ],
        },
        {
            title: 'The Snow Fort',
            parts: [
                `After the biggest snowfall of the year, Maya, Theo, and Ben decided to build the best snow fort on Elm Street. Their first try was a disaster. The walls were thin and lumpy, and when Ben leaned on one, the whole thing began to <b>collapse</b>, crumbling into a heap of snow.`,
                `“We need a plan,” said Maya. She drew a design on a notebook page. Instead of piling snow, they would pack it into a plastic bin to make bricks. The bricks would be <b>sturdy</b>, strong enough to hold up a roof.`,
                `The friends decided to <b>collaborate</b>, or work together, so the job would go faster. Theo packed the snow, Ben carried the bricks, and Maya stacked them. Maya was <b>meticulous</b>. She checked that every brick was straight, patted down every crack, and measured each wall with a ruler.`,
                `By late afternoon, the fort had four walls, a doorway, and a window. The friends were <b>exhausted</b>. Their arms ached, their noses were red, and they flopped onto the snow, too tired to move.`,
                `That night, the temperature dropped, and the snow bricks froze solid. In the morning, the fort was as hard as stone. Kids from all over the neighborhood came to see it, and the three friends gave tours all day.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>collapse</b> means…', 'fall down or cave in', ['grow taller', 'freeze', 'melt slowly'], 'Read the words right after collapse.', '“Crumbling into a heap of snow” shows collapse means to fall down.'],
                ['mc', 'Which words in paragraph 2 explain <b>sturdy</b>?', '“strong enough to hold up a roof”', ['“drew a design”', '“a plastic bin”', '“instead of piling snow”'], 'Look after the comma.', 'The phrase after the comma explains that sturdy means strong.'],
                ['mc', 'What kind of clue tells you the meaning of <b>collaborate</b>?', 'a definition after the word <i>or</i>', ['an opposite after <i>but</i>', 'a list of examples', 'a feeling word'], 'Look right after collaborate.', '“Or work together” is a definition clue.'],
                ['mc', 'In paragraph 3, <b>meticulous</b> means…', 'very careful about every detail', ['in a hurry', 'messy', 'bossy'], 'Read the examples of what Maya did.', 'Checking every brick, patting every crack and measuring walls are examples of being meticulous — careful with details.'],
                ['mc', 'In paragraph 4, <b>exhausted</b> means…', 'very tired', ['very cold', 'very proud', 'very hungry'], 'Look at the examples after the word.', 'Aching arms and being “too tired to move” show they were exhausted.'],
                ['open', 'Paragraph 3 uses examples to explain <b>meticulous</b>. Write the meaning and two of the examples.', 'Meticulous means very careful about every detail. Maya checked that every brick was straight and measured each wall with a ruler.', ['I wrote a correct meaning.', 'I gave two examples from paragraph 3.'], 'List the things Maya did.', 'The examples (checking bricks, patting cracks, measuring walls) show careful attention to detail.'],
            ],
        },
        {
            title: 'Grandpa’s Old Camera',
            parts: [
                `While cleaning the attic, Zoe found a dusty leather case. Inside was an <b>antique</b> camera, more than seventy years old, with silver knobs and a folding front. Zoe had never seen anything like it.`,
                `She carried it downstairs to Grandpa. His eyes lit up. “I took my very first pictures with that camera,” he said. “It doesn’t store photos on a memory card. It uses film, and you have to <b>rewind</b> the film back into its roll before you open the camera.”`,
                `Zoe thought the camera was <b>peculiar</b>. It had no screen, so you could not see your picture right away. You had to wait days for the film to be developed. “That sounds strange,” she said. Grandpa laughed. “Back then, it was normal.”`,
                `Grandpa found an old photo album and showed Zoe the pictures he had taken. The colors were still <b>vivid</b> — the red barn, the bright blue lake, and the green fields looked almost as bright as the day he took them.`,
                `Zoe asked if they could buy film and take pictures together. Grandpa agreed. “I will <b>cherish</b> these photos,” Zoe said, holding the album close, “because they are pieces of your life.”`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>antique</b> means…', 'very old and valuable', ['brand new', 'broken', 'made of plastic'], 'Look at the words right after the word.', '“More than seventy years old” tells you antique means very old.'],
                ['mc', 'The prefix <b>re-</b> means “again” or “back.” What does <b>rewind</b> mean?', 'wind back', ['wind too much', 'wind for the first time', 'not wind'], 'Put the prefix meaning together with the base word.', 're- (back) + wind = wind back; Grandpa says to wind the film “back into its roll.”'],
                ['mc', 'In paragraph 3, <b>peculiar</b> means…', 'strange or unusual', ['expensive', 'easy to use', 'very small'], 'What does Zoe say about the camera?', 'Zoe says, “That sounds strange,” and Grandpa says it was normal back then — so peculiar means strange.'],
                ['mc', 'In paragraph 4, <b>vivid</b> means…', 'bright and strong', ['faded and pale', 'blurry', 'black and white'], 'Read the examples after the dash.', 'The red barn, bright blue lake and green fields “looked almost as bright as the day he took them.”'],
                ['mc', 'What does <b>cherish</b> mean in paragraph 5?', 'to love and take good care of', ['to throw away', 'to sell', 'to copy'], 'How does Zoe hold the album, and why?', 'She holds it close because the photos are “pieces of your life,” so cherish means to love and treasure.'],
                ['mc', 'Which word in paragraph 3 is an antonym (opposite) of <b>peculiar</b>?', 'normal', ['screen', 'strange', 'developed'], 'Grandpa disagrees with Zoe. What word does he use?', '“Normal” is the opposite of peculiar. (Strange is a synonym — it means the same.)'],
                ['open', 'Choose one bold word from the story. Write the meaning and explain which kind of clue helped you (definition, opposite, examples, or general sense).', 'Vivid means bright and strong. Examples helped: the red barn, bright blue lake and green fields all show bright colors.', ['I wrote a correct meaning.', 'I named the kind of clue and pointed to it.'], 'Each bold word has a clue close by.', 'Any bold word works if the meaning is right and the clue is named.'],
            ],
        },
        {
            title: 'The Spelling Bee',
            parts: [
                `Amara had studied for the school spelling bee for weeks. She practiced with her mom every night, and by the morning of the bee she felt <b>confident</b>. She was sure she knew every word on the list.`,
                `The first rounds were easy. Then the judge gave her the word <i>rhythm</i>. Amara began to <b>hesitate</b>. She opened her mouth, closed it, and paused for a long moment before she spoke. Was it r-y-t-h-m or r-h-y-t-h-m?`,
                `She remembered a trick her mom taught her: “Rhythm Helps Your Two Hips Move.” Amara spelled it slowly — r-h-y-t-h-m — and the judge nodded. The audience clapped, and Amara let out a long breath.`,
                `In the final round, only Amara and a boy named Felix were left. Felix was nervous, and he <b>mispronounced</b> his word, saying “li-berry” instead of “library.” Then he spelled it the way he had said it. The bell rang. He looked disappointed, but he shook Amara’s hand with good <b>sportsmanship</b>.`,
                `Amara spelled the winning word, <i>necessary</i>, and the gym erupted with cheers. She was <b>jubilant</b>, jumping up and down and hugging her mom. Later, she told Felix he could study with her for next year’s bee.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>confident</b> means…', 'sure of yourself', ['worried and unsure', 'tired', 'confused'], 'Read the next sentence.', '“She was sure she knew every word” shows confident means sure of yourself.'],
                ['mc', 'In paragraph 2, <b>hesitate</b> means…', 'to pause because you are unsure', ['to shout', 'to give up', 'to answer quickly'], 'Look at what Amara did after the word.', 'Opening her mouth, closing it and pausing show hesitating.'],
                ['mc', 'The prefix <b>mis-</b> means “wrongly.” What does <b>mispronounced</b> mean?', 'said a word the wrong way', ['spelled a word correctly', 'said a word twice', 'forgot a word'], 'Add mis- (wrongly) to pronounced (said).', 'Felix said “li-berry” instead of “library” — he pronounced it wrongly.'],
                ['mc', 'Which detail best shows what <b>sportsmanship</b> means?', 'He shook Amara’s hand even though he lost.', ['He looked disappointed.', 'The bell rang.', 'He spelled the word the way he said it.'], 'What did Felix do after losing?', 'Shaking the winner’s hand after losing shows good sportsmanship: being fair and polite in a contest.'],
                ['mc', 'In paragraph 5, <b>jubilant</b> means…', 'full of joy', ['calm', 'embarrassed', 'worn out'], 'What was Amara doing?', 'Jumping up and down and hugging her mom show great joy.'],
                ['mc', 'Which word from the story is the opposite of <b>confident</b> and describes Felix in paragraph 4?', 'nervous', ['disappointed', 'jubilant', 'necessary'], 'Confident means sure. Which word means unsure and worried?', 'Nervous is the opposite of confident.'],
                ['open', 'Explain how the general sense of paragraph 5 helps you understand <b>jubilant</b>, even without a definition.', 'There is no definition, but Amara just won, the gym erupted with cheers, and she was jumping and hugging her mom. Someone doing that feels very happy, so jubilant means full of joy.', ['I used details from paragraph 5.', 'I explained how they point to the meaning.'], 'Picture the scene in paragraph 5.', 'Winning, cheering, jumping and hugging all point to great joy.'],
            ],
        },
        {
            title: 'The Robot That Wouldn’t Turn',
            parts: [
                `The Riverside Robot Club had six weeks to build a robot for the city competition. The robot had to drive through a maze, pick up a small ball, and drop it in a cup. Mateo, Aisha, and Grace spent every Tuesday and Thursday after school in the science lab, surrounded by wires, wheels, and tiny screws.`,
                `By week four, the robot could drive straight and grab the ball. But every time it reached a corner of the maze, it would <b>malfunction</b>. Instead of turning, it spun in circles or crashed into the wall. Something inside was not working the way it was supposed to.`,
                `Mateo wanted to start over with a new design. Aisha disagreed. “We don’t need a new robot,” she said. “We need to find the problem.” The team decided to be <b>methodical</b>. They tested one part at a time, in order, and wrote down the result of every test in a notebook.`,
                `For two weeks, they were <b>diligent</b>. They stayed late, checked every wire, and ran the corner test more than a hundred times. Their teacher, Mr. Song, said he had never seen a team work so hard and so carefully.`,
                `Finally, Grace noticed something. The sensor that “saw” the walls was mounted so low that it scraped the floor on bumpy turns and sent the wrong signal. Her solution was <b>ingenious</b>: she bent a paper clip into a tiny bracket and raised the sensor half an inch. It cost nothing and took two minutes.`,
                `At the competition, the robot glided around every corner, picked up the ball, and dropped it into the cup. The Riverside team did not win first place, but the judges gave them a special award for the most clever fix. The team was <b>elated</b>. They cheered so loudly that people across the gym turned to look.`,
            ],
            qs: [
                ['mc', 'In paragraph 2, <b>malfunction</b> means…', 'to fail to work correctly', ['to work perfectly', 'to move very fast', 'to stop for a rest'], 'Read the sentences right after the word.', 'Spinning in circles, crashing, and “not working the way it was supposed to” show that malfunction means fail to work correctly. The prefix mal- means “badly.”'],
                ['mc', 'Which words in paragraph 3 explain <b>methodical</b>?', '“They tested one part at a time, in order”', ['“We need to find the problem”', '“Mateo wanted to start over”', '“Aisha disagreed”'], 'Look at the sentence right after the word.', 'Testing one part at a time, in order, and writing down every result is what being methodical means — working in a careful, step-by-step way.'],
                ['mc', 'In paragraph 4, <b>diligent</b> means…', 'hardworking and careful', ['lazy', 'lucky', 'bored'], 'Look at the examples after the word.', 'Staying late, checking every wire, and running a test over a hundred times are examples of being diligent.'],
                ['mc', 'What does <b>ingenious</b> mean in paragraph 5?', 'very clever', ['expensive', 'slow', 'dangerous'], 'What was special about Grace’s paper-clip fix?', 'A fix that cost nothing, took two minutes, and solved the problem is very clever — ingenious. The judges also praised the “most clever fix.”'],
                ['mc', 'In paragraph 6, <b>elated</b> means…', 'extremely happy and excited', ['disappointed', 'tired', 'nervous'], 'How did the team act?', 'Cheering so loudly that people across the gym turned shows the team was elated.'],
                ['mc', 'Which word is closest in meaning to <b>diligent</b>?', 'hardworking', ['ingenious', 'elated', 'bumpy'], 'Mr. Song describes how the team worked. Which choice matches his words?', 'Mr. Song says the team worked “so hard and so carefully.” Hardworking means nearly the same as diligent. Ingenious means clever, elated means very happy, and bumpy describes the turns.'],
                ['open', 'Explain how you figured out <b>methodical</b>. Name the clue and the kind of context clue it is.', 'Methodical means doing things carefully, step by step. The next sentence explains it: they tested one part at a time, in order, and wrote down every result. That is a definition or explanation clue.', ['I wrote a correct meaning.', 'I named the clue and the kind of clue.'], 'Read the sentence after the word.', 'The following sentence explains the word with an example of methodical work.'],
            ],
        },
        {
            title: 'The Eerie Old Hallway',
            parts: [
                `The east hallway of Lincoln Elementary had been closed for repairs all year. When Ms. Reyes asked Owen and Fatima to carry a box of old books to the storage room at the end of it, they looked at each other nervously. Nobody had walked down that hallway in months.`,
                `The hallway was <b>eerie</b>. The lights flickered, the floor creaked under their sneakers, and a cold draft made the paper signs flutter on the walls. It was so strange and creepy that Fatima whispered without meaning to.`,
                `Halfway down the hall, they heard a soft scratching sound coming from behind a door. Owen froze. “It’s a ghost,” he said. Fatima was <b>skeptical</b>. “Ghosts aren’t real,” she said, though her voice was a little shaky. “There has to be another explanation.”`,
                `They set down the box and listened. The scratching stopped, then started again. Then they heard something even stranger — a tiny, high-pitched peep. Owen’s <b>apprehension</b> grew; his hands felt sweaty, and he wanted to run back to the classroom.`,
                `Fatima took a deep breath and slowly opened the door a crack. In the corner of the empty room, under a broken window, was a messy nest of twigs and leaves. Three baby birds stretched their necks and peeped loudly. A mother robin perched on the windowsill, a worm in her beak. The scratching had been the mother bird’s claws on the window frame.`,
                `The mystery had a simple explanation after all. Owen let out a laugh of <b>relief</b>, and all his worry melted away. Back in class, the two friends told Ms. Reyes what they had found. She called the custodian, who agreed to <b>postpone</b> fixing the window until the babies had grown up and flown away. The repairs would wait until summer.`,
            ],
            qs: [
                ['mc', 'In paragraph 2, <b>eerie</b> means…', 'strange and creepy', ['bright and cheerful', 'clean and new', 'loud and crowded'], 'Look at the details and the last sentence of paragraph 2.', 'Flickering lights, creaking floors, and a cold draft, plus “so strange and creepy,” tell you eerie means strange and creepy.'],
                ['mc', 'In paragraph 3, <b>skeptical</b> means…', 'doubting that something is true', ['completely sure it is true', 'very frightened', 'happy and excited'], 'What does Fatima say about ghosts?', 'Fatima says ghosts aren’t real and there must be another explanation, so she doubts Owen’s idea.'],
                ['mc', 'What does <b>apprehension</b> mean in paragraph 4?', 'worry or fear about what might happen', ['curiosity', 'calm', 'anger'], 'Look at the details after the semicolon.', 'Sweaty hands and wanting to run away are signs of apprehension — fear about what might happen.'],
                ['mc', 'Which word in paragraph 6 is the OPPOSITE of <b>apprehension</b>?', 'relief', ['mystery', 'custodian', 'summer'], 'Which word means worry going away?', 'Relief is the feeling when worry “melted away” — the opposite of apprehension.'],
                ['mc', 'In paragraph 6, <b>postpone</b> means…', 'to put off until later', ['to finish right away', 'to cancel forever', 'to do quickly'], 'Read the last sentence.', '“The repairs would wait until summer” shows postpone means put off until later. The prefix post- means “after.”'],
                ['mc', 'What kind of clue helps most with <b>eerie</b>?', 'details and a restatement — “so strange and creepy”', ['a contrast word like <i>but</i>', 'a list beginning with <i>such as</i>', 'a word part'], 'Look at the end of paragraph 2.', 'The paragraph describes creepy details and then restates the idea as “strange and creepy.”'],
                ['open', 'Owen and Fatima felt differently at first. Use the words <b>skeptical</b> and <b>apprehension</b> to explain how.', 'Fatima was skeptical — she doubted it was a ghost and thought there must be another explanation. Owen felt apprehension — he was afraid, his hands were sweaty, and he wanted to run.', ['I used both words correctly.', 'I gave a detail for each character.'], 'Compare paragraph 3 and paragraph 4.', 'Fatima doubted the ghost idea; Owen was afraid.'],
            ],
        },
        {
            title: 'Market Day',
            parts: [
                `Every Saturday morning, the town square turned into a farmers’ market, and Lucía went with her grandmother, Abuela Carmen. By eight o’clock, the square was <b>bustling</b>: people crowded between the stalls, children chased each other, and a band played on the steps of the old courthouse.`,
                `Each <b>vendor</b> had a booth with a striped awning. A beekeeper sold jars of golden honey. A farmer sold tomatoes, peppers, and corn. A baker sold loaves of bread still warm from the oven. Abuela Carmen knew every one of them by name. Lucía’s favorite was a woman who sold handmade tortillas, still warm and wrapped in a cloth.`,
                `The air was <b>aromatic</b> with the smells of cinnamon rolls, fresh basil, and roasting coffee. Lucía closed her eyes and breathed in. She could tell where she was in the market just by her nose.`,
                `Abuela’s favorite stop was a stand run by Mr. Okafor, who grew enormous watermelons. Abuela liked to <b>haggle</b>. “Five dollars for one melon? I’ll give you four,” she said with a grin. Mr. Okafor pretended to be shocked. “Four-fifty,” he said. They shook hands on the deal, laughing, because they played this game every week.`,
                `On the way home, Lucía’s arms grew tired. The shopping bags were so <b>cumbersome</b> — heavy, bulky, and hard to hold — that she had to stop twice to switch hands. The watermelon alone felt as heavy as a bowling ball.`,
                `That afternoon, Abuela sliced the melon on the back porch. It was the sweetest one yet. Lucía decided that next Saturday she would bring the wagon, so carrying everything home would not be so hard. She saved the black seeds in a cup to plant in Abuela’s garden.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>bustling</b> means…', 'full of busy activity', ['empty and silent', 'dark and rainy', 'closed for the day'], 'Read the examples after the colon.', 'Crowds, children running, and a band playing show the square was bustling — full of busy activity.'],
                ['mc', 'Based on paragraph 2, a <b>vendor</b> is…', 'a person who sells things', ['a person who buys things', 'a kind of awning', 'a type of vegetable'], 'Look at what the beekeeper, farmer, and baker do.', 'All the examples are people selling things, so a vendor is a seller.'],
                ['mc', 'In paragraph 3, <b>aromatic</b> means…', 'full of pleasant smells', ['very loud', 'very colorful', 'very cold'], 'Which sense does paragraph 3 talk about?', 'Cinnamon rolls, basil, and coffee are things you smell, and Lucía uses her nose — aromatic means full of pleasant smells.'],
                ['mc', 'What does <b>haggle</b> mean in paragraph 4?', 'to argue back and forth about a price', ['to give something away for free', 'to pick fruit', 'to carry heavy bags'], 'Look at what Abuela and Mr. Okafor say to each other.', 'Five dollars, four dollars, four-fifty — they go back and forth about the price. That is haggling.'],
                ['mc', 'What kind of clue explains <b>cumbersome</b>?', 'a definition between dashes', ['a contrast after <i>but</i>', 'a list after <i>such as</i>', 'the title'], 'Look right after the word.', 'The words between the dashes — “heavy, bulky, and hard to hold” — define cumbersome.'],
                ['mc', 'Why will Lucía bring the wagon next time?', 'because the bags were cumbersome to carry', ['because the market is far away', 'because Abuela asked her to', 'because the wagon is aromatic'], 'Use the meaning of cumbersome.', 'The bags were heavy and hard to hold, so a wagon will make carrying them easier.'],
                ['open', 'Choose <b>bustling</b> or <b>aromatic</b>. Write its meaning and copy two details from the story that helped you.', 'Aromatic means full of pleasant smells. Details: “the smells of cinnamon rolls, fresh basil, and roasting coffee” and “She could tell where she was in the market just by her nose.”', ['I wrote a correct meaning.', 'I copied two helpful details.'], 'Look at paragraph 1 or paragraph 3.', 'Both words are explained by examples in their paragraphs.'],
            ],
        },
        {
            title: 'The Dry Summer',
            parts: [
                `That summer, it did not rain for six weeks. The creek behind Ben’s house shrank to a trickle, the lawns turned brown, and the corn in his uncle’s field drooped. The town was in a <b>drought</b>, a long time with little or no rain.`,
                `Ben’s family had a vegetable garden, and the tomatoes and beans were <b>wilting</b>. Every afternoon their leaves hung down limp, as if they were too tired to hold themselves up. Ben was worried they would die before the harvest.`,
                `To save water, the town asked everyone to <b>ration</b> it, using only a small, careful amount each day. Watering lawns and washing cars were not allowed. Ben’s family took shorter showers and turned off the faucet while brushing their teeth.`,
                `Ben had an idea. He set a bucket in the shower to catch the cold water that ran before it got warm. He also collected the water left over from rinsing vegetables. Instead of letting that water go down the drain, he carried it outside and poured it onto the garden. Very little water was wasted. His dad called him <b>resourceful</b> — good at finding clever ways to use what you have.`,
                `It wasn’t easy. The buckets were heavy, and some days Ben wanted to quit. But he kept going, and the garden kept going too. The tomatoes stayed small, but they stayed alive.`,
                `At last, one evening in August, dark clouds rolled in and rain poured down for hours. Ben ran outside and stood in it with his arms wide open. The next morning, the garden looked <b>revived</b>. The leaves stood up straight and green again, as if the plants had woken from a long sleep.`,
            ],
            qs: [
                ['mc', 'What kind of context clue tells you what <b>drought</b> means?', 'a definition after the comma', ['a contrast after <i>but</i>', 'a word part', 'a picture'], 'Look right after the word.', '“A long time with little or no rain” comes right after the comma and defines drought.'],
                ['mc', 'In paragraph 2, <b>wilting</b> means…', 'drooping because they need water', ['growing fast', 'turning red', 'being picked'], 'Read the next sentence.', 'Leaves that “hung down limp” are wilting — drooping from lack of water.'],
                ['mc', 'In paragraph 3, <b>ration</b> means…', 'to use only a small, careful amount', ['to use as much as you want', 'to buy more', 'to throw away'], 'Look after the comma.', 'The text explains it: “using only a small, careful amount each day.”'],
                ['mc', 'Which detail best shows that Ben was <b>resourceful</b>?', 'He caught shower water in a bucket and used it for the garden.', ['His family took shorter showers.', 'The creek shrank to a trickle.', 'Ben stood in the rain.'], 'Resourceful means finding clever ways to use what you have.', 'Reusing shower water that would have been wasted is a clever use of what he had.'],
                ['mc', 'In paragraph 6, <b>revived</b> means…', 'brought back to life and strength', ['dried out', 'cut down', 'covered in mud'], 'Read the next sentence.', 'Leaves standing “up straight and green again, as if the plants had woken” shows revived means brought back to life. The prefix re- means “again.”'],
                ['mc', 'Which word is the OPPOSITE of <b>wilting</b> as the story uses it?', 'revived', ['drought', 'ration', 'resourceful'], 'Wilting plants droop. Which word describes plants standing up again?', 'Revived plants stand up straight and green — the opposite of wilting.'],
                ['open', 'Use the words <b>drought</b> and <b>ration</b> to explain why the town did not allow people to water their lawns.', 'There was a drought, a long time with almost no rain, so water was scarce. The town asked people to ration water — to use only a small amount — so watering lawns was not allowed.', ['I used both words correctly.', 'I explained the reason with details from the story.'], 'Look at paragraphs 1 and 3.', 'Little rain meant little water, so everyone had to use it carefully.'],
            ],
        },
    ];

    // ── Articles with challenge words ──────────────────────────────────
    const ARTICLES = [
        {
            title: 'Desert Survivors',
            parts: [
                `A desert is an <b>arid</b> place. Some deserts get less than ten inches of rain in a whole year. Yet many plants and animals live there. Over a very long time, they have developed special ways to <b>adapt</b>, or change to fit their surroundings.`,
                `Desert plants must <b>conserve</b> water, saving every drop they can. A saguaro cactus stores water in its thick, spongy stem. After a big rain, it can swell up like an accordion. Its sharp spines protect that water from thirsty animals.`,
                `Many desert animals avoid the <b>scorching</b> afternoon sun. When the ground is hot enough to burn your feet, kangaroo rats, snakes, and lizards hide in cool underground holes called <b>burrows</b>. They come out to look for food at night, when the air is cooler.`,
                `Some animals barely drink at all. The kangaroo rat gets almost all the water it needs from the seeds it eats. The fennec fox has huge ears that release body heat and help it stay cool.`,
                `Deserts may look empty, but they are full of life. Every plant and animal there has its own trick for surviving in a land with very little water.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>arid</b> means…', 'very dry', ['very cold', 'very crowded', 'very green'], 'Read the next sentence about rain.', 'Getting less than ten inches of rain a year tells you arid means very dry.'],
                ['mc', 'Which words in paragraph 1 tell what <b>adapt</b> means?', '“or change to fit their surroundings”', ['“over a very long time”', '“many plants and animals live there”', '“some deserts get less than ten inches of rain”'], 'Look for the word <i>or</i>.', 'The definition clue comes after <i>or</i>: adapt means change to fit your surroundings.'],
                ['mc', 'In paragraph 2, <b>conserve</b> means…', 'to save and not waste', ['to spill', 'to drink all at once', 'to heat up'], 'Read the words after the comma.', '“Saving every drop they can” explains conserve.'],
                ['mc', 'In paragraph 3, <b>scorching</b> means…', 'extremely hot', ['cloudy', 'gentle and warm', 'bright but cool'], 'What could happen to your feet?', 'Ground “hot enough to burn your feet” shows scorching means extremely hot.'],
                ['mc', 'What are <b>burrows</b>?', 'underground holes where animals live or hide', ['kinds of cactus', 'desert storms', 'animals that hunt at night'], 'The text tells you what they are called.', 'The text says “cool underground holes called burrows.”'],
                ['mc', 'The fennec fox’s ears <b>release</b> body heat. Which word means the opposite of release?', 'hold in', ['let out', 'give off', 'send away'], 'Release means to let go.', 'Let out, give off and send away all mean release. The opposite is hold in.'],
                ['open', 'Explain how a saguaro cactus <b>conserves</b> water. Use the meaning of conserve in your answer.', 'To conserve means to save. A saguaro saves water by storing it in its thick, spongy stem, and its sharp spines keep animals from taking the water.', ['I used the meaning of conserve (save).', 'I gave details from paragraph 2.'], 'Reread paragraph 2.', 'It stores water in its stem and protects it with spines.'],
            ],
        },
        {
            title: 'The Accidental Invention',
            parts: [
                `Some inventions are planned. Others happen by surprise. One of the most popular toys of all time was <b>accidental</b>. Its inventor was not even trying to make a toy.`,
                `In 1982, an <b>engineer</b> named Lonnie Johnson was working on a new kind of cooling system. Engineers are people who use science and math to design machines and solve problems. Johnson had already worked on projects for NASA, the United States space agency.`,
                `One night, Johnson attached a small nozzle to a pump he had built and aimed it across his bathroom. A powerful stream of water shot out and hit the far wall. Johnson laughed. He realized he had made something that could become an amazing water gun.`,
                `He built a <b>prototype</b> — a first, test model — out of plastic pipes and a soda bottle. Then he tried to sell his idea to toy companies. For years, company after company said no. But Johnson was <b>persistent</b>. Instead of giving up, he kept improving the design and asking again.`,
                `Finally, a toy company agreed. In 1990, the toy that became the Super Soaker went on sale. It became one of the best-selling toys in the world. Johnson’s <b>innovative</b> idea — something new that no one had done before — made summer water fights more fun for millions of kids.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>accidental</b> means…', 'happening by chance, not planned', ['carefully planned', 'very expensive', 'dangerous'], 'Read the first two sentences of the article.', '“Others happen by surprise” and “was not even trying” show accidental means not planned.'],
                ['mc', 'What kind of context clue helps you understand <b>engineer</b>?', 'a definition in the next sentence', ['an opposite word', 'a picture caption', 'a list of toys'], 'Read the sentence after the word.', '“Engineers are people who use science and math to design machines” is a definition.'],
                ['mc', 'In paragraph 4, <b>prototype</b> means…', 'a first model used for testing', ['a finished toy in a store', 'a kind of pipe', 'a letter to a company'], 'Look between the dashes.', 'The dashes surround a definition: “a first, test model.”'],
                ['mc', 'In paragraph 4, <b>persistent</b> means…', 'continuing to try even when it is hard', ['giving up easily', 'angry', 'lucky'], 'Look for the words that come after <i>Instead of</i>.', '“Instead of giving up, he kept improving the design and asking again” shows persistence.'],
                ['mc', 'What does <b>innovative</b> mean in paragraph 5?', 'new and different', ['old-fashioned', 'copied from someone else', 'small and simple'], 'Look between the dashes.', '“Something new that no one had done before” defines innovative.'],
                ['mc', 'The Greek word part <b>proto-</b> means “first.” How does this help with <b>prototype</b>?', 'A prototype is the first model, made before the real product.', ['A prototype is made after the toy is sold.', 'A prototype is a broken toy.', 'A prototype is a person who tests toys.'], 'Think about when a prototype is made.', 'Proto- (first) + type (model) = the first model, made before the real thing.'],
                ['open', 'Which detail from the article best shows that Johnson was <b>persistent</b>? Explain.', 'For years, company after company said no, but he kept improving the design and asking again. That shows he kept trying even when it was hard.', ['I chose a detail from the text.', 'I connected it to the meaning of persistent.'], 'Look at paragraph 4.', 'He kept trying for years after being told no.'],
            ],
        },
        {
            title: 'Hurricanes: Giant Storms',
            parts: [
                `A hurricane is an <b>immense</b> storm. It can be hundreds of miles wide — so large that it can cover several states at once. Hurricanes form over warm ocean water, where heat and moisture give them energy.`,
                `At the center of a hurricane is the eye, a calm area with light winds and sometimes even blue sky. But around the eye is the eyewall, where the winds are the strongest. Winds there can spin faster than 150 miles an hour.`,
                `Hurricanes can <b>devastate</b> coastal towns, destroying homes, knocking down trees, and flooding streets. The wind picks up <b>debris</b> such as branches, signs, and pieces of roofs and throws it through the air.`,
                `Scientists called meteorologists use satellites and airplanes to study hurricanes and make a <b>forecast</b>, a prediction of where the storm will go and how strong it will be. Special planes called Hurricane Hunters even fly right into the storm to measure it.`,
                `When a big hurricane is coming, officials may tell people to <b>evacuate</b>. Families pack their cars and drive inland to safer places, away from the coast. Thanks to good forecasts and early warnings, many more people stay safe today than in the past.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>immense</b> means…', 'extremely large', ['very wet', 'very fast', 'very calm'], 'Read the words after the dash.', '“So large that it can cover several states” tells you immense means extremely large.'],
                ['mc', 'In paragraph 3, <b>devastate</b> means…', 'to destroy or badly damage', ['to protect', 'to build', 'to clean up'], 'Look at the examples after the comma.', 'Destroying homes, knocking down trees and flooding streets are examples of devastation.'],
                ['mc', 'What kind of clue helps you know what <b>debris</b> means?', 'examples — branches, signs, and pieces of roofs', ['an opposite word after <i>but</i>', 'a definition after <i>or</i>', 'a word part'], 'Look for the words <i>such as</i>.', '“Such as branches, signs, and pieces of roofs” gives examples of debris — scattered broken pieces.'],
                ['mc', 'In paragraph 4, <b>forecast</b> means…', 'a prediction of what will happen', ['a report about the past', 'a kind of airplane', 'a strong wind'], 'Read the words after the comma.', 'The text defines a forecast as “a prediction of where the storm will go.”'],
                ['mc', 'In paragraph 5, <b>evacuate</b> means…', 'to leave a dangerous place', ['to stay home', 'to build a shelter', 'to go swimming'], 'What do families do next?', 'Families “drive inland to safer places, away from the coast,” so evacuate means to leave a dangerous place.'],
                ['mc', 'Paragraph 2 says the eye is calm, <i>but</i> the eyewall has the strongest winds. What does the word <i>but</i> tell you?', 'The eye and the eyewall are opposites.', ['The eye and the eyewall are the same.', 'The eye comes after the storm.', 'The eyewall is a kind of cloud.'], '<i>But</i> is a signal word.', '<i>But</i> signals a contrast: calm eye versus very strong winds in the eyewall.'],
                ['open', 'The root <b>dict</b> means “say,” and <b>pre-</b> means “before.” Explain how the word <b>prediction</b> fits the meaning of forecast.', 'Pre- means before and dict means say, so a prediction is saying what will happen before it happens. A forecast does that for storms.', ['I used the meanings of pre- and dict.', 'I connected prediction to forecast.'], 'Put pre + dict together.', 'Pre (before) + dict (say): saying ahead of time — just what a forecast does.'],
            ],
        },
        {
            title: 'The Wolves Come Home',
            parts: [
                `For about seventy years, no wolves lived in Yellowstone National Park. People had hunted them until they were all gone. Without wolves, the park changed in ways no one expected.`,
                `Wolves are <b>predators</b>, animals that hunt other animals for food. With no wolves to hunt them, elk became <b>abundant</b>. There were so many elk that they ate young willow and aspen trees along the rivers until few trees were left.`,
                `In 1995, scientists decided to <b>reintroduce</b> wolves. The prefix <i>re-</i> means “again,” so they brought wolves back to the park to live there again. They released wolves from Canada into Yellowstone.`,
                `The wolves began to hunt elk, and the elk began to move around more instead of staying in one spot by the rivers. Willows and aspens started to <b>flourish</b>. The trees grew tall and healthy once more. Beavers used the trees to build dams, which made ponds for fish, frogs, and birds.`,
                `Scientists say Yellowstone is an <b>ecosystem</b> — a community of living things and the places they live, all connected. When one part changes, the other parts change too. Bringing back the wolves showed how important every part can be.`,
            ],
            qs: [
                ['mc', 'In paragraph 2, <b>predators</b> are…', 'animals that hunt other animals for food', ['animals that eat only plants', 'animals that live in water', 'baby animals'], 'Look right after the comma.', 'The text gives the definition right after the word.'],
                ['mc', 'In paragraph 2, <b>abundant</b> means…', 'plentiful; more than enough', ['rare', 'sick', 'hungry'], 'Read the next sentence.', '“There were so many elk” shows abundant means plentiful.'],
                ['mc', 'Using the prefix, what does <b>reintroduce</b> mean?', 'to bring back again', ['to send away forever', 'to meet for the first time', 'to count'], 'The article explains the prefix for you.', 're- (again) + introduce = bring in again, which is exactly what the scientists did.'],
                ['mc', 'In paragraph 4, <b>flourish</b> means…', 'to grow strong and healthy', ['to wilt and die', 'to be eaten', 'to be cut down'], 'Read the next sentence.', '“The trees grew tall and healthy once more” defines flourish.'],
                ['mc', 'Which clue explains <b>ecosystem</b>?', 'the words after the dash', ['the title', 'the word <i>Scientists</i>', 'the date 1995'], 'Look for a dash.', 'After the dash: “a community of living things and the places they live, all connected.”'],
                ['mc', 'Which word is an antonym (opposite) of <b>abundant</b>?', 'scarce', ['plentiful', 'many', 'enough'], 'Abundant means there is a lot.', 'Scarce means there is very little — the opposite of abundant.'],
                ['open', 'Explain why the trees began to <b>flourish</b> after the wolves came back. Use the meaning of flourish.', 'Flourish means grow strong and healthy. The wolves hunted the elk, so the elk moved around and stopped eating all the young trees by the rivers. Then the trees could grow tall and healthy.', ['I used the meaning of flourish.', 'I explained the connection between wolves, elk and trees.'], 'Reread paragraphs 2 and 4.', 'Fewer elk staying by the rivers meant the trees could grow back.'],
            ],
        },
        {
            title: 'Glaciers: Rivers of Ice',
            parts: [
                `A glacier is a <b>massive</b> sheet of ice. Some glaciers are more than a mile thick and longer than a hundred miles. They form in places where more snow falls in winter than melts in summer.`,
                `Year after year, the snow piles up and presses down on the snow beneath it. Slowly, the bottom layers turn into solid ice. When the ice becomes thick and heavy enough, it begins to move downhill. It moves very <b>gradually</b>, often just a few inches or feet in a day.`,
                `As a glacier slides, it <b>erodes</b> the land, wearing away rock and soil like giant sandpaper. Glaciers have carved deep valleys shaped like the letter U and scooped out holes that later filled with water to become lakes.`,
                `Glaciers carry rocks of every size, from tiny pebbles to boulders as big as houses. When the ice melts, it <b>deposits</b> them, or drops them off, sometimes far from where they started. Hikers can find giant boulders sitting alone in the middle of fields.`,
                `Today, many glaciers are melting faster than new snow can replace them. Scientists measure glaciers to learn how Earth’s climate is changing. Some glaciers that were <b>visible</b> in old photographs have nearly disappeared.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>massive</b> means…', 'huge and heavy', ['thin and light', 'cold', 'quick'], 'Read the next sentence.', 'More than a mile thick and over a hundred miles long — massive means huge.'],
                ['mc', 'In paragraph 2, <b>gradually</b> means…', 'slowly, a little at a time', ['suddenly', 'loudly', 'quickly'], 'How far does a glacier move in a day?', '“Just a few inches or feet in a day” shows gradually means slowly.'],
                ['mc', 'What kind of clue helps you understand <b>erodes</b>?', 'a comparison and explanation — “wearing away rock and soil like giant sandpaper”', ['an opposite after <i>but</i>', 'a list of animals', 'the title'], 'Read the rest of the sentence.', 'The words after the comma explain erode, and the sandpaper comparison helps you picture it.'],
                ['mc', 'In paragraph 4, <b>deposits</b> means…', 'drops off', ['picks up', 'freezes', 'breaks apart'], 'Look for the word <i>or</i>.', '“Or drops them off” defines deposits.'],
                ['mc', 'The root <b>vis</b> means “see.” What does <b>visible</b> mean in paragraph 5?', 'able to be seen', ['very cold', 'melted', 'hidden'], 'vis (see) + -ible (able to be).', 'Visible means able to be seen. Those glaciers could be seen in old photos.'],
                ['mc', 'Which word means the OPPOSITE of <b>gradually</b>?', 'suddenly', ['slowly', 'steadily', 'little by little'], 'Gradually means slowly.', 'Suddenly means all at once — the opposite of gradually.'],
                ['open', 'Using the word <b>erode</b>, explain how a glacier can make a U-shaped valley.', 'As a glacier slides downhill, it erodes the land — it wears away rock and soil like giant sandpaper. Over a long time, this carves out a deep valley shaped like a U.', ['I used the word erode correctly.', 'I used details from paragraph 3.'], 'Reread paragraph 3.', 'Erosion by the moving ice wears the land into a U shape.'],
            ],
        },
        {
            title: 'Beehives on the Roof',
            parts: [
                `High above the busy streets of some big cities, honeybees are buzzing on rooftops. More and more <b>urban</b> beekeepers — people who keep bees in cities — are setting up hives on top of apartment buildings, hotels, and even schools.`,
                `You might think bees would struggle in a city. Surprisingly, many city bees <b>thrive</b>. They grow strong and make plenty of honey because cities have lots of flowers in parks, gardens, window boxes, and tree-lined streets.`,
                `Bees fly from flower to flower collecting <b>nectar</b>, a sweet liquid that they turn into honey. As they do, they <b>pollinate</b> the flowers by carrying pollen from one blossom to another. This helps the plants make fruit and seeds.`,
                `Rooftop beekeepers must be <b>vigilant</b>. They watch their hives closely, checking for signs of sickness and making sure the bees have enough food and water. They also wear protective suits and veils so they do not get stung.`,
                `Some city restaurants use honey from their own rooftop hives. One hotel in New York has collected hundreds of pounds of honey in a single year. Who knew a skyscraper could be a good home for bees?`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>urban</b> means…', 'having to do with a city', ['having to do with a farm', 'very old', 'living in the forest'], 'Look between the dashes.', '“People who keep bees in cities” tells you urban means city.'],
                ['mc', 'In paragraph 2, <b>thrive</b> means…', 'to grow strong and do well', ['to struggle', 'to get lost', 'to sleep'], 'Look at the word <i>Surprisingly</i> and the next sentence.', 'Instead of struggling, they “grow strong and make plenty of honey” — that is thriving.'],
                ['mc', 'What is <b>nectar</b>?', 'a sweet liquid inside flowers', ['a kind of bee', 'the wax in a hive', 'a beekeeper’s suit'], 'Look after the comma.', 'The text defines nectar as “a sweet liquid that they turn into honey.”'],
                ['mc', 'What does it mean to <b>pollinate</b> a flower?', 'to carry pollen from one flower to another', ['to pick a flower', 'to water a flower', 'to eat a flower'], 'Read the rest of the sentence.', 'The sentence explains it: “carrying pollen from one blossom to another.”'],
                ['mc', 'In paragraph 4, <b>vigilant</b> means…', 'watchful and careful', ['careless', 'sleepy', 'afraid'], 'What do the beekeepers do?', 'Watching hives closely and checking for problems shows they are vigilant — watchful.'],
                ['mc', 'Which word from paragraph 2 means the opposite of <b>thrive</b>?', 'struggle', ['grow', 'plenty', 'strong'], 'The paragraph sets up a surprise: one word, then its opposite.', 'Struggle (to have a hard time) is the opposite of thrive (to do well).'],
                ['open', 'Write the meaning of <b>vigilant</b> and give two examples from the article that show rooftop beekeepers are vigilant.', 'Vigilant means watchful and careful. Beekeepers check their hives for signs of sickness and make sure the bees have enough food and water.', ['I wrote a correct meaning.', 'I gave two examples from paragraph 4.'], 'Reread paragraph 4.', 'Checking for sickness and checking food and water are signs of being vigilant.'],
            ],
        },
        {
            title: 'Seeing Far: The Telescope',
            parts: [
                `The word <b>telescope</b> comes from two Greek word parts: <i>tele</i>, meaning “far,” and <i>scope</i>, meaning “to look at.” A telescope is a tool for looking at things that are far away.`,
                `The first telescopes were made in the Netherlands around 1608. A year later, an Italian scientist named Galileo built his own. His telescope could <b>magnify</b> objects, making them look about twenty times bigger. When Galileo pointed it at the night sky, he saw mountains on the moon and four moons circling Jupiter.`,
                `Today, <b>astronomers</b>, scientists who study stars, planets, and space, use giant telescopes. Many are built in an <b>observatory</b>, a building with a dome that opens to the sky. Observatories are often on high mountains, where the air is clear and dry.`,
                `Some telescopes do not even stay on Earth. Space telescopes orbit above the air, so their view is not blurred. They can photograph galaxies that are so far away that their light has traveled for billions of years to reach us.`,
                `Telescopes have made <b>invisible</b> things visible. Stars too faint for our eyes, planets around other suns, and clouds of glowing gas have all been discovered because people built better tools for seeing far.`,
            ],
            qs: [
                ['mc', 'According to paragraph 1, what does the word part <i>tele</i> mean?', 'far', ['look', 'small', 'star'], 'The answer is in the first sentence.', 'The article says tele means “far.”'],
                ['mc', 'In paragraph 2, <b>magnify</b> means…', 'to make something look bigger', ['to make something disappear', 'to measure something', 'to light something up'], 'Read the words after the comma.', '“Making them look about twenty times bigger” explains magnify.'],
                ['mc', 'Who are <b>astronomers</b>?', 'scientists who study stars, planets, and space', ['people who build domes', 'people who climb mountains', 'people who sell telescopes'], 'Look between the commas.', 'The definition sits right after the word, between commas.'],
                ['mc', 'What is an <b>observatory</b>?', 'a building with a dome where scientists use telescopes', ['a kind of planet', 'a mountain', 'a space telescope'], 'Look after the comma.', 'The text defines it as “a building with a dome that opens to the sky.”'],
                ['mc', '<b>Invisible</b> = in- (not) + vis (see) + -ible (able to be). What does it mean?', 'not able to be seen', ['easy to see', 'seen from far away', 'very bright'], 'Add up the meanings of the parts.', 'In- (not) + vis (see) + -ible (able to be) = not able to be seen.'],
                ['mc', 'A <b>microscope</b> uses the root <i>micro</i>, meaning “very small.” Based on the word parts, a microscope is a tool for…', 'looking at very small things', ['looking at far-away things', 'measuring heat', 'hearing sounds'], 'micro (very small) + scope (look at).', 'Micro- means very small and scope means look at, so a microscope is for looking at tiny things.'],
                ['open', 'Choose <b>telescope</b> or <b>invisible</b>. Break it into word parts and explain how the parts give the meaning.', 'Telescope = tele (far) + scope (look at). A telescope is a tool to look at things that are far away.', ['I split the word into its parts.', 'I gave the meaning of each part.', 'I put the meanings together.'], 'The article gives you the meanings of the parts.', 'Both words can be built from parts: tele + scope, or in + vis + ible.'],
            ],
        },
        {
            title: 'The Long Winter Nap',
            parts: [
                `When winter comes and food becomes hard to find, some animals have a clever way to survive: they <b>hibernate</b>. Hibernation is a kind of very deep sleep that can last for weeks or months.`,
                `Before winter, animals like groundhogs and some bats eat as much as they can. They store the extra food as fat, which will give them energy during the long sleep. A groundhog may become much fatter by the end of the summer.`,
                `During hibernation, an animal is <b>dormant</b> — it is inactive, as if its body has been switched to the lowest setting. Its heart beats much more slowly, and its breathing slows down too. A groundhog’s heart may drop from about 80 beats a minute to as few as 5. In this way, the animal can <b>conserve</b> energy and make its fat last all winter.`,
                `Many hibernating animals find a safe den underground or inside a hollow log. Leaves, grass, and fur help <b>insulate</b> them, keeping their warmth in and the cold out.`,
                `When spring arrives and the days grow warmer, the animals slowly wake up. They <b>emerge</b> from their dens, thin and hungry, ready to find food in a world that is green again.`,
            ],
            qs: [
                ['mc', 'Which kind of clue explains <b>hibernate</b>?', 'a definition in the next sentence', ['an opposite after <i>but</i>', 'a list of examples', 'a word part'], 'Read the sentence that follows.', 'The next sentence tells exactly what hibernation is: a very deep sleep.'],
                ['mc', 'In paragraph 3, <b>dormant</b> means…', 'inactive, as if resting', ['wide awake', 'very hungry', 'running fast'], 'Look right after the dash.', '“It is inactive” defines dormant.'],
                ['mc', 'In paragraph 3, <b>conserve</b> means…', 'to save and use carefully', ['to waste', 'to share', 'to find'], 'Why does the animal’s body slow down?', 'Slowing down lets the animal save energy so its fat lasts all winter.'],
                ['mc', 'What does <b>insulate</b> mean in paragraph 4?', 'to keep warmth in and cold out', ['to dig a hole', 'to make a noise', 'to wake up'], 'Read the words after the comma.', '“Keeping their warmth in and the cold out” explains insulate.'],
                ['mc', 'In paragraph 5, <b>emerge</b> means…', 'to come out', ['to hide', 'to go back to sleep', 'to dig deeper'], 'What do the animals do with their dens in spring?', 'They come out of their dens to find food, so emerge means come out.'],
                ['mc', 'The prefix <b>in-</b> in <b>inactive</b> means…', 'not', ['again', 'before', 'too much'], 'Inactive describes an animal that is not doing much.', 'In- means not: inactive = not active.'],
                ['open', 'Explain why a groundhog’s slow heartbeat helps it survive the winter. Use the words <b>dormant</b> and <b>conserve</b>.', 'When a groundhog is dormant, its heart slows from about 80 beats a minute to as few as 5. This helps it conserve energy so the fat it stored lasts until spring.', ['I used both words correctly.', 'I used details from paragraph 3.'], 'Reread paragraph 3.', 'A slow heartbeat saves energy, so the stored fat lasts all winter.'],
            ],
        },
        {
            title: 'Now You See Me: Animal Camouflage',
            parts: [
                `In nature, being seen can be dangerous. Many animals survive by using <b>camouflage</b>, colors, patterns, or shapes that help them blend in with their surroundings. Camouflage helps some animals hide from enemies and helps others sneak up on food.`,
                `The simplest kind of camouflage is matching color. A snowshoe hare is brown in summer, but in winter it grows white fur that matches the snow. Many grasshoppers are green like the leaves they sit on. Because these animals are hard to see, a hungry <b>predator</b>, such as a fox, a hawk, or a snake, may pass right by them.`,
                `Some animals use patterns instead. A tiger’s stripes may seem easy to spot in a zoo, but in tall grass the stripes break up the shape of its body. Its prey cannot easily tell where the tiger begins and ends. This kind of pattern is called <b>disruptive</b> coloring, because it disrupts, or breaks up, an animal’s outline.`,
                `Other animals take camouflage even further. They <b>mimic</b>, or copy, objects around them. The walking stick insect looks just like a twig. Some caterpillars look like bird droppings, which no bird wants to eat! The leafy sea dragon, a relative of the seahorse, has flaps of skin that look like floating seaweed.`,
                `A few animals can change their camouflage in seconds. Octopuses and cuttlefish have special cells in their skin that let them change color and even texture. Unlike a hare, which needs weeks to change its coat, a cuttlefish can switch its pattern almost instantly to match sand, rocks, or coral.`,
                `Camouflage is not perfect. Predators have sharp eyes, and some can see colors people cannot. Still, for many animals, the ability to vanish in plain sight is the difference between catching a meal and becoming one.`,
            ],
            qs: [
                ['mc', 'Which words in paragraph 1 tell what <b>camouflage</b> means?', '“colors, patterns, or shapes that help them blend in with their surroundings”', ['“being seen can be dangerous”', '“hide from enemies”', '“sneak up on food”'], 'Look right after the word, set off by a comma.', 'The phrase after the comma defines camouflage. The other choices tell what camouflage is used for.'],
                ['mc', 'What kind of clue helps you understand <b>predator</b> in paragraph 2?', 'examples — a fox, a hawk, or a snake', ['an opposite after <i>but</i>', 'a definition after <i>or</i>', 'a word part'], 'Look for the words <i>such as</i>.', '“Such as a fox, a hawk, or a snake” gives examples of animals that hunt others — predators.'],
                ['mc', 'In paragraph 3, <b>disruptive</b> coloring…', 'breaks up an animal’s outline', ['makes an animal shiny', 'changes with the seasons', 'helps an animal stay warm'], 'Read the end of paragraph 3.', 'The text says it “disrupts, or breaks up, an animal’s outline.” The root rupt means “break.”'],
                ['mc', 'In paragraph 4, <b>mimic</b> means…', 'to copy', ['to eat', 'to run from', 'to fight'], 'Look for the word <i>or</i>.', '“Mimic, or copy” gives the meaning, and the twig and seaweed examples show animals copying objects.'],
                ['mc', 'In paragraph 5, the word <b>Unlike</b> shows a contrast between…', 'how fast a hare and a cuttlefish change', ['how big a hare and a cuttlefish are', 'where a hare and a tiger live', 'what a hare and a cuttlefish eat'], 'What is being compared after <i>Unlike</i>?', 'A hare needs weeks to change its coat, but a cuttlefish changes almost instantly. Unlike signals that difference.'],
                ['mc', 'In paragraph 6, what does “vanish in plain sight” mean?', 'seem to disappear even when out in the open', ['run away very fast', 'hide underground', 'go to sleep'], 'Vanish means disappear. Plain sight means out in the open.', 'Camouflaged animals are right there in the open but cannot be seen, so they seem to vanish.'],
                ['open', 'Choose two words from the article — <b>camouflage</b>, <b>predator</b>, <b>disruptive</b>, or <b>mimic</b>. Write each meaning and the clue that helped you.', 'Mimic means to copy; the clue is “or copy” right after the word. Predator means an animal that hunts others; the clue is the examples “such as a fox, a hawk, or a snake.”', ['I gave two correct meanings.', 'I named a clue for each.'], 'Each bold word has a clue in its own sentence.', 'Any two words work if the meanings and clues are correct.'],
            ],
        },
        {
            title: 'Traders of the Silk Road',
            parts: [
                `More than 2,000 years ago, a network of trade routes began to connect China with Central Asia, the Middle East, and Europe. Today we call it the Silk Road, but it was not one road at all. It was many paths across deserts, mountains, and grasslands, stretching about 4,000 miles.`,
                `The most famous <b>commodity</b>, or product for sale, was silk. Chinese workers had learned to make this soft, shiny cloth from the cocoons of silkworms, and for hundreds of years they kept the method a secret. People in faraway Rome paid huge prices for it. But silk was only one of many goods. Traders also carried spices, tea, paper, glass, horses, and gold.`,
                `Few <b>merchants</b> traveled the whole route. Instead, each trader carried goods part of the way, then sold them to the next trader, who carried them farther. A bolt of silk might change hands a dozen times before it reached Rome. Each trader added a little to the price, so by the end of the journey the silk cost many times what it had cost in China.`,
                `Merchants usually traveled in a <b>caravan</b>, a large group of people and animals journeying together for safety. Camels were perfect for the long desert stretches, because they could go days without water and carry heavy loads. At night, caravans rested at roadside inns where travelers from many lands met and swapped news.`,
                `The journey was <b>perilous</b>. Travelers faced blinding sandstorms, freezing mountain passes, and bandits who attacked caravans to steal their goods. Some travelers never returned home.`,
                `The Silk Road carried more than goods. Ideas, religions, languages, foods, and inventions also spread along its paths. Paper-making traveled west from China, and new crops traveled east. In this way, the Silk Road helped connect people who would never meet face to face.`,
            ],
            qs: [
                ['mc', 'In paragraph 2, <b>commodity</b> means…', 'a product that is bought and sold', ['a kind of road', 'a secret method', 'a kind of worm'], 'Look for the word <i>or</i>.', '“Commodity, or product for sale” defines the word.'],
                ['mc', 'Based on paragraph 3, <b>merchants</b> are…', 'people who buy and sell goods', ['people who make silk', 'soldiers who guard roads', 'people who build inns'], 'What do the people in paragraph 3 do with the goods?', 'They carry goods and sell them to the next trader — merchants are traders.'],
                ['mc', 'What kind of clue explains <b>caravan</b>?', 'a definition after the comma', ['examples after <i>such as</i>', 'a contrast after <i>but</i>', 'a picture caption'], 'Look right after the word.', '“A large group of people and animals journeying together for safety” defines caravan.'],
                ['mc', 'In paragraph 5, <b>perilous</b> means…', 'dangerous', ['boring', 'short', 'expensive'], 'Look at the examples in the next sentence.', 'Sandstorms, freezing passes, and bandits are dangers, and some travelers never returned — perilous means dangerous.'],
                ['mc', 'Why were camels good for the Silk Road?', 'They could go days without water and carry heavy loads.', ['They were faster than horses.', 'They could swim across rivers.', 'They could make silk.'], 'Reread paragraph 4.', 'Paragraph 4 says camels could go days without water and carry heavy loads.'],
                ['mc', 'Which word from the article is a synonym for <b>merchants</b>?', 'traders', ['bandits', 'travelers who never returned', 'silkworms'], 'Which word means almost the same thing?', 'Traders buy and sell goods, just like merchants.'],
                ['open', 'Paragraph 6 says the Silk Road carried “more than goods.” Explain what this means, using two examples from the article.', 'It means things that are not products also spread along the routes, such as ideas, religions and languages. For example, paper-making traveled west from China, and new crops traveled east.', ['I explained what “more than goods” means.', 'I gave two examples from paragraph 6.'], 'Reread paragraph 6.', 'Ideas, religions, languages, foods and inventions spread along with the trade goods.'],
            ],
        },
        {
            title: 'Power That Never Runs Out',
            parts: [
                `Most of the electricity in the world is still made by burning coal, oil, and natural gas. These are called fossil fuels because they formed from plants and animals that lived millions of years ago. But fossil fuels are <b>finite</b>. There is only a limited amount, and once we use it up, it is gone for good.`,
                `Burning fossil fuels also causes problems. It can <b>emit</b>, or send out, smoke and gases into the air. Some of these gases trap heat around Earth and are changing the planet’s climate.`,
                `That is why many countries are turning to <b>renewable</b> energy, energy from sources that nature replaces on its own. The sun will rise again tomorrow, the wind will keep blowing, and rivers will keep flowing. Unlike coal and oil, these sources will not run out.`,
                `To use renewable energy, people must <b>harness</b> it — capture it and put it to work, the way a harness lets a horse pull a wagon. Solar panels harness sunlight and turn it into electricity. Wind turbines use giant spinning blades to harness moving air. Dams harness the power of falling water. Some places even harness heat from deep underground to warm homes and make electricity.`,
                `Renewable energy has challenges. The sun does not shine at night, and the wind does not always blow. Engineers are building better batteries to <b>store</b> extra energy on sunny or windy days so it can be used later. They are also finding new places to put panels, such as rooftops, parking lots, and even floating rafts on lakes.`,
                `Every year, more of the world’s electricity comes from renewable sources. Some scientists believe that one day, almost all of our power could come from the sun, the wind, and water.`,
            ],
            qs: [
                ['mc', 'In paragraph 1, <b>finite</b> means…', 'limited; able to run out', ['never-ending', 'clean', 'very hot'], 'Read the next sentence.', '“There is only a limited amount, and once we use it up, it is gone” explains finite.'],
                ['mc', 'In paragraph 2, <b>emit</b> means…', 'to send out', ['to take in', 'to clean', 'to measure'], 'Look for the word <i>or</i>.', '“Emit, or send out” defines the word.'],
                ['mc', 'Which words explain what <b>renewable</b> energy is?', '“energy from sources that nature replaces on its own”', ['“many countries are turning to”', '“the sun will rise again tomorrow”', '“coal and oil”'], 'Look right after the word.', 'The phrase after the comma defines renewable energy. The sun example supports it, but the definition is the phrase right after the word.'],
                ['mc', 'Which word in the article is the OPPOSITE of <b>renewable</b>?', 'finite', ['harness', 'emit', 'store'], 'Renewable sources will not run out. Which word describes something that will?', 'Finite means limited and able to run out — the opposite of renewable.'],
                ['mc', 'In paragraph 4, <b>harness</b> means…', 'to capture something and put it to work', ['to waste', 'to block', 'to break apart'], 'Read the words after the dash.', '“Capture it and put it to work” defines harness, and the horse-and-wagon comparison helps you picture it.'],
                ['mc', 'Paragraph 5 uses <b>store</b> to mean…', 'to keep something to use later', ['a shop where you buy things', 'to throw away', 'to share with others'], '<i>Store</i> has more than one meaning. Which one fits batteries?', 'Batteries keep extra energy “so it can be used later.” Here store is a verb meaning keep for later, not a shop.'],
                ['open', 'Using the words <b>finite</b> and <b>renewable</b>, explain why many countries want more wind and solar power.', 'Fossil fuels are finite, so they will run out someday, and burning them emits harmful gases. Wind and sunlight are renewable — nature replaces them — so they will not run out.', ['I used both words correctly.', 'I gave a reason from the article.'], 'Compare paragraphs 1 and 3.', 'Finite fuels run out; renewable sources do not.'],
            ],
        },
        {
            title: 'Your Amazing Skeleton',
            parts: [
                `Without bones, your body would flop like a jellyfish. Your <b>skeleton</b>, the frame of bones inside your body, holds you up, gives you shape, and protects your soft organs. An adult skeleton has 206 bones. A newborn baby has around 300, but as the baby grows, some of those bones join together.`,
                `Bones may look dry and dead, but they are living tissue. They have blood vessels and nerves, and they grow along with you. Bones are also <b>durable</b>. For their weight, they are stronger than steel and can last a whole lifetime.`,
                `Some bones act like armor. Your skull is a hard case that <b>shields</b> your brain. Your ribs form a cage that protects your heart and lungs. Your backbone is a column of 33 small bones called <b>vertebrae</b>, which stack on top of each other and guard the spinal cord, the bundle of nerves that carries messages between your brain and body.`,
                `Where two bones meet, there is a joint. Joints let your skeleton move. The ends of the bones are covered with <b>cartilage</b>, a smooth, rubbery tissue that keeps them from grinding together. You can feel cartilage in the tip of your nose and the top of your ear — try bending them gently!`,
                `Sometimes a bone breaks, which doctors call a <b>fracture</b>. Amazingly, bones can repair themselves. A doctor sets the broken pieces in place and puts on a cast to hold them still. Over several weeks, new bone grows across the crack and joins the pieces together.`,
                `You can keep your skeleton strong. Foods with calcium, such as milk, yogurt, cheese, and leafy greens, help build bones. Running, jumping, and dancing make bones stronger too.`,
            ],
            qs: [
                ['mc', 'What kind of clue explains <b>skeleton</b>?', 'a definition between commas', ['an opposite after <i>but</i>', 'a list after <i>such as</i>', 'a word part'], 'Look right after the word.', '“The frame of bones inside your body” is set off by commas and defines skeleton.'],
                ['mc', 'In paragraph 2, <b>durable</b> means…', 'strong and long-lasting', ['soft and bendy', 'dry and dead', 'light and fragile'], 'Read the next sentence.', 'Stronger than steel for their weight and lasting a lifetime show durable means strong and long-lasting.'],
                ['mc', 'In paragraph 3, <b>shields</b> means…', 'protects', ['breaks', 'hides from', 'feeds'], 'Look at the other words in paragraph 3: armor, cage, guard.', 'The skull is a hard case around the brain, like armor, so shields means protects.'],
                ['mc', 'What are <b>vertebrae</b>?', 'the small bones that stack up to form the backbone', ['the bones of the skull', 'the bones in your ears', 'a kind of cartilage'], 'Read the sentence with the word.', 'The text says the backbone is a column of 33 small bones called vertebrae.'],
                ['mc', 'Which detail best helps you understand <b>cartilage</b>?', 'You can feel it in the tip of your nose and the top of your ear.', ['There is a joint where two bones meet.', 'Joints let your skeleton move.', 'Bones have nerves.'], 'Which detail lets you feel what cartilage is like?', 'Bending the tip of your nose or ear shows you that cartilage is smooth and rubbery.'],
                ['mc', 'In paragraph 5, <b>fracture</b> means…', 'a break in a bone', ['a kind of cast', 'a healthy bone', 'a doctor’s tool'], 'Look at the first part of the sentence.', '“Sometimes a bone breaks, which doctors call a fracture.” The root fract means “break.”'],
                ['open', 'Explain how a <b>fracture</b> heals. Use the meaning of the word and details from paragraph 5.', 'A fracture is a break in a bone. A doctor sets the pieces in place and puts on a cast to hold them still. Over several weeks, new bone grows across the crack and joins the pieces.', ['I gave the meaning of fracture.', 'I told the healing steps from paragraph 5.'], 'Reread paragraph 5.', 'The doctor sets the bone and adds a cast; new bone grows across the crack.'],
            ],
        },
    ];

    LA.register({
        course: 'reading',
        id: 3,
        goals: [
            'Use <b>context clues</b> — definition, antonym, example and general-sense clues — to work out a new word.',
            'Test a meaning with the <b>substitution trick</b>: put your meaning in place of the word.',
            'Use <b>prefixes</b> (un-, re-, pre-, mis-, dis-, in-, non-…) and <b>suffixes</b> (-ful, -less, -able, -er, -ness, -ly) to figure out meanings.',
            'Use <b>Greek and Latin roots</b> (vis, aud, dict, port, tele, graph…) and choose the right meaning of a <b>multiple-meaning word</b>.',
        ],
        reminder: 'Stuck on a word? Read the sentences around it for a clue (or, but, such as). Split the word into prefix + base/root + suffix. Then put your meaning in the sentence — does it make sense?',
        tutorial: [
            {
                h: 'Be a word detective',
                html: `<p>Every reader meets words they don’t know. Good readers don’t skip them and don’t give up. They act like
                    <b>detectives</b> and use two kinds of evidence:</p>
                    <div class="la-cols"><div><h4>🔍 Clues around the word</h4>The other words in the sentence, and the sentences before
                    and after, often explain the word. These are <b>context clues</b>.</div>
                    <div><h4>🧩 Clues inside the word</h4>Many long words are built from smaller parts — <b>prefix + root + suffix</b> —
                    and each part has a meaning.</div></div>
                    <div class="la-key">Use both kinds of evidence, then <b>test</b> your guess: put your meaning in place of the word and
                    reread. If the sentence still makes sense, you’ve cracked the case.</div>`,
            },
            {
                h: 'Four kinds of context clues',
                html: `<table><tr><th>Clue</th><th>Signal words</th><th>Example</th></tr>
                    <tr><td><b>Definition or synonym</b> — the meaning is right there</td><td><i>or, which means, that is, in other words,</i> commas, dashes</td><td>The <b>summit</b>, <span class="hl1">the very top of the mountain</span>, was covered in snow.</td></tr>
                    <tr><td><b>Antonym or contrast</b> — an opposite is given</td><td><i>but, unlike, however, instead of, while, rather than</i></td><td><span class="hl2">Unlike</span> his <b>timid</b> sister, Leo raced right up to the stage.</td></tr>
                    <tr><td><b>Examples</b> — a list shows what it means</td><td><i>such as, like, for example, including</i></td><td><b>Reptiles</b>, <span class="hl3">such as snakes, lizards, and turtles</span>, have scaly skin.</td></tr>
                    <tr><td><b>General sense</b> — the whole situation hints at it</td><td>no special words; picture the scene</td><td>The runners were so <b>parched</b> that <span class="hl4">they gulped down whole bottles of water</span>.</td></tr></table>
                    <div class="la-tip">Look <b>before</b> and <b>after</b> the word — sometimes the clue is in the next sentence.</div>`,
            },
            {
                h: 'Contrast clues: flip the meaning',
                html: `<p>With a contrast clue, the sentence tells you what the word is <b>not</b>. Find the opposite, then flip it.</p>
                    <div class="la-model">Kayla is usually <b>talkative</b>, <span class="hl2">but</span> today she hardly said a word.</div>
                    <p><i>But</i> tells you today is different. Today she hardly talked, so usually she talks <b>a lot</b>.</p>
                    <div class="la-warn"><b>Common mistake:</b> choosing the opposite by accident. Test answers often include the
                    contrast word’s meaning (“quiet and shy”) as a trap. When you see <i>but</i> or <i>unlike</i>, the word means the
                    <b>opposite</b> of the clue.</div>`,
            },
            {
                h: 'The substitution trick',
                html: `<ol><li>Make a guess from the clues.</li>
                    <li>Read the sentence again with your guess <b>in place of</b> the word.</li>
                    <li>Does it make sense? Keep it. Does it sound wrong? Try another meaning.</li></ol>
                    <div class="la-model">The trail was <b>treacherous</b>; loose rocks and a steep drop made every step risky.<br>
                    Try “pretty”: <i>The trail was pretty; loose rocks… made every step risky.</i> ✘ doesn’t fit.<br>
                    Try “dangerous”: <i>The trail was dangerous; loose rocks… made every step risky.</i> ✔ fits!</div>
                    <div class="la-warn"><b>Watch out</b> for a choice that is a real meaning of the word, or true somewhere else in the
                    passage, but does not fit <b>this</b> sentence. Always test it in the sentence.</div>
                    <div class="la-tip">Figure out the <b>part of speech</b> first. A word after <i>a, an, the</i> is usually a noun (a
                    thing); a word after <i>was, felt, looked</i> is often an adjective (a describing word). Your meaning should be the same
                    kind of word.</div>`,
            },
            {
                h: 'Prefixes and suffixes',
                html: `<p>A <b>prefix</b> goes at the start of a word; a <b>suffix</b> goes at the end. Each changes the meaning of the base word.</p>
                    <table><tr><th>Prefix</th><th>Means</th><th>Examples</th></tr>
                    <tr><td>un-, in-, im-, non-, dis-</td><td>not (dis- also: the opposite of)</td><td>unkind, incorrect, impossible, nonstop, dishonest</td></tr>
                    <tr><td>re-</td><td>again, back</td><td>reread, rewind</td></tr>
                    <tr><td>pre-</td><td>before</td><td>preheat, preview</td></tr>
                    <tr><td>mis-</td><td>wrongly, badly</td><td>misspell, misread</td></tr>
                    <tr><td>over-</td><td>too much</td><td>overeat, oversleep</td></tr>
                    <tr><td>sub-</td><td>under, below</td><td>submarine, subzero</td></tr>
                    <tr><td>bi- / tri-</td><td>two / three</td><td>bicycle / tricycle</td></tr></table>
                    <table><tr><th>Suffix</th><th>Means</th><th>Examples</th></tr>
                    <tr><td>-ful</td><td>full of</td><td>joyful, careful</td></tr>
                    <tr><td>-less</td><td>without</td><td>fearless, endless</td></tr>
                    <tr><td>-able / -ible</td><td>able to be</td><td>washable, visible</td></tr>
                    <tr><td>-er / -or</td><td>a person who</td><td>teacher, sailor</td></tr>
                    <tr><td>-ness</td><td>the state of being</td><td>kindness, darkness</td></tr>
                    <tr><td>-ly</td><td>in a ___ way</td><td>quickly, bravely</td></tr></table>
                    <div class="la-rule">Meaning of the word = prefix meaning + base word + suffix meaning (un + break + able = not able to be broken)</div>
                    <div class="la-warn"><b>Fake prefixes:</b> not every word that starts with <i>un, re, mis, dis</i> or <i>pre</i> has a
                    prefix. Cover the “prefix.” If what’s left is not a real word that fits the meaning, it’s not a prefix:
                    <i>uncle</i> (cle?), <i>ready</i> (ady?), <i>dish</i> (h?), <i>pretty</i> (tty?).</div>`,
            },
            {
                h: 'Greek and Latin roots',
                html: `<p>A <b>root</b> is the main part of a word, often from Greek or Latin. A root may not be a word by itself, but it
                    carries meaning into whole families of words.</p>
                    <table><tr><th>Root</th><th>Means</th><th>Word family</th></tr>
                    <tr><td>vis / vid</td><td>see</td><td>visible, vision, video</td></tr>
                    <tr><td>aud</td><td>hear</td><td>audience, audible, audio</td></tr>
                    <tr><td>dict</td><td>say</td><td>predict, dictionary</td></tr>
                    <tr><td>port</td><td>carry</td><td>portable, transport</td></tr>
                    <tr><td>rupt</td><td>break</td><td>erupt, interrupt</td></tr>
                    <tr><td>scrib / script, graph</td><td>write</td><td>describe, autograph</td></tr>
                    <tr><td>tele</td><td>far</td><td>telephone, telescope</td></tr>
                    <tr><td>struct</td><td>build</td><td>construct, structure</td></tr>
                    <tr><td>tract</td><td>pull</td><td>tractor, attract</td></tr>
                    <tr><td>bio / geo / therm / aqua</td><td>life / earth / heat / water</td><td>biology, geography, thermometer, aquarium</td></tr></table>
                    <div class="la-tip"><b>Family trick:</b> when you meet a new word, think of a word you already know with the same root.
                    <i>Spectator</i>? You know <i>inspect</i> (look closely), so a spectator is someone who <b>looks</b> — who watches.</div>`,
            },
            {
                h: 'Multiple-meaning words',
                html: `<p>Some words are spelled the same but have different meanings. Only the <b>context</b> tells you which meaning is used.</p>
                    <table><tr><th>Word</th><th>Meaning 1</th><th>Meaning 2</th></tr>
                    <tr><td>bat</td><td>Jada swung the <b>bat</b>. (a stick for hitting a ball)</td><td>A <b>bat</b> flew past the light. (a flying animal)</td></tr>
                    <tr><td>bark</td><td>The dog’s <b>bark</b> was loud. (a dog’s sound)</td><td>The tree’s <b>bark</b> was rough. (a tree’s covering)</td></tr>
                    <tr><td>bank</td><td>Dad went to the <b>bank</b>. (a place for money)</td><td>We sat on the river <b>bank</b>. (land by a river)</td></tr></table>
                    <div class="la-tip">Look for the other words in the sentence: <i>swung, hit, ball</i> point to a baseball bat; <i>flew,
                    night</i> point to the animal.</div>`,
            },
            {
                h: 'Putting it together: the word-detective steps',
                html: `<ol><li><b>Stop</b> at the word. Read the whole sentence, and the ones before and after.</li>
                    <li><b>Look for signal words</b>: <i>or</i> (definition), <i>but / unlike</i> (contrast), <i>such as / like</i> (examples).</li>
                    <li><b>Look inside the word</b>: Is there a prefix, root or suffix you know?</li>
                    <li><b>Guess</b> a meaning.</li>
                    <li><b>Substitute</b>: reread with your meaning. Does it make sense?</li>
                    <li>Still stuck? Check a <b>glossary</b> or <b>dictionary</b> — and use the meaning that fits your sentence.</li></ol>
                    <div class="la-key">Remember: <b>Around, Inside, Test.</b> Look around the word, look inside the word, then test your meaning.</div>`,
            },
        ],
        summary: [
            { topic: 'Context clues', points: ['Definition/synonym: or, which means, commas, dashes', 'Antonym/contrast: but, unlike, however → flip it', 'Examples: such as, like, for example', 'General sense: picture the whole situation'] },
            { topic: 'Test it', points: ['Put your meaning in place of the word', 'It must make sense in THIS sentence'] },
            { topic: 'Word parts', points: ['un-/in-/dis-/non- = not, re- = again, pre- = before, mis- = wrongly', '-ful = full of, -less = without, -able = able to be, -er/-or = person who', 'Fake prefixes: uncle, ready, dish'] },
            { topic: 'Roots & multiple meanings', points: ['vis = see, aud = hear, dict = say, port = carry, tele = far', 'Same spelling, different meanings — context decides'] },
        ],
        examples: [
            {
                title: 'A definition clue', q: 'The ship’s <b>cargo</b>, the goods it carried, included bananas and coffee. What does <b>cargo</b> mean?',
                steps: ['Look right after the word: there is a phrase between commas.', '“The goods it carried” tells the meaning — a definition clue.', 'Test it: “The ship’s goods it carried included bananas and coffee.” ✔'],
                answer: '<b>cargo</b> = the goods a ship or truck carries',
            },
            {
                title: 'A contrast clue', q: 'Unlike his <b>timid</b> sister, Leo raced right up to the stage to sing. What does <b>timid</b> mean?',
                steps: ['The signal word <i>Unlike</i> means the sister is the opposite of Leo.', 'Leo is bold — he raced right up to sing.', 'Flip it: the sister is the opposite of bold, so <i>timid</i> means shy and easily scared.'],
                answer: '<b>timid</b> = shy, easily scared',
            },
            {
                title: 'An example clue', q: 'We packed <b>provisions</b> like bread, cheese, apples, and water for the long hike. What are <b>provisions</b>?',
                steps: ['The signal word <i>like</i> introduces examples.', 'Bread, cheese, apples and water are all food and drink for a trip.', 'So provisions are food and supplies for a trip.'],
                answer: '<b>provisions</b> = food and supplies',
            },
            {
                title: 'Prefix + base + suffix', q: 'What does <b>unbreakable</b> mean?',
                steps: ['Split it: <b>un</b> + <b>break</b> + <b>able</b>.', 'un- = not; break = break; -able = able to be.', 'Put it together: not able to be broken.'],
                answer: 'not able to be broken',
            },
            {
                title: 'Use a root', q: 'The root <b>port</b> means “carry.” What is a <b>portable</b> music player?',
                steps: ['port = carry; -able = able to be.', 'Portable = able to be carried.', 'A portable music player is one you can carry around with you.'],
                answer: 'one that is easy to carry',
            },
            {
                title: 'Which meaning?', q: 'Which meaning of <b>bank</b> is used? “We sat on the grassy <b>bank</b> and watched the river flow.”',
                steps: ['bank can mean (1) a place to keep money or (2) the land along a river.', 'Clue words: <i>grassy</i>, <i>river</i>.', 'You can’t sit on a grassy money building and watch a river, so it is meaning 2.'],
                answer: 'the land along the side of a river',
            },
            {
                title: 'Real prefix or not?', q: 'Is <b>re-</b> a prefix meaning “again” in <b>refill</b>? In <b>ready</b>?',
                steps: ['Cover the letters re: refill → <i>fill</i>, a real word. Refill = fill again ✔.', 'ready → <i>ady</i>, not a word. Ready does not mean “ady again” ✘.'],
                answer: '<b>refill</b> has the prefix re-; <b>ready</b> does not.',
            },
        ],
        practice: [
            {
                id: 'prefix-meaning', name: 'What does the prefix mean?', level: 1,
                directions: 'Use what you know about prefixes. Circle the letter of the best answer.',
                gen(rng) {
                    const x = rng.pick(PREFIX_ITEMS);
                    if (VERB_PREFIX[x.p] && x.w !== 'preschool' && rng.bool(0.5)) {
                        const right = `${x.b} ${VERB_PREFIX[x.p]}`;
                        const wrong = Object.keys(VERB_PREFIX).filter(k => k !== x.p).map(k => `${x.b} ${VERB_PREFIX[k]}`);
                        return {
                            q: `What does <b>${x.w}</b> mean?`,
                            ans: LA.mc(rng, right, wrong, { inline: true }),
                            hint: `Cover the prefix <b>${x.p}-</b>. What base word is left? What does ${x.p}- add to it?`,
                            sol: `${x.p}- means “${x.m}”: ${x.p} + ${x.b} = ${x.b} ${VERB_PREFIX[x.p]}.`,
                            topic: 'word-' + x.w,
                        };
                    }
                    const [mine, others] = prefixMeanings(x.p);
                    return {
                        q: `What does the prefix <b>${x.p}-</b> mean in <b>${x.w}</b>?`,
                        ans: LA.mc(rng, mine, rng.sample(others, 3)),
                        hint: `Cover ${x.p}- and read the base word, <i>${x.b}</i>. How does ${x.w} change its meaning?`,
                        sol: `${x.p}- means “${mine}.” ${LA.cap(x.w)} = ${x.p} + ${x.b}.`,
                        topic: 'word-' + x.w,
                    };
                },
            },
            {
                id: 'suffix-meaning', name: 'What does the suffix mean?', level: 1,
                directions: 'Use what you know about suffixes. Circle the letter of the best answer.',
                gen(rng) {
                    const x = rng.pick(SUFFIX_ITEMS);
                    if ((x.s === 'ful' || x.s === 'less') && rng.bool(0.5)) {
                        const right = suffixMean(x);
                        const wrong = [x.s === 'ful' ? `without ${x.b}` : `full of ${x.b}`, `${x.b} again`, `a person who has ${x.b}`];
                        return {
                            q: `What does <b>${x.w}</b> mean?`,
                            ans: LA.mc(rng, right, wrong),
                            hint: `Find the base word (${x.b}) and the suffix. Does -ful or -less mean “full of” or “without”?`,
                            sol: `-${x.s} means “${x.m},” so ${x.w} means ${right}.`,
                            topic: 'word-' + x.w,
                        };
                    }
                    const all = ['full of', 'without', 'able to be', 'a person who', 'the state of being', 'in a ___ way'];
                    return {
                        q: `What does the suffix <b>-${x.s}</b> mean in <b>${x.w}</b>?`,
                        ans: LA.mc(rng, x.m, rng.sample(all.filter(m => m !== x.m), 3)),
                        hint: `Cover the suffix and read the base word, <i>${x.b}</i>. What does adding -${x.s} do?`,
                        sol: `-${x.s} means “${x.m}”: ${x.w} means ${suffixMean(x)}.`,
                        topic: 'word-' + x.w,
                    };
                },
            },
            {
                id: 'clue-type', name: 'What kind of clue?', level: 1,
                directions: 'Read the sentence. What kind of context clue helps you understand the word in bold? Circle the letter.',
                gen(rng) {
                    const c = rng.pick(CONTEXT);
                    return {
                        q: bold(c.s, c.w),
                        ans: LA.mc(null, CLUE_NAMES[c.type], CLUE_ORDER, { keepOrder: true }),
                        hint: 'Look for signal words: or / which means (definition), but / unlike (contrast), such as / like (examples). No signal words? Use the general sense.',
                        sol: `The clue is “${c.clue}.” ${CLUE_SIGNAL[c.type].replace('Look for', 'Signals to look for:')} <b>${c.w}</b> means ${c.m}.`,
                        topic: c.topic,
                    };
                },
            },
            {
                id: 'context-meaning', name: 'Use context clues', level: 2,
                directions: 'Use context clues to figure out the meaning of the word in bold. Circle the letter.',
                gen(rng) {
                    const c = rng.pick(CONTEXT);
                    return {
                        q: `${bold(c.s, c.w)}<br>What does <b>${c.w.toLowerCase()}</b> mean?`,
                        ans: LA.mc(rng, c.m, c.wrong),
                        hint: CLUE_SIGNAL[c.type],
                        sol: `Clue: “${c.clue}.” ${c.type === 'ant' ? 'The signal word shows a contrast, so the word means the opposite of the clue: ' : ''}<b>${c.w.toLowerCase()}</b> means ${c.m}. Test it in the sentence — it makes sense.`,
                        topic: c.topic,
                    };
                },
            },
            {
                id: 'build-word', name: 'Build the word', level: 2,
                directions: 'Add a prefix or a suffix to the base word to make a new word with the meaning given. Write the new word.',
                gen(rng) {
                    const x = rng.pick(BUILD);
                    return {
                        q: `<b>${x.b}</b> → a word that means “${x.mean}”`,
                        ans: LA.text(x.w),
                        hint: x.kind === 'prefix' ? 'Which prefix has this meaning? Prefixes go at the beginning. (un-, re-, pre-, mis-, dis-, in-, im-, over-)' : 'Which suffix has this meaning? Suffixes go at the end. (-ful, -less, -able, -er, -ness, -ly)',
                        sol: x.how,
                        topic: 'word-' + x.w,
                    };
                },
            },
            {
                id: 'root-meaning', name: 'Greek and Latin roots', level: 2,
                directions: 'Use the meaning of the root to answer. Circle the letter.',
                gen(rng) {
                    const x = rng.pick(ROOT_ITEMS);
                    if (rng.bool(0.4)) {
                        const fam = ROOTS.find(r => r[0] === x.r)[2].map(w => w[0]);
                        const others = [...new Set(ROOTS.filter(r => !sameCluster(r[0], x.r)).map(r => r[1]))];
                        return {
                            q: `The words <i>${fam.join(', ')}</i> share the root <b>${x.r}</b>. What does <b>${x.r}</b> most likely mean?`,
                            ans: LA.mc(rng, x.m, rng.sample(others, 3), { inline: true }),
                            hint: 'Think about what all the words in the family have in common.',
                            sol: `<b>${x.r}</b> means “${x.m}”: ${ROOTS.find(r => r[0] === x.r)[2].slice(0, 2).map(([w, d]) => `${w} = ${d}`).join('; ')}.`,
                            topic: 'root-' + x.r,
                        };
                    }
                    const wrong = rng.sample(ROOT_ITEMS.filter(y => !sameCluster(y.r, x.r) && y.w !== x.w), 3).map(y => y.d);
                    return {
                        q: `The root <b>${x.r}</b> means “${x.m}.” What does <b>${x.w}</b> most likely mean?`,
                        ans: LA.mc(rng, x.d, wrong),
                        hint: `Which choice has something to do with “${x.m}”?`,
                        sol: `${LA.cap(x.w)} contains ${x.r} (“${x.m}”), so it means ${x.d}.`,
                        topic: 'root-' + x.r,
                    };
                },
            },
            {
                id: 'multi-meaning', name: 'Which meaning?', level: 2,
                directions: 'The word in bold has more than one meaning. Circle the letter of the meaning used in the sentence.',
                gen(rng) {
                    const x = rng.pick(MULTI_ITEMS);
                    return {
                        q: bold(x.s, x.s.includes(`**${x.w}**`) ? x.w : LA.cap(x.w)),
                        ans: LA.mc(null, x.ms[x.k], x.ms, { keepOrder: true }),
                        hint: 'Look at the other words in the sentence. Which meaning fits with them?',
                        sol: `In this sentence <b>${x.w}</b> means “${x.ms[x.k]}.” Try the other meaning in the sentence — it does not make sense.`,
                        topic: 'multi-' + x.w,
                    };
                },
            },
            {
                id: 'story', name: 'Read a story: challenge words', level: 2, passage: true,
                directions: 'Read the story. Use context clues and word parts to figure out the words in bold. Then answer the questions.',
                gen: passageGen(STORIES),
            },
            {
                id: 'real-prefix', name: 'Real prefix or fake?', level: 3,
                directions: 'Not every word that starts with these letters has a prefix. Cover the letters and check whether a real base word is left. Circle the letter.',
                gen(rng) {
                    const x = rng.pick(RF_ITEMS);
                    if (x.real) {
                        const wrong = rng.sample(x.fake, Math.min(2, x.fake.length));
                        return {
                            q: `In which word is <b>${x.p}-</b> a prefix that means “${x.m}”?`,
                            ans: LA.mc(rng, x.w, wrong, { inline: true }),
                            hint: `Cover the letters “${x.p}” in each word. Is a real base word left, and does the meaning fit?`,
                            sol: `<b>${x.w}</b> = ${x.p} + ${x.w.slice(x.p.length)} (${x.m}). In ${wrong.map(w => `<i>${w}</i>`).join(' and ')}, the letters ${x.p} are just part of the word.`,
                            topic: 'word-' + x.w,
                        };
                    }
                    const wrong = rng.sample(x.real_list, 2);
                    return {
                        q: `In which word are the letters <b>${x.p}</b> NOT a prefix?`,
                        ans: LA.mc(rng, x.w, wrong, { inline: true }),
                        hint: `Cover the letters “${x.p}.” Which word does not leave a real base word?`,
                        sol: `Cover ${x.p} in <b>${x.w}</b> and you get “${x.w.slice(x.p.length)},” which is not the base word of ${x.w}. In ${wrong.map(w => `<i>${w}</i>`).join(' and ')}, ${x.p}- is a real prefix meaning “${x.m}.”`,
                    };
                },
            },
            {
                id: 'explain-word', name: 'Explain the word', level: 3,
                directions: 'Write what the word in bold means in your own words. Then copy the clue words that helped you.',
                gen(rng) {
                    const c = rng.pick(CONTEXT);
                    return {
                        q: bold(c.s, c.w),
                        ans: LA.open(`<b>${c.w.toLowerCase()}</b> means ${c.m}. Clue words: “${c.clue}.”`, ['My meaning fits when I put it in the sentence.', 'I copied the clue words from the sentence.'], { lines: 2 }),
                        hint: CLUE_SIGNAL[c.type],
                        sol: `${LA.cap(c.w.toLowerCase())} means ${c.m}. The clue is “${c.clue}.”`,
                        topic: c.topic,
                    };
                },
            },
            {
                id: 'article', name: 'Read an article: challenge words', level: 3, passage: true,
                directions: 'Read the article. Use context clues and word parts to figure out the words in bold. Then answer the questions.',
                gen: passageGen(ARTICLES),
            },
        ],
        assignment: [['prefix-meaning', 5], ['suffix-meaning', 4], ['clue-type', 4], ['context-meaning', 4], ['build-word', 4], ['root-meaning', 4], ['multi-meaning', 4], ['story', 1], ['real-prefix', 3], ['explain-word', 2], ['article', 1]],
    });
})();
