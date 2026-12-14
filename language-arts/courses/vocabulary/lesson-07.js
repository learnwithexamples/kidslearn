/* Vocabulary · Step 7 · Prefixes: Meaning at the Front.
 * Spelling 8 teaches how to SPELL un-, re-, dis-, mis-, pre-, in-/im-/il-/ir-; reading 3 adds non-, over-, sub-, bi-, tri-.
 * This lesson teaches what prefixes MEAN: about forty of them, grouped by meaning, plus prefixes with two meanings,
 * opposite prefix pairs, fake prefixes, and the "peel and define" routine for unlocking long words. */
(function () {
    'use strict';
    const b = LA.b;

    // ── Prefix meanings ─────────────────────────────────────────────────
    const M = {
        one: 'one', two: 'two', three: 'three', four: 'four', five: 'five', six: 'six', seven: 'seven', eight: 'eight', ten: 'ten',
        hund: 'hundred', thou: 'thousand', milli: 'one-thousandth', half: 'half', many: 'many',
        small: 'very small', mini: 'small', huge: 'huge; very large', superMore: 'more than usual; extra', superAbove: 'above; over',
        extra: 'beyond; outside of', tooMuch: 'too much', tooLittle: 'too little', below: 'under; below', above: 'over; above',
        outMore: 'more than; better than', outside: 'out; outside',
        between: 'between; among', across: 'across', around: 'around', far: 'far; far away', middle: 'middle',
        front: 'front', before: 'before', after: 'after', again: 'again', out: 'out; out of', former: 'former (used to be)', into: 'in; into',
        against: 'against', counter: 'against; opposite', forward: 'for; forward', together: 'together; with',
        remove: 'remove; undo', down: 'down', make: 'put into; make', self: 'self',
        not: 'not', non: 'not; without', reverse: 'undo; do the opposite of', wrong: 'wrongly; badly', disNot: 'not; the opposite of',
    };
    const NUM_KEYS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'ten', 'hund', 'thou', 'milli', 'half', 'many'];
    // Meanings close enough that a child could argue for both: never offered against each other.
    const CLASH = [
        ['not', 'non', 'disNot', 'reverse', 'remove'], ['before', 'front'],
        ['tooMuch', 'superMore', 'outMore', 'huge', 'extra', 'superAbove', 'above'], ['below', 'tooLittle', 'down'], ['small', 'mini'],
        ['out', 'outside', 'extra', 'former'], ['into', 'make'], ['against', 'counter'], ['between', 'middle', 'across'],
    ];
    const clashes = (a, c) => a === c || CLASH.some(g => g.includes(a) && g.includes(c));

    // ── Word bank: [word, prefix as it appears, meaning key, family, child-friendly definition] ──
    // family: num (how many), size (how big / how much), place (where), time (when), side (for, against, together); '' = leave out of sorting.
    const W = [
        // number
        ['unicycle', 'uni', 'one', 'num', 'a cycle with just one wheel'], ['unicorn', 'uni', 'one', 'num', 'a make-believe horse with one horn'],
        ['uniform', 'uni', 'one', 'num', 'clothes of one style that every member of a group wears'], ['unison', 'uni', 'one', 'num', 'all together, as if with one voice'],
        ['monorail', 'mono', 'one', 'num', 'a train that runs on one rail'], ['monotone', 'mono', 'one', 'num', 'one flat tone of voice that never changes'],
        ['monologue', 'mono', 'one', 'num', 'a long speech by one person'], ['monocle', 'mono', 'one', 'num', 'a lens worn over one eye'],
        ['bicycle', 'bi', 'two', 'num', 'a cycle with two wheels'], ['bilingual', 'bi', 'two', 'num', 'able to speak two languages'],
        ['biped', 'bi', 'two', 'num', 'an animal that walks on two feet'], ['bisect', 'bi', 'two', 'num', 'to cut into two equal parts'],
        ['duet', 'du', 'two', 'num', 'a song or piece of music for two performers'], ['duo', 'du', 'two', 'num', 'a pair of two people who perform together'],
        ['dual', 'du', 'two', 'num', 'having two parts, like a car with dual controls'],
        ['tripod', 'tri', 'three', 'num', 'a stand with three legs'], ['triplets', 'tri', 'three', 'num', 'three babies born at the same time'],
        ['trio', 'tri', 'three', 'num', 'a group of three'], ['trilogy', 'tri', 'three', 'num', 'a set of three books or movies that go together'],
        ['triathlon', 'tri', 'three', 'num', 'a race with three sports: swimming, biking and running'], ['tricolor', 'tri', 'three', 'num', 'having three colors'],
        ['quadruplets', 'quadr', 'four', 'num', 'four babies born at the same time'], ['quadrilateral', 'quadr', 'four', 'num', 'a flat shape with four sides'],
        ['quadruped', 'quadr', 'four', 'num', 'an animal that walks on four feet'], ['quartet', 'quart', 'four', 'num', 'a group of four musicians'],
        ['pentagon', 'pent', 'five', 'num', 'a flat shape with five sides'], ['pentathlon', 'pent', 'five', 'num', 'a contest with five events'],
        ['hexagon', 'hex', 'six', 'num', 'a flat shape with six sides'], ['septet', 'sept', 'seven', 'num', 'a group of seven musicians'],
        ['octagon', 'oct', 'eight', 'num', 'a flat shape with eight sides'], ['octopus', 'oct', 'eight', 'num', 'a sea animal with eight arms'],
        ['octet', 'oct', 'eight', 'num', 'a group of eight singers or players'],
        ['decade', 'dec', 'ten', 'num', 'a period of ten years'], ['decagon', 'dec', 'ten', 'num', 'a flat shape with ten sides'],
        ['decathlon', 'dec', 'ten', 'num', 'a contest with ten events'],
        ['century', 'cent', 'hund', 'num', 'a period of one hundred years'], ['centennial', 'cent', 'hund', 'num', 'a 100th birthday or anniversary'],
        ['percent', 'per<b>cent</b>', 'hund', '', 'out of every hundred'],
        ['kilogram', 'kilo', 'thou', 'num', 'one thousand grams'], ['kilometer', 'kilo', 'thou', 'num', 'one thousand meters'],
        ['millimeter', 'milli', 'milli', 'num', 'one-thousandth of a meter (1,000 of them make a meter)'],
        ['milliliter', 'milli', 'milli', 'num', 'one-thousandth of a liter'], ['millisecond', 'milli', 'milli', 'num', 'one-thousandth of a second'],
        ['semicircle', 'semi', 'half', 'num', 'half of a circle'], ['semisweet', 'semi', 'half', '', 'partly sweet, like dark chocolate chips'],
        ['hemisphere', 'hemi', 'half', 'num', 'half of a sphere, or half of the Earth'],
        ['multicolored', 'multi', 'many', 'num', 'having many colors'], ['multilingual', 'multi', 'many', 'num', 'able to speak many languages'],
        ['multistory', 'multi', 'many', 'num', 'having many floors, like a tall building'], ['multipurpose', 'multi', 'many', 'num', 'having many uses'],
        ['polygon', 'poly', 'many', 'num', 'a flat shape with many straight sides'],
        // size and amount
        ['microscope', 'micro', 'small', 'size', 'a tool for seeing very small things'], ['microchip', 'micro', 'small', 'size', 'a very small electronic part inside a computer'],
        ['microorganism', 'micro', 'small', 'size', 'a living thing too small to see without a microscope'],
        ['minivan', 'mini', 'mini', 'size', 'a small van'], ['minibus', 'mini', 'mini', 'size', 'a small bus'], ['minigolf', 'mini', 'mini', 'size', 'a small, short game of golf with fun obstacles'],
        ['megaphone', 'mega', 'huge', 'size', 'a cone that makes your voice much louder'], ['megacity', 'mega', 'huge', 'size', 'a huge city with millions of people'],
        ['superhuman', 'super', 'superMore', 'size', 'having more power than a normal human'], ['supersize', 'super', 'superMore', 'size', 'to make extra large'],
        ['supersonic', 'super', 'superMore', '', 'faster than the speed of sound'], ['superhero', 'super', 'superMore', '', 'a hero with more-than-human powers'],
        ['supervise', 'super', 'superAbove', '', 'to watch over people to make sure things go right'],
        ['extraordinary', 'extra', 'extra', '', 'far beyond ordinary; amazing'], ['extraterrestrial', 'extra', 'extra', 'place', 'from outside (beyond) the Earth'],
        ['extracurricular', 'extra', 'extra', '', 'outside of regular school classes, like chess club or band'],
        ['overeat', 'over', 'tooMuch', 'size', 'to eat too much'], ['overcrowded', 'over', 'tooMuch', 'size', 'with too many people or things in it'],
        ['overpriced', 'over', 'tooMuch', 'size', 'costing too much'], ['overcooked', 'over', 'tooMuch', 'size', 'cooked too long'],
        ['overhead', 'over', 'above', 'place', 'above your head'], ['overpass', 'over', 'above', 'place', 'a bridge that carries one road over another'],
        ['overboard', 'over', 'above', 'place', 'over the side of a boat and into the water'],
        ['underground', 'under', 'below', 'place', 'below the surface of the ground'], ['underwater', 'under', 'below', 'place', 'below the surface of the water'],
        ['underline', 'under', 'below', 'place', 'to draw a line under'], ['underpass', 'under', 'below', 'place', 'a road or path that goes under another road'],
        ['underpaid', 'under', 'tooLittle', 'size', 'paid too little'], ['undercooked', 'under', 'tooLittle', 'size', 'not cooked enough'],
        ['underweight', 'under', 'tooLittle', 'size', 'weighing too little'], ['underfed', 'under', 'tooLittle', 'size', 'given too little food'],
        ['underestimate', 'under', 'tooLittle', 'size', 'to guess too low; to think something is smaller or weaker than it is'],
        ['outrun', 'out', 'outMore', '', 'to run faster than'], ['outnumber', 'out', 'outMore', '', 'to be more in number than'],
        ['outsmart', 'out', 'outMore', '', 'to beat someone by being smarter'], ['outgrow', 'out', 'outMore', '', 'to grow too big for'],
        ['outlast', 'out', 'outMore', '', 'to last longer than'],
        ['outdoors', 'out', 'outside', 'place', 'outside, in the open air'], ['outfield', 'out', 'outside', 'place', 'the part of a baseball field far out past the bases'],
        ['outskirts', 'out', 'outside', 'place', 'the outer edges of a town or city'],
        // place and direction
        ['subway', 'sub', 'below', 'place', 'a train that runs under the ground'], ['submerge', 'sub', 'below', 'place', 'to put or go completely under water'],
        ['subheading', 'sub', 'below', 'place', 'a smaller heading that comes under a main heading'], ['subtitle', 'sub', 'below', 'place', 'words printed at the bottom of a movie screen'],
        ['subsoil', 'sub', 'below', 'place', 'the layer of soil under the topsoil'],
        ['international', 'inter', 'between', 'place', 'between or among different nations'], ['interstate', 'inter', 'between', 'place', 'between or connecting states'],
        ['intersection', 'inter', 'between', 'place', 'the place where roads cross each other'], ['interplanetary', 'inter', 'between', 'place', 'between planets'],
        ['intermission', 'inter', 'between', 'time', 'a break between two parts of a show'], ['interact', 'inter', 'between', '', 'to act with each other; to talk and work together'],
        ['interrupt', 'inter', 'between', '', 'to break in while someone is talking or doing something'],
        ['transatlantic', 'trans', 'across', 'place', 'crossing the Atlantic Ocean'], ['transcontinental', 'trans', 'across', 'place', 'crossing a whole continent'],
        ['transport', 'trans', 'across', 'place', 'to carry from one place to another'], ['transplant', 'trans', 'across', 'place', 'to move a plant from one place and plant it in another'],
        ['transfer', 'trans', 'across', 'place', 'to move from one place, person or school to another'],
        ['circumference', 'circum', 'around', 'place', 'the distance around a circle'], ['circumnavigate', 'circum', 'around', 'place', 'to sail or travel all the way around'],
        ['telescope', 'tele', 'far', 'place', 'a tool for seeing things that are far away'], ['telephone', 'tele', 'far', 'place', 'a device for talking with someone far away'],
        ['television', 'tele', 'far', 'place', 'a device that shows pictures sent from far away'],
        ['midnight', 'mid', 'middle', 'time', 'twelve o’clock in the middle of the night'], ['midday', 'mid', 'middle', 'time', 'the middle of the day; noon'],
        ['midweek', 'mid', 'middle', 'time', 'the middle of the week'], ['midsummer', 'mid', 'middle', 'time', 'the middle of summer'],
        ['midfield', 'mid', 'middle', 'place', 'the middle part of a playing field'], ['midair', 'mid', 'middle', 'place', 'up in the air, off the ground'],
        ['midway', 'mid', 'middle', 'place', 'halfway; in the middle of the way'],
        ['forehead', 'fore', 'front', 'place', 'the front of your head, above your eyes'], ['forearm', 'fore', 'front', 'place', 'the front part of your arm, between the elbow and the wrist'],
        ['foreground', 'fore', 'front', 'place', 'the part of a picture that looks closest to you, at the front'], ['forepaw', 'fore', 'front', 'place', 'one of an animal’s front paws'],
        ['forecast', 'fore', 'before', 'time', 'to tell what will probably happen before it happens'], ['foresee', 'fore', 'before', 'time', 'to know something will happen before it does'],
        ['forewarn', 'fore', 'before', 'time', 'to warn ahead of time'], ['foretell', 'fore', 'before', 'time', 'to tell what will happen before it happens'],
        ['exit', 'ex', 'out', 'place', 'a way out'], ['exhale', 'ex', 'out', 'place', 'to breathe out'], ['export', 'ex', 'out', 'place', 'to send goods out of a country to sell'],
        ['exclude', 'ex', 'out', 'place', 'to leave out or keep out'], ['extract', 'ex', 'out', 'place', 'to pull out'], ['exclaim', 'ex', 'out', '', 'to cry out suddenly'],
        ['ex-champion', 'ex', 'former', 'time', 'someone who used to be the champion'], ['ex-president', 'ex', 'former', 'time', 'someone who used to be the president'],
        ['ex-teammate', 'ex', 'former', 'time', 'someone who used to be on your team'],
        ['inhale', 'in', 'into', 'place', 'to breathe in'], ['indoors', 'in', 'into', 'place', 'inside a building'], ['input', 'in', 'into', 'place', 'what is put into something, like data into a computer'],
        ['inland', 'in', 'into', 'place', 'away from the coast, toward the inside of a country'], ['inbox', 'in', 'into', 'place', 'the place where messages come in'],
        ['import', 'im', 'into', 'place', 'to bring goods into a country'],
        // time
        ['prewar', 'pre', 'before', 'time', 'before a war'], ['pregame', 'pre', 'before', 'time', 'before a game'],
        ['prehistoric', 'pre', 'before', 'time', 'from the time before history was written down'], ['preheat', 'pre', 'before', 'time', 'to heat an oven before cooking'],
        ['postwar', 'post', 'after', 'time', 'after a war'], ['postgame', 'post', 'after', 'time', 'after a game'],
        ['postscript', 'post', 'after', 'time', 'a note added after the end of a letter (P.S.)'], ['postpone', 'post', 'after', 'time', 'to put off until a later time'],
        ['rebuild', 're', 'again', '', 'to build again'], ['reappear', 're', 'again', '', 'to appear again'], ['recharge', 're', 'again', '', 'to charge again'],
        ['reunite', 're', 'again', '', 'to bring together again'],
        // for, against, together
        ['antifreeze', 'anti', 'against', 'side', 'a liquid that works against freezing'], ['antibacterial', 'anti', 'against', 'side', 'working against bacteria (germs)'],
        ['antiwar', 'anti', 'against', 'side', 'against war'], ['antiglare', 'anti', 'against', 'side', 'working against glare (bright reflected light)'],
        ['counterclockwise', 'counter', 'counter', 'side', 'turning the opposite way from a clock’s hands'], ['counterattack', 'counter', 'counter', 'side', 'an attack made back against an attacker'],
        ['counteract', 'counter', 'counter', 'side', 'to act against something to stop its effect'],
        ['propel', 'pro', 'forward', 'side', 'to push forward'], ['proceed', 'pro', 'forward', '', 'to go forward; to go on'], ['progress', 'pro', 'forward', '', 'moving forward; getting better'],
        ['coworker', 'co', 'together', 'side', 'a person you work together with'], ['copilot', 'co', 'together', 'side', 'a second pilot who flies together with the main pilot'],
        ['coauthor', 'co', 'together', 'side', 'a person who writes a book together with someone'], ['cooperate', 'co', 'together', 'side', 'to work together'],
        ['coexist', 'co', 'together', 'side', 'to live together at the same time or place, usually in peace'], ['costar', 'co', 'together', 'side', 'an actor who stars together with another actor'],
        ['combine', 'com', 'together', 'side', 'to put together'], ['compress', 'com', 'together', 'side', 'to squeeze or press together'], ['connect', 'con', 'together', 'side', 'to join together'],
        // changing
        ['defrost', 'de', 'remove', '', 'to remove the frost or ice from; to thaw'], ['decode', 'de', 'remove', '', 'to change a code back into plain words'],
        ['dethrone', 'de', 'remove', '', 'to remove a king, queen or champion from the top place'], ['deforest', 'de', 'remove', '', 'to cut down and remove the trees from an area'],
        ['debug', 'de', 'remove', '', 'to remove the mistakes (bugs) from a computer program'], ['deactivate', 'de', 'remove', '', 'to turn off; to make not active'],
        ['descend', 'de', 'down', 'place', 'to go or climb down'], ['decrease', 'de', 'down', 'size', 'to become smaller or fewer'],
        ['enlarge', 'en', 'make', '', 'to make larger'], ['endanger', 'en', 'make', '', 'to put in danger'], ['encircle', 'en', 'make', '', 'to form a circle around'],
        ['enrich', 'en', 'make', '', 'to make richer or better'], ['entrust', 'en', 'make', '', 'to put something in someone’s care because you trust them'],
        ['empower', 'em', 'make', '', 'to give power or strength to'], ['encase', 'en', 'make', '', 'to put inside a case or cover'],
        ['autograph', 'auto', 'self', '', 'a person’s own name, written by that person'], ['autobiography', 'auto', 'self', '', 'the story of a person’s life, written by that same person'],
        ['automatic', 'auto', 'self', '', 'working by itself'], ['autopilot', 'auto', 'self', '', 'a system that flies a plane by itself'],
        // the starter set, for meaning
        ['nonsense', 'non', 'non', '', 'words or ideas that make no sense'], ['nonfat', 'non', 'non', '', 'with no fat'], ['nontoxic', 'non', 'non', '', 'not poisonous'],
        ['nonverbal', 'non', 'non', '', 'without words'], ['nonviolent', 'non', 'non', '', 'without violence; peaceful'],
        ['unafraid', 'un', 'not', '', 'not afraid'], ['unfinished', 'un', 'not', '', 'not finished'],
        ['untie', 'un', 'reverse', '', 'to undo a knot or bow'], ['unlock', 'un', 'reverse', '', 'to undo a lock'], ['unzip', 'un', 'reverse', '', 'to open a zipper'],
        ['unpack', 'un', 'reverse', '', 'to take things out of a bag or box that was packed'], ['unwrap', 'un', 'reverse', '', 'to take the wrapping off'],
        ['mismatched', 'mis', 'wrong', '', 'put together wrongly; not matching'], ['misunderstand', 'mis', 'wrong', '', 'to understand wrongly'],
        ['misbehave', 'mis', 'wrong', '', 'to behave badly'], ['misinformation', 'mis', 'wrong', '', 'wrong or false information'],
        ['disagree', 'dis', 'disNot', '', 'to not agree'], ['dishonest', 'dis', 'disNot', '', 'not honest'], ['disconnect', 'dis', 'disNot', '', 'to break a connection; to unplug'],
    ].map(([w, p, m, fam, g]) => ({ w, p: p.replace(/<[^>]+>/g, ''), shown: p.includes('<b>') ? p.replace(/<\/?b>/g, '') : null, m, fam, g }));
    const WORD = Object.fromEntries(W.map(x => [x.w, x]));
    /** The word with its prefix in bold: <b>tele</b>scope. */
    const boldP = x => x.w === 'percent' ? 'per<b>cent</b>' : `<b>${x.w.slice(0, x.p.length)}</b>${x.w.slice(x.p.length)}`;

    // ── How many? [question, number, word] ──
    const HOW_MANY = [
        ['How many wheels does a <b>unicycle</b> have?', 1, 'unicycle'], ['How many rails does a <b>monorail</b> run on?', 1, 'monorail'],
        ['How many horns does a <b>unicorn</b> have?', 1, 'unicorn'], ['How many eyes does a <b>monocle</b> cover?', 1, 'monocle'],
        ['How many languages does a <b>bilingual</b> person speak?', 2, 'bilingual'], ['How many feet does a <b>biped</b> walk on?', 2, 'biped'],
        ['How many people sing a <b>duet</b>?', 2, 'duet'], ['How many performers are in a <b>duo</b>?', 2, 'duo'],
        ['Into how many parts do you cut a line when you <b>bisect</b> it?', 2, 'bisect'],
        ['How many legs does a <b>tripod</b> have?', 3, 'tripod'], ['How many babies are born together as <b>triplets</b>?', 3, 'triplets'],
        ['How many musicians play in a <b>trio</b>?', 3, 'trio'], ['How many books are in a <b>trilogy</b>?', 3, 'trilogy'],
        ['How many sports are in a <b>triathlon</b>?', 3, 'triathlon'], ['How many colors does a <b>tricolor</b> flag have?', 3, 'tricolor'],
        ['How many languages does a <b>trilingual</b> person speak?', 3, 'trilingual'], ['How many horns does a <b>triceratops</b> have?', 3, 'triceratops'],
        ['How many babies are born together as <b>quadruplets</b>?', 4, 'quadruplets'], ['How many sides does a <b>quadrilateral</b> have?', 4, 'quadrilateral'],
        ['How many feet does a <b>quadruped</b> walk on?', 4, 'quadruped'], ['How many musicians play in a <b>quartet</b>?', 4, 'quartet'],
        ['How many sides does a <b>pentagon</b> have?', 5, 'pentagon'], ['How many events are in a <b>pentathlon</b>?', 5, 'pentathlon'],
        ['How many sides does a <b>hexagon</b> have?', 6, 'hexagon'], ['How many musicians play in a <b>septet</b>?', 7, 'septet'],
        ['How many sides does an <b>octagon</b> have?', 8, 'octagon'], ['How many arms does an <b>octopus</b> have?', 8, 'octopus'],
        ['How many singers are in an <b>octet</b>?', 8, 'octet'], ['How many sides does a <b>nonagon</b> have?', 9, 'nonagon'],
        ['How many years are in a <b>decade</b>?', 10, 'decade'], ['How many sides does a <b>decagon</b> have?', 10, 'decagon'],
        ['How many events are in a <b>decathlon</b>?', 10, 'decathlon'], ['How many years are in a <b>century</b>?', 100, 'century'],
        ['A <b>centennial</b> celebrates how many years?', 100, 'centennial'], ['How many <b>centimeters</b> make one meter?', 100, 'centimeter'],
        ['<b>Percent</b> means “out of every ___.” What number goes in the blank?', 100, 'percent'], ['A <b>bicentennial</b> celebrates how many years?', 200, 'bicentennial'],
        ['How many grams are in a <b>kilogram</b>?', 1000, 'kilogram'], ['How many meters are in a <b>kilometer</b>?', 1000, 'kilometer'],
        ['How many <b>millimeters</b> make one meter?', 1000, 'millimeter'], ['How many <b>milliliters</b> make one liter?', 1000, 'milliliter'],
        ['How many <b>milliseconds</b> make one second?', 1000, 'millisecond'], ['How many years are in a <b>millennium</b>?', 1000, 'millennium'],
        ['How many <b>decades</b> are in a <b>century</b>?', 10, 'decade'], ['How many wheels do two <b>tricycles</b> have altogether?', 6, 'tricycle'],
        ['How many sides do a <b>triangle</b> and a <b>hexagon</b> have altogether?', 9, 'triangle'], ['How many sides do two <b>pentagons</b> have altogether?', 10, 'pentagon'],
        ['How many times a year does a <b>semiannual</b> sale happen?', 2, 'semiannual'],
        ['<b>Oct-</b> means eight. In the early Roman calendar, <b>October</b> was month number ___.', 8, 'October'],
        ['<b>Sept-</b> means seven. In the early Roman calendar, <b>September</b> was month number ___.', 7, 'September'],
        ['<b>Dec-</b> means ten. In the early Roman calendar, <b>December</b> was month number ___.', 10, 'December'],
    ];
    const HOW_FRAC = [
        ['What part of a circle is a <b>semicircle</b>?', 'semicircle'], ['What part of the Earth is a <b>hemisphere</b>?', 'hemisphere'],
        ['What part of a ball is a <b>hemisphere</b>?', 'hemisphere-ball'],
    ];
    const NUMWORD = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 100: 'one hundred', 200: 'two hundred', 1000: 'one thousand' };
    const numAccept = n => {
        const a = [String(n), NUMWORD[n]];
        if (n === 100) a.push('a hundred', 'hundred');
        if (n === 200) a.push('2 hundred');
        if (n === 1000) a.push('1,000', 'a thousand', 'thousand');
        return a;
    };
    const NUM_PREFIX = [['uni', 'one'], ['mono', 'one'], ['bi', 'two'], ['du', 'two'], ['tri', 'three'], ['quadr', 'four'], ['quart', 'four'], ['pent', 'five'], ['hex', 'six'],
        ['sept', 'seven'], ['oct', 'eight'], ['non', 'nine'], ['dec', 'ten'], ['cent', 'one hundred'], ['kilo', 'one thousand'], ['milli', 'one-thousandth'], ['mill', 'one thousand']];
    const HELPER = { one: 'unicycle', two: 'bicycle', three: 'tricycle', four: 'quarter', five: 'pentagon', six: 'hexagon', seven: 'September', eight: 'octopus', nine: 'nonagon', ten: 'decade', 'one hundred': 'cent (100 cents make a dollar)', 'one thousand': 'kilometer', 'one-thousandth': 'millimeter' };

    // ── Real prefix or just letters? [prefix, meaning, real words, fake words] ──
    const RF = [
        ['re', 'again', ['rewrite', 'reheat', 'retell', 'rebuild', 'recharge', 'reappear'], ['ready', 'real', 'reach', 'reef', 'rest', 'reindeer', 'reason']],
        ['pre', 'before', ['preheat', 'pregame', 'prewar', 'preschool', 'precook'], ['pretty', 'press', 'prey', 'pretzel', 'precious']],
        ['dis', 'not; the opposite of', ['disagree', 'dishonest', 'disconnect', 'disobey', 'disappear'], ['dish', 'disk']],
        ['mis', 'wrongly', ['misspell', 'misplace', 'mismatched', 'misbehave'], ['mist', 'mister', 'miss']],
        ['in', 'not, or in', ['incorrect', 'indoors', 'inactive', 'input', 'inland'], ['ink', 'inch', 'inn']],
        ['bi', 'two', ['bicycle', 'biplane'], ['bite', 'bill', 'bird', 'bitter']],
        ['tri', 'three', ['tricycle', 'triangle', 'tricolor'], ['trip', 'trick', 'trim']],
        ['de', 'remove or down', ['defrost', 'decode', 'dethrone', 'deforest', 'debug'], ['desk', 'deep', 'decorate']],
        ['co', 'together', ['coworker', 'copilot', 'coauthor', 'costar', 'coexist'], ['cow', 'cold', 'cozy']],
    ];
    const RF_GLOSS = { precook: 'to cook ahead of time', biplane: 'an old airplane with two sets of wings, one above the other', tricycle: 'a cycle with three wheels', triangle: 'a shape with three angles', disobey: 'to not obey', disappear: 'to stop being seen; the opposite of appear', rewrite: 'to write again', reheat: 'to heat again', retell: 'to tell again', misspell: 'to spell wrongly', misplace: 'to put in the wrong place and lose', incorrect: 'not correct', inactive: 'not active', preschool: 'school before kindergarten' };
    const glossOf = w => (WORD[w] && WORD[w].g) || RF_GLOSS[w] || '';

    // ── Peel and define: [word, definition, wrong definitions] ──
    const PEEL = [
        ['submerge', 'to put or go completely under water', ['to rise to the top of the water', 'to swim across the water', 'to stir two liquids together']],
        ['postpone', 'to put off until a later time', ['to do something earlier than planned', 'to cancel forever', 'to mail a letter']],
        ['international', 'between or among different nations', ['inside one nation only', 'under the ocean', 'against one nation']],
        ['transatlantic', 'crossing the Atlantic Ocean', ['under the Atlantic Ocean', 'near the Atlantic coast only', 'around the whole world']],
        ['interrupt', 'to break in while someone is talking', ['to listen quietly until someone finishes', 'to say something again', 'to whisper a secret']],
        ['forecast', 'to tell what will probably happen before it happens', ['to tell what happened long ago', 'to throw something to the front', 'to forget what happened']],
        ['foresee', 'to know something will happen before it does', ['to see something that is very far away', 'to see something again', 'to not notice something']],
        ['midway', 'halfway between two places', ['at the very end', 'at the very start', 'all the way around']],
        ['underestimate', 'to guess too low; to think something is less than it is', ['to guess too high', 'to guess exactly right', 'to guess again']],
        ['outnumber', 'to be more in number than another group', ['to have fewer than another group', 'to count out loud', 'to number the pages again']],
        ['outgrow', 'to grow too big for something', ['to grow outdoors', 'to stop growing', 'to grow back again']],
        ['coexist', 'to live together at the same time and place, usually in peace', ['to live all alone', 'to fight against each other', 'to live again']],
        ['cooperate', 'to work together', ['to work against each other', 'to work all alone', 'to work too much']],
        ['counterclockwise', 'turning the opposite way from a clock’s hands', ['turning the same way as a clock’s hands', 'turning very fast', 'moving in a straight line']],
        ['counterattack', 'an attack made back against an attacker', ['the very first attack', 'a plan to make peace', 'an attack on a kitchen counter']],
        ['antibacterial', 'working against bacteria (germs)', ['full of bacteria', 'helping bacteria grow', 'made of bacteria']],
        ['antifreeze', 'a liquid that keeps water from freezing', ['a liquid that makes things freeze faster', 'ice cubes for drinks', 'a freezer for food']],
        ['defrost', 'to remove the ice from; to thaw', ['to cover with frost', 'to freeze again', 'to freeze too much']],
        ['decode', 'to change a secret code back into plain words', ['to write a message in secret code', 'to copy a code', 'to forget a code']],
        ['dethrone', 'to remove a ruler or champion from the top place', ['to crown a new ruler', 'to build a throne', 'to sit on the throne again']],
        ['deforest', 'to cut down and remove the trees from an area', ['to plant new trees', 'to walk through a forest', 'to draw a map of a forest']],
        ['descend', 'to go or climb down', ['to climb up', 'to go across', 'to go around']],
        ['enlarge', 'to make bigger', ['to make smaller', 'to measure', 'to make shorter']],
        ['endanger', 'to put in danger', ['to rescue from danger', 'to warn about danger', 'to end a danger']],
        ['encircle', 'to form a circle around', ['to cut a circle in half', 'to draw a square', 'to break out of a circle']],
        ['entrust', 'to give something to someone to take care of, because you trust them', ['to stop trusting someone', 'to trust too much', 'to tell a lie']],
        ['empower', 'to give power or strength to', ['to take power away', 'to run out of power', 'to be afraid of power']],
        ['autopilot', 'a system that flies a plane by itself', ['a second pilot who helps the captain', 'a pilot in training', 'a car that can fly']],
        ['autobiography', 'the story of a person’s life, written by that same person', ['the story of a person’s life, written by someone else', 'a book about cars', 'a list of famous people’s signatures']],
        ['automatic', 'working by itself', ['worked by hand', 'broken and not working', 'working very slowly']],
        ['extraordinary', 'far beyond ordinary; amazing', ['very ordinary and plain', 'a little worse than usual', 'happening every day']],
        ['extraterrestrial', 'from outside the Earth', ['living under the ground', 'from another country', 'living in the sea']],
        ['supersonic', 'faster than the speed of sound', ['slower than sound', 'very quiet', 'very loud']],
        ['superhuman', 'having more power than a normal human', ['weaker than a normal human', 'having the body of an animal', 'a human who works at a supermarket']],
        ['multicolored', 'having many colors', ['having one color', 'having no color', 'having two colors']],
        ['multilingual', 'able to speak many languages', ['able to speak only one language', 'able to speak two languages', 'unable to speak']],
        ['bilingual', 'able to speak two languages', ['able to speak only one language', 'able to speak three languages', 'able to speak many languages']],
        ['semicircle', 'half of a circle', ['a whole circle', 'a circle inside another circle', 'three circles in a row']],
        ['hemisphere', 'half of a sphere, or half of the Earth', ['the whole Earth', 'the center of the Earth', 'a tiny sphere']],
        ['circumference', 'the distance around a circle', ['the distance straight across a circle', 'the space inside a circle', 'the center point of a circle']],
        ['circumnavigate', 'to sail or travel all the way around', ['to sail straight across a lake', 'to sail under the water', 'to sail back home']],
        ['telecommute', 'to work from home, far from the office, using a computer or phone', ['to drive to the office every day', 'to watch television at work', 'to work together in one room']],
        ['nonverbal', 'without words', ['using lots of words', 'spoken very loudly', 'written down']],
        ['nontoxic', 'not poisonous', ['very poisonous', 'a little poisonous', 'full of vitamins']],
        ['prehistoric', 'from the time before history was written down', ['from last year', 'from the future', 'written in a history book']],
        ['postwar', 'after a war', ['before a war', 'during a war', 'against war']],
        ['postscript', 'a note added after the end of a letter', ['the greeting at the start of a letter', 'the stamp on a letter', 'a letter written before another letter']],
        ['subheading', 'a smaller heading that comes under a main heading', ['the main title of a book', 'the last line of a page', 'a heading written twice']],
        ['overpass', 'a bridge that carries one road over another', ['a tunnel that goes under a road', 'a road that runs next to a river', 'a ticket to pass through a gate']],
        ['underpass', 'a road or path that goes under another road', ['a bridge that goes over a road', 'a road that goes too fast', 'a pass to get into a show']],
        ['overcrowded', 'with too many people in it', ['with too few people in it', 'completely empty', 'with exactly the right number of people']],
        ['undercooked', 'not cooked enough', ['cooked too long', 'cooked twice', 'cooked outdoors']],
        ['mismatched', 'put together wrongly; not matching', ['matching perfectly', 'matched twice', 'brand-new']],
        ['reunite', 'to bring together again', ['to pull apart', 'to meet for the first time', 'to unite too much']],
        ['ex-champion', 'someone who used to be the champion', ['the newest champion', 'someone who never won', 'a champion who is leaving the room']],
        ['exhale', 'to breathe out', ['to breathe in', 'to hold your breath', 'to breathe again']],
        ['export', 'to send goods out of a country to sell', ['to bring goods into a country', 'to carry goods across town', 'to make goods in a factory']],
        ['transplant', 'to move a plant from one place and plant it in another', ['to plant again in the same spot', 'to plant seeds under the ground', 'to pull a plant out and throw it away']],
        ['interplanetary', 'between planets', ['inside one planet', 'under a planet’s surface', 'before the planets formed']],
        ['forearm', 'the front part of your arm, between the elbow and the wrist', ['your upper arm, near the shoulder', 'four arms', 'your whole arm']],
        ['copilot', 'a second pilot who flies together with the main pilot', ['a system that flies the plane by itself', 'a pilot who always flies alone', 'a copy of a pilot’s map']],
        ['megaphone', 'a cone that makes your voice much louder', ['a tiny telephone', 'a very old telephone', 'a phone that calls far away']],
        ['triathlon', 'a race with three sports: swimming, biking and running', ['a race for three runners', 'a race that lasts three days', 'a race on a three-wheeled bike']],
        ['microorganism', 'a living thing too small to see without a microscope', ['a very large animal', 'a tiny musical instrument', 'a part of a computer']],
    ].map(([w, d, wrong]) => ({ w, d, wrong }));

    // ── Build the word: [base, meaning, answer, extra accepted] ──
    const BUILD = [
        ['night', 'the middle of the night; twelve o’clock at night', 'midnight'], ['day', 'the middle of the day; noon', 'midday'],
        ['week', 'the middle of the week', 'midweek'], ['summer', 'the middle of summer', 'midsummer'], ['field', 'the middle part of a playing field', 'midfield'],
        ['head', 'the front of your head, above your eyes', 'forehead'], ['arm', 'the front part of your arm, between the elbow and the wrist', 'forearm'],
        ['warn', 'to warn ahead of time', 'forewarn'], ['see', 'to know that something will happen before it does', 'foresee'],
        ['paw', 'one of an animal’s front paws', 'forepaw'], ['game', 'happening before a game', 'pregame'], ['war', 'happening after a war', 'postwar'],
        ['historic', 'from the time before history was written down', 'prehistoric'],
        ['worker', 'a person you work together with', 'coworker', ['co-worker']], ['pilot', 'a second pilot who flies together with the main pilot', 'copilot', ['co-pilot']],
        ['author', 'a person who writes a book together with someone else', 'coauthor', ['co-author']], ['exist', 'to live together at the same time and place', 'coexist', ['co-exist']],
        ['frost', 'to remove the frost or ice from', 'defrost'], ['code', 'to change a code back into plain words', 'decode'],
        ['throne', 'to remove a ruler from the throne', 'dethrone'], ['forest', 'to cut down and remove all the trees from an area', 'deforest'],
        ['bug', 'to remove the mistakes (bugs) from a computer program', 'debug'],
        ['large', 'to make larger', 'enlarge'], ['danger', 'to put in danger', 'endanger'], ['circle', 'to form a circle around', 'encircle'],
        ['rich', 'to make richer or better', 'enrich'], ['power', 'to give power to', 'empower'],
        ['freeze', 'a liquid that works against freezing', 'antifreeze'], ['bacterial', 'working against bacteria (germs)', 'antibacterial', ['anti-bacterial']],
        ['clockwise', 'turning the opposite way from a clock’s hands', 'counterclockwise', ['counter-clockwise']], ['attack', 'an attack made back against an attacker', 'counterattack', ['counter-attack']],
        ['human', 'having more power than a normal human', 'superhuman'], ['van', 'a small van', 'minivan'], ['bus', 'a small bus', 'minibus'],
        ['ordinary', 'far beyond ordinary; amazing', 'extraordinary'],
        ['run', 'to run faster than', 'outrun'], ['number', 'to be more in number than', 'outnumber'], ['smart', 'to beat someone by being smarter', 'outsmart'],
        ['grow', 'to grow too big for', 'outgrow'], ['last', 'to last longer than', 'outlast'],
        ['ground', 'below the surface of the ground', 'underground'], ['water', 'below the surface of the water', 'underwater'],
        ['fed', 'given too little food', 'underfed'], ['paid', 'paid too little', 'underpaid'], ['crowded', 'with too many people in it', 'overcrowded'],
        ['priced', 'costing too much', 'overpriced'],
        ['state', 'between or connecting two or more states', 'interstate'], ['planetary', 'between planets', 'interplanetary'],
        ['continental', 'crossing a whole continent', 'transcontinental'], ['Atlantic', 'crossing the Atlantic Ocean', 'transatlantic', ['trans-Atlantic']],
        ['heading', 'a smaller heading that comes under a main heading', 'subheading'], ['freezing', 'below freezing', 'subfreezing'],
        ['sweet', 'partly sweet', 'semisweet'], ['colored', 'having many colors', 'multicolored', ['multi-colored']], ['purpose', 'having many uses', 'multipurpose', ['multi-purpose']],
        ['cycle', 'a cycle with only one wheel', 'unicycle'], ['sense', 'words or ideas that make no sense', 'nonsense'], ['toxic', 'not poisonous', 'nontoxic', ['non-toxic']],
        ['verbal', 'without words', 'nonverbal', ['non-verbal']], ['champion', 'someone who used to be the champion', 'ex-champion', ['ex champion', 'exchampion']],
        ['president', 'someone who used to be the president', 'ex-president', ['ex president', 'expresident']], ['matched', 'put together wrongly; not matching', 'mismatched'],
        ['unite', 'to bring together again', 'reunite'], ['tie', 'to undo a knot', 'untie'],
    ].map(([base, mean, w, acc]) => ({ base, mean, w, acc: [w].concat(acc || []) }));

    // ── Opposite partners: [word, its prefix, partner, partner's prefix, why] ──
    const OPP = [
        ['inhale', 'in', 'exhale', 'ex', 'In- means in and ex- means out: breathe in, breathe out.'],
        ['import', 'im', 'export', 'ex', 'Im- means into and ex- means out: bring goods into a country, send goods out of it.'],
        ['include', 'in', 'exclude', 'ex', 'In- means in and ex- means out: let someone in, or leave someone out.'],
        ['interior', 'in', 'exterior', 'ex', 'The interior is the inside; the exterior is the outside.'],
        ['internal', 'in', 'external', 'ex', 'Internal means inside; external means outside.'],
        ['increase', 'in', 'decrease', 'de', 'De- can mean down: to increase is to grow bigger; to decrease is to go down, to get smaller.'],
        ['inflate', 'in', 'deflate', 'de', 'De- can mean remove: inflate fills something with air; deflate lets the air out.'],
        ['encode', 'en', 'decode', 'de', 'En- means put into and de- means undo: put a message into code, or take it back out of code.'],
        ['immigrate', 'im', 'emigrate', 'e', 'Im- means into and e- (a short form of ex-) means out: move into a new country, or move out of your old one.'],
        ['prewar', 'pre', 'postwar', 'post', 'Pre- means before and post- means after.'], ['pregame', 'pre', 'postgame', 'post', 'Pre- means before and post- means after.'],
        ['overpaid', 'over', 'underpaid', 'under', 'Over- means too much and under- means too little.'],
        ['overcooked', 'over', 'undercooked', 'under', 'Over- means too much and under- means too little.'],
        ['overweight', 'over', 'underweight', 'under', 'Over- means too much and under- means too little.'],
        ['overestimate', 'over', 'underestimate', 'under', 'Over- means too much (a guess that is too high); under- means too little (a guess that is too low).'],
        ['overfed', 'over', 'underfed', 'under', 'Over- means too much and under- means too little.'],
        ['overcharge', 'over', 'undercharge', 'under', 'Over- means too much and under- means too little.'],
        ['overpass', 'over', 'underpass', 'under', 'An overpass goes over a road; an underpass goes under it.'],
        ['indoors', 'in', 'outdoors', 'out', 'In means inside and out means outside.'], ['input', 'in', 'output', 'out', 'What goes in is input; what comes out is output.'],
        ['inbound', 'in', 'outbound', 'out', 'An inbound train is coming in; an outbound train is going out.'], ['infield', 'in', 'outfield', 'out', 'The infield is the inner part of a baseball field; the outfield is the outer part.'],
        ['ascend', 'a', 'descend', 'de', 'De- means down: ascend means climb up and descend means climb down.'],
        ['encourage', 'en', 'discourage', 'dis', 'En- means put into: encourage puts courage into someone; dis- does the opposite and takes it away.'],
        ['enable', 'en', 'disable', 'dis', 'En- means make: enable means make able; dis- means the opposite: disable means make unable.'],
        ['clockwise', '', 'counterclockwise', 'counter', 'Counter- means against or opposite: counterclockwise is the opposite way from clockwise.'],
        ['maximum', 'max', 'minimum', 'min', 'Max- means greatest and min- means least, as in mini-.'],
        ['microscopic', 'micro', 'gigantic', '', ''],
    ].filter(x => x[4]).map(([a, pa, c, pc, why]) => ({ a, pa, c, pc, why }));
    const OPP_ACC = { counterclockwise: ['counterclockwise', 'counter-clockwise'] };

    // ── Which meaning? Prefixes with two meanings. [prefix, [meaning A, words], [meaning B, words]] ──
    const TWO = [
        ['in', ['not', ['incorrect', 'invisible', 'inactive', 'incomplete', 'inexpensive', 'informal', 'insecure']],
            ['in; into', ['inhale', 'indoors', 'input', 'income', 'inland', 'inbox', 'inborn', 'insert']]],
        ['ex', ['out; out of', ['exit', 'exhale', 'export', 'exclude', 'extract', 'exclaim']],
            ['former (used to be)', ['ex-champion', 'ex-president', 'ex-mayor', 'ex-teammate', 'ex-coach', 'ex-member']]],
        ['de', ['remove; undo', ['defrost', 'decode', 'dethrone', 'deforest', 'debug', 'deactivate', 'declutter']],
            ['down', ['descend', 'decrease', 'devalue', 'downgrade'].filter(w => w !== 'downgrade')]],
        ['un', ['not', ['unhappy', 'unafraid', 'unfinished', 'unkind', 'unsafe', 'unwise']],
            ['undo; do the opposite of', ['untie', 'unlock', 'unzip', 'unpack', 'unwrap', 'unbutton', 'unfold']]],
        ['over', ['too much', ['overeat', 'overcooked', 'overpriced', 'overcrowded', 'oversleep', 'overfed']],
            ['over; above', ['overhead', 'overpass', 'overboard', 'overcoat', 'overhang']]],
        ['under', ['under; below', ['underground', 'underwater', 'underline', 'undershirt', 'underpass']],
            ['too little', ['underpaid', 'undercooked', 'underweight', 'underfed', 'underestimate']]],
        ['fore', ['front', ['forehead', 'forearm', 'foreground', 'forepaw']], ['before', ['forecast', 'foresee', 'forewarn', 'foretell']]],
        ['out', ['out; outside', ['outdoors', 'outfield', 'outskirts', 'outbound']], ['more than; better than', ['outrun', 'outsmart', 'outnumber', 'outlast', 'outgrow']]],
        ['super', ['above; over', ['supervise', 'superstructure']], ['more than usual; extra', ['superhuman', 'superhero', 'supersize', 'superstar', 'supersonic']]],
    ];
    const TWO_GLOSS = {
        invisible: 'not able to be seen', incomplete: 'not complete', inexpensive: 'not expensive', informal: 'not formal; relaxed', insecure: 'not safe, or not sure of yourself',
        income: 'money that comes in', inborn: 'something you had in you from birth', insert: 'to put something into something else',
        'ex-mayor': 'someone who used to be the mayor', 'ex-coach': 'someone who used to be the coach', 'ex-member': 'someone who used to be a member',
        declutter: 'to remove clutter (messy extra stuff)', devalue: 'to lower the value of', unhappy: 'not happy', unkind: 'not kind', unsafe: 'not safe', unwise: 'not wise',
        unbutton: 'to undo the buttons', unfold: 'to open something that was folded', oversleep: 'to sleep too long', overfed: 'fed too much', overcoat: 'a coat worn over other clothes',
        overhang: 'to stick out over something', undershirt: 'a shirt worn under other clothes', outbound: 'going out, away from a place',
        superstructure: 'the part of a building or ship built above the main part', superstar: 'a star who is more famous than usual',
    };
    const TWO_ITEMS = [];
    TWO.forEach(([p, A, B]) => {
        [A, B].forEach(([m, ws], k) => ws.forEach(w => TWO_ITEMS.push({ p, w, m, other: (k ? A : B)[0], g: glossOf(w) || TWO_GLOSS[w] || '' })));
    });

    // ── Best word for the sentence: [sentence, right, wrong, wrong] ──
    const BEST = [
        ['The cars stopped at the busy ___ where Oak Street crosses Main Street.', 'intersection', 'intermission', 'interview'],
        ['During the ___, we bought popcorn before the second half of the play.', 'intermission', 'intersection', 'interview'],
        ['A reporter asked the mayor questions in a TV ___.', 'interview', 'intermission', 'intersection'],
        ['Please don’t ___ your sister while she is talking.', 'interrupt', 'intersect', 'interact'],
        ['The new science museum lets kids ___ with the exhibits by touching and building.', 'interact', 'interrupt', 'intersect'],
        ['We had to ___ the picnic until next weekend because of the storm.', 'postpone', 'preheat', 'propel'],
        ['The weather ___ says it will snow tomorrow.', 'forecast', 'forehead', 'foreground'],
        ['In the painting, a red barn stands in the ___, and mountains rise far behind it.', 'foreground', 'forecast', 'forearm'],
        ['Dinosaurs lived in ___ times, long before anyone wrote anything down.', 'prehistoric', 'postwar', 'extraterrestrial'],
        ['After the game, the coach gave a short ___ speech in the locker room.', 'postgame', 'pregame', 'prewar'],
        ['Lily ___ her winter coat; it is too small for her now.', 'outgrew', 'outran', 'outnumbered'],
        ['The geese ___ the ducks at the pond, fifty to twelve.', 'outnumbered', 'outgrew', 'outsmarted'],
        ['The clever fox ___ the dogs by hiding in a hollow log.', 'outsmarted', 'outnumbered', 'outgrew'],
        ['Put ___ in the car so the water in the engine won’t freeze in winter.', 'antifreeze', 'autopilot', 'megaphone'],
        ['Wash the cutting board with ___ soap to fight germs.', 'antibacterial', 'extraterrestrial', 'multipurpose'],
        ['Take the chicken out of the freezer so it can ___ before dinner.', 'defrost', 'deforest', 'decode'],
        ['The spies used a special key to ___ the secret message.', 'decode', 'defrost', 'dethrone'],
        ['When people ___ a hillside, rain can wash the soil away because no tree roots hold it.', 'deforest', 'defrost', 'decode'],
        ['The young player ___ the champion in the final match.', 'dethroned', 'defrosted', 'decoded'],
        ['Trash in the river can ___ the fish that live there.', 'endanger', 'enlarge', 'encircle'],
        ['Can you ___ this photo so we can see the tiny bird better?', 'enlarge', 'endanger', 'entrust'],
        ['The pilot switched on the ___ so the plane could fly itself for a while.', 'autopilot', 'copilot', 'autograph'],
        ['The ___ took over the controls when the captain needed a rest.', 'copilot', 'autopilot', 'coworker'],
        ['The famous scientist wrote her ___, the true story of her own life.', 'autobiography', 'autograph', 'automobile'],
        ['After the concert, the singer signed her ___ on my ticket.', 'autograph', 'autobiography', 'autopilot'],
        ['Mom and her ___ work at the same bank.', 'coworkers', 'copilots', 'coauthors'],
        ['Our cat and our dog ___ peacefully; they even nap on the same rug.', 'coexist', 'copilot', 'coauthor'],
        ['If everyone will ___, we can clean the whole park in an hour.', 'cooperate', 'counterattack', 'outnumber'],
        ['The coach shouted through a ___ so the whole field could hear her.', 'megaphone', 'microscope', 'microchip'],
        ['We looked at a drop of pond water under a ___ and saw tiny creatures swimming.', 'microscope', 'telescope', 'megaphone'],
        ['The ___ jet flew faster than the speed of sound.', 'supersonic', 'superhuman', 'subtropical'],
        ['Lifting a car with one hand would take ___ strength.', 'superhuman', 'supersonic', 'multicolored'],
        ['The mole digs its tunnels ___.', 'underground', 'overhead', 'outdoors'],
        ['A flock of geese flew ___, honking loudly.', 'overhead', 'underground', 'underwater'],
        ['The highway crosses the railroad tracks on an ___, high above the trains.', 'overpass', 'underpass', 'outfield'],
        ['We walked through the ___ beneath the busy highway.', 'underpass', 'overpass', 'overhead'],
        ['The ship made a ___ trip from New York to London.', 'transatlantic', 'transcontinental', 'subterranean'],
        ['The ___ railroad crossed the whole country from the Atlantic coast to the Pacific coast.', 'transcontinental', 'transatlantic', 'interplanetary'],
        ['Our team played in an ___ tournament with teams from twelve countries.', 'international', 'interstate', 'interplanetary'],
        ['We drove on the ___ highway from Ohio to Indiana.', 'interstate', 'international', 'interplanetary'],
        ['My cousin speaks English and Spanish, so she is ___.', 'bilingual', 'trilingual', 'monolingual'],
        ['The children sat in a ___ around the storyteller, like the shape of a rainbow.', 'semicircle', 'hemisphere', 'triangle'],
        ['We baked cookies with ___ chocolate chips, which are partly sweet and partly bitter.', 'semisweet', 'multicolored', 'nontoxic'],
        ['The baby’s crayons are ___, so they are safe even if she chews on them.', 'nontoxic', 'nonverbal', 'nonfat'],
        ['A shrug is a ___ message, because it uses no words.', 'nonverbal', 'nontoxic', 'nonfat'],
        ['That story about a toaster that sings opera is complete ___!', 'nonsense', 'nonfiction', 'nontoxic'],
        ['The rescued puppy was ___, so the vet told us to give it extra meals.', 'underfed', 'overfed', 'overcrowded'],
        ['The bus was so ___ that some people had to stand in the aisle.', 'overcrowded', 'underweight', 'overhead'],
        ['The chicken was still pink in the middle because it was ___.', 'undercooked', 'overcooked', 'overpriced'],
        ['Twenty dollars for one apple? That’s ___!', 'overpriced', 'underpaid', 'overcrowded'],
        ['The lifeguard will ___ the swimmers to keep everyone safe.', 'supervise', 'submerge', 'supersize'],
        ['Push the toy boat down to ___ it in the bathtub.', 'submerge', 'supervise', 'subtract'],
        ['The movie was in French, so we read the English ___ at the bottom of the screen.', 'subtitles', 'subheadings', 'subways'],
        ['At ___, the clock struck twelve and everyone shouted, “Happy New Year!”', 'midnight', 'midday', 'midweek'],
        ['The acrobat did a flip in ___ before landing on the mat.', 'midair', 'midweek', 'midnight'],
        ['Our coach is an ___; she won the state title ten years ago.', 'ex-champion', 'ex-president', 'extraterrestrial'],
        ['Take a deep breath in, then ___ slowly through your mouth.', 'exhale', 'inhale', 'export'],
        ['Brazil ___ coffee to many other countries.', 'exports', 'imports', 'transplants'],
        ['Can you ___ this Spanish poem into English?', 'translate', 'transplant', 'transport'],
        ['Trucks ___ fruit from farms to grocery stores.', 'transport', 'translate', 'transplant'],
        ['Don’t ___ the storm; it is much stronger than it looks.', 'underestimate', 'overestimate', 'outnumber'],
        ['Leo wore ___ socks today, one striped and one dotted.', 'mismatched', 'nonverbal', 'overhead'],
    ];
    const BEST_GLOSS = { intersect: 'to cross each other', interview: 'a meeting where one person asks another questions', outgrew: 'grew too big for', outran: 'ran faster than', outnumbered: 'were more in number than', outsmarted: 'beat by being smarter', dethroned: 'removed from the top place', defrosted: 'thawed', decoded: 'changed a code into plain words', automobile: 'a car (it moves by itself, with no horse)', coworkers: 'people you work together with', copilots: 'second pilots', coauthors: 'people who write a book together', subtract: 'to take away (a number)', subtropical: 'near the tropics', subtitles: 'words printed at the bottom of a movie screen', subheadings: 'smaller headings under main headings', subways: 'underground trains', exports: 'sends out of the country to sell', imports: 'brings into the country', transplants: 'moves plants to a new place', translate: 'to change words from one language into another', overestimate: 'to guess too high', overfed: 'fed too much', trilingual: 'able to speak three languages', monolingual: 'able to speak only one language', subterranean: 'underground', nonfiction: 'writing about real things', nonfat: 'with no fat', midweek: 'the middle of the week' };
    const gl = w => glossOf(w) || BEST_GLOSS[w] || TWO_GLOSS[w] || '';

    // ── New-word decoder: [sentence with <b>word</b>, word, right meaning, wrong meanings, how the parts help] ──
    const DECODE = [
        ['Explorers followed a <b>subterranean</b> river through dark caves.', 'subterranean', 'flowing under the ground', ['flowing across a desert', 'very wide and fast', 'flowing above the clouds'], 'sub- = under, and terra means earth or ground (think of terrain).'],
        ['Our <b>multilingual</b> tour guide explained the paintings in English, French and Japanese.', 'multilingual', 'able to speak many languages', ['able to speak only one language', 'very funny', 'able to paint many pictures'], 'multi- = many, and lingu- means language.'],
        ['The <b>transcontinental</b> railroad joined the east coast to the west coast.', 'transcontinental', 'crossing a whole continent', ['running under a continent', 'going around the whole world', 'staying inside one city'], 'trans- = across + continental.'],
        ['Her dream is to <b>circumnavigate</b> the globe in a small sailboat.', 'circumnavigate', 'to sail all the way around', ['to sail across a small lake', 'to sail under the sea', 'to sail back home'], 'circum- = around, and navigate means to steer a ship.'],
        ['The book tells about an <b>interplanetary</b> trip from Earth to Mars.', 'interplanetary', 'between planets', ['inside one planet', 'under a planet’s surface', 'before the planets formed'], 'inter- = between + planetary.'],
        ['The library holds a <b>semiannual</b> book sale, once in the fall and once in the spring.', 'semiannual', 'happening twice a year (every half year)', ['happening once a year', 'happening every two years', 'happening every month'], 'semi- = half, and annual means every year: every half year.'],
        ['Our town had a parade for its <b>bicentennial</b>.', 'bicentennial', 'its 200th birthday', ['its 2nd birthday', 'its 100th birthday', 'its 20th birthday'], 'bi- = two and cent- = hundred: two hundred years.'],
        ['Great-Grandma Rosa is a <b>centenarian</b>; she just turned 101.', 'centenarian', 'a person who is 100 years old or older', ['a person who collects pennies', 'a person who lives in the center of town', 'a person who is ten years old'], 'cent- = hundred.'],
        ['A horse is a <b>quadruped</b>, but a chicken is not.', 'quadruped', 'an animal that walks on four feet', ['an animal that walks on two feet', 'an animal with no feet', 'an animal with many feet'], 'quadr- = four, and ped means foot (think of pedal).'],
        ['Ostriches and people are both <b>bipeds</b>.', 'bipeds', 'animals that walk on two feet', ['animals that can fly', 'animals that walk on four feet', 'animals that eat plants'], 'bi- = two, and ped means foot.'],
        ['Before he moved to Mexico, Sam was <b>monolingual</b>; now he speaks Spanish too.', 'monolingual', 'able to speak only one language', ['able to speak two languages', 'unable to speak', 'able to speak very loudly'], 'mono- = one, and lingu- means language.'],
        ['The <b>antiglare</b> screen made it easy to read my tablet in bright sunlight.', 'antiglare', 'stopping bright reflected light', ['making the screen brighter', 'making the screen bigger', 'stopping the screen from breaking'], 'anti- = against + glare.'],
        ['Grandpa drinks <b>decaffeinated</b> coffee in the evening so he can sleep.', 'decaffeinated', 'with the caffeine taken out', ['with extra caffeine added', 'very hot', 'with sugar added'], 'de- = remove + caffeine.'],
        ['We run a <b>dehumidifier</b> in our damp basement.', 'dehumidifier', 'a machine that takes moisture out of the air', ['a machine that adds moisture to the air', 'a heater', 'a machine that cleans floors'], 'de- = remove + humid (damp).'],
        ['Scientists dream of <b>interstellar</b> travel to faraway solar systems.', 'interstellar', 'between the stars', ['around the Earth only', 'under the sea', 'very slow'], 'inter- = between, and stell- means star (think of stellar).'],
        ['The old shipwreck lay <b>submerged</b> near the reef.', 'submerged', 'completely under water', ['floating on top of the water', 'lying on the beach', 'broken in half'], 'sub- = under, and merge means to sink or dip.'],
        ['We met at a <b>prearranged</b> spot by the fountain.', 'prearranged', 'planned ahead of time', ['chosen by accident', 'changed at the last minute', 'far away'], 'pre- = before + arranged.'],
        ['At the end of her letter, Ana added a <b>postscript</b>: “P.S. Feed the fish!”', 'postscript', 'a note added after the end of a letter', ['the greeting at the start of a letter', 'the signature', 'the address on the envelope'], 'post- = after, and script means writing.'],
        ['Thanks to Dad’s <b>foresight</b>, we had umbrellas when the storm hit.', 'foresight', 'thinking ahead about what might happen', ['very sharp eyesight', 'looking back at the past', 'forgetting things'], 'fore- = before + sight.'],
        ['These hiking boots will <b>outlast</b> my old sneakers.', 'outlast', 'last longer than', ['wear out faster than', 'cost more than', 'look newer than'], 'out- = more than + last.'],
        ['The farm is on the <b>outskirts</b> of town, past the last row of houses.', 'outskirts', 'the outer edges', ['the busy center', 'a skirt shop', 'the tallest buildings'], 'out- = outside + skirts (edges).'],
        ['Chess club is an <b>extracurricular</b> activity that meets after school.', 'extracurricular', 'outside of regular classes', ['part of math class', 'something every student must do', 'very boring'], 'extra- = outside of or beyond + curriculum (the regular lessons).'],
        ['The march was <b>nonviolent</b>; people walked together and sang.', 'nonviolent', 'without violence; peaceful', ['very violent', 'secret', 'very fast'], 'non- = not or without + violent.'],
        ['Coal is a <b>nonrenewable</b> resource; once it is used up, it is gone.', 'nonrenewable', 'not able to be replaced or made new again', ['able to be made again and again', 'free for everyone', 'very clean'], 'non- = not + renewable (able to be made new again).'],
        ['The rumor spread <b>misinformation</b> about the school closing.', 'misinformation', 'wrong or false information', ['helpful information', 'secret information', 'missing information'], 'mis- = wrongly + information.'],
        ['The nurse put cream on the bee sting to <b>counteract</b> the itching.', 'counteract', 'to work against and stop', ['to make worse', 'to count carefully', 'to act in a play'], 'counter- = against + act.'],
        ['The artist painted a <b>self-portrait</b> while looking in a mirror.', 'self-portrait', 'a picture an artist makes of himself or herself', ['a picture of a king', 'a picture of a landscape', 'a picture painted by a machine'], 'self- means of yourself, by yourself.'],
        ['Dad <b>telecommutes</b> on Fridays, working on his laptop at the kitchen table.', 'telecommutes', 'works from far away from the office', ['drives to the office', 'watches TV at work', 'takes a day off'], 'tele- = far + commute (travel to work).'],
        ['Yogurt is made with helpful <b>microorganisms</b>.', 'microorganisms', 'tiny living things too small to see', ['large farm animals', 'vitamins', 'pieces of fruit'], 'micro- = very small + organism (living thing).'],
        ['Tokyo is a <b>megacity</b> where millions of people live.', 'megacity', 'a huge city', ['a tiny village', 'an old city', 'a city in the mountains'], 'mega- = huge + city.'],
        ['Every insect is a <b>hexapod</b>.', 'hexapod', 'an animal with six legs', ['an animal with eight legs', 'an animal with wings', 'an animal with no legs'], 'hex- = six, and pod means foot (think of tripod).'],
        ['The flag of Italy is a <b>tricolor</b> of green, white and red.', 'tricolor', 'a flag with three colors', ['a flag with three stars', 'a flag with one color', 'a very old flag'], 'tri- = three + color.'],
        ['“Refrigerator” is a <b>polysyllabic</b> word.', 'polysyllabic', 'having many syllables', ['having one syllable', 'hard to spell', 'rhyming'], 'poly- = many + syllable.'],
        ['“Cat,” “dog” and “sun” are <b>monosyllabic</b> words.', 'monosyllabic', 'having one syllable', ['having many syllables', 'about animals', 'misspelled'], 'mono- = one + syllable.'],
        ['The <b>overgrown</b> garden was full of tall weeds and tangled vines.', 'overgrown', 'grown too much; wild', ['neatly trimmed', 'brand-new', 'grown under water'], 'over- = too much + grown.'],
        ['The shelter fed the <b>undernourished</b> kitten three small meals a day.', 'undernourished', 'not getting enough food', ['fed too much', 'very sleepy', 'very playful'], 'under- = too little + nourished (fed).'],
        ['The lost puppy was <b>reunited</b> with its family.', 'reunited', 'brought together again', ['separated', 'found for the first time', 'given away'], 're- = again + united (joined).'],
        ['The canoe stopped <b>midstream</b> while we watched a heron.', 'midstream', 'in the middle of the stream', ['at the edge of the stream', 'at the start of the trip', 'under the water'], 'mid- = middle + stream.'],
        ['She was a <b>cofounder</b> of the animal shelter, along with two friends.', 'cofounder', 'one of the people who started it together', ['the only person who started it', 'a volunteer who walks the dogs', 'the first pet adopted there'], 'co- = together + founder (a person who starts something).'],
        ['Please <b>deactivate</b> the alarm before you open the door.', 'deactivate', 'turn off', ['turn on', 'make louder', 'repair'], 'de- = remove or undo + activate (turn on).'],
        ['Fresh compost will <b>enrich</b> the soil in our garden.', 'enrich', 'make better and richer', ['make poorer', 'dry out', 'wash away'], 'en- = make + rich.'],
        ['The ancient insect was <b>encased</b> in a drop of hardened tree sap.', 'encased', 'closed up inside', ['broken out of', 'painted', 'cut in half'], 'en- = put into + case.'],
        ['The crowd sang <b>antiwar</b> songs and asked the leaders to make peace.', 'antiwar', 'against war', ['in favor of war', 'about winning a war', 'written after a war'], 'anti- = against + war.'],
        ['The rowers’ oars <b>propel</b> the boat across the lake.', 'propel', 'push forward', ['slow down', 'turn around', 'tip over'], 'pro- = forward, and pel means push or drive.'],
        ['When the light turns green, <b>proceed</b> carefully through the crossing.', 'proceed', 'go forward', ['stop and wait', 'back up', 'turn around'], 'pro- = forward, and ceed means go.'],
        ['The club voted not to <b>exclude</b> anyone, so every student could join.', 'exclude', 'leave out', ['invite in', 'pay for', 'teach'], 'ex- = out, and clude means shut: shut out.'],
        ['Workers will <b>transplant</b> the old oak tree to the new park.', 'transplant', 'move and plant in another place', ['cut down', 'plant a second tree next to', 'water every day'], 'trans- = across + plant.'],
    ].map(([s, w, right, wrong, how]) => ({ s, w, right, wrong, how }));

    // ── Which sentence uses the word correctly? [word, right sentence, wrong sentences] ──
    const USE = [
        ['postpone', 'We had to postpone the race until the rain stopped.', ['We had to postpone the race, so it started an hour earlier.', 'Please postpone this letter in the mailbox.']],
        ['defrost', 'Let the frozen peas defrost on the counter before you cook them.', ['Put the water in the freezer to defrost it into ice.', 'The farmer will defrost the field by planting trees.']],
        ['outgrow', 'My little brother will outgrow these shoes by next year.', ['Tomatoes outgrow in our garden every summer.', 'The plant began to outgrow, so it got smaller and smaller.']],
        ['underestimate', 'Don’t underestimate the puppy; it can jump very high.', ['I underestimated the time it would take, so we got there early.', 'She underestimated the box by putting it under the bed.']],
        ['interrupt', 'Please don’t interrupt Grandma while she is telling the story.', ['The two roads interrupt at the corner of Elm and Pine.', 'The quiet class did not say a word; they interrupted all morning.']],
        ['exhale', 'Breathe in through your nose, then exhale through your mouth.', ['Exhale deeply to fill your lungs with fresh air.', 'The fans will exhale the team when it wins.']],
        ['export', 'Farmers in Kenya export tea to countries all over the world.', ['Our town exports bananas from other countries because none grow here.', 'Please export the groceries from the car into the kitchen.']],
        ['foresee', 'Nobody could foresee that the sunny morning would end in a storm.', ['From the hilltop, we could foresee the ships far out at sea.', 'After the movie, I foresaw what had happened in it.']],
        ['cooperate', 'If we cooperate, we can build the fort before lunch.', ['The two teams cooperated by trying to beat each other.', 'I cooperated all by myself in my room.']],
        ['endanger', 'Plastic bags in the ocean can endanger sea turtles.', ['The lifeguard will endanger the swimmer by pulling him to safety.', 'We endangered the movie by turning it off at the end.']],
        ['enlarge', 'The copy machine can enlarge the map so it is easier to read.', ['We enlarged the photo until it was the size of a stamp.', 'Please enlarge the soup by eating it.']],
        ['descend', 'The hikers began to descend the mountain before dark.', ['The rocket will descend into space.', 'We descended the stairs to get to the attic on the top floor.']],
        ['outnumber', 'In our class, girls outnumber boys sixteen to twelve.', ['Three players outnumber eleven players.', 'Let’s outnumber the pages of the book from one to fifty.']],
        ['coexist', 'Many kinds of fish coexist peacefully on the coral reef.', ['The two cats coexist by fighting every single day.', 'The lion coexists all alone on the island.']],
        ['transport', 'Big ships transport cars across the ocean.', ['The doctor will transport the plant into a bigger pot.', 'Can you transport this story into Spanish?']],
        ['submerge', 'The hippo can submerge itself and stay under water for several minutes.', ['The balloon will submerge high into the sky.', 'We submerged the kite above the trees.']],
        ['midway', 'We stopped for lunch midway through the long drive.', ['We stopped for lunch midway, at the very end of the drive.', 'The race was midway around the whole world.']],
        ['forecast', 'The forecast says it will be sunny all weekend.', ['The forecast told us what the weather was like last year.', 'She wore a forecast on her arm to stay warm.']],
        ['prehistoric', 'Scientists found prehistoric cave paintings that are thousands of years old.', ['I bought a prehistoric phone at the store yesterday.', 'In the future, people will live in prehistoric cities on Mars.']],
        ['autobiography', 'In his autobiography, the astronaut wrote about his own trips to space.', ['Maya wrote an autobiography of her favorite singer.', 'I collected an autobiography from a famous player after the game.']],
        ['copilot', 'The copilot helped the captain land the plane safely.', ['The copilot flew the plane all alone, with no one else on board.', 'The plane flew itself on copilot for an hour.']],
        ['antifreeze', 'Dad poured antifreeze into the car before the cold winter.', ['We made ice cubes by adding antifreeze to the water.', 'The antifreeze made the pond freeze solid overnight.']],
        ['decode', 'Can you decode this message written in secret numbers?', ['I will decode my letter so no one else can read it.', 'Please decode the cake with frosting.']],
        ['extraordinary', 'The magician did an extraordinary trick that amazed everyone.', ['It was an extraordinary day: nothing special happened at all.', 'The extraordinary rain fell, just like every other Tuesday.']],
        ['nonverbal', 'A thumbs-up is a nonverbal way to say “good job.”', ['He gave a long nonverbal speech to the class.', 'Please write a nonverbal letter of at least a page.']],
        ['nontoxic', 'The paint is nontoxic, so it is safe for little kids.', ['Don’t touch that nontoxic plant; it is poisonous!', 'Keep nontoxic cleaners away from pets because they are dangerous.']],
        ['overcrowded', 'The tiny elevator was overcrowded, so we waited for the next one.', ['The stadium was overcrowded; only five fans came.', 'Our overcrowded classroom had plenty of empty desks.']],
        ['undercooked', 'The pasta was undercooked and still hard in the middle.', ['The toast was undercooked: black and burned.', 'The cake was undercooked because it baked an hour too long.']],
        ['international', 'The international fair had food from more than thirty countries.', ['Our international game was between two schools in the same town.', 'We took an international trip from our kitchen to our garage.']],
        ['semicircle', 'We sat in a semicircle facing the teacher.', ['A semicircle has no curves at all.', 'The full moon looked like a semicircle, perfectly round.']],
        ['bilingual', 'Our bilingual librarian reads stories in English and Korean.', ['My bilingual brother speaks only one language.', 'The bilingual bicycle has two wheels.']],
        ['outsmart', 'The squirrel tried to outsmart the dog by hiding behind the shed.', ['Our team outsmarted the other team by playing badly on purpose.', 'The fox outsmarted outdoors in the woods.']],
        ['entrust', 'Mrs. Ruiz will entrust her keys to me while she is away.', ['I entrust my brother, so I hid my toys from him.', 'We entrusted the cookies by eating all of them.']],
        ['reunite', 'The friends were reunited after five years apart.', ['The friends were reunited when they met for the very first time.', 'The class reunited and everyone went home.']],
        ['counterclockwise', 'To open the jar, turn the lid counterclockwise.', ['The hands of a clock always move counterclockwise.', 'The counterclockwise is on the kitchen wall.']],
        ['microscope', 'Under the microscope, the onion skin showed tiny cells.', ['We looked at the moon through a microscope.', 'The microscope made the whale look small.']],
    ].map(([w, right, wrong]) => ({ w, right, wrong }));

    // ── Fix the prefix: sentences that need one word of an opposite pair. {right} marks the slot. ──
    const FIX = [
        'After the big win, the players danced in the {postgame} celebration.', 'Before the match, the band played a {pregame} show.',
        'Grandpa told stories about life in the {postwar} years, after the fighting ended.',
        'Breathe in deeply, then {exhale} slowly.', 'The doctor asked me to {inhale} deeply while she listened to my lungs.',
        'Japan has to {import} a lot of oil, because very little is found there.', 'Our state {exports} apples to other countries.',
        'Please don’t {exclude} anyone; everyone can play.', 'The price will {include} lunch, so you don’t need to bring one.',
        'We painted the {exterior} of the house bright blue, so neighbors see it from the street.', 'The {interior} of the cave was dark and cool.',
        'The burger was pink and cold in the middle because it was {undercooked}.', 'The burned pizza was {overcooked}.',
        'The tiny kitten was {underweight}, so the vet gave it extra food.', 'The workers were {underpaid}, so they asked for a raise.',
        'I {underestimated} the hill; it was much steeper than I thought.', 'He {overestimated} his time and finished the test with twenty minutes to spare.',
        'The ice cream truck {overcharged} us: ten dollars for one cone!',
        'We walked through the dark {underpass} beneath the highway.', 'Cars drive on the {overpass} high above the train tracks.',
        'It was raining, so we played board games {indoors}.', 'It was sunny, so we played tag {outdoors}.',
        'The {outbound} train left the city at noon.', 'The {inbound} train brought commuters into the city.',
        'The plane began to {descend} toward the runway.', 'The climbers began to {ascend} the mountain at dawn.',
        'Turn the screw {counterclockwise} to loosen it.', 'The hands of every clock move {clockwise}.',
        'Spies {encode} their messages so enemies cannot read them.', 'We used the key to {decode} the secret note and read it.',
        'Let some air out to {deflate} the pool float.', 'Blow into the balloon to {inflate} it.',
        'The prices {decreased}, so everything cost less.', 'The number of students {increased}, so we needed more desks.',
        'The coach’s kind words {encouraged} me to keep trying.', 'The long line {discouraged} us, so we went home.',
        'The speed limit is the {maximum} speed allowed; you may not go faster.', 'You need a {minimum} of three players; fewer is not enough.',
        'The batter hit the ball deep into the {outfield}.', 'My grandparents {emigrated} from Italy, leaving their home village.',
        'The computer {output} printed out of the printer.',
    ].filter(s => !s.includes('{output}'));
    // The pair partner for each form used in FIX (form → wrong partner, and the pair's explanation).
    const PARTNER = {
        postgame: 'pregame', pregame: 'postgame', postwar: 'prewar', exhale: 'inhale', inhale: 'exhale', import: 'export', exports: 'imports',
        exclude: 'include', include: 'exclude', exterior: 'interior', interior: 'exterior', undercooked: 'overcooked', overcooked: 'undercooked',
        underweight: 'overweight', underpaid: 'overpaid', underestimated: 'overestimated', overestimated: 'underestimated', overcharged: 'undercharged',
        underpass: 'overpass', overpass: 'underpass', indoors: 'outdoors', outdoors: 'indoors', outbound: 'inbound', inbound: 'outbound',
        descend: 'ascend', ascend: 'descend', counterclockwise: 'clockwise', clockwise: 'counterclockwise', encode: 'decode', decode: 'encode',
        deflate: 'inflate', inflate: 'deflate', decreased: 'increased', increased: 'decreased', encouraged: 'discouraged', discouraged: 'encouraged',
        maximum: 'minimum', minimum: 'maximum', outfield: 'infield', emigrated: 'immigrated',
    };
    const FIX_WHY = {
        postgame: 'post- = after', pregame: 'pre- = before', postwar: 'post- = after', exhale: 'ex- = out', inhale: 'in- = in', import: 'im- = into',
        exports: 'ex- = out', exclude: 'ex- = out (leave out)', include: 'in- = in (let in)', exterior: 'ex- = out (the outside)', interior: 'in- = in (the inside)',
        undercooked: 'under- = too little', overcooked: 'over- = too much', underweight: 'under- = too little', underpaid: 'under- = too little',
        underestimated: 'under- = too little (a guess that was too low)', overestimated: 'over- = too much (a guess that was too high)', overcharged: 'over- = too much',
        underpass: 'under- = below', overpass: 'over- = above', indoors: 'in = inside', outdoors: 'out = outside', outbound: 'out = going out', inbound: 'in = coming in',
        descend: 'de- = down', ascend: 'ascend means climb up', counterclockwise: 'counter- = opposite', clockwise: 'clockwise is the way a clock’s hands move',
        encode: 'en- = put into (code)', decode: 'de- = undo (the code)', deflate: 'de- = remove (the air)', inflate: 'in- = into (put air in)',
        decreased: 'de- = down', increased: 'increase means grow bigger', encouraged: 'en- = put into (courage)', discouraged: 'dis- = the opposite (took courage away)',
        maximum: 'max- = greatest', minimum: 'min- = least', outfield: 'out = outside, the outer part', emigrated: 'e- (ex-) = out of a country',
    };
    const FIX_ACC = { counterclockwise: ['counterclockwise', 'counter-clockwise'] };

    // ── Open writing ──
    const INVENT = [
        ['mega', 'huge', 'megasandwich', 'a huge sandwich', 'The megasandwich was so long that our whole team shared it.'],
        ['micro', 'very small', 'microcookie', 'a tiny cookie', 'Each microcookie was smaller than a button, so I ate ten.'],
        ['anti', 'against', 'antiboredom', 'working against boredom', 'Grandma packed an antiboredom bag of puzzles for the long trip.'],
        ['co', 'together; with', 'cochef', 'a chef who cooks together with another chef', 'I was Dad’s cochef, and we made pancakes side by side.'],
        ['pre', 'before', 'prebreakfast', 'happening before breakfast', 'Our dog needs a prebreakfast walk before anyone else eats.'],
        ['post', 'after', 'postbirthday', 'happening after a birthday', 'I had the postbirthday blues when all the cake was gone.'],
        ['tri', 'three', 'tribike', 'a bike built for three riders', 'The three cousins pedaled the tribike around the park.'],
        ['multi', 'many', 'multipocket', 'having many pockets', 'My multipocket backpack holds pencils, snacks, a map and a flashlight.'],
        ['semi', 'half; partly', 'semiholiday', 'a day that is partly a holiday', 'The last day of school is a semiholiday: half lessons, half party.'],
        ['out', 'more than; better than', 'outgiggle', 'to giggle more than someone else', 'My little sister can outgiggle anyone in the family.'],
        ['de', 'remove; undo', 'demud', 'to remove the mud from', 'After the soccer game, we had to demud our cleats with a hose.'],
        ['mid', 'middle', 'midsneeze', 'in the middle of a sneeze', 'The cat jumped on my lap midsneeze, and I scared it away.'],
        ['tele', 'far', 'telesniffer', 'a machine that lets you smell things far away', 'With a telesniffer, I could smell Grandma’s bread from across town.'],
        ['auto', 'self', 'autobed', 'a bed that makes itself', 'If I had an autobed, my room would always look neat.'],
        ['inter', 'between; among', 'interclass', 'between different classes', 'The fourth and fifth grades had an interclass spelling bee.'],
        ['super', 'more than usual; extra', 'supersnack', 'an extra-big, extra-good snack', 'After the hike, we ate a supersnack of fruit, nuts and cheese.'],
        ['under', 'too little', 'underslept', 'having slept too little', 'I was underslept and yawned all morning.'],
        ['mono', 'one', 'monoshoe', 'a single shoe worn alone', 'The puppy stole one sneaker, so I hopped around in my monoshoe.'],
    ];
    const SHOW = [
        ['postpone', 'to put off until later', 'The rain was so heavy that the coach had to postpone our game until Saturday.'],
        ['outnumber', 'to be more in number than', 'At the bird feeder, the sparrows outnumbered the cardinals ten to one.'],
        ['foresee', 'to know something will happen before it does', 'Mom could foresee that we would be hungry, so she packed extra sandwiches.'],
        ['submerge', 'to put or go completely under water', 'The turtle submerged itself until only bubbles showed where it was.'],
        ['cooperate', 'to work together', 'When we cooperate, one person holds the board while the other hammers.'],
        ['endanger', 'to put in danger', 'Feeding bread to ducks can endanger them, because it is not healthy food for them.'],
        ['midway', 'halfway', 'Midway up the hill, we sat on a rock to catch our breath before climbing the rest.'],
        ['defrost', 'to thaw; to remove the ice from', 'Dad scraped the car windows and ran the heater to defrost them.'],
        ['interrupt', 'to break in while someone is talking', 'My little brother interrupted my story three times to ask for juice.'],
        ['exhale', 'to breathe out', 'On the cold morning, we could see a little cloud every time we exhaled.'],
        ['underestimate', 'to think something is smaller or weaker than it is', 'I underestimated how heavy the box was and almost dropped it.'],
        ['counterclockwise', 'turning the opposite way from a clock’s hands', 'To open the jar, I turned the lid counterclockwise.'],
        ['extraordinary', 'far beyond ordinary; amazing', 'The extraordinary sunset turned the whole sky pink, orange and purple.'],
        ['nonverbal', 'without words', 'Without saying a word, the coach gave a nonverbal signal: a thumbs-up.'],
        ['enlarge', 'to make bigger', 'We used the copier to enlarge the tiny map so everyone could read the street names.'],
        ['transport', 'to carry from one place to another', 'A crane lifted the boxes onto the ship that would transport them across the sea.'],
    ];
    const INVENT_CHECK = ['My word starts with the prefix given.', 'The rest of my word is a real word.', 'My meaning uses what the prefix means.', 'My sentence shows what the new word means.'];
    const SHOW_CHECK = ['I used the word in bold, spelled correctly.', 'My sentence SHOWS what the word means (a reader could guess the meaning from it).', 'It is not a “could-be-anything” sentence like “I saw a ___.”', 'It starts with a capital and ends with an end mark.'];

    // ── Sorting families ──
    const FAM = { num: 'how many (a number)', size: 'how big or how much', place: 'where (place or direction)', time: 'when (time)', side: 'for, against or together' };
    const FAM_ORDER = ['num', 'size', 'place', 'time', 'side'].map(k => FAM[k]);
    const SORTABLE = W.filter(x => x.fam && !['percent'].includes(x.w));

    // Helpers
    const wordTopic = w => 'w-' + w.replace(/(s|ed|ing)$/, '');
    const pickMeanings = (rng, key, n) => {
        const pool = NUM_KEYS.includes(key) ? NUM_KEYS.filter(k => k !== key && M[k] !== M[key]) : Object.keys(M).filter(k => !NUM_KEYS.includes(k) && !clashes(k, key));
        return [...new Set(rng.sample(pool, n + 2).map(k => M[k]))].filter(m => m !== M[key]).slice(0, n);
    };

    LA.register({
        course: 'vocabulary',
        id: 7,
        goals: [
            'Use <b>peel and define</b>: take off the prefix, define the base, and put the meanings together into a real definition.',
            'Know about forty prefixes by meaning: <b>number</b> (uni-, bi-, tri-, oct-, cent-…), <b>size</b> (micro-, mega-, over-, under-…), <b>place and time</b> (sub-, inter-, trans-, fore-, post-…) and <b>sides</b> (anti-, co-, pro-…).',
            'Use <b>opposite prefix pairs</b> (in-/ex-, pre-/post-, over-/under-) and tell which meaning a <b>two-meaning prefix</b> has in a word.',
            'Spot <b>fake prefixes</b> (uncle, ready, pretty) and decode brand-new words from their prefix plus the sentence.',
        ],
        reminder: 'Peel and define: cover the prefix, define what is left, then put the two meanings together. Check that your meaning fits the sentence. Is something sensible left when you peel? If not, it is not a prefix.',
        tutorial: [
            {
                h: 'What a prefix adds',
                html: `<p>A <b>prefix</b> is a word part at the <b>front</b> of a word. It changes the word’s <b>meaning</b>, but usually not its job:
                    <i>lock</i> and <i>unlock</i> are both verbs; <i>happy</i> and <i>unhappy</i> are both adjectives.</p>
                    <p>In Spelling you learned how to <i>spell</i> words with prefixes. Here we use prefixes as <b>keys</b>: know one prefix and you can
                    open dozens of words you have never seen. Here is the starter set you probably know already:</p>
                    <table><tr><th>Prefix</th><th>Adds the meaning…</th><th>Example</th></tr>
                    <tr><td>un-</td><td>not &nbsp;<i>or</i>&nbsp; undo</td><td>unafraid = not afraid · untie = undo the knot</td></tr>
                    <tr><td>re-</td><td>again</td><td>reunite = bring together again</td></tr>
                    <tr><td>pre- / post-</td><td>before / after</td><td>pregame · postgame</td></tr>
                    <tr><td>mis-</td><td>wrongly, badly</td><td>misunderstand = understand wrongly</td></tr>
                    <tr><td>dis-</td><td>not, the opposite of</td><td>disconnect = break the connection</td></tr>
                    <tr><td>non-</td><td>not, without</td><td>nonverbal = without words</td></tr>
                    <tr><td>over- / under-</td><td>too much / too little</td><td>overpriced · underfed</td></tr>
                    <tr><td>sub-</td><td>under, below</td><td>submerge = put under water</td></tr>
                    <tr><td>inter-</td><td>between, among</td><td>international = between nations</td></tr></table>
                    <div class="la-key">A prefix is a <b>meaning-builder</b>. Learn about forty of them and thousands of words open up.</div>`,
            },
            {
                h: 'Peel and define',
                html: `<p>When you meet a long word, don’t panic — <b>peel</b> it.</p>
                    <ol><li><b>Cover</b> the prefix. Is a real word (or a part you know) left? &nbsp;<i>trans|atlantic</i> → Atlantic.</li>
                    <li><b>Say</b> what the prefix means: trans- = <i>across</i>.</li>
                    <li><b>Put them together</b> in a natural definition: <i>transatlantic</i> = “crossing the Atlantic Ocean.”</li>
                    <li><b>Check</b>: swap your meaning into the sentence. Does it make sense? “The ship made a <i>crossing-the-Atlantic</i> trip.” Yes!</li></ol>
                    <div class="la-model">submarine → sub (under) + marine (sea) → a ship that travels <b>under the sea</b>.<br>
                    forearm → fore (front) + arm → the <b>front part of the arm</b>, from elbow to wrist.<br>
                    outnumber → out (more than) + number → to be <b>more in number than</b> another group.</div>
                    <div class="la-warn"><b>Common mistake:</b> defining a word by its prefix alone. “Transport means across” is not a definition!
                    A definition uses <b>both</b> parts: “to carry something across, from one place to another.”</div>
                    <div class="la-tip"><b>Guess – Check – Use.</b> Guess from the parts, check in the sentence (or a dictionary), then use the word in a sentence of your own that <i>shows</i> its meaning.</div>`,
            },
            {
                h: 'Number prefixes: how many?',
                html: `<p>Many prefixes are <b>numbers</b> in disguise. They come from Latin and Greek, and they show up in math, science and sports.</p>
                    <table><tr><th>Number</th><th>Prefix</th><th>Words</th></tr>
                    <tr><td>1</td><td>uni-, mono-</td><td>unicycle, uniform, unison · monorail, monotone, monologue</td></tr>
                    <tr><td>2</td><td>bi-, du-</td><td>bicycle, bilingual, biped · duet, duo, dual</td></tr>
                    <tr><td>3</td><td>tri-</td><td>tripod, triplets, trilogy, triathlon</td></tr>
                    <tr><td>4</td><td>quadr-, quart-</td><td>quadrilateral, quadruped, quartet</td></tr>
                    <tr><td>5 · 6 · 7 · 8</td><td>pent- · hex- · sept- · oct-</td><td>pentagon · hexagon · septet · octagon, octopus</td></tr>
                    <tr><td>10</td><td>dec-</td><td>decade, decagon, decathlon</td></tr>
                    <tr><td>100</td><td>cent-</td><td>century, centennial, percent</td></tr>
                    <tr><td>1,000</td><td>kilo-</td><td>kilogram, kilometer</td></tr>
                    <tr><td>half</td><td>semi-, hemi-</td><td>semicircle, semisweet · hemisphere</td></tr>
                    <tr><td>many</td><td>multi-, poly-</td><td>multicolored, multilingual · polygon</td></tr></table>
                    <div class="la-tip"><b>Fun fact:</b> the oldest Roman calendar started in March, so <b>Sept</b>ember, <b>Oct</b>ober, <b>Nov</b>ember and <b>Dec</b>ember
                    were months 7, 8, 9 and 10. Later two months were added at the start of the year, and the names stayed put!</div>
                    <div class="la-warn"><b>Watch out:</b> in measuring, <b>milli-</b> means one-<i>thousandth</i>: a millimeter is a tiny bit of a meter (1,000 of them make one meter).
                    <b>Kilo-</b> means a thousand <i>times</i> bigger. And the <b>non-</b> in <i>nonagon</i> means nine, not “not”!</div>`,
            },
            {
                h: 'Size and amount: how big? how much?',
                html: `<table><tr><th>Prefix</th><th>Meaning</th><th>Words</th></tr>
                    <tr><td>micro-</td><td>very small</td><td>microscope, microchip, microorganism</td></tr>
                    <tr><td>mini-</td><td>small</td><td>minivan, minibus, minigolf</td></tr>
                    <tr><td>mega-</td><td>huge</td><td>megaphone, megacity</td></tr>
                    <tr><td>super-</td><td>more than usual; above</td><td>superhuman, supersonic · supervise (watch over)</td></tr>
                    <tr><td>extra-</td><td>beyond, outside of</td><td>extraordinary, extraterrestrial, extracurricular</td></tr>
                    <tr><td>over-</td><td>too much</td><td>overcrowded, overpriced, overeat</td></tr>
                    <tr><td>under-</td><td>too little</td><td>underpaid, undercooked, underestimate</td></tr>
                    <tr><td>out-</td><td>more than, better than</td><td>outrun, outnumber, outsmart, outgrow</td></tr></table>
                    <div class="la-key"><b>out-</b> + a verb usually means “do it more or better than someone”: if you <i>outrun</i> your brother, you run faster than he does.</div>
                    <div class="la-tip"><i>Extraordinary</i> does not mean “extra ordinary” (super plain). It means <b>beyond</b> ordinary — amazing!</div>`,
            },
            {
                h: 'Where and when: place, direction and time',
                html: `<div class="la-cols"><div><h4>Where?</h4><ul>
                    <li><b>sub-</b> under: subway, submerge, subheading</li>
                    <li><b>inter-</b> between: interstate, intersection, interrupt</li>
                    <li><b>trans-</b> across: transport, transplant, transatlantic</li>
                    <li><b>circum-</b> around: circumference, circumnavigate</li>
                    <li><b>tele-</b> far: telescope, television</li>
                    <li><b>mid-</b> middle: midfield, midair, midway</li>
                    <li><b>ex-</b> out: exit, exhale, export</li>
                    <li><b>in-/im-</b> in, into: inhale, indoors, import</li></ul></div>
                    <div><h4>When?</h4><ul>
                    <li><b>pre-</b> before: prewar, prehistoric</li>
                    <li><b>fore-</b> before: forecast, foresee, forewarn</li>
                    <li><b>post-</b> after: postgame, postscript, postpone</li>
                    <li><b>mid-</b> middle: midnight, midweek</li>
                    <li><b>re-</b> again: rebuild, reunite</li></ul></div></div>
                    <p><b>Inter-</b> and <b>trans-</b> are easy to mix up. Inter- is <i>between</i> two or more things (an <i>interstate</i> highway connects states);
                    trans- is <i>across</i> from one side to the other (a <i>transcontinental</i> railroad crosses the whole continent).</p>
                    <div class="la-warn"><b>Fore- or four?</b> <i>Forearm</i> is the front of your arm, not four arms! <b>Fore-</b> means front or before.</div>`,
            },
            {
                h: 'Taking sides, joining and changing',
                html: `<table><tr><th>Prefix</th><th>Meaning</th><th>Words</th></tr>
                    <tr><td>anti-</td><td>against</td><td>antifreeze, antibacterial, antiwar</td></tr>
                    <tr><td>counter-</td><td>against, opposite</td><td>counterclockwise, counterattack, counteract</td></tr>
                    <tr><td>pro-</td><td>for; forward</td><td>propel, proceed, progress</td></tr>
                    <tr><td>co-, com-, con-</td><td>together, with</td><td>coworker, copilot, cooperate · combine · connect</td></tr>
                    <tr><td>de-</td><td>remove, undo; down</td><td>defrost, decode, dethrone · descend, decrease</td></tr>
                    <tr><td>en-, em-</td><td>put into; make</td><td>endanger, enlarge, encircle · empower</td></tr>
                    <tr><td>auto-, self-</td><td>self</td><td>autograph, autopilot, autobiography · self-portrait</td></tr></table>
                    <div class="la-key"><b>en-</b> often turns a noun or adjective into a verb: danger → <i>endanger</i> (put in danger), large → <i>enlarge</i> (make larger).
                    <b>de-</b> often undoes something: <i>frost</i> → <i>defrost</i>, <i>code</i> → <i>decode</i>.</div>
                    <div class="la-tip"><b>Copilot or autopilot?</b> co- = together, so a <i>copilot</i> is a person flying <i>with</i> the captain. auto- = self, so the
                    <i>autopilot</i> is a system that flies the plane <i>by itself</i>.</div>`,
            },
            {
                h: 'Tricky prefixes: opposites, two meanings and fakes',
                html: `<p><b>Opposite pairs</b> help each other. Know one, and you know its partner:</p>
                    <div class="la-chips"><span>inhale ↔ exhale</span><span>import ↔ export</span><span>include ↔ exclude</span><span>interior ↔ exterior</span>
                    <span>prewar ↔ postwar</span><span>overpaid ↔ underpaid</span><span>increase ↔ decrease</span><span>encode ↔ decode</span><span>clockwise ↔ counterclockwise</span></div>
                    <p><b>Two-meaning prefixes</b>: the base word and the sentence decide which meaning is at work.</p>
                    <table><tr><th>Prefix</th><th>Meaning 1</th><th>Meaning 2</th></tr>
                    <tr><td>in-</td><td>not: incorrect, invisible</td><td>in, into: inhale, indoors, income</td></tr>
                    <tr><td>un-</td><td>not: unafraid</td><td>undo: untie, unzip</td></tr>
                    <tr><td>ex-</td><td>out: exit, export</td><td>former: ex-champion</td></tr>
                    <tr><td>de-</td><td>remove: defrost</td><td>down: descend, decrease</td></tr>
                    <tr><td>over- / under-</td><td>too much / too little: overcooked, underpaid</td><td>above / below: overhead, underground</td></tr>
                    <tr><td>fore-</td><td>front: forehead</td><td>before: forecast</td></tr>
                    <tr><td>out-</td><td>outside: outdoors</td><td>more than: outrun</td></tr></table>
                    <div class="la-warn"><b>Fake prefixes:</b> some words only <i>look</i> as if they start with a prefix. Peel them and nothing sensible is left:
                    <i>uncle</i> (not “un + cle”), <i>ready</i>, <i>pretty</i>, <i>press</i>, <i>dish</i>, <i>mister</i>, <i>ink</i>, <i>bitter</i>, <i>trip</i>, <i>desk</i>.
                    If peeling doesn’t work, use the context instead.</div>
                    <div class="la-tip"><b>Fun trap:</b> <i>inflammable</i> does NOT mean “not flammable.” It means <b>able to catch fire</b> — the in- there means “into (flames).”
                    When it really matters, check a dictionary!</div>`,
            },
            {
                h: 'Putting it together: the word-decoder checklist',
                html: `<p>Meet a new word like <i>circumnavigate</i> or <i>decaffeinated</i>? Run the checklist:</p>
                    <ol><li><b>Spot</b> a prefix you know at the front.</li>
                    <li><b>Peel</b> it off. Is something sensible left? If not, it may be a fake prefix — use context instead.</li>
                    <li><b>Pick</b> the right meaning if the prefix has two (in- = not, or in- = into?).</li>
                    <li><b>Build</b> a definition from both parts: decaffeinated = caffeine removed.</li>
                    <li><b>Check</b> it in the sentence. Does it make sense? Do the other clues agree?</li>
                    <li><b>Use</b> it: say a sentence of your own that shows the meaning.</li></ol>
                    <div class="la-model">“Grandpa drinks <b>decaffeinated</b> coffee at night so he can sleep.”<br>
                    de- (remove) + caffeine → coffee with the caffeine taken out. Check: no caffeine → he can sleep. ✔</div>`,
            },
        ],
        summary: [
            { topic: 'Peel and define', points: ['Cover the prefix; define what is left', 'Build a meaning from BOTH parts', 'Check it in the sentence'] },
            { topic: 'Number & size', points: ['uni/mono 1 · bi/du 2 · tri 3 · quadr 4 · oct 8 · dec 10 · cent 100 · kilo 1,000', 'micro tiny · mega huge · over too much · under too little · out more than'] },
            { topic: 'Place, time, sides', points: ['sub under · inter between · trans across · circum around · tele far', 'pre/fore before · post after · mid middle', 'anti/counter against · pro forward · co together · de remove · en make'] },
            { topic: 'Tricky ones', points: ['Opposite pairs: in/ex, pre/post, over/under, en/de', 'Two meanings: in-, un-, ex-, de-, fore-, out-', 'Fake prefixes: uncle, ready, pretty, dish'] },
        ],
        examples: [
            {
                title: 'Peel and define', q: 'What does <b>transpacific</b> mean? “The plane made a <b>transpacific</b> flight from Los Angeles to Tokyo.”',
                steps: ['Cover the prefix: trans|pacific. What is left is <i>Pacific</i>, the ocean.', 'Trans- means <i>across</i>.', 'Put them together: “crossing the Pacific Ocean.”', 'Check: Los Angeles and Tokyo are on opposite sides of the Pacific. ✔'],
                answer: '<b>crossing the Pacific Ocean</b>',
            },
            {
                title: 'How many?', q: 'A stop sign is an <b>octagon</b>. How many sides does it have?',
                steps: ['Find the number prefix: <b>oct</b>-agon.', 'Oct- means eight (an octopus has eight arms).', 'So an octagon has eight sides.'],
                answer: '<b>8</b>',
            },
            {
                title: 'Which meaning of in-?', q: 'Does <b>in-</b> mean “not” or “into” in <b>income</b>? in <b>incorrect</b>?',
                steps: ['Peel: in + come. “Not come” makes no sense; income is money that <i>comes in</i>. So in- = into.', 'Peel: in + correct. Incorrect means <i>not</i> correct. So in- = not.'],
                answer: '<b>income: into · incorrect: not</b>',
            },
            {
                title: 'Real or fake prefix?', q: 'Is <b>pre-</b> a prefix in <b>preheat</b>? In <b>pretty</b>?',
                steps: ['Peel preheat: pre + heat. <i>Heat</i> is a word, and preheat means “heat before” cooking. Real prefix.', 'Peel pretty: pre + tty. “tty” is not a word, and pretty does not mean “before something.” Fake!'],
                answer: '<b>preheat: real · pretty: fake</b>',
            },
            {
                title: 'Opposite partner', q: 'Change the prefix to make the opposite of <b>import</b>.',
                steps: ['Im- here means <i>into</i>: import = bring goods into a country.', 'The opposite of in/into is <b>ex-</b>, out.', 'Ex + port = <b>export</b>, send goods out of a country.'],
                answer: '<b>export</b>',
            },
            {
                title: 'New-word decoder', q: '“In the story, the hero’s <b>antigravity</b> boots let her walk on the ceiling.” What does <b>antigravity</b> mean?',
                steps: ['Spot the prefix: anti- means <i>against</i>.', 'What is left: gravity, the force that pulls things down.', 'Build: working against gravity.', 'Check: boots that work against gravity could let you walk on the ceiling. ✔'],
                answer: '<b>working against gravity</b>',
            },
            {
                title: 'Invent a word', q: 'Make up a word with <b>mega-</b>, tell what it means, and use it in a sentence.',
                steps: ['Mega- means huge.', 'Add a real word: mega + pumpkin = <i>megapumpkin</i>.', 'Meaning: a huge pumpkin.', 'Sentence that shows it: “The megapumpkin was so big that it took four people to lift it.”'],
                answer: '<b>megapumpkin</b> — a huge pumpkin',
            },
        ],
        practice: [
            {
                id: 'prefix-meaning', name: 'What does the prefix mean?', level: 1,
                directions: 'Look at the prefix in bold. Circle what it means in this word.',
                gen(rng) {
                    const x = rng.pick(W.filter(e => e.w !== 'percent'));
                    const others = W.filter(e => e.p === x.p && e.m === x.m && e.w !== x.w);
                    const helpers = rng.sample(others, 2).map(e => `<i>${e.w}</i>`);
                    return {
                        q: `What does the prefix <b>${x.p}-</b> mean in ${boldP(x)}?`,
                        ans: LA.mc(rng, M[x.m], pickMeanings(rng, x.m, 3)),
                        hint: helpers.length ? `The same prefix is at the front of ${helpers.join(' and ')}. What do they share?` : `Cover <b>${x.p}</b>. What is left, and how does the prefix change it?`,
                        sol: `${x.p}- means “${M[x.m]}”: <b>${x.w}</b> means ${x.g}.`,
                        topic: wordTopic(x.w),
                    };
                },
            },
            {
                id: 'how-many', name: 'How many?', level: 1,
                directions: 'Use the number prefix to answer. Write the number.',
                gen(rng) {
                    if (rng.int(0, HOW_MANY.length + HOW_FRAC.length - 1) >= HOW_MANY.length) {
                        const [q, w] = rng.pick(HOW_FRAC);
                        const pre = q.includes('semi') ? 'semi' : 'hemi';
                        return { q, ans: LA.text('half', ['half', 'one half', 'a half', '1/2', 'one-half']), hint: `What number idea does <b>${pre}-</b> stand for? Think of a semicolon or semifinal…`, sol: `${pre}- means half: a ${pre === 'semi' ? 'semicircle is half of a circle' : 'hemisphere is half of a sphere (a ball), so Earth has a northern and a southern hemisphere'}.`, topic: 'n-' + w };
                    }
                    const [q, n, w] = rng.pick(HOW_MANY);
                    const lw = w.toLowerCase();
                    const pf = NUM_PREFIX.filter(([p]) => lw.startsWith(p) || lw.startsWith('bi' + p)).sort((a, c) => c[0].length - a[0].length)[0];
                    const twoStep = /altogether|decades/.test(q);
                    const helpWord = pf && HELPER[pf[1]] && !HELPER[pf[1]].startsWith(lw) ? HELPER[pf[1]] : null;
                    return {
                        q, ans: LA.text(String(n), numAccept(n)),
                        hint: twoStep ? 'Work out what each number prefix means first, then do the math.' : helpWord ? `The prefix in <b>${w}</b> is also in <i>${helpWord}</i>.` : `Which number does the prefix at the front of <b>${w}</b> stand for?`,
                        sol: w === 'percent' ? 'cent- means hundred: percent means “out of every hundred” (50 percent = 50 out of 100).'
                            : w === 'bicentennial' ? 'bi- = two and cent- = hundred: a bicentennial celebrates 200 years.'
                                : w === 'decade' && /decades/.test(q) ? 'dec- = ten, so a decade is 10 years; cent- = hundred, so a century is 100 years. 100 ÷ 10 = 10 decades.'
                                    : w === 'tricycle' ? 'tri- = three, so one tricycle has 3 wheels; two have 6.'
                                        : w === 'triangle' ? 'tri- = three and hex- = six: 3 + 6 = 9 sides.'
                                            : w === 'pentagon' && /two/.test(q) ? 'pent- = five, so two pentagons have 5 + 5 = 10 sides.'
                                                : w === 'millennium' ? 'In older words, mill- means one thousand: a millennium is 1,000 years.'
                                                    : w === 'semiannual' ? 'semi- = half and annual = yearly: every half year, so twice a year.'
                                                        : w === 'nonagon' ? 'This non- is not “not” — it comes from the Latin word for nine: a nonagon has 9 sides.'
                                                            : /^(milli)/.test(w) ? `milli- means one-thousandth: one ${w.replace(/s$/, '')} is 1/1,000 of a ${w.replace(/^milli/, '')}, so 1,000 of them make one.`
                                                                : /centimeter/.test(w) ? 'centi- means one-hundredth: a centimeter is 1/100 of a meter, so 100 make a meter.'
                                                                    : /^(September|October|December)$/.test(w) ? `${pf[0][0].toUpperCase() + pf[0].slice(1)}- means ${pf[1]}. The early Roman year began in March, so ${w} was month ${n}.`
                                                                        : `${pf ? pf[0] + '- means ' + pf[1] : 'The prefix tells the number'}: ${LA.an(w)} ${w} → <b>${n}</b>.`,
                        topic: 'n-' + lw,
                    };
                },
            },
            {
                id: 'real-fake', name: 'Real prefix or fake?', level: 1,
                directions: 'Peel off the first letters. Is a sensible word left that matches the prefix meaning? Circle the answer.',
                gen(rng) {
                    const [p, m, real, fake] = rng.pick(RF);
                    if (rng.bool(0.6)) {
                        const r = rng.pick(real);
                        const fs = rng.sample(fake, 2);
                        return {
                            q: `In which word is <b>${p}-</b> a REAL prefix?`, ans: LA.mc(rng, r, fs),
                            hint: `Cover “${p}” in each word. Which one leaves a real word, with the meaning “${m}” added?`,
                            sol: `<b>${r}</b> = ${p}- + ${r.slice(p.length)}${glossOf(r) ? ` (${glossOf(r)})` : ''}. In ${fs.map(f => `<i>${f}</i>`).join(' and ')}, “${p}” is just the first letters: ${fs.map(f => `“${f.slice(p.length)}”`).join(' and ')} ${fs.length > 1 ? 'are' : 'is'} not a word.`,
                            topic: wordTopic(r),
                        };
                    }
                    const f = rng.pick(fake);
                    const rs = rng.sample(real, 2);
                    return {
                        q: `In which word is <b>${p}</b> NOT a prefix — just the first letters?`, ans: LA.mc(rng, f, rs),
                        hint: `Cover “${p}” in each word. Which one leaves letters that are not a word?`,
                        sol: `In <b>${f}</b>, take away “${p}” and you get “${f.slice(p.length)},” which is not a word. ${rs.map(r => `<i>${r}</i>`).join(' and ')} really do have the prefix ${p}- (${m}).`,
                        topic: 'f-' + f,
                    };
                },
            },
            {
                id: 'sort', name: 'Sort by prefix family', level: 1,
                directions: 'What kind of meaning does the prefix add? Circle the group the word belongs to.',
                gen(rng) {
                    const x = rng.pick(SORTABLE);
                    return {
                        q: `The prefix in ${boldP(x)} tells…`,
                        ans: LA.mc(null, FAM[x.fam], FAM_ORDER, { keepOrder: true }),
                        hint: `What does <b>${x.p}-</b> mean? Is it a number, a size or amount, a place, a time, or a side?`,
                        sol: `${x.p}- means “${M[x.m]}”: ${x.w} means ${x.g}. That tells <b>${FAM[x.fam]}</b>.`,
                        topic: wordTopic(x.w),
                    };
                },
            },
            {
                id: 'peel-define', name: 'Peel and define', level: 2,
                directions: 'Peel off the prefix and think about both parts. Circle the best meaning.',
                gen(rng) {
                    const x = rng.pick(PEEL);
                    const info = WORD[x.w];
                    const how = info ? `${info.p}- means “${M[info.m]}.”` : '';
                    if (rng.bool(0.65)) {
                        return {
                            q: `What does <b>${x.w}</b> mean?`, ans: LA.mc(rng, x.d, rng.sample(x.wrong, 3)),
                            hint: `Cover the prefix of <b>${x.w}</b>. What does the prefix mean, and what is left?`,
                            sol: `${how} So <b>${x.w}</b> means ${x.d}.`, topic: wordTopic(x.w),
                        };
                    }
                    // Reverse: the meaning is given; choose the word. Wrong words share the prefix family or the base.
                    const fam = info && info.fam;
                    let pool = PEEL.filter(y => y.w !== x.w && WORD[y.w] && fam && WORD[y.w].fam === fam && WORD[y.w].m !== info.m);
                    if (pool.length < 2) pool = PEEL.filter(y => y.w !== x.w && (!info || !WORD[y.w] || WORD[y.w].m !== info.m));
                    return {
                        q: `Which word means “${x.d}”?`, ans: LA.mc(rng, x.w, rng.sample(pool, 2).map(y => y.w)),
                        hint: 'Which prefix carries the key idea of the meaning? Find the word that starts with it.',
                        sol: `${how} <b>${x.w}</b> means ${x.d}.`, topic: wordTopic(x.w),
                    };
                },
            },
            {
                id: 'build-word', name: 'Build the word', level: 2,
                directions: 'Add a prefix to the base word to make a word with the meaning given. Write the whole word.',
                gen(rng) {
                    const x = rng.pick(BUILD);
                    const info = WORD[x.w];
                    const pre = x.w.slice(0, x.w.length - x.base.length).replace(/-$/, '');
                    return {
                        q: `<b>${x.base}</b> → a word that means “${x.mean}”`, ans: LA.text(x.w, x.acc),
                        hint: `Which part of the meaning is NOT in “${x.base}”? Find the prefix that means that.`,
                        sol: `${pre}- means “${info ? M[info.m] : (TWO_ITEMS.find(t => t.w === x.w) || {}).m || ''}”: ${pre} + ${x.base} = <b>${x.w}</b>.`,
                        topic: wordTopic(x.w),
                    };
                },
            },
            {
                id: 'opposite', name: 'Opposite partners', level: 2,
                directions: 'Change the prefix (or add or take one away) to make the word with the opposite meaning. Write the new word.',
                gen(rng) {
                    const x = rng.pick(OPP);
                    const flip = rng.bool();
                    const [from, pf, to, pt] = flip ? [x.c, x.pc, x.a, x.pa] : [x.a, x.pa, x.c, x.pc];
                    return {
                        q: `<b>${from}</b> ↔ ${LA.blank}`, ans: LA.text(to, OPP_ACC[to] || [to]),
                        hint: pf ? `What does <b>${pf}-</b> mean in <i>${from}</i>? Which prefix means the opposite?` : `Which prefix means “against” or “opposite”?`,
                        sol: `${x.why} <b>${from}</b> ↔ <b>${to}</b>.`,
                        topic: 'o-' + x.a,
                    };
                },
            },
            {
                id: 'two-meanings', name: 'Which meaning?', level: 2,
                directions: 'This prefix has two meanings. Circle the meaning it has in the word in bold.',
                gen(rng) {
                    const x = rng.pick(TWO_ITEMS);
                    const choices = [x.m, x.other].sort();
                    return {
                        q: `What does <b>${x.p}-</b> mean in <b>${x.w}</b>?`,
                        ans: LA.mc(null, x.m, choices, { keepOrder: true }),
                        hint: `Peel off ${x.p}-. Try each meaning with what is left: which one makes a real definition?`,
                        sol: `In <b>${x.w}</b>, ${x.p}- means “${x.m}”${x.g ? `: ${x.w} means ${x.g}` : ''}.`,
                        topic: wordTopic(x.w),
                    };
                },
            },
            {
                id: 'best-word', name: 'Best word for the sentence', level: 2,
                directions: 'Circle the word that best completes the sentence.',
                gen(rng) {
                    const [s, right, ...wrong] = rng.pick(BEST);
                    const g = gl(right);
                    return {
                        q: s.replace('___', LA.blank), ans: LA.mc(rng, right, wrong),
                        hint: 'Read the whole sentence. What idea is needed — where, when, how much, against, together? Which prefix gives that idea?',
                        sol: `<b>${right}</b>${g ? ` means ${g}` : ''}, which fits the sentence. ${wrong.filter(w => gl(w)).map(w => `<i>${w}</i> means ${gl(w)}.`).join(' ')}`,
                        topic: wordTopic(right),
                    };
                },
            },
            {
                id: 'decoder', name: 'New-word decoder', level: 3,
                directions: 'The word in bold may be new to you. Use its prefix AND the sentence to choose the best meaning.',
                gen(rng) {
                    const x = rng.pick(DECODE);
                    return {
                        q: `${x.s} What does <b>${x.w}</b> mean?`, ans: LA.mc(rng, x.right, x.wrong),
                        hint: 'Peel off the prefix. What does it mean? Then check each choice in the sentence.',
                        sol: `${x.how} So <b>${x.w}</b> means ${x.right}.`, topic: wordTopic(x.w),
                    };
                },
            },
            {
                id: 'use-correctly', name: 'Which sentence uses the word correctly?', level: 3,
                directions: 'Circle the sentence that uses the word in bold correctly.',
                gen(rng) {
                    const x = rng.pick(USE);
                    const info = WORD[x.w];
                    return {
                        q: `<b>${x.w}</b>`, ans: LA.mc(rng, x.right, x.wrong),
                        hint: `First say what <b>${x.w}</b> means from its prefix and base. Then test each sentence: does it make sense with that meaning?`,
                        sol: `<b>${x.w}</b> means ${info ? info.g : gl(x.w)}. Only the first-listed sentence in the key fits that meaning; the others use the word as if the prefix meant something else.`.replace('Only the first-listed sentence in the key fits that meaning', `“${x.right}” fits that meaning`),
                        topic: wordTopic(x.w),
                    };
                },
            },
            {
                id: 'fix-prefix', name: 'Fix the prefix', level: 3,
                directions: 'One word in each sentence has the wrong (opposite) prefix. Write that word correctly.',
                gen(rng) {
                    const s = rng.pick(FIX);
                    const right = s.match(/\{(\w+)\}/)[1];
                    const wrong = PARTNER[right];
                    const q = s.replace(/\{\w+\}/, wrong);
                    return {
                        q, ans: LA.text(right, FIX_ACC[right] || [right]),
                        hint: 'Look for a word with a prefix such as in/ex, pre/post, over/under or en/de. Does its meaning fit the rest of the sentence?',
                        sol: `<i>${wrong}</i> says the opposite of what the sentence means. It should be <b>${right}</b> (${FIX_WHY[right]}).`,
                        topic: 'o-' + right,
                    };
                },
            },
            {
                id: 'write', name: 'Invent a word / Show the meaning', level: 3,
                directions: 'Write your answer on the lines. Use the checklist to check your work.',
                gen(rng) {
                    if (rng.bool()) {
                        const [p, m, w, d, s] = rng.pick(INVENT);
                        return {
                            q: `Invent a new word that starts with <b>${p}-</b> (${m}). Write the word, what it means, and a sentence that shows the meaning.`,
                            ans: LA.open(`<b>${w}</b> — ${d}.<br>${s}`, INVENT_CHECK, { lines: 3 }),
                            hint: `Add ${p}- to a word you already know. What would the new word mean?`,
                            sol: `Any real base word works if your meaning uses “${m}.” Sample: <b>${w}</b> = ${d}.`,
                            topic: 'inv-' + p,
                        };
                    }
                    const [w, d, s] = rng.pick(SHOW);
                    return {
                        q: `<b>${w}</b> means “${d}.” Write a sentence that SHOWS what <b>${w}</b> means.`,
                        ans: LA.open(s, SHOW_CHECK, { lines: 2 }),
                        hint: 'Put clues around the word: what happens, why, or what it looks like, so a reader could guess its meaning.',
                        sol: `A show sentence gives clues to the meaning. Sample: ${s}`,
                        topic: wordTopic(w),
                    };
                },
            },
        ],
        assignment: [
            ['prefix-meaning', 6], ['how-many', 4], ['real-fake', 3], ['sort', 3],
            ['peel-define', 4], ['build-word', 4], ['opposite', 3], ['two-meanings', 4], ['best-word', 3],
            ['decoder', 4], ['use-correctly', 3], ['fix-prefix', 3], ['write', 1],
        ],
    });
})();
