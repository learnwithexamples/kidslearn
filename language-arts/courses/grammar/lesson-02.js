/* Grammar · Step 2 · Subjects, Predicates & Fragments (grades 3–4). */
(function () {
    'use strict';
    const lowerFirst = s => s.charAt(0).toLowerCase() + s.slice(1);
    const COMMON_START = ['The', 'A', 'An', 'My', 'Our', 'Three', 'Two', 'Everyone', 'We', 'She', 'They', 'He', 'It', 'His', 'Her'];
    /** Lowercase the first word unless it is a name or I. */
    const midCase = s => (COMMON_START.includes(s.split(' ')[0]) ? lowerFirst(s) : s);

    // ── Sentence bank: "complete subject | complete predicate". [ ] marks the simple subject and the simple predicate
    // (the verb with its helping verbs). Every verb phrase is written with no words in between.
    const RAW = [
        'The tiny brown [puppy] | [chewed] my favorite shoe.', 'A [flock] of geese | [flew] over the lake.',
        'My older [cousins] from Ohio | [will arrive] tonight.', '[Maya] | [painted] a picture of the sunset.',
        'The [library] on Main Street | [opens] at nine o’clock.', '[We] | [planted] sunflowers in the backyard.',
        'The old wooden [bridge] | [creaked] under our feet.', 'A [box] of crayons | [fell] off the desk.',
        'My little [brother] | [is learning] to tie his shoes.', 'The hungry [bears] | [searched] for berries in the woods.',
        '[Grandpa] | [tells] the best stories.', 'The [leaves] on the maple tree | [turned] bright red.',
        'Our school [band] | [played] at the parade.', 'The [students] in Room 12 | [are writing] poems.',
        'A tiny green [frog] | [hopped] onto the lily pad.', '[Dr. Patel] | [checked] my ears and throat.',
        'The [kitten] with white paws | [is sleeping] in the basket.', 'The [cookies] on the plate | [smell] delicious.',
        '[Everyone] in my class | [cheered] for the winner.', 'The bright yellow [bus] | [stopped] at the corner.',
        '[She] | [has read] every book in the series.', 'Three noisy [crows] | [sat] on the fence.',
        'The [captain] of our team | [scored] the first goal.', 'The [rain] | [stopped] just before recess.',
        '[Carlos] | [will bring] the snacks tomorrow.', 'A [bowl] of warm soup | [makes] me feel better.',
        'The [astronauts] | [floated] inside the space station.', 'My best [friend] | [lives] next door.',
        'The [wind] | [blew] my hat into the pond.', 'The [museum] | [has] a giant whale skeleton.',
        'Our [teacher] | [read] us a mystery story.', 'The [children] at the picnic | [played] tag.',
        '[I] | [found] a shiny penny on the sidewalk.', 'The smallest [puppy] in the litter | [was hiding] under the porch.',
        'A [jar] of pickles | [sat] on the top shelf.', '[Mount Everest] | [is] the tallest mountain on Earth.',
        'The [chef] | [is stirring] a huge pot of soup.', 'The [owls] | [hunt] at night.',
        '[Kenji] | [built] a model rocket.', 'The busy [bees] | [buzzed] around the flowers.',
        'The [students] | [had finished] their test early.', 'The [pages] of this old book | [are] yellow.',
        'My [aunt] from Texas | [sent] me a birthday card.', 'A huge gray [elephant] | [sprayed] water with its trunk.',
        '[They] | [will visit] the aquarium on Friday.', 'The [boy] in the red jacket | [waved] at us.',
        'The [sun] | [rose] over the mountains.', 'Our [neighbors] | [have] a vegetable garden.',
        'The [players] on the other team | [shook] our hands.', '[Priya] | [can speak] three languages.',
        'The fluffy white [clouds] | [drifted] across the sky.', 'A [bag] of oranges | [costs] four dollars.',
        'The [baby] | [giggled] at the silly faces.', '[Mr. Lopez] | [drives] the school bus.',
        'The [firefighters] | [rescued] a cat from the tree.', 'The [pizza] | [was] still hot.',
        'Two [girls] from my class | [won] the spelling bee.', 'The [squirrel] | [is gathering] acorns for winter.',
        'My [dad] | [fixed] the leaky faucet.', 'The [river] | [flows] into the ocean.',
        'The [lights] in the gym | [flickered] during the storm.', 'A friendly [dolphin] | [swam] beside our boat.',
        '[Lena] | [has lost] her library card.', 'The [snow] | [covered] every car on our street.',
        'The [team] | [practices] every Tuesday.', '[He] | [was riding] his scooter to the park.',
        'The [cover] of the book | [shows] a dragon.', 'Our [class] | [is collecting] cans for the food drive.',
        'The tall [sunflowers] | [leaned] toward the sun.', '[Omar] | [will play] the piano at the concert.',
        'The [stars] | [twinkled] in the dark sky.', 'A [group] of students | [cleaned] the park.',
        'The [ice] on the pond | [cracked] loudly.', 'My [grandmother] | [knits] warm scarves.',
        'The [parade] | [marched] down Main Street.', '[Zoe] | [is] the fastest runner in our grade.',
        'The [doors] of the gym | [were] locked.', 'The excited [fans] | [waved] their flags.',
        'A [basket] of apples | [was sitting] on the porch.', 'The [ducklings] | [followed] their mother to the pond.',
    ];
    const BANK = RAW.map(r => {
        const [cs, cp] = r.split(' | ');
        const strip = s => s.replace(/[[\]]/g, '');
        return {
            cs: strip(cs), cp: strip(cp), ss: cs.match(/\[(.+?)\]/)[1], sp: cp.match(/\[(.+?)\]/)[1],
            s: strip(cs) + ' ' + strip(cp), ofTrap: /\] (of|in|on|from|with|at) /.test(cs),
        };
    });
    const noDot = s => s.replace(/\.$/, '');
    // A lone pronoun ("I.", "She.") makes a silly fragment, so those are left out when we cut off the predicate.
    // A lone name ("Maya.") is just as odd, so only subjects with describing words are cut off.
    const NP = BANK.filter(y => y.cs !== y.ss);
    // Cutting off the subject of "The owls hunt at night." leaves "Hunt at night." — a perfectly good COMMAND.
    // So predicates whose verb could also be a command (hunt, smell, have, read) never become "no subject" fragments.
    const NS = BANK.filter(y => !/^(hunt|smell|have|read)$/.test(y.sp));
    const poolFor = kind => (kind === 'noPred' ? NP : kind === 'noSubj' ? NS : BANK);

    // ── Fragments built from the bank ──
    // Which "unfinished thought" words sound natural with each kind of verb.
    const PAST = /ed$|^(flew|fell|sat|read|found|built|sent|rose|shook|won|swam|blew)$/;
    const subsFor = sp => (/^(was|were|is|are) \w+ing$/.test(sp) ? ['While', 'Because']
        : /^had /.test(sp) ? ['After', 'Because', 'Since']
        : PAST.test(sp) ? ['When', 'Because', 'After', 'Before', 'Since']
            : ['Because', 'Since']);
    const frag = (x, kind, rng) => {
        if (kind === 'noPred') return x.cs + '.';
        if (kind === 'noSubj') return LA.cap(x.cp);
        return rng.pick(subsFor(x.sp)) + ' ' + midCase(x.s);
    };
    const MISSING = ['a subject (who or what?)', 'a predicate (what happens?)', 'nothing is missing, but the thought is unfinished'];
    const fragWhy = (kind, f) => ({
        noSubj: `"${f}" tells what happened, but not <b>who or what</b> did it. It is missing a <b>subject</b>.`,
        noPred: `"${f}" names someone or something, but never tells what they <b>do or are</b>. It is missing a <b>predicate</b>.`,
        dep: `"${f}" has a subject and a verb, but it starts with <b>${f.split(' ')[0]}</b>, so it leaves us waiting: then what? The thought is <b>unfinished</b>.`,
    })[kind];

    // ── Compound subjects: [first, second, predicate for a plural subject, predicate for a singular subject].
    // Subjects are written as they appear in the middle of a sentence. ":s" singular, ":p" plural, ":i" the word I.
    const CSUB = [
        ['Maya:s', 'Ben:s', 'play soccer after school', 'plays soccer after school'], ['ants:p', 'moles:p', 'live underground', 'lives underground'],
        ['Grandma:s', 'Grandpa:s', 'grow tomatoes every summer', 'grows tomatoes every summer'], ['lions:p', 'tigers:p', 'hunt for their food', 'hunts for its food'],
        ['the cat:s', 'the dog:s', 'sleep by the fireplace', 'sleeps by the fireplace'], ['Carlos:s', 'his sister:s', 'ride the bus to school', 'rides the bus to school'],
        ['apples:p', 'pears:p', 'grow on trees', 'grows on trees'], ['my mom:s', 'my aunt:s', 'sing in a choir', 'sings in a choir'],
        ['owls:p', 'bats:p', 'fly at night', 'flies at night'], ['Priya:s', 'Mei:s', 'walk to school', 'walks to school'],
        ['the teacher:s', 'the principal:s', 'greet us at the door', 'greets us at the door'], ['whales:p', 'dolphins:p', 'live in the ocean', 'lives in the ocean'],
        ['pencils:p', 'erasers:p', 'are in the top drawer', 'is in the top drawer'], ['Omar:s', 'Jamal:s', 'are on the swim team', 'is on the swim team'],
        ['the library:s', 'the museum:s', 'close at five o’clock', 'closes at five o’clock'], ['frogs:p', 'toads:p', 'eat insects', 'eats insects'],
        ['Leo:s', 'Zoe:s', 'like math class', 'likes math class'], ['robins:p', 'blue jays:p', 'visit our bird feeder', 'visits our bird feeder'],
        ['Dad:s', 'Uncle Ray:s', 'cook dinner on Sundays', 'cooks dinner on Sundays'], ['Kenji:s', 'Hana:s', 'take piano lessons', 'takes piano lessons'],
        ['bees:p', 'butterflies:p', 'visit the flowers', 'visits the flowers'], ['the bus:s', 'the train:s', 'stop at this station', 'stops at this station'],
        ['Ava:s', 'her cousin:s', 'collect seashells', 'collects seashells'], ['spiders:p', 'scorpions:p', 'have eight legs', 'has eight legs'],
        ['Ms. Diaz:s', 'Mr. Kim:s', 'teach fourth grade', 'teaches fourth grade'], ['my brother:s', 'I:i', 'feed the cat', 'feeds the cat'],
        ['Sofia:s', 'I:i', 'ride bikes on Saturdays', 'rides bikes on Saturdays'], ['penguins:p', 'seals:p', 'swim in icy water', 'swims in icy water'],
        ['tomatoes:p', 'peppers:p', 'grow in our garden', 'grows in our garden'], ['Diego:s', 'Malik:s', 'were late for practice', 'was late for practice'],
        ['the moon:s', 'the stars:p', 'shine at night', 'shines at night'], ['my dad:s', 'I:i', 'are building a treehouse', 'is building a treehouse'],
    ].map(([a, b2, pl, sg]) => {
        const [s1, n1] = a.split(':'), [s2, n2] = b2.split(':');
        const verbFor = n => (n === 's' ? sg : n === 'i' ? (pl.startsWith('are ') ? 'am ' + pl.slice(4) : pl.startsWith('were ') ? 'was ' + pl.slice(5) : pl) : pl);
        return { s1, s2, n1, n2, pl, sg, one: `${LA.cap(s1)} ${verbFor(n1)}.`, two: `${LA.cap(s2)} ${verbFor(n2)}.`, both: `${LA.cap(s1)} and ${s2} ${pl}.`, swap: n2 === 'i' ? null : `${LA.cap(s2)} and ${s1} ${pl}.` };
    });
    // Compound predicates: [subject, first predicate, second predicate].
    const CPRED = [
        ['Grandma', 'knits scarves', 'bakes bread'], ['The puppy', 'barked at the mail carrier', 'chased its tail'], ['Maya', 'opened the box', 'found a kitten inside'],
        ['The players', 'stretched their legs', 'ran two laps'], ['Our class', 'visited the farm', 'fed the goats'], ['Dad', 'mowed the lawn', 'raked the leaves'],
        ['The frog', 'jumped off the log', 'splashed into the pond'], ['I', 'brushed my teeth', 'went to bed'], ['The chef', 'chopped the onions', 'stirred the soup'],
        ['Omar', 'grabbed his coat', 'ran out the door'], ['The wind', 'howled all night', 'rattled the windows'], ['We', 'sang songs', 'roasted marshmallows'],
        ['The baby', 'yawned', 'fell asleep'], ['Priya', 'read the directions', 'started the experiment'], ['The squirrel', 'found an acorn', 'buried it in the yard'],
        ['Carlos', 'dribbled the ball', 'scored a basket'], ['The students', 'cleaned their desks', 'packed their bags'], ['My sister', 'plays the violin', 'sings in the choir'],
        ['The cat', 'stretched', 'curled up in the sun'], ['Grandpa', 'fixed the fence', 'painted it white'], ['The robin', 'built a nest', 'laid three eggs'],
        ['Zoe', 'tripped on the rug', 'dropped her books'], ['They', 'packed a picnic', 'walked to the park'], ['The farmer', 'milks the cows', 'feeds the chickens'],
        ['Hana', 'drew a map', 'labeled the rivers'], ['The horse', 'galloped across the field', 'jumped over the fence'], ['Mom', 'turned on the radio', 'danced in the kitchen'],
        ['The astronaut', 'put on her helmet', 'climbed into the rocket'], ['Kenji', 'wrote a letter', 'mailed it to his grandmother'], ['The team', 'cheered loudly', 'hugged the coach'],
    ].map(([s, p1, p2]) => ({ s, p1, p2, one: `${s} ${p1}.`, two: `${s} ${p2}.`, both: `${s} ${p1} and ${p2}.` }));

    // ── Fragment + sentence pairs to join: [unfinished thought, sentence written as it appears mid-sentence].
    const JOIN = [
        ['After the game ended', 'we ate pizza'], ['Because it was raining', 'we played inside'], ['When the bell rang', 'the students lined up'],
        ['Before we left for school', 'Mom packed our lunches'], ['If you finish your chores', 'we can go to the park'], ['While Dad cooked dinner', 'I set the table'],
        ['Since the bridge was closed', 'the bus took a different road'], ['Until the rain stopped', 'we waited under the tree'], ['After the sun went down', 'the fireflies came out'],
        ['Because Maya practiced every day', 'she won the spelling bee'], ['When the puppy saw the ball', 'he ran across the yard'], ['As soon as the movie ended', 'everyone clapped'],
        ['If it snows tomorrow', 'school will be closed'], ['Before the race started', 'the runners stretched'], ['When Grandma visits', 'she brings us cookies'],
        ['Because the store was closed', 'we went home'], ['After Leo finished his homework', 'he played outside'], ['While we were at the beach', 'we found a starfish'],
        ['When the lights went out', 'the baby started to cry'], ['Because the soup was too hot', 'I waited a few minutes'], ['After the storm passed', 'a rainbow appeared'],
        ['When the alarm rang', 'Carlos jumped out of bed'], ['Until the teacher came back', 'the class read quietly'], ['If you water the seeds', 'they will sprout'],
        ['Because the bus was late', 'we missed the first bell'], ['When spring arrives', 'the birds build nests'], ['After we cleaned our room', 'Dad took us for ice cream'],
        ['While the kittens slept', 'their mother kept watch'], ['Before the guests arrived', 'we blew up the balloons'], ['Since Omar was sick', 'he stayed home from school'],
    ].map(([d, m]) => ({ d, m, joined: `${d}, ${m}.`, flipped: `${LA.cap(m)} ${lowerFirst(d)}.` }));

    const capWords = s => s.split(' ').filter((w, i) => i > 0 && /^[A-Z]/.test(w));

    // ── Topic tags: the sheet builder never puts two items built on the same sentence (or word) on one sheet. ──
    const sentKey = s => String(s).replace(/<[^>]+>/g, ' ').replace(/^\s*\d+ mistakes:/, '').replace(/\([^)]*\)/g, ' ')
        .toLowerCase().replace(/[^a-z ]+/g, '').split(/\s+/).filter(Boolean).sort().join(' ');
    const byQ = it => 's-' + sentKey(it.q);
    const byAns = it => 's-' + sentKey(it.ans.canon);
    const TOPIC = {
        'complete-subject': byQ, 'complete-predicate': byQ, 'subj-or-pred': byQ, 'simple-subject': byQ, 'simple-predicate': byQ,
        'fragment-or-sentence': byQ, 'which-sentence': byAns, 'compound-identify': byQ, 'join-fragment': byAns, 'combine': byAns,
        'correct-sentence': byAns,
    };
    const withTopics = L => {
        for (const g of L.practice) {
            const f = TOPIC[g.id];
            if (!f) continue;
            const gen = g.gen;
            g.gen = rng => { const it = gen(rng); it.topic = f(it); return it; };
        }
        return L;
    };

    LA.register(withTopics({
        course: 'grammar',
        id: 2,
        goals: [
            'Find the <b>subject</b> (who or what) and the <b>predicate</b> (what it does or is) of a sentence.',
            'Tell the <b>complete</b> subject and predicate from the <b>simple</b> subject and predicate.',
            'Spot the three kinds of <b>fragments</b> and fix each one.',
            'Join sentences with <b>compound subjects</b> and <b>compound predicates</b>.',
        ],
        reminder: 'Subject = who or what the sentence is about. Predicate = what the subject does or is. A fragment is missing one of them, or is an unfinished thought (Because…, When…). Fix it by adding the missing part or joining it to a sentence.',
        tutorial: [
            {
                h: 'Every sentence has two parts',
                html: `<p>Think of a sentence as a train with two cars. The first car carries the <b>subject</b>; the second carries the
                    <b>predicate</b>. Without both cars, the train can't go!</p>
                    <div class="la-rule"><span class="hl1">The tiny brown puppy</span> <span class="hl2">chewed my favorite shoe.</span></div>
                    <table><tr><th>Part</th><th>Question to ask</th><th>In the example</th></tr>
                    <tr><td><span class="hl1">Subject</span></td><td><b>Who</b> or <b>what</b> is the sentence about?</td><td>the tiny brown puppy</td></tr>
                    <tr><td><span class="hl2">Predicate</span></td><td>What does the subject <b>do</b> or <b>is</b>?</td><td>chewed my favorite shoe</td></tr></table>
                    <p>More examples:</p>
                    <ul><li><span class="hl1">Owls</span> <span class="hl2">hunt at night.</span></li>
                    <li><span class="hl1">My best friend</span> <span class="hl2">lives next door.</span></li>
                    <li><span class="hl1">The pizza</span> <span class="hl2">was still hot.</span> (The predicate can tell what the subject <i>is</i>.)</li></ul>
                    <div class="la-tip"><b>Quick split:</b> find the verb (the action word or <i>is/are/was</i>). Usually everything before it is the
                    subject, and the verb and everything after it is the predicate.</div>`,
            },
            {
                h: 'Complete subject and simple subject',
                html: `<p>The <b>complete subject</b> is <i>all</i> the words that tell who or what. The <b>simple subject</b> is the <b>one main word</b>
                    (a noun or a pronoun) inside it.</p>
                    <table><tr><th>Sentence</th><th>Complete subject</th><th>Simple subject</th></tr>
                    <tr><td>The old wooden bridge creaked.</td><td>The old wooden bridge</td><td><b>bridge</b></td></tr>
                    <tr><td>My older cousins from Ohio will arrive tonight.</td><td>My older cousins from Ohio</td><td><b>cousins</b></td></tr>
                    <tr><td>Maya painted a picture.</td><td>Maya</td><td><b>Maya</b> (the same!)</td></tr>
                    <tr><td>Dr. Patel checked my ears.</td><td>Dr. Patel</td><td><b>Dr. Patel</b> (a whole name counts as one)</td></tr></table>
                    <div class="la-tip"><b>Trick:</b> cross out the describing words (<i>the, old, wooden, my, three</i>) and any group that starts with
                    <i>of, in, on, from, with</i>. The word left standing is the simple subject.</div>
                    <div class="la-warn"><b>Common mistake:</b> In <i>A flock of geese flew over the lake</i>, the simple subject is <b>flock</b>, not
                    <i>geese</i>. The geese are inside the "of" group. What flew? One flock. Same for <i>A box of crayons fell</i> → <b>box</b>.</div>`,
            },
            {
                h: 'Complete predicate and simple predicate',
                html: `<p>The <b>complete predicate</b> is the verb and all the words that go with it. The <b>simple predicate</b> is just the
                    <b>verb</b> — including any <b>helping verbs</b> in front of it.</p>
                    <table><tr><th>Sentence</th><th>Complete predicate</th><th>Simple predicate</th></tr>
                    <tr><td>The puppy chewed my favorite shoe.</td><td>chewed my favorite shoe</td><td><b>chewed</b></td></tr>
                    <tr><td>My little brother is learning to tie his shoes.</td><td>is learning to tie his shoes</td><td><b>is learning</b></td></tr>
                    <tr><td>Carlos will bring the snacks tomorrow.</td><td>will bring the snacks tomorrow</td><td><b>will bring</b></td></tr>
                    <tr><td>The pages of this old book are yellow.</td><td>are yellow</td><td><b>are</b></td></tr></table>
                    <div class="la-chips"><span>is</span><span>are</span><span>was</span><span>were</span><span>has</span><span>have</span><span>had</span><span>will</span><span>can</span></div>
                    <p>These <b>helping verbs</b> team up with the main verb. When you write the simple predicate, keep the team together:
                    <i>has read</i>, <i>was hiding</i>, <i>can speak</i>.</p>`,
            },
            {
                h: 'Fragments: three ways a sentence can break',
                html: `<p>A <b>fragment</b> is a piece of a sentence. It may start with a capital and end with a period, but it is <b>not a complete
                    thought</b>.</p>
                    <table><tr><th>Kind of fragment</th><th>Example</th><th>What we wonder</th></tr>
                    <tr><td>1. No subject</td><td>Ran all the way home.</td><td><b>Who</b> ran?</td></tr>
                    <tr><td>2. No predicate</td><td>The big yellow bus.</td><td>What <b>about</b> the bus?</td></tr>
                    <tr><td>3. Unfinished thought</td><td>Because it was raining.</td><td>Because it was raining… <b>then what?</b></td></tr></table>
                    <p>Kind 3 is the sneakiest. <i>Because it was raining</i> has a subject (<i>it</i>) and a verb (<i>was raining</i>), but the word
                    <b>because</b> makes us wait for more. Watch out for groups of words that begin with:</p>
                    <div class="la-chips"><span>because</span><span>when</span><span>after</span><span>before</span><span>if</span><span>while</span><span>since</span><span>until</span></div>
                    <div class="la-key"><b>The "I know that…" test:</b> put <i>I know that</i> in front. "I know that the bus stopped." makes sense → sentence.
                    "I know that ran all the way home." or "I know that when the bell rang." sounds wrong → fragment.</div>`,
            },
            {
                h: 'Fixing fragments',
                html: `<p>Each kind of fragment has its own fix.</p>
                    <table><tr><th>Fragment</th><th>Fix</th><th>Fixed sentence</th></tr>
                    <tr><td>Ran all the way home.</td><td>Add a <b>subject</b>.</td><td><span class="hl1">Maya</span> ran all the way home.</td></tr>
                    <tr><td>The big yellow bus.</td><td>Add a <b>predicate</b>.</td><td>The big yellow bus <span class="hl2">stopped at the corner</span>.</td></tr>
                    <tr><td>After the game ended. We ate pizza.</td><td><b>Join</b> it to the sentence next to it.</td><td>After the game ended<b>,</b> we ate pizza.</td></tr></table>
                    <div class="la-rule">When the unfinished part comes first, put a comma after it: <i>Because it was raining<b>,</b> we played inside.</i>
                    When it comes last, no comma is needed: <i>We played inside because it was raining.</i></div>
                    <div class="la-warn"><b>Watch out when you answer questions.</b> "Why were you late?" → ❌ <i>Because the bus broke down.</i>
                    ✅ <i>I was late because the bus broke down.</i> In writing, answer in a complete sentence.</div>`,
            },
            {
                h: 'Compound subjects and compound predicates',
                html: `<p><b>Compound</b> means "made of two or more parts." You can join two short sentences that repeat words.</p>
                    <div class="la-cols"><div><h4>Compound subject</h4><p>Two subjects, one predicate:</p>
                    <p>Ants live underground. Moles live underground.<br>→ <span class="hl1">Ants and moles</span> live underground.</p></div>
                    <div><h4>Compound predicate</h4><p>One subject, two predicates:</p>
                    <p>Grandma knits scarves. Grandma bakes bread.<br>→ Grandma <span class="hl2">knits scarves and bakes bread</span>.</p></div></div>
                    <div class="la-warn"><b>The verb may change!</b> Two singular subjects joined by <i>and</i> make a plural subject:
                    <i>Maya plays soccer. Ben plays soccer.</i> → <i>Maya and Ben <b>play</b> soccer.</i> (not <i>plays</i>)</div>
                    <ul><li>Name yourself <b>last</b>: <i>My brother and I feed the cat.</i></li>
                    <li>No comma before <i>and</i> in a compound predicate: ❌ <i>Dad mowed the lawn, and raked the leaves.</i></li></ul>`,
            },
            {
                h: 'Putting it together: the sentence check',
                html: `<p>When you proofread, check every sentence:</p>
                    <ol><li><b>Who or what?</b> Find the subject. Can you point to the simple subject?</li>
                    <li><b>Does or is what?</b> Find the predicate and its verb.</li>
                    <li><b>Is the thought finished?</b> If it starts with <i>because, when, after, if…</i>, is there more?</li>
                    <li><b>Any repeats?</b> Could two sentences share a subject or a predicate?</li></ol>
                    <div class="la-model">Leo grabbed his coat. Ran to the bus stop. Because he was late. The bus waited for him. The driver waited for him.
                    <br><br><b>Fixed:</b> Leo grabbed his coat and ran to the bus stop because he was late. The bus and the driver waited for him.</div>`,
            },
        ],
        summary: [
            { topic: 'Subject', points: ['Who or what the sentence is about', 'Complete = all the words; simple = the main noun or pronoun', 'Not inside "of…": a flock of geese → flock'] },
            { topic: 'Predicate', points: ['What the subject does or is', 'Simple predicate = the verb + helping verbs (will arrive)'] },
            { topic: 'Fragments', points: ['No subject → add who', 'No predicate → add what happens', 'Because/When… → join to a sentence (comma if it comes first)'] },
            { topic: 'Compound', points: ['Ants and moles live…', 'Grandma knits and bakes…', 'Maya and Ben play (not plays)'] },
        ],
        examples: [
            {
                title: 'Split the sentence', q: 'Find the complete subject and the complete predicate: <i>The hungry bears searched for berries in the woods.</i>',
                steps: ['Find the verb: <b>searched</b>.', 'Who searched? <span class="hl1">The hungry bears</span> — that is the complete subject.', 'What did they do? <span class="hl2">searched for berries in the woods</span> — that is the complete predicate.'],
                answer: '<span class="hl1">The hungry bears</span> | <span class="hl2">searched for berries in the woods.</span>',
            },
            {
                title: 'The simple subject', q: 'What is the simple subject? <i>A flock of geese flew over the lake.</i>',
                steps: ['Complete subject: <i>A flock of geese</i>.', 'Cross out the describing word <i>A</i> and the "of" group <i>of geese</i>.', 'The word left is <b>flock</b>. What flew? The flock.'],
                answer: '<b>flock</b>',
            },
            {
                title: 'The simple predicate', q: 'What is the simple predicate? <i>My little brother is learning to tie his shoes.</i>',
                steps: ['The main verb is <i>learning</i>.', 'It has a helping verb in front: <i>is</i>.', 'Keep the team together.'],
                answer: '<b>is learning</b>',
            },
            {
                title: 'What is missing?', q: 'Is this a sentence? <i>Jumped into the pool.</i>',
                steps: ['Ask "who or what?" — Who jumped? We don’t know.', 'It has a predicate but no subject, so it is a fragment.', 'Fix it by adding a subject: <i>The twins jumped into the pool.</i>'],
                answer: 'A <b>fragment</b> (no subject). <i>The twins jumped into the pool.</i>',
            },
            {
                title: 'Join an unfinished thought', q: 'Fix the fragment by joining: <i>Because it was raining. We played inside.</i>',
                steps: ['<i>Because it was raining</i> is an unfinished thought — then what?', 'The next sentence finishes it: <i>we played inside</i>.', 'Join them. The because-part comes first, so put a comma after it and lowercase <i>we</i>.'],
                answer: '<b>Because it was raining, we played inside.</b> (or <i>We played inside because it was raining.</i>)',
            },
            {
                title: 'Compound subject', q: 'Combine with <b>and</b>: <i>Maya plays soccer after school. Ben plays soccer after school.</i>',
                steps: ['The predicates are the same; only the subjects are different.', 'Join the subjects: <i>Maya and Ben</i>.', 'Two people = plural, so the verb changes: <i>plays</i> → <b>play</b>.'],
                answer: '<b>Maya and Ben play soccer after school.</b>',
            },
            {
                title: 'Compound predicate', q: 'Combine with <b>and</b>: <i>Dad mowed the lawn. Dad raked the leaves.</i>',
                steps: ['The subject <i>Dad</i> is the same in both.', 'Keep it once, and join the two predicates with <i>and</i>.', 'No comma before <i>and</i> — there is only one subject.'],
                answer: '<b>Dad mowed the lawn and raked the leaves.</b>',
            },
        ],
        practice: [
            {
                id: 'complete-subject', name: 'Find the complete subject', level: 1,
                directions: 'Circle the complete subject of each sentence (all the words that tell who or what).',
                gen(rng) {
                    const x = rng.pick(BANK);
                    const wrong = [noDot(x.cp), x.cs + ' ' + x.sp];
                    if (x.ss !== x.cs) wrong.push(x.ss);
                    return {
                        q: `<i>${x.s}</i>`, ans: LA.mc(rng, x.cs, wrong),
                        hint: `Find the verb (${x.sp.split(' ').length > 1 ? 'it has a helper' : 'the action or being word'}). Who or what is doing it? Take all of those words.`,
                        sol: `The verb is <i>${x.sp}</i>. Who or what ${x.sp}? <b>${x.cs}</b> — every word before the verb belongs to the complete subject.`,
                    };
                },
            },
            {
                id: 'complete-predicate', name: 'Find the complete predicate', level: 1,
                directions: 'Circle the complete predicate of each sentence (the verb and all the words that go with it).',
                gen(rng) {
                    const x = rng.pick(BANK);
                    const wrong = [x.cs, x.cs + ' ' + x.sp];
                    if (x.sp !== noDot(x.cp)) wrong.push(x.sp);
                    return {
                        q: `<i>${x.s}</i>`, ans: LA.mc(rng, noDot(x.cp), wrong),
                        hint: 'Find the verb. The complete predicate starts with the verb (and any helping verb) and runs to the end.',
                        sol: `What does the subject do or is? <b>${noDot(x.cp)}</b> — the verb <i>${x.sp}</i> and every word after it.`,
                    };
                },
            },
            {
                id: 'subj-or-pred', name: 'Subject or predicate?', level: 1,
                directions: 'Is the underlined part the subject or the predicate? Circle one.',
                gen(rng) {
                    const x = rng.pick(BANK);
                    const subj = rng.bool();
                    const q = subj ? `<i><u>${x.cs}</u> ${x.cp}</i>` : `<i>${x.cs} <u>${noDot(x.cp)}</u>.</i>`;
                    return {
                        q, ans: LA.choice2(subj ? 'subject' : 'predicate', ['subject', 'predicate']),
                        hint: 'Does the underlined part tell WHO or WHAT, or does it tell what someone DOES or IS?',
                        sol: subj ? `<i>${x.cs}</i> tells who or what the sentence is about, so it is the <b>subject</b>.` : `<i>${noDot(x.cp)}</i> tells what the subject does or is (the verb is <i>${x.sp}</i>), so it is the <b>predicate</b>.`,
                    };
                },
            },
            {
                id: 'simple-subject', name: 'Write the simple subject', level: 2,
                directions: 'Write the simple subject of each sentence (the one main word that tells who or what).',
                gen(rng) {
                    const x = rng.pick(rng.bool(0.35) ? BANK.filter(y => y.ofTrap) : BANK);
                    const trap = x.cs.match(/\] (of|in|on|from|with|at) /) || x.cs.match(new RegExp(x.ss + ' (of|in|on|from|with|at) '));
                    return {
                        q: `<i>${x.s}</i>`, ans: LA.text(x.ss, /^(Dr|Mr|Ms|Mrs)\. /.test(x.ss) ? [x.ss, x.ss.split(' ')[1]] : [x.ss]),
                        hint: x.cs === x.ss ? 'Who or what is the sentence about?' : 'Find the complete subject first. Cross out describing words and any group that starts with of, in, on, from, or with.',
                        sol: x.cs === x.ss ? `The subject <b>${x.ss}</b> is just ${x.ss.includes(' ') ? 'one name' : 'one word'}, so the complete subject and the simple subject are the same.`
                            : `Complete subject: <i>${x.cs}</i>. The main word is <b>${x.ss}</b>.${trap ? ` The words after <i>${trap[1]}</i> only describe it.` : ''}`,
                    };
                },
            },
            {
                id: 'simple-predicate', name: 'Write the simple predicate', level: 2,
                directions: 'Write the simple predicate of each sentence (the verb, with any helping verbs).',
                gen(rng) {
                    const x = rng.pick(rng.bool(0.4) ? BANK.filter(y => y.sp.includes(' ')) : BANK);
                    return {
                        q: `<i>${x.s}</i>`, ans: LA.text(x.sp),
                        hint: 'What does the subject do or is? Look for a helping verb (is, are, was, has, will, can) right before the main verb.',
                        sol: x.sp.includes(' ') ? `The main verb has a helping verb in front of it. Keep them together: <b>${x.sp}</b>.` : `The verb is <b>${x.sp}</b>. ${/^(is|are|was|were|has|have)$/.test(x.sp) ? 'Here it is the only verb, so it is the simple predicate.' : 'It tells what the subject did or does.'}`,
                    };
                },
            },
            {
                id: 'fragment-or-sentence', name: 'Sentence or fragment?', level: 2,
                directions: 'Is each group of words a complete sentence or a fragment? Circle one.',
                gen(rng) {
                    if (rng.bool(0.45)) {
                        const x = rng.pick(BANK);
                        return {
                            q: `<i>${x.s}</i>`, ans: LA.choice2('sentence', ['sentence', 'fragment']),
                            hint: 'Does it tell who or what, AND what happens? Is the thought finished?',
                            sol: `It has a subject (<i>${x.cs}</i>) and a predicate (<i>${noDot(x.cp)}</i>), and the thought is complete.`,
                        };
                    }
                    const kind = rng.pick(['noSubj', 'noPred', 'dep']);
                    const f = frag(rng.pick(poolFor(kind)), kind, rng);
                    return {
                        q: `<i>${f}</i>`, ans: LA.choice2('fragment', ['sentence', 'fragment']),
                        hint: 'Does it tell who or what, AND what happens? Is the thought finished?', sol: fragWhy(kind, f),
                    };
                },
            },
            {
                id: 'whats-missing', name: 'What does the fragment need?', level: 2,
                directions: 'Each group of words is a fragment. Circle what is wrong with it.',
                gen(rng) {
                    const kind = rng.pick(['noSubj', 'noPred', 'dep']);
                    const f = frag(rng.pick(poolFor(kind)), kind, rng);
                    return {
                        q: `<i>${f}</i>`, ans: LA.mc(null, MISSING[['noSubj', 'noPred', 'dep'].indexOf(kind)], MISSING, { keepOrder: true }),
                        hint: 'Ask "Who or what?" and "What happens?" If both are there, look at the first word.',
                        sol: fragWhy(kind, f),
                    };
                },
            },
            {
                id: 'which-sentence', name: 'Which one is a sentence?', level: 2,
                directions: 'Circle the group of words that is a complete sentence.',
                gen(rng) {
                    const x = rng.pick(NP.filter(y => NS.includes(y)));
                    return {
                        q: 'Which group of words is a complete sentence?',
                        ans: LA.mc(rng, x.s, [frag(x, 'noSubj', rng), frag(x, 'noPred', rng), frag(x, 'dep', rng)]),
                        hint: 'Each wrong choice is missing something. Check each one for who/what, what happens, and a finished thought.',
                        sol: `It has a subject (<i>${x.cs}</i>) and a predicate (<i>${noDot(x.cp)}</i>) and is a finished thought. The others are fragments: one has no subject, one has no predicate, and one starts with a word that leaves the thought unfinished.`,
                    };
                },
            },
            {
                id: 'compound-identify', name: 'Compound subject or predicate?', level: 2,
                directions: 'Does the sentence have a compound subject, a compound predicate, or neither? Circle one.',
                gen(rng) {
                    const opts = ['compound subject', 'compound predicate', 'neither'];
                    const k = rng.pick([0, 1, 2]);
                    if (k === 0) {
                        const x = rng.pick(CSUB);
                        return { q: `<i>${x.both}</i>`, ans: LA.mc(null, opts[0], opts, { keepOrder: true }), hint: 'Look before the verb: how many subjects? Look after it: how many verbs?', sol: `Two subjects (<i>${LA.cap(x.s1)}</i> and <i>${x.s2}</i>) share one predicate, so it is a <b>compound subject</b>.` };
                    }
                    if (k === 1) {
                        const x = rng.pick(CPRED);
                        return { q: `<i>${x.both}</i>`, ans: LA.mc(null, opts[1], opts, { keepOrder: true }), hint: 'Look before the verb: how many subjects? Look after it: how many verbs?', sol: `One subject (<i>${x.s}</i>) does two things (<i>${x.p1.split(' ')[0]}</i> and <i>${x.p2.split(' ')[0]}</i>), so it is a <b>compound predicate</b>.` };
                    }
                    const x = rng.pick(BANK);
                    return { q: `<i>${x.s}</i>`, ans: LA.mc(null, opts[2], opts, { keepOrder: true }), hint: 'Look before the verb: how many subjects? Look after it: how many verbs?', sol: `There is one simple subject (<i>${x.ss}</i>) and one verb (<i>${x.sp}</i>), so it is <b>neither</b>.${/ and /.test(x.cp) ? ' (The word <i>and</i> joins two things, not two verbs.)' : ''}` };
                },
            },
            {
                id: 'join-fragment', name: 'Join the fragment', level: 3,
                directions: 'Fix each fragment by joining it to the sentence next to it. Write the new sentence.',
                gen(rng) {
                    const x = rng.pick(JOIN);
                    const first = rng.bool(0.6);
                    const shown = first ? `${x.d}. ${LA.cap(x.m)}.` : `${LA.cap(x.m)}. ${x.d}.`;
                    return {
                        q: `<i>${shown}</i>`,
                        ans: LA.rewrite(first ? x.joined : x.flipped, [x.joined, x.flipped]),
                        hint: `Which part is the unfinished thought? Join it to the sentence. If it comes first, put a comma after it.`,
                        sol: `<i>${x.d}</i> is an unfinished thought. Join it: <b>${x.joined}</b> (comma after the first part) or <b>${x.flipped}</b> (no comma needed).`,
                    };
                },
            },
            {
                id: 'combine', name: 'Combine the sentences', level: 3,
                directions: 'Combine the two sentences into one using "and." Write the new sentence.',
                gen(rng) {
                    if (rng.bool()) {
                        const x = rng.pick(CSUB);
                        const changed = x.n1 === 's' && x.n2 !== 'p' && x.pl !== x.sg;
                        return {
                            q: `<i>${x.one} ${x.two}</i>`,
                            ans: LA.rewrite(x.both, x.swap ? [x.both, x.swap] : [x.both]),
                            hint: 'The predicates are the same. Join the two subjects with "and." Does the verb need to change for two subjects?',
                            sol: `Join the subjects: <b>${x.both}</b>${changed ? ' Two subjects make a plural, so the verb changes to match.' : ''}${x.n2 === 'i' ? ' Name yourself last.' : ''}`,
                        };
                    }
                    const x = rng.pick(CPRED);
                    return {
                        q: `<i>${x.one} ${x.two}</i>`, ans: LA.rewrite(x.both),
                        hint: 'The subject is the same. Write it once, then join the two predicates with "and." Do not use a comma.',
                        sol: `Keep <i>${x.s}</i> once and join the predicates: <b>${x.both}</b>`,
                    };
                },
            },
            {
                id: 'complete-fragment', name: 'Finish the fragment', level: 3,
                directions: 'Add the missing part to make a complete sentence. Write the whole sentence.',
                gen(rng) {
                    const noSubj = rng.bool();
                    const x = rng.pick(noSubj ? NS : NP);
                    return {
                        q: noSubj ? `Add a <b>subject</b>: <i>${LA.cap(x.cp)}</i>` : `Add a <b>predicate</b>: <i>${x.cs}.</i>`,
                        ans: LA.open(`<b>${x.s}</b>`, noSubj
                            ? ['It begins with a subject that tells who or what.', 'The predicate from the fragment is still there.', 'It starts with a capital letter and ends with a period.', 'It makes sense.']
                            : ['It still begins with the subject from the fragment.', 'It has a verb that tells what the subject does or is.', 'It ends with a period.', 'It makes sense.'], { lines: 2 }),
                        hint: noSubj ? 'Ask: WHO or WHAT did this?' : 'Ask: what does this subject DO, or what IS it?',
                        sol: 'Many answers are correct. Compare with the sample: one complete sentence with a subject and a predicate.',
                    };
                },
            },
            {
                id: 'correct-sentence', name: 'Correct the sentence', level: 3,
                directions: 'Each sentence has the number of mistakes shown (capitals, end marks, commas, or verbs). Rewrite it correctly.',
                gen(rng) {
                    const fixes = [];
                    const lowerAll = s => s.split(' ').map((w, i) => {
                        if (i === 0) { fixes.push(`<b>${w.replace(/,$/, '')}</b> (first word)`); return lowerFirst(w); }
                        if (/^[A-Z]/.test(w)) { fixes.push(`<b>${w.replace(/[,.]$/, '')}</b> (${w === 'I' ? 'the word I' : /days?$/.test(w) ? 'a day of the week' : 'a name'})`); return lowerFirst(w); }
                        return w;
                    }).join(' ');
                    if (rng.bool()) {
                        const x = rng.pick(CSUB.filter(y => y.pl !== y.sg));
                        const bad = lowerAll(noDot(x.both).replace(' ' + x.pl, ' ' + x.sg));
                        fixes.push(`<b>${x.pl.split(' ')[0]}</b>, not <i>${x.sg.split(' ')[0]}</i> (two subjects joined by and need a plural verb)`, 'a period at the end');
                        return {
                            q: `<b>${fixes.length} mistakes:</b> <i>${bad}</i>`, ans: LA.rewrite(x.both),
                            hint: 'Check capitals (first word, names, I), the verb for a compound subject, and the end mark.',
                            sol: `Fixes: ${fixes.join('; ')}.`,
                        };
                    }
                    const x = rng.pick(JOIN);
                    const bad = lowerAll(`${x.d} ${x.m}`);
                    fixes.push(`a <b>comma</b> after <i>${x.d.split(' ').slice(-1)[0]}</i> (the unfinished part comes first)`, 'a period at the end');
                    return {
                        q: `<b>${fixes.length} mistakes:</b> <i>${bad}</i>`, ans: LA.rewrite(x.joined),
                        hint: 'Check capitals (first word, names, I), find where the unfinished part ends, and add the end mark.',
                        sol: `Fixes: ${fixes.join('; ')}.`,
                    };
                },
            },
        ],
        assignment: [
            ['complete-subject', 4], ['complete-predicate', 4], ['subj-or-pred', 4],
            ['simple-subject', 4], ['simple-predicate', 4], ['fragment-or-sentence', 5], ['whats-missing', 3], ['which-sentence', 3], ['compound-identify', 3],
            ['join-fragment', 3], ['combine', 4], ['complete-fragment', 2], ['correct-sentence', 3],
        ],
    }));
})();
