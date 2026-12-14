/* Vocabulary · Step 3 · Antonyms: Opposites of Every Kind. */
(function () {
    'use strict';
    const b = LA.b;
    const pk = (x, y) => 'p-' + [x, y].sort().join('-');   // topic tag for a pair, shared by every generator

    // ── Choose the antonym: [word, antonym, a synonym (the classic wrong pick), other wrong, other wrong, meaning of word] ──
    const MATCH = [
        ['ancient', 'modern', 'old', 'famous', 'broken', 'very, very old'],
        ['brave', 'cowardly', 'bold', 'strong', 'careful', 'ready to face danger'],
        ['generous', 'stingy', 'giving', 'wealthy', 'honest', 'happy to share'],
        ['timid', 'bold', 'shy', 'quiet', 'tiny', 'shy and easily scared'],
        ['plentiful', 'scarce', 'abundant', 'tasty', 'heavy', 'more than enough'],
        ['depart', 'arrive', 'leave', 'travel', 'wait', 'to go away'],
        ['accept', 'refuse', 'take', 'open', 'borrow', 'to say yes to something offered'],
        ['expand', 'shrink', 'grow', 'stretch', 'change', 'to get bigger'],
        ['victory', 'defeat', 'win', 'game', 'prize', 'a win'],
        ['noisy', 'quiet', 'loud', 'busy', 'angry', 'full of noise'],
        ['rough', 'smooth', 'bumpy', 'hard', 'dirty', 'bumpy and uneven'],
        ['polite', 'rude', 'well-mannered', 'quick', 'shy', 'using good manners'],
        ['cheap', 'expensive', 'inexpensive', 'small', 'plain', 'costing little money'],
        ['float', 'sink', 'drift', 'swim', 'splash', 'to stay on top of water'],
        ['forget', 'remember', 'lose', 'sleep', 'hurry', 'to lose something from your memory'],
        ['capture', 'release', 'catch', 'chase', 'hunt', 'to catch and hold'],
        ['conceal', 'reveal', 'hide', 'cover', 'keep', 'to hide'],
        ['fragile', 'sturdy', 'delicate', 'broken', 'tiny', 'easy to break'],
        ['rural', 'urban', 'country', 'quiet', 'green', 'in the countryside, away from cities'],
        ['vacant', 'occupied', 'empty', 'clean', 'closed', 'empty; not being used'],
        ['frequent', 'rare', 'often', 'regular', 'quick', 'happening often'],
        ['interior', 'exterior', 'inside', 'middle', 'upper', 'the inside part'],
        ['ascend', 'descend', 'climb', 'rise', 'hover', 'to go up'],
        ['include', 'exclude', 'add', 'invite', 'contain', 'to make someone or something part of a group'],
        ['permanent', 'temporary', 'lasting', 'strong', 'final', 'lasting forever'],
        ['guilty', 'innocent', 'ashamed', 'sorry', 'angry', 'having done something wrong'],
        ['maximum', 'minimum', 'most', 'top', 'average', 'the most possible'],
        ['natural', 'artificial', 'normal', 'wild', 'healthy', 'made by nature, not by people'],
        ['private', 'public', 'secret', 'personal', 'quiet', 'just for certain people'],
        ['praise', 'criticize', 'compliment', 'cheer', 'thank', 'to say good things about someone'],
        ['create', 'destroy', 'make', 'build', 'draw', 'to make something new'],
        ['increase', 'decrease', 'grow', 'add', 'raise', 'to make bigger in number or amount'],
        ['common', 'rare', 'usual', 'ordinary', 'shared', 'found almost everywhere'],
        ['crooked', 'straight', 'bent', 'tilted', 'broken', 'bent or twisted'],
        ['foolish', 'wise', 'silly', 'funny', 'young', 'not sensible; silly'],
        ['gentle', 'rough', 'soft', 'kind', 'calm', 'soft and careful'],
        ['joy', 'sorrow', 'happiness', 'fun', 'laughter', 'great happiness'],
        ['fancy', 'plain', 'elegant', 'expensive', 'shiny', 'with lots of decoration'],
        ['loose', 'tight', 'baggy', 'floppy', 'lost', 'not held firmly; baggy'],
        ['wild', 'tame', 'fierce', 'free', 'loud', 'living in nature, not with people'],
        ['asleep', 'awake', 'resting', 'tired', 'dreaming', 'sleeping'],
        ['dangerous', 'safe', 'risky', 'scary', 'harmful', 'likely to hurt you'],
        ['cruel', 'kind', 'mean', 'angry', 'strict', 'mean and hurtful'],
        ['begin', 'finish', 'start', 'open', 'continue', 'to start'],
        ['borrow', 'lend', 'take', 'keep', 'buy', 'to take something you will give back'],
        ['sell', 'buy', 'trade', 'earn', 'offer', 'to give something away for money'],
        ['teach', 'learn', 'show', 'explain', 'help', 'to show someone how to do or know something'],
        ['entrance', 'exit', 'doorway', 'gate', 'hallway', 'the way in'],
        ['allow', 'forbid', 'let', 'permit', 'ask', 'to let someone do something'],
        ['freeze', 'melt', 'chill', 'harden', 'snow', 'to turn into ice'],
        ['enemy', 'friend', 'foe', 'rival', 'stranger', 'someone who is against you'],
        ['healthy', 'sick', 'fit', 'strong', 'hungry', 'strong and well'],
        ['thick', 'thin', 'wide', 'heavy', 'deep', 'far from one side to the other, like a fat book'],
        ['early', 'late', 'soon', 'first', 'fast', 'before the usual time'],
        ['always', 'never', 'often', 'forever', 'sometimes', 'every time'],
        ['top', 'bottom', 'peak', 'middle', 'side', 'the highest part'],
        ['above', 'below', 'over', 'beside', 'inside', 'higher than'],
        ['friendly', 'hostile', 'kind', 'polite', 'lonely', 'nice and welcoming to others'],
        ['reluctant', 'eager', 'unwilling', 'slow', 'sad', 'not wanting to do something'],
        ['bright', 'dim', 'shiny', 'glowing', 'colorful', 'giving lots of light'],
        ['deny', 'admit', 'refuse', 'argue', 'forget', 'to say something is not true'],
        ['absent', 'present', 'away', 'missing', 'late', 'not here'],
        ['attack', 'defend', 'fight', 'charge', 'chase', 'to try to hurt or beat'],
        ['empty', 'full', 'bare', 'hollow', 'open', 'with nothing inside'],
        ['failure', 'success', 'mistake', 'loss', 'problem', 'not managing to do what you tried'],
        ['together', 'apart', 'joined', 'close', 'along', 'with each other'],
        ['simple', 'complicated', 'easy', 'plain', 'quick', 'easy to understand or do'],
        ['wide', 'narrow', 'broad', 'long', 'large', 'big from side to side'],
        ['heavy', 'light', 'weighty', 'big', 'thick', 'hard to lift'],
        ['strong', 'weak', 'tough', 'big', 'brave', 'having lots of power'],
        ['laugh', 'cry', 'giggle', 'joke', 'sing', 'to make happy sounds at something funny'],
        ['win', 'lose', 'beat', 'score', 'play', 'to come first in a game'],
        ['catch', 'throw', 'grab', 'hold', 'chase', 'to take and hold something that is moving'],
        ['lost', 'found', 'missing', 'gone', 'hidden', 'not able to be found'],
        ['near', 'far', 'close', 'next', 'beside', 'close by'],
        ['question', 'answer', 'puzzle', 'problem', 'quiz', 'something you ask'],
        ['dirty', 'clean', 'messy', 'muddy', 'dusty', 'covered in dirt'],
        ['humble', 'boastful', 'modest', 'quiet', 'poor', 'not bragging about yourself'],
        ['major', 'minor', 'big', 'main', 'loud', 'big and important'],
        ['reward', 'punish', 'give', 'pay', 'thank', 'to give something for doing well'],
    ];

    // ── Type the antonym: [word, antonym, accepted, first letters] (the letters make the answer one word) ──
    const TYPE = [
        ['above', 'below', ['below', 'beneath'], 'b'], ['asleep', 'awake', [], 'a'], ['before', 'after', [], 'a'],
        ['bottom', 'top', [], 't'], ['clean', 'dirty', [], 'd'], ['deep', 'shallow', [], 'sh'], ['empty', 'full', [], 'f'],
        ['far', 'near', [], 'n'], ['first', 'last', [], 'l'], ['float', 'sink', [], 's'], ['forget', 'remember', [], 'r'],
        ['front', 'back', [], 'b'], ['heavy', 'light', [], 'l'], ['high', 'low', [], 'l'], ['inside', 'outside', [], 'o'],
        ['laugh', 'cry', [], 'c'], ['loose', 'tight', [], 't'], ['lost', 'found', [], 'f'], ['noisy', 'quiet', [], 'q'],
        ['polite', 'rude', [], 'r'], ['rough', 'smooth', [], 'sm'], ['strong', 'weak', [], 'w'], ['thick', 'thin', [], 'th'],
        ['wide', 'narrow', [], 'n'], ['wild', 'tame', [], 't'], ['win', 'lose', [], 'l'], ['always', 'never', [], 'n'],
        ['add', 'subtract', [], 's'], ['dangerous', 'safe', [], 's'], ['cruel', 'kind', [], 'k'], ['sour', 'sweet', [], 'sw'],
        ['arrive', 'leave', [], 'l'], ['give', 'take', [], 't'], ['push', 'pull', [], 'p'], ['buy', 'sell', [], 's'],
        ['enter', 'exit', [], 'e'], ['lend', 'borrow', [], 'b'], ['teach', 'learn', [], 'l'], ['question', 'answer', [], 'a'],
        ['day', 'night', [], 'n'], ['alive', 'dead', [], 'd'], ['true', 'false', [], 'f'], ['pass', 'fail', [], 'f'],
        ['whisper', 'shout', [], 'sh'], ['absent', 'present', [], 'p'], ['accept', 'refuse', ['refuse', 'reject'], 're'],
        ['ancient', 'modern', [], 'm'], ['bold', 'timid', [], 't'], ['capture', 'release', [], 'r'], ['common', 'rare', [], 'r'],
        ['create', 'destroy', [], 'd'], ['victory', 'defeat', [], 'd'], ['expand', 'shrink', [], 'sh'], ['freeze', 'melt', [], 'm'],
        ['foolish', 'wise', [], 'w'], ['generous', 'stingy', ['stingy', 'selfish'], 's'], ['guilty', 'innocent', [], 'i'],
        ['increase', 'decrease', [], 'd'], ['joy', 'sorrow', ['sorrow', 'sadness'], 's'], ['maximum', 'minimum', [], 'm'],
        ['natural', 'artificial', [], 'a'], ['plentiful', 'scarce', [], 'sc'], ['private', 'public', [], 'p'],
        ['temporary', 'permanent', [], 'p'], ['vertical', 'horizontal', [], 'h'], ['rural', 'urban', [], 'u'],
        ['interior', 'exterior', [], 'e'], ['ascend', 'descend', [], 'd'], ['conceal', 'reveal', [], 'r'],
        ['include', 'exclude', [], 'e'], ['vacant', 'occupied', [], 'o'], ['arrival', 'departure', [], 'd'],
        ['success', 'failure', [], 'f'], ['friend', 'enemy', [], 'e'], ['healthy', 'sick', ['sick', 'sickly'], 's'],
        ['early', 'late', [], 'l'], ['cheap', 'expensive', [], 'e'], ['brave', 'cowardly', [], 'c'], ['together', 'apart', [], 'a'],
        ['upstairs', 'downstairs', [], 'd'], ['minus', 'plus', [], 'p'], ['sunrise', 'sunset', [], 's'], ['shout', 'whisper', [], 'wh'],
    ];

    // ── Synonyms, antonyms or neither ──
    const SYN = [['big', 'large'], ['happy', 'glad'], ['fast', 'quick'], ['begin', 'start'], ['shout', 'yell'], ['angry', 'mad'],
        ['smart', 'clever'], ['finish', 'end'], ['gift', 'present'], ['scared', 'afraid'], ['sick', 'ill'], ['rock', 'stone'],
        ['shut', 'close'], ['couch', 'sofa'], ['hurry', 'rush'], ['simple', 'easy'], ['enormous', 'huge'], ['jump', 'leap'],
        ['damp', 'moist'], ['mend', 'repair'], ['rich', 'wealthy'], ['story', 'tale'], ['cry', 'weep'], ['grab', 'snatch'],
        ['pick', 'choose'], ['unhappy', 'sad'], ['little', 'small'], ['under', 'beneath'], ['gather', 'collect'], ['toss', 'throw'],
        ['error', 'mistake'], ['talk', 'speak'], ['tired', 'weary'], ['pal', 'friend'], ['ancient', 'old'], ['brave', 'courageous']];
    const NEITHER = [['dog', 'cat'], ['red', 'blue'], ['apple', 'banana'], ['table', 'chair'], ['fork', 'spoon'], ['salt', 'pepper'],
        ['shoe', 'sock'], ['bird', 'fish'], ['piano', 'guitar'], ['Monday', 'Friday'], ['square', 'circle'], ['thunder', 'lightning'],
        ['cup', 'plate'], ['sing', 'dance'], ['north', 'east'], ['winter', 'spring'], ['kitten', 'puppy'], ['three', 'seven'],
        ['carrot', 'potato'], ['rain', 'snow'], ['bread', 'butter'], ['happy', 'hungry'], ['tall', 'green'], ['run', 'jump'],
        ['car', 'truck'], ['read', 'sleep'], ['lion', 'tiger'], ['milk', 'juice'], ['pencil', 'crayon'], ['ocean', 'lake']];

    // ── Three kinds of opposites ──
    const KIND = {
        slide: [['hot', 'cold'], ['big', 'small'], ['fast', 'slow'], ['happy', 'sad'], ['easy', 'hard'], ['loud', 'quiet'],
            ['heavy', 'light'], ['old', 'young'], ['tall', 'short'], ['wide', 'narrow'], ['deep', 'shallow'], ['rich', 'poor'],
            ['strong', 'weak'], ['thick', 'thin'], ['bright', 'dim'], ['cheap', 'expensive'], ['wet', 'dry'], ['near', 'far'],
            ['long', 'short'], ['clean', 'dirty'], ['full', 'empty'], ['smooth', 'rough'], ['early', 'late'], ['kind', 'cruel'],
            ['high', 'low'], ['always', 'never'], ['warm', 'cool'], ['good', 'bad'], ['safe', 'dangerous']],
        either: [['alive', 'dead'], ['on', 'off', 'a light switch'], ['true', 'false', 'a sentence'], ['pass', 'fail', 'a test'],
            ['present', 'absent', 'at school'], ['odd', 'even', 'numbers'], ['guilty', 'innocent'], ['legal', 'illegal'],
            ['fiction', 'nonfiction', 'books'], ['living', 'nonliving'], ['sink', 'float', 'in water'], ['hit', 'miss', 'a target'],
            ['obey', 'disobey'], ['heads', 'tails', 'a tossed coin'], ['yes', 'no'], ['open', 'closed', 'a store'],
            ['locked', 'unlocked', 'a door'], ['lit', 'unlit', 'a candle'], ['inside', 'outside', 'the house']],
        turn: [['push', 'pull'], ['enter', 'exit'], ['buy', 'sell'], ['give', 'take'], ['lend', 'borrow'], ['teach', 'learn'],
            ['arrive', 'depart'], ['tie', 'untie'], ['pack', 'unpack'], ['fill', 'empty'], ['raise', 'lower'], ['throw', 'catch'],
            ['send', 'receive'], ['inhale', 'exhale'], ['appear', 'disappear'], ['fold', 'unfold'], ['wrap', 'unwrap'],
            ['connect', 'disconnect'], ['load', 'unload'], ['freeze', 'melt'], ['import', 'export'], ['ask', 'answer'],
            ['come', 'go'], ['button', 'unbutton'], ['zip', 'unzip']],
    };
    const KIND_CHOICES = ['Sliding: there are in-between words', 'Either-or: nothing in between', 'Turn-around: one undoes or answers the other'];
    const KIND_ANS = { slide: KIND_CHOICES[0], either: KIND_CHOICES[1], turn: KIND_CHOICES[2] };
    const KIND_ITEMS = [];
    for (const k in KIND) for (const p of KIND[k]) KIND_ITEMS.push([k, ...p]);

    // ── Prefix and suffix opposites in context: [base, right, wrong, wrong, sentence] ──
    const PREFIX = [
        ['legible', 'illegible', 'unlegible', 'inlegible', 'Nobody could read the note because the handwriting was ___.'],
        ['possible', 'impossible', 'unpossible', 'inpossible', 'Lifting the piano by myself was ___.'],
        ['honest', 'dishonest', 'unhonest', 'inhonest', 'Copying a friend\'s test answers is ___.'],
        ['patient', 'impatient', 'unpatient', 'dispatient', 'The ___ driver honked as soon as the light turned green.'],
        ['polite', 'impolite', 'dispolite', 'inpolite', 'It is ___ to talk with your mouth full.'],
        ['visible', 'invisible', 'unvisible', 'disvisible', 'The ink stayed ___ until we shone a special light on it.'],
        ['regular', 'irregular', 'unregular', 'inregular', 'The lake has an ___ shape, full of bays and points.'],
        ['responsible', 'irresponsible', 'unresponsible', 'inresponsible', 'Leaving the gate open so the dog ran off was ___.'],
        ['legal', 'illegal', 'unlegal', 'inlegal', 'It is ___ to park in front of a fire hydrant.'],
        ['logical', 'illogical', 'inlogical', 'dislogical', 'Wearing a snowsuit to the beach in July would be ___.'],
        ['agree', 'disagree', 'unagree', 'inagree', 'My brother and I often ___ about which movie to watch.'],
        ['appear', 'disappear', 'unappear', 'inappear', 'The magician made the coin ___ into thin air.'],
        ['obey', 'disobey', 'unobey', 'inobey', 'Young puppies sometimes ___ their owners.'],
        ['like', 'dislike', 'unlike', 'inlike', 'I ___ the taste of olives, so I pick them off my pizza.'],
        ['connect', 'disconnect', 'unconnect', 'inconnect', 'Please ___ the charger when the tablet is full.'],
        ['loyal', 'disloyal', 'unloyal', 'inloyal', 'Telling the other team our secret plays would be ___.'],
        ['approve', 'disapprove', 'unapprove', 'inapprove', 'Mom will ___ if we eat cookies right before dinner.'],
        ['lucky', 'unlucky', 'dislucky', 'inlucky', 'We were ___: it rained on the only day of our camping trip.'],
        ['familiar', 'unfamiliar', 'disfamiliar', 'infamiliar', 'On the first day at the new school, every face was ___.'],
        ['comfortable', 'uncomfortable', 'discomfortable', 'incomfortable', 'The wet socks felt cold and ___.'],
        ['usual', 'unusual', 'disusual', 'inusual', 'Snow in May is very ___ where we live.'],
        ['tidy', 'untidy', 'distidy', 'intidy', 'My room was so ___ that I could not find my shoes.'],
        ['safe', 'unsafe', 'dissafe', 'insafe', 'The thin ice on the pond was ___ to walk on.'],
        ['lock', 'unlock', 'dislock', 'inlock', 'Use the silver key to ___ the back door.'],
        ['pack', 'unpack', 'dispack', 'inpack', 'After the trip, we had to ___ our suitcases.'],
        ['known', 'unknown', 'disknown', 'inknown', 'The name of the person who painted this old picture is ___.'],
        ['certain', 'uncertain', 'discertain', 'incertain', 'I am ___ whether it will rain, so I will bring a jacket just in case.'],
        ['pleasant', 'unpleasant', 'displeasant', 'inpleasant', 'The skunk left an ___ smell in the yard.'],
        ['correct', 'incorrect', 'uncorrect', 'discorrect', 'Two of my answers were ___, so I fixed them.'],
        ['complete', 'incomplete', 'uncomplete', 'discomplete', 'The puzzle was ___ because three pieces were missing.'],
        ['expensive', 'inexpensive', 'unexpensive', 'disexpensive', 'The tickets were ___, only two dollars each.'],
        ['active', 'inactive', 'unactive', 'disactive', 'The volcano has been ___ for a thousand years.'],
        ['perfect', 'imperfect', 'unperfect', 'inperfect', 'The vase was ___ because it had a tiny chip.'],
        ['mature', 'immature', 'unmature', 'inmature', 'Throwing a tantrum over a board game is ___.'],
        ['fiction', 'nonfiction', 'unfiction', 'disfiction', 'A true book about real sharks is ___.'],
        ['living', 'nonliving', 'disliving', 'inliving', 'Rocks and water are ___ things.'],
        ['toxic', 'nontoxic', 'untoxic', 'distoxic', 'This paint is ___, so it is safe for little kids.'],
        ['equal', 'unequal', 'disequal', 'imequal', 'The teams were ___: one had eight players and the other had five.'],
        ['careful', 'careless', 'uncareful', 'discareful', 'Leaving your bike out in the rain was ___.'],
        ['harmful', 'harmless', 'disharmful', 'inharmful', 'Don\'t worry, that little garden snake is ___.'],
        ['useful', 'useless', 'disuseful', 'inuseful', 'A pen with no ink is ___.'],
        ['fearful', 'fearless', 'disfearful', 'infearful', 'The ___ firefighter climbed the tall ladder without slowing down.'],
        ['thoughtful', 'thoughtless', 'disthoughtful', 'inthoughtful', 'Forgetting my best friend\'s birthday was ___.'],
        ['powerful', 'powerless', 'dispowerful', 'inpowerful', 'Without its batteries, the robot was ___.'],
        ['helpful', 'unhelpful', 'helpless', 'dishelpful', 'The map was ___ because it showed the wrong town.'],
    ];
    const PFX_MEAN = { un: 'not / the opposite of', dis: 'not / the opposite of', in: 'not', im: 'not', il: 'not', ir: 'not', non: 'not' };

    // ── Same kind of word: [word, kind, antonym, wrong (other kinds of word)…] ──
    const POS = [
        ['arrival', 'noun', 'departure', 'depart', 'gone'],
        ['happy', 'adjective', 'sad', 'sadness', 'sadly'],
        ['success', 'noun', 'failure', 'fail', 'unsuccessful'],
        ['victory', 'noun', 'loss', 'lose', 'lost'],
        ['quickly', 'adverb', 'slowly', 'slow', 'slowness'],
        ['strength', 'noun', 'weakness', 'weak', 'weaken'],
        ['kindness', 'noun', 'cruelty', 'cruel', 'cruelly'],
        ['brave', 'adjective', 'cowardly', 'coward', 'cowardice'],
        ['safety', 'noun', 'danger', 'dangerous', 'unsafe'],
        ['loudly', 'adverb', 'quietly', 'quiet', 'quietness'],
        ['joy', 'noun', 'sorrow', 'sad', 'unhappy'],
        ['careful', 'adjective', 'careless', 'carelessness', 'carelessly'],
        ['truth', 'noun', 'lie', 'false', 'untrue'],
        ['rich', 'adjective', 'poor', 'poverty', 'poorly'],
        ['wealth', 'noun', 'poverty', 'poor', 'poorly'],
        ['winner', 'noun', 'loser', 'lose', 'lost'],
        ['buyer', 'noun', 'seller', 'sell', 'sold'],
        ['noisy', 'adjective', 'quiet', 'quietly', 'silence'],
        ['silence', 'noun', 'noise', 'noisy', 'loud'],
        ['accept', 'verb', 'refuse', 'refusal', 'unwilling'],
        ['generous', 'adjective', 'stingy', 'stinginess', 'greed'],
        ['darkness', 'noun', 'brightness', 'bright', 'brightly'],
        ['tall', 'adjective', 'short', 'shortness', 'shorten'],
        ['presence', 'noun', 'absence', 'absent', 'away'],
        ['weakly', 'adverb', 'strongly', 'strong', 'strength'],
        ['difficult', 'adjective', 'easy', 'ease', 'easily'],
        ['difficulty', 'noun', 'ease', 'easy', 'easily'],
        ['correctly', 'adverb', 'incorrectly', 'incorrect', 'error'],
        ['polite', 'adjective', 'rude', 'rudely', 'rudeness'],
        ['politely', 'adverb', 'rudely', 'rude', 'rudeness'],
        ['enemy', 'noun', 'friend', 'friendly', 'befriend'],
        ['sadness', 'noun', 'happiness', 'happy', 'happily'],
        ['arrive', 'verb', 'depart', 'departure', 'gone'],
        ['heavy', 'adjective', 'light', 'lightly', 'lighten'],
        ['danger', 'noun', 'safety', 'safe', 'safely'],
        ['cruelty', 'noun', 'kindness', 'kind', 'kindhearted'],
        ['honest', 'adjective', 'dishonest', 'dishonesty', 'dishonestly'],
        ['beginning', 'noun', 'ending', 'end', 'final'],
        ['visible', 'adjective', 'invisible', 'invisibility', 'invisibly'],
        ['patiently', 'adverb', 'impatiently', 'impatient', 'impatience'],
    ];
    const POS_ART = { noun: 'a noun (a naming word)', verb: 'a verb (an action word)', adjective: 'an adjective (a describing word)', adverb: 'an adverb (it tells how)' };

    // ── One word, two opposites: [word, sentence (word in bold), right antonym, the other meaning's antonym, another wrong] ──
    const TWO = [
        ['light', 'This backpack is so **light** that I barely notice it.', 'heavy', 'dark', 'bright'],
        ['light', 'It was still **light** outside when we finished dinner.', 'dark', 'heavy', 'sunny'],
        ['hard', 'The last math question was really **hard**.', 'easy', 'soft', 'tough'],
        ['hard', 'The wooden bench was **hard** and cold.', 'soft', 'easy', 'stiff'],
        ['right', 'You got every spelling word **right**!', 'wrong', 'left', 'correct'],
        ['right', 'Turn **right** at the library to reach the park.', 'left', 'wrong', 'straight'],
        ['old', 'We traded our **old** car for one that runs better.', 'new', 'young', 'used'],
        ['old', 'The **old** man taught his grandson to fish.', 'young', 'new', 'wise'],
        ['short', 'Ava is too **short** to reach the top shelf.', 'tall', 'long', 'small'],
        ['short', 'The movie was so **short** that it ended before our popcorn did.', 'long', 'tall', 'quick'],
        ['fair', 'Taking turns is a **fair** way to share the swing.', 'unfair', 'dark', 'equal'],
        ['fair', 'The baby has **fair** hair, almost white.', 'dark', 'unfair', 'blond'],
        ['dull', 'This knife is too **dull** to cut the bread.', 'sharp', 'exciting', 'blunt'],
        ['dull', 'The speech was so **dull** that half the crowd fell asleep.', 'exciting', 'sharp', 'boring'],
        ['dull', 'The old barn was painted a **dull** gray.', 'bright', 'sharp', 'pale'],
        ['fresh', 'Nobody wanted the bread once it was no longer **fresh**.', 'stale', 'salt', 'new'],
        ['fresh', 'Trout live in **fresh** water, such as rivers and lakes.', 'salt', 'stale', 'clean'],
        ['clear', 'The sky was **clear**, so we could see every star.', 'cloudy', 'confusing', 'bright'],
        ['clear', 'Ms. Diaz gave **clear** directions, so everyone knew what to do.', 'confusing', 'cloudy', 'simple'],
        ['rough', 'The sandpaper felt **rough** on my fingers.', 'smooth', 'gentle', 'bumpy'],
        ['rough', 'Please don\'t be **rough** with the new kitten.', 'gentle', 'smooth', 'mean'],
        ['free', 'Are you **free** to play on Saturday?', 'busy', 'expensive', 'ready'],
        ['free', 'The museum is **free** on Sundays, so we don\'t need any money.', 'expensive', 'busy', 'open'],
        ['odd', 'Three, five and seven are **odd** numbers.', 'even', 'normal', 'strange'],
        ['odd', 'We heard an **odd** noise coming from the attic.', 'normal', 'even', 'strange'],
        ['wild', 'The **wild** horses ran across the plain.', 'tame', 'calm', 'free'],
        ['wild', 'The sea was **wild** during the storm.', 'calm', 'tame', 'stormy'],
        ['soft', 'I love my **soft** pillow.', 'hard', 'loud', 'fluffy'],
        ['soft', 'The band played **soft** music during dinner.', 'loud', 'hard', 'gentle'],
        ['full', 'The pitcher is **full** of lemonade.', 'empty', 'hungry', 'heavy'],
        ['full', 'After two plates of pasta, I was too **full** for dessert.', 'hungry', 'empty', 'stuffed'],
        ['hot', 'Careful, the soup is **hot**!', 'cold', 'mild', 'steaming'],
        ['hot', 'This salsa is too **hot** for me; it burns my tongue.', 'mild', 'cold', 'spicy'],
        ['deep', 'The water is **deep** at this end of the pool.', 'shallow', 'high', 'wet'],
        ['deep', 'The singer has a **deep** voice, like a rumbling drum.', 'high', 'shallow', 'loud'],
        ['left', 'Write your name in the top **left** corner.', 'right', 'arrived', 'upper'],
        ['left', 'The bus **left** the station at noon.', 'arrived', 'right', 'departed'],
        ['cold', 'Put on a hat; it is **cold** outside.', 'hot', 'friendly', 'chilly'],
        ['cold', 'The new neighbor gave us a **cold** stare and shut the door.', 'friendly', 'hot', 'unkind'],
        ['tough', 'This steak is too **tough** to chew.', 'tender', 'easy', 'chewy'],
        ['tough', 'The final level of the game was **tough**.', 'easy', 'tender', 'hard'],
    ];

    // ── Complete the contrast: [sentence with ___, answer, accepted, first letters] ──
    const CONTRAST = [
        ['The trail was narrow at first, but then it became ___.', 'wide', ['wide'], 'w'],
        ['My soup was hot, but my milk was ___.', 'cold', ['cold', 'cool', 'chilly'], 'c'],
        ['The first box was empty, but the second one was ___.', 'full', ['full'], 'f'],
        ['The tortoise is slow, but the hare is ___.', 'fast', ['fast'], 'f'],
        ['Jen whispered the secret, but Leo ___ it across the yard.', 'shouted', ['shouted'], 'sh'],
        ['The front of the house is red, but the ___ is blue.', 'back', ['back'], 'b'],
        ['The giraffe is tall, but the turtle is ___.', 'short', ['short'], 'sh'],
        ['The first question was easy, but the last one was ___.', 'hard', ['hard'], 'h'],
        ['Grandma\'s quilt is old, but my blanket is ___.', 'new', ['new'], 'n'],
        ['The kitten is tame, but the fox is ___.', 'wild', ['wild'], 'w'],
        ['My answer was wrong, but yours was ___.', 'right', ['right'], 'r'],
        ['We arrived early, but Sam arrived ___.', 'late', ['late'], 'l'],
        ['The lake is deep in the middle but ___ near the shore.', 'shallow', ['shallow'], 'sh'],
        ['The rock sank, but the cork ___.', 'floated', ['floated'], 'f'],
        ['The ice cream was sweet, but the lemon was ___.', 'sour', ['sour'], 's'],
        ['Mom bought a cheap umbrella and an ___ coat.', 'expensive', ['expensive'], 'e'],
        ['The hallway was noisy, but the library was ___.', 'quiet', ['quiet'], 'q'],
        ['I lost my mitten on Monday and ___ it on Friday.', 'found', ['found'], 'f'],
        ['Push the door to go out, and ___ it to come in.', 'pull', ['pull'], 'p'],
        ['The shop opens at nine and ___ at five.', 'closes', ['closes'], 'c'],
        ['Most days I remember my lunch, but today I ___ it.', 'forgot', ['forgot'], 'f'],
        ['The bottom shelf holds books, and the ___ shelf holds plants.', 'top', ['top'], 't'],
        ['In the race, Kai came in first and Jo came in ___.', 'last', ['last'], 'l'],
        ['The cat\'s fur is smooth, but the tree bark is ___.', 'rough', ['rough'], 'r'],
        ['This ancient vase is from long ago, but that ___ vase was made last year.', 'modern', ['modern'], 'm'],
        ['Fresh bread is soft, but bread left out for a week gets ___.', 'stale', ['stale'], 'st'],
        ['Prices went up in May and came ___ in June.', 'down', ['down'], 'd'],
        ['Water is plentiful in the rainforest but ___ in the desert.', 'scarce', ['scarce'], 'sc'],
        ['The north side of the street is sunny, but the ___ side is shady.', 'south', ['south'], 's'],
        ['Owls hunt at night, but hawks hunt during the ___.', 'day', ['day', 'daytime'], 'd'],
        ['Is the sentence true or ___?', 'false', ['false'], 'f'],
        ['The bus was crowded in the morning but almost ___ at noon.', 'empty', ['empty'], 'e'],
        ['Zara is the oldest in her family, and Ben is the ___.', 'youngest', ['youngest'], 'y'],
        ['The first part of the hike was dangerous, but the second part was ___.', 'safe', ['safe'], 's'],
        ['The movie started at six and ___ at eight.', 'ended', ['ended'], 'e'],
        ['My brother likes spinach, but I ___ it.', 'dislike', ['dislike'], 'd'],
        ['The towel was wet after swimming but ___ an hour later.', 'dry', ['dry'], 'd'],
        ['Granny sold her old bike, and Mr. Ruiz ___ it.', 'bought', ['bought'], 'b'],
        ['The puppy was asleep all morning but wide ___ at lunchtime.', 'awake', ['awake'], 'a'],
        ['A lion is fierce, but a lamb is ___.', 'gentle', ['gentle'], 'g'],
        ['Our team won on Saturday but ___ on Sunday.', 'lost', ['lost'], 'l'],
        ['The left glove was too tight, but the right one was too ___.', 'loose', ['loose'], 'l'],
        ['Dad lent me his flashlight, and I ___ Mom\'s umbrella.', 'borrowed', ['borrowed'], 'b'],
        ['The weak ice cracked, but the ___ ice held us up.', 'strong', ['strong', 'solid', 'sturdy'], 's'],
    ];

    // ── An opposite explains the word: [sentence, word, meaning, the clue word as a wrong pick, wrong, wrong] ──
    const CLUE = [
        ['Unlike his **timid** sister, Raj was bold and loved to speak up in class.', 'timid', 'shy and easily scared', 'brave and daring', 'very smart', 'tall for her age'],
        ['Water is **scarce** in the desert, but it is plentiful in the rainforest.', 'scarce', 'hard to find; not enough', 'easy to find', 'cold and fresh', 'salty'],
        ['The pyramids are **ancient**, not modern.', 'ancient', 'very, very old', 'brand-new', 'very large', 'made of stone'],
        ['The seat next to me was **vacant**, but every other seat on the bus was occupied.', 'vacant', 'empty; not being used', 'taken by someone', 'broken', 'comfortable'],
        ['The glass vase is **fragile**, but the plastic cup is sturdy and won\'t break if you drop it.', 'fragile', 'easily broken', 'strong and hard to break', 'see-through', 'expensive'],
        ['Our cat is **reluctant** to take a bath, but our dog is eager to jump into the tub.', 'reluctant', 'not wanting to do something', 'excited and ready', 'too small', 'very dirty'],
        ['The first hill was gentle, but the second was **steep**, so we had to push our bikes.', 'steep', 'rising sharply; hard to climb', 'gentle and easy', 'covered in grass', 'very far away'],
        ['Our team was **victorious** last week, but this week we were defeated.', 'victorious', 'having won', 'beaten', 'tired', 'very loud'],
        ['The puppy was **obedient** at home, but at the park it would not listen at all.', 'obedient', 'doing what you are told', 'not listening', 'playful', 'sleepy'],
        ['My jacket is **flimsy**, not sturdy like Dad\'s heavy winter coat.', 'flimsy', 'thin and weak; easily torn', 'strong and thick', 'warm', 'colorful'],
        ['The river is calm in summer but **turbulent** after the spring storms.', 'turbulent', 'moving wildly and roughly', 'calm and smooth', 'warm', 'shallow'],
        ['Some snakes are **venomous**, but many others are harmless.', 'venomous', 'able to hurt with poison', 'harmless', 'very long', 'colorful'],
        ['Mr. Park is usually **talkative**, but today he was quiet.', 'talkative', 'liking to talk a lot', 'quiet', 'sleepy', 'funny'],
        ['The old ruler was **rigid**, but the new one is flexible and bends easily.', 'rigid', 'stiff; not able to bend', 'bendy', 'long', 'made of wood'],
        ['The candle gave a **dim** light, unlike the bright lamp.', 'dim', 'not bright; a little dark', 'very bright', 'hot', 'tall'],
        ['Jamal is **punctual**, but his cousin is almost always late.', 'punctual', 'on time', 'late', 'friendly', 'tall'],
        ['The beach was **deserted** in winter, though it was crowded in July.', 'deserted', 'empty of people', 'crowded', 'sandy', 'cold'],
        ['Unlike the **humid** jungle air, desert air is very dry.', 'humid', 'damp; full of moisture', 'very dry', 'very hot', 'windy'],
        ['The first speech was **brief**, but the second one went on for an hour.', 'brief', 'short; lasting a little time', 'long', 'boring', 'loud'],
        ['Our neighbor\'s dog looks **fierce**, but it is actually gentle.', 'fierce', 'wild and ready to attack', 'gentle', 'small', 'sleepy'],
        ['The dancers were **graceful**, but I was clumsy and tripped over my own feet.', 'graceful', 'moving smoothly and beautifully', 'clumsy', 'fast', 'nervous'],
        ['The city library has a **vast** collection of books, but our class shelf holds only a few.', 'vast', 'very large', 'small', 'old', 'neat'],
        ['Mia\'s handwriting is **legible**, but mine is so messy that no one can read it.', 'legible', 'easy to read', 'messy', 'beautiful', 'small'],
        ['We expected a **tedious** car ride, but it turned out to be exciting.', 'tedious', 'long and boring', 'exciting', 'short', 'dangerous'],
        ['The milk was **spoiled**, not fresh, so we poured it out.', 'spoiled', 'gone bad', 'fresh', 'cold', 'sweet'],
        ['Unlike the **sluggish** turtle, the rabbit zipped across the yard.', 'sluggish', 'slow-moving', 'speedy', 'hard-shelled', 'hungry'],
        ['In daylight the cave entrance was **visible**, but at night it was hidden.', 'visible', 'able to be seen', 'hidden', 'dark', 'large'],
        ['Dad wanted a **permanent** marker, not one that washes off.', 'permanent', 'lasting; not coming off', 'washing off easily', 'colorful', 'thin'],
        ['Our backpacks are **identical**, but our lunchboxes are completely different.', 'identical', 'exactly the same', 'completely different', 'very heavy', 'brand-new'],
        ['The first apple was **ripe** and sweet, but the second was green and hard.', 'ripe', 'ready to eat', 'green and hard', 'very small', 'bitter'],
        ['The weather was **mild** on Monday but harsh and freezing by Friday.', 'mild', 'gentle; not too hot or too cold', 'harsh and freezing', 'windy', 'rainy'],
        ['The town is **tranquil** at night but busy and loud during the day.', 'tranquil', 'calm and peaceful', 'busy and loud', 'dark', 'far away'],
        ['A **novice** skater falls a lot, but an expert can spin and jump.', 'novice', 'a beginner', 'an expert', 'a teacher', 'a fan'],
        ['The puppy was **frail** when we found it, but now it is strong and healthy.', 'frail', 'weak and thin', 'strong', 'lost', 'muddy'],
        ['The mountain trail is **hazardous** in icy weather but safe in summer.', 'hazardous', 'dangerous', 'safe', 'beautiful', 'long'],
        ['Jo\'s directions were **vague**, but Ari\'s were clear and exact.', 'vague', 'unclear; not exact', 'clear and exact', 'wrong', 'short'],
        ['The east side of the island is green and wet, but the west side is **arid**.', 'arid', 'very dry', 'green and wet', 'sandy', 'hot'],
        ['Some days our classroom is **chaotic**, but today it was calm and orderly.', 'chaotic', 'wild and out of control', 'calm and orderly', 'cheerful', 'tired'],
    ];

    // ── Find the pair hidden in a sentence: [sentence, word, word] (exactly one antonym pair each) ──
    const FIND = [
        ['The kitten climbed up the tree but could not get down.', 'up', 'down'],
        ['My big sister carried the heavy box, and I carried the light one.', 'heavy', 'light'],
        ['Is the store open, or is it closed today?', 'open', 'closed'],
        ['The pool was shallow at one end and deep at the other.', 'shallow', 'deep'],
        ['The first puzzle was simple, but the second one was complicated.', 'simple', 'complicated'],
        ['Grandpa\'s watch is ancient, yet it keeps better time than my modern one.', 'ancient', 'modern'],
        ['We dragged the sled to the top of the hill and zoomed to the bottom.', 'top', 'bottom'],
        ['The cat stayed inside while the dog played outside.', 'inside', 'outside'],
        ['We thought the puppy was lost, but we found it under the porch.', 'lost', 'found'],
        ['The bread was soft in the middle with a hard crust.', 'soft', 'hard'],
        ['My little brother forgets his hat, but I remember mine.', 'forgets', 'remember'],
        ['The movie began at seven and ended at nine.', 'began', 'ended'],
        ['Some kids love broccoli, and some hate it.', 'love', 'hate'],
        ['Ravi had a question, and Mia knew the answer.', 'question', 'answer'],
        ['The shirt was cheap, but the shoes were expensive.', 'cheap', 'expensive'],
        ['Toni\'s cocoa was hot, but Ben\'s had gone cold.', 'hot', 'cold'],
        ['The elephant looked huge next to the tiny mouse.', 'huge', 'tiny'],
        ['We arrived at the museum at ten and departed at noon.', 'arrived', 'departed'],
        ['The snow will melt in the sun and freeze again tonight.', 'melt', 'freeze'],
        ['The fox is a wild animal, but our dog is tame.', 'wild', 'tame'],
        ['The road was smooth near town but rough in the mountains.', 'smooth', 'rough'],
        ['Please don\'t be rude to the guests; try to be polite.', 'rude', 'polite'],
        ['Our team won the morning game and lost the evening game.', 'won', 'lost'],
        ['The left sock is blue, and the right sock is green.', 'left', 'right'],
        ['Before lunch we read, and after lunch we painted.', 'before', 'after'],
        ['The candle was dim, so I opened the curtains to let in bright sunshine.', 'dim', 'bright'],
        ['My shoes were dry this morning, but now they are wet.', 'dry', 'wet'],
        ['The giraffe\'s neck is long, but the pig\'s neck is short.', 'long', 'short'],
        ['Sugar tastes sweet, and lemons taste sour.', 'sweet', 'sour'],
        ['Water vapor rises into the sky, and rain falls to the ground.', 'rises', 'falls'],
        ['The parade marched from the north end of Main Street to the south end.', 'north', 'south'],
        ['At the market, Lila\'s family sells honey and buys fresh bread.', 'sells', 'buys'],
        ['The old dog snoozed while the young puppy chewed a shoe.', 'old', 'young'],
        ['We whispered in the museum and shouted at the ball game.', 'whispered', 'shouted'],
        ['Most of the class was present, but two students were absent.', 'present', 'absent'],
        ['Grandma\'s fingers are thin, but her winter gloves are thick.', 'thin', 'thick'],
        ['Everyone yawned at the dull movie but cheered at the exciting one.', 'dull', 'exciting'],
        ['The spy tried to conceal the map, but the detective found a way to reveal it.', 'conceal', 'reveal'],
        ['The baby was crying a minute ago, and now she is laughing.', 'crying', 'laughing'],
        ['Mom pushed the cart, and my little sister pulled the wagon.', 'pushed', 'pulled'],
    ];

    // ── Flip the sentence: change both underlined words to antonyms. {word|answer/other accepted} ──
    const FLIP = [
        'The {tiny|huge/enormous/giant/big/large} puppy was {asleep|awake} on the rug.',
        'We {arrived|left/departed} at the party {early|late}.',
        'The {heavy|light} box sat on the {top|bottom} shelf.',
        'My {old|new} sneakers are very {dirty|clean}.',
        'The {noisy|quiet/silent} children played {inside|outside}.',
        'The river is {wide|narrow} and {deep|shallow} here.',
        'Leo {remembered|forgot} to {lock|unlock} the door.',
        'The {first|last} runner looked {strong|weak}.',
        'The {rough|smooth} rock felt {cold|warm/hot} in my hand.',
        'Our team {won|lost} the game, and the fans were {happy|sad/unhappy}.',
        'The {brave|cowardly/fearful/timid/scared} knight {opened|closed/shut} the gate.',
        'The store sells {cheap|expensive/costly} toys on the {lower|upper} floor.',
        'Mom {bought|sold} a {new|old/used} car.',
        'The {empty|full} glass sat on the {clean|dirty/messy} table.',
        'The road was {smooth|rough/bumpy} and {straight|crooked/curvy/winding}.',
        'The {polite|rude/impolite} boy said hello {loudly|quietly/softly}.',
        'Grandpa {pushed|pulled} the {front|back} door.',
        'The {young|old} girl {laughed|cried} at the movie.',
        'I {found|lost} my {left|right} mitten.',
        'The {sharp|dull/blunt} pencil was very {long|short}.',
        'The {loose|tight} shoes felt {comfortable|uncomfortable}.',
        'The {thick|thin} book was {easy|hard/difficult} to read.',
        'We {lost|won} the game {before|after} lunch.',
        'The {careful|careless/reckless} driver went {slowly|quickly/fast}.',
        'The {hot|cold} soup was too {sweet|sour/bitter}.',
        'My sister is {taller|shorter} than me and {older|younger} too.',
        'The {bright|dim/dark} lamp made the room feel {warm|cold/cool/chilly}.',
        'The {tame|wild} bird sat {outside|inside} its cage.',
        'The {quiet|noisy/loud} library {opens|closes} at nine.',
        'The kids {whispered|shouted/yelled} {after|before} the bell.',
        'The bread was {soft|hard} and {fresh|stale}.',
        'The water was {shallow|deep} and {warm|cold/cool}.',
        'The {healthy|sick/unhealthy/sickly} plant had {many|few} leaves.',
        'The {first|last} game {began|ended/finished} at noon.',
        'The {narrow|wide/broad} path went {up|down} the hill.',
        'Ella {always|never} eats her {sweet|sour} cherries first.',
        'The {friendly|unfriendly/hostile} dog {followed|led} us to the gate.',
    ];
    const parseFlip = s => {
        const slots = [];
        const tmpl = s.replace(/\{(\w+)\|([\w/-]+)\}/g, (_, w, alts) => { slots.push([w, alts.split('/')]); return '@' + (slots.length - 1) + '@'; });
        return { tmpl, slots };
    };

    // ── Not a pair of antonyms: [pair, why] ──
    const TRAP = [
        ...SYN.slice(0, 26).map(([x, y]) => [`${x} – ${y}`, `<i>${x}</i> and <i>${y}</i> mean nearly the SAME thing; they are synonyms.`]),
        ...NEITHER.filter(([x]) => x !== 'happy' && x !== 'tall').map(([x, y]) => [`${x} – ${y}`, `<i>${x}</i> and <i>${y}</i> are just different things, not opposites. Nothing turns ${LA.an(x)} ${x} into ${LA.an(y)} ${y}.`]),
        ['happy – sadness', '<i>happy</i> is a describing word but <i>sadness</i> is a naming word; antonyms must be the same kind of word (happy – sad).'],
        ['arrive – departure', '<i>arrive</i> is an action word but <i>departure</i> is a naming word; the true pairs are arrive – depart and arrival – departure.'],
        ['strong – weakness', '<i>strong</i> describes, <i>weakness</i> names; the true pair is strong – weak.'],
        ['quickly – slow', '<i>quickly</i> tells how; its antonym must also tell how: slowly.'],
        ['honest – unhonest', '<i>unhonest</i> is not a word; the opposite of honest is dishonest.'],
        ['possible – unpossible', '<i>unpossible</i> is not a word; the opposite of possible is impossible.'],
        ['helpful – helpless', '<i>helpless</i> means not able to help yourself; the opposite of helpful is unhelpful.'],
    ];
    const TRUE_PAIRS = TYPE.filter(([x, y]) => !['upstairs', 'minus', 'sunrise', 'shout'].includes(x)).map(([x, y]) => `${x} – ${y}`);

    // ── Order a scale: [words from low end to high end, low label, high label] ──
    const SCALES = [
        [['freezing', 'cold', 'cool', 'warm', 'hot'], 'coldest', 'hottest'],
        [['tiny', 'small', 'large', 'enormous'], 'smallest', 'biggest'],
        [['never', 'rarely', 'sometimes', 'often', 'always'], 'least often', 'most often'],
        [['silent', 'quiet', 'loud', 'deafening'], 'quietest', 'loudest'],
        [['terrible', 'bad', 'good', 'excellent'], 'worst', 'best'],
        [['crawl', 'walk', 'jog', 'sprint'], 'slowest', 'fastest'],
        [['none', 'few', 'many', 'all'], 'fewest', 'most'],
        [['dark', 'dim', 'bright', 'dazzling'], 'darkest', 'brightest'],
        [['starving', 'hungry', 'full', 'stuffed'], 'hungriest', 'fullest'],
        [['dry', 'damp', 'wet', 'soaked'], 'driest', 'wettest'],
        [['hate', 'dislike', 'like', 'love'], 'worst feeling', 'best feeling'],
        [['miserable', 'sad', 'happy', 'overjoyed'], 'saddest', 'happiest'],
        [['ancient', 'old', 'new', 'brand-new'], 'oldest', 'newest'],
        [['whisper', 'talk', 'shout'], 'quietest', 'loudest'],
        [['empty', 'half-full', 'full', 'overflowing'], 'emptiest', 'fullest'],
        [['icy', 'lukewarm', 'hot', 'boiling'], 'coldest', 'hottest'],
        [['calm', 'nervous', 'scared', 'terrified'], 'calmest', 'most frightened'],
        [['annoyed', 'angry', 'furious'], 'least angry', 'angriest'],
        [['exhausted', 'tired', 'rested'], 'most tired', 'most rested'],
    ];

    // ── Opposite day (open writing) ──
    const OPP_DAY = [
        ['two dogs who are opposites', 'Bruno is a <u>huge</u>, <u>noisy</u> dog who is <u>awake</u> before sunrise. His sister Pip is a <u>tiny</u>, <u>quiet</u> dog who is still <u>asleep</u> at noon.'],
        ['a messy bedroom and a tidy one', 'Omar\'s bedroom is <u>messy</u> and <u>dark</u>, and his toys are <u>scattered</u> on the floor. His sister\'s room is <u>tidy</u> and <u>bright</u>, and her toys are <u>gathered</u> in a basket.'],
        ['a stormy day and a calm day', 'On Monday the sky was <u>dark</u>, the wind was <u>wild</u>, and the waves were <u>huge</u>. On Tuesday the sky was <u>bright</u>, the wind was <u>calm</u>, and the waves were <u>tiny</u>.'],
        ['twins who are opposites', 'Lena is <u>loud</u> and <u>messy</u>, and she always arrives <u>late</u>. Her twin, Lara, is <u>quiet</u> and <u>neat</u>, and she always arrives <u>early</u>.'],
        ['an ancient castle and a modern apartment', 'The <u>ancient</u> castle is <u>cold</u> and <u>dark</u> inside. The <u>modern</u> apartment is <u>warm</u> and <u>bright</u> inside.'],
        ['a mouse and an elephant', 'The mouse is <u>small</u>, <u>light</u> and <u>fast</u>. The elephant is <u>big</u>, <u>heavy</u> and <u>slow</u>.'],
        ['a summer afternoon and a winter night', 'A summer afternoon is <u>hot</u>, <u>sunny</u> and <u>long</u>. A winter night is <u>cold</u>, <u>dark</u> and... <u>short</u>? No — winter nights are long! I will use: a summer afternoon is <u>hot</u>, <u>bright</u> and <u>noisy</u>; a winter night is <u>cold</u>, <u>dark</u> and <u>quiet</u>.'],
        ['a tortoise and a hare', 'The tortoise is <u>slow</u> but <u>patient</u>, and he <u>won</u> the race. The hare is <u>fast</u> but <u>impatient</u>, and he <u>lost</u> the race.'],
        ['a young sapling and an old oak tree', 'The <u>young</u> sapling is <u>short</u> and has <u>thin</u> branches. The <u>old</u> oak is <u>tall</u> and has <u>thick</u> branches.'],
        ['a giant and an elf', 'The giant is <u>tall</u> and <u>clumsy</u>, and his voice is <u>deep</u>. The elf is <u>short</u> and <u>graceful</u>, and her voice is <u>high</u>.'],
        ['a beach in July and the same beach in January', 'In July the beach is <u>crowded</u> and <u>hot</u>, and the snack shop is <u>open</u>. In January the beach is <u>empty</u> and <u>cold</u>, and the snack shop is <u>closed</u>.'],
        ['two cats who are opposites', 'Smudge is a <u>lazy</u>, <u>chubby</u> cat who is <u>friendly</u> to everyone. Zip is an <u>active</u>, <u>skinny</u> cat who is <u>unfriendly</u> to strangers.'],
        ['the classroom during a test and during a party', 'During the test the room was <u>silent</u>, everyone looked <u>serious</u>, and the desks were <u>apart</u>. During the party the room was <u>noisy</u>, everyone looked <u>cheerful</u>, and the desks were pushed <u>together</u>.'],
        ['two lunches: one you love and one you dislike', 'My favorite lunch is <u>warm</u>, <u>crunchy</u> and <u>sweet</u>. The lunch I dislike is <u>cold</u>, <u>soggy</u> and <u>sour</u>.'],
    ];

    LA.register({
        course: 'vocabulary',
        id: 3,
        goals: [
            'Know what an <b>antonym</b> is, and why it must be the same kind of word (<i>happy – sad</i>, not <i>happy – sadness</i>).',
            'Tell <b>sliding</b>, <b>either-or</b> and <b>turn-around</b> opposites apart, and put words on a scale.',
            'Make opposites with <b>un-, dis-, in-/im-/il-/ir-, non-</b> and <b>-less</b>, and know what the new word means.',
            'Choose the right opposite for a word with two meanings (<i>light</i> → heavy or dark?).',
            'Use an opposite to figure out or explain a new word.',
        ],
        reminder: 'Antonyms = opposite meaning, same kind of word. Sliding opposites have words in between (cold – cool – warm – hot); either-or opposites do not (alive/dead); turn-around opposites undo each other (push/pull). Find the meaning first, then its opposite.',
        tutorial: [
            {
                h: 'What is an antonym?',
                html: `<p>An <b>antonym</b> is a word that means the <b>opposite</b> of another word. <i>Hot</i> and <i>cold</i> are antonyms.
                    So are <i>arrive</i> and <i>leave</i>, and <i>question</i> and <i>answer</i>.</p>
                    <div class="la-key"><b>ANT</b>onym starts like <b>ANTI</b>, which means "against." The words stand against each other.
                    <b>S</b>ynonym starts like <b>S</b>ame: synonyms mean nearly the same.</div>
                    <p>There is one more rule: antonyms are the <b>same kind of word</b>. A describing word pairs with a describing word,
                    an action word with an action word, a naming word with a naming word.</p>
                    <table><tr><th>Kind of word</th><th>Antonym pair</th><th>NOT a pair</th></tr>
                    <tr><td>describing (adjective)</td><td>happy – sad</td><td>happy – sadness</td></tr>
                    <tr><td>action (verb)</td><td>arrive – depart</td><td>arrive – departure</td></tr>
                    <tr><td>naming (noun)</td><td>arrival – departure</td><td>arrival – depart</td></tr>
                    <tr><td>telling how (adverb)</td><td>quickly – slowly</td><td>quickly – slow</td></tr></table>
                    <div class="la-tip"><b>Swap test:</b> put the antonym in the same spot in the sentence. <i>The puppy was <u>happy</u>.</i> →
                    <i>The puppy was <u>sad</u>.</i> Still a good sentence, now with the opposite meaning. <i>The puppy was <u>sadness</u></i>
                    does not work, so <i>sadness</i> is not the antonym of <i>happy</i>.</div>`,
            },
            {
                h: 'Kind 1: Sliding opposites (with a middle)',
                html: `<p>Many opposites sit at the two ends of a <b>scale</b>, like the two ends of a thermometer. There are words in between.</p>
                    <div class="la-chips"><span>freezing</span><span>cold</span><span>cool</span><span>warm</span><span>hot</span></div>
                    <div class="la-chips"><span>tiny</span><span>small</span><span>large</span><span>enormous</span></div>
                    <div class="la-chips"><span>never</span><span>rarely</span><span>sometimes</span><span>often</span><span>always</span></div>
                    <p>Because there is a middle, <b>"not hot" does not have to mean cold</b>. Bath water that is not hot might be warm.
                    A test that is not easy might be just a little tricky, not hard.</p>
                    <div class="la-rule">Sliding test: can you say <b>very</b> ___ or <b>a little</b> ___? Are there words in between? Then it slides.</div>
                    <div class="la-tip">To order words on a scale, first find the two ends. Then ask of each middle word: "Is it closer to this end or that end?"</div>`,
            },
            {
                h: 'Kind 2: Either-or opposites (no middle)',
                html: `<p>Some opposites have <b>nothing in between</b>. If it is not one, it must be the other.</p>
                    <table><tr><th>Pair</th><th>Why there is no middle</th></tr>
                    <tr><td>alive – dead</td><td>A plant cannot be "a little bit dead and a little bit alive."</td></tr>
                    <tr><td>on – off</td><td>A light switch is one or the other.</td></tr>
                    <tr><td>true – false</td><td>If a sentence is not true, it is false.</td></tr>
                    <tr><td>odd – even</td><td>Every whole number is one or the other.</td></tr>
                    <tr><td>pass – fail</td><td>If you did not pass the test, you failed it.</td></tr>
                    <tr><td>present – absent</td><td>At roll call, you are here or you are not.</td></tr></table>
                    <div class="la-rule">Either-or test: "If it is NOT ___, then it MUST be ___." If that is always true, the pair is either-or.</div>
                    <div class="la-warn"><b>Careful:</b> the test fails for sliding opposites. "If the soup is not hot, it must be cold" is
                    <b>false</b>: it could be warm.</div>`,
            },
            {
                h: 'Kind 3: Turn-around opposites (undo it, or the other side)',
                html: `<p>Some opposites are <b>actions that undo each other</b>, or the <b>two sides of the same event</b>.</p>
                    <div class="la-cols"><div><h4>One undoes the other</h4><ul><li>tie – untie</li><li>pack – unpack</li><li>fill – empty</li>
                    <li>freeze – melt</li><li>appear – disappear</li></ul></div>
                    <div><h4>Two sides of one event</h4><ul><li>buy – sell</li><li>lend – borrow</li><li>teach – learn</li>
                    <li>ask – answer</li><li>throw – catch</li></ul></div></div>
                    <p>"Two sides" means one person does each part: when Grandma <b>sells</b> her bike, somebody <b>buys</b> it.
                    When I <b>lend</b> you a pencil, you <b>borrow</b> it.</p>
                    <div class="la-warn"><b>Lend or borrow?</b> You <b>borrow</b> FROM someone and <b>lend</b> TO someone.
                    "Can you <s>borrow</s> me a pencil?" ✗ → "Can you <b>lend</b> me a pencil?" ✓</div>
                    <div class="la-tip">Turn-around opposites fail the either-or test: if you are not pushing the door, you are not
                    necessarily pulling it. Maybe you are just standing there!</div>`,
            },
            {
                h: 'Making opposites with prefixes and suffixes',
                html: `<p>In spelling you learned how to <i>spell</i> words with these prefixes. Here we look at what they <b>do</b>: they turn
                    a word into its opposite.</p>
                    <table><tr><th>Prefix</th><th>Means</th><th>Examples</th></tr>
                    <tr><td>un-</td><td>not, or undo</td><td>unlucky, unfamiliar, unpack, unlock</td></tr>
                    <tr><td>dis-</td><td>not, or do the opposite</td><td>dishonest, disloyal, disagree, disappear</td></tr>
                    <tr><td>in- / im- / il- / ir-</td><td>not</td><td>invisible, impossible, illegal, irregular</td></tr>
                    <tr><td>non-</td><td>not, without</td><td>nonfiction, nonliving, nontoxic</td></tr></table>
                    <p>The suffixes <b>-ful</b> (full of) and <b>-less</b> (without) often make a pair: <i>careful – careless,
                    harmful – harmless, useful – useless, fearful – fearless</i>.</p>
                    <div class="la-warn"><b>Traps!</b> Only one prefix is right for each word: <i>impossible</i>, never "unpossible";
                    <i>dishonest</i>, never "unhonest." And <b>-less</b> is not always the opposite of <b>-ful</b>:
                    <ul><li><i>helpless</i> means not able to help yourself; the opposite of <i>helpful</i> is <b>unhelpful</b>.</li>
                    <li><i>priceless</i> does NOT mean worth nothing. It means worth so much that no price is high enough!</li>
                    <li><i>homeless</i> has no partner: there is no word "homeful."</li></ul></div>
                    <div class="la-tip">Not sure which prefix? Say the choices out loud ("unpolite? impolite?") and check a dictionary.
                    Your ear often knows the real word.</div>`,
            },
            {
                h: 'One word, two opposites',
                html: `<p>Many words have more than one meaning, and <b>each meaning has its own opposite</b>.</p>
                    <table><tr><th>Word</th><th>Meaning 1 → opposite</th><th>Meaning 2 → opposite</th></tr>
                    <tr><td>light</td><td>a <b>light</b> box → heavy</td><td>a <b>light</b> room → dark</td></tr>
                    <tr><td>hard</td><td>a <b>hard</b> test → easy</td><td>a <b>hard</b> bench → soft</td></tr>
                    <tr><td>right</td><td>the <b>right</b> answer → wrong</td><td>turn <b>right</b> → left</td></tr>
                    <tr><td>old</td><td>an <b>old</b> car → new</td><td>an <b>old</b> man → young</td></tr>
                    <tr><td>fresh</td><td><b>fresh</b> bread → stale</td><td><b>fresh</b> water → salt water</td></tr>
                    <tr><td>hot</td><td><b>hot</b> soup → cold</td><td><b>hot</b> salsa → mild</td></tr></table>
                    <div class="la-rule">First decide what the word means in THIS sentence. Then find the opposite of that meaning.</div>`,
            },
            {
                h: 'Opposites as clues, and classic mistakes',
                html: `<p>An opposite is a great way to <b>explain</b> a word: <i>shallow</i> means "not deep"; <i>vacant</i> means "not occupied."
                    Writers often put an opposite next to a hard word. Watch for <b>but, unlike, instead of, not, although</b>:</p>
                    <div class="la-model">Unlike his <b>timid</b> sister, Raj was <u>bold</u> and loved to speak up.</div>
                    <p>Raj is <i>bold</i>, and his sister is <i>unlike</i> him, so <b>timid</b> must mean the opposite of bold: shy and easily scared.</p>
                    <p><b>Guess – Check – Use:</b> guess the meaning from the opposite, check it by swapping your meaning into the sentence,
                    then use the word in a sentence of your own.</p>
                    <div class="la-warn"><b>Classic mistakes</b><ul>
                    <li>Giving a <b>synonym</b> instead: the opposite of <i>ancient</i> is <i>modern</i>, not <i>old</i>.</li>
                    <li>Giving a word that is just <b>different</b>: <i>dog – cat</i>, <i>red – blue</i>, <i>salt – pepper</i> are not opposites.</li>
                    <li>Mixing <b>kinds of words</b>: <i>happy – sadness</i>.</li>
                    <li>Taking the clue word as the meaning: in the Raj sentence, timid does NOT mean bold.</li>
                    <li>Forgetting that <b>not every word has an opposite</b>: <i>table, seven, purple, banana</i> have none.</li></ul></div>`,
            },
            {
                h: 'Putting it together: the opposite checklist',
                html: `<ol><li>What does the word mean <b>here</b>, in this sentence?</li>
                    <li>Is my answer truly <b>opposite</b>, not just different and not a synonym?</li>
                    <li>Is it the <b>same kind of word</b>? (Do the swap test.)</li>
                    <li>Which kind of pair is it: <b>sliding</b>, <b>either-or</b>, or <b>turn-around</b>?</li>
                    <li>If I used a prefix or suffix, is it a <b>real word</b> that means what I want?</li></ol>
                    <div class="la-tip"><b>Practice habit:</b> when you learn a new word, learn its opposite too. Two words for the price of one!</div>`,
            },
        ],
        summary: [
            { topic: 'Antonyms', points: ['Opposite meaning, same kind of word', 'happy – sad, arrival – departure', 'Not a synonym, not just different (dog – cat)'] },
            { topic: 'Three kinds', points: ['Sliding: words in between (cold – cool – warm – hot)', 'Either-or: no middle (alive – dead)', 'Turn-around: undo or the other side (push – pull, buy – sell)'] },
            { topic: 'Made opposites', points: ['un-, dis-, in-/im-/il-/ir-, non- mean "not"', 'careful – careless, but helpful – unhelpful', 'priceless means very valuable!'] },
            { topic: 'Meaning first', points: ['light → heavy (weight) or dark (brightness)', 'Opposite clues: but, unlike, not, instead of'] },
        ],
        examples: [
            {
                title: 'Opposite, not same',
                q: 'Choose the antonym of <b>plentiful</b>: (A) abundant (B) scarce (C) tasty',
                steps: ['<i>Plentiful</i> means more than enough.', '<i>Abundant</i> also means more than enough. That is a synonym, a trap!',
                    '<i>Tasty</i> has nothing to do with amount.', '<i>Scarce</i> means hard to find, not enough. That is the opposite.'],
                answer: '<b>(B) scarce</b>',
            },
            {
                title: 'Which kind of opposite?',
                q: 'Is <b>true – false</b> a sliding, either-or, or turn-around pair?',
                steps: ['Try the either-or test: "If a sentence is NOT true, then it MUST be false."', 'That is always so. There is no "a little bit true" sentence in between.',
                    'They are describing words, not actions, so it is not turn-around.'],
                answer: '<b>Either-or</b>',
            },
            {
                title: 'Order a scale',
                q: 'Put in order from slowest to fastest: <i>sprint, crawl, jog, walk</i>',
                steps: ['Find the ends: the slowest is <i>crawl</i>, the fastest is <i>sprint</i>.', 'Of the middle words, <i>walk</i> is slower than <i>jog</i>.'],
                answer: '<b>crawl, walk, jog, sprint</b>',
            },
            {
                title: 'One word, two opposites',
                q: '"The museum is <b>free</b> on Sundays." Which is the antonym of <b>free</b> here: busy or costly?',
                steps: ['<i>Free</i> can mean "not busy" or "costing nothing."', 'A museum on Sunday is about money: it costs nothing.',
                    'The opposite of costing nothing is costing a lot.'],
                answer: '<b>costly</b> (busy would be the opposite of "free on Saturday afternoon")',
            },
            {
                title: 'The right prefix',
                q: 'Complete with the opposite of <b>legal</b>: "It is ___ to ride a bike on the highway."',
                steps: ['The opposite needs a "not" prefix.', 'Say the choices: unlegal? inlegal? illegal?', 'Words starting with <b>l</b> take <b>il-</b>: <i>illegal</i> means not allowed by law.'],
                answer: '<b>illegal</b>',
            },
            {
                title: 'Use the opposite as a clue',
                q: '"The river is calm in July but <b>raging</b> after a storm." What does raging mean?',
                steps: ['The signal word <b>but</b> says the two parts are opposites.', '<i>Raging</i> is set against <i>calm</i>.',
                    'So raging means the opposite of calm: wild, rough and powerful.', 'Check: "The river is wild and rough after a storm." It makes sense.'],
                answer: '<b>wild and rough</b>',
            },
            {
                title: 'Flip the sentence',
                q: 'Change both underlined words to antonyms: "The <u>noisy</u> class worked <u>quickly</u>."',
                steps: ['<i>noisy</i> describes the class → <i>quiet</i>.', '<i>quickly</i> tells how they worked → an adverb is needed: <i>slowly</i> (not "slow").',
                    'Copy everything else exactly.'],
                answer: '<b>The quiet class worked slowly.</b>',
            },
        ],
        practice: [
            {
                id: 'opposite-match', name: 'Choose the antonym', level: 1,
                directions: 'Circle the word that means the OPPOSITE of the word in bold.',
                gen(rng) {
                    const [w, ant, syn, o1, o2, gloss] = rng.pick(MATCH);
                    return {
                        q: `Which word is the antonym of <b>${w}</b>?`,
                        ans: LA.mc(rng, ant, [syn, o1, o2]),
                        hint: `First think of what <i>${w}</i> means. Then look for the word that means the opposite, not the same.`,
                        sol: `<i>${w}</i> means ${gloss}; <b>${ant}</b> is its opposite. <i>${syn}</i> is a trap: it means nearly the same as ${w} (a synonym).`,
                        topic: pk(w, ant),
                    };
                },
            },
            {
                id: 'type-opposite', name: 'Write the opposite', level: 1,
                directions: 'Write the antonym of the word in bold. It begins with the letters given.',
                gen(rng) {
                    const [w, ant, acc, letters] = rng.pick(TYPE);
                    return {
                        q: `The antonym of <b>${w}</b> begins with <b>${letters}</b>:`,
                        ans: LA.text(ant, acc.length ? acc : [ant]),
                        hint: `Picture something that is ${w}. What word means the opposite and starts with "${letters}"?`,
                        sol: `<b>${w}</b> and <b>${ant}</b> are antonyms.`,
                        topic: pk(w, ant),
                    };
                },
            },
            {
                id: 'syn-ant', name: 'Synonyms, antonyms or neither?', level: 1,
                directions: 'Are the two words synonyms (nearly the same), antonyms (opposites), or neither? Circle one.',
                gen(rng) {
                    const kind = rng.pick(['syn', 'ant', 'ant', 'neither']);
                    const [x, y] = kind === 'syn' ? rng.pick(SYN) : kind === 'neither' ? rng.pick(NEITHER) : rng.pick(TYPE);
                    const [p, q] = rng.bool() ? [x, y] : [y, x];
                    const ans = { syn: 'Synonyms', ant: 'Antonyms', neither: 'Neither' }[kind];
                    const sol = {
                        syn: `<i>${p}</i> and <i>${q}</i> mean nearly the same thing, so they are synonyms.`,
                        ant: `<i>${p}</i> and <i>${q}</i> mean opposite things, so they are antonyms.`,
                        neither: `<i>${p}</i> and <i>${q}</i> are different, but not opposite and not the same. Being different is not enough to be antonyms.`,
                    }[kind];
                    return {
                        q: `<b>${p}</b> &nbsp;and&nbsp; <b>${q}</b>`,
                        ans: LA.mc(null, ans, ['Synonyms', 'Antonyms', 'Neither'], { keepOrder: true, inline: true }),
                        hint: 'Ask two questions: Do they mean the same? Are they exact opposites? If both answers are no, choose Neither.',
                        sol, topic: pk(x, y),
                    };
                },
            },
            {
                id: 'which-kind', name: 'Which kind of opposite?', level: 2,
                directions: 'Decide which kind of antonym pair each one is. Circle the letter.',
                gen(rng) {
                    const [k, x, y, ctx] = rng.pick(KIND_ITEMS);
                    const why = {
                        slide: `There are in-between words: something can be a little ${x} or very ${x}, and "not ${x}" does not have to mean ${y}.`,
                        either: `If it is not ${x}, it must be ${y}; there is nothing in between.`,
                        turn: `These are actions: one undoes the other or is the other side of it. If you do not ${x}, that does not mean you ${y}.`,
                    }[k];
                    return {
                        q: `<b>${x} – ${y}</b>${ctx ? ` <span style="font-weight:normal">(${ctx})</span>` : ''}`,
                        ans: LA.mc(null, KIND_ANS[k], KIND_CHOICES, { keepOrder: true }),
                        hint: 'Try the test: "If it is NOT the first, must it be the second?" Then ask: are these actions that undo each other?',
                        sol: why, topic: pk(x, y),
                    };
                },
            },
            {
                id: 'prefix-opposite', name: 'Prefix and suffix opposites', level: 2,
                directions: 'Choose the real word that means the opposite of the word in bold and completes the sentence.',
                gen(rng) {
                    const [base, right, w1, w2, s] = rng.pick(PREFIX);
                    const m = right.match(/^(un|dis|il|im|ir|in|non)/);
                    let sol;
                    if (base === 'helpful') sol = '<b>unhelpful</b> means not helpful. <i>Helpless</i> is a real word, but it means not able to help yourself, so it does not fit.';
                    else if (/less$/.test(right)) sol = `-less means "without": <b>${right}</b> means without ${base.replace(/ful$/, '')}, the opposite of ${base}. The other choices are not real words.`;
                    else if (base === 'like') sol = '<b>dislike</b> means not like. <i>Unlike</i> is a real word, but it means "different from," so it does not fit.';
                    else sol = `${m[1]}- means "${PFX_MEAN[m[1]]}": <b>${right}</b> = ${m[1] === 'un' || m[1] === 'dis' ? 'the opposite of' : 'not'} ${base}. ${w1} and ${w2} are not real words.`;
                    return {
                        q: `Opposite of <b>${base}</b>: ${s.replace('___', LA.blank)}`,
                        ans: LA.mc(rng, right, [w1, w2], { inline: true }),
                        hint: /less$/.test(right) || base === 'helpful' ? 'Which choice is a real word that means "not ' + base + '"? Read it in the sentence.' : 'Say each choice out loud. Which one is a real word you have heard?',
                        sol, topic: 'pf-' + base,
                    };
                },
            },
            {
                id: 'same-job', name: 'Same kind of word', level: 2,
                directions: 'An antonym must be the same kind of word. Circle the antonym that fits.',
                gen(rng) {
                    const [w, pos, ant, x1, x2] = rng.pick(POS);
                    return {
                        q: `<b>${w}</b> is ${POS_ART[pos]}. Which word is its antonym?`,
                        ans: LA.mc(rng, ant, [x1, x2]),
                        hint: `All three choices have the opposite idea. Which one is ${POS_ART[pos].split(' (')[0]} too? Try the swap test in a sentence.`,
                        sol: `<b>${ant}</b> is ${POS_ART[pos].split(' (')[0]}, just like <i>${w}</i>. <i>${x1}</i> and <i>${x2}</i> carry the opposite idea, but they are different kinds of words.`,
                        topic: pk(w, ant),
                    };
                },
            },
            {
                id: 'two-opposites', name: 'One word, two opposites', level: 2,
                directions: 'The bold word has more than one meaning. Circle its antonym IN THIS SENTENCE.',
                gen(rng) {
                    const [w, s, right, other, extra] = rng.pick(TWO);
                    return {
                        q: s.replace(/\*\*(.+?)\*\*/, '<b>$1</b>'),
                        ans: LA.mc(rng, right, [other, extra], { inline: true }),
                        hint: `What does <i>${w}</i> mean in this sentence? Find the opposite of THAT meaning.`,
                        sol: `Here the opposite is <b>${right}</b>. <i>${other}</i> is the opposite of a different meaning of ${w}, and <i>${extra}</i> is not an opposite here.`,
                        topic: 'two-' + w,
                    };
                },
            },
            {
                id: 'contrast-fill', name: 'Complete the contrast', level: 2,
                directions: 'Write the antonym that completes the sentence. It begins with the letters given.',
                gen(rng) {
                    const [s, ans, acc, letters] = rng.pick(CONTRAST);
                    return {
                        q: `${s.replace('___', LA.blank)} (${letters}…)`,
                        ans: LA.text(ans, acc),
                        hint: 'Look for the word the blank is set against. Words like <i>but</i> tell you an opposite is coming.',
                        sol: `The sentence sets two opposite ideas side by side, so the blank needs the antonym: <b>${ans}</b>.`,
                        topic: 'cf-' + ans,
                    };
                },
            },
            {
                id: 'opposite-clue', name: 'An opposite explains the word', level: 2,
                directions: 'Use the opposite in the sentence to figure out the bold word. Circle its meaning.',
                gen(rng) {
                    const [s, w, mean, clue, x1, x2] = rng.pick(CLUE);
                    return {
                        q: `${s.replace(/\*\*(.+?)\*\*/, '<b>$1</b>')}<br>What does <b>${w}</b> mean?`,
                        ans: LA.mc(rng, mean, [clue, x1, x2]),
                        hint: 'Find the word in the sentence that is set against the bold word (look near but, unlike, not, though). The bold word means the opposite of it.',
                        sol: `The sentence sets <i>${w}</i> against its opposite, so <b>${w}</b> means ${mean}. "${clue}" is the clue word's meaning, the opposite.`,
                        topic: 'cl-' + w,
                    };
                },
            },
            {
                id: 'scale-order', name: 'Put it on the scale', level: 3,
                directions: 'Write the words in order, from one end of the scale to the other. Separate them with commas.',
                gen(rng) {
                    const [words, lo, hi] = rng.pick(SCALES);
                    const up = rng.bool();
                    const order = up ? words : words.slice().reverse();
                    let shown;
                    do { shown = rng.shuffle(words); } while (shown.join() === order.join());
                    return {
                        q: `From <b>${up ? lo : hi}</b> to <b>${up ? hi : lo}</b>: <i>${shown.join(', ')}</i>`,
                        ans: LA.seq(order),
                        hint: 'Find the two end words first. Then place each middle word closer to the end it is most like.',
                        sol: `${order.join(' → ')}. Sliding opposites have in-between words, and each step goes a little further.`,
                        topic: 'sc-' + words[0],
                    };
                },
            },
            {
                id: 'find-pair', name: 'Find the hidden pair', level: 3,
                directions: 'Each sentence hides one pair of antonyms. Write both words, separated by a comma.',
                gen(rng) {
                    const [s, x, y] = rng.pick(FIND);
                    return {
                        q: s, ans: LA.set([x, y]),
                        hint: 'Look at the two halves of the sentence. Which word in the second half is the opposite of a word in the first half?',
                        sol: `<b>${x}</b> and <b>${y}</b> are opposites.`,
                        topic: 'fp-' + x,
                    };
                },
            },
            {
                id: 'flip-sentence', name: 'Flip the sentence', level: 3,
                directions: 'Rewrite the sentence, changing BOTH underlined words to antonyms so it means the opposite. Keep every other word the same.',
                gen(rng) {
                    const raw = rng.pick(FLIP);
                    const { tmpl, slots } = parseFlip(raw);
                    const fill = f => tmpl.replace(/@(\d+)@/g, (_, i) => f(slots[+i], +i));
                    let combos = [[]];
                    for (const [, alts] of slots) combos = combos.flatMap(c => alts.map(a => c.concat(a)));
                    const accept = combos.map(c => fill((_, i) => c[i]));
                    return {
                        q: fill(([w]) => `<u>${w}</u>`),
                        ans: LA.rewrite(fill(([, alts]) => alts[0]), accept),
                        hint: 'Find the opposite of each underlined word, keeping the same kind of word (a word that tells how needs -ly). Copy the rest exactly.',
                        sol: slots.map(([w, alts]) => `${w} → <b>${alts.join(' / ')}</b>`).join('; ') + '.',
                        topic: 'fl-' + slots[0][0],
                    };
                },
            },
            {
                id: 'not-opposites', name: 'Not really opposites', level: 3,
                directions: 'Three pairs are antonyms. Circle the pair that is NOT a pair of antonyms.',
                gen(rng) {
                    const [trap, why] = rng.pick(TRAP);
                    const goods = rng.sample(TRUE_PAIRS, 3);
                    return {
                        q: 'Which pair is NOT a pair of antonyms?',
                        ans: LA.mc(rng, trap, goods),
                        hint: 'Check each pair: opposite meaning? same kind of word? a real word? One pair fails.',
                        sol: why, topic: 'np-' + trap,
                    };
                },
            },
            {
                id: 'opposite-day', name: 'Opposite day', level: 3,
                directions: 'Write two sentences, one about each, using at least THREE pairs of antonyms. Underline each pair.',
                gen(rng) {
                    const [topic, sample] = rng.pick(OPP_DAY);
                    return {
                        q: `Describe <b>${topic}</b>. Write one sentence about each, using at least three antonym pairs.`,
                        ans: LA.open(sample, ['I wrote two sentences, one about each.', 'I used at least three antonym pairs.',
                            'Each pair is the same kind of word.', 'I underlined the pairs.'], { lines: 4 }),
                        hint: 'Make a quick list first: three describing words for one, then the opposite of each for the other.',
                        sol: 'Any sentences work if each pair is truly opposite and the same kind of word.',
                        topic: 'od-' + topic,
                    };
                },
            },
        ],
        assignment: [['opposite-match', 5], ['type-opposite', 4], ['syn-ant', 4], ['which-kind', 3], ['prefix-opposite', 4], ['same-job', 3],
            ['two-opposites', 3], ['contrast-fill', 3], ['opposite-clue', 3], ['scale-order', 3], ['find-pair', 3], ['flip-sentence', 3],
            ['not-opposites', 3], ['opposite-day', 1]],
    });
})();
