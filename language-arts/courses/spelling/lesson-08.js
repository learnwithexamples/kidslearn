/* Spelling · Step 8 · Prefixes: un-, re-, dis-, mis-, pre-, in-/im-/il-/ir-. */
(function () {
    'use strict';
    const b = LA.b;

    // ── Prefixed words, by prefix and by how the meaning is built. Every word is a real, common word. ──
    // kind: 'not' = not + adjective; 'opp' = the opposite of a verb or noun; 'again'; 'wrong'; 'before'.
    const L = {
        un: {
            not: ['happy', 'kind', 'fair', 'able', 'usual', 'natural', 'necessary', 'known', 'safe', 'lucky', 'friendly', 'healthy', 'sure',
                'tidy', 'common', 'equal', 'clear', 'afraid', 'certain', 'well', 'seen', 'hurt', 'aware', 'popular', 'selfish', 'true', 'wise',
                'noticed', 'named', 'breakable'],
            opp: ['lock', 'tie', 'pack', 'zip', 'wrap', 'button', 'cover', 'fold', 'plug', 'load'],
        },
        re: { again: ['do', 'read', 'write', 'fill', 'build', 'play', 'tell', 'heat', 'paint', 'check', 'use', 'wind', 'open', 'count', 'pack',
            'start', 'test', 'wash', 'load', 'plant', 'think', 'trace', 'make', 'freeze', 'appear', 'arrange', 'name', 'connect', 'draw', 'join',
            'send', 'charge', 'watch', 'visit', 'tie', 'lock'] },
        dis: {
            not: ['honest', 'loyal', 'similar', 'satisfied'],
            opp: ['agree', 'like', 'appear', 'obey', 'connect', 'approve', 'allow', 'qualify', 'please', 'order', 'comfort', 'respect'],
        },
        mis: { wrong: ['spell', 'behave', 'lead', 'place', 'read', 'understand', 'treat', 'use', 'judge', 'print', 'count', 'inform', 'label', 'hear', 'pronounce', 'match'] },
        pre: { before: ['view', 'heat', 'pay', 'test', 'wash', 'cook', 'set', 'order', 'cut'] },
        in: { not: ['correct', 'complete', 'visible', 'active', 'direct', 'formal', 'expensive', 'sincere', 'accurate', 'capable', 'dependent', 'edible', 'exact', 'definite',
            'attentive', 'curable', 'considerate', 'convenient', 'divisible', 'flexible', 'adequate', 'sufficient', 'effective', 'experienced', 'consistent',
            'audible', 'sensitive', 'tolerant', 'appropriate', 'frequent', 'secure', 'distinct', 'accessible', 'significant', 'separable'] },
        im: { not: ['possible', 'polite', 'patient', 'perfect', 'mature', 'mobile', 'proper', 'pure', 'mortal', 'practical', 'measurable',
            'movable', 'probable', 'precise', 'passable', 'modest'] },
        il: { not: ['legal', 'logical', 'legible', 'literate'] },
        ir: { not: ['regular', 'responsible', 'replaceable', 'resistible', 'rational', 'reversible', 'relevant'] },
    };
    // Flatten: [prefix, base, kind]
    const ALL = [];
    for (const p in L) for (const k in L[p]) for (const base of L[p][k]) ALL.push([p, base, k]);
    const word = (p, base) => p + base;
    const NOT_FAMILY = ALL.filter(([p]) => ['in', 'im', 'il', 'ir'].includes(p));

    // What the prefix means (for "meaning" items).
    const MEAN = { un: 'not / the opposite of', dis: 'not / the opposite of', in: 'not / the opposite of', im: 'not / the opposite of', il: 'not / the opposite of', ir: 'not / the opposite of', re: 'again', mis: 'wrongly', pre: 'before' };
    const MEAN_CHOICES = ['not / the opposite of', 'again', 'wrongly', 'before'];
    const phrase = (p, base, k) => k === 'not' ? `not ${base}` : k === 'opp' ? `the opposite of ${base}` : k === 'again' ? `${base} again`
        : k === 'wrong' ? `${base} wrongly` : `${base} before`;
    // Words where the meaning phrase could also be made with a different real prefix: keep them out of "write the word" items.
    const AMBIG = new Set(['dislike', 'dissatisfied', 'disarm', 'disable', 'unable', 'insecure', 'impractical', 'disorder', 'recount', 'unseen',
        'disqualify', 'unwell', 'unhurt', 'retie', 'relock', 'unload', 'reload', 'misuse', 'immeasurable', 'pregame', 'disconnect', 'reconnect', 'disallow',
        'immobile', 'misjudge', 'illiterate', 'irrational', 'disapprove', 'unnamed', 'irresistible',
        'inexperienced', 'inattentive', 'immovable', 'impassable', 'insensitive', 'inseparable', 'inaccessible']);

    const WHY = (p, base, k) => {
        const w = word(p, base);
        const dbl = p.slice(-1) === base[0] ? ` Both ${base[0]}'s stay: the prefix ends with ${base[0]} and the base word starts with ${base[0]}.` : '';
        const m = k === 'opp' ? 'the opposite of' : MEAN[p].replace(' / the opposite of', '');
        return `<b>${w}</b> = ${p}- + ${base}. ${LA.cap(p)}- means "${m}," so ${w} means "${phrase(p, base, k)}."${dbl}`;
    };
    const NOT_WHY = (p, base) => p === 'im' ? `<i>${base}</i> starts with ${base[0]}, and before b, m or p the "not" prefix is <b>im-</b>.`
        : p === 'il' ? `<i>${base}</i> starts with l, so the "not" prefix is <b>il-</b>.`
            : p === 'ir' ? `<i>${base}</i> starts with r, so the "not" prefix is <b>ir-</b>.`
                : `<i>${base}</i> starts with ${base[0]}, which is not b, m, p, l or r, so use plain <b>in-</b>.`;

    // un- + these bases is also found in some dictionaries (unsecure, unexperienced…), so "un…" is not offered as the wrong spelling.
    const IN_UN_REAL = ['secure', 'experienced', 'attentive', 'appropriate', 'sensitive', 'distinct', 'curable'];
    /** Misspellings students really make with this prefixed word ([] if none is typical). */
    function mistakes(p, base) {
        const out = [];
        const w = word(p, base);
        if (p.slice(-1) === base[0]) out.push(p.slice(0, -1) + base);                                  // misspell → mispell
        if ((p === 'dis' || p === 'mis') && /^[aeiou]/.test(base)) out.push(p + p.slice(-1) + base);   // disappear → dissappear
        if (p === 'im' || p === 'il' || p === 'ir') out.push('in' + base);                              // impossible → inpossible
        if (p === 'in' && !IN_UN_REAL.includes(base)) out.push('un' + base);                            // incorrect → uncorrect
        if (base === 'known') out.push('unkown');
        if (base === 'necessary') out.push('unnecesary');
        if (base === 'spell') out.push('misspel');
        return [...new Set(out.filter(x => x !== w && x !== 'inpatient'))];   // inpatient is a real word (a hospital patient)
    }
    const TRICKY = ALL.filter(([p, base]) => mistakes(p, base).length);

    // Sentences where only one prefix makes sense: [sentence, right, wrong, wrong].
    const CHOOSE = [
        ['The milk ran out, so Dad had to ___ my glass from a new carton.', 'refill', 'prefill', 'misfill'],
        ['I always ___ the word "friend" and write "freind."', 'misspell', 'respell', 'prespell'],
        ['It is ___ to cross the street without looking both ways.', 'unsafe', 'insafe', 'missafe'],
        ['Your answer is ___; please check your math again.', 'incorrect', 'uncorrect', 'discorrect'],
        ['Please ___ the oven before you put the bread in.', 'preheat', 'misheat', 'unheat'],
        ['The twins look alike, but they ___ about almost everything!', 'disagree', 'unagree', 'misagree'],
        ['Air is ___, but you can feel it when the wind blows.', 'invisible', 'unvisible', 'disvisible'],
        ['Do not ___ the rules, or you will have to sit out the game.', 'disobey', 'unobey', 'misobey'],
        ['My block tower fell down, so I had to ___ it from the bottom.', 'rebuild', 'prebuild', 'misbuild'],
        ['It is ___ to park here; you will get a ticket.', 'illegal', 'unlegal', 'inlegal'],
        ['Grandpa will ___ the leftover soup for lunch tomorrow.', 'reheat', 'misheat', 'unheat'],
        ['I could not ___ my suitcase because I lost the key.', 'unlock', 'dislock', 'prelock'],
        ['Please ___ the computer before you clean the screen.', 'unplug', 'displug', 'misplug'],
        ['The word "mouse" has an ___ plural: mice.', 'irregular', 'inregular', 'unregular'],
        ['Leo grew ___ while waiting in the long line.', 'impatient', 'unpatient', 'dispatient'],
        ['If you ___ the directions, you might take the wrong bus.', 'misread', 'reread', 'preread'],
        ['We had to ___ for the concert tickets a month early.', 'prepay', 'mispay', 'unpay'],
        ['The detective found a clue that had gone ___ for years.', 'unnoticed', 'innoticed', 'disnoticed'],
        ['After the dishes were clean, we had to ___ the dishwasher.', 'unload', 'disload', 'misload'],
        ['It is ___ to talk with your mouth full.', 'impolite', 'unpolite', 'dispolite'],
        ['A trip to the sun is ___ — it is far too hot!', 'impossible', 'unpossible', 'inpossible'],
        ['Please ___ the paragraph in your own words.', 'rewrite', 'miswrite', 'diswrite'],
        ['My bedroom was so ___ that I could not find my other shoe.', 'untidy', 'distidy', 'mistidy'],
        ['The batteries are dead, so we have to ___ them.', 'recharge', 'uncharge', 'precharge'],
        ['Ava felt ___ because she had a fever.', 'unwell', 'diswell', 'miswell'],
        ['If you ___ the cookies, someone might not get one.', 'miscount', 'precount', 'uncount'],
        ['Please ___ the gift carefully so we can save the paper.', 'unwrap', 'diswrap', 'miswrap'],
        ['The coach said water bottles were ___, but she was glad we brought them.', 'unnecessary', 'innecessary', 'disnecessary'],
        ['The ice cream melted, so we had to ___ it.', 'refreeze', 'prefreeze', 'misfreeze'],
        ['Telling a lie is ___.', 'dishonest', 'unhonest', 'inhonest'],
        ['The teacher will ___ the new book with us before we read it.', 'preview', 'misview', 'unview'],
        ['The note was so messy that it was ___.', 'illegible', 'unlegible', 'inlegible'],
        ['Our dog is ___ of the vacuum cleaner — he isn’t scared at all.', 'unafraid', 'disafraid', 'inafraid'],
        ['The snack was ___: it cost only one dollar.', 'inexpensive', 'unexpensive', 'disexpensive'],
        ['The magician waved his wand, and the coin seemed to ___ into thin air.', 'disappear', 'unappear', 'misappear'],
        ['The puzzle is ___ because three pieces are missing.', 'incomplete', 'uncomplete', 'discomplete'],
        ['When we got home from camp, I had to ___ my duffel bag.', 'unpack', 'dispack', 'mispack'],
        ['Someone scribbled on the fence, so Mom told us to ___ it.', 'repaint', 'unpaint', 'mispaint'],
        ['Shoes with untied laces are ___, so please tie them.', 'unsafe', 'dissafe', 'insafe'],
        ['Our puppy will ___ if he does not get a walk.', 'misbehave', 'unbehave', 'disbehave'],
        ['Before the test, our teacher gave us a ___ to see what we already knew.', 'pretest', 'retest', 'mistest'],
        ['A ghost in the story could ___ and then come back.', 'disappear', 'unappear', 'misappear'],
        ['The kitten was ___ when it landed on its feet after the jump.', 'unhurt', 'dishurt', 'inhurt'],
        ['A spider that has eight legs is not ___ — they all do!', 'unusual', 'disusual', 'inusual'],
        ['The baby can ___ the zipper on her coat all by herself.', 'unzip', 'diszip', 'prezip'],
        ['My sister is ___ of tying her shoes; she is only two.', 'incapable', 'uncapable', 'discapable'],
        ['It would be ___ to keep the wallet you found, so we gave it back.', 'dishonest', 'unhonest', 'inhonest'],
        ['Please do not ___ the scissors by trying to cut wire with them.', 'misuse', 'unuse', 'preuse'],
        ['The cookies were so good that they were ___!', 'irresistible', 'inresistible', 'unresistible'],
        ['It is ___ for a fish to climb a tree.', 'impossible', 'unpossible', 'dispossible'],
        ['The story about a talking toaster seemed ___ to me.', 'illogical', 'unlogical', 'inlogical'],
        ['My little brother is ___; he wants his cookie right now!', 'impatient', 'unpatient', 'dispatient'],
        ['If you ___ the label, the jar of salt might end up in the sugar bowl.', 'mislabel', 'relabel', 'unlabel'],
        ['We will ___ the pizza on Monday so it is ready for Friday’s party.', 'preorder', 'misorder', 'unorder'],
        ['The library will ___ after the holiday.', 'reopen', 'preopen', 'misopen'],
        ['It is ___ to call people names.', 'unkind', 'diskind', 'inkind'],
        ['Max is so ___ that he forgets to feed the fish every day.', 'irresponsible', 'unresponsible', 'disresponsible'],
        ['Our teacher said that ___ handwriting would lose points.', 'illegible', 'unlegible', 'inlegible'],
        ['Ruby and I ___ about the movie: I loved it, but she did not.', 'disagree', 'misagree', 'unagree'],
        ['Nobody can be in two places at once; it is ___.', 'impossible', 'inpossible', 'unpossible'],
        ['After the storm, we had to ___ the tomato plants that blew over.', 'replant', 'misplant', 'unplant'],
        ['I wrote my letter too fast, so I will ___ it more neatly.', 'rewrite', 'miswrite', 'diswrite'],
        ['Mia was ___ that she had packed everything, so she checked again.', 'unsure', 'dissure', 'missure'],
        ['The grumpy troll in the story was ___ to everyone who crossed his bridge.', 'unfriendly', 'disfriendly', 'infriendly'],
    ];

    // Proofreading sentences: {word} is a word from TRICKY.
    const PROOF = [
        'Please do not {misspell} my name on the card.', 'The talking dog in the movie looked {unnatural}.', 'Bringing an umbrella was {unnecessary}; it never rained.',
        'The mystery writer was {unknown} until her first book became a hit.', 'Nobody saw the cat sneak in; it went {unnoticed}.', 'I was {dissatisfied} with my first drawing, so I made another.',
        'The two leaves look {dissimilar}: one is round and one is pointy.', 'Watch the rabbit {disappear} into the hat!', 'My brother and I {disagree} about which pizza is best.',
        'Our puppy will sometimes {disobey} and run after squirrels.', 'Please do not {misunderstand} me; I really like your idea.', 'If you {misuse} the glue, it will drip everywhere.',
        'The news report will {misinform} people if the facts are wrong.', 'It is {illegal} to drive faster than the speed limit.', 'The answer was {illogical} because two plus two is not five.',
        'The messy note was {illegible}, so nobody could read it.', '"Go" has an {irregular} past tense: went.', 'Leaving the gate open was {irresponsible}.',
        'Grandma’s old photo is {irreplaceable}.', 'The smell of fresh cookies was {irresistible}.', 'Throwing sand at your friends is {immature}.',
        'It is {impossible} to lick your own elbow.', 'It is {impolite} to interrupt someone who is talking.', 'The {impolite} driver honked his horn at everyone.',
        'The painting was {imperfect}, but we loved it.', 'The answer on the board was {incorrect}.', 'The puzzle was {incomplete} because a piece was missing.',
        'In the story, a cloak made the boy {invisible}.', 'We found an {inexpensive} gift at the craft fair.', 'The old volcano is {inactive} now.',
        'It is {improper} to wear muddy boots in the house.', 'The {immobile} robot needed new batteries.', 'The muddy water was {impure}, so we did not drink it.',
        'The sign said we must not {misspell} words on the poster.', 'The snow made the road almost {invisible}.', 'The flashing lights seemed to {disappear} into the fog.',
        'My shoes are {dissimilar} to my sister’s.', 'It was {unnecessary} to shout; we could hear you.', 'Nobody knows; the answer is still {unknown}.',
        'Kids who {disobey} the lifeguard must leave the pool.', 'The worm looks {immobile} until you touch it.',
        'It would be {irrational} to be afraid of a teddy bear.', 'A cloud of smoke made the castle {invisible}.', 'The rules of the game seemed {illogical} at first.',
        'Mom was {dissatisfied} with the broken blender.', 'Leaving trash on the beach is {irresponsible}.', 'The squirrels {disapprove} of our new cat.',
        'Some people {misunderstand} how bats find their way in the dark.', 'Do not {misuse} the fire alarm; it is only for emergencies.', 'The hero in the story was an {unnamed} farmer.',
        'Grandpa says the old car is {immortal} because it never breaks down.', 'The muddy trail was {impassable} after the storm.', 'Ancient Egyptians were not {illiterate}; many could write.',
        'Whether it rains on Saturday is {irrelevant} because the game is inside.', 'That big rock is {immovable}; even three of us could not push it.', 'A tie in the last second seemed {improbable}.',
        'A ruler with no marks is {imprecise}.', 'It is {inconvenient} when the elevator is broken.', 'My soccer coach is never {inconsiderate} to the other team.',
    ];
    const pbase = w => ALL.find(([p, base]) => p + base === w);

    // Words that start like a prefix but have no prefix (for "real prefix?" items).
    const FAKE = {
        un: ['uncle', 'under', 'union', 'unicorn', 'uniform', 'universe'],
        re: ['ready', 'real', 'reach', 'red', 'rest', 'reindeer', 'recess', 'reason'],
        dis: ['dish', 'disk', 'distance', 'district', 'disco'],
        mis: ['mist', 'miss', 'misty', 'mister'],
        pre: ['pretty', 'press', 'pretzel', 'prey', 'precious'],
        in: ['inch', 'ink', 'inside', 'into', 'invite', 'index', 'instant'],
    };

    // in- that means "in" or "into" (not "not"). It changes to im-/il-/ir- by the same rule. [prefix, base]
    const INTO = [['in', 'hale'], ['in', 'come'], ['in', 'door'], ['in', 'land'], ['in', 'put'], ['in', 'born'], ['in', 'flow'], ['in', 'let'],
        ['in', 'box'], ['in', 'field'], ['in', 'grown'], ['in', 'bound'], ['in', 'sight'], ['in', 'take'], ['im', 'port'], ['im', 'plant'], ['im', 'prison'],
        ['im', 'migrate'], ['im', 'print'], ['il', 'luminate'], ['ir', 'rigate']];
    const INTO_WHY = {
        inhale: 'to breathe <b>in</b>', income: 'money that comes <b>in</b>', indoor: '<b>in</b>side a building', inland: '<b>in</b> the middle of the land, away from the sea',
        input: 'what you put <b>in</b>', inborn: 'something you were born with, already <b>in</b> you', inflow: 'a flowing <b>in</b>', inlet: 'a narrow bit of water that goes <b>in</b>to the land',
        inbox: 'the box (or folder) where new mail comes <b>in</b>', infield: 'the part of a baseball field <b>in</b>side the bases', ingrown: 'grown <b>in</b>to the skin (like a toenail)',
        inbound: 'traveling <b>in</b>, toward the city or station', insight: 'seeing <b>in</b>to something to understand it', intake: 'the amount taken <b>in</b>',
        import: 'to carry goods <b>in</b>to a country', implant: 'to plant something <b>in</b>to something else', imprison: 'to put <b>in</b> prison', immigrate: 'to move <b>in</b>to a new country',
        imprint: 'a mark pressed <b>in</b>to something', illuminate: 'to put light <b>in</b>to; to light up', irrigate: 'to bring water <b>in</b>to fields',
    };
    for (const [p, base] of INTO) if (!INTO_WHY[p + base]) throw new Error('lesson-08: no meaning for ' + p + base);

    // ── Number prefixes. "How many?" items: [word, question, number, prefix, prefix meaning] ──
    const NUM_WORDS = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 8: 'eight', 10: 'ten', 100: 'one hundred', 200: 'two hundred', 1000: 'one thousand' };
    const HOW_MANY = [
        ['unicycle', 'How many wheels does a unicycle have?', 1, 'uni'], ['unicorn', 'How many horns does a unicorn have?', 1, 'uni'],
        ['bicycle', 'How many wheels does a bicycle have?', 2, 'bi'], ['biped', 'How many feet does a biped walk on?', 2, 'bi'],
        ['bilingual', 'How many languages does a bilingual person speak?', 2, 'bi'], ['binoculars', 'How many eyes do you look through binoculars with?', 2, 'bi'],
        ['bicentennial', 'How many years does a bicentennial celebrate?', 200, 'bi + cent'],
        ['tricycle', 'How many wheels does a tricycle have?', 3, 'tri'], ['triangle', 'How many angles does a triangle have?', 3, 'tri'],
        ['tripod', 'How many legs does a tripod have?', 3, 'tri'], ['triplets', 'How many babies are born when a mother has triplets?', 3, 'tri'],
        ['trio', 'How many singers are in a trio?', 3, 'tri'], ['trident', 'How many points does a trident have?', 3, 'tri'],
        ['triathlon', 'How many sports are in a triathlon?', 3, 'tri'], ['triceratops', 'How many horns did a triceratops have?', 3, 'tri'],
        ['quadrilateral', 'How many sides does a quadrilateral have?', 4, 'quadr'], ['quadruplets', 'How many babies are born when a mother has quadruplets?', 4, 'quadr'],
        ['quadruped', 'How many feet does a quadruped walk on?', 4, 'quadr'],
        ['pentagon', 'How many sides does a pentagon have?', 5, 'penta'], ['pentathlon', 'How many events are in a pentathlon?', 5, 'penta'],
        ['hexagon', 'How many sides does a hexagon have?', 6, 'hexa'],
        ['octagon', 'How many sides does an octagon have?', 8, 'octa'], ['octopus', 'How many arms does an octopus have?', 8, 'octo'],
        ['octet', 'How many musicians play in an octet?', 8, 'oct'],
        ['decade', 'How many years are in a decade?', 10, 'dec'], ['decagon', 'How many sides does a decagon have?', 10, 'deca'],
        ['decathlon', 'How many events are in a decathlon?', 10, 'deca'], ['decimeter', 'How many decimeters make one meter?', 10, 'deci'],
        ['century', 'How many years are in a century?', 100, 'cent'], ['centimeter', 'How many centimeters make one meter?', 100, 'centi'],
        ['centennial', 'How many years does a centennial celebrate?', 100, 'cent'], ['centipede', 'How many feet does the name <i>centipede</i> say it has? (Real ones have from 30 to more than 300!)', 100, 'centi'],
        ['cent', 'How many cents make one dollar?', 100, 'cent'],
        ['trilogy', 'How many books are in a trilogy?', 3, 'tri'], ['tricolor', 'How many colors are on a tricolor flag?', 3, 'tri'],
        ['binary', 'How many different digits does the binary number system use?', 2, 'bi'], ['quartet', 'How many musicians play in a quartet?', 4, 'quart'],
        ['quarter', 'How many quarters make a whole?', 4, 'quart'],
        ['millennium', 'How many years are in a millennium?', 1000, 'mill'], ['millimeter', 'How many millimeters make one meter?', 1000, 'milli'],
    ];
    const NUM_MEAN = { quart: 'four (a fourth)', uni: 'one', bi: 'two', tri: 'three', quadr: 'four', penta: 'five', hexa: 'six', oct: 'eight', octa: 'eight', octo: 'eight', dec: 'ten', deca: 'ten', deci: 'one tenth (ten in one)', cent: 'hundred', centi: 'one hundredth (a hundred in one)', mill: 'thousand', milli: 'one thousandth (a thousand in one)', 'bi + cent': 'two + hundred' };
    // "Write the word" items: [word, clue]
    const NUM_BUILD = [
        ['unicycle', 'a cycle with one wheel'], ['bicycle', 'a cycle with two wheels'], ['tricycle', 'a cycle with three wheels'],
        ['triangle', 'a shape with three angles'], ['pentagon', 'a shape with five sides and five angles'], ['hexagon', 'a shape with six sides and six angles'],
        ['octagon', 'a shape with eight sides and eight angles, like a stop sign'], ['decagon', 'a shape with ten sides and ten angles'],
        ['tripod', 'a stand with three legs for a camera'], ['triplets', 'three babies born to the same mother at the same time'],
        ['quadruplets', 'four babies born to the same mother at the same time'], ['decade', 'a period of ten years'],
        ['century', 'a period of one hundred years'], ['millennium', 'a period of one thousand years'], ['centimeter', 'one hundredth of a meter'],
        ['millimeter', 'one thousandth of a meter'], ['unicorn', 'a make-believe horse with one horn'], ['biped', 'an animal that walks on two feet'],
        ['quadruped', 'an animal that walks on four feet'], ['triathlon', 'a race with three sports: swimming, biking and running'],
        ['bilingual', 'able to speak two languages'], ['octopus', 'a sea animal with eight arms'], ['trio', 'a group of three singers or players'],
        ['centipede', 'a creepy-crawly whose name says it has a hundred feet'], ['quadrilateral', 'a shape with four sides'],
        ['trilogy', 'a series of three books that tell one long story'], ['quartet', 'a group of four musicians'],
        ['binoculars', 'a tool with two eyepieces for seeing far-off things'], ['triceratops', 'a dinosaur with three horns on its face'],
        ['decathlon', 'a contest with ten track-and-field events'], ['centennial', 'a 100th birthday celebration for a town or country'],
        ['bicentennial', 'a 200th birthday celebration for a town or country'], ['trident', 'a spear with three points'],
    ];
    const numStart = w => HOW_MANY.find(h => h[0] === w);

    LA.register({
        course: 'spelling',
        id: 8,
        goals: [
            'Know what <b>un-, re-, dis-, mis-, pre-</b> and <b>in-/im-/il-/ir-</b> mean.',
            'Add a prefix <b>without changing the base word</b> — even when that makes a double letter (mis + spell = misspell).',
            'Choose <b>in-, im-, il-</b> or <b>ir-</b> by looking at the first letter of the base word.',
            'Use prefixes to work out and spell new words, and to fix spelling mistakes.',
        ],
        reminder: 'A prefix never changes the base word: mis + spell = misspell, dis + appear = disappear. un-/dis-/in- = not; re- = again; mis- = wrongly; pre- = before. im- before b, m, p; il- before l; ir- before r.',
        tutorial: [
            {
                h: 'What is a prefix?',
                html: `<p>A <b>prefix</b> is a word part added to the <b>front</b> of a base word. It changes the meaning of the word.</p>
                    <div class="la-rule">un + happy = unhappy (not happy) &nbsp;|&nbsp; re + read = reread (read again)</div>
                    <table><tr><th>Prefix</th><th>Means</th><th>Examples</th></tr>
                    <tr><td>un-</td><td>not, the opposite of</td><td>unkind, unlock, untie</td></tr>
                    <tr><td>dis-</td><td>not, the opposite of</td><td>dishonest, disagree, disappear</td></tr>
                    <tr><td>in-, im-, il-, ir-</td><td>not</td><td>incorrect, impossible, illegal, irregular</td></tr>
                    <tr><td>re-</td><td>again (or back)</td><td>redo, rebuild, refill</td></tr>
                    <tr><td>mis-</td><td>wrongly, badly</td><td>misspell, misbehave, misplace</td></tr>
                    <tr><td>pre-</td><td>before</td><td>preheat, preview, prepay</td></tr></table>
                    <div class="la-tip"><b>Word detective:</b> cover the prefix with your finger. Read the base word. Then add the meaning of the prefix:
                    <i>pre|heat</i> = heat before.</div>`,
            },
            {
                h: 'The golden rule: the base word never changes',
                html: `<p>When you add a prefix, you just stick it on the front. <b>Do not add, drop or change any letter</b> — not in the prefix and
                    not in the base word.</p>
                    <div class="la-key">prefix + base word = new word, with every letter of both parts.</div>
                    <p>Sometimes that makes a <b>double letter</b>. That is correct!</p>
                    <div class="la-chips"><span>mis + spell = misspell</span><span>un + natural = unnatural</span><span>un + necessary = unnecessary</span><span>dis + satisfied = dissatisfied</span><span>il + legal = illegal</span><span>ir + regular = irregular</span><span>im + mature = immature</span></div>
                    <p>And sometimes there is <b>no</b> double letter, even though it looks like there might be:</p>
                    <div class="la-chips"><span>dis + appear = disappear</span><span>dis + agree = disagree</span><span>mis + understand = misunderstand</span><span>un + able = unable</span></div>
                    <div class="la-warn"><b>Common mistakes:</b> <i>mispell</i> (should be misspell) and <i>dissappear</i> (should be disappear). Draw a
                    line between the prefix and the base word: <i>mis|spell</i>, <i>dis|appear</i>. Count the letters on each side.</div>`,
            },
            {
                h: 'Not, not, not: un- and dis-',
                html: `<p><b>un-</b> and <b>dis-</b> both mean "not" or "do the opposite."</p>
                    <div class="la-cols"><div><h4>un-</h4><p>unhappy, unfair, unsafe, unusual<br>unlock, untie, unpack, unzip, unwrap</p></div>
                    <div><h4>dis-</h4><p>dishonest, disloyal, dissimilar<br>disagree, disobey, disappear, dislike, disconnect</p></div></div>
                    <p>There is no rule that tells you which one a word takes — you learn them by reading and by ear. <i>Unhonest</i> and
                    <i>disfair</i> sound wrong because they are not words.</p>
                    <div class="la-tip">If you are not sure, try both out loud. Then check in a dictionary.</div>`,
            },
            {
                h: 'in-, im-, il-, ir-: one prefix, four spellings',
                html: `<p>The "not" prefix <b>in-</b> changes its last letter to match the base word, so it is easier to say.</p>
                    <table><tr><th>Base word starts with…</th><th>Use</th><th>Examples</th></tr>
                    <tr><td><b>b, m, p</b></td><td><b>im-</b></td><td>imbalance, immature, impossible, polite → impolite</td></tr>
                    <tr><td><b>l</b></td><td><b>il-</b></td><td>illegal, illogical, illegible</td></tr>
                    <tr><td><b>r</b></td><td><b>ir-</b></td><td>irregular, irresponsible, irreplaceable</td></tr>
                    <tr><td>anything else</td><td><b>in-</b></td><td>incorrect, invisible, incomplete, inexpensive</td></tr></table>
                    <div class="la-tip"><b>Say it:</b> try "in-possible." Your lips want to close for the p, so the n turns into an m: <b>impossible</b>.
                    The same happens with l (il-legal) and r (ir-regular).</div>
                    <div class="la-warn"><b>Careful:</b> because the prefix copies the first letter, <b>il-</b> and <b>ir-</b> words always have a
                    double letter (ill, irr), and so do <b>im-</b> words whose base starts with m (immature). Some words that start with
                    <i>in-</i> have nothing to do with "not": <i>inside, invite, inch</i>.</div>`,
            },
            {
                h: 're-, mis-, pre-',
                html: `<div class="la-cols"><div><h4>re- = again</h4><p>redo, reread, rewrite, refill, rebuild, reheat, reuse, reopen, rearrange</p></div>
                    <div><h4>mis- = wrongly</h4><p>misspell, misread, misbehave, misplace, misunderstand, misuse, mislead</p></div>
                    <div><h4>pre- = before</h4><p>preview, preheat, prepay, pretest, prewash, precook</p></div></div>
                    <div class="la-tip"><b>Trick for meanings:</b> put the meaning <b>after</b> the base word: <i>reread</i> = read <b>again</b>;
                    <i>misplace</i> = place <b>wrongly</b>; <i>preheat</i> = heat <b>before</b>.</div>
                    <div class="la-warn">Not every word that starts with these letters has a prefix! <i>ready, real, uncle, dish, mist, pretty</i>
                    — take away the letters and there is no base word left.</div>`,
            },
            {
                h: 'Watch out: in- does not always mean "not"',
                html: `<p>There are really <b>two</b> prefixes spelled <b>in-</b>. One means <b>not</b> (incorrect, invisible). The other means
                    <b>in</b> or <b>into</b>.</p>
                    <div class="la-cols"><div><h4>in- = not</h4><p>incorrect, incomplete, invisible, inexpensive<br>impossible, illegal, irregular</p></div>
                    <div><h4>in- = in, into</h4><p><b>in</b>hale (breathe in), <b>in</b>come (money that comes in), <b>in</b>door, <b>in</b>put, <b>in</b>land<br>
                    <b>im</b>port, <b>im</b>prison, <b>im</b>migrate, <b>il</b>luminate, <b>ir</b>rigate</p></div></div>
                    <div class="la-key">Good news for spelling: <b>both</b> in- prefixes follow the same rule. Before b, m or p they become
                    <b>im-</b> (import, immigrate), before l they become <b>il-</b> (illuminate), and before r they become <b>ir-</b> (irrigate).
                    And the base word still never changes: in + hale, im + migrate (two m’s).</div>
                    <div class="la-warn"><b>The famous trap: <i>inflammable</i>.</b> It does NOT mean “not flammable.” It means “can easily catch
                    fire” (it goes <b>into</b> flames), exactly like <i>flammable</i>. That is why warning signs now just say FLAMMABLE.
                    The word for “will not burn” is <b>non</b>flammable.</div>
                    <div class="la-tip"><b>Test it:</b> put “not” in front of the base word. <i>in|correct</i> → “not correct” makes sense.
                    <i>in|hale</i> → “not hale” makes no sense, so this in- means “in.”</div>`,
            },
            {
                h: 'Number prefixes: how many?',
                html: `<p>Some prefixes are <b>numbers</b>. Once you know them, you can count the wheels, sides or years hidden in a word, and you can
                    spell the front of the word without guessing.</p>
                    <table><tr><th>Prefix</th><th>Number</th><th>Words</th></tr>
                    <tr><td><b>uni-</b></td><td>1</td><td>unicycle, unicorn (one horn), uniform (one form for all)</td></tr>
                    <tr><td><b>bi-</b></td><td>2</td><td>bicycle, biped, bilingual</td></tr>
                    <tr><td><b>tri-</b></td><td>3</td><td>tricycle, triangle, tripod, triplets, trio</td></tr>
                    <tr><td><b>quadr-</b> (quadri-, quadru-)</td><td>4</td><td>quadrilateral, quadruped, quadruplets</td></tr>
                    <tr><td><b>penta-</b></td><td>5</td><td>pentagon</td></tr>
                    <tr><td><b>hexa-</b></td><td>6</td><td>hexagon</td></tr>
                    <tr><td><b>oct-</b> (octa-, octo-)</td><td>8</td><td>octagon, octopus (eight arms), octet</td></tr>
                    <tr><td><b>dec-</b> (deca-)</td><td>10</td><td>decade, decagon, decathlon</td></tr>
                    <tr><td><b>cent-</b></td><td>100</td><td>century, cent, centennial, centipede</td></tr>
                    <tr><td><b>mill-</b></td><td>1,000</td><td>millennium, millimeter</td></tr></table>
                    <div class="la-tip"><b>Spelling tips:</b> it is <b>bi</b>cycle (not <i>by</i>cicle), <b>tri</b>angle, and <b>quadr</b> with an
                    <b>r</b> (quadrilateral, quadruplets). In measuring words the prefix means a <b>part</b>: a <b>centi</b>meter is one hundredth of a meter
                    and a <b>milli</b>meter is one thousandth.</div>`,
            },
            {
                h: 'Putting it together: prefix strategy',
                html: `<ol><li><b>Find the base word.</b> Is there a real word left when you cover the first letters?</li>
                    <li><b>Pick the prefix by meaning:</b> not → un-, dis-, in-; again → re-; wrongly → mis-; before → pre-.</li>
                    <li><b>For "not" + in-:</b> check the first letter of the base word (b/m/p → im-, l → il-, r → ir-).</li>
                    <li><b>Join without changes.</b> Write every letter of the prefix and every letter of the base word.</li>
                    <li><b>Check doubles.</b> Draw a line between the parts. One letter on each side of the line? Keep both!</li></ol>
                    <div class="la-tip"><b>Study routine:</b> sort your words into columns by prefix, then Look, Say, Cover, Write, Check.</div>`,
            },
        ],
        summary: [
            { topic: 'Meanings', points: ['un-, dis-, in- = not / the opposite', 're- = again', 'mis- = wrongly', 'pre- = before'] },
            { topic: 'Golden rule', points: ['The base word never changes', 'Keep both letters: misspell, unnatural, dissatisfied', 'No extra letters: disappear, misunderstand'] },
            { topic: 'in- family', points: ['im- before b, m, p: impossible', 'il- before l: illegal', 'ir- before r: irregular', 'in- before the rest: incorrect', 'in- can also mean “into”: inhale, import (same spelling rule)'] },
            { topic: 'Number prefixes', points: ['uni 1, bi 2, tri 3, quadr 4, penta 5, hexa 6', 'oct 8, dec 10, cent 100, mill 1,000'] },
        ],
        examples: [
            { title: 'Add a prefix', q: 'Add <b>re-</b> to <b>build</b>. What does the new word mean?', steps: ['Stick re- on the front: re + build.', 'Nothing changes: <i>rebuild</i>.', 're- means again, so rebuild = build again.'], answer: '<b>rebuild</b> = build again' },
            { title: 'Double letters', q: 'Add <b>mis-</b> to <b>spell</b>.', steps: ['mis ends in s; spell starts with s.', 'The golden rule: keep every letter of both parts.', 'mis | spell → <i>misspell</i>, with two s’s.'], answer: '<b>misspell</b>' },
            { title: 'No double', q: 'Add <b>dis-</b> to <b>appear</b>.', steps: ['dis ends in s; appear starts with a.', 'Nothing doubles: dis | appear.', 'One s, then two p’s from appear.'], answer: '<b>disappear</b>' },
            { title: 'in-, im-, il- or ir-?', q: 'Write the word that means "not legal."', steps: ['The "not" prefix in- changes before l, m, b, p and r.', '<i>legal</i> starts with l, so use il-.', 'il + legal = <i>illegal</i> (two l’s).'], answer: '<b>illegal</b>' },
            { title: 'What does it mean?', q: 'What does <b>preview</b> mean?', steps: ['Cover the prefix: <i>view</i> is the base word.', 'pre- means before.', 'preview = view before (look at something before it is shown).'], answer: '<b>to view before</b>' },
            { title: 'in- = not, or in?', q: 'What does <b>in-</b> mean in <b>inhale</b>?', steps: ['Try the “not” test: “not hale” makes no sense.', 'To inhale is to breathe <b>in</b>.', 'So this in- means “in” or “into.”'], answer: '<b>in, into</b>' },
            { title: 'Number prefix', q: 'How many sides does an <b>octagon</b> have? Then spell the word that means “a shape with ten sides.”', steps: ['<b>oct-</b> means eight, so an octagon has 8 sides (like a stop sign).', '<b>dec-</b> means ten, and the shape ending is the same: -agon.', 'deca + gon → <i>decagon</i>.'], answer: '<b>8</b>; <b>decagon</b>' },
            { title: 'Real prefix or not?', q: 'Does <b>uncle</b> have the prefix un-?', steps: ['Cover <i>un</i>: what is left is <i>cle</i>.', '<i>cle</i> is not a word, so un- is not a prefix here.'], answer: '<b>No</b> — uncle has no prefix.' },
        ],
        practice: [
            {
                id: 'add-prefix', name: 'Add the prefix', level: 1,
                directions: 'Add the prefix to the base word. Write the new word.',
                gen(rng) {
                    const [p, base, k] = rng.bool(0.3) ? rng.pick(TRICKY) : rng.pick(ALL);
                    return { topic: 'w:' + p + base, q: `${b(p + '-')} + ${b(base)} =`, ans: LA.text(word(p, base)), hint: 'Write the prefix, then the whole base word. Do not add or drop any letters.', sol: WHY(p, base, k) };
                },
            },
            {
                id: 'prefix-meaning', name: 'What does the prefix mean?', level: 1,
                directions: 'What does the prefix in the word mean? Circle the letter.',
                gen(rng) {
                    const [p, base, k] = rng.pick(ALL);
                    return { topic: 'w:' + p + base,
                        q: `What does the prefix in <b>${word(p, base)}</b> mean?`, ans: LA.mc(null, MEAN[p], MEAN_CHOICES, { keepOrder: true, inline: true }),
                        hint: `Cover the base word <i>${base}</i>. Which prefix is left?`, sol: WHY(p, base, k),
                    };
                },
            },
            {
                id: 'split', name: 'Prefix and base word', level: 1,
                directions: 'Write the prefix and the base word, separated by a comma.',
                gen(rng) {
                    const [p, base, k] = rng.bool(0.4) ? rng.pick(TRICKY) : rng.pick(ALL);
                    return { topic: 'w:' + p + base,
                        q: `${b(word(p, base))} → prefix, base word`, ans: LA.seq([p, base]),
                        hint: 'Find the prefix at the front. What real word is left?', sol: WHY(p, base, k),
                    };
                },
            },
            {
                id: 'not-prefix', name: 'in-, im-, il- or ir-?', level: 2,
                directions: 'Which "not" prefix goes with the base word? Circle the letter.',
                gen(rng) {
                    const [p, base] = rng.pick(NOT_FAMILY);
                    return { topic: 'w:' + p + base,
                        q: `___${b(base)} (not ${base})`, ans: LA.mc(null, p + '-', ['in-', 'im-', 'il-', 'ir-'], { keepOrder: true, inline: true }),
                        hint: 'Look at the first letter of the base word. Is it b, m, p, l or r?', sol: `${NOT_WHY(p, base)} → <b>${word(p, base)}</b>.`,
                    };
                },
            },
            {
                id: 'choose', name: 'Choose the correct spelling', level: 2,
                directions: 'Circle the word that is spelled correctly.',
                gen(rng) {
                    const [p, base, k] = rng.pick(TRICKY);
                    const wrong = mistakes(p, base).slice(0, 2);
                    return { topic: 'w:' + p + base, q: `Which word means "${phrase(p, base, k)}"?`, ans: LA.mc(rng, word(p, base), wrong, { inline: true }), hint: 'Draw a line between the prefix and the base word. Are all the letters of both parts there — and no extra ones?', sol: WHY(p, base, k) };
                },
            },
            {
                id: 'from-meaning', name: 'Write the word', level: 2,
                directions: 'Write one word with a prefix that has the meaning given.',
                gen(rng) {
                    let e;
                    do { e = rng.pick(ALL); } while (AMBIG.has(word(e[0], e[1])));
                    const [p, base, k] = e;
                    return { topic: 'w:' + p + base,
                        q: `"${phrase(p, base, k)}" =`, ans: LA.text(word(p, base)),
                        hint: k === 'not' && ['in', 'im', 'il', 'ir'].includes(p) ? 'Which "not" prefix? Look at the first letter of the base word.' : k === 'not' || k === 'opp' ? 'Which prefix means "not" or "the opposite"? Try un- and dis- out loud.' : `Which prefix means "${k === 'again' ? 'again' : k === 'wrong' ? 'wrongly' : 'before'}"?`,
                        sol: WHY(p, base, k),
                    };
                },
            },
            {
                id: 'sentence', name: 'Which word fits?', level: 2,
                directions: 'Circle the word that correctly completes the sentence.',
                gen(rng) {
                    const [s, right, ...wrong] = rng.pick(CHOOSE);
                    const e = pbase(right);
                    return { topic: 'w:' + right,
                        q: s.replace('___', LA.blank), ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'What should the word mean in this sentence? Which prefix gives that meaning?',
                        sol: e ? WHY(...e) : `<b>${right}</b> fits the meaning of the sentence.`,
                    };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const [p, base, k] = rng.pick(rng.bool(0.5) ? TRICKY : ALL);
                    const w = word(p, base);
                    return { topic: 'w:' + p + base, q: `🔊 Press <b>Listen</b> and spell the word you hear. (It means "${phrase(p, base, k)}".)`, say: w, ans: LA.text(w), hint: 'Spell the prefix, then the whole base word.', sol: WHY(p, base, k) };
                },
            },
            {
                id: 'in-meaning', name: 'in- = not, or in- = into?', level: 2,
                directions: 'What does the prefix (in-, im-, il- or ir-) mean in the word? Circle the letter.',
                gen(rng) {
                    const into = rng.bool(0.45);
                    const [p, base] = into ? rng.pick(INTO) : rng.pick(NOT_FAMILY);
                    const w = p + base;
                    const right = into ? '“in” or “into”' : '“not”';
                    return { topic: 'w:' + w,
                        q: `<b>${p}</b>|${base} → <b>${w}</b>`,
                        ans: LA.mc(null, right, ['“not”', '“in” or “into”'], { keepOrder: true, inline: true }),
                        hint: `Try the “not” test: does “not ${base}” make sense?`,
                        sol: into ? `<b>${w}</b> means ${INTO_WHY[w]}, so ${p}- means “in” or “into.” (“Not ${base}” makes no sense.)`
                            : `<b>${w}</b> means “not ${base},” so ${p}- means “not.”`,
                    };
                },
            },
            {
                id: 'how-many', name: 'Number prefixes: how many?', level: 1,
                directions: 'Use the number prefix to answer. Write the number.',
                gen(rng) {
                    const [w, q, n, p] = rng.pick(HOW_MANY);
                    const words = NUM_WORDS[n];
                    const accept = [String(n), words];
                    if (/^one /.test(words)) accept.push(words.replace(/^one /, 'a '), words.replace(/^one /, ''));
                    return { topic: 'n:' + w,
                        q, ans: LA.text(String(n), accept),
                        hint: `Look at the start of <i>${w.replace(/<[^>]+>/g, '')}</i>. Which number prefix is it?`,
                        sol: `<b>${p.replace(' + ', '- + ')}-</b> means ${NUM_MEAN[p]}, so the answer is <b>${n}</b>.`,
                    };
                },
            },
            {
                id: 'number-word', name: 'Spell the number word', level: 2,
                directions: 'Read the meaning. Write the word. It starts with a number prefix.',
                gen(rng) {
                    const [w, clue] = rng.pick(NUM_BUILD);
                    const h = numStart(w);
                    return { topic: 'n:' + w,
                        q: `${clue} →`, ans: LA.text(w),
                        hint: 'Which number is in the meaning? Start the word with that number prefix.',
                        sol: `<b>${w}</b> starts with <b>${h[3].replace(' + ', '- + ')}-</b> (${NUM_MEAN[h[3]]}).`,
                    };
                },
            },
            {
                id: 'real-prefix', name: 'Real prefix or not?', level: 3,
                directions: 'Circle the word in which the first letters are a real prefix.',
                gen(rng) {
                    const p = rng.pick(Object.keys(FAKE));
                    const pool = ALL.filter(e => e[0] === p && !['unite', 'react', 'inform'].includes(word(e[0], e[1])));
                    const [, base, k] = rng.pick(pool);
                    const fakes = rng.sample(FAKE[p], 3);
                    return { topic: 'w:' + p + base,
                        q: `In which word is <b>${p}-</b> a prefix that means "${MEAN[p].replace(' / ', ' or ')}"?`,
                        ans: LA.mc(rng, word(p, base), fakes, { inline: true }),
                        hint: `Cover the letters "${p}" in each word. Is a real base word left — and does the meaning fit?`,
                        sol: `${WHY(p, base, k)} In ${fakes.map(f => `<i>${f}</i>`).join(', ')}, the letters "${p}" are just part of the word${p === 'in' ? ' (or do not mean "not")' : ''}.`,
                    };
                },
            },
            {
                id: 'opposite', name: 'Make the opposite', level: 3,
                directions: 'Add a prefix to make a word with the opposite meaning. Write the new word.',
                gen(rng) {
                    let e;
                    do { e = rng.pick(ALL.filter(x => x[2] === 'not' || x[2] === 'opp')); } while (AMBIG.has(word(e[0], e[1])));
                    const [p, base, k] = e;
                    return { topic: 'w:' + p + base,
                        q: `${b(base)} → opposite:`, ans: LA.text(word(p, base)),
                        hint: ['in', 'im', 'il', 'ir'].includes(p) ? 'Look at the first letter of the base word to choose in-, im-, il- or ir-.' : 'Try un-, dis- and in- out loud. Which one makes a real word?',
                        sol: WHY(p, base, k),
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One word with a prefix is misspelled in each sentence. Write it correctly.',
                gen(rng) {
                    const s = rng.pick(PROOF);
                    const w = s.match(/\{(\w+)\}/)[1];
                    const [p, base, k] = pbase(w);
                    const bad = rng.pick(mistakes(p, base));
                    return { topic: 'w:' + p + base, q: `"${s.replace(/\{\w+\}/, bad)}"`, ans: LA.text(w), hint: 'Find the word with a prefix. Split it into prefix + base word and check every letter.', sol: `<b>${bad}</b> should be <b>${w}</b>. ${WHY(p, base, k)}` };
                },
            },
        ],
        assignment: [['add-prefix', 4], ['prefix-meaning', 4], ['split', 3], ['how-many', 2], ['not-prefix', 4], ['choose', 4], ['from-meaning', 4], ['sentence', 4], ['in-meaning', 4], ['number-word', 2], ['real-prefix', 4], ['opposite', 4], ['proofread', 5]],
    });
})();
