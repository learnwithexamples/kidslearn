/* Grammar · Step 7 · Irregular Verbs & Perfect Tenses (grades 4–6). */
(function () {
    'use strict';
    const cap = LA.cap;
    const blankIn = s => s.replace('___', LA.blank);

    // ── Irregular verbs: [base, past, past participle, family, words after the verb (null = no sentences)] ──
    // Families: same = past and participle are the same; iau = i-a-u; ew = -ew/-wn; all3 = no change; en = other (often -en).
    const IRR = [
        ['bring', 'brought', 'brought', 'same', 'cookies to the party'], ['buy', 'bought', 'bought', 'same', 'a new soccer ball'],
        ['catch', 'caught', 'caught', 'same', 'a fish at the lake'], ['teach', 'taught', 'taught', 'same', 'the puppy a new trick'],
        ['think', 'thought', 'thought', 'same', null], ['feel', 'felt', 'felt', 'same', null],
        ['keep', 'kept', 'kept', 'same', 'the secret'], ['sleep', 'slept', 'slept', 'same', null],
        ['sweep', 'swept', 'swept', 'same', 'the porch'], ['leave', 'left', 'left', 'same', 'for the airport'],
        ['lose', 'lost', 'lost', 'same', 'a mitten'], ['make', 'made', 'made', 'same', 'a paper airplane'],
        ['pay', 'paid', 'paid', 'same', 'for the movie tickets'], ['say', 'said', 'said', 'same', 'goodbye to the class'],
        ['sell', 'sold', 'sold', 'same', 'lemonade at the fair'], ['tell', 'told', 'told', 'same', 'a funny joke'],
        ['find', 'found', 'found', 'same', 'a four-leaf clover'], ['hold', 'held', 'held', 'same', 'the baby chick'],
        ['sit', 'sat', 'sat', 'same', 'in the front row'], ['stand', 'stood', 'stood', 'same', 'in line for an hour'],
        ['build', 'built', 'built', 'same', 'a birdhouse'], ['send', 'sent', 'sent', 'same', 'a postcard to Grandma'],
        ['spend', 'spent', 'spent', 'same', 'ten dollars at the fair'], ['lend', 'lent', 'lent', 'same', 'a pencil to a classmate'],
        ['hear', 'heard', 'heard', 'same', 'the thunder'], ['meet', 'met', 'met', 'same', 'the new principal'],
        ['win', 'won', 'won', 'same', 'the spelling bee'], ['dig', 'dug', 'dug', 'same', 'a hole for the tree'],
        ['lead', 'led', 'led', 'same', 'the parade'], ['swing', 'swung', 'swung', 'same', 'the bat'],
        ['stick', 'stuck', 'stuck', 'same', 'a stamp on the letter'], ['feed', 'fed', 'fed', 'same', 'the goldfish'],
        ['slide', 'slid', 'slid', 'same', 'down the hill on a sled'], ['understand', 'understood', 'understood', 'same', 'the directions'],
        ['spin', 'spun', 'spun', 'same', 'the top'], ['lay', 'laid', 'laid', 'same', 'the napkins on the table'],
        ['ring', 'rang', 'rung', 'iau', 'the doorbell'], ['sing', 'sang', 'sung', 'iau', 'the national anthem'],
        ['sink', 'sank', 'sunk', 'iau', 'the toy boat in the tub'], ['swim', 'swam', 'swum', 'iau', 'across the lake'],
        ['begin', 'began', 'begun', 'iau', 'the science project'],
        ['blow', 'blew', 'blown', 'ew', 'out the birthday candles'], ['draw', 'drew', 'drawn', 'ew', 'a map of the park'],
        ['fly', 'flew', 'flown', 'ew', 'a kite at the beach'], ['grow', 'grew', 'grown', 'ew', 'pumpkins in the garden'],
        ['know', 'knew', 'known', 'ew', null], ['throw', 'threw', 'thrown', 'ew', 'the ball to first base'],
        ['cut', 'cut', 'cut', 'all3', 'the birthday cake'], ['hit', 'hit', 'hit', 'all3', 'a home run'],
        ['hurt', 'hurt', 'hurt', 'all3', null], ['let', 'let', 'let', 'all3', 'the dog out'],
        ['put', 'put', 'put', 'all3', 'the dishes away'], ['set', 'set', 'set', 'all3', 'the table'],
        ['shut', 'shut', 'shut', 'all3', 'the front door'], ['spread', 'spread', 'spread', 'all3', 'jam on the toast'],
        ['cost', 'cost', 'cost', 'all3', null], ['read', 'read', 'read', 'all3', 'a mystery book'],
        ['do', 'did', 'done', 'en', 'the dishes'], ['go', 'went', 'gone', 'en', 'to the museum'],
        ['see', 'saw', 'seen', 'en', 'a shooting star'], ['come', 'came', 'come', 'en', null],
        ['run', 'ran', 'run', 'en', 'a mile'], ['become', 'became', 'become', 'en', 'a Junior Ranger'],
        ['eat', 'ate', 'eaten', 'en', 'the whole pizza'], ['give', 'gave', 'given', 'en', 'a speech'],
        ['take', 'took', 'taken', 'en', 'the bus downtown'], ['write', 'wrote', 'written', 'en', 'a poem about the ocean'],
        ['ride', 'rode', 'ridden', 'en', 'a horse'], ['drive', 'drove', 'driven', 'en', 'a go-kart'],
        ['rise', 'rose', 'risen', 'en', null], ['speak', 'spoke', 'spoken', 'en', 'to the class'],
        ['break', 'broke', 'broken', 'en', 'the piñata'], ['choose', 'chose', 'chosen', 'en', 'a library book'],
        ['freeze', 'froze', 'frozen', 'en', 'the juice into ice pops'], ['steal', 'stole', 'stolen', 'en', 'second base'],
        ['wear', 'wore', 'worn', 'en', 'a costume'], ['tear', 'tore', 'torn', 'en', 'the wrapping paper'],
        ['bite', 'bit', 'bitten', 'en', 'into a sour lemon'], ['hide', 'hid', 'hidden', 'en', 'the gift under the bed'],
        ['fall', 'fell', 'fallen', 'en', 'asleep on the couch'], ['forget', 'forgot', 'forgotten', 'en', 'the password'],
        ['shake', 'shook', 'shaken', 'en', 'the snow globe'], ['forgive', 'forgave', 'forgiven', 'en', null],
        ['lie', 'lay', 'lain', 'en', null],
        ['drink', 'drank', 'drunk', 'iau', 'a glass of cold milk'], ['shrink', 'shrank', 'shrunk', 'iau', null], ['spring', 'sprang', 'sprung', 'iau', null],
        ['fight', 'fought', 'fought', 'same', null], ['seek', 'sought', 'sought', 'same', null],
        ['quit', 'quit', 'quit', 'all3', null], ['burst', 'burst', 'burst', 'all3', 'the big balloon'],
    ];
    const REGULAR = ['walk', 'jump', 'play', 'bake', 'hop', 'cry', 'carry', 'laugh', 'paint', 'dance', 'visit', 'smile', 'shout', 'open', 'clean',
        'plant', 'kick', 'wave', 'help', 'watch', 'climb', 'wash', 'listen', 'wish', 'hurry', 'pick', 'stop', 'cook', 'push', 'call', 'study', 'jog'];
    const regPast = w => /e$/.test(w) ? w + 'd' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ied' : /^(hop|stop|jog)$/.test(w) ? w + w.slice(-1) + 'ed' : w + 'ed';
    // Nonstandard forms students really write.
    const NONSTD = {
        bring: ['brang', 'brung'], buy: ['buyed'], catch: ['catched'], teach: ['teached'], keep: ['keeped'], sleep: ['sleeped'],
        sweep: ['sweeped'], leave: ['leaved'], lose: ['losed'], make: ['maked'], pay: ['payed'], say: ['sayed'], sell: ['selled'],
        tell: ['telled'], find: ['finded'], hold: ['holded'], sit: ['sitted'], stand: ['standed'], build: ['builded'], send: ['sended'],
        spend: ['spended'], lend: ['lended'], hear: ['heared'], meet: ['meeted'], win: ['winned'], dig: ['digged'], lead: ['lead'],
        swing: ['swinged'], stick: ['sticked'], feed: ['feeded'], slide: ['slided'], understand: ['understanded'], spin: ['spinned'],
        lay: ['layed'], ring: ['ringed'], sing: ['singed'], sink: ['sinked'], swim: ['swimmed'], begin: ['beginned'],
        blow: ['blowed'], draw: ['drawed'], fly: ['flied'], grow: ['growed'], throw: ['throwed'],
        cut: ['cutted'], hit: ['hitted'], let: ['letted'], set: ['setted'], shut: ['shutted'], spread: ['spreaded'], read: ['readed'],
        do: [], go: ['goed'], see: [], run: ['runned'], become: [], eat: ['eated'], give: ['gived'], take: ['taked'],
        write: ['writed'], ride: ['rided'], drive: ['drived'], speak: ['speaked'], break: ['breaked'], choose: ['choosed'],
        freeze: ['freezed'], steal: ['stealed'], wear: ['weared'], tear: ['teared'], bite: ['bited'], hide: ['hided'],
        fall: ['falled'], forget: ['forgetted'], shake: ['shaked'],
        drink: ['drinked'], shrink: ['shrinked'], spring: ['springed'], fight: ['fighted'], seek: ['seeked'], burst: ['bursted'],
    };
    const SENT_V = IRR.filter(v => v[4] && v[0] !== 'lay' && v[0] !== 'put');
    const DIFF_V = SENT_V.filter(v => v[1] !== v[2]);
    const pickV = rng => rng.pick(rng.bool(0.65) ? DIFF_V : SENT_V);
    const FAM_WHY = {
        same: v => `<i>${v[0]}</i> → <i>${v[1]}</i> → <i>${v[2]}</i>: the past and the past participle are the same.`,
        iau: v => `<i>${v[0]}</i> follows the i-a-u pattern: ${v[0]} → ${v[1]} → (has) ${v[2]}.`,
        ew: v => `<i>${v[0]}</i> follows the -ew/-wn pattern: ${v[0]} → ${v[1]} → (has) ${v[2]}.`,
        all3: v => `<i>${v[0]}</i> never changes: ${v[0]} → ${v[1]} → (has) ${v[2]}.`,
        en: v => `<i>${v[0]}</i> has its own forms to memorize: ${v[0]} → ${v[1]} → (has) ${v[2]}.`,
    };
    const parts = v => `${v[0]} → ${v[1]} → (has) ${v[2]}`;

    // Subjects: [words, kind] — kind s takes has, p and I take have.
    const SUBJ = [['Maya', 's'], ['My brother', 's'], ['Grandpa', 's'], ['Ms. Lopez', 's'], ['Our coach', 's'], ['Omar', 's'], ['Aunt Kim', 's'],
        ['The twins', 'p'], ['My cousins', 'p'], ['We', 'p'], ['They', 'p'], ['I', 'I'], ['Priya', 's'], ['The scouts', 'p']];
    const lower = S => (S === 'I' ? 'I' : /^(My|Our|The|We|They)\b/.test(S) ? S.charAt(0).toLowerCase() + S.slice(1) : S);
    const hasHave = k => (k === 's' ? 'has' : 'have');
    // Sentence frames. {S} subject at start, {s} subject inside, {V} the verb words, {C} complement.
    const FR = {
        past: ['Yesterday {s} {V} {C}.', '{S} {V} {C} last weekend.', 'This morning {s} {V} {C}.'],
        pres: ['{S} {H} {V} {C}.', '{S} {H} just {V} {C}.', '{S} {H} already {V} {C}.'],
        pastp: ['{S} had {V} {C} before dinner.', 'By the time Mom got home, {s} had {V} {C}.', 'Before lunch, {s} had already {V} {C}.'],
        fut: ['By Friday, {s} will have {V} {C}.', 'By tonight, {s} will have {V} {C}.', '{S} will have {V} {C} by the end of the week.'],
    };
    const TENSE_NAME = { past: 'past', pres: 'present perfect', pastp: 'past perfect', fut: 'future perfect' };
    const TENSE_HOW = { past: 'one word, no helper', pres: '<i>has/have</i> + past participle', pastp: '<i>had</i> + past participle', fut: '<i>will have</i> + past participle' };
    function build(fr, S, kind, v, verbHtml) {
        return fr.replace('{S}', S).replace('{s}', lower(S)).replace('{H}', hasHave(kind)).replace('{V}', verbHtml).replace('{C}', v[4]);
    }

    // ── lie/lay and sit/set ──
    const LL = [
        ['Please ___ the book on the table.', 'lay', ['lie'], 'You <i>lay</i> (put) something down. The book is the thing being put.'],
        ['The dog is ___ in the sun.', 'lying', ['laying'], 'The dog is resting, not putting anything down → <i>lie</i> → <i>lying</i>.'],
        ['Yesterday I ___ down for a nap.', 'lay', ['laid'], 'Resting = <i>lie</i>. Its past tense is <i>lay</i>.'],
        ['Mom ___ the baby in the crib last night.', 'laid', ['lay'], 'Mom put the baby down (an object) → <i>lay</i>. Past tense: <i>laid</i>.'],
        ['I like to ___ in the hammock.', 'lie', ['lay'], 'Resting, with no object → <i>lie</i>.'],
        ['The hens ___ eggs every morning.', 'lay', ['lie'], 'The hens put down eggs (an object) → <i>lay</i>.'],
        ['Our cat has ___ on that pillow all day.', 'lain', ['laid'], 'The cat is resting → <i>lie</i>. With <i>has</i>: <i>lain</i>.'],
        ['She ___ her backpack by the door yesterday.', 'laid', ['lay'], 'She put the backpack (an object) down → <i>lay</i>. Past: <i>laid</i>.'],
        ['Don\'t ___ wet towels on the bed.', 'lay', ['lie'], 'You put the towels (an object) somewhere → <i>lay</i>.'],
        ['The workers are ___ bricks for the new path.', 'laying', ['lying'], 'They are putting bricks (an object) in place → <i>lay</i> → <i>laying</i>.'],
        ['The book is ___ on the floor.', 'lying', ['laying'], 'The book is just resting there → <i>lie</i> → <i>lying</i>.'],
        ['Grandpa ___ on the couch every afternoon.', 'lies', ['lays'], 'Grandpa rests; there is no object → <i>lies</i>.'],
        ['Grandpa ___ his glasses on the table every night.', 'lays', ['lies'], 'He puts his glasses (an object) down → <i>lays</i>.'],
        ['Have you ___ out your clothes for tomorrow?', 'laid', ['lain'], 'You put out clothes (an object) → <i>lay</i>. With <i>have</i>: <i>laid</i>.'],
        ['___ down and rest for a while.', 'Lie', ['Lay'], 'Resting with no object → <i>Lie</i>.'],
        ['My keys are ___ on the kitchen counter.', 'lying', ['laying'], 'The keys are resting there → <i>lie</i> → <i>lying</i>.'],
        ['The hikers ___ their packs on the ground and rested.', 'laid', ['lay'], 'They put the packs (an object) down → past of <i>lay</i> = <i>laid</i>.'],
        ['The baby has ___ in her crib since noon.', 'lain', ['laid'], 'The baby is resting → <i>lie</i>. With <i>has</i>: <i>lain</i>.'],
        ['Remember to ___ your pencil down when the bell rings.', 'lay', ['lie'], 'You put the pencil (an object) down → <i>lay</i>.'],
        ['Grandma ___ a blanket over the sleeping puppy.', 'laid', ['lay'], 'She put a blanket (an object) over the puppy → past of <i>lay</i> = <i>laid</i>.'],
        ['He was so tired that he ___ on the floor.', 'lay', ['laid'], 'He rested, with no object → past of <i>lie</i> = <i>lay</i>.'],
        ['Let\'s ___ under the stars tonight.', 'lie', ['lay'], 'Resting, with no object → <i>lie</i>.'],
        ['Please ___ next to your partner.', 'sit', ['set'], 'A person takes a seat → <i>sit</i>.'],
        ['Please ___ the vase on the shelf.', 'set', ['sit'], 'You put the vase (an object) somewhere → <i>set</i>.'],
        ['We ___ in the front row at the concert yesterday.', 'sat', ['set'], 'We took seats → <i>sit</i>. Past tense: <i>sat</i>.'],
        ['Dad ___ the groceries on the counter an hour ago.', 'set', ['sat'], 'Dad put the groceries (an object) down → <i>set</i> (same in the past).'],
        ['The kids are ___ in a circle.', 'sitting', ['setting'], 'The kids are seated → <i>sit</i> → <i>sitting</i>.'],
        ['Who is ___ the table for dinner?', 'setting', ['sitting'], 'Someone is putting plates and forks out → <i>set</i> → <i>setting</i>.'],
        ['The puppy ___ when I say "Sit!"', 'sits', ['sets'], 'The puppy takes a seat → <i>sits</i>.'],
        ['Ana ___ her alarm clock every night.', 'sets', ['sits'], 'Ana adjusts the clock (an object) → <i>sets</i>.'],
        ['I have ___ here for an hour!', 'sat', ['set'], 'I have been seated → <i>sit</i>. With <i>have</i>: <i>sat</i>.'],
        ['Have you ___ the timer for the cookies?', 'set', ['sat'], 'You adjust the timer (an object) → <i>set</i>.'],
        ['The old bike ___ in the garage all winter.', 'sat', ['set'], 'The bike stayed in one place; nobody is putting anything → <i>sat</i>.'],
        ['___ the box down gently.', 'Set', ['Sit'], 'You put the box (an object) down → <i>Set</i>.'],
        ['The cat likes to ___ on the windowsill.', 'sit', ['set'], 'The cat takes a seat → <i>sit</i>.'],
        ['The waiter ___ the plates in front of us.', 'set', ['sat'], 'The waiter put the plates (an object) down → <i>set</i>.'],
        ['Our dog always ___ by the fireplace in winter.', 'lies', ['lays'], 'The dog rests; nothing is put down → <i>lies</i>.'],
        ['Please ___ the map flat on the desk.', 'lay', ['lie'], 'You put the map (an object) down → <i>lay</i>.'],
        ['The cat ___ on my homework yesterday and wrinkled it.', 'lay', ['laid'], 'The cat rested there (no object) → past of <i>lie</i> = <i>lay</i>.'],
        ['Last night the chef ___ the fish on a bed of rice.', 'laid', ['lay'], 'The chef put the fish (an object) down → past of <i>lay</i> = <i>laid</i>.'],
        ['Snow has ___ on the mountaintop since October.', 'lain', ['laid'], 'The snow just rests there → <i>lie</i>. With <i>has</i>: <i>lain</i>.'],
        ['I was ___ in bed when the phone rang.', 'lying', ['laying'], 'I was resting, not putting anything down → <i>lie</i> → <i>lying</i>.'],
        ['The mason was ___ stones for a new wall.', 'laying', ['lying'], 'The mason was putting stones (an object) in place → <i>lay</i> → <i>laying</i>.'],
        ['Tired from the hike, Dad ___ down on the grass.', 'lay', ['laid'], 'Dad rested (no object) → past of <i>lie</i> = <i>lay</i>.'],
        ['Every night, Mia ___ her uniform on the chair.', 'lays', ['lies'], 'Mia puts her uniform (an object) down → <i>lays</i>.'],
        ['Who ___ these muddy boots on the clean floor?', 'laid', ['lay'], 'Someone put the boots (an object) there → past of <i>lay</i> = <i>laid</i>.'],
        ['Don\'t ___ on the wet grass!', 'lie', ['lay'], 'Resting on the grass, with no object → <i>lie</i>.'],
        ['The turtle ___ on the warm rock for hours yesterday.', 'lay', ['laid'], 'The turtle rested (no object) → past of <i>lie</i> = <i>lay</i>.'],
        ['The treasure had ___ at the bottom of the sea for 300 years.', 'lain', ['laid'], 'The treasure just rested there → <i>lie</i>. With <i>had</i>: <i>lain</i>.'],
        ['The scouts have ___ their sleeping bags out in a row.', 'laid', ['lain'], 'The scouts put the sleeping bags (an object) out → <i>lay</i>. With <i>have</i>: <i>laid</i>.'],
        ['Please ___ still while the doctor listens to your heart.', 'lie', ['lay'], 'You rest without putting anything down → <i>lie</i>.'],
        ['The baby birds are ___ quietly in the nest.', 'lying', ['laying'], 'The birds are resting, not putting anything down → <i>lie</i> → <i>lying</i>.'],
        ['The robin is ___ blue eggs in her nest.', 'laying', ['lying'], 'The robin is putting down eggs (an object) → <i>lay</i> → <i>laying</i>.'],
        ['After the race, the runners ___ on the grass to catch their breath.', 'lay', ['laid'], 'The runners rested (no object) → past of <i>lie</i> = <i>lay</i>.'],
        ['Last night Ana carefully ___ the puzzle pieces on the table.', 'laid', ['lay'], 'Ana put the pieces (an object) down → past of <i>lay</i> = <i>laid</i>.'],
        ['Your glasses are ___ right next to the lamp.', 'lying', ['laying'], 'The glasses are just resting there → <i>lie</i> → <i>lying</i>.'],
        ['Has the dog ___ on the rug all morning?', 'lain', ['laid'], 'The dog is resting → <i>lie</i>. With <i>has</i>: <i>lain</i>.'],
        ['Mom has ___ a new rug in the hallway.', 'laid', ['lain'], 'Mom put a rug (an object) down → <i>lay</i>. With <i>has</i>: <i>laid</i>.'],
        ['Grandma ___ in her rocking chair every evening.', 'sits', ['sets'], 'Grandma takes a seat → <i>sits</i>.'],
        ['Grandma always ___ her teacup on the saucer.', 'sets', ['sits'], 'Grandma puts the teacup (an object) down → <i>sets</i>.'],
        ['Will you ___ next to me on the bus?', 'sit', ['set'], 'A person takes a seat → <i>sit</i>.'],
        ['Please ___ your backpack under your desk.', 'set', ['sit'], 'You put the backpack (an object) somewhere → <i>set</i>.'],
        ['We ___ by the campfire last night and told stories.', 'sat', ['set'], 'We took seats → <i>sit</i>. Past tense: <i>sat</i>.'],
        ['Leo is ___ the chairs in a circle.', 'setting', ['sitting'], 'Leo is putting the chairs (an object) in place → <i>set</i> → <i>setting</i>.'],
        ['Leo is ___ in the third chair.', 'sitting', ['setting'], 'Leo is seated → <i>sit</i> → <i>sitting</i>.'],
        ['The students have ___ quietly through the whole movie.', 'sat', ['set'], 'The students have been seated → <i>sit</i>. With <i>have</i>: <i>sat</i>.'],
        ['Has anyone ___ the plates out for dinner?', 'set', ['sat'], 'Someone puts the plates (an object) out → <i>set</i>. With <i>has</i>: still <i>set</i>.'],
        ['Don\'t ___ on that wobbly stool!', 'sit', ['set'], 'A person takes a seat → <i>sit</i>.'],
        ['The lamp ___ on the corner of my desk.', 'sits', ['sets'], 'The lamp just stays in its place; nothing is being put down → <i>sits</i>.'],
        ['Yesterday Mr. Park ___ the thermostat to 68 degrees.', 'set', ['sat'], 'Mr. Park adjusted the thermostat (an object) → <i>set</i> (same in the past).'],
        ['We were ___ on the porch when the storm began.', 'sitting', ['setting'], 'We were seated → <i>sit</i> → <i>sitting</i>.'],
        ['___ the fragile box on the top shelf, please.', 'Set', ['Sit'], 'You put the box (an object) somewhere → <i>Set</i>.'],
        ['___ up straight in your chair!', 'Sit', ['Set'], 'A person sits in a chair; nothing is being put down → <i>Sit</i>.'],
        ['I ___ my alarm for 6:30 last night.', 'set', ['sat'], 'I adjusted the alarm (an object) → <i>set</i> (same in the past).'],
        ['The cat ___ on the fence and watched the birds yesterday.', 'sat', ['set'], 'The cat took a seat; nothing is being put → <i>sit</i>. Past: <i>sat</i>.'],
        ['Please ___ down; the show is about to start.', 'sit', ['set'], 'A person takes a seat → <i>sit</i>.'],
        ['The bread dough has ___ in the warm kitchen.', 'risen', ['raised'], 'The dough goes up by itself (no object) → <i>rise</i>. With <i>has</i>: <i>risen</i>.'],
        ['Please ___ the blinds so we can see outside.', 'raise', ['rise'], 'You lift the blinds (an object) → <i>raise</i>.'],
        ['The sun ___ at six o’clock this morning.', 'rose', ['raised'], 'The sun comes up by itself → <i>rise</i>. Past: <i>rose</i>.'],
        ['___ your hand if you know the answer.', 'Raise', ['Rise'], 'You lift your hand (an object) → <i>Raise</i>.'],
        ['The crowd will ___ when the band walks in.', 'rise', ['raise'], 'The crowd stands up by itself (no object) → <i>rise</i>.'],
        ['The farmers ___ chickens and goats.', 'raise', ['rise'], 'The farmers bring up animals (an object) → <i>raise</i>.'],
        ['Smoke was ___ from the chimney.', 'rising', ['raising'], 'The smoke goes up by itself → <i>rise</i> → <i>rising</i>.'],
        ['Our class is ___ money for the animal shelter.', 'raising', ['rising'], 'The class is collecting money (an object) → <i>raise</i> → <i>raising</i>.'],
        ['The river has ___ two feet since the storm.', 'risen', ['raised'], 'The river goes up by itself → <i>rise</i>. With <i>has</i>: <i>risen</i>.'],
        ['The workers ___ the flag at the start of the game.', 'raised', ['rose'], 'They lifted the flag (an object) → past of <i>raise</i> = <i>raised</i>.'],
        ['The hot-air balloon slowly ___ into the sky.', 'rose', ['raised'], 'The balloon went up by itself → past of <i>rise</i> = <i>rose</i>.'],
        ['Prices have ___ again at the snack bar.', 'risen', ['raised'], 'The prices went up (no object) → <i>rise</i>. With <i>have</i>: <i>risen</i>.'],
        ['The store has ___ its prices again.', 'raised', ['risen'], 'The store pushed up its prices (an object) → <i>raise</i>. With <i>has</i>: <i>raised</i>.'],
        ['Everyone ___ when the judge entered the room.', 'rose', ['raised'], 'Everyone stood up by themselves (no object) → past of <i>rise</i> = <i>rose</i>.'],
        ['Mom ___ her voice so we could hear her.', 'raised', ['rose'], 'Mom made her voice (an object) louder → past of <i>raise</i> = <i>raised</i>.'],
        ['The moon is ___ over the lake.', 'rising', ['raising'], 'The moon comes up by itself → <i>rise</i> → <i>rising</i>.'],
    ];

    // ── Past perfect: which happened first? [sentence with {had …}, earlier event, later event, base verb] ──
    const PP = [
        ['When we arrived at the theater, the movie {had started}.', 'The movie started.', 'We arrived at the theater.', 'start'],
        ['By the time Dad got home, we {had cleaned} the kitchen.', 'We cleaned the kitchen.', 'Dad got home.', 'clean'],
        ['Mia {had finished} her homework before dinner was ready.', 'Mia finished her homework.', 'Dinner was ready.', 'finish'],
        ['The bus {had left} when we reached the corner.', 'The bus left.', 'We reached the corner.', 'leave'],
        ['I knew the answer because I {had read} the chapter.', 'I read the chapter.', 'I knew the answer.', 'read'],
        ['When the firefighters came, the fire {had gone} out.', 'The fire went out.', 'The firefighters came.', 'go'],
        ['Leo was tired because he {had run} five miles.', 'Leo ran five miles.', 'Leo was tired.', 'run'],
        ['The snow {had melted} by the time spring came.', 'The snow melted.', 'Spring came.', 'melt'],
        ['We {had eaten} all the cookies before Grandma arrived.', 'We ate all the cookies.', 'Grandma arrived.', 'eat'],
        ['Ava couldn’t get in because she {had lost} her key.', 'Ava lost her key.', 'Ava couldn’t get in.', 'lose'],
        ['When I woke up, the sun {had risen}.', 'The sun rose.', 'I woke up.', 'rise'],
        ['The plants died because nobody {had watered} them.', 'Nobody watered the plants.', 'The plants died.', 'water'],
        ['After the guests {had left}, we cleaned up.', 'The guests left.', 'We cleaned up.', 'leave'],
        ['By noon, the hikers {had climbed} to the top.', 'The hikers climbed to the top.', 'It was noon.', 'climb'],
        ['The game {had begun} when we found our seats.', 'The game began.', 'We found our seats.', 'begin'],
        ['Kim smiled because she {had won} the race.', 'Kim won the race.', 'Kim smiled.', 'win'],
        ['When Mom checked, the baby {had fallen} asleep.', 'The baby fell asleep.', 'Mom checked.', 'fall'],
        ['The store {had closed} before we got there.', 'The store closed.', 'We got there.', 'close'],
        ['Theo {had forgotten} his lunch, so I shared mine.', 'Theo forgot his lunch.', 'I shared my lunch.', 'forget'],
        ['The ice cream {had melted} by the time we got home.', 'The ice cream melted.', 'We got home.', 'melt'],
        ['Before the storm hit, we {had brought} the chairs inside.', 'We brought the chairs inside.', 'The storm hit.', 'bring'],
        ['Nina was happy because her friend {had written} her a letter.', 'Her friend wrote her a letter.', 'Nina was happy.', 'write'],
        ['When we got to the pond, the ducks {had flown} away.', 'The ducks flew away.', 'We got to the pond.', 'fly'],
        ['Grandpa {had built} the treehouse before I was born.', 'Grandpa built the treehouse.', 'I was born.', 'build'],
        ['By the time the teacher returned, we {had chosen} our partners.', 'We chose our partners.', 'The teacher returned.', 'choose'],
        ['When the bell rang, Sofia {had already taken} her seat.', 'Sofia took her seat.', 'The bell rang.', 'take'],
        ['The puppy was muddy because it {had dug} in the garden.', 'The puppy dug in the garden.', 'The puppy was muddy.', 'dig'],
        ['When I checked the oven, the cake {had burned}.', 'The cake burned.', 'I checked the oven.', 'burn'],
        ['We {had walked} two miles when it started to rain.', 'We walked two miles.', 'It started to rain.', 'walk'],
        ['Jada {had practiced} for weeks before the recital.', 'Jada practiced for weeks.', 'The recital happened.', 'practice'],
    ];

    // ── Simple past or present perfect? [sentence with ___, right, wrong, clue] ──
    const TW = [
        ['I ___ that movie yesterday.', 'saw', 'have seen', 'yesterday'], ['I ___ that movie three times so far.', 'have seen', 'saw', 'so far'],
        ['We ___ to Florida last summer.', 'went', 'have gone', 'last summer'], ['Maya ___ in this town since 2019.', 'has lived', 'lived', 'since 2019'],
        ['Leo ___ his homework an hour ago.', 'finished', 'has finished', 'an hour ago'], ['Our team ___ the championship in 2022.', 'won', 'has won', 'in 2022'],
        ['Grandpa ___ a new car last week.', 'bought', 'has bought', 'last week'], ['The baby ___ at seven o’clock this morning.', 'woke up', 'has woken up', 'at seven o’clock this morning'],
        ['Dad ___ the dishes two days ago.', 'washed', 'has washed', 'two days ago'], ['Ava ___ the piano for five years now.', 'has played', 'played', 'for five years now'],
        ['The snow ___ on Monday night.', 'started', 'has started', 'on Monday night'], ['Kim ___ her first tooth when she was six.', 'lost', 'has lost', 'when she was six'],
        ['Have you ever ___ sushi?', 'eaten', 'ate', 'have … ever'], ['Last night we ___ pizza for dinner.', 'ate', 'have eaten', 'last night'],
        ['Mr. Ortiz ___ at our school since I was in first grade.', 'has taught', 'taught', 'since I was in first grade'], ['The class ___ the museum in May.', 'visited', 'has visited', 'in May'],
        ['I ___ my library book yesterday.', 'lost', 'have lost', 'yesterday'], ['My sister ___ four books so far this month.', 'has read', 'read', 'so far'],
        ['They ___ to Chicago in 2021.', 'moved', 'have moved', 'in 2021'], ['We ___ that game last Saturday.', 'played', 'have played', 'last Saturday'],
        ['The puppy ___ two of my socks since breakfast.', 'has chewed', 'chewed', 'since breakfast'], ['When I was little, I ___ afraid of the dark.', 'was', 'have been', 'when I was little'],
        ['Mom ___ the cake an hour ago.', 'baked', 'has baked', 'an hour ago'], ['We ___ best friends since kindergarten.', 'have been', 'were', 'since kindergarten'],
        ['Jamal ___ his arm in 2023.', 'broke', 'has broken', 'in 2023'], ['Our dog ___ with us for ten years now.', 'has lived', 'lived', 'for ten years now'],
        ['The storm ___ the power out last night.', 'knocked', 'has knocked', 'last night'], ['I ___ three goals so far this game.', 'have scored', 'scored', 'so far'],
        ['Grandma ___ me a letter on my birthday.', 'sent', 'has sent', 'on my birthday'], ['Has Ben ever ___ a horse?', 'ridden', 'rode', 'has … ever'],
        ['The museum ___ in 1950.', 'opened', 'has opened', 'in 1950'], ['Lily ___ in the choir since September.', 'has sung', 'sang', 'since September'],
        ['Two days ago, Sofia ___ her new bike to school.', 'rode', 'has ridden', 'two days ago'], ['The twins ___ in this school for three years now.', 'have been', 'were', 'for three years now'],
        ['Dad ___ the fence last weekend.', 'painted', 'has painted', 'last weekend'], ['We ___ six inches of rain so far this week.', 'have had', 'had', 'so far'],
        ['In 1969, astronauts ___ on the moon.', 'landed', 'have landed', 'in 1969'], ['Have you ever ___ a shooting star?', 'seen', 'saw', 'have … ever'],
    ];


    // ── Daily-language-review sentences ──
    const DLR = [
        { w: 'yesterday we goed to the park and seen a heron', r: 'Yesterday we went to the park and saw a heron.', alt: ['Yesterday, we went to the park and saw a heron.'], f: ['yesterday → Yesterday', 'goed → went', 'seen → saw (no helper, so use the past)', 'add a period'] },
        { w: 'i have saw that movie three times', r: 'I have seen that movie three times.', f: ['i → I', 'saw → seen (after have, use the past participle)', 'add a period'] },
        { w: 'maya has went to the library', r: 'Maya has gone to the library.', f: ['maya → Maya', 'went → gone (after has)', 'add a period'] },
        { w: 'the pond has froze solid', r: 'The pond has frozen solid.', f: ['the → The', 'froze → frozen (after has)', 'add a period'] },
        { w: 'leo brang cookies to the party on friday', r: 'Leo brought cookies to the party on Friday.', f: ['leo → Leo', 'brang → brought', 'friday → Friday', 'add a period'] },
        { w: 'the dog laid in the sun all afternoon', r: 'The dog lay in the sun all afternoon.', f: ['the → The', 'laid → lay (the dog rested: past of lie)', 'add a period'] },
        { w: 'please lay down and rest', r: 'Please lie down and rest.', f: ['please → Please', 'lay → lie (resting, no object)', 'add a period'] },
        { w: 'we had ate dinner before the storm started', r: 'We had eaten dinner before the storm started.', f: ['we → We', 'ate → eaten (after had)', 'add a period'] },
        { w: 'has anyone saw my red mitten', r: 'Has anyone seen my red mitten?', f: ['has → Has', 'saw → seen (after has)', 'add a question mark'] },
        { w: 'grandpa sat the pie on the windowsill to cool', r: 'Grandpa set the pie on the windowsill to cool.', f: ['grandpa → Grandpa', 'sat → set (he put the pie down)', 'add a period'] },
        { w: 'the kids has drew a huge mural', r: 'The kids have drawn a huge mural.', f: ['the → The', 'has → have (kids is plural)', 'drew → drawn (after have)', 'add a period'] },
        { w: 'ana throwed the ball to first base', r: 'Ana threw the ball to first base.', f: ['ana → Ana', 'throwed → threw', 'add a period'] },
        { w: 'the choir sung the national anthem at the game', r: 'The choir sang the national anthem at the game.', f: ['the → The', 'sung → sang (no helper, so use the past)', 'add a period'] },
        { w: 'our team has winned three games in a row', r: 'Our team has won three games in a row.', f: ['our → Our', 'winned → won', 'add a period'] },
        { w: 'i knowed the answer right away', r: 'I knew the answer right away.', f: ['i → I', 'knowed → knew', 'add a period'] },
        { w: 'the balloons had flew away before we could grab them', r: 'The balloons had flown away before we could grab them.', f: ['the → The', 'flew → flown (after had)', 'add a period'] },
        { w: 'mr. ruiz has wrote a book about frogs', r: 'Mr. Ruiz has written a book about frogs.', f: ['mr. ruiz → Mr. Ruiz', 'wrote → written (after has)', 'add a period'] },
        { w: 'the sun has rose over the mountains', r: 'The sun has risen over the mountains.', f: ['the → The', 'rose → risen (after has)', 'add a period'] },
        { w: 'did you sit the plates on the table', r: 'Did you set the plates on the table?', f: ['did → Did', 'sit → set (you put the plates down)', 'add a question mark'] },
        { w: 'the puppy has chewed my shoe and tore my sock', r: 'The puppy has chewed my shoe and torn my sock.', f: ['the → The', 'tore → torn (has … torn)', 'add a period'] },
        { w: 'jamal had never rode a horse before last summer', r: 'Jamal had never ridden a horse before last summer.', f: ['jamal → Jamal', 'rode → ridden (after had)', 'add a period'] },
        { w: 'mom has drove us to practice every day this week', r: 'Mom has driven us to practice every day this week.', f: ['mom → Mom', 'drove → driven (after has)', 'add a period'] },
        { w: 'the glass fell and broken on the floor', r: 'The glass fell and broke on the floor.', f: ['the → The', 'broken → broke (no helper, so use the past)', 'add a period'] },
        { w: 'by tonight we will have swam twenty laps', r: 'By tonight we will have swum twenty laps.', alt: ['By tonight, we will have swum twenty laps.'], f: ['by → By', 'swam → swum (after will have)', 'add a period'] },
        { w: 'i have took the bus to school all year', r: 'I have taken the bus to school all year.', f: ['i → I', 'took → taken (after have)', 'add a period'] },
        { w: 'the kittens has hid under the porch', r: 'The kittens have hidden under the porch.', f: ['the → The', 'has → have (kittens is plural)', 'hid → hidden (after have)', 'add a period'] },
        { w: 'last night i laid awake listening to the rain', r: 'Last night I lay awake listening to the rain.', alt: ['Last night, I lay awake listening to the rain.'], f: ['last → Last', 'i → I', 'laid → lay (resting: past of lie)', 'add a period'] },
        { w: 'have you ever ate a mango', r: 'Have you ever eaten a mango?', f: ['have → Have', 'ate → eaten (after have)', 'add a question mark'] },
        { w: 'aunt rosa has gave me a new sketchbook', r: 'Aunt Rosa has given me a new sketchbook.', f: ['aunt rosa → Aunt Rosa', 'gave → given (after has)', 'add a period'] },
        { w: 'the bell had rang before we got to class', r: 'The bell had rung before we got to class.', f: ['the → The', 'rang → rung (after had)', 'add a period'] },
        { w: 'we seen a bald eagle at lake tahoe', r: 'We saw a bald eagle at Lake Tahoe.', f: ['we → We', 'seen → saw (no helper)', 'lake tahoe → Lake Tahoe', 'add a period'] },
        { w: 'my sister has began piano lessons', r: 'My sister has begun piano lessons.', f: ['my → My', 'began → begun (after has)', 'add a period'] },
        { w: 'my cousins has flew to japan', r: 'My cousins have flown to Japan.', f: ['my → My', 'has → have (cousins is plural)', 'flew → flown (after have)', 'japan → Japan', 'add a period'] },
        { w: 'we had already ate when dad got home', r: 'We had already eaten when Dad got home.', f: ['we → We', 'ate → eaten (after had)', 'dad → Dad (used as a name)', 'add a period'] },
        { w: 'the waiter sat the soup in front of me', r: 'The waiter set the soup in front of me.', f: ['the → The', 'sat → set (he put the soup down)', 'add a period'] },
        { w: 'the cat has laid on my bed all morning', r: 'The cat has lain on my bed all morning.', f: ['the → The', 'laid → lain (the cat rested: has + lain)', 'add a period'] },
        { w: 'my brother drunk all the orange juice', r: 'My brother drank all the orange juice.', f: ['my → My', 'drunk → drank (no helper, so use the past)', 'add a period'] },
        { w: 'have you wrote your thank-you note yet', r: 'Have you written your thank-you note yet?', f: ['have → Have', 'wrote → written (after have)', 'add a question mark'] },
        { w: 'the river has rose two feet since monday', r: 'The river has risen two feet since Monday.', f: ['the → The', 'rose → risen (after has)', 'monday → Monday', 'add a period'] },
        { w: 'ella speaked to the class about her trip to peru', r: 'Ella spoke to the class about her trip to Peru.', f: ['ella → Ella', 'speaked → spoke', 'peru → Peru', 'add a period'] },
        { w: 'by saturday dad will have drove five hundred miles', r: 'By Saturday Dad will have driven five hundred miles.', alt: ['By Saturday, Dad will have driven five hundred miles.'], f: ['by → By', 'saturday → Saturday', 'dad → Dad (used as a name)', 'drove → driven (after will have)', 'add a period'] },
        { w: 'the twins catched three frogs at the pond', r: 'The twins caught three frogs at the pond.', f: ['the → The', 'catched → caught', 'add a period'] },
        { w: 'why did you lay on the cold floor', r: 'Why did you lie on the cold floor?', f: ['why → Why', 'lay → lie (resting, no object; after did use the base form)', 'add a question mark'] },
        { w: 'the bus had already leaved when we got to the corner', r: 'The bus had already left when we got to the corner.', f: ['the → The', 'leaved → left', 'add a period'] },
        { w: 'our class has growed sunflowers taller than mr. chen', r: 'Our class has grown sunflowers taller than Mr. Chen.', f: ['our → Our', 'growed → grown (after has)', 'mr. chen → Mr. Chen', 'add a period'] },
    ];

    // ── Proofreading paragraphs: {right|wrong} ──
    const PARAS = [
        { t: 'Snow Day', s: 'Last winter, a big storm {blew|blowed} into our town. By morning, the pond had {frozen|froze} solid. My sister and I {wore|weared} our warmest boots. We {built|builded} a snow fort in the yard. Our dog {dug|digged} tunnels in the drifts. By lunch, we had {thrown|threw} about a hundred snowballs!' },
        { t: 'The Talent Show', s: 'Our class has {chosen|chose} a song for the talent show. We have {sung|sang} it every day this week. Yesterday Mr. Diaz {brought|brang} a guitar to school. He {taught|teached} us a new ending. Rosa has {written|wrote} an extra verse. By Friday, we will have {gone|went} over it a hundred times!' },
        { t: 'Lost and Found', s: 'Yesterday I {lost|losed} my favorite hat. At first I {thought|thinked} I had {left|leaved} it on the bus. Then my friend Omar {found|finded} it under a bench. He had {seen|saw} it during recess. I {felt|feeled} so relieved!' },
        { t: 'Fishing with Grandpa', s: 'Last summer, Grandpa {took|taken} me fishing. We {drove|drived} to the lake before sunrise. Grandpa had {brought|brung} worms and a big lunch. I {caught|catched} two fish! One fish {swam|swum} away before I could reel it in. By noon, we had {eaten|ate} every sandwich.' },
        { t: 'In the Garden', s: 'Every spring, Mom and I {lay|lie} fresh soil in the garden. Our cat {lies|lays} in the sun while we work. Last year Mom {set|sat} a little bench by the tomatoes. Yesterday I {sat|set} on it and {ate|eaten} a snack. By June, the beans will have {grown|growed} all the way up the fence.' },
        { t: 'The Science Fair', s: 'Our class has {begun|began} the science fair projects. Mia has {drawn|drew} a diagram of a volcano. Leo {made|maked} a model of the solar system. Yesterday the model {fell|falled} off the table. One planet {broke|broken} off, but Leo {stuck|sticked} it back on with glue.' },
        { t: 'My Birthday', s: 'For my birthday, Dad {hid|hided} the presents in the closet. My friends {came|comed} over at noon. We {ran|runned} around the yard all afternoon. I {blew|blowed} out all ten candles at once. Grandma had {sent|sended} me a card from Texas. I have {worn|wore} my new sweater every day since then.' },
        { t: 'Aunt Lena Runs', s: 'My aunt has {run|ran} three marathons. Last year she {won|winned} a medal. She has {flown|flew} to Boston for her next race. Before her last race, she had {done|did} months of training. She {wore|weared} her lucky blue shoes. We have {kept|keeped} all her medals in a glass case.' },
        { t: 'The Sleepover', s: 'Last Friday, my cousin {slept|sleeped} over at our house. We {spread|spreaded} sleeping bags on the floor. Dad {told|telled} us a funny story about his dog. Then we {lay|laid} awake and talked. By midnight, we had {fallen|fell} asleep. In the morning, Mom had {made|maked} pancakes for us.' },
    ];
    const slotRe = /\{([^|}]+)\|([^}]+)\}/g;

    const OPEN = [
        { q: 'Write three sentences about things you <b>have done</b> this year (present perfect: has/have + past participle). Use at least two irregular verbs.', sample: 'I have read twelve chapter books this year. My class has grown a bean plant from a tiny seed. I have ridden my bike to school every Friday.', check: ['Each sentence uses has/have + a past participle', 'At least two of the participles are irregular (read, grown, ridden…)', 'has goes with one person; have goes with I, you, we, they', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences that show one past event happened <b>before</b> another. Use <b>had</b> + past participle for the earlier event.', sample: 'By the time we got to the station, the train had left. Mia had eaten breakfast before the bus came.', check: ['Each sentence has two past events', 'The earlier event uses had + past participle', 'The later event uses the simple past', 'The participles are spelled correctly'] },
        { q: 'Write two sentences about what you <b>will have done</b> by the end of the school year. Use <b>will have</b> + past participle.', sample: 'By June, I will have finished my first chapter book series. Our class will have grown tomatoes in the school garden.', check: ['Each sentence uses will have + past participle', 'Each sentence names (or hints at) a time in the future', 'The participles are correct (finished, grown, written…)', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences: one using <b>lie</b> (or lies, lying, lay) to mean <i>rest</i>, and one using <b>lay</b> (or lays, laying, laid) to mean <i>put down</i>.', sample: 'After soccer practice, I lie on the grass to rest. I lay my muddy cleats by the back door.', check: ['The lie sentence has no object — someone or something rests', 'The lay sentence has an object — something is put down', 'The forms match the tense', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences: one using a form of <b>sit</b> and one using a form of <b>set</b>.', sample: 'My grandpa sits on the porch every evening. Before dinner, I set the plates and forks on the table.', check: ['The sit sentence tells about taking a seat (no object)', 'The set sentence has an object that is put somewhere', 'The forms match the tense (sat, setting…)', 'Capitals and end marks are correct'] },
        { q: 'Write four sentences about something that happened yesterday. Use at least four of these verbs in the past tense: <b>go, see, eat, bring, take, run, swim, write</b>.', sample: 'Yesterday my family went to the lake. We brought a picnic and ate it under a tree. My sister swam out to the dock. I saw a turtle sunning itself on a log.', check: ['At least four of the listed verbs are used', 'Each one is in the past tense (went, saw, ate…) with no helper', 'No "seen" or "ate" after has/have mistakes', 'The sentences stay in the past tense'] },
        { q: 'Write three questions you could ask a grandparent. Begin each one with <b>Have you ever…</b> and use a different past participle.', sample: 'Have you ever flown in a helicopter? Have you ever seen a moose in the wild? Have you ever ridden a camel?', check: ['Each question begins with Have you ever', 'Each uses a past participle (flown, seen, ridden…), not a past form', 'Three different verbs are used', 'Each ends with a question mark'] },
        { q: 'Rewrite this note so every verb is correct:<br><i>Dear Mom, I have went to Ana\'s house. We done our homework, and then we seen a movie. I have took my key.</i>', sample: 'Dear Mom, I have gone to Ana\'s house. We did our homework, and then we saw a movie. I have taken my key.', check: ['has/have + past participle: have gone, have taken', 'No helper → past tense: did, saw', 'Nothing else in the note was changed', 'Capitals and end marks are correct'] },
        { q: 'Write a short diary entry (three or four sentences) about a trip. Use at least one <b>simple past</b> verb, one <b>present perfect</b> verb and one <b>past perfect</b> verb.', sample: 'Today we drove to the mountains. Before we left, Dad had packed the car with snacks. I saw a waterfall for the first time. I have never seen anything so loud and beautiful!', check: ['At least one simple past verb with no helper (drove, saw)', 'At least one has/have + participle (have seen)', 'At least one had + participle for the earlier event (had packed)', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences with <b>has</b> or <b>have</b> + the past participle of verbs from the i-a-u family (<i>ring, sing, sink, swim, begin</i>).', sample: 'The school bell has rung three times today. Our choir has sung at every assembly this year.', check: ['Each sentence uses has/have + a participle with u (rung, sung, sunk, swum, begun)', 'No "has rang" or "have sang" mistakes', 'has goes with one; have goes with more than one, I and you', 'Capitals and end marks are correct'] },
        { q: 'Write one sentence for each verb, using a helper (has, have, had or will have): <b>freeze, write, fly</b>.', sample: 'The pond has frozen overnight. Jamal had written his report before the bell rang. By noon, the geese will have flown south.', check: ['Each sentence has a helper before the verb', 'The participles are frozen, written, flown', 'Each helper agrees with its subject', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences that use the same irregular verb twice: once in the <b>simple past</b> and once in the <b>present perfect</b>. Choose from <i>eat, take, see, go, ride</i>.', sample: 'Yesterday I ate sushi for the first time. I have eaten it twice since then.', check: ['One sentence uses the past with no helper (ate)', 'The other uses has/have + participle (have eaten)', 'Both sentences use the same verb', 'Capitals and end marks are correct'] },
        { q: 'Rewrite this postcard so every verb is correct:<br><i>Dear Sam, We have swam in the ocean every day. Yesterday I seen a dolphin! Dad brang his camera, but he had forgot the batteries.</i>', sample: 'Dear Sam, We have swum in the ocean every day. Yesterday I saw a dolphin! Dad brought his camera, but he had forgotten the batteries.', check: ['have swum and had forgotten (helper → participle)', 'saw (no helper → past)', 'brought, not brang', 'Nothing else in the postcard was changed'] },
        { q: 'Write three sentences about a pet or other animal: one with a form of <b>lie</b> or <b>lay</b>, one with a form of <b>sit</b> or <b>set</b>, and one in the <b>past perfect</b>.', sample: 'My cat lies on the warm windowsill every afternoon. Yesterday I set her food bowl by the door. By the time I got home, she had eaten every bite.', check: ['lie/sit when nothing is put down; lay/set when something is', 'The lie/lay and sit/set forms match the tense', 'One sentence uses had + past participle', 'Capitals and end marks are correct'] },
    ];

    LA.register({
        course: 'grammar',
        id: 7,
        goals: [
            'Know the <b>three principal parts</b> of a verb — present, past, past participle — and the irregular verb families.',
            'Never let a past participle stand alone: <i>I <s>seen</s></i> → <i>I saw</i> or <i>I have seen</i>.',
            'Form and name the <b>present perfect</b> (has/have), <b>past perfect</b> (had) and <b>future perfect</b> (will have).',
            'Choose correctly between <b>lie/lay</b> and <b>sit/set</b>.',
        ],
        reminder: 'Past stands alone (I saw, we went). The past participle needs a helper: has/have/had/will have + seen, gone, eaten. Lay and set need an object (you lay or set something down); lie and sit don\'t.',
        tutorial: [
            {
                h: 'Every verb has three principal parts',
                html: `<p>The <b>principal parts</b> are the three main forms you build every tense from.</p>
                    <table><tr><th>Present (base)</th><th>Past</th><th>Past participle (with has/have/had)</th></tr>
                    <tr><td>walk</td><td>walked</td><td>(has) walked</td></tr>
                    <tr><td>carry</td><td>carried</td><td>(has) carried</td></tr>
                    <tr><td>go</td><td>went</td><td>(has) gone</td></tr>
                    <tr><td>eat</td><td>ate</td><td>(has) eaten</td></tr></table>
                    <div class="la-key"><b>Regular verbs</b> make both the past and the past participle with <b>-ed</b> (walked, has walked).
                    <b>Irregular verbs</b> don't — they change in their own ways, so you have to learn them. The good news: most irregular
                    verbs belong to <b>families</b> that change the same way.</div>
                    <div class="la-tip"><b>Quick test:</b> say "Yesterday I ___" and "I have ___." If both blanks end in -ed, the verb is regular.</div>`,
            },
            {
                h: 'Irregular verb families',
                html: `<table><tr><th>Family</th><th>Examples (present → past → past participle)</th></tr>
                    <tr><td><b>Past = participle</b></td><td>bring → brought → brought, catch → caught, teach → taught, buy → bought, think → thought,
                    keep → kept, sleep → slept, find → found, sit → sat, build → built, win → won, tell → told, say → said, make → made</td></tr>
                    <tr><td><b>i → a → u</b></td><td>begin → began → begun, drink → drank → drunk, ring → rang → rung, sing → sang → sung, sink → sank → sunk, swim → swam → swum, shrink → shrank → shrunk, spring → sprang → sprung</td></tr>
                    <tr><td><b>-ought / -aught</b></td><td>bring → brought, buy → bought, fight → fought, seek → sought, think → thought, catch → caught, teach → taught (past and participle the same)</td></tr>
                    <tr><td><b>-ew → -wn</b></td><td>blow → blew → blown, draw → drew → drawn, fly → flew → flown, grow → grew → grown,
                    know → knew → known, throw → threw → thrown</td></tr>
                    <tr><td><b>All three the same</b></td><td>cut, hit, hurt, let, put, set, shut, spread, cost, quit, burst, read (spelled the same, but the past says "red")</td></tr>
                    <tr><td><b>Participle ends in -en / -n</b></td><td>eat → ate → eaten, give → gave → given, take → took → taken, write → wrote → written,
                    ride → rode → ridden, break → broke → broken, choose → chose → chosen, freeze → froze → frozen, hide → hid → hidden,
                    fall → fell → fallen, forget → forgot → forgotten, speak → spoke → spoken, wear → wore → worn</td></tr>
                    <tr><td><b>One of a kind</b></td><td>go → went → gone, do → did → done, see → saw → seen, come → came → come, run → ran → run</td></tr></table>
                    <div class="la-tip">Learn them by saying the three parts out loud in a rhythm: "<i>sing, sang, has sung</i> — <i>ring, rang, has rung</i>."</div>`,
            },
            {
                h: 'Past or past participle?',
                html: `<p>The difference is simple: the <b>past</b> stands alone; the <b>past participle</b> always has a helper in front of it.</p>
                    <div class="la-rule">Past: I <b>saw</b> it. &nbsp;|&nbsp; Past participle: I <b>have seen</b> it. &nbsp;|&nbsp; She <b>had gone</b>. &nbsp;|&nbsp; We <b>will have eaten</b>.</div>
                    <table><tr><th>Mistake</th><th>Why it's wrong</th><th>Fix</th></tr>
                    <tr><td><s>I seen a hawk.</s></td><td><i>seen</i> needs a helper</td><td>I <b>saw</b> a hawk. / I <b>have seen</b> a hawk.</td></tr>
                    <tr><td><s>She has went home.</s></td><td><i>went</i> can't follow <i>has</i></td><td>She <b>has gone</b> home.</td></tr>
                    <tr><td><s>We had ate lunch.</s></td><td><i>ate</i> can't follow <i>had</i></td><td>We <b>had eaten</b> lunch.</td></tr>
                    <tr><td><s>He brang his lunch.</s></td><td>not a real form</td><td>He <b>brought</b> his lunch.</td></tr>
                    <tr><td><s>They goed outside.</s></td><td>irregular, not -ed</td><td>They <b>went</b> outside.</td></tr></table>
                    <p><b>Forms to cross out when you proofread:</b> <s>brung, brang</s> (brought) · <s>clumb</s> (climbed) · <s>drug</s> (dragged) · <s>busted</s> (burst) · <s>growed, knowed, throwed</s> (grew, knew, threw) ·
                    <s>swang</s> (swung) · <s>have went, have ate, have wrote, had came, has ran, has began</s> (gone, eaten, written, come, run, begun).</p>
                    <div class="la-warn"><b>The helper check:</b> look to the left of the verb. See has, have, had or will have? Use the participle.
                    No helper? Use the past.</div>`,
            },
            {
                h: 'The perfect tenses',
                html: `<p>The <b>perfect tenses</b> use a form of <b>have</b> + the <b>past participle</b>. The helper tells you which tense it is.</p>
                    <table><tr><th>Tense</th><th>Formula</th><th>Use it when…</th><th>Example</th></tr>
                    <tr><td><span class="hl1">Present perfect</span></td><td>has / have + participle</td><td>it happened at some time before now, or it started in the past and is still true</td><td>We <b>have lived</b> here since 2019. Ava <b>has seen</b> a moose.</td></tr>
                    <tr><td><span class="hl2">Past perfect</span></td><td>had + participle</td><td>it happened <b>before</b> another past event</td><td>The train <b>had left</b> before we arrived.</td></tr>
                    <tr><td><span class="hl3">Future perfect</span></td><td>will have + participle</td><td>it will be finished <b>before</b> a future time</td><td>By June, Ella <b>will have read</b> ten books.</td></tr></table>
                    <div class="la-key"><b>Use the helper to name the tense:</b> has/have → present perfect; had → past perfect; will have → future perfect.
                    No helper (just <i>went</i>, <i>saw</i>) → simple past.</div>
                    <div class="la-key"><b>Why the past perfect exists:</b> it marks the <b>earlier</b> of two past events. "When we arrived, the film <b>had started</b>."
                    First the film started, then we arrived. Without <i>had</i> ("When we arrived, the film started") it sounds as if the film began the moment we walked in.</div>
                    <div class="la-warn"><b>A finished time needs the simple past.</b> Time words like <i>yesterday, last week, in 2020, an hour ago</i> name a finished time, so they never go with has/have:
                    "<s>I have seen it yesterday.</s>" → "I <b>saw</b> it yesterday." Words that reach up to now — <i>since, for … now, so far, ever</i> — go with the present perfect:
                    "I <b>have seen</b> it three times so far."</div>
                    <div class="la-warn"><b>has or have?</b> The helper must agree with the subject: he/she/it/one person → <b>has</b>; I, you, we, they → <b>have</b>.
                    "<s>The kids has drawn</s>" → "The kids <b>have</b> drawn."</div>`,
            },
            {
                h: 'lie or lay?',
                html: `<p>These two verbs confuse almost everybody — even adults! The secret: <b>lay</b> always has an <b>object</b> (something you put down).
                    <b>Lie</b> never does (you just rest).</p>
                    <table><tr><th></th><th>Meaning</th><th>Now</th><th>-ing</th><th>Past</th><th>has/have</th></tr>
                    <tr><td><b>lie</b></td><td>rest, recline</td><td>lie / lies</td><td>lying</td><td>lay</td><td>lain</td></tr>
                    <tr><td><b>lay</b></td><td>put something down</td><td>lay / lays</td><td>laying</td><td>laid</td><td>laid</td></tr></table>
                    <ul><li>I <b>lie</b> on the couch. The dog is <b>lying</b> in the sun. Yesterday I <b>lay</b> down for a nap.</li>
                    <li>Please <b>lay</b> the book on the table. The hen <b>laid</b> an egg. I have <b>laid</b> out my clothes.</li></ul>
                    <div class="la-tip"><b>Trick:</b> <i>lay</i> means <i>place</i> — both have an <b>a</b>. Try swapping in "place" or "put": if it works, use a
                    form of <i>lay</i>. "Please (place) the book…" ✓ → lay. "The dog is (placing) in the sun" ✗ → lying.</div>
                    <div class="la-warn"><b>The tricky part:</b> <i>lay</i> is also the past tense of <i>lie</i>. "Yesterday I <b>lay</b> in the hammock"
                    is correct — not "<s>laid</s>" (you didn't put anything down).</div>`,
            },
            {
                h: 'sit or set? rise or raise?',
                html: `<p><b>sit</b> and <b>set</b> work just like lie and lay. <b>Set</b> needs an object (you set <i>something</i> down). <b>Sit</b> doesn't.</p>
                    <table><tr><th></th><th>Meaning</th><th>Now</th><th>-ing</th><th>Past</th><th>has/have</th></tr>
                    <tr><td><b>sit</b></td><td>take a seat</td><td>sit / sits</td><td>sitting</td><td>sat</td><td>sat</td></tr>
                    <tr><td><b>set</b></td><td>put something somewhere</td><td>set / sets</td><td>setting</td><td>set</td><td>set</td></tr></table>
                    <ul><li>Please <b>sit</b> here. We <b>sat</b> in the front row.</li>
                    <li>Please <b>set</b> the vase on the shelf. Who is <b>setting</b> the table?</li></ul>
                    <div class="la-tip"><b>Trick:</b> <i>set</i> and <i>put</i> both have a <b>t</b> and mean almost the same thing. If "put" fits, use <i>set</i>.</div>
                    <p><b>rise</b> and <b>raise</b> are the third pair. Things <b>rise</b> by themselves (the sun rises, bread dough rises). You <b>raise</b> something (raise your hand, raise the flag).</p>
                    <div class="la-key"><b>One rule for all three pairs:</b> <i>lie, sit, rise</i> happen <b>by themselves</b>. <i>lay, set, raise</i> are done <b>to something</b>.</div>
                    <table><tr><th>By itself</th><th>Past</th><th>has/have</th><th></th><th>To something</th><th>Past</th><th>has/have</th></tr>
                    <tr><td>lie</td><td>lay</td><td>lain</td><td></td><td>lay</td><td>laid</td><td>laid</td></tr>
                    <tr><td>sit</td><td>sat</td><td>sat</td><td></td><td>set</td><td>set</td><td>set</td></tr>
                    <tr><td>rise</td><td>rose</td><td>risen</td><td></td><td>raise</td><td>raised</td><td>raised</td></tr></table>
                    <p>Examples: The dough has <b>risen</b>. Please <b>raise</b> the blinds. The cat <b>lay</b> in the sun all morning. She has <b>laid</b> the forks on the table.</p>`,
            },
            {
                h: 'Putting it together: verb detective',
                html: `<p>For every past-time verb you write, ask:</p>
                    <ol><li><b>Is there a helper?</b> has/have/had/will have → use the <b>past participle</b>. No helper → use the <b>past</b>.</li>
                    <li><b>Is the verb irregular?</b> Which family? Never add -ed to an irregular verb (<s>goed</s>, <s>throwed</s>).</li>
                    <li><b>Does the helper agree?</b> has (one) / have (more, I, you).</li>
                    <li><b>Which perfect tense?</b> before now (has/have), before another past event (had), before a future time (will have).</li>
                    <li><b>lie/lay, sit/set?</b> Is something being put down? Then lay or set.</li></ol>
                    <div class="la-model">By the time the bus <b>came</b>, I <b>had eaten</b> breakfast and <b>laid</b> my homework in my backpack. I <b>have taken</b>
                    that bus every day this year. Today I <b>sat</b> with Ana, and we <b>sang</b> all the way to school. By Friday, we <b>will have learned</b> every word of the song.</div>`,
            },
        ],
        summary: [
            { topic: 'Principal parts', points: ['present → past → past participle', 'Regular: -ed, -ed (walked, has walked)', 'Irregular families: brought/brought, sang/sung, flew/flown, cut/cut, ate/eaten'] },
            { topic: 'Past vs. participle', points: ['Past stands alone: I saw', 'Participle needs a helper: I have seen', 'Never: I seen, has went, brang, goed'] },
            { topic: 'Perfect tenses', points: ['has/have + participle = present perfect', 'had + participle = past perfect (before another past event)', 'will have + participle = future perfect'] },
            { topic: 'lie/lay, sit/set, rise/raise', points: ['lay, set & raise are done TO something', 'lie (lay, lain), sit (sat), rise (rose, risen) happen by themselves', 'Yesterday I lay down (past of lie)'] },
            { topic: 'Choosing the tense', points: ['had + participle = the EARLIER of two past events', 'Finished time (yesterday, in 2020) → simple past', 'since, for … now, so far, ever → has/have + participle'] },
        ],
        examples: [
            { title: 'Principal parts', q: 'Write the past and the past participle of <b>throw</b>.', steps: ['Is it regular? "Yesterday I throwed" ✗ — it is irregular.', '<i>throw</i> is in the -ew/-wn family, like blow, grow, know.', 'Past: <i>threw</i>. Past participle: <i>(has) thrown</i>.'], answer: '<b>threw, thrown</b>' },
            { title: 'Past or participle?', q: 'Choose: "I have (saw / seen) that movie twice."', steps: ['Look left of the blank: there is a helper, <i>have</i>.', 'A helper needs the past participle.', 'see → saw → (have) seen.'], answer: 'I have <b>seen</b> that movie twice.' },
            { title: 'No helper', q: 'Fill in <b>swim</b>: "Last summer we ___ across the lake."', steps: ['Look left of the blank: no helper.', 'So use the simple past.', 'swim → <i>swam</i> → swum (i-a-u family).'], answer: 'Last summer we <b>swam</b> across the lake.' },
            { title: 'Name the tense', q: 'Name the tense: "By June, Ella <u>will have read</u> ten books."', steps: ['Find the helper: <i>will have</i>.', 'will have + past participle = future perfect.', 'It will be finished before a future time (June).'], answer: '<b>future perfect</b>' },
            { title: 'Make it perfect', q: 'Rewrite in the present perfect: "The twins ate the whole pizza."', steps: ['Present perfect = has/have + past participle.', '<i>The twins</i> is plural → <i>have</i>.', 'eat → ate → eaten.'], answer: '<b>The twins have eaten the whole pizza.</b>' },
            { title: 'Which happened first?', q: '"When we arrived, the movie <b>had started</b>." Which happened first?', steps: ['Find the verb with <i>had</i>: <i>had started</i> is past perfect.', 'The past perfect marks the earlier of two past events.', 'So the movie started first; then we arrived.'], answer: '<b>The movie started</b> (then we arrived).' },
            { title: 'Finished time', q: 'Choose: "I (saw / have seen) that movie yesterday."', steps: ['Find the time word: <i>yesterday</i>.', '<i>Yesterday</i> is a finished time — it is over.', 'A finished time takes the simple past, never has/have.'], answer: '<b>saw</b>' },
            { title: 'lie or lay?', q: 'Choose: "The dog is (lying / laying) in the sun."', steps: ['Is the dog putting something down? No — it is resting.', 'Resting with no object → <i>lie</i>.', 'lie + ing → <i>lying</i>.'], answer: 'The dog is <b>lying</b> in the sun.' },
            { title: 'Correct the sentence (4 errors)', q: 'Correct: "yesterday we goed to the park and seen a heron"', steps: ['Capital: <i>Yesterday</i>.', '<i>goed</i> is not a word → <i>went</i>.', 'No helper before <i>seen</i> → use the past <i>saw</i>. Add a period.'], answer: '<b>Yesterday we went to the park and saw a heron.</b>' },
        ],
        practice: [
            {
                id: 'reg-irreg', name: 'Regular or irregular?', level: 1,
                directions: 'Is each verb regular or irregular? Circle the letter.',
                gen(rng) {
                    const reg = rng.bool(0.4);
                    if (reg) {
                        const w = rng.pick(REGULAR), p = regPast(w);
                        return { q: `<b>${w}</b>`, ans: LA.mc(null, 'regular', ['regular', 'irregular'], { keepOrder: true }), hint: 'Say "Yesterday I ___" and "I have ___." Do both end in -ed?', sol: `${w} → ${p} → (has) ${p}. Both end in -ed, so it is <b>regular</b>.` };
                    }
                    const v = rng.pick(IRR.filter(x => x[0] !== 'lay' && x[0] !== 'pay' && x[0] !== 'say'));
                    return { q: `<b>${v[0]}</b>`, ans: LA.mc(null, 'irregular', ['regular', 'irregular'], { keepOrder: true }), hint: 'Say "Yesterday I ___" and "I have ___." Do both end in -ed?', sol: `${parts(v)}. It does not use -ed, so it is <b>irregular</b>.` };
                },
            },
            {
                id: 'past', name: 'Write the past tense', level: 1,
                directions: 'Write the past tense of each verb (the form that stands alone, as in "Yesterday I ___").',
                gen(rng) {
                    const v = rng.pick(IRR);
                    return {
                        q: `${b(v[0])} → Yesterday I ${LA.blank}`,
                        ans: LA.text(v[1]),
                        topic: 'v-' + v[0],
                        hint: v[3] === 'iau' ? 'Think of sing, sang, sung.' : v[3] === 'ew' ? 'Think of blow, blew, blown.' : v[3] === 'all3' ? 'Some verbs never change at all.' : 'It is irregular — no -ed! Say it in a sentence.',
                        sol: `Yesterday I <b>${v[1]}</b>. ${FAM_WHY[v[3]](v)}`,
                    };
                },
            },
            {
                id: 'name-tense', name: 'Name the tense', level: 1,
                directions: 'Name the tense of the underlined verb. Circle the letter.',
                gen(rng) {
                    const t = rng.pick(['past', 'pres', 'pres', 'pastp', 'fut']);
                    const v = rng.pick(SENT_V);
                    const [S, kind] = rng.pick(SUBJ);
                    const fr = rng.pick(FR[t]);
                    let html;
                    if (t === 'past') html = build(fr, S, kind, v, `<u>${v[1]}</u>`);
                    else html = build(fr, S, kind, v, `<u>${v[2]}</u>`).replace(/\b(has|have|had|will have)\b(?=( just| already)? <u>)/, '<u>$1</u>');
                    return {
                        q: html, topic: 'v-' + v[0],
                        ans: LA.mc(null, TENSE_NAME[t], ['past', 'present perfect', 'past perfect', 'future perfect'], { keepOrder: true }),
                        hint: 'Use the helper verb to decide: no helper, has/have, had, or will have?',
                        sol: `${TENSE_HOW[t]} → <b>${TENSE_NAME[t]}</b>.`,
                    };
                },
            },
            {
                id: 'parts', name: 'Principal parts', level: 2,
                directions: 'Write the past tense and the past participle of each verb, separated by a comma.',
                gen(rng) {
                    const v = rng.pick(IRR.filter(x => x[1] !== x[2] || rng.bool(0.4)));
                    return {
                        q: `${b(v[0])} → Yesterday I ___ → I have ___`,
                        ans: LA.seq([v[1], v[2]]),
                        topic: 'v-' + v[0],
                        hint: 'Say both sentences out loud: "Yesterday I ___." "I have ___."',
                        sol: FAM_WHY[v[3]](v),
                    };
                },
            },
            {
                id: 'choose-form', name: 'Choose the correct form', level: 2,
                directions: 'Choose the correct verb form. Look for a helper verb first.',
                gen(rng) {
                    for (;;) {
                        const t = rng.pick(['past', 'pres', 'pastp', 'fut']);
                        const v = pickV(rng);
                        const right = t === 'past' ? v[1] : v[2];
                        const other = t === 'past' ? v[2] : v[1];
                        const wrong = [...new Set([other, ...(NONSTD[v[0]] || [])])].filter(x => x !== right).slice(0, 2);
                        if (!wrong.length) continue;
                        const [S, kind] = rng.pick(SUBJ);
                        return {
                            q: build(rng.pick(FR[t]), S, kind, v, LA.blank),
                            ans: LA.mc(rng, right, wrong, { inline: true }),
                            topic: 'v-' + v[0],
                            hint: 'Is there a helper (has, have, had, will have) right before the blank? Helper → past participle. No helper → past.',
                            sol: t === 'past' ? `No helper, so use the past: <b>${right}</b>. (${parts(v)})` : `The helper (${t === 'pres' ? hasHave(kind) : t === 'pastp' ? 'had' : 'will have'}) needs the past participle: <b>${right}</b>. (${parts(v)})`,
                        };
                    }
                },
            },
            {
                id: 'fill-form', name: 'Write the verb form', level: 2,
                directions: 'Write the correct form of the verb in ( ).',
                gen(rng) {
                    const t = rng.pick(['past', 'pres', 'pastp', 'fut']);
                    const v = pickV(rng);
                    const [S, kind] = rng.pick(SUBJ);
                    const right = t === 'past' ? v[1] : v[2];
                    return {
                        q: build(rng.pick(FR[t]), S, kind, v, `${LA.blank} (${v[0]})`),
                        ans: LA.text(right),
                        topic: 'v-' + v[0],
                        hint: 'Look for a helper before the blank. Then say the three parts of the verb.',
                        sol: t === 'past' ? `No helper → past: <b>${right}</b>. (${parts(v)})` : `After a helper → past participle: <b>${right}</b>. (${parts(v)})`,
                    };
                },
            },
            {
                id: 'past-perfect', name: 'Which happened first?', level: 2,
                directions: 'The past perfect (had + past participle) marks the EARLIER of two past events. Answer each question.',
                gen(rng) {
                    const e = rng.pick(PP);
                    const [sent, first, second, base] = e;
                    const pp = sent.match(/\{(.+?)\}/)[1];
                    const topic = 'pp-' + PP.indexOf(e);
                    if (rng.bool() || pp.split(' ').length > 2) {
                        return {
                            topic, q: `<i>${sent.replace(/\{(.+?)\}/, '<b>$1</b>')}</i> Which happened first?`,
                            ans: LA.mc(rng, first, [second]),
                            hint: 'Find the verb with <b>had</b>. The past perfect always marks the event that happened earlier.',
                            sol: `<b>${first}</b> The verb <i>${pp}</i> is past perfect, so that event came first. After it: ${second}`,
                        };
                    }
                    return {
                        topic, q: `<i>${sent.replace(/\{(.+?)\}/, `${LA.blank} (${base})`)}</i>`,
                        ans: LA.text(pp),
                        hint: 'This action happened before the other one. Use had + the past participle.',
                        sol: `<b>${pp}</b> — it happened first, so use the past perfect: had + past participle.`,
                    };
                },
            },
            {
                id: 'past-or-perfect', name: 'Simple past or present perfect?', level: 2,
                directions: 'Choose the verb that fits. Look for the time words.',
                gen(rng) {
                    const e = rng.pick(TW);
                    const [sent, right, wrong, clue] = e;
                    const past = !/^(have|has)\b/.test(right) && !/^(eaten|ridden|seen)$/.test(right);
                    return {
                        q: blankIn(sent), ans: LA.mc(rng, right, [wrong], { inline: true }),
                        hint: 'Does a time word name a finished time (yesterday, last week, in 2020, an hour ago)? Or does it reach up to now (since, for … now, so far, ever)?',
                        sol: past ? `<b>${right}</b> — <i>${clue}</i> names a finished time, so use the simple past (never "has/have" with a finished time).` : `<b>${right}</b> — <i>${clue}</i> reaches up to now, so use the present perfect (has/have + past participle).`,
                    };
                },
            },
            {
                id: 'lie-lay', name: 'lie/lay, sit/set, rise/raise', level: 2,
                directions: 'Choose the correct word. Ask: is something being put down or lifted (lay, set, raise)? Or does it happen by itself (lie, sit, rise)?',
                gen: LA.fromBank(LL, ([s, right, wrong, why], rng) => ({
                    q: blankIn(s),
                    ans: LA.mc(rng, right, wrong, { inline: true }),
                    hint: 'Is the verb done TO something (an object)? Then use lay, set or raise. If it happens by itself — resting, taking a seat, going up — use lie, sit or rise.',
                    sol: `${why} Answer: <b>${right}</b>.`,
                })),
            },
            {
                id: 'make-perfect', name: 'Change the tense', level: 3,
                directions: 'Rewrite each sentence in the tense named. Keep every other word the same.',
                gen(rng) {
                    const t = rng.pick(['pres', 'pres', 'pastp', 'fut']);
                    const v = rng.pick(SENT_V);
                    const [S, kind] = rng.pick(SUBJ);
                    const tail = t === 'fut' ? ' by Friday' : '';
                    const from = t === 'fut' ? `${S} will ${v[0]} ${v[4]}${tail}.` : `${S} ${v[1]} ${v[4]}.`;
                    const helper = t === 'pres' ? hasHave(kind) : t === 'pastp' ? 'had' : 'will have';
                    const to = `${S} ${helper} ${v[2]} ${v[4]}${tail}.`;
                    return {
                        q: `<b>${cap(TENSE_NAME[t])}:</b> "${from}"`,
                        ans: LA.rewrite(to),
                        topic: 'v-' + v[0],
                        hint: `${cap(TENSE_NAME[t])} = ${TENSE_HOW[t].replace(/<\/?i>/g, '')}. ${t === 'pres' ? 'Does the subject take has or have?' : ''}`.trim(),
                        sol: `${to} — ${helper} + the past participle <i>${v[2]}</i>.`,
                    };
                },
            },
            {
                id: 'fix-verb', name: 'Fix the verb', level: 3,
                directions: 'Each sentence has one verb mistake. Rewrite the sentence correctly, changing only the wrong word.',
                gen(rng) {
                    for (;;) {
                        const t = rng.pick(['past', 'pres', 'pastp', 'fut']);
                        const v = pickV(rng);
                        const [S, kind] = rng.pick(SUBJ);
                        const fr = rng.pick(FR[t]);
                        const right = t === 'past' ? v[1] : v[2];
                        // The kind of mistake: wrong form, nonstandard form, or (present perfect) has/have.
                        const pool = [...new Set([t === 'past' ? v[2] : v[1], ...(NONSTD[v[0]] || [])])].filter(x => x !== right);
                        const helperErr = t === 'pres' && kind !== 'I' && rng.bool(0.25);
                        if (!pool.length && !helperErr) continue;
                        const good = build(fr, S, kind, v, right);
                        let bad, why;
                        if (helperErr) {
                            bad = build(fr, S, kind === 's' ? 'p' : 's', v, right);
                            why = `The helper must agree: ${kind === 's' ? `<i>${S}</i> is one → <b>has</b>` : `<i>${S}</i> is more than one → <b>have</b>`}.`;
                        } else {
                            const w = rng.pick(pool);
                            bad = build(fr, S, kind, v, w);
                            why = t === 'past' ? `No helper → past tense <b>${right}</b>, not <i>${w}</i>. (${parts(v)})` : `After the helper, use the past participle <b>${right}</b>, not <i>${w}</i>. (${parts(v)})`;
                        }
                        return { q: `"${bad}"`, ans: LA.rewrite(good), topic: 'v-' + v[0], hint: 'Find the verb. Is there a helper? Does the helper agree with the subject? Is the form a real one?', sol: `${good} ${why}` };
                    }
                },
            },
            {
                id: 'correct-sentence', name: 'Correct the sentence', level: 3,
                directions: 'Rewrite each sentence correctly. The number tells how many errors to fix (capitals, end marks, verbs). A name like <i>Mr. Ruiz</i> counts as one fix.',
                gen: LA.fromBank(DLR, d => {
                    const n = d.f.length;
                    return {
                        q: `<i>${d.w}</i> <b>(${n} error${n > 1 ? 's' : ''})</b>`,
                        ans: LA.rewrite(d.r, [d.r, ...(d.alt || [])]),
                        hint: 'Check capitals and the end mark. Then check every verb: helper → participle, no helper → past, and no made-up -ed forms.',
                        sol: d.f.join('; ') + '.',
                    };
                }),
            },
            {
                id: 'proofread', name: 'Proofread the paragraph', level: 3,
                directions: 'Three of the underlined verbs are wrong. Write the three correct verbs, in order, separated by commas.',
                gen(rng) {
                    const P = rng.pick(PARAS);
                    const slots = [...P.s.matchAll(slotRe)];
                    const bad = new Set(rng.sample(slots.map((_, i) => i), 3));
                    let i = 0;
                    const text = P.s.replace(slotRe, (_, r, w) => `<u>${bad.has(i++) ? w : r}</u>`);
                    const fixes = slots.map((m, k) => [k, m[1], m[2]]).filter(([k]) => bad.has(k));
                    return {
                        q: `<b>${P.t}</b><br>${text}`,
                        ans: LA.seq(fixes.map(f => f[1])),
                        hint: 'For each underlined verb: is there a helper? Is the form a real one? Is something being put down (lay/set)?',
                        sol: fixes.map(f => `<s>${f[2]}</s> → <b>${f[1]}</b>`).join('; ') + '.',
                    };
                },
            },
            {
                id: 'write', name: 'Write with irregular verbs', level: 3,
                directions: 'Write your answer on the lines. Then check it with the checklist.',
                gen: LA.fromBank(OPEN, o => ({
                    q: o.q,
                    ans: LA.open(o.sample, o.check, { lines: 4 }),
                    hint: 'Underline each verb. Check for a helper, then check the form.',
                    sol: 'Compare your sentences with the sample and the checklist. Many different answers are correct.',
                })),
            },
        ],
        assignment: [
            ['reg-irreg', 3], ['past', 5], ['name-tense', 4],
            ['parts', 3], ['choose-form', 5], ['fill-form', 5], ['past-perfect', 3], ['past-or-perfect', 3], ['lie-lay', 6],
            ['make-perfect', 3], ['fix-verb', 4], ['correct-sentence', 3], ['proofread', 2], ['write', 1],
        ],
    });

    function b(s) { return `<b>${s}</b>`; }
})();
