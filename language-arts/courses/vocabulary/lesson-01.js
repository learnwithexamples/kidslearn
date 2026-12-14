/* Vocabulary · Step 1 · Clue Hunter: Seven Kinds of Context Clues
 *
 * Course style for the Vocabulary course: every taught word carries a child-friendly meaning and
 * a natural sentence; banks are arrays of plain objects built with small helpers; every item is
 * tagged topic 'w-<word>' so one word never appears twice on a sheet; wrong choices come from the
 * mistakes children really make (the flip trap, one example for the group, a look-alike word,
 * a meaning that fits the topic but not the sentence).
 */
(function () {
    'use strict';

    // ── The seven clue types ────────────────────────────────────────────
    const T = {
        D: {
            name: 'Definition', hl: 'hl1',
            tells: 'The writer simply tells you the meaning.',
            sig: '<i>is, means, is called, refers to, that is, in other words</i>; commas, dashes or parentheses that hug a meaning',
            hint: 'Look right next to the word: is there a signal like <i>means</i>, <i>is called</i> or <i>that is</i>, or punctuation that hugs a meaning?',
        },
        S: {
            name: 'Synonym', hl: 'hl1',
            tells: 'A word you know with the same meaning sits close by.',
            sig: '<i>or, also, too, as well, another word for</i>',
            hint: 'Is there a word you already know nearby that could mean the same thing? Look for <i>or</i>, <i>too</i>, <i>as well</i>.',
        },
        A: {
            name: 'Antonym (contrast)', hl: 'hl2',
            tells: 'The sentence gives the opposite — flip it.',
            sig: '<i>but, however, unlike, although, though, while, whereas, yet, instead of, rather than, on the other hand</i>',
            hint: 'Find the contrast word (<i>but, unlike, however…</i>). What is the opposite idea? Now flip it.',
        },
        E: {
            name: 'Example', hl: 'hl3',
            tells: 'Examples show what the word covers.',
            sig: '<i>such as, like, for example, for instance, including, include</i>',
            hint: 'Find the examples. What do ALL of them have in common?',
        },
        X: {
            name: 'Explanation', hl: 'hl3',
            tells: 'The writer stops to explain with details — often in the next sentence.',
            sig: 'often no signal word; the next sentence (or the words after a colon) describes what it is, does or is like',
            hint: 'Read the sentence after the word. What details does it give about the word?',
        },
        C: {
            name: 'Cause and effect', hl: 'hl4',
            tells: 'The word is the reason for something, or what happened because of something.',
            sig: '<i>because, since, so, so … that, as a result, therefore</i>',
            hint: 'Find <i>because</i>, <i>so</i> or <i>as a result</i>. What caused what? What kind of word would make that happen?',
        },
        G: {
            name: 'General (add up the details)', hl: 'hl4',
            tells: 'No signal word: add up who, where and what happens.',
            sig: 'no signal word — picture the whole scene',
            hint: 'No signal word here. Picture the scene: what is happening, and what would make sense?',
        },
    };
    const TYPE_ORDER = ['D', 'S', 'A', 'E', 'X', 'C', 'G'];
    const TYPE_CHOICES = TYPE_ORDER.map(k => T[k].name);

    // ── Word bank: one entry per clue sentence ──────────────────────────
    // t type · w the word as it appears in the sentence · m child-friendly meaning (fits the sentence) ·
    // s sentence(s) with **w** · wrong: three wrong meanings from real mistakes (the first is the main trap) ·
    // o.ev the evidence words · o.sig the signal word(s) as written (with o.alt = other accepted spellings) ·
    // o.weak: sentences that use the word with almost no clue · o.grp (examples only): [question, right, wrong, wrong, wrong] ·
    // o.base: dictionary form, when w is not.
    const E = (t, w, m, s, wrong, o = {}) => ({ t, w, m, s, wrong, ...o, base: (o.base || w).toLowerCase() });

    const BANK = [
        // ── Definition ──
        E('D', 'glimpse', 'a very quick look', 'I caught only a **glimpse** of the deer — one short, quick look — before it leaped into the trees.', ['a long, careful study', 'a loud noise', 'a small photograph'], { ev: 'one short, quick look', weak: ['I got a glimpse of the deer.', 'Everyone wanted a glimpse.'] }),
        E('D', 'dawdle', 'move slowly and waste time', 'When you **dawdle**, which means you move slowly and waste time, you can miss the bus.', ['run as fast as you can', 'forget your lunch', 'talk too loudly'], { ev: 'move slowly and waste time', sig: 'which means', weak: ['Please don’t dawdle.'] }),
        E('D', 'hollow', 'empty inside', 'An owl nested in a **hollow** log (a log with an empty space inside it).', ['very heavy', 'rotten and smelly', 'covered with moss'], { ev: 'a log with an empty space inside it', weak: ['We found a hollow log.', 'The log was hollow.'] }),
        E('D', 'migrate', 'move to a different place when the seasons change', 'Some birds **migrate**, that is, they move to a different place when the seasons change.', ['build nests in tall trees', 'stay in one place all year', 'sing loudly in the morning'], { ev: 'they move to a different place when the seasons change', sig: 'that is', weak: ['Some birds migrate.'] }),
        E('D', 'prohibit', 'forbid; do not allow', 'The signs at the pool **prohibit** running; in other words, running is not allowed there.', ['encourage', 'teach about', 'keep track of'], { ev: 'running is not allowed there', sig: 'in other words', weak: ['The signs at the pool prohibit running.'] }),
        E('D', 'vacant', 'empty and not being used', 'A **vacant** room is a room that is empty and not being used.', ['full of guests', 'very messy', 'brightly painted'], { ev: 'empty and not being used', sig: 'is', weak: ['The room was vacant.', 'We walked past a vacant room.'] }),
        E('D', 'unanimous', 'agreed on by everyone', 'The vote was **unanimous**, meaning that every single person agreed.', ['very close', 'agreed on by only half', 'kept secret'], { ev: 'every single person agreed', sig: 'meaning', weak: ['The vote was unanimous.'] }),
        E('D', 'predator', 'an animal that hunts other animals for food', 'A **predator** is an animal that hunts other animals for food.', ['an animal that eats only plants', 'a baby animal', 'an animal that sleeps all winter'], { ev: 'an animal that hunts other animals for food', sig: 'is', weak: ['We read about a predator.', 'The predator moved through the grass.'] }),
        E('D', 'drought', 'a long time with little or no rain', 'The farmers worried about the **drought**, a long time with little or no rain.', ['a sudden flood', 'a cold winter storm', 'an insect that eats crops'], { ev: 'a long time with little or no rain', weak: ['The farmers worried about the drought.'] }),
        E('D', 'candid', 'honest and direct', 'Please be **candid** — tell me honestly and directly what you think of my story.', ['kind and gentle', 'quick and short', 'quiet and shy'], { ev: 'tell me honestly and directly', weak: ['Please be candid.'] }),
        E('D', 'accumulate', 'pile up little by little', 'Snow began to **accumulate** (pile up little by little) on the porch steps.', ['melt away', 'blow around', 'sparkle in the sun'], { ev: 'pile up little by little', weak: ['Snow began to accumulate.'] }),
        E('D', 'obsolete', 'no longer used because something newer took its place', 'A machine that nobody uses anymore because something newer replaced it is called **obsolete**.', ['brand-new and costly', 'broken into pieces', 'too heavy to lift'], { ev: 'nobody uses anymore because something newer replaced it', sig: 'is called', weak: ['That machine is obsolete.'] }),
        E('D', 'abandon', 'leave behind for good', 'The crew had to **abandon** the sinking ship, which means they had to leave it behind for good.', ['fix', 'steer to shore', 'search'], { ev: 'leave it behind for good', sig: 'which means', weak: ['The crew had to abandon the ship.'] }),
        E('D', 'plausible', 'seeming likely to be true', 'Her excuse was **plausible** — it sounded as if it could really be true.', ['silly and made-up', 'very long', 'said in a loud voice'], { ev: 'it sounded as if it could really be true', weak: ['Her excuse was plausible.'] }),
        E('D', 'glossary', 'a list of words and their meanings at the back of a book', 'Look up hard words in the **glossary**, the list of words and meanings at the back of the book.', ['the first page of a book', 'a picture with labels', 'the person who wrote the book'], { ev: 'the list of words and meanings at the back of the book', weak: ['Look in the glossary.'] }),
        E('D', 'compete', 'try to win against others', 'In the spelling bee, twenty students will **compete** — each one will try to beat the others and win.', ['help one another', 'sit and watch', 'practice alone'], { ev: 'each one will try to beat the others and win', weak: ['Twenty students will compete.'] }),
        E('D', 'deceive', 'trick someone into believing something false', 'The fox tried to **deceive** the crow, which means he tried to trick her into believing something false.', ['make friends with', 'sing a song to', 'chase away'], { ev: 'trick her into believing something false', sig: 'which means', weak: ['The fox tried to deceive the crow.'] }),
        E('D', 'nomad', 'a person who moves from place to place with no single home', 'A **nomad** is a person who moves from place to place with no single home.', ['a person who builds houses', 'the ruler of a large country', 'a person who lives on a farm'], { ev: 'a person who moves from place to place', sig: 'is', weak: ['The man was a nomad.'] }),
        E('D', 'essential', 'absolutely necessary', 'Water is **essential** — absolutely necessary — for every living thing.', ['a little bit useful', 'harmful', 'hard to find'], { ev: 'absolutely necessary', weak: ['Water is essential.'] }),
        E('D', 'inevitable', 'certain to happen', 'With dark clouds piling up overhead, rain was **inevitable**; in other words, nothing could stop it from coming.', ['very unlikely', 'light and gentle', 'over quickly'], { ev: 'nothing could stop it from coming', sig: 'in other words' }),
        E('D', 'planetarium', 'a theater where pictures of stars and planets are shown on a domed ceiling', 'For the field trip, we visited the **planetarium**. A planetarium is a theater where pictures of the stars and planets are shown on a domed ceiling.', ['a place where astronauts train', 'a telescope on a mountain', 'a museum of rocks'], { ev: 'A planetarium is a theater where pictures of the stars and planets are shown', sig: 'is', two: true }),

        // ── Synonym ──
        E('S', 'enormous', 'extremely large', 'An **enormous**, or huge, wave crashed over the rocks.', ['freezing cold', 'very loud', 'tiny'], { ev: 'huge', sig: 'or', weak: ['An enormous wave crashed over the rocks.'] }),
        E('S', 'mend', 'fix; repair', 'Dad will **mend**, or fix, the torn sleeve tonight.', ['fold', 'throw away', 'wash'], { ev: 'fix', sig: 'or', weak: ['Dad will mend the sleeve.'] }),
        E('S', 'grateful', 'thankful', 'We were **grateful** for the neighbors’ help, and Grandma was thankful too.', ['angry', 'surprised', 'tired'], { ev: 'thankful', sig: 'too', weak: ['We were grateful.'] }),
        E('S', 'collide', 'crash into each other', 'If nobody steers, the two carts will **collide**, or crash, at the bottom of the hill.', ['stop', 'race', 'turn around'], { ev: 'crash', sig: 'or', weak: ['The two carts will collide.'] }),
        E('S', 'observe', 'watch carefully', 'Scientists **observe**, or watch, the ants to learn how they carry food.', ['feed', 'count', 'catch'], { ev: 'watch', sig: 'or', weak: ['Scientists observe the ants.'] }),
        E('S', 'apprehensive', 'worried; nervous', 'Lena felt **apprehensive** about her first day at a new school, and her little brother was nervous as well.', ['excited and happy', 'sleepy', 'proud'], { ev: 'nervous', sig: 'as well', weak: ['Lena felt apprehensive.'] }),
        E('S', 'weary', 'very tired', 'After the long climb, the hikers were **weary**. Their guide was tired, too.', ['hungry', 'excited', 'lost'], { ev: 'tired', sig: 'too', two: true, weak: ['The hikers were weary.'] }),
        E('S', 'rapid', 'very fast', 'Cheetahs make **rapid**, or fast, turns when they chase their prey.', ['slow and careful', 'noisy', 'wide'], { ev: 'fast', sig: 'or', weak: ['Cheetahs make rapid turns.'] }),
        E('S', 'halt', 'stop', 'The crossing guard held up her sign to make the cars **halt**, or stop.', ['speed up', 'honk', 'turn around'], { ev: 'stop', sig: 'or', weak: ['The cars had to halt.'] }),
        E('S', 'vanish', 'disappear', 'The magician made the coin **vanish**, or disappear, right before our eyes.', ['spin', 'grow bigger', 'change color'], { ev: 'disappear', sig: 'or', weak: ['The magician made the coin vanish.'] }),
        E('S', 'elated', 'extremely happy', 'Kai was **elated** when he won the race; another word for how he felt is overjoyed.', ['worn out', 'nervous', 'disappointed'], { ev: 'overjoyed', sig: 'another word for', weak: ['Kai was elated.'] }),
        E('S', 'ally', 'a partner who helps you', 'In the story, the little mouse became the lion’s **ally**, or partner.', ['enemy', 'pet', 'teacher'], { ev: 'partner', sig: 'or' }),
        E('S', 'odor', 'a smell', 'A strange **odor**, or smell, came from the back of the fridge.', ['sound', 'color', 'stain'], { ev: 'smell', sig: 'or', weak: ['A strange odor came from the fridge.'] }),
        E('S', 'tranquil', 'calm and peaceful', 'The lake was **tranquil** at sunrise, and the woods around it were calm and still as well.', ['crowded and noisy', 'icy cold', 'deep and dark'], { ev: 'calm and still', sig: 'as well', weak: ['The lake was tranquil.'] }),
        E('S', 'dwell', 'live; make a home', 'Polar bears **dwell**, or live, near the Arctic Ocean.', ['hunt', 'swim', 'sleep'], { ev: 'live', sig: 'or' }),
        E('S', 'assist', 'help', 'Will you **assist** me, or help me, with these heavy boxes?', ['watch', 'follow', 'pay'], { ev: 'help me', sig: 'or', weak: ['Will you assist me?'] }),
        E('S', 'fatigue', 'great tiredness', 'Long drives can cause **fatigue**; another word for it is tiredness.', ['hunger', 'boredom', 'car sickness'], { ev: 'tiredness', sig: 'another word for' }),
        E('S', 'moist', 'slightly wet', 'Keep the soil **moist**, or damp, so the seeds can sprout.', ['dry', 'packed down hard', 'warm'], { ev: 'damp', sig: 'or', weak: ['Keep the soil moist.'] }),
        E('S', 'purchase', 'buy', 'Mom will **purchase**, or buy, the tickets online.', ['print', 'sell', 'lose'], { ev: 'buy', sig: 'or', weak: ['Mom will purchase the tickets.'] }),
        E('S', 'peculiar', 'strange; unusual', 'Our cat has a **peculiar**, or strange, habit of sleeping in the sink.', ['clean', 'dangerous', 'cute'], { ev: 'strange', sig: 'or', weak: ['Our cat has a peculiar habit.'] }),
        E('S', 'ferocious', 'fierce and wild', 'The tiger cub looked **ferocious**. Its mother looked fierce, too, and she growled at our jeep.', ['gentle', 'sleepy', 'striped'], { ev: 'fierce', sig: 'too', two: true }),

        // ── Antonym (contrast) ──
        E('A', 'brisk', 'quick and full of energy', 'We set off at a **brisk** pace, but by noon we were dragging our feet.', ['slow and tired', 'careful and quiet', 'bumpy'], { ev: 'dragging our feet', sig: 'but', weak: ['We set off at a brisk pace.'] }),
        E('A', 'cautious', 'careful to stay out of danger', 'Unlike her brother, who leaps into the lake without looking, Nina is **cautious**.', ['wild and careless', 'good at diving', 'a fast swimmer'], { ev: 'leaps into the lake without looking', sig: 'unlike', weak: ['Nina is cautious.'] }),
        E('A', 'dainty', 'small and delicate', 'The giant’s boots were huge and heavy, but the fairy’s shoes were **dainty**.', ['huge and heavy', 'muddy', 'bright red'], { ev: 'huge and heavy', sig: 'but', weak: ['The fairy’s shoes were dainty.'] }),
        E('A', 'flimsy', 'thin and easily broken', 'The **flimsy** kite ripped in the first gust, but the sturdy one kept flying.', ['strong and tough', 'very colorful', 'high-flying'], { ev: 'the sturdy one kept flying', sig: 'but', weak: ['I bought a flimsy kite.'] }),
        E('A', 'gloomy', 'dark and dull', 'Yesterday was bright and sunny, but today is **gloomy**.', ['bright and sunny', 'hot', 'windy'], { ev: 'bright and sunny', sig: 'but', weak: ['Today is gloomy.'] }),
        E('A', 'spacious', 'having lots of room', 'Our old kitchen was cramped and tiny; however, the new one is **spacious**.', ['small and crowded', 'very clean', 'noisy'], { ev: 'cramped and tiny', sig: 'however', weak: ['The new kitchen is spacious.'] }),
        E('A', 'stroll', 'walk slowly and calmly', 'Instead of racing to the pier, we decided to **stroll** along the beach.', ['race', 'swim', 'dig'], { ev: 'racing', sig: 'instead of', weak: ['We decided to stroll along the beach.'] }),
        E('A', 'murmur', 'speak in a soft, low voice', 'Rather than shout, the twins **murmur** so no one else can hear.', ['yell', 'sing', 'argue'], { ev: 'shout', sig: 'rather than', weak: ['The twins murmur.'] }),
        E('A', 'barren', 'unable to grow plants', 'The valley is green and full of crops, yet the hills above it are **barren**.', ['green and full of plants', 'steep', 'snowy'], { ev: 'green and full of crops', sig: 'yet', weak: ['The hills are barren.'] }),
        E('A', 'boast', 'brag', 'Omar never talks about his trophies, but his cousin loves to **boast** about every prize.', ['stay quiet', 'worry', 'complain'], { ev: 'never talks about his trophies', sig: 'but', weak: ['His cousin loves to boast.'] }),
        E('A', 'depart', 'leave', 'Our bus does not arrive until noon, but it will **depart** again at one o’clock.', ['arrive', 'break down', 'fill up'], { ev: 'arrive', sig: 'but', weak: ['The bus will depart at one o’clock.'] }),
        E('A', 'flourish', 'grow well', 'Tomatoes **flourish** in a sunny garden, whereas they wilt and die in deep shade.', ['wilt and die', 'turn red', 'need water'], { ev: 'wilt and die', sig: 'whereas', weak: ['Tomatoes flourish here.'] }),
        E('A', 'frequent', 'happening often', 'Storms are **frequent** here, although they are rare farther south.', ['rare', 'dangerous', 'loud'], { ev: 'rare', sig: 'although', weak: ['Storms are frequent here.'] }),
        E('A', 'linger', 'stay longer than needed', 'Most guests left right after the play; a few, however, chose to **linger** and chat.', ['leave right away', 'clap', 'fall asleep'], { ev: 'Most guests left right after the play', sig: 'however', weak: ['A few guests chose to linger.'] }),
        E('A', 'rigid', 'stiff; not bending', 'A rubber hose bends easily, whereas a steel pipe is **rigid**.', ['bendy', 'rusty', 'hollow'], { ev: 'bends easily', sig: 'whereas', weak: ['The pipe is rigid.'] }),
        E('A', 'solitary', 'living alone', 'Wolves live and hunt in packs, but a tiger is **solitary**.', ['living in a group', 'very fierce', 'striped'], { ev: 'live and hunt in packs', sig: 'but' }),
        E('A', 'conspicuous', 'easy to notice', 'In his bright orange coat he was **conspicuous**, while his friend in gray blended into the crowd.', ['hard to see', 'cold', 'lost'], { ev: 'blended into the crowd', sig: 'while', weak: ['He was conspicuous.'] }),
        E('A', 'hostile', 'very unfriendly', 'The first dog wagged its tail, but the second gave a **hostile** growl.', ['friendly', 'sleepy', 'tiny'], { ev: 'wagged its tail', sig: 'but', weak: ['The dog gave a hostile growl.'] }),
        E('A', 'optimistic', 'expecting good things to happen', 'Raj always expects the worst, but Priya is **optimistic**.', ['expecting the worst', 'angry', 'shy'], { ev: 'expects the worst', sig: 'but', weak: ['Priya is optimistic.'] }),
        E('A', 'serene', 'calm and peaceful', 'The lake was **serene** at dawn, though by noon it was noisy with boats.', ['noisy and busy', 'frozen', 'muddy'], { ev: 'noisy with boats', sig: 'though' }),
        E('A', 'adequate', 'enough', 'One blanket is **adequate** in spring, although it is not enough in winter.', ['not enough', 'too heavy', 'brand-new'], { ev: 'not enough in winter', sig: 'although', weak: ['One blanket is adequate.'] }),
        E('A', 'reckless', 'careless about danger', 'Nina is careful on her bike; her brother, on the other hand, is **reckless**.', ['careful', 'a fast learner', 'kind'], { ev: 'careful', sig: 'on the other hand', weak: ['Her brother is reckless.'] }),
        E('A', 'dim', 'not bright; a little dark', 'The kitchen was bright, but the hallway was **dim**.', ['bright', 'long', 'narrow'], { ev: 'bright', sig: 'but', weak: ['The hallway was dim.'] }),
        E('A', 'scarce', 'hard to find; not enough', 'Water is plentiful in spring, but in late summer it becomes **scarce**.', ['plentiful', 'dirty', 'warm'], { ev: 'plentiful', sig: 'but', weak: ['Water becomes scarce.'] }),
        E('A', 'modest', 'not bragging about yourself', 'Unlike Jada, who brags about every goal, Tess is **modest** about her own.', ['bragging all the time', 'tall', 'a fast runner'], { ev: 'brags about every goal', sig: 'unlike', weak: ['Tess is modest.'] }),
        E('A', 'indifferent', 'not caring one way or the other', 'Maya loves soccer and Ben hates it, but I am **indifferent**.', ['loving it', 'hating it', 'very good at it'], { ev: 'loves … hates', sig: 'but' }),
        E('A', 'docile', 'calm and easy to handle', 'Most of the puppies tumbled and yelped. The smallest one, however, was **docile** and lay quietly in my lap.', ['wild and noisy', 'hungry', 'sick'], { ev: 'tumbled and yelped … lay quietly', sig: 'however', two: true }),

        // ── Example ──
        E('E', 'jagged', 'having sharp, uneven edges', 'Watch out for **jagged** things such as broken glass, torn tin cans and sharp rocks.', ['made of glass', 'shiny and smooth', 'heavy'], { ev: 'broken glass, torn tin cans and sharp rocks', sig: 'such as', grp: ['broken glass, torn tin cans and sharp rocks', 'They have sharp, uneven edges.', 'They are made of glass.', 'They are things.', 'They are found at the beach.'], weak: ['Watch out for jagged things.'] }),
        E('E', 'thrifty', 'careful with money', '**Thrifty** shoppers do things like comparing prices, using coupons and waiting for sales.', ['fond of coupons', 'very rich', 'in a big hurry'], { ev: 'comparing prices, using coupons and waiting for sales', sig: 'like', grp: ['comparing prices, using coupons and waiting for sales', 'They are ways to save money.', 'They are ways to use paper.', 'They are things people do.', 'They are ways to shop faster.'], weak: ['My aunt is a thrifty shopper.'] }),
        E('E', 'brittle', 'hard but easily snapped or broken', '**Brittle** things include dry twigs, eggshells and thin ice.', ['white', 'soft and squishy', 'cold'], { ev: 'dry twigs, eggshells and thin ice', sig: 'include', grp: ['dry twigs, eggshells and thin ice', 'They snap or crack easily.', 'They come from birds.', 'They are things in nature.', 'They are soft and squishy.'], weak: ['That thing is brittle.'] }),
        E('E', 'courteous', 'polite', 'The clerk was **courteous**; for example, she smiled, said “please” and held the door for us.', ['in a hurry', 'rude', 'funny'], { ev: 'smiled, said “please” and held the door', sig: 'for example', grp: ['smiling, saying “please” and holding the door for someone', 'They are polite things to do.', 'They are things you do with a door.', 'They are things people do.', 'They are ways to save time.'], weak: ['The clerk was courteous.'] }),
        E('E', 'amiable', 'friendly and pleasant', 'Our **amiable** neighbor does things like waving, smiling and stopping to chat with everyone.', ['nosy', 'grumpy', 'busy'], { ev: 'waving, smiling and stopping to chat', sig: 'like', grp: ['waving, smiling and stopping to chat with everyone', 'They are friendly things to do.', 'They are things you do with your hands.', 'They are things people do outside.', 'They are ways to stay quiet.'], weak: ['Our neighbor is amiable.'] }),
        E('E', 'frugal', 'careful not to waste money or things', 'My grandmother is **frugal**; for instance, she saves string, reuses jars and never wastes a crumb.', ['a good cook', 'messy', 'very old'], { ev: 'saves string, reuses jars and never wastes a crumb', sig: 'for instance', grp: ['saving string, reusing jars and never wasting a crumb', 'They are ways to avoid waste.', 'They are things you do with jars.', 'They are things grandmothers do.', 'They are ways to cook.'], weak: ['My grandmother is frugal.'] }),
        E('E', 'versatile', 'able to do many different things well', 'My cousin is a **versatile** athlete; for example, she can swim, run, row and play tennis well.', ['good only at tennis', 'very fast', 'tall'], { ev: 'swim, run, row and play tennis', sig: 'for example', grp: ['swimming, running, rowing and tennis', 'They are different sports.', 'They are water sports.', 'They are things people do.', 'They are team sports.'], weak: ['My cousin is a versatile athlete.'] }),
        E('E', 'Predators', 'animals that hunt other animals for food', '**Predators** such as lions, hawks and sharks must catch their meals.', ['animals that live in the ocean', 'animals that eat only plants', 'animals with wings'], { base: 'predator', ev: 'lions, hawks and sharks', sig: 'such as', grp: ['lions, hawks and sharks', 'They hunt other animals for food.', 'They live in the ocean.', 'They are living things.', 'They eat only plants.'] }),
        E('E', 'vivid', 'bright and strong', 'She painted with **vivid** colors such as hot pink, lime green and electric blue.', ['green', 'pale and soft', 'dark'], { ev: 'hot pink, lime green and electric blue', sig: 'such as', grp: ['hot pink, lime green and electric blue', 'They are bright, strong colors.', 'They are shades of green.', 'They are colors.', 'They are soft, pale colors.'], weak: ['She painted with vivid colors.'] }),
        E('E', 'Obstacles', 'things that block the way', '**Obstacles** like fallen trees, deep mud and a broken bridge slowed the hikers down.', ['trees', 'shortcuts', 'tools'], { base: 'obstacle', ev: 'fallen trees, deep mud and a broken bridge', sig: 'like', grp: ['fallen trees, deep mud and a broken bridge', 'They block the way.', 'They are made of wood.', 'They are outdoors.', 'They make a trip faster.'], weak: ['There were obstacles.'] }),
        E('E', 'utensils', 'tools for cooking and eating', 'Put the **utensils**, such as forks, spoons and ladles, in the top drawer.', ['spoons', 'plates and bowls', 'cleaning supplies'], { ev: 'forks, spoons and ladles', sig: 'such as', grp: ['forks, spoons and ladles', 'They are tools for eating and cooking.', 'They are for eating soup.', 'They are things in a house.', 'They are made of glass.'], weak: ['Put the utensils away.'] }),
        E('E', 'Legumes', 'beans, peas and other seeds that grow in pods', '**Legumes**, including beans, peas and lentils, are packed with protein.', ['green vegetables', 'kinds of meat', 'sweet fruits'], { base: 'legume', ev: 'beans, peas and lentils', sig: 'including', grp: ['beans, peas and lentils', 'They are seeds that grow in pods.', 'They are all green.', 'They are foods.', 'They are kinds of meat.'], weak: ['Legumes are good for you.'] }),
        E('E', 'Precipitation', 'water that falls from the sky', '**Precipitation**, for instance rain, snow, sleet and hail, falls from clouds.', ['snow', 'wind', 'very cold weather'], { ev: 'rain, snow, sleet and hail', sig: 'for instance', grp: ['rain, snow, sleet and hail', 'They are water falling from clouds.', 'They are all frozen.', 'They are weather.', 'They are kinds of wind.'] }),
        E('E', 'Rodents', 'small furry animals with big front teeth for gnawing', '**Rodents**, such as mice, squirrels and beavers, live on every continent except Antarctica.', ['animals that swim', 'large wild cats', 'animals that eat insects'], { base: 'rodent', ev: 'mice, squirrels and beavers', sig: 'such as', grp: ['mice, squirrels and beavers', 'They are small furry animals that gnaw.', 'They live in water.', 'They are animals.', 'They are birds.'] }),
        E('E', 'percussion', 'instruments you hit or shake to play', 'The band’s **percussion** section includes drums, cymbals and a tambourine.', ['drums', 'instruments you blow into', 'instruments with strings'], { ev: 'drums, cymbals and a tambourine', sig: 'includes', alt: ['include'], grp: ['drums, cymbals and a tambourine', 'You hit or shake them to play them.', 'They are all drums.', 'They make sounds.', 'You blow into them.'] }),
        E('E', 'beverages', 'drinks', 'The café sells **beverages** like lemonade, hot cocoa and orange juice.', ['fruit', 'desserts', 'snacks'], { ev: 'lemonade, hot cocoa and orange juice', sig: 'like', grp: ['lemonade, hot cocoa and orange juice', 'They are drinks.', 'They are made from fruit.', 'They are things to buy.', 'They are always hot.'], weak: ['The café sells beverages.'] }),
        E('E', 'pastimes', 'things you do for fun in your free time', 'Grandpa’s favorite **pastimes**, for example fishing, chess and gardening, keep him busy.', ['outdoor chores', 'jobs he is paid for', 'places he visits'], { ev: 'fishing, chess and gardening', sig: 'for example', grp: ['fishing, chess and gardening', 'They are things done for fun.', 'They are done outdoors.', 'They are things people do.', 'They are jobs.'], weak: ['Grandpa has many pastimes.'] }),
        E('E', 'hazards', 'dangers', 'The sign warned of **hazards** such as falling rocks, slippery mud and loose railings.', ['rocks', 'rules', 'pretty views'], { base: 'hazard', ev: 'falling rocks, slippery mud and loose railings', sig: 'such as', grp: ['falling rocks, slippery mud and loose railings', 'They could cause harm.', 'They are made of stone.', 'They are on a trail.', 'They are fun to see.'], weak: ['The sign warned of hazards.'] }),
        E('E', 'appliances', 'machines used in the home', 'Kitchen **appliances** like the toaster, the blender and the refrigerator all need electricity.', ['things that keep food cold', 'dishes and cups', 'kinds of food'], { base: 'appliance', ev: 'the toaster, the blender and the refrigerator', sig: 'like', grp: ['a toaster, a blender and a refrigerator', 'They are machines used at home.', 'They keep food cold.', 'They are things in a kitchen.', 'They are things to eat.'] }),
        E('E', 'Celestial', 'in the sky or outer space', '**Celestial** objects, such as stars, planets, moons and comets, fill the night sky.', ['made of ice', 'very bright', 'deep underground'], { ev: 'stars, planets, moons and comets', sig: 'such as', grp: ['stars, planets, moons and comets', 'They are objects in space.', 'They give off their own light.', 'They are things you can see.', 'They are on Earth.'] }),
        E('E', 'nutritious', 'full of what your body needs to grow and stay healthy', 'Pack **nutritious** snacks, for example apples, carrots and yogurt.', ['crunchy', 'sweet and sugary', 'expensive'], { ev: 'apples, carrots and yogurt', sig: 'for example', grp: ['apples, carrots and yogurt', 'They are healthy foods.', 'They are orange.', 'They are foods.', 'They are sweets.'], weak: ['Pack nutritious snacks.'] }),
        E('E', 'Chores', 'small jobs that must be done around the house', '**Chores** such as washing dishes, feeding the dog and taking out the trash must be done every day.', ['games', 'school subjects', 'pets'], { base: 'chore', ev: 'washing dishes, feeding the dog and taking out the trash', sig: 'such as', grp: ['washing dishes, feeding the dog and taking out the trash', 'They are jobs at home.', 'They all use water.', 'They are things people do.', 'They are fun games.'] }),
        E('E', 'Landforms', 'natural shapes of the land', '**Landforms** such as mountains, valleys, plateaus and canyons give a country its shape.', ['bodies of water', 'kinds of weather', 'large cities'], { base: 'landform', ev: 'mountains, valleys, plateaus and canyons', sig: 'such as', grp: ['mountains, valleys, plateaus and canyons', 'They are natural shapes of the land.', 'They are very high.', 'They are places.', 'They are made of water.'] }),
        E('E', 'Crustaceans', 'animals with hard shells and many jointed legs, like crabs', '**Crustaceans**, including crabs, lobsters and shrimp, live in oceans, rivers and lakes.', ['lobsters', 'fish with fins', 'sea plants'], { base: 'crustacean', ev: 'crabs, lobsters and shrimp', sig: 'including', grp: ['crabs, lobsters and shrimp', 'They have hard shells and many legs.', 'They are all red.', 'They are animals.', 'They are fish.'] }),
        E('E', 'condiments', 'sauces and toppings that add flavor to food', 'Pass the **condiments**, such as ketchup, mustard and relish, for the hot dogs.', ['tomato sauces', 'drinks', 'side dishes'], { base: 'condiment', ev: 'ketchup, mustard and relish', sig: 'such as', grp: ['ketchup, mustard and relish', 'They are toppings that add flavor.', 'They are made from tomatoes.', 'They are foods.', 'They are drinks.'], weak: ['Pass the condiments.'] }),

        // ── Explanation (the details come in the next sentence) ──
        E('X', 'arid', 'very dry, with little rain', 'Few plants grow in **arid** places. Rain may fall only a few times a year, and the ground stays dry and cracked.', ['cold and snowy', 'flat and windy', 'wet and swampy'], { ev: 'Rain may fall only a few times a year, and the ground stays dry and cracked.', two: true, weak: ['We drove through an arid place.'] }),
        E('X', 'hibernate', 'sleep through the winter', 'Some bears **hibernate**. They sleep through the whole winter in a den and wake up in the spring.', ['build a den', 'hunt for fish', 'move south'], { ev: 'They sleep through the whole winter in a den', two: true, weak: ['Some bears hibernate.'] }),
        E('X', 'camouflage', 'colors or patterns that help an animal blend in', 'The moth’s **camouflage** keeps it safe. Its brown, speckled wings look just like the tree bark it rests on, so birds do not notice it.', ['wings', 'a hard shell', 'a bad smell'], { ev: 'Its brown, speckled wings look just like the tree bark', two: true, weak: ['The moth has camouflage.'] }),
        E('X', 'tedious', 'long, slow and boring', 'Sorting ten thousand buttons by size was **tedious**. It took hours, nothing exciting happened, and we yawned the whole time.', ['exciting', 'dangerous', 'quick and easy'], { ev: 'It took hours, nothing exciting happened, and we yawned', two: true, weak: ['The job was tedious.'] }),
        E('X', 'meticulous', 'extremely careful about small details', 'Mr. Ortiz is a **meticulous** model builder. He checks every tiny piece twice and paints the smallest parts with a brush that has only a few hairs.', ['fast and messy', 'famous', 'grumpy'], { ev: 'checks every tiny piece twice and paints the smallest parts', two: true, weak: ['Mr. Ortiz is a meticulous model builder.'] }),
        E('X', 'compassion', 'caring about someone’s trouble and wanting to help', 'Ana showed **compassion** for the new student. She noticed he was sitting alone, so she sat with him and asked about his old school.', ['curiosity', 'jealousy', 'pride'], { ev: 'noticed he was sitting alone, so she sat with him', two: true, weak: ['Ana showed compassion.'] }),
        E('X', 'erosion', 'the slow wearing away of land by wind or water', 'Wind and water cause **erosion**. Little by little, they wear away soil and rock and carry it to new places.', ['a kind of flood', 'a sudden earthquake', 'the building of new mountains'], { ev: 'Little by little, they wear away soil and rock', two: true, weak: ['Wind and water cause erosion.'] }),
        E('X', 'diligent', 'hard-working and careful', 'Rosa is a **diligent** student. She does her homework every night, checks it carefully and never gives up on a hard problem.', ['lazy', 'smart without trying', 'talkative'], { ev: 'does her homework every night, checks it carefully and never gives up', two: true, weak: ['Rosa is a diligent student.'] }),
        E('X', 'vulnerable', 'easily hurt or attacked', 'A hermit crab without a shell is **vulnerable**. Its soft body has no protection, so gulls and fish can easily hurt it.', ['dangerous', 'hungry', 'fast-moving'], { ev: 'Its soft body has no protection', two: true, weak: ['The crab is vulnerable.'] }),
        E('X', 'skeptical', 'doubting that something is true', 'Dad was **skeptical** about the ad. He did not believe that a cream could make hair grow overnight, and he wanted to see proof.', ['excited', 'fooled', 'angry'], { ev: 'He did not believe … he wanted to see proof', two: true, weak: ['Dad was skeptical.'] }),
        E('X', 'resilient', 'able to bounce back after something hard happens', 'Young trees are **resilient**. After a storm bends them almost to the ground, they spring back up and keep growing.', ['easily broken', 'very tall', 'old'], { ev: 'they spring back up and keep growing', two: true, weak: ['Young trees are resilient.'] }),
        E('X', 'bewildered', 'completely confused', 'The tourists looked **bewildered**. They turned their map around and around, frowned at the street signs and had no idea which way to go.', ['angry', 'tired', 'delighted'], { ev: 'turned their map around and around … had no idea which way to go', two: true, weak: ['The tourists looked bewildered.'] }),
        E('X', 'endure', 'put up with something hard for a long time', 'The explorers had to **endure** a long, hard winter. For months they lived with cold, hunger and darkness, and they did not give up.', ['enjoy', 'escape', 'describe'], { ev: 'For months they lived with cold, hunger and darkness', two: true }),
        E('X', 'pollinate', 'carry pollen from flower to flower so plants can make seeds', 'Bees **pollinate** flowers. As a bee moves from flower to flower, it carries a yellow dust that the plants need to make seeds.', ['eat the petals of', 'sting', 'water'], { ev: 'it carries a yellow dust that the plants need to make seeds', two: true, weak: ['Bees pollinate flowers.'] }),
        E('X', 'oasis', 'a place in a desert with water and plants', 'At last the travelers reached an **oasis**. In the middle of the dry desert was a spot with fresh water, palm trees and shade.', ['a sandstorm', 'a tall mountain', 'a camel market'], { ev: 'a spot with fresh water, palm trees and shade', two: true, weak: ['The travelers reached an oasis.'] }),
        E('X', 'nimble', 'quick and light in moving', 'The mountain goat is **nimble**. It leaps from rock to rock on the steep cliff and never loses its footing.', ['clumsy', 'hungry', 'stubborn'], { ev: 'It leaps from rock to rock … and never loses its footing', two: true, weak: ['The goat is nimble.'] }),
        E('X', 'toxic', 'poisonous', 'Some wild mushrooms are **toxic**. If a person or a pet eats one, it can make them very sick.', ['delicious', 'rare', 'tiny'], { ev: 'it can make them very sick', two: true, weak: ['Some mushrooms are toxic.'] }),
        E('X', 'veteran', 'having lots of experience', 'Ms. Kim is a **veteran** teacher. She has taught fourth grade for thirty years and knows every trick in the book.', ['new', 'strict', 'retired'], { ev: 'She has taught fourth grade for thirty years', two: true, weak: ['Ms. Kim is a veteran teacher.'] }),
        E('X', 'contagious', 'able to spread from person to person', 'Chicken pox is **contagious**. If one child in a class has it, others can easily catch it.', ['itchy', 'painful', 'very rare'], { ev: 'others can easily catch it', two: true, weak: ['Chicken pox is contagious.'] }),
        E('X', 'abrupt', 'sudden and unexpected', 'The bus made an **abrupt** stop. One second it was rolling along, and the next it jerked to a halt without any warning.', ['slow and gentle', 'loud', 'planned'], { ev: 'jerked to a halt without any warning', two: true, weak: ['The bus made an abrupt stop.'] }),
        E('X', 'dormant', 'inactive for now, as if asleep', 'The volcano is **dormant**. It has not erupted for hundreds of years, but it could wake up again someday.', ['erupting right now', 'brand-new', 'very tall'], { ev: 'It has not erupted for hundreds of years, but it could wake up again', two: true, weak: ['The volcano is dormant.'] }),

        // ── Cause and effect ──
        E('C', 'dense', 'thick; packed closely together', 'The forest was so **dense** that hardly any sunlight reached the ground.', ['very old', 'full of animals', 'wet and muddy'], { ev: 'hardly any sunlight reached the ground', sig: 'so', alt: ['so that', 'so … that', 'so...that'], weak: ['The forest was dense.'] }),
        E('C', 'hasty', 'done too quickly, without care', 'Because his answer was **hasty**, it was full of careless mistakes.', ['long and careful', 'very funny', 'written in pencil'], { ev: 'full of careless mistakes', sig: 'because', weak: ['His answer was hasty.'] }),
        E('C', 'famished', 'very hungry', 'We were **famished** after skipping lunch, so we ate three bowls of soup each.', ['famous', 'very tired', 'full'], { ev: 'skipping lunch … ate three bowls of soup each', sig: 'so', weak: ['We were famished.'] }),
        E('C', 'exhausted', 'extremely tired', 'The runners were so **exhausted** after the race that they could barely stand.', ['excited', 'thirsty', 'proud'], { ev: 'they could barely stand', sig: 'so', alt: ['so that', 'so … that', 'so...that'], weak: ['The runners were exhausted.'] }),
        E('C', 'illuminate', 'light up', 'We hung lanterns to **illuminate** the path so that hikers could see at night.', ['decorate', 'block', 'sweep'], { ev: 'so that hikers could see at night', sig: 'so that', alt: ['so'], weak: ['We hung lanterns to illuminate the path.'] }),
        E('C', 'decline', 'politely say no to', 'I had to **decline** the invitation because I was already busy that day.', ['happily accept', 'lose', 'write'], { ev: 'because I was already busy that day', sig: 'because', weak: ['I had to decline the invitation.'] }),
        E('C', 'shiver', 'shake from cold', 'Because the wind was icy, we began to **shiver** and our teeth chattered.', ['sweat', 'sing', 'run home'], { ev: 'the wind was icy … our teeth chattered', sig: 'because', weak: ['We began to shiver.'] }),
        E('C', 'futile', 'useless; sure to fail', 'Scooping water out of the boat with a teaspoon was **futile** because the water poured in faster than we could scoop.', ['clever', 'fun', 'slow but successful'], { ev: 'the water poured in faster than we could scoop', sig: 'because', weak: ['It was futile.'] }),
        E('C', 'transparent', 'clear enough to see through', 'The lid is **transparent**, so you can see the cookies inside.', ['tight', 'made of metal', 'colorful'], { ev: 'you can see the cookies inside', sig: 'so', weak: ['The lid is transparent.'] }),
        E('C', 'scorching', 'extremely hot', 'The sand was **scorching**, so we hopped across it to keep from burning our feet.', ['wet', 'rough', 'white'], { ev: 'to keep from burning our feet', sig: 'so', weak: ['The sand was scorching.'] }),
        E('C', 'abundant', 'more than enough; plentiful', 'Fish are **abundant** in this lake; as a result, everyone caught plenty.', ['small', 'hard to find', 'dangerous'], { ev: 'everyone caught plenty', sig: 'as a result', weak: ['Fish are abundant here.'] }),
        E('C', 'drenched', 'completely soaked', 'We forgot our umbrellas, so we got **drenched** in the downpour.', ['lost', 'sunburned', 'bored'], { ev: 'forgot our umbrellas … the downpour', sig: 'so', weak: ['We got drenched.'] }),
        E('C', 'contaminated', 'made dirty or unsafe', 'The water was **contaminated**, so the town told everyone to boil it before drinking it.', ['frozen', 'fizzy', 'too hot'], { ev: 'told everyone to boil it before drinking it', sig: 'so', weak: ['The water was contaminated.'] }),
        E('C', 'postponed', 'put off until a later time', 'The game was **postponed** until next Saturday because of the thunderstorm.', ['canceled forever', 'played in the rain', 'won easily'], { base: 'postpone', ev: 'until next Saturday because of the thunderstorm', sig: 'because of', alt: ['because'], weak: ['The game was postponed.'] }),
        E('C', 'erupt', 'burst out with lava, ash and gas', 'The volcano began to **erupt**; as a result, hot lava and ash poured down its sides.', ['cool down', 'grow taller', 'fall asleep'], { ev: 'hot lava and ash poured down its sides', sig: 'as a result' }),
        E('C', 'dehydrated', 'lacking water in the body', 'Since Lucas forgot his water bottle on the long, hot hike, he became **dehydrated**.', ['lost', 'sleepy', 'cold'], { ev: 'forgot his water bottle on the long, hot hike', sig: 'since', weak: ['Lucas became dehydrated.'] }),
        E('C', 'soggy', 'wet and soft', 'The cereal sat in the milk for an hour, so it turned **soggy**.', ['crunchy', 'sweet', 'frozen'], { ev: 'sat in the milk for an hour', sig: 'so', weak: ['The cereal was soggy.'] }),
        E('C', 'muffled', 'soft and unclear, as if covered up', 'Because I had my hands over my ears, the music sounded **muffled**.', ['loud and clear', 'fast', 'happy'], { ev: 'I had my hands over my ears', sig: 'because', weak: ['The music sounded muffled.'] }),
        E('C', 'stranded', 'stuck somewhere with no way to leave', 'Their car broke down on a lonely road, so they were **stranded** until a tow truck came.', ['lost in the woods', 'racing home', 'having a picnic'], { ev: 'car broke down on a lonely road … until a tow truck came', sig: 'so', weak: ['They were stranded.'] }),
        E('C', 'tardy', 'late', 'Mia reached school ten minutes after the bell; she was **tardy** because her bus got stuck in traffic.', ['early', 'absent', 'lost'], { ev: 'ten minutes after the bell … stuck in traffic', sig: 'because', weak: ['Mia was tardy.'] }),
        E('C', 'illegible', 'impossible to read', 'The note was **illegible** because the rain had smeared the ink.', ['too short', 'written in pencil', 'very important'], { ev: 'the rain had smeared the ink', sig: 'because', weak: ['The note was illegible.'] }),
        E('C', 'thaw', 'melt; stop being frozen', 'The storm knocked out the power for three days. As a result, the food in our freezer began to **thaw**.', ['freeze harder', 'fall out', 'smell sweet'], { ev: 'knocked out the power for three days', sig: 'as a result', two: true }),

        // ── General: add up the details ──
        E('G', 'clumsy', 'awkward; likely to trip or drop things', 'The **clumsy** puppy tripped over its own paws and knocked over its water bowl.', ['graceful', 'well-trained', 'quiet'], { ev: 'tripped over its own paws and knocked over its water bowl', weak: ['The puppy was clumsy.'] }),
        E('G', 'coax', 'gently talk someone into doing something', 'We tried to **coax** the kitten out from under the bed with soft words and a bit of tuna.', ['scare', 'drag', 'wash'], { ev: 'with soft words and a bit of tuna', weak: ['We tried to coax the kitten.'] }),
        E('G', 'feeble', 'very weak', 'After a week of flu, Grandpa felt too **feeble** to lift the kettle.', ['strong', 'cheerful', 'hungry'], { ev: 'a week of flu … too … to lift the kettle', weak: ['Grandpa felt feeble.'] }),
        E('G', 'soar', 'fly high in the air', 'The eagle spread its wings and began to **soar** high above the valley.', ['dive into the water', 'build a nest', 'hop'], { ev: 'spread its wings … high above the valley', weak: ['The eagle began to soar.'] }),
        E('G', 'astonish', 'surprise greatly', 'The magician’s last trick will **astonish** you; your jaw will drop.', ['bore', 'put to sleep', 'anger'], { ev: 'your jaw will drop', weak: ['The trick will astonish you.'] }),
        E('G', 'bountiful', 'large in amount; plentiful', 'The harvest was **bountiful**; every basket was overflowing, and the barn was packed to the roof.', ['poor and small', 'late', 'sweet'], { ev: 'every basket was overflowing … packed to the roof', weak: ['The harvest was bountiful.'] }),
        E('G', 'meager', 'too small in amount', 'One cracker was a **meager** lunch, and Sam’s stomach growled all afternoon.', ['delicious', 'huge', 'salty'], { ev: 'One cracker … stomach growled all afternoon', weak: ['It was a meager lunch.'] }),
        E('G', 'persuade', 'get someone to agree by giving reasons', 'After I listed three good reasons to get a puppy, I finally managed to **persuade** Dad.', ['trick', 'ignore', 'thank'], { ev: 'After I listed three good reasons … finally', weak: ['I managed to persuade Dad.'] }),
        E('G', 'reassure', 'comfort someone so they stop worrying', 'The nurse tried to **reassure** the worried boy by telling him the shot would be quick.', ['scare', 'trick', 'hurry'], { ev: 'the worried boy … telling him the shot would be quick', weak: ['The nurse tried to reassure the boy.'] }),
        E('G', 'wander', 'move about with no special place to go', 'With no map and no plan, we began to **wander** through the old town.', ['march straight home', 'race', 'hide'], { ev: 'With no map and no plan', weak: ['We began to wander.'] }),
        E('G', 'dwindle', 'shrink little by little', 'Our pile of firewood began to **dwindle** until only two logs were left.', ['grow', 'catch fire', 'get wet'], { ev: 'until only two logs were left', weak: ['Our firewood began to dwindle.'] }),
        E('G', 'immense', 'extremely large', 'It took six of us holding hands to reach around the **immense** trunk of the old oak.', ['rough', 'rotten', 'skinny'], { ev: 'It took six of us holding hands to reach around', weak: ['The oak had an immense trunk.'] }),
        E('G', 'sprint', 'run as fast as you can', 'When the whistle blew, Tara began to **sprint** toward the finish line and passed every other runner.', ['stroll', 'stop', 'trip'], { ev: 'passed every other runner', weak: ['Tara began to sprint.'] }),
        E('G', 'sulk', 'stay quiet and grumpy because you are upset', 'After losing the game, my little brother went to his room to **sulk** and would not talk to anyone for an hour.', ['celebrate', 'do his homework', 'laugh'], { ev: 'After losing the game … would not talk to anyone', weak: ['My brother went to sulk.'] }),
        E('G', 'cringe', 'pull back or squirm because something is unpleasant', 'When the chalk squeaked across the board, everyone in the class began to **cringe** and cover their ears.', ['cheer', 'fall asleep', 'giggle'], { ev: 'the chalk squeaked … cover their ears', weak: ['Everyone began to cringe.'] }),
        E('G', 'hoard', 'collect and store away a large supply', 'The squirrel worked all autumn to **hoard** nuts in a hole in the old tree.', ['share', 'count', 'throw away'], { ev: 'worked all autumn … nuts in a hole', weak: ['The squirrel likes to hoard nuts.'] }),
        E('G', 'grimace', 'a twisted face that shows dislike or pain', 'Leo took one bite of the sour lemon and made a **grimace**.', ['a happy smile', 'a loud burp', 'a wish'], { ev: 'one bite of the sour lemon', weak: ['Leo made a grimace.'] }),
        E('G', 'triumphant', 'joyful because of winning', 'The team raised the trophy over their heads and gave a **triumphant** shout.', ['sad', 'frightened', 'sleepy'], { ev: 'raised the trophy over their heads', weak: ['They gave a triumphant shout.'] }),
        E('G', 'gnaw', 'keep biting and chewing', 'The puppy will **gnaw** on a bone for hours, until its teeth have scraped it clean.', ['bury', 'sniff', 'sit'], { ev: 'for hours, until its teeth have scraped it clean', weak: ['The puppy likes to gnaw.'] }),
        E('G', 'huddle', 'crowd together in a tight group', 'On freezing nights, penguins **huddle** in a tight group to share their warmth.', ['fight', 'swim apart', 'dive'], { ev: 'in a tight group to share their warmth', weak: ['The penguins huddle.'] }),
    ];

    // ── Helpers ─────────────────────────────────────────────────────────
    const bold = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const plainS = s => s.replace(/\*\*(.+?)\*\*/g, '$1');
    const low = w => w.toLowerCase();
    const byType = (...ts) => BANK.filter(e => ts.includes(e.t));
    const tag = e => 'w-' + e.base;
    const evid = e => `Evidence: “${e.ev}.”`.replace('..”', '.”').replace('?.”', '?”');
    const flipNote = e => e.t === 'A' ? ` The contrast signal <i>${e.sig}</i> tells you to flip it: <b>${low(e.w)}</b> is the opposite of “${e.ev}.”` : '';
    const meanSol = e => `${evid(e)} ${T[e.t].name === 'General (add up the details)' ? 'No signal word — the details add up.' : `This is a${/^[AEIOU]/.test(T[e.t].name) ? 'n' : ''} ${low(T[e.t].name)} clue.`}${flipNote(e)} <b>${low(e.w)}</b> means “${e.m}.” Swap it in — the sentence still makes sense.`;

    // Which sentence uses the word correctly? [word, meaning, correct use, [misuses], why the misuses are wrong]
    const USE = [
        ['frugal', 'careful not to waste money or things', 'Being frugal, Gran mended her old coat instead of buying a new one.', ['We were frugal, so we spent all our money on toys at the first store.', 'The frugal juice was sweet and cold.'], 'Spending everything is the opposite of frugal, and <i>frugal</i> has nothing to do with fruit.'],
        ['famished', 'very hungry', 'After swimming all afternoon, I was famished and ate two sandwiches.', ['The famished singer signed autographs for her fans.', 'I was so famished that I pushed my plate away.'], '<i>Famished</i> is not <i>famous</i>, and a famished person would not push food away.'],
        ['linger', 'stay longer than needed', 'The smell of popcorn seemed to linger in the kitchen all evening.', ['Linger, or you will miss the bus!', 'Dad tied a linger around the box.'], 'You hurry, not linger, to catch a bus; and <i>linger</i> is an action, not a thing you tie.'],
        ['dense', 'thick; packed closely together', 'We pushed our way through the dense bushes.', ['The bushes were so dense that we walked through them easily.', 'The balloon was so dense that it floated away.'], 'Dense bushes are hard to get through, and dense things are heavy for their size, so they do not float away.'],
        ['scarce', 'hard to find; not enough', 'Fresh fruit was scarce on the long voyage, so the sailors treasured every orange.', ['Apples are scarce in our orchard; we pick hundreds every day.', 'The scarce movie made me hide under the blanket.'], 'Hundreds a day is plenty, not scarce; and <i>scarce</i> is not <i>scary</i>.'],
        ['hostile', 'very unfriendly', 'The hostile cat hissed and swiped at anyone who came near.', ['The hostile host welcomed us with hugs and cookies.', 'We stayed at a hostile for one night on our trip.'], 'Hugs and cookies are friendly, the opposite of hostile; and a cheap place to stay is a <i>hostel</i>.'],
        ['transparent', 'clear enough to see through', 'Through the transparent glass, we could see the fish swimming.', ['The wall was transparent, so nobody could see what was behind it.', 'Mom wrapped the gift in transparent paper so nobody could guess what it was.'], 'If you can see through something, it cannot hide what is behind it.'],
        ['collide', 'crash into each other', 'The bumper cars collide with a thump and bounce apart.', ['We collide our toys in a box after playing.', 'Leaves collide from the trees in autumn.'], '<i>Collide</i> means crash together, not <i>collect</i> or <i>fall</i>.'],
        ['soothe', 'calm or comfort', 'A cool cloth can soothe a bee sting.', ['The loud fire alarm soothed everyone in the building.', 'The baby was soothed by the thunder and began to scream.'], 'A loud alarm and scary thunder upset people — the opposite of soothing them.'],
        ['abundant', 'more than enough; plentiful', 'Rain was abundant this spring, and the fields turned bright green.', ['Food was abundant, so the hungry campers had nothing to eat.', 'Our dog is abundant; he ran away last week.'], 'Abundant food means plenty to eat; and <i>abundant</i> is not <i>abandoned</i>.'],
        ['cautious', 'careful to stay out of danger', 'Be cautious on the icy steps and hold the railing.', ['The cautious driver raced through the red light.', 'A cautious of milk spilled on the table.'], 'Racing through a red light is the opposite of careful, and <i>cautious</i> describes; it is not an amount of something.'],
        ['glimpse', 'a very quick look', 'From the train window, I caught a glimpse of a deer.', ['We took a glimpse at the painting for two whole hours.', 'The glimpse on her ring sparkled.'], 'A glimpse is quick, not two hours long; and a sparkle on a ring is a <i>glint</i>.'],
        ['weary', 'very tired', 'After the long trip, the weary travelers fell asleep at once.', ['The weary puppy bounced around the yard for hours.', 'Weary your coat; it is cold outside.'], 'A weary puppy would rest, not bounce for hours; and you <i>wear</i> a coat.'],
        ['murmur', 'a soft, low sound of voices', 'We heard the soft murmur of voices behind the door.', ['The crowd murmured so loudly that the windows shook.', 'Please murmur the dishes after dinner.'], 'A murmur is soft, so it cannot shake windows; and you <i>wash</i> dishes.'],
        ['spacious', 'having lots of room', 'The spacious tent had room for six sleeping bags.', ['The spacious closet was so tiny that only one shirt fit.', 'The rocket flew into spacious, far above the clouds.'], 'A tiny closet is not spacious; and a rocket flies into <i>space</i> — <i>spacious</i> is a describing word.'],
        ['boast', 'brag', 'Max likes to boast about his high score.', ['We will boast the marshmallows over the campfire.', 'Mia was so modest that she would boast to everyone about her medal.'], 'You <i>roast</i> marshmallows, and a modest person does not brag.'],
        ['depart', 'leave', 'Our flight will depart at seven, so we must be at the airport early.', ['We departed the pizza into eight slices.', 'The guests will depart at our house soon, so set the table!'], 'You <i>divide</i> a pizza, and guests who are coming soon will <i>arrive</i>, not leave.'],
        ['tidy', 'neat and in order', 'Hari keeps his desk tidy, with every pencil in its cup.', ['My room was so tidy that I could not find my bed under the mess.', 'The tidy came in and washed our sandcastle away.'], 'A messy room is not tidy, and the sea water that comes in is the <i>tide</i>.'],
        ['rigid', 'stiff; not bending', 'The cardboard was too rigid to fold.', ['The rigid noodles flopped over the side of the bowl.', 'We climbed to the top of the rigid and looked down.'], 'Floppy noodles bend, so they are not rigid; and the top of a hill is a <i>ridge</i>.'],
        ['gloomy', 'dark and dull; also sad', 'The gloomy sky warned us that rain was coming.', ['We had a gloomy day at the beach, full of sunshine and laughter.', 'The bride and the gloomy cut the wedding cake.'], 'Sunshine and laughter are not gloomy, and a man getting married is a <i>groom</i>.'],
        ['compete', 'try to win against others', 'Six schools will compete in the robot contest.', ['When the puzzle is compete, glue it to a board.', 'The teammates compete to help each other finish the project together.'], 'A finished puzzle is <i>complete</i>, and helping each other is not trying to beat each other.'],
        ['obstacle', 'something that blocks the way', 'A fallen tree was an obstacle on the bike path.', ['The smooth, empty road had obstacles everywhere.', 'She obstacled the ball over the fence.'], 'A smooth, empty road has nothing in the way; and <i>obstacle</i> is a thing, not an action.'],
        ['migrate', 'move to another place when the seasons change', 'Every fall, monarch butterflies migrate to Mexico.', ['My cat likes to migrate on the windowsill all afternoon.', 'Grandpa has a migrate headache today.'], 'Lying on a windowsill is staying put; a bad headache is a <i>migraine</i>.'],
        ['persuade', 'get someone to agree by giving reasons', 'Can you persuade your brother to share his snacks?', ['We persuaded the dog around the yard until it was tired.', 'Dad persuaded us to stay by saying nothing at all.'], 'Chasing a dog is <i>pursuing</i> it; and you persuade with reasons, not by saying nothing.'],
        ['grateful', 'thankful', 'I am grateful to my coach for all her help.', ['Grate the grateful cheese over the pasta.', 'He was so grateful for the gift that he frowned and threw it away.'], 'You <i>grate</i> cheese, and a thankful person does not throw a gift away.'],
        ['vivid', 'bright and strong', 'The sunset was full of vivid oranges and pinks.', ['The colors were so vivid that we could barely see them.', 'Please vivid the cake into eight slices.'], 'Vivid colors are easy to see; and you <i>divide</i> a cake.'],
        ['vanish', 'disappear', 'The puddles vanish quickly when the sun comes out.', ['Please vanish the floor before the guests arrive.', 'The little boat began to vanish as it sailed closer and closer to us.'], 'You <i>varnish</i> or clean a floor, and a boat coming closer gets easier to see, not harder.'],
        ['solitary', 'alone; living or being by itself', 'A solitary tree stood in the middle of the empty field.', ['The solitary ants marched in a long line of thousands.', 'Our team scored a solitary of goals.'], 'Thousands of ants together are not alone; and <i>solitary</i> is a describing word, not an amount.'],
        ['hesitate', 'pause because you are unsure', 'Do not hesitate to ask for help if you are stuck.', ['The hesitate was long and boring.', 'Lions hesitate their prey across the grassland.'], '<i>Hesitate</i> is an action, not a thing; and lions <i>chase</i> their prey.'],
        ['reassure', 'comfort someone so they stop worrying', 'Mom tried to reassure me that the storm would pass soon.', ['The scary movie reassured me so much that I could not sleep.', 'Please reassure the box with tape.'], 'Something that keeps you awake with fear does not comfort you; and you <i>secure</i> a box with tape.'],
    ];

    // Nonsense-word detective: [sentence with **made-up word**, answer shown, accepted answers, why]
    const NONSENSE = [
        ['I opened my **blorp** and held it over my head to keep the rain off.', 'umbrella', ['umbrella', 'umbrellas', 'parasol'], 'You open it and hold it over your head to keep rain off.'],
        ['Tia used a **snirk** to sweep the crumbs off the kitchen floor.', 'broom', ['broom', 'brush', 'sweeper'], 'You sweep a floor with a broom.'],
        ['We need **zoggers** to cut the paper into a star shape.', 'scissors', ['scissors', 'shears'], 'Scissors cut paper into shapes.'],
        ['Put the milk back in the **fleeb** so it stays cold.', 'refrigerator', ['refrigerator', 'fridge', 'cooler', 'icebox'], 'Milk goes in the refrigerator to stay cold.'],
        ['When her bottle fell, the baby began to **wumble**, and big tears rolled down her cheeks.', 'cry', ['cry', 'sob', 'weep', 'wail', 'bawl', 'whimper'], 'Big tears rolling down her cheeks show she began to cry.'],
        ['Dad stirred the soup with a big wooden **trock**.', 'spoon', ['spoon', 'ladle', 'spatula', 'stick', 'wooden spoon'], 'You stir soup with a wooden spoon.'],
        ['The **glimmet** hooted from a branch all night long.', 'owl', ['owl', 'an owl'], 'An owl hoots at night.'],
        ['Gran knitted me a warm **plaff** to wrap around my neck.', 'scarf', ['scarf'], 'A knitted, warm thing for your neck is a scarf.'],
        ['After the snowstorm, we built a **flurgle** with a carrot nose and two coal eyes.', 'snowman', ['snowman', 'snow man', 'snowperson', 'snow person', 'snowwoman'], 'A snowman has a carrot nose.'],
        ['Grandpa looked through his **squibble** to see the moons of Jupiter.', 'telescope', ['telescope', 'binoculars'], 'You look through a telescope to see faraway things in space.'],
        ['Our happy dog **brinkled** his tail so fast that it thumped against the couch.', 'wagged', ['wagged', 'wag', 'waved', 'swished', 'shook'], 'Happy dogs wag their tails.'],
        ['Sami was so **glumpish** about losing his kite that he did not smile all day.', 'sad', ['sad', 'upset', 'unhappy', 'gloomy', 'glum', 'miserable', 'disappointed', 'sorry'], 'Losing his kite and not smiling all day show he was sad.'],
        ['The **snoof** of the elephant sprayed water all over the zookeeper.', 'trunk', ['trunk', 'nose'], 'An elephant sprays water with its trunk.'],
        ['I put my dull pencil in the **dribbet** and turned it until the point was sharp.', 'sharpener', ['sharpener', 'pencil sharpener'], 'A pencil sharpener makes the point sharp.'],
        ['Lena **skooved** the ball through the hoop and scored two points.', 'shot', ['shot', 'shoot', 'threw', 'throw', 'tossed', 'toss', 'dunked', 'dunk', 'sank', 'put'], 'In basketball you shoot the ball through the hoop.'],
        ['Before you cross the street, always **plim** both ways.', 'look', ['look', 'check', 'glance', 'watch'], 'You look both ways before crossing.'],
        ['The kitten lapped up the **grue** from the saucer.', 'milk', ['milk', 'water', 'cream'], 'A kitten laps up milk or water from a saucer.'],
        ['Our teacher wrote the math problem on the **wonk** with a piece of chalk.', 'chalkboard', ['chalkboard', 'blackboard', 'board'], 'You write on a chalkboard with chalk.'],
        ['The farmer **glizzed** the cow every morning and filled two buckets.', 'milked', ['milked', 'milk'], 'Filling buckets from a cow means milking it.'],
        ['We **snorbled** out all ten candles on the birthday cake, and everyone clapped.', 'blew', ['blew', 'blow', 'puffed', 'blown'], 'You blow out birthday candles.'],
        ['The chef cracked three **blurts** into the bowl and whisked the yolks.', 'eggs', ['eggs', 'egg'], 'Eggs are cracked and have yolks.'],
        ['Pull on your **thrums** so your feet stay dry in the deep snow.', 'boots', ['boots', 'snow boots', 'galoshes', 'rain boots'], 'Boots keep your feet dry in the snow.'],
        ['The bright yellow **wiggin** rose in the east and warmed the morning.', 'sun', ['sun', 'the sun'], 'The sun rises in the east.'],
        ['Water dripped from the **plunk** over the sink, so Dad turned its handle tighter.', 'faucet', ['faucet', 'tap', 'spout'], 'Water drips from a faucet.'],
        ['Ivan **grooned** so hard at the joke that tears ran down his face.', 'laughed', ['laughed', 'laugh', 'giggled', 'chuckled', 'howled', 'roared', 'cackled', 'snickered'], 'People laugh at jokes — sometimes until they cry.'],
        ['Two children **fwipped** the long rope while Rosa jumped in the middle.', 'turned', ['turned', 'turn', 'swung', 'swing', 'twirled', 'spun', 'spin', 'swirled'], 'In jump rope, two people turn the rope.'],
        ['Bees make sweet, sticky **glub** in their hives.', 'honey', ['honey'], 'Bees make honey.'],
        ['I wrote the address on the envelope and stuck a **trizzle** in the corner before I mailed it.', 'stamp', ['stamp', 'postage stamp'], 'A letter needs a stamp in the corner.'],
        ['Fish breathe through their **zwills**.', 'gills', ['gills'], 'Fish breathe with gills.'],
        ['The puppy was **flinky** with mud after it rolled in the puddle.', 'covered', ['covered', 'muddy', 'dirty', 'filthy', 'coated', 'caked', 'messy', 'soaked', 'splattered'], 'Rolling in a puddle leaves a puppy covered with mud.'],
        ['Mom **swibbled** the pancake into the air and caught it in the pan.', 'flipped', ['flipped', 'flip', 'tossed', 'toss', 'flung', 'threw', 'flicked'], 'You flip a pancake into the air.'],
        ['The cave was so dark that we switched on our **skerts** to see.', 'flashlights', ['flashlights', 'flashlight', 'lights', 'headlamps', 'headlamp', 'lamps', 'torches', 'lanterns'], 'You switch on a flashlight to see in the dark.'],
        ['Before the race, the runners **flimmed** their shoelaces so they would not trip.', 'tied', ['tied', 'tie', 'tightened', 'double-knotted', 'knotted', 'laced'], 'You tie shoelaces so you do not trip.'],
        ['After dinner I **sclunked** my teeth with minty paste and a soft brush.', 'brushed', ['brushed', 'brush', 'cleaned', 'scrubbed', 'washed'], 'Paste and a soft brush are for brushing teeth.'],
        ['The **crindle** on my bike rang “ding-ding” to warn the people ahead.', 'bell', ['bell', 'bike bell', 'horn'], 'A bike bell goes “ding-ding.”'],
        ['I was so cold that I **zarped** under three blankets and still felt chilly.', 'hid', ['hid', 'hide', 'snuggled', 'curled', 'crawled', 'huddled', 'slept', 'lay', 'burrowed', 'got', 'climbed', 'cuddled'], 'When you are cold, you snuggle under blankets.'],
        ['Mr. Lee mowed the **flup** until the grass in the yard was short and neat.', 'lawn', ['lawn', 'grass', 'yard'], 'You mow a lawn.'],
        ['We hung our wet swimsuits on the **twozzle** in the sun and pinned them with clothespins.', 'clothesline', ['clothesline', 'line', 'clothes line', 'washing line', 'rope'], 'Clothespins hold clothes on a clothesline.'],
    ];

    // Paragraph hunt: numbered sentences with four or five bold words.
    // q: ['m', word, right, [wrong…], hint, sol] meaning · ['t', word, typeKey, hint, sol] clue type · ['n', word, number, question, hint, sol] which sentence
    const PASSAGES = [
        {
            title: 'A Hike in the Desert',
            s: ['Our class hiked into a desert canyon on a bright spring morning.', 'The guide warned that the trail would be **grueling**, which means long and extremely tiring.', 'All along the path grew **succulents**.', 'Their thick, juicy leaves and stems store water for the long, dry months.', 'Halfway up, Marco pointed at a shining lake in the distance.', 'When we got closer, though, there was nothing but hot sand; the lake had been a **mirage**.', 'A lizard darted into a **crevice**, a narrow crack between two rocks, and vanished.', 'At the top our legs ached, but the view of the red cliffs was worth every step.'],
            q: [
                ['m', 'grueling', 'long and extremely tiring', ['short and easy', 'hot and dusty', 'full of pretty views'], 'Look right after the word for a signal.', 'Sentence 2 says “which means long and extremely tiring” — a definition clue.'],
                ['n', 'succulents', 4, 'Which sentence explains what <b>succulents</b> are? Write its number.', 'The word is in sentence 3. Which sentence tells you more about these plants?', 'Sentence 4 describes their thick, juicy leaves and stems that store water — an explanation clue in the next sentence.'],
                ['m', 'succulents', 'plants with thick parts that store water', ['small desert lizards', 'plants with bright flowers', 'sharp desert rocks'], 'Reread sentence 4.', 'Sentence 4 says their thick leaves and stems store water, so succulents are plants with thick parts that store water.'],
                ['m', 'mirage', 'something you seem to see that is not really there', ['a lake in the middle of a desert', 'a very hot wind', 'a kind of shiny rock'], 'Marco saw a lake. What was really there when they got close?', 'Marco “saw” a lake (sentence 5), but there was only hot sand (sentence 6). A mirage is something you seem to see that is not really there. “A lake” is the trap — the lake was never real.'],
                ['t', 'crevice', 'D', 'Look at what comes right after the word.', 'The commas hug the meaning “a narrow crack between two rocks” — a definition clue.'],
            ],
        },
        {
            title: 'The Volcano That Would Not Erupt',
            s: ['On the morning of the science fair, Jonah’s model volcano stood ready on his table.', 'A crowd of **spectators** gathered around it, eager to watch it erupt.', 'Jonah poured in the vinegar and waited, but nothing happened.', 'He was **dismayed**: his face fell, and his cheeks burned.', 'Then he realized that he had grabbed the salt instead of the baking soda!', 'With no baking soda on his table, he had to **improvise** — make do with whatever he could find.', 'He ran to the cafeteria, and the cook handed him a box of baking soda.', 'This time foam **surged** out of the crater so fast that it spilled onto the floor, and the crowd cheered.'],
            q: [
                ['m', 'spectators', 'people who watch an event', ['judges who give out prizes', 'students who build projects', 'people who sell snacks'], 'What did the crowd come to do?', 'The crowd gathered “eager to watch it erupt,” so spectators are people who watch. Judges are a trap — nothing says they gave prizes.'],
                ['m', 'dismayed', 'upset and disappointed', ['proud and pleased', 'bored', 'surprised and delighted'], 'Reread sentence 3, then the rest of sentence 4. What happened, and how did his face look?', 'Nothing happened (sentence 3), his face fell and his cheeks burned (sentence 4): he was upset and disappointed.'],
                ['t', 'improvise', 'D', 'Look at the punctuation right after the word.', 'The dash introduces the meaning “make do with whatever he could find” — a definition clue.'],
                ['m', 'improvise', 'make do with whatever you can find', ['give up and go home', 'follow the plan exactly', 'ask the judges for help'], 'Read the words after the dash.', 'The dash gives the meaning: “make do with whatever he could find.”'],
                ['m', 'surged', 'rushed out in a strong wave', ['dripped out slowly', 'dried up', 'turned to ice'], 'What happened because the foam came out this way? Look for <i>so … that</i>.', 'The foam came out “so fast that it spilled onto the floor” — a cause-and-effect clue. Surged means rushed out in a strong wave.'],
            ],
        },
        {
            title: 'New in Maple Falls',
            s: ['The week we moved to Maple Falls, I felt **forlorn**.', 'I missed my old friends, and I spent every afternoon alone in my new room, staring out the window.', 'Then our neighbor, Mrs. Abebe, knocked on the door with a basket of warm bread.', 'She was so **hospitable** that she invited us to dinner and offered to show us around town.', 'Her son, Dawit, took me to the park, which was **teeming** with kids; the swings, the slides and the soccer field were all packed.', 'At first I was **hesitant** to join the soccer game, but Dawit waved me in, and soon I was racing after the ball.', 'By Friday, Maple Falls did not feel like a strange place anymore.'],
            q: [
                ['n', 'forlorn', 2, 'Which sentence gives the clue to what <b>forlorn</b> means? Write its number.', 'The word is in sentence 1. Where does the writer tell how that week felt?', 'Sentence 2 explains: missing old friends, alone every afternoon, staring out the window.'],
                ['m', 'forlorn', 'lonely and sad', ['excited and busy', 'angry', 'sleepy'], 'Reread sentence 2.', 'Missing friends and sitting alone show that forlorn means lonely and sad.'],
                ['m', 'hospitable', 'friendly and welcoming to guests', ['a good cook', 'very rich', 'nosy'], 'What did she do because she was so hospitable? Look for <i>so … that</i>.', 'Because she was “so hospitable,” she invited them to dinner and offered a tour — that is friendly and welcoming. “A good cook” fits the bread but not the word.'],
                ['m', 'teeming', 'crowded; full', ['closed for the day', 'covered in grass', 'freshly painted'], 'Read the rest of sentence 5, after the semicolon.', 'The swings, slides and soccer field were all packed, so the park was crowded — teeming with kids.'],
                ['t', 'hesitant', 'A', 'Look for a contrast word in sentence 6.', '<i>At first … but</i> sets two ideas against each other: first unsure, then racing after the ball. Flip it: hesitant means unsure and slow to act — an antonym (contrast) clue.'],
            ],
        },
        {
            title: 'Storm at the Campsite',
            s: ['We pitched our tent beside the lake just as the sky began to darken.', 'By evening, the gentle breeze had become a **gale**, a wind strong enough to bend the trees.', 'Rain **pelted** the tent, drumming on the roof all night without a break.', 'Dad checked every rope and stake because he wanted the tent to stay **secure**.', 'My little sister was **petrified**; she hid under her sleeping bag and would not come out.', 'I held her hand and told her stories until the storm finally **subsided**.', 'In the morning, the wind was still and the lake was smooth, as if nothing had happened.'],
            q: [
                ['t', 'gale', 'D', 'Look right after the word.', 'The comma introduces “a wind strong enough to bend the trees” — a definition clue.'],
                ['m', 'pelted', 'hit again and again', ['dripped gently on', 'missed', 'dried'], 'Picture rain “drumming on the roof all night.”', 'Drumming without a break means the rain hit the tent again and again.'],
                ['m', 'petrified', 'terribly frightened', ['turned into stone', 'very sleepy', 'soaking wet'], 'What did she do? Why would someone hide and not come out?', 'Hiding under her sleeping bag in a storm shows she was terribly frightened. <i>Petrified</i> can also mean “turned into stone,” but that meaning does not fit this sentence.'],
                ['n', 'subsided', 7, 'Which sentence AFTER the word <b>subsided</b> helps prove what it means? Write its number.', 'Look at the sentence that tells about the morning.', 'Sentence 7: the wind was still and the lake was smooth, so the storm had died down.'],
                ['m', 'subsided', 'died down; grew calmer', ['got much worse', 'began', 'moved closer'], 'Reread sentence 7.', 'By morning everything was still, so the storm had died down.'],
            ],
        },
        {
            title: 'Bones and Fossils',
            s: ['Our class spent Friday at the natural history museum.', 'The first **exhibit** showed sea creatures from long ago, with fossils, models and pictures arranged in glass cases for visitors to study.', 'A **curator**, the person in charge of a museum’s collection, told us how the fossils had been found.', 'A few of the fossils were whole, but most were only **fragments**.', 'In the next hall, a dinosaur skeleton **towered** over us; its head nearly touched the ceiling.', 'My friend Ivy found the trip so **captivating** that she did not want to leave when the bus came.'],
            q: [
                ['m', 'exhibit', 'a display that people come to see', ['a long hallway', 'a gift shop', 'a school bus'], 'Read the rest of sentence 2.', 'Fossils, models and pictures arranged in glass cases for visitors to study make up a display.'],
                ['t', 'curator', 'D', 'Look at the words between the commas.', 'The commas hug the meaning “the person in charge of a museum’s collection” — a definition clue.'],
                ['m', 'fragments', 'small broken pieces', ['whole fossils', 'shiny stones', 'very large bones'], 'Find the contrast word in sentence 4 and flip it.', '<i>But</i> sets fragments against “whole.” Flip it: fragments are small broken pieces. “Whole fossils” is the trap.'],
                ['m', 'towered', 'rose high above', ['crawled toward', 'hid from', 'fell on'], 'Read what comes after the semicolon.', 'Its head nearly touched the ceiling, so it rose high above them.'],
                ['m', 'captivating', 'so interesting that you cannot stop paying attention', ['boring', 'tiring', 'scary'], 'What happened because the trip was so captivating?', 'She did not want to leave — a cause-and-effect clue. Captivating means extremely interesting.'],
            ],
        },
        {
            title: 'Where Is Biscuit?',
            s: ['When our dog, Biscuit, slipped out of the gate, the whole family **scoured** the neighborhood for him.', 'We looked under porches, behind sheds and inside every open garage.', 'By evening, Mom was **frantic**; she kept calling his name, and her voice shook.', 'Our search seemed **fruitless** because hours passed and there was still no sign of him.', 'Then a girl from the next street called to say that a brown dog was asleep on her porch swing.', 'It was Biscuit, and our **reunion** was noisy: he barked, we laughed, and everyone hugged him at once.'],
            q: [
                ['n', 'scoured', 2, 'Which sentence gives more evidence about what <b>scoured</b> means? Write its number.', 'The word is in sentence 1. Which sentence shows HOW they searched?', 'Sentence 2 lists all the places they looked, which shows they searched very carefully.'],
                ['m', 'scoured', 'searched very carefully', ['scrubbed clean', 'drove quickly past', 'left behind'], 'Reread sentence 2.', 'Looking under porches, behind sheds and in every garage is a very careful search. <i>Scoured</i> can also mean “scrubbed clean,” but not here.'],
                ['m', 'frantic', 'wildly worried and upset', ['calm and patient', 'angry at Biscuit', 'very sleepy'], 'What was Mom doing, and how did her voice sound?', 'Calling again and again with a shaking voice shows she was wildly worried.'],
                ['t', 'fruitless', 'C', 'Look for the signal word in sentence 4.', '<i>Because</i> gives the reason the search seemed fruitless: hours passed with no sign of him. That is a cause-and-effect clue; fruitless means getting no results.'],
                ['m', 'reunion', 'a coming together again after being apart', ['a long search', 'a birthday party', 'a loud argument'], 'Who came together in sentence 6?', 'Biscuit and the family were together again after being apart — a reunion.'],
            ],
        },
        {
            title: 'Market Day in Marrakesh',
            s: ['On our trip to Morocco, we visited a huge outdoor market in the old part of Marrakesh.', 'The narrow lanes were lined with **stalls**, small open shops where sellers set out their goods.', 'The air was **fragrant** with cinnamon, mint and fresh bread.', 'The lanes were so **congested** that we could barely move past the shoppers and carts.', 'Dad wanted a leather bag, so he began to **haggle** with the seller over the price.', 'The seller asked for a high price, Dad offered a low one, and they went back and forth until they agreed on a price in the middle.', 'We left with the bag, a tin lantern and a box of dates — and big smiles.'],
            q: [
                ['t', 'stalls', 'D', 'Look right after the comma.', 'The comma introduces “small open shops where sellers set out their goods” — a definition clue.'],
                ['m', 'fragrant', 'sweet-smelling', ['noisy', 'smoky and hard to breathe', 'hot and sticky'], 'Cinnamon, mint and fresh bread — which sense do they all go with?', 'Cinnamon, mint and fresh bread all smell good, so fragrant means sweet-smelling.'],
                ['m', 'congested', 'too crowded to move through easily', ['wide and empty', 'dark', 'colorful'], 'What happened because the lanes were so congested?', '<i>So … that</i>: they could barely move past the shoppers and carts, so the lanes were overcrowded.'],
                ['n', 'haggle', 6, 'Which sentence shows how people <b>haggle</b>? Write its number.', 'The word is in sentence 5. Which sentence describes what Dad and the seller did?', 'Sentence 6 shows the back-and-forth over the price — an explanation clue in the next sentence.'],
                ['m', 'haggle', 'argue back and forth about a price', ['pay the full price right away', 'steal', 'pack up and leave'], 'Reread sentence 6.', 'They went back and forth until they agreed on a price — that is haggling.'],
            ],
        },
        {
            title: 'Amara’s First Race',
            s: ['Amara wanted to run the town’s five-kilometer race, but at first she could barely jog around the block.', 'Her coach told her to be **persistent**: run a little every day, and never give up.', 'Each week Amara ran a bit farther, and her **stamina** grew until she could run for half an hour without stopping.', 'On race day she felt **jittery**; her hands shook and her stomach fluttered.', 'When the race began, she started at a **moderate** pace — not too fast and not too slow.', 'Near the end she **accelerated**, running faster and faster, and passed three runners.', 'She crossed the finish line tired but proud.'],
            q: [
                ['m', 'persistent', 'keeping on and not giving up', ['very fast', 'tired out', 'in a hurry'], 'Read the words after the colon.', 'The colon explains: “run a little every day, and never give up.”'],
                ['m', 'stamina', 'the energy to keep going for a long time', ['speed', 'a kind of running shoe', 'a pain in the side'], 'What could Amara do once her stamina grew?', 'She could run for half an hour without stopping, so stamina is the energy to keep going.'],
                ['m', 'jittery', 'nervous and jumpy', ['calm', 'sleepy', 'proud'], 'How did her hands and stomach feel?', 'Shaking hands and a fluttering stomach show she was nervous and jumpy.'],
                ['t', 'moderate', 'D', 'Look at the punctuation right after the word.', 'The dash introduces the meaning “not too fast and not too slow” — a definition clue.'],
                ['m', 'accelerated', 'sped up', ['slowed down', 'tripped', 'stopped to rest'], 'Read the words between the commas.', '“Running faster and faster” tells you she sped up.'],
            ],
        },
        {
            title: 'A Visit to the Bees',
            s: ['Last summer my aunt, who keeps bees, let me visit her **apiary**, the place where she keeps her beehives.', 'Before we went near the hives, she gave me a veil and gloves to **shield** me from stings.', 'Inside each hive, thousands of bees work together like the people of a busy town.', 'The queen is the only bee in the hive that lays eggs; she is the **sole** egg-layer.', 'My aunt moved slowly and calmly, because sudden movements can **agitate** the bees and make them sting.', 'At the end of the day, she gave me a jar of honey as a **memento** to remind me of my visit.'],
            q: [
                ['t', 'apiary', 'D', 'Look right after the word.', 'The comma introduces “the place where she keeps her beehives” — a definition clue.'],
                ['m', 'shield', 'protect', ['warn', 'tickle', 'teach'], 'What are a veil and gloves for?', 'A veil and gloves keep stings away, so shield means protect.'],
                ['m', 'sole', 'only', ['youngest', 'laziest', 'smallest'], 'Reread the first half of sentence 4.', 'The queen is “the only bee in the hive that lays eggs,” so she is the sole — the only — egg-layer. That is a synonym clue.'],
                ['m', 'agitate', 'upset and stir up', ['calm down', 'feed', 'count'], 'Why did the aunt move slowly? What might sudden movements do?', 'Sudden movements can make the bees sting, so agitate means upset and stir up.'],
                ['m', 'memento', 'something you keep to remember a time or place', ['a sweet snack', 'a thank-you note', 'a bee sting'], 'Read the words right after <b>memento</b>.', 'The honey is “to remind me of my visit,” so a memento is a keepsake.'],
            ],
        },
        {
            title: 'Snow Day',
            s: ['The forecast said there would be a **blizzard**, a heavy snowstorm with strong winds.', 'By morning, snow had buried the cars, and the streets were **impassable**; no bus or car could get through.', 'School was closed, so my brother and I were **gleeful** and danced around the kitchen.', 'We put on so many layers that we could hardly bend our arms.', 'The snow was so deep that we **trudged** — walked slowly and heavily — all the way to the hill.', 'After two hours of sledding, our fingers were **numb**, so we went inside for hot cocoa.'],
            q: [
                ['t', 'blizzard', 'D', 'Look right after the comma.', 'The comma introduces “a heavy snowstorm with strong winds” — a definition clue.'],
                ['m', 'impassable', 'impossible to travel through', ['freshly cleared', 'wide and smooth', 'brightly lit'], 'Read what comes after the semicolon.', '“No bus or car could get through,” so the streets were impossible to travel through.'],
                ['m', 'gleeful', 'full of joy', ['disappointed', 'bored', 'worried'], 'What did the children do because school was closed?', 'They danced around the kitchen, so they were full of joy.'],
                ['t', 'trudged', 'D', 'Look at the punctuation right after the word.', 'The dashes hug the meaning “walked slowly and heavily” — a definition clue.'],
                ['m', 'numb', 'unable to feel anything', ['warm and toasty', 'sticky', 'clean'], 'Two hours in the snow… what happens to fingers? What did they do next?', 'Cold fingers lose feeling, and that is why they went in for cocoa. Numb means unable to feel.'],
            ],
        },
        {
            title: 'The School Garden',
            s: ['In April our class planted a garden behind the school.', 'First we had to **cultivate** the soil, which means loosening it and getting it ready for planting.', 'We planted seeds in neat rows and watered them every day.', 'Within a week, tiny green shoots began to **emerge** from the dark soil.', 'Weeds grew too, and they spread so fast that they nearly **engulfed** the bean plants.', 'By June we had a **surplus** of zucchini.', 'We could never eat it all, so we gave the extra zucchini to the food bank down the street.'],
            q: [
                ['t', 'cultivate', 'D', 'Look for a signal right after the word.', '“Which means” tells you the meaning directly — a definition clue.'],
                ['m', 'emerge', 'come out; appear', ['dry up', 'be eaten', 'sink down'], 'What do tiny green shoots do a week after seeds are planted?', 'Shoots come up out of the soil, so emerge means come out or appear.'],
                ['m', 'engulfed', 'completely covered', ['fed', 'helped', 'watered'], 'Weeds spread so fast… what would they do to the beans?', 'Fast-spreading weeds nearly covered the bean plants completely.'],
                ['n', 'surplus', 7, 'Which sentence AFTER the word <b>surplus</b> proves what it means? Write its number.', 'Find the sentence that talks about the zucchini again.', 'Sentence 7: they could never eat it all and gave the extra away.'],
                ['m', 'surplus', 'more than is needed; an extra amount', ['a shortage', 'a kind of squash', 'a weed'], 'Reread sentence 7.', 'They had extra zucchini — more than they needed. “A kind of squash” is the trap: zucchini is a squash, but surplus is the amount.'],
            ],
        },
        {
            title: 'The Old Lighthouse',
            s: ['On a rocky point above the sea stands an old lighthouse.', 'For a hundred years its beam warned ships away from the **perilous** rocks below, where many boats had been wrecked.', 'Every evening the keeper had to **ascend** ninety-two steps to reach the lamp at the top.', 'Today the lighthouse is **automated**: a computer turns the light on and off, so no keeper is needed.', 'The building itself is **dilapidated**. Its paint is peeling, its windows are cracked, and its door hangs crookedly.', 'A town group is raising money to **restore** the lighthouse and make it look the way it did long ago.'],
            q: [
                ['m', 'perilous', 'dangerous', ['smooth', 'colorful', 'sandy'], 'What happened to many boats on those rocks?', 'Many boats were wrecked there, so the rocks were dangerous.'],
                ['m', 'ascend', 'climb up', ['count', 'paint', 'run down'], 'The lamp is at the top. How would the keeper get there?', 'To reach the top, the keeper climbed up the steps.'],
                ['m', 'automated', 'run by machines instead of people', ['very old', 'closed forever', 'painted white'], 'Read the words after the colon.', 'A computer runs the light, so no keeper is needed: it is run by machines.'],
                ['t', 'dilapidated', 'X', 'Read the sentence right after the word.', 'The next sentence explains with details: peeling paint, cracked windows, a crooked door. That is an explanation clue.'],
                ['m', 'restore', 'fix up so it is like it was before', ['tear down', 'sell', 'paint a new color'], 'Read the rest of sentence 6.', 'They want to make it look the way it did long ago, so restore means fix it up as it was before.'],
            ],
        },
    ];

    // ── Generators that need small computations ─────────────────────────
    function stemOf(e) {
        // The sentence up to and including the signal word, when the signal comes after the word.
        if (!e.sig || e.two) return null;
        const plain = plainS(e.s);
        const at = plain.indexOf(e.w) + e.w.length;
        const re = new RegExp(`(^|[^a-z])${e.sig.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=[^a-z]|$)`, 'i');
        const m = re.exec(plain.slice(at));
        if (!m) return null;
        const cut = at + m.index + m[0].length;
        const rest = plain.slice(cut).trim();
        if (rest.length < 10) return null;
        return bold(plain.slice(0, cut).replace(e.w, `**${e.w}**`)) + ' ' + LA.blank;
    }
    const STEMS = BANK.map(e => ({ e, stem: stemOf(e) })).filter(x => x.stem);

    const PLANT_HOW = {
        D: 'a <b>definition</b> clue (use <i>means</i>, <i>is called</i>, or commas or dashes that hug the meaning)',
        S: 'a <b>synonym</b> clue (put a familiar word with the same meaning nearby, using <i>or</i>, <i>too</i> or <i>as well</i>)',
        A: 'an <b>antonym</b> clue (use <i>but</i>, <i>unlike</i> or <i>however</i> to show the opposite)',
        E: 'an <b>example</b> clue (use <i>such as</i>, <i>like</i> or <i>for example</i> and give three examples)',
        C: 'a <b>cause-and-effect</b> clue (use <i>because</i>, <i>so</i> or <i>as a result</i>)',
        X: 'an <b>explanation</b> clue (write two sentences: use the word in the first, and explain it with details in the second)',
    };

    function passageItem(rng, x) {
        const [k] = x;
        if (k === 'm') {
            const [, w, right, wrong, hint, sol] = x;
            return { q: `What does <b>${w}</b> mean in this paragraph?`, ans: LA.mc(rng, right, wrong), hint, sol, topic: 'w-' + w };
        }
        if (k === 't') {
            const [, w, t, hint, sol] = x;
            return { q: `What kind of clue helps you with <b>${w}</b>?`, ans: LA.mc(null, T[t].name, TYPE_CHOICES, { keepOrder: true }), hint, sol, topic: 'w-' + w };
        }
        const [, w, n, q, hint, sol] = x;
        return { q, ans: LA.text(String(n), [String(n), 'sentence ' + n]), hint, sol, topic: 'w-' + w };
    }

    LA.register({
        course: 'vocabulary',
        id: 1,
        goals: [
            'Hunt for evidence around a new word: read the whole sentence, and the sentences before and after it.',
            'Name <b>seven kinds of context clues</b> — definition, synonym, antonym, example, explanation, cause and effect, and general — and the signal words and punctuation that point to them.',
            'Work out a meaning and <b>prove</b> it: flip contrast clues, find what all the examples share, and swap your meaning into the sentence.',
            'Tell a strong clue from a weak one — and <b>plant your own clues</b> when you write.',
        ],
        reminder: 'Guess – Check – Use. Find the evidence and name the clue (definition, synonym, antonym, example, explanation, cause and effect, general). Flip a contrast clue; name the group for examples. Then swap your meaning into the sentence to check it.',
        tutorial: [
            {
                h: 'Be a clue hunter',
                html: `<p>Every good reader meets words they don’t know — even grown-ups. A new word is a little <b>mystery</b>, and the words
                    around it are the <b>evidence</b>. In the reading course you learned that context clues can unlock a word. In this lesson you
                    become an expert: you will learn <b>seven</b> kinds of clues, the signals that point to them, and how to tell a strong clue from a
                    weak one.</p>
                    <div class="la-key"><b>Guess – Check – Use.</b> (1) <b>Guess</b> the meaning from the clues. (2) <b>Check</b> it by putting your
                    meaning in place of the word. (3) <b>Use</b> the word in a sentence of your own. This routine runs through the whole Vocabulary course.</div>
                    <p>Where should you look? Not just at the word!</p>
                    <ol><li>Read to the <b>end of the sentence</b>.</li>
                    <li>Read the sentence <b>before</b> and the sentence <b>after</b>.</li>
                    <li>Look for <b>signal words</b> and <b>punctuation</b> that point to a clue.</li></ol>
                    <div class="la-tip">Clue hunters say <i>which words</i> are their evidence. “I think <i>famished</i> means very hungry,
                    <b>because</b> they skipped lunch and ate three bowls of soup each.”</div>`,
            },
            {
                h: 'The seven kinds of clues',
                html: `<table><tr><th>Clue</th><th>What the writer does</th><th>Signals</th><th>Example</th></tr>
                    <tr><td><b>1. Definition</b></td><td>${T.D.tells}</td><td><i>is, means, is called, refers to, that is, in other words</i>; commas, dashes, ( )</td><td>The farmers worried about the <b>drought</b>, <span class="hl1">a long time with little or no rain</span>.</td></tr>
                    <tr><td><b>2. Synonym</b></td><td>${T.S.tells}</td><td><i>or, too, also, as well, another word for</i></td><td>Dad will <b>mend</b>, <span class="hl1">or fix</span>, the torn sleeve.</td></tr>
                    <tr><td><b>3. Antonym (contrast)</b></td><td>${T.A.tells}</td><td><i>but, however, unlike, although, while, whereas, yet, instead of, rather than</i></td><td>Yesterday was <span class="hl2">bright and sunny</span>, but today is <b>gloomy</b>.</td></tr>
                    <tr><td><b>4. Example</b></td><td>${T.E.tells}</td><td><i>such as, like, for example, for instance, including</i></td><td>She painted with <b>vivid</b> colors such as <span class="hl3">hot pink, lime green and electric blue</span>.</td></tr>
                    <tr><td><b>5. Explanation</b></td><td>${T.X.tells}</td><td>often none — read on</td><td>Some bears <b>hibernate</b>. <span class="hl3">They sleep through the whole winter in a den.</span></td></tr>
                    <tr><td><b>6. Cause and effect</b></td><td>${T.C.tells}</td><td><i>because, since, so, so … that, as a result, therefore</i></td><td>The sand was <b>scorching</b>, so <span class="hl4">we hopped across it to keep from burning our feet</span>.</td></tr>
                    <tr><td><b>7. General</b></td><td>${T.G.tells}</td><td>none — picture the scene</td><td>The <b>clumsy</b> puppy <span class="hl4">tripped over its own paws and knocked over its bowl</span>.</td></tr></table>
                    <div class="la-tip"><b>Remember the seven:</b> <i>Dogs Seldom Ask Every Explorer Calmly for Gum</i> — Definition, Synonym,
                    Antonym, Example, Explanation, Cause and effect, General.</div>`,
            },
            {
                h: 'Punctuation signals: the hug',
                html: `<p>Sometimes the signal is not a word at all. A pair of <b>commas</b>, a pair of <b>dashes</b> or a pair of
                    <b>parentheses</b> can wrap around a meaning like a hug.</p>
                    <div class="la-rule">Commas, dashes and brackets are little hugs around the meaning.</div>
                    <ul><li>The <b>curator</b><span class="hl1">, the person in charge of a museum’s collection,</span> showed us the fossils.</li>
                    <li>Water is <b>essential</b> <span class="hl1">— absolutely necessary —</span> for every living thing.</li>
                    <li>An owl nested in a <b>hollow</b> log <span class="hl1">(a log with an empty space inside it)</span>.</li></ul>
                    <div class="la-cols"><div><h4>Definition or synonym?</h4>If the writer gives a whole <b>phrase</b> that explains the word, it is a
                    <b>definition</b> clue (<i>drought, a long time with little or no rain</i>). If the writer gives just <b>one familiar word</b> that
                    means the same, it is a <b>synonym</b> clue (<i>enormous, or huge</i>).</div>
                    <div><h4>Careful with commas!</h4>Commas in a <b>list</b> are not a hug. In <i>such as forks, spoons and ladles</i>, the commas
                    separate examples. Only a pair of commas that wraps around a meaning is a definition signal.</div></div>`,
            },
            {
                h: 'Flip it, and name the group',
                html: `<p><b>Antonym clues</b> tell you what the word is <b>not</b>. Find the opposite idea, then flip it.</p>
                    <div class="la-model">Wolves <span class="hl2">live and hunt in packs</span>, but a tiger is <b>solitary</b>.<br>
                    Opposite idea: in packs (together). Flip it → <b>solitary</b> = living alone.</div>
                    <div class="la-warn"><b>The flip trap:</b> the most common mistake is choosing the meaning of the <i>contrasting</i> words.
                    “Solitary means living in a group” is backwards! When you see <i>but, unlike, however</i> or <i>whereas</i>, your answer must be the
                    <b>opposite</b> of the clue.</div>
                    <p><b>Example clues</b> give a list. Ask: “What do <b>all</b> these examples have in common?”</p>
                    <div class="la-model"><b>Brittle</b> things include <span class="hl3">dry twigs, eggshells and thin ice</span>.<br>
                    Twigs? Eggshells? Ice? They all <b>snap or crack easily</b>. So <b>brittle</b> = hard but easily broken.</div>
                    <div class="la-warn"><b>Don’t take one example for the whole group.</b> Brittle does not mean “white” (eggshells) or “cold” (ice).
                    And don’t go too broad: “things in nature” is true, but it does not tell you what makes them brittle.</div>`,
            },
            {
                h: 'Clues next door: explanation and cause and effect',
                html: `<p>Some clues are not in the same sentence. The writer uses the word, then <b>explains</b> it in the next sentence.</p>
                    <div class="la-model">The volcano is <b>dormant</b>. <span class="hl3">It has not erupted for hundreds of years, but it could wake up again someday.</span></div>
                    <div class="la-cols"><div><h4>Definition</h4>The meaning is <b>stated</b>, right next to the word: <i>means, is called</i>, or a hug.</div>
                    <div><h4>Explanation</h4>The writer <b>describes</b> it — what it does, what it is like — usually in the next sentence or after a colon. You put the details together.</div></div>
                    <p><b>Cause-and-effect clues</b> connect the word to a reason or a result. Ask: “What would <i>cause</i> that?” or “What would <i>happen</i> because of that?”</p>
                    <div class="la-model">Fish are <b>abundant</b> in this lake; <span class="hl4">as a result, everyone caught plenty</span>.<br>
                    Everyone caught plenty <i>because</i> there were lots of fish → abundant = more than enough.</div>
                    <div class="la-warn"><b>Don’t stop at the end of the line.</b> If the sentence with the word gives no help, the clue may be one sentence later.</div>`,
            },
            {
                h: 'General clues — and weak clues',
                html: `<p>Sometimes there is no signal at all. Then you add up the details: <b>who</b> is there, <b>where</b> it happens and <b>what happens next</b>.</p>
                    <div class="la-model">It took six of us holding hands to reach around the <b>immense</b> trunk of the old oak.<br>
                    Six people to reach around it? That trunk is <b>huge</b>. Immense = extremely large.</div>
                    <p>But not every sentence is a good clue. Compare:</p>
                    <table><tr><th>Weak clue</th><th>Strong clue</th></tr>
                    <tr><td>The lake was <b>tranquil</b>.</td><td>The lake was <b>tranquil</b> at sunrise, and the woods around it were calm and still as well.</td></tr>
                    <tr><td>Dad gave the dog a <b>morsel</b>.</td><td>Dad gave the dog a <b>morsel</b>, one tiny bite of his sandwich.</td></tr></table>
                    <p>“The lake was tranquil” could mean cold, deep, pretty or muddy — the sentence does not say. When the evidence is thin, make a
                    careful guess, read on, and look the word up.</p>`,
            },
            {
                h: 'Check it: the swap test',
                html: `<p>A guess is not finished until you <b>check</b> it. Put your meaning in place of the word and reread.</p>
                    <div class="la-model">We were <b>famished</b> after skipping lunch, so we ate three bowls of soup each.<br>
                    Try “famous”: <i>We were famous after skipping lunch…</i> ✘ Nonsense.<br>
                    Try “very hungry”: <i>We were very hungry after skipping lunch, so we ate three bowls of soup each.</i> ✔</div>
                    <ul><li><b>Same kind of word.</b> An action word needs an action meaning: <i>dawdle</i> means “to move slowly,” not “slow.”</li>
                    <li><b>Look-alike trap.</b> A new word that <i>looks</i> like one you know may mean something else: <i>famished</i> is not <i>famous</i>.</li>
                    <li><b>Topic trap.</b> A meaning that fits the topic but not the sentence: in a story about a storm, not every new word means “rain.”</li></ul>
                    <div class="la-tip"><b>Nonsense-word practice:</b> “I opened my <i>blorp</i> and held it over my head to keep the rain off.” You know
                    <i>blorp</i> must mean <b>umbrella</b> — the clues did all the work!</div>`,
            },
            {
                h: 'Plant your own clues',
                html: `<p>Good writers help their readers. When you use a word your reader may not know, <b>plant a clue</b>: add a definition, a
                    synonym, an opposite, examples or a reason.</p>
                    <table><tr><th>Could-be-anything sentence ✘</th><th>Show sentence ✔</th></tr>
                    <tr><td>I was <b>famished</b>.</td><td>I was so <b>famished</b> that I ate three sandwiches and an apple.</td></tr>
                    <tr><td>The room was <b>spacious</b>.</td><td>Our old room was tiny, but the new one is <b>spacious</b>.</td></tr></table>
                    <div class="la-key"><b>Clue hunter’s checklist</b><br>
                    1. Read the whole sentence, plus one before and one after.<br>
                    2. Find the evidence and name the clue (and its signal).<br>
                    3. Flip contrast clues; name the group for examples.<br>
                    4. Swap your meaning in. Does it make sense? Is it the same kind of word?<br>
                    5. Use the word in a show sentence of your own.</div>`,
            },
        ],
        summary: [
            { topic: 'Where to look', points: ['The whole sentence, plus the one before and the one after', 'Signal words and punctuation that hugs a meaning'] },
            { topic: 'Seven clues', points: ['Definition (means, is called, commas, dashes) · Synonym (or, too)', 'Antonym (but, unlike, however) — flip it', 'Example (such as, like) — name the group', 'Explanation (details, often next sentence) · Cause and effect (because, so) · General (add it up)'] },
            { topic: 'Check it', points: ['Swap your meaning into the sentence', 'Same kind of word; beware look-alikes and topic traps'] },
            { topic: 'Strong or weak', points: ['A weak clue fits many meanings — read on or look it up', 'When you write, plant a clue in a show sentence'] },
        ],
        examples: [
            {
                title: 'Name the clue', q: 'The river became a <b>torrent</b> — a fast, wild rush of water — after the storm. What kind of clue is this, and what does <b>torrent</b> mean?',
                steps: ['Look right next to the word: a pair of dashes wraps around some words.', 'The dashes hug a whole phrase that tells the meaning: “a fast, wild rush of water.”', 'A phrase that tells the meaning is a <b>definition</b> clue.', 'Swap it in: “The river became a fast, wild rush of water after the storm.” ✔'],
                answer: 'Definition clue; <b>torrent</b> = a fast, wild rush of water',
            },
            {
                title: 'Flip it', q: 'Last year the garden was thick with flowers, but this year it is <b>sparse</b>. What does <b>sparse</b> mean?',
                steps: ['Signal word: <i>but</i> — a contrast (antonym) clue.', 'The opposite idea: “thick with flowers.”', 'Flip it: not thick, so only a few, spread far apart.', 'Trap to avoid: “full of flowers” is the meaning of the contrasting words, not of <i>sparse</i>.'],
                answer: '<b>sparse</b> = few and spread out; thin',
            },
            {
                title: 'Name the group', q: '<b>Precious metals</b>, such as gold, silver and platinum, are used to make jewelry and coins. What are precious metals?',
                steps: ['Signal words: <i>such as</i> — an example clue.', 'What do gold, silver and platinum all have in common? They are rare, costly metals.', 'Not too narrow: “gold” is only one example.', 'Not too broad: iron is a metal too, but it is not precious.'],
                answer: 'rare metals that are worth a lot of money',
            },
            {
                title: 'Nonsense-word detective', q: 'I poured cereal into a <b>flump</b> and added milk. What real word must <b>flump</b> stand for?',
                steps: ['Ask what the sentence tells you: cereal is poured into it, and milk is added.', 'What do you pour cereal and milk into? A bowl.', 'Swap it in: “I poured cereal into a bowl and added milk.” ✔'],
                answer: '<b>bowl</b>',
            },
            {
                title: 'The clue next door', q: '<sup>1</sup>The <b>estuary</b> was full of life. <sup>2</sup>There, the fresh water of the river mixes with the salty water of the sea, and crabs, fish and birds find plenty of food. Which sentence holds the clue, and what is an estuary?',
                steps: ['Sentence 1 uses the word but gives no clue — keep reading!', 'Sentence 2 describes the place: river water mixing with sea water.', 'The writer explains with details in the next sentence — an <b>explanation</b> clue.'],
                answer: 'Sentence 2; an <b>estuary</b> is the place where a river meets the sea',
            },
            {
                title: 'Enough evidence?', q: 'Which sentence lets a reader work out what <b>morsel</b> means? (A) Dad gave the dog a morsel. (B) Dad gave the dog a morsel, one tiny bite of his sandwich.',
                steps: ['Sentence A: a morsel could be a toy, a bone, a bath, a hug… no clue.', 'Sentence B: the comma introduces “one tiny bite of his sandwich” — a definition clue.', 'Only B gives the reader enough evidence.'],
                answer: '(B) — a <b>morsel</b> is a tiny bite of food',
            },
            {
                title: 'Plant a clue', q: 'Write a sentence that uses <b>ramshackle</b> (falling apart; badly built) with an antonym clue.',
                steps: ['An antonym clue needs a contrast signal such as <i>but</i> or <i>unlike</i>.', 'Pick an opposite idea: strong and well built.', 'Put the opposite next to the word with the signal between them.'],
                answer: '“Our new tree house is strong and solid, <b>but</b> the old one was <b>ramshackle</b>.”',
            },
        ],
        practice: [
            {
                id: 'name-clue', name: 'Name the clue', level: 1,
                directions: 'Read the sentence. What kind of context clue helps you understand the word in bold? Circle the letter.',
                gen(rng) {
                    const e = rng.pick(BANK);
                    return {
                        q: bold(e.s),
                        ans: LA.mc(null, T[e.t].name, TYPE_CHOICES, { keepOrder: true }),
                        hint: e.two ? 'Read BOTH sentences. Is there a signal word? Does the second sentence describe the word?' : 'Look for a signal word or punctuation that hugs a meaning. No signal? Then add up the details.',
                        sol: `${evid(e)} ${T[e.t].tells}${e.sig ? ` Signal: <i>${e.sig}</i>.` : ''} <b>${low(e.w)}</b> means “${e.m}.”`,
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'signal-word', name: 'Copy the signal', level: 1,
                directions: 'Write the signal word or words in the sentence that point to the clue.',
                gen(rng) {
                    const e = rng.pick(BANK.filter(x => x.sig && x.t !== 'X'));
                    return {
                        q: bold(e.s),
                        ans: LA.text(e.sig, [e.sig, ...(e.alt || [])]),
                        hint: `This is a${/^[AE]/.test(T[e.t].name) ? 'n' : ''} ${low(T[e.t].name)} clue. Signals for this kind: ${T[e.t].sig}.`,
                        sol: `The signal is <b>${e.sig}</b>. It points to the clue “${e.ev},” which shows that <b>${low(e.w)}</b> means “${e.m}.”`,
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'told-meaning', name: 'The writer tells you', level: 1,
                directions: 'The meaning is given right in the sentence. Circle the letter of the meaning of the word in bold.',
                gen(rng) {
                    const e = rng.pick(byType('D', 'S'));
                    return {
                        q: `${bold(e.s)}<br>What does <b>${low(e.w)}</b> mean?`,
                        ans: LA.mc(rng, e.m, e.wrong),
                        hint: T[e.t].hint,
                        sol: meanSol(e),
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'meaning', name: 'Meaning from context', level: 2,
                directions: 'Use the clues in the sentence to work out the meaning of the word in bold. Circle the letter.',
                gen(rng) {
                    const e = rng.pick(BANK.filter(x => 'AECG'.includes(x.t) && !x.two));
                    return {
                        q: `${bold(e.s)}<br>What does <b>${low(e.w)}</b> mean?`,
                        ans: LA.mc(rng, e.m, e.wrong),
                        hint: T[e.t].hint,
                        sol: meanSol(e),
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'flip-it', name: 'Flip it', level: 2,
                directions: 'Each sentence has a contrast clue. Find the opposite idea, flip it, and circle the meaning of the word in bold.',
                gen(rng) {
                    const e = rng.pick(byType('A'));
                    return {
                        q: `${bold(e.s)}<br>The opposite idea is “${e.ev}.” So what does <b>${low(e.w)}</b> mean?`,
                        ans: LA.mc(rng, e.m, e.wrong),
                        hint: `The signal <i>${e.sig}</i> means the word is the OPPOSITE of “${e.ev}.” Don’t pick the meaning of the opposite words!`,
                        sol: `“${LA.cap(e.ev)}” is the opposite idea, so <b>${low(e.w)}</b> means “${e.m}.” “${e.wrong[0]}” is the flip trap — it describes the other side.`,
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'name-group', name: 'Name the group', level: 2,
                directions: 'Read the sentence. What do all the examples have in common? Circle the letter.',
                gen(rng) {
                    const e = rng.pick(BANK.filter(x => x.grp));
                    const [list, right, ...wrong] = e.grp;
                    return {
                        q: `${bold(e.s)}<br>What do ${list} have in common?`,
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Check each answer against EVERY example. Too narrow fits only one; too broad fits almost anything.',
                        sol: `${right} That is why <b>${low(e.w)}</b> means “${e.m}.” “${wrong[0]}” fits only some of the examples, and “${wrong[1]}” is too broad.`,
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'two-sentence', name: 'The clue next door', level: 2,
                directions: 'The clue is in the other sentence. Read both sentences, then circle the meaning of the word in bold.',
                gen(rng) {
                    const e = rng.pick(BANK.filter(x => x.two));
                    return {
                        q: `${bold(e.s)}<br>What does <b>${low(e.w)}</b> mean?`,
                        ans: LA.mc(rng, e.m, e.wrong),
                        hint: 'Don’t stop at the end of the first sentence. What does the other sentence tell you?',
                        sol: meanSol(e),
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'nonsense', name: 'Nonsense-word detective', level: 2,
                directions: 'The word in bold is made up. Use the clues to write the real word it must stand for.',
                gen(rng) {
                    const [s, show, accept, why] = rng.pick(NONSENSE);
                    const fake = s.match(/\*\*(.+?)\*\*/)[1];
                    return {
                        q: `${bold(s)}<br>What real word could replace <b>${fake}</b>?`,
                        ans: LA.text(show, accept),
                        hint: 'Ignore the made-up word. What do the other words tell you it does, or what is done with it?',
                        sol: `${why} So <b>${fake}</b> must mean <b>${show}</b>.`,
                        topic: 'ns-' + fake,
                    };
                },
            },
            {
                id: 'uses-correctly', name: 'Which sentence uses it correctly?', level: 2,
                directions: 'Read the meaning. Circle the letter of the sentence that uses the word correctly.',
                gen(rng) {
                    const [w, m, right, wrong, why] = rng.pick(USE);
                    return {
                        q: `<b>${w}</b> means “${m}.” Which sentence uses <b>${w}</b> correctly?`,
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Swap the meaning into each sentence. Which one still makes sense?',
                        sol: `Swap in “${m}” — only “${right}” makes sense. ${why}`,
                        topic: 'w-' + w,
                    };
                },
            },
            {
                id: 'enough-evidence', name: 'Enough evidence?', level: 3,
                directions: 'Which sentence gives a reader enough clues to work out the meaning of the word in bold? Circle the letter.',
                gen(rng) {
                    const e = rng.pick(BANK.filter(x => x.weak));
                    const weak = rng.pick(e.weak);
                    const w = new RegExp(`\\b${e.w}\\b`);
                    return {
                        q: `Which sentence lets a reader work out what <b>${low(e.w)}</b> means?`,
                        ans: LA.mc(rng, bold(e.s), [weak.replace(w, `<b>${e.w}</b>`)]),
                        hint: 'For each sentence, ask: could the word mean almost anything here, or do the other words pin it down?',
                        sol: `The strong sentence has a${/^[AEIOU]/.test(T[e.t].name) ? 'n' : ''} ${low(T[e.t].name)} clue — “${e.ev}” — so <b>${low(e.w)}</b> must mean “${e.m}.” The other sentence uses the word with no clue at all.`,
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'finish-clue', name: 'Finish the clue', level: 3,
                directions: 'Finish each sentence so that it gives a clue to the meaning of the word in bold. Use the signal word that ends the sentence start.',
                gen(rng) {
                    const { e, stem } = rng.pick(STEMS);
                    return {
                        q: `${stem}<br><span style="font-size:0.9em">(<b>${low(e.w)}</b> = ${e.m})</span>`,
                        ans: LA.open(`${bold(e.s)}`, [`My ending fits the signal word <i>${e.sig}</i> (a${/^[AEIOU]/.test(T[e.t].name) ? 'n' : ''} ${low(T[e.t].name)} clue).`, `A reader could work out that ${low(e.w)} means “${e.m}.”`, 'My sentence makes sense and ends with an end mark.'], { lines: 2 }),
                        hint: `The signal <i>${e.sig}</i> tells you what kind of clue to write: ${T[e.t].tells.toLowerCase()}`,
                        sol: `One good ending: “${plainS(e.s)}”`,
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'plant-clue', name: 'Plant a clue', level: 3,
                directions: 'Write your own sentence (or two) that uses the word in bold and plants the kind of clue named.',
                gen(rng) {
                    const e = rng.pick(BANK.filter(x => PLANT_HOW[x.t] && !(x.t !== 'X' && x.two)));
                    return {
                        q: `Use <b>${low(e.base)}</b> (meaning: ${e.m}) with ${PLANT_HOW[e.t]}.`,
                        ans: LA.open(bold(e.s), [`I used the word ${low(e.base)} correctly.`, `My clue is a${/^[AEIOU]/.test(T[e.t].name) ? 'n' : ''} ${low(T[e.t].name)} clue${e.t === 'X' ? '' : ' with a signal word or punctuation'}.`, `A reader who did not know ${low(e.base)} could work out its meaning from my words.`], { lines: e.t === 'X' ? 3 : 2 }),
                        hint: `${LA.cap(T[e.t].tells)} Signals: ${T[e.t].sig}.`,
                        sol: `A model answer: “${plainS(e.s)}”`,
                        topic: tag(e),
                    };
                },
            },
            {
                id: 'paragraph-hunt', name: 'Paragraph hunt', level: 3, passage: true,
                directions: 'Read the paragraph. The small numbers count the sentences. Use the clues to answer the questions about the words in bold.',
                gen(rng) {
                    const p = rng.pick(PASSAGES);
                    return {
                        title: p.title,
                        passage: `<p>${p.s.map((x, k) => `<sup>${k + 1}</sup>${bold(x)}`).join(' ')}</p>`,
                        items: p.q.map(x => passageItem(rng, x)),
                    };
                },
            },
        ],
        assignment: [['name-clue', 6], ['signal-word', 4], ['told-meaning', 3], ['meaning', 6], ['flip-it', 2], ['name-group', 2], ['two-sentence', 2], ['nonsense', 3], ['uses-correctly', 2], ['enough-evidence', 3], ['finish-clue', 2], ['plant-clue', 2], ['paragraph-hunt', 1]],
    });
})();
