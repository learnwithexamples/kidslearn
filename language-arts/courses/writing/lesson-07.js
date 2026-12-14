/* Writing · Step 7 · The Writing Process & Editing Marks. */
(function () {
    'use strict';

    // ── Proofreading engine: correct sentences with {Proper} nouns marked; errors are injected by rule,
    //    so the answer (the original sentence) is always exactly right. ──
    const SPELL = {
        because: 'becuase', friend: 'freind', friends: 'freinds', said: 'sed', again: 'agian', until: 'untill', different: 'diffrent',
        finally: 'finaly', beautiful: 'beautifull', believe: 'beleive', which: 'wich', tomorrow: 'tommorow', surprise: 'suprise',
        library: 'libary', everyone: 'evryone', favorite: 'favrite', family: 'famly', through: 'throgh', thought: 'thot',
        caught: 'cought', brought: 'brougt', laughed: 'laffed', tried: 'tryed', stopped: 'stoped', swimming: 'swiming',
        getting: 'geting', coming: 'comming', writing: 'writting', piece: 'peice', little: 'littel', people: 'peeple',
        animals: 'animuls', enough: 'enuf', around: 'arownd', outside: 'outsid', school: 'skool', teacher: 'teecher',
        already: 'allready', sometimes: 'somtimes', birthday: 'birthdey', would: 'woud', could: 'coud', should: 'shuold',
        first: 'frist', every: 'evry', really: 'realy', want: 'whant', many: 'meny', answer: 'anser', yesterday: 'yesturday',
        science: 'sience', remember: 'rember', carried: 'carryed', decided: 'desided', busy: 'bizzy', together: 'togather',
        tired: 'tierd', listened: 'lisened', ocean: 'oshun', special: 'speshul', breakfast: 'brekfast', vegetables: 'vegtables',
        scared: 'scaired', heard: 'heared', knew: 'knue', piano: 'pianno', morning: 'mornning', house: 'hous', across: 'accross',
        watched: 'wached', climbed: 'climed', planted: 'plantted', hurried: 'hurryed', tomatoes: 'tomatos', pumpkin: 'pumkin',
    };
    const USAGE = { their: 'there', there: 'their', too: 'to', two: 'too', to: 'too', your: "you're", than: 'then', then: 'than' };
    const APOS = new Set(["can't", "don't", "didn't", "isn't", "wasn't", "doesn't", "couldn't", "wouldn't", "haven't", "I'm", "they're", "you're", "that's", "there's", "what's", "she's", "aren't", "weren't"]);
    const CAT = { capStart: 'Capitals', capProper: 'Capitals', capI: 'Capitals', usage: 'Usage', end: 'Punctuation', apos: 'Punctuation', spell: 'Spelling' };

    const S = [
        'On {Saturday}, {Maya} and I rode our bikes to the library.',
        "My friend {Leo} can't swim yet, but he is learning.",
        'We went inside because it was too hot to play outside.',
        '{Grandma} baked two pies for our family picnic.',
        'I think their puppy is the cutest one on our street.',
        'Our teacher brought a snake to school on {Friday}.',
        '{Jamal} laughed when the parrot said hello to him.',
        'Do you want to come to my birthday party?',
        'The people in the line were getting tired of waiting.',
        'I already finished my homework, so I can play outside.',
        '{Aunt} {Rosa} lives in {Chicago} near a beautiful lake.',
        'We tried to catch the frog, but it was too fast for us.',
        'My little brother is afraid of the dark.',
        'Every morning, {Kenji} feeds the fish before school.',
        'There are twelve ducks swimming in the pond.',
        'The library will be closed on {Monday} for a holiday.',
        '{Sofia} and her family went camping in {Yellowstone} last summer.',
        "I couldn't believe how many stars we saw that night.",
        'Is your sister coming to the game tomorrow?',
        'My favorite animals at the zoo are the penguins.',
        'After lunch, we walked through the garden to see the roses.',
        '{Omar} said that the spelling test would be easy.',
        'Did you remember to bring your science book?',
        'I saved the last piece of pizza for my sister.',
        'Our class planted a garden behind the school in {April}.',
        '{Ava} is taller than her older brother.',
        'We waited until the rain stopped, and then we raced outside.',
        "I'm going to visit my cousins in {Texas} next week.",
        'The bus driver stopped to let a family of ducks cross the road.',
        "My dad doesn't like spicy food, but I love it.",
        'Everyone cheered when {Lily} scored the first goal.',
        'We could hear the thunder from inside the house.',
        '{Ben} thought the movie was really funny.',
        'Sometimes I read under the covers with a flashlight.',
        "They're building a new playground at {Lincoln} {Park}.",
        'Mom says we should eat more vegetables.',
        'The answer to the riddle was a surprise to everyone.',
        'Grandpa caught a fish that was as long as my arm.',
        'When the bell rang, the students lined up at the door.',
        "{Mia} wasn't scared of the big waves at the beach.",
        'I want to learn how to play the piano.',
        'Our neighbor has two dogs and a cat named {Pickles}.',
        'The kids carried the heavy boxes to the car.',
        'What time does the movie start?',
        'We decided to make a card for our teacher.',
        '{Carlos} brought his new kite to the park on {Sunday}.',
        'I knew the answer, but I was too shy to raise my hand.',
        'There was enough snow to build a snowman.',
        'My best friend and I like to draw comic books together.',
        'The baby finally fell asleep after her bath.',
        "That's the biggest pumpkin I have ever seen!",
        '{Hannah} is writing a story about a dragon.',
        'We stopped at a little cafe for breakfast.',
        'Have you ever been to the ocean?',
        'Our family goes to the lake every summer.',
        "I wasn't sure which path would lead us home.",
        'The puppy ran around the yard with my sock in its mouth.',
        'Yesterday, our class went on a field trip to the museum.',
        '{Noah} and {Eli} are going swimming after school.',
        'I heard a strange noise outside my window last night.',
        'My sister is better at chess than I am.',
        'It was a special day because my uncle came home.',
        '{Priya} could see the mountains from her bedroom window.',
        'Please put your lunch box on the shelf.',
        "We didn't have enough chairs, so we sat on the floor.",
        'An owl was sitting on the fence when we got home.',
        'I wish we could stay at the beach forever.',
        'Do you know where my blue jacket is?',
        'The busy bees buzzed around the flowers in the garden.',
        '{Zoe} listened to the rain on the roof all night.',
        '{Grandpa} climbed to the top of the hill with us.',
        'We watched the sun go down across the water.',
        "Isn't it time for recess yet?",
        '{Malik} hurried to the bus stop with his backpack.',
        'Our team practices soccer every {Tuesday} and {Thursday}.',
        'I planted tomatoes and peppers in the backyard.',
    ];

    const plain = s => s.replace(/[{}]/g, '');
    function toks(raw) {
        return raw.split(' ').map(t => {
            const m = t.match(/^(.*?)([.,!?;:]*)$/);
            return { core: m[1], suf: m[2] };
        });
    }
    /** Every place an error could be injected into the sentence. */
    function spots(raw) {
        const T = toks(raw), out = [];
        T.forEach((t, i) => {
            const p = plain(t.core);
            if (i === 0 && /^\{?[A-Z]/.test(t.core)) out.push({ k: 'capStart', i });
            if (i > 0 && /^\{/.test(t.core)) out.push({ k: 'capProper', i });
            if (i > 0 && /^I($|')/.test(p)) out.push({ k: 'capI', i });
            if (i > 0 && SPELL[p]) out.push({ k: 'spell', i });
            if (APOS.has(p) || APOS.has(p.toLowerCase()) || /^\{[A-Z][a-z]+\}'s$/.test(t.core)) out.push({ k: 'apos', i });
            if (i > 0 && (USAGE[p] || p === 'a' || p === 'an')) out.push({ k: 'usage', i });
        });
        const last = T.length - 1;
        if (/^[.?]$/.test(T[last].suf)) out.push({ k: 'end', i: last, end: true });
        return out;
    }
    const lowerFirst = core => core.replace(/^(\{?)([A-Z])/, (m, b, c) => b + c.toLowerCase());
    function applyErr(t, e) {
        const p = plain(t.core);
        switch (e.k) {
            case 'capStart': case 'capProper': case 'capI': t.core = lowerFirst(t.core); break;
            case 'spell': t.core = SPELL[p]; break;
            case 'apos': t.core = t.core.replace("'", ''); break;
            case 'usage': t.core = p === 'a' ? 'an' : p === 'an' ? 'a' : USAGE[p]; break;
            case 'end': t.suf = t.suf === '?' ? '.' : ''; break;
        }
    }
    function describe(raw, e) {
        const T = toks(raw), p = plain(T[e.i].core);
        switch (e.k) {
            case 'capStart': return `A sentence starts with a capital: <b>${p}</b>.`;
            case 'capProper': return `<b>${p}</b> is a name, so it needs a capital.`;
            case 'capI': return `The word <b>I</b> is always a capital.`;
            case 'spell': return `Spelling: <b>${p}</b> (not ${SPELL[p]}).`;
            case 'apos': return `Apostrophe: <b>${p}</b>${p.endsWith("'s") ? ' (it shows who owns something)' : ' (it stands for missing letters)'}.`;
            case 'usage': return `Wrong word: it should be <b>${p}</b>.`;
            case 'end': return T[e.i].suf === '?' ? 'It asks something, so it ends with a <b>question mark</b>.' : 'It needs a <b>period</b> at the end.';
        }
        return '';
    }
    /** Inject n errors (on different words, kinds as varied as possible) into raw; returns {bad, good, errs}. */
    function inject(raw, n, rng, onlyCat) {
        let sp = spots(raw);
        if (onlyCat) sp = sp.filter(e => CAT[e.k] === onlyCat);
        const chosen = [], usedTok = new Set();
        const ok = e => !chosen.includes(e) && (e.end ? !chosen.some(c => c.end) : !usedTok.has(e.i));
        const take = e => { chosen.push(e); if (!e.end) usedTok.add(e.i); };
        const order = rng.shuffle(sp);
        for (const e of order) if (chosen.length < n && ok(e) && !chosen.some(c => CAT[c.k] === CAT[e.k])) take(e);
        for (const e of order) if (chosen.length < n && ok(e)) take(e);
        if (chosen.length < n) return null;
        const T = toks(raw);
        chosen.forEach(e => applyErr(T[e.i], e));
        return { bad: plain(T.map(t => t.core + t.suf).join(' ')), good: plain(raw), errs: chosen.sort((a, b) => a.i - b.i) };
    }
    const countLine = errs => {
        const c = {};
        errs.forEach(e => { c[CAT[e.k]] = (c[CAT[e.k]] || 0) + 1; });
        const name = { Capitals: ['capital letter', 'capital letters'], Usage: ['wrong word', 'wrong words'], Punctuation: ['punctuation mistake', 'punctuation mistakes'], Spelling: ['spelling mistake', 'spelling mistakes'] };
        const parts = Object.keys(c).map(k => `${c[k]} ${name[k][c[k] === 1 ? 0 : 1]}`);
        return parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0];
    };

    // ── Proofreading marks, drawn with inline HTML ──
    const RED = '#c92a2a';
    const R = s => `<span style="color:${RED};font-weight:bold">${s}</span>`;
    const above = (mark, top) => `<span style="position:relative;display:inline-block;line-height:1">${R(mark)}<span style="position:absolute;left:50%;transform:translateX(-50%);bottom:0.95em;color:${RED};font-weight:bold;white-space:nowrap;font-size:0.9em">${top}</span></span>`;
    const M = {
        capital: l => `<span style="position:relative;display:inline-block;line-height:1">${l}<span style="position:absolute;left:0;right:0;top:0.82em;text-align:center;color:${RED};font-weight:bold;line-height:1;font-size:0.85em">≡</span></span>`,
        lower: l => `<span style="position:relative;display:inline-block;line-height:1">${l}<span style="position:absolute;left:0.1em;top:0;color:${RED};font-weight:bold">/</span></span>`,
        insert: w => above('^', w),
        comma: () => above('^', ','),
        space: () => above('^', '#'),
        period: () => R('⊙'),
        del: w => `<span style="text-decoration:line-through;text-decoration-color:${RED};text-decoration-thickness:2px">${w}</span>${R('<sup>ℓ</sup>')}`,
        spell: w => `<span style="border:1.5px solid ${RED};border-radius:45%;padding:0 3px">${w}</span>${R('<sup>sp</sup>')}`,
        para: () => R('¶ '),
        close: () => R('<span style="font-size:1.5em;line-height:0">⁀</span>'),
    };
    const MARKNAME = {
        capital: 'Make this letter a capital', lower: 'Make this letter lowercase (small)', insert: 'Add (insert) a word here',
        comma: 'Add a comma', space: 'Add a space', period: 'Add a period', del: 'Take out (delete) this word',
        spell: 'Fix the spelling', para: 'Start a new paragraph', close: 'Close up the space (join into one word)',
    };
    const MARKSYM = {
        capital: '≡ (three lines under a letter)', lower: '/ (a slash through a letter)', insert: '^ with a word above it',
        comma: '^ with a comma above it', space: '# (add a space)', period: '⊙ (a circled dot)', del: 'a line through the word with a loop (ℓ)',
        spell: 'circle the word and write <i>sp</i>', para: '¶ (paragraph sign)', close: '⁀ (a curved line joining two parts)',
    };
    const wrapMarks = s => `<span style="line-height:2.3">${s}</span>`;

    // Raw material for each mark: [sentence, target] pairs.
    const MK = {
        // a name or sentence start written in lowercase
        capital: S.filter(s => /\{/.test(s)).map(s => { const m = s.match(/(?:^|\s)\{(\w+)\}/); return [s, m[1]]; }),
        // a common noun wrongly capitalized
        lower: [['We saw a Black cat on the fence.', 'Black'], ['My sister loves to eat Pancakes on weekends.', 'Pancakes'], ['The Dog next door barks all night.', 'Dog'],
            ['I put my lunch in my Backpack.', 'Backpack'], ['Our class went to the Zoo on a sunny day.', 'Zoo'], ['Dad fixed the Bike for my brother.', 'Bike'],
            ['We built a fort out of Blankets.', 'Blankets'], ['The baby giggled at the Bubbles.', 'Bubbles'], ['A tall Giraffe ate leaves from the tree.', 'Giraffe'],
            ['Grandma planted Roses in her garden.', 'Roses'], ['The Rain made puddles on the sidewalk.', 'Rain'], ['My cousin has a Purple scooter.', 'Purple'],
            ['We ate popcorn at the Movie theater.', 'Movie'], ['The Teacher read us a funny story.', 'Teacher'], ['Three Squirrels raced up the oak tree.', 'Squirrels']],
        // a missing small word
        insert: [['We went to the park after lunch.', 'the', 'park'], ['My dog likes to chase his tail.', 'to', 'chase'], ['Mia found a shiny shell on the beach.', 'a', 'shiny'],
            ['The cat is sleeping on my bed.', 'is', 'sleeping'], ['I will call you after dinner.', 'will', 'call'], ['We have soccer practice on Monday.', 'have', 'soccer'],
            ['Can you hand me the crayon?', 'you', 'hand'], ['The kids ran to the swings.', 'the', 'swings'], ['Our team won the game by one point.', 'the', 'game'],
            ['She put the milk in the fridge.', 'in', 'the'], ['He wrote a letter to his grandmother.', 'a', 'letter'], ['The bird built a nest in the tree.', 'nest', 'in']],
        // a doubled word
        del: [['I love to read books.', 'to'], ['We went to the beach on Sunday.', 'the'], ['My brother is very funny.', 'very'], ['The puppy chewed my shoe.', 'my'],
            ['Can you help me with this?', 'me'], ['The sun was hot and bright.', 'hot'], ['We ate pizza for dinner.', 'pizza'], ['She ran all the way home.', 'all'],
            ['The bus was late again.', 'late'], ['I found a quarter under the couch.', 'a'], ['Our garden has tall sunflowers.', 'tall'], ['The class clapped for the singer.', 'for']],
        // missing end period
        period: S.filter(s => /\.$/.test(s)),
        // a misspelled word
        spell: S.filter(s => toks(s).some((t, i) => i > 0 && SPELL[plain(t.core)])),
        // a missing comma
        comma: [['Ana, please pass the salt.', 'Ana'], ['We need eggs, milk, and bread.', 'eggs'], ['Yes, I would like some soup.', 'Yes'],
            ['We bought apples, pears, and grapes.', 'apples'], ['I was tired, so I went to bed early.', 'tired'], ['Thank you, Grandma, for the sweater.', 'you'],
            ['When the bell rang, we lined up.', 'rang'], ['Mom said, "Wash your hands."', 'said'], ['My birthday is on May 4, 2018.', '4'],
            ['We live in Austin, Texas.', 'Austin'], ['Ben likes soccer, but Ana likes tennis.', 'soccer'], ['Wow, that is a huge pumpkin!', 'Wow']],
        // two words run together
        space: [['I like pizza.', 'I', 'like'], ['We saw a rainbow.', 'saw', 'a'], ['The dog ran home.', 'dog', 'ran'], ['My mom is a nurse.', 'is', 'a'],
            ['Let us go outside.', 'go', 'outside'], ['The fish swam away.', 'swam', 'away'], ['She has a new hat.', 'new', 'hat'], ['He kicked the ball.', 'the', 'ball'],
            ['Birds can fly.', 'can', 'fly'], ['It was very cold.', 'very', 'cold']],
        // a compound word split in two
        close: [['We played football at recess.', 'foot', 'ball'], ['I left my backpack on the bus.', 'back', 'pack'], ['The snowman melted in the sun.', 'snow', 'man'],
            ['We saw a rainbow after the storm.', 'rain', 'bow'], ['My homework is on the table.', 'home', 'work'], ['Mom baked a cupcake for me.', 'cup', 'cake'],
            ['The sunflower grew taller than Dad.', 'sun', 'flower'], ['We drew on the sidewalk with chalk.', 'side', 'walk'], ['Grandpa read the newspaper.', 'news', 'paper'],
            ['The playground has a new slide.', 'play', 'ground'], ['I found a seashell on the sand.', 'sea', 'shell'], ['My birthday is in June.', 'birth', 'day']],
        // a new paragraph needed: [end of one paragraph, start of the next]
        para: [['"Can I help?" asked Mia.', '"Sure," said Dad.'], ['"Where is my hat?" Sam asked.', '"It is on your head!" laughed Rosa.'],
            ['"Is it raining?" asked Grandma.', '"Just a little," answered Leo.'], ['"I found a frog!" shouted Ben.', '"Let me see!" cried his sister.'],
            ['"What time is it?" asked Omar.', '"Almost noon," said Mom.'], ['"We won!" yelled Priya.', '"I knew we could do it," said Coach Lee.'],
            ['"Can we get a puppy?" begged Zoe.', '"We will think about it," said Dad.'], ['"Who ate my cookie?" asked Ava.', '"Not me!" said Carlos.'],
            ['That was the end of our first day at the lake.', 'Three days later, we packed up and drove home.'],
            ['The seed sat in the dark soil all winter.', 'When spring came, a green shoot finally poked through.']],
    };
    // Show one mark applied to a sentence. Returns HTML.
    function marked(type, rng) {
        const pick = rng.pick(MK[type]);
        let s, raw;
        switch (type) {
            case 'capital': {
                raw = pick[0];
                const word = pick[1];
                s = plain(raw).replace(new RegExp(`\\b${word}\\b`), M.capital(word[0].toLowerCase()) + word.slice(1));
                return { html: s, key: raw + type };
            }
            case 'lower': return { html: pick[0].replace(pick[1], M.lower(pick[1][0]) + pick[1].slice(1)), key: pick[0] + type };
            case 'insert': {
                const [sent, word, next] = pick;
                const without = sent.replace(` ${word} ${next}`, ` ${M.insert(word)}${next}`);
                return { html: without, key: sent + type };
            }
            case 'del': {
                const [sent, w] = pick;
                return { html: sent.replace(new RegExp(`\\b${w}\\b`), `${w} ${M.del(w)}`), key: sent + type };
            }
            case 'period': raw = plain(pick); return { html: raw.slice(0, -1) + M.period(), key: raw + type };
            case 'spell': {
                raw = pick;
                const T = toks(raw);
                const i = rng.pick(T.map((t, k) => k).filter(k => k > 0 && SPELL[plain(T[k].core)]));
                const w = plain(T[i].core);
                T[i].core = M.spell(SPELL[w]);
                return { html: plain(T.map(t => t.core + t.suf).join(' ')), key: raw + type + i };
            }
            case 'comma': {
                const [sent, w] = pick;
                return { html: sent.replace(`${w},`, `${w}${M.comma()}`), key: sent + type };
            }
            case 'space': {
                const [sent, a, b2] = pick;
                return { html: sent.replace(`${a} ${b2}`, `${a}${M.space()}${b2}`), key: sent + type };
            }
            case 'close': {
                const [sent, a, b2] = pick;
                return { html: sent.replace(`${a}${b2}`, `${a} ${M.close()} ${b2}`), key: sent + type };
            }
            case 'para': return { html: `${pick[0]} ${M.para()}${pick[1]}`, key: pick[0] + type };
        }
        return null;
    }
    // The same problems, shown WITHOUT the mark (for "which mark is needed?").
    function unmarked(type, rng) {
        const pick = rng.pick(MK[type]);
        switch (type) {
            case 'capital': return { html: plain(pick[0]).replace(new RegExp(`\\b${pick[1]}\\b`), pick[1][0].toLowerCase() + pick[1].slice(1)), clue: `the word <b>${pick[1][0].toLowerCase() + pick[1].slice(1)}</b>` };
            case 'lower': return { html: pick[0], clue: `the word <b>${pick[1]}</b>` };
            case 'insert': return { html: pick[0].replace(` ${pick[1]} ${pick[2]}`, ` ${pick[2]}`), clue: `the space before <b>${pick[2]}</b>` };
            case 'del': return { html: pick[0].replace(new RegExp(`\\b${pick[1]}\\b`), `${pick[1]} ${pick[1]}`), clue: `the words <b>${pick[1]} ${pick[1]}</b>` };
            case 'period': return { html: plain(pick).slice(0, -1), clue: 'the end of the sentence' };
            case 'spell': {
                const T = toks(pick);
                const i = rng.pick(T.map((t, k) => k).filter(k => k > 0 && SPELL[plain(T[k].core)]));
                const w = plain(T[i].core);
                T[i].core = SPELL[w];
                return { html: plain(T.map(t => t.core + t.suf).join(' ')), clue: `the word <b>${SPELL[w]}</b>` };
            }
            case 'comma': return { html: pick[0].replace(`${pick[1]},`, pick[1]), clue: `the word <b>${pick[1]}</b>` };
            case 'space': return { html: pick[0].replace(`${pick[1]} ${pick[2]}`, pick[1] + pick[2]), clue: `<b>${pick[1] + pick[2]}</b>` };
            case 'close': return { html: pick[0].replace(pick[1] + pick[2], `${pick[1]} ${pick[2]}`), clue: `<b>${pick[1]} ${pick[2]}</b>` };
            case 'para': return { html: `${pick[0]} ${pick[1]}`, clue: `the sentence that begins <b>${pick[1].split(' ').slice(0, 2).join(' ')}</b>` };
        }
        return null;
    }
    const WHYMARK = {
        capital: 'Names, the word I and the first word of a sentence need capitals. Three lines under a letter mean "make it a capital."',
        lower: 'This word is not a name and does not start the sentence, so it should be lowercase. A slash through a letter means "make it small."',
        insert: 'A word is missing. The caret (^) shows where to add it, and the word goes above.',
        comma: 'A comma is missing. A caret with a comma above it means "add a comma here."',
        space: 'Two words are run together. The # sign means "add a space."',
        period: 'The sentence has no end mark. A circled dot means "add a period."',
        del: 'The same word is written twice. A line through a word (with a little loop) means "take it out."',
        spell: 'The word is spelled wrong. Circle it and write <i>sp</i> so you remember to check it.',
        para: 'A new speaker is talking (or the story jumps to a new time), so a new paragraph should begin. ¶ means "start a new paragraph."',
        close: 'This is one compound word that was split in two. The curved line means "close up the space."',
    };

    // ── Banks ──
    const STEPS = ['Prewrite', 'Draft', 'Revise', 'Proofread', 'Publish'];
    const ACT = {
        Prewrite: ['makes a web of ideas about the topic', 'lists everything she already knows about volcanoes', 'narrows the topic "animals" down to "how my cat hunts for toys"',
            'decides who will read the piece and why he is writing it', 'draws a story map with a beginning, middle, and end', 'reads two library books and takes notes for a report',
            'talks with a partner to brainstorm ideas for a story', 'fills in a five-senses chart before writing a description', 'chooses one topic from a list of five ideas',
            'jots down three reasons for her opinion', 'makes a timeline of the events of his camping trip', 'asks herself whether her purpose is to entertain, to inform, or to persuade',
            'sketches the setting of her story to get ideas', 'writes at the top of the page what she wants her reader to learn',
            'circles the best idea in his brainstorm list', 'interviews her grandmother and takes notes for a family story'],
        Draft: ['writes his ideas in sentences for the first time, without stopping to fix spelling', 'skips every other line so there is room to make changes later',
            'turns her story map into paragraphs', 'writes quickly to get all his ideas down on paper', 'writes a first version of the report from her notes',
            'writes a beginning, a middle, and an end for the first time, knowing it will have mistakes', 'types a "sloppy copy" of his opinion paragraph',
            'uses the timeline to write the events in sentences', 'keeps writing even though she is not sure how to spell "aquarium"',
            'writes a topic sentence and three supporting sentences from his list for the first time', 'puts her web ideas into sentences for the first time',
            'writes the whole story in one sitting and marks a spelling he will check later'],
        Revise: ['adds a sentence about how the fresh bread smelled', 'replaces the weak word "went" with "raced"', 'moves her strongest reason to the end of the paragraph',
            'takes out a sentence that is not about the topic', 'changes a boring first sentence into a question that grabs the reader', 'combines two short, choppy sentences into one smooth sentence',
            'reads the draft to a partner, asks which part is confusing, and rewrites that part', 'swaps "nice" for "gentle" to describe the horse',
            'adds dialogue so the characters sound real', 'moves a sentence so the events are in time order', 'adds a closing sentence that wraps up the paragraph',
            'cuts a repeated idea that was said twice', 'adds a fact with a number to make the report stronger', 'adds the words "First" and "Next" to link the steps'],
        Proofread: ['circles words that might be misspelled and checks them in a dictionary', 'adds a missing period at the end of a sentence', 'capitalizes the name of a city',
            'fixes "there" to "their" in "there dog"', 'checks that every sentence begins with a capital letter', 'adds quotation marks around the words a character says',
            'reads the story backward, one word at a time, to catch spelling mistakes', 'adds an apostrophe to "dont"', 'checks only the end marks in one read, then only the capitals in the next',
            'fixes "i" to "I" in the middle of a sentence', 'adds a comma between the day and the year in a date', 'changes "becuase" to "because"',
            'puts three lines under a lowercase letter that should be a capital', 'adds a question mark to the end of a question'],
        Publish: ['copies the final version neatly onto clean paper', 'types the story and adds a picture', 'reads her finished poem aloud to the class',
            'posts his final report on the class bulletin board', 'mails the finished letter to his grandmother', 'binds the finished stories into a class book',
            'puts her final copy in the school newspaper', 'shares the finished story at family night', 'records himself reading the finished book review for the class website',
            'makes a poster of her finished poem for the hallway'],
    };
    const NAMES = ['Ava', 'Leo', 'Maya', 'Omar', 'Sofia', 'Kenji', 'Jada', 'Diego', 'Lily', 'Malik', 'Priya', 'Ben', 'Zoe', 'Carlos', 'Hannah', 'Eli', 'Rosa', 'Noah', 'Amara', 'Luca'];
    // Quoted words from the banks are shown in italics, so a period never looks like part of the quoted word.
    const endDot = t => { const h = t.replace(/"([^"]*)"/g, '<i>$1</i>'); return /[.!?]<\/i>$/.test(h) ? h : h + '.'; };
    const nameFor = text => NAMES[[...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % NAMES.length];
    const fixPronoun = (act, name) => {
        const female = ['Ava', 'Maya', 'Sofia', 'Jada', 'Lily', 'Priya', 'Zoe', 'Hannah', 'Rosa', 'Amara'].includes(name);
        const sw = female ? { his: 'her', he: 'she', himself: 'herself' } : { her: 'his', she: 'he', herself: 'himself' };
        return act.replace(/\b(his|he|himself|her|she|herself)\b/g, w => sw[w] || w);
    };

    // Changes to a draft: revise (make it better) or proofread (make it correct).
    const CHANGE = {
        Revise: ['added a detail about the color of the kite', 'changed "The dog was big" to "The Great Dane was as tall as my little brother"',
            'took out a sentence about lunch from a paragraph about the science fair', 'moved the sentence about the ending to the end of the story', 'replaced "said" with "whispered"',
            'added a sound word, CRASH, to the beginning', 'joined "It was cold. It was windy." into "It was cold and windy."', 'cut the sentence that repeated the topic sentence word for word',
            'added an example to explain the second reason', 'changed the ending so it tells how the main character felt', 'added a sentence about the smell of the campfire',
            'swapped "a lot of stuff" for "three books, a flashlight, and a map"', 'moved the steps so they are in the right order', 'added a transition word, Meanwhile, between two events',
            'changed "good" to "delicious" in a sentence about soup', 'added a question to the first sentence to hook the reader', 'took out a sentence about her cousin that did not fit the topic',
            'added a fact about how fast cheetahs run', 'replaced "went" with "tiptoed"', 'added dialogue so the reader hears the characters talk',
            'gave the story a new title that makes readers curious', 'added a closing sentence that restates the main idea in a new way', 'cut the extra words "in my opinion I think"',
            'moved the most important reason to the end', 'added what the sky looked like during the storm', 'changed "things" to "seashells and smooth stones"',
            'added a sentence to explain why the character was upset', 'combined two short sentences with because',
            'changed "a dog" to "a beagle named Scout"', 'added a sentence telling how the crowd sounded at the end of the race', 'took out a sentence that said the same thing as the sentence before it',
            'changed the first sentence to a surprising fact about octopuses', 'added the word "Suddenly" to show the surprise in the story', 'replaced "a lot of birds" with "forty-two geese"',
            'added a sentence about how the cold snow felt on her cheeks', 'moved the funniest event to the end so the story builds up to it'],
        Proofread: ['changed "thier" to "their"', 'added a period at the end of a sentence', 'capitalized "monday"', 'added an apostrophe to "cant"', 'fixed "becuase" to "because"',
            'added a question mark to the end of the question "Where are you going" in the story', 'capitalized the first word of a sentence', 'changed "i" to "I"', 'capitalized the name of a street',
            'added quotation marks around what the teacher said', 'fixed "to" to "too" in "It was to hot"', 'added a comma between the city and the state',
            'changed "freind" to "friend"', 'capitalized "texas"', 'added a comma after the greeting "Dear Grandma"', 'fixed "there" to "they\'re" in "there coming soon"',
            'added an apostrophe to show that the bike belongs to Leo', 'changed "a apple" to "an apple"', 'fixed "your" to "you\'re" in "your welcome"',
            'checked the spelling of "Wednesday" in a dictionary', 'changed "dogs barks" to "dogs bark"', 'added commas between the items in a list',
            'took out a period that was in the middle of a sentence', 'changed "Can I come two" to "Can I come too"', 'capitalized the title of a book',
            'added the missing exclamation point to "Watch out" in the dialogue', 'changed a lowercase "june" to "June"', 'fixed "untill" to "until"',
            'fixed "becuz" to "because" in the first sentence', 'changed "We was late" to "We were late"', 'capitalized the name of a lake in the second sentence',
            'added a comma after "Yes" at the start of an answer', 'fixed the spelling of "libary" on the title page', 'changed "Put it over their" to "Put it over there"',
            'put a capital letter at the start of the name of her town', 'fixed "an banana" to "a banana" on the grocery list'],
    };

    const LADDERS = [
        ['Animals', 'Pets', 'Dogs', 'How I taught my dog to sit'], ['Sports', 'Soccer', 'My soccer team', 'The day I scored my first goal'],
        ['Food', 'Desserts', 'Pies', "Baking Grandma's apple pie"], ['Weather', 'Storms', 'Thunderstorms', 'The night the power went out'],
        ['Space', 'Planets', 'Mars', 'What a rover found on Mars'], ['School', 'Field trips', 'Our trip to the aquarium', 'Touching a sea star at the aquarium'],
        ['Holidays', 'Winter holidays', "New Year's Eve", "Staying up until midnight on New Year's Eve"], ['Music', 'Instruments', 'The piano', 'My first piano recital'],
        ['Oceans', 'Ocean animals', 'Whales', 'How humpback whales sing'], ['Family', 'Grandparents', 'My grandfather', "My grandfather's fishing trick"],
        ['Plants', 'Gardens', 'Our class garden', 'Growing a giant sunflower'], ['Transportation', 'Trains', 'Steam trains', 'Riding an old steam train'],
        ['Insects', 'Bees', 'Honeybees', 'How honeybees make honey'], ['Games', 'Board games', 'Chess', 'How I won my first chess game'],
        ['Travel', 'Camping', 'Camping in the mountains', 'Our tent in the rainstorm'], ['Inventions', 'Machines', 'Robots', 'The robot vacuum that chased our cat'],
        ['Art', 'Painting', 'Painting with watercolors', 'Painting my first sunset'], ['Friends', 'Best friends', 'My best friend', 'How I met my best friend'],
        ['Birds', 'Owls', 'Barn owls', 'How barn owls hunt in the dark'], ['Reptiles', 'Turtles', 'Sea turtles', 'How baby sea turtles reach the ocean'],
        ['Books', 'Mysteries', 'My favorite mystery', 'The clue that solved my favorite mystery'], ['Cooking', 'Breakfast', 'Pancakes', 'Making pancakes with Dad'],
        ['Nature', 'Forests', 'Rain forests', 'Animals of the rain forest floor'], ['History', 'Inventors', 'Thomas Edison', "Edison's work on the light bulb"],
        ['Seasons', 'Fall', 'Leaves', 'Why leaves change color in fall'], ['Water', 'Rivers', 'The Mississippi River', 'A boat ride on the Mississippi River'],
        ['Health', 'Exercise', 'Bike riding', 'Learning to ride without training wheels'], ['Jobs', 'Community helpers', 'Firefighters', 'A day at our town fire station'],
        ['Dinosaurs', 'Meat-eating dinosaurs', 'Tyrannosaurus rex', 'How big T. rex teeth were'], ['Celebrations', 'Birthdays', 'My birthday', 'My surprise birthday party'],
        ['Farms', 'Farm animals', 'Cows', 'Milking a cow at my uncle\'s farm'], ['Weather', 'Snow', 'Snowflakes', 'Why no two snowflakes look the same'],
        ['Hobbies', 'Collecting', 'Rock collecting', 'The geode I cracked open'], ['Places', 'Parks', 'Our neighborhood park', 'The secret path behind the park pond'],
        ['Science', 'Experiments', 'Volcano models', 'Making a baking-soda volcano'], ['Pets', 'Fish', 'Goldfish', 'How to clean a goldfish bowl'],
    ];

    // Other big topics each just-right topic ALSO belongs to, so it is never offered as "not about X at all" for those.
    const ALSO = {
        'How I taught my dog to sit': 'Pets,Animals,Family', 'The day I scored my first goal': 'Sports,Games,Health,Friends',
        "Baking Grandma's apple pie": 'Food,Cooking,Family,Hobbies', 'The night the power went out': 'Weather,Family,Science',
        'What a rover found on Mars': 'Space,Science,Inventions,Transportation', 'Touching a sea star at the aquarium': 'School,Oceans,Animals,Water,Travel,Places,Science,Nature',
        "Staying up until midnight on New Year's Eve": 'Holidays,Celebrations,Family', 'My first piano recital': 'Music,Art,Hobbies',
        'How humpback whales sing': 'Oceans,Animals,Music,Science,Nature,Water', "My grandfather's fishing trick": 'Family,Hobbies,Sports,Water,Animals,Nature,Travel',
        'Growing a giant sunflower': 'Plants,Nature,Hobbies,Science,School,Seasons', 'Riding an old steam train': 'Transportation,Travel,History,Inventions,Places',
        'How honeybees make honey': 'Insects,Animals,Food,Nature,Science,Farms,Plants', 'How I won my first chess game': 'Games,Hobbies,Sports,Friends',
        'Our tent in the rainstorm': 'Travel,Weather,Family,Nature,Places,Hobbies', 'The robot vacuum that chased our cat': 'Inventions,Pets,Animals,Science,Family',
        'Painting my first sunset': 'Art,Hobbies,Nature', 'How I met my best friend': 'Friends,School',
        'How barn owls hunt in the dark': 'Birds,Animals,Nature,Science,Farms', 'How baby sea turtles reach the ocean': 'Reptiles,Animals,Oceans,Water,Nature,Science',
        'The clue that solved my favorite mystery': 'Books,School,Hobbies', 'Making pancakes with Dad': 'Cooking,Food,Family,Hobbies',
        'Animals of the rain forest floor': 'Nature,Animals,Plants,Science,Places', "Edison's work on the light bulb": 'History,Inventions,Science,Jobs',
        'Why leaves change color in fall': 'Seasons,Plants,Nature,Science,Weather', 'A boat ride on the Mississippi River': 'Water,Travel,Transportation,Places,Nature',
        'Learning to ride without training wheels': 'Health,Sports,Transportation,Hobbies,Family', 'A day at our town fire station': 'Jobs,School,Places,Transportation',
        'How big T. rex teeth were': 'Dinosaurs,Animals,Science,History,Reptiles', 'My surprise birthday party': 'Celebrations,Family,Friends,Food',
        "Milking a cow at my uncle's farm": 'Farms,Animals,Family,Food,Travel,Jobs,Places', 'Why no two snowflakes look the same': 'Weather,Science,Nature,Seasons,Water',
        'The geode I cracked open': 'Hobbies,Science,Nature,Family', 'The secret path behind the park pond': 'Places,Nature,Travel,Water',
        'Making a baking-soda volcano': 'Science,School,Hobbies', 'How to clean a goldfish bowl': 'Pets,Animals,Water',
    };
    const fitsTopic = (specific, big) => ALSO[specific].split(',').includes(big);
    const ARMS = {
        Add: [['We ate lunch.', 'We ate lunch on a picnic blanket under the oak tree.'], ['The kitten played.', 'The kitten played with a ball of red yarn under the kitchen table.'],
            ['I saw a bird.', 'I saw a bird with bright blue feathers and a peanut in its beak.'], ['The cake was ready.', 'The chocolate cake was ready, and its sweet smell filled the kitchen.'],
            ['We went to the beach. We swam.', 'We went to the beach. The waves were cold and foamy. We swam until our lips turned blue.'],
            ['The storm came.', 'The storm came with flashes of lightning and booming thunder.'], ['Dad fixed my bike.', 'Dad fixed my bike by tightening the chain and pumping air into the flat tire.'],
            ['My grandma is kind.', 'My grandma is kind. She knits a warm scarf for every new baby in our family.'], ['The crowd cheered.', 'The crowd jumped up and cheered as the ball sailed over the fence.'],
            ['Bats are helpful.', 'Bats are helpful. One little brown bat can eat about a thousand mosquitoes in an hour.'], ['I found a shell.', 'I found a pink spiral shell half buried in the wet sand.'],
            ['The garden had flowers.', 'The garden had flowers of every color, from red tulips to tall yellow sunflowers.'], ['We built a snowman.', "We built a snowman with a carrot nose, pebble eyes, and Dad's old scarf."],
            ['The train left.', 'The train left the station with a loud whistle and a puff of gray smoke.'], ['Our coach was proud.', 'Our coach was proud. She gave each of us a high five and said, "That was your best game yet!"']],
        Remove: [['Owls hunt at night. Their big eyes help them see in the dark. My uncle likes to fish at night. Owls can fly almost silently.', 'Owls hunt at night. Their big eyes help them see in the dark. Owls can fly almost silently.'],
            ['We had fun at the fair. We had fun at the fair because the rides were fast.', 'We had fun at the fair because the rides were fast.'],
            ['In my opinion, I think recess should be longer.', 'I think recess should be longer.'], ['The tiny little ant carried a crumb.', 'The tiny ant carried a crumb.'],
            ['Penguins are great swimmers. They use their wings like flippers. My favorite color is blue. They can dive deep for fish.', 'Penguins are great swimmers. They use their wings like flippers. They can dive deep for fish.'],
            ['My dog Max is very smart. He can open the back door. Max is very smart. He even brings in the newspaper.', 'My dog Max is very smart. He can open the back door. He even brings in the newspaper.'],
            ['The soup was hot and steaming and hot.', 'The soup was hot and steaming.'], ['We planted a garden. Sunflowers need lots of sun. I got new sneakers last week. We watered the garden every day.', 'We planted a garden. Sunflowers need lots of sun. We watered the garden every day.'],
            ['At 7:00 a.m. in the morning, we left for the airport.', 'At 7:00 a.m., we left for the airport.'], ['Bees make honey. Bees also help flowers grow. My sister got a new bike. Bees live in hives.', 'Bees make honey. Bees also help flowers grow. Bees live in hives.'],
            ['I drew a round circle on the poster.', 'I drew a circle on the poster.'],
            ['Sharks have many rows of teeth. When a tooth falls out, a new one moves up. I lost my first tooth in first grade. Some sharks lose thousands of teeth.', 'Sharks have many rows of teeth. When a tooth falls out, a new one moves up. Some sharks lose thousands of teeth.'],
            ['The big, huge elephant sprayed water.', 'The huge elephant sprayed water.'], ['My best friend is funny. She tells the best jokes. She tells the best jokes at lunch every day.', 'My best friend is funny. She tells the best jokes at lunch every day.'],
            ['Each and every student got a pencil.', 'Every student got a pencil.']],
        Move: [['Finally, we ate the cookies. First, we mixed the dough. Then we baked it.', 'First, we mixed the dough. Then we baked it. Finally, we ate the cookies.'],
            ['We put on our boots. We went outside to play in the snow. We woke up and saw snow everywhere.', 'We woke up and saw snow everywhere. We put on our boots. We went outside to play in the snow.'],
            ['The best reason is that dogs keep you safe. Dogs are fun. They also help you get exercise.', 'Dogs are fun. They also help you get exercise. The best reason is that dogs keep you safe.'],
            ['I ran outside because I heard a loud crash.', 'Because I heard a loud crash, I ran outside.'], ['Then plant the seed. Dig a small hole. Water it every day.', 'Dig a small hole. Then plant the seed. Water it every day.'],
            ['In the end, the team won the trophy. The game started at noon. At halftime, we were losing.', 'The game started at noon. At halftime, we were losing. In the end, the team won the trophy.'],
            ['The puppy fell asleep in my lap. After dinner, we played fetch. The puppy ran in circles all morning.', 'The puppy ran in circles all morning. After dinner, we played fetch. The puppy fell asleep in my lap.'],
            ['We went swimming after the rain stopped.', 'After the rain stopped, we went swimming.'], ['Last, add the frosting. Bake the cake. Mix the batter first.', 'Mix the batter first. Bake the cake. Last, add the frosting.'],
            ['The bear woke up in spring. All winter long, the bear slept in a cave. In fall, the bear ate and ate.', 'In fall, the bear ate and ate. All winter long, the bear slept in a cave. The bear woke up in spring.'],
            ['Our class sang loudly when the music started.', 'When the music started, our class sang loudly.'],
            ['We put up the tent. We drove to the campground. We roasted marshmallows by the fire.', 'We drove to the campground. We put up the tent. We roasted marshmallows by the fire.'],
            ['She smiled when she saw the puppy.', 'When she saw the puppy, she smiled.'], ['Brush for two minutes. Rinse your mouth. Put toothpaste on your brush.', 'Put toothpaste on your brush. Brush for two minutes. Rinse your mouth.'],
            ['At last, the caterpillar turned into a butterfly. The caterpillar ate leaves for weeks. Then it made a chrysalis.', 'The caterpillar ate leaves for weeks. Then it made a chrysalis. At last, the caterpillar turned into a butterfly.']],
        Substitute: [['The dog went across the yard.', 'The dog dashed across the yard.'], ['The movie was good.', 'The movie was thrilling.'], ['My aunt gave me a thing for my birthday.', 'My aunt gave me a telescope for my birthday.'],
            ['She said, "Help!"', 'She shrieked, "Help!"'], ['The pizza was good.', 'The pizza was cheesy.'], ['We saw a big animal.', 'We saw an enormous moose.'],
            ['He ate his dinner.', 'He gobbled his dinner.'], ['The weather was bad.', 'The weather was stormy.'], ['The kids walked into the dark room.', 'The kids tiptoed into the dark room.'],
            ['I put my stuff in my bag.', 'I put my markers in my bag.'], ['The flower smelled nice.', 'The flower smelled sweet.'], ['The man looked at the map.', 'The ranger studied the map.'],
            ['The wind moved the leaves.', 'The wind scattered the leaves.'], ['We had a fun time at the fair.', 'We had a thrilling time at the fair.'],
            ['The frog went into the pond.', 'The frog plopped into the pond.'], ['The bread smelled good.', 'The bread smelled buttery.']],
    };

    const REVISE_BANK = [
        ['The dog was nice.', 'The shaggy old dog licked my hand and wagged his whole body.', 'The dog was nice, and my aunt has a blue car.'],
        ['We went to the park.', 'We raced our scooters all the way to Maple Park.', 'We went to the park, and parks have trees.'],
        ['The food was good.', 'The tacos were crunchy, spicy, and full of melted cheese.', 'The food was good, and I like the color green.'],
        ['It was a fun day.', 'We spent the day building a sand castle with four towers and a moat.', 'It was a fun day, and tomorrow is Tuesday.'],
        ['The storm was bad.', 'Thunder shook the windows, and rain pounded on the roof all night.', 'The storm was bad, and my cousin likes basketball.'],
        ['My room is messy.', 'Socks, comic books, and a half-built robot cover every inch of my bedroom floor.', 'My room is messy, and the moon is far away.'],
        ['The cat sat there.', 'The orange cat curled up in a warm patch of sunlight on the windowsill.', 'The cat sat there, and I have a math test soon.'],
        ['I saw a bird.', 'A red cardinal hopped along the fence and whistled a bright song.', 'I saw a bird, and pizza is my favorite food.'],
        ['The cake was big.', 'The three-layer cake was taller than my little sister.', 'The cake was big, and my shoes are new.'],
        ['We had lunch.', 'We munched peanut butter sandwiches on a blanket by the lake.', 'We had lunch, and my teacher drives a van.'],
        ['The game was exciting.', 'With two seconds left, Mia sank a shot from half court to win the game.', 'The game was exciting, and I like to read.'],
        ['The water was cold.', 'The lake water was so icy that my toes went numb in seconds.', 'The water was cold, and my dad is a nurse.'],
        ['He was sad.', 'His shoulders drooped, and a tear rolled down his cheek.', 'He was sad, and the library opens at nine.'],
        ['The flowers were pretty.', 'Purple tulips and yellow daffodils lined the sidewalk like a parade.', 'The flowers were pretty, and I lost my pencil.'],
        ['The car was fast.', 'The red race car zoomed past the crowd in a blur.', 'The car was fast, and my sister plays the flute.'],
        ['The house was old.', 'The old farmhouse had a sagging porch and windows covered in dust.', 'The house was old, and bananas are yellow.'],
        ['I was scared.', 'My heart pounded, and my knees shook as I stepped onto the high dive.', 'I was scared, and we have a new rug.'],
        ['The music was loud.', 'The drums boomed so loudly that the floor shook under our feet.', 'The music was loud, and my dog likes bones.'],
        ['The snow was nice.', 'Fluffy snow sparkled on every branch like powdered sugar.', 'The snow was nice, and I want a hamster.'],
        ['The beach was fun.', 'We jumped over foamy waves and dug for crabs in the wet sand.', 'The beach was fun, and my grandpa wears glasses.'],
        ['The soup was hot.', 'Steam curled up from the bowl of chicken noodle soup.', 'The soup was hot, and my bike has a bell.'],
        ['The man walked.', 'The tired mail carrier trudged up the snowy hill.', 'The man walked, and our school has a gym.'],
        ['The baby was happy.', 'The baby giggled and kicked her chubby feet.', 'The baby was happy, and the bus was late.'],
        ['The tree was tall.', 'The giant pine tree stretched higher than our three-story school.', 'The tree was tall, and I ate cereal today.'],
        ['The puppy was cute.', 'The puppy had floppy ears and a tiny pink tongue.', 'The puppy was cute, and summer is hot.'],
        ['We played a game.', 'We played tag in the backyard until the fireflies came out.', 'We played a game, and my mom likes jazz.'],
        ['The room was dark.', 'The room was so dark that I could not see my own hand.', 'The room was dark, and lemons are sour.'],
        ['The horse ran.', 'The black horse galloped across the field with its mane flying.', 'The horse ran, and I have two cousins.'],
        ['The test was hard.', 'The math test had twenty tricky word problems about fractions.', 'The test was hard, and my lunch was a sandwich.'],
        ['The garden was nice.', 'Rows of ripe tomatoes and buzzing bees filled the sunny garden.', 'The garden was nice, and my brother is ten.'],
        ['The bus was crowded.', 'Kids squeezed three to a seat, and backpacks were piled in the aisle.', 'The bus was crowded, and my uncle plays golf.'],
        ['The wind was strong.', 'The wind bent the young trees and sent our trash cans rolling down the street.', 'The wind was strong, and I like grape juice.'],
        ['The kitten was small.', 'The kitten was so small that she fit inside my cupped hands.', 'The kitten was small, and our car is gray.'],
        ['The library was quiet.', 'The only sounds in the library were pages turning and the clock ticking.', 'The library was quiet, and my sister likes to skate.'],
        ['The lemonade was sour.', 'One sip of the lemonade made my lips pucker and my eyes squeeze shut.', 'The lemonade was sour, and my bike is blue.'],
        ['The road was bumpy.', 'Our truck bounced over rocks and potholes until my teeth rattled.', 'The road was bumpy, and I have a library card.'],
        ['The parade was big.', 'Twelve marching bands and forty shiny floats rolled down Main Street.', 'The parade was big, and my cat likes tuna.'],
        ['The clown was funny.', 'The clown slipped on a banana peel and landed in a giant cream pie.', 'The clown was funny, and we have a math quiz on Friday.'],
        ['The mountain was high.', 'Snow covered the jagged top of the mountain, high above the clouds.', 'The mountain was high, and my brother has a cold.'],
        ['The fire was warm.', 'The crackling campfire warmed our hands and toasted our marshmallows golden brown.', 'The fire was warm, and my cousin lives in Ohio.'],
        ['The rabbit was fast.', 'The rabbit zigzagged across the lawn and vanished under the hedge in a flash.', 'The rabbit was fast, and I need new socks.'],
        ['My bedroom is cozy.', 'My bedroom has a soft quilt, a reading lamp, and a beanbag chair by the window.', 'My bedroom is cozy, and the store closes at six.'],
    ];

    const SCEN = [
        ['made a web of everything she remembered about her grandmother\'s garden', 'wrote her ideas in sentences on every other line, without stopping to fix mistakes', 'added a sentence about the smell of the tomato plants and took out a sentence about her bike', 'fixed the spelling of <i>tomatoes</i> and added two missing periods', 'made a neat final copy and gave it to her grandmother'],
        ['listed three reasons why the school should have a garden', 'wrote a first version of his opinion paragraph from the list', 'moved his strongest reason to the end and added a fact about vegetables', 'capitalized <i>principal Lopez</i> to <i>Principal Lopez</i> and fixed two spellings', 'mailed the final letter to the principal'],
        ['read three books about sharks and took notes', 'turned her notes into a first draft of a report', 'replaced the vague word <i>things</i> with <i>fins, gills, and teeth</i>', 'checked each sentence for a capital letter and an end mark', 'printed the report with a diagram and hung it in the hallway'],
        ['drew a story map with a beginning, a middle, and an end', 'wrote the whole story quickly in one sitting', 'added dialogue and changed the ending so the hero solves the problem', 'added quotation marks and fixed <i>thier</i> to <i>their</i>', 'read the finished story aloud at family night'],
        ['narrowed the topic <i>sports</i> to <i>my first swim race</i>', 'wrote the events in sentences, skipping lines', 'cut a sentence about his lunch that was off topic', 'circled three words he was unsure of and checked them in a dictionary', 'posted the narrative on the class blog'],
        ['filled in a five-senses chart about the beach', 'wrote a descriptive paragraph from the chart for the first time', 'changed <i>the water was nice</i> to <i>the cool, foamy water tickled my toes</i>', 'added a comma between the city and the state', 'copied the paragraph neatly and added a drawing'],
        ['made a timeline of the steps for planting a seed', 'wrote a how-to paragraph using the timeline', 'added the words <i>First</i>, <i>Next</i> and <i>Finally</i> to link the steps', 'fixed <i>a egg carton</i> to <i>an egg carton</i> and added a period', 'shared the directions with the first graders'],
        ['brainstormed a list of funny things her dog does', 'wrote a sloppy copy about the funniest one', 'added a hook question at the beginning, asking readers if they have ever seen a dog ride a skateboard', 'read the story backward to catch spelling mistakes', 'sent the story to the school newspaper'],
        ['interviewed his uncle about growing up on a farm', 'wrote a first draft from the interview notes', 'took out a repeated sentence and added his uncle\'s exact words', 'changed <i>i</i> to <i>I</i> and added an apostrophe to <i>didnt</i>', 'gave a bound copy to his uncle as a gift'],
        ['chose one topic from her list: <i>the night we saw a meteor shower</i>', 'wrote her ideas down fast, knowing there would be mistakes', 'moved a sentence so the events were in time order', 'checked only capitals on one read and only end marks on the next', 'recorded herself reading the story for the class website'],
        ['made a T-chart of how frogs and toads are alike and different', 'wrote two paragraphs from the chart for the first time', 'swapped <i>but</i> for <i>however</i> in one place and added a closing sentence', 'fixed <i>untill</i> to <i>until</i> and capitalized a name', 'presented the final report to the class'],
        ['asked himself who would read his letter and what he wanted readers to do', 'wrote a letter to the mayor asking for a new bike path', 'added a fact about how many kids ride bikes to school', 'added a comma after the greeting <i>Dear Mayor Park</i>', 'mailed the final letter to city hall'],
        ['sketched the setting of his space story', 'wrote the story from start to finish for the first time', 'replaced <i>said</i> with <i>whispered</i> and <i>shouted</i> where they fit', 'added the missing question marks and fixed two spellings', 'bound the story into a book for the class library'],
        ['made a list of the best places to read at home', 'wrote a paragraph about her favorite one: the window seat', 'added details about the soft pillows and the rain on the glass', 'fixed a sentence that had no end mark', 'read the paragraph to her family after dinner'],
        ['talked with a partner to brainstorm ideas for a poem about snow', 'wrote a first try at the poem', 'changed <i>white</i> to <i>white as a cloud</i> to make a picture', 'checked that each line was spelled correctly', 'made a poster of the poem for the hallway'],
        ['wrote down the five main events of the class field trip', 'turned the list into a first-draft narrative', 'added how the stingray felt when he touched it', 'capitalized <i>national aquarium</i> and fixed <i>their</i> to <i>there</i>', 'put the final copy in the class scrapbook'],
    ];
    const SCEN_NAMES = ['Jada', 'Omar', 'Priya', 'Diego', 'Ben', 'Sofia', 'Kenji', 'Lily', 'Malik', 'Zoe', 'Hannah', 'Carlos', 'Noah', 'Rosa', 'Amara', 'Eli'];

    // Paragraphs to revise + proofread: [title, sentences in order, off-topic sentence, where it goes, good detail to add, off-topic add, repeated add]
    const PARAS = [
        ['Our Class Garden', ['Our class grew a garden this spring.', 'First, we dug up the hard soil behind the school.', 'Then {Jada} and I planted beans, carrots, and sunflowers.', 'We watered the seeds every morning before class.', 'By {June}, the sunflowers were taller than our teacher!', 'Growing a garden taught us to be patient.'],
            'Some people buy their vegetables at the store.', 3, 'Every week we pulled out the weeds so the plants had room to grow.', 'My favorite movie is about a talking dog.', 'Our class grew a garden.'],
        ['The Big Snow Day', ['Last {January}, our town got two feet of snow.', 'School was closed, so my brother and I ran outside.', 'We built a snow fort with thick walls and a tiny door.', 'Then our neighbors joined us for a snowball fight.', 'When our fingers were numb, we went inside for hot cocoa.', 'It was the best snow day I can remember.'],
            'My uncle lives in {Florida}, where it is warm.', 4, 'Our dog jumped through the drifts and came back covered in snow.', 'I like to eat spaghetti on {Fridays}.', 'Our town got a lot of snow.'],
        ['Learning to Ride', ['I learned to ride a bike when I was seven.', 'At first, I wobbled and fell into the grass.', "My dad ran beside me and held the back of the seat.", "One day, I looked back and saw that he wasn't holding on!", 'I pedaled all the way to the end of our street.', 'Now I ride my bike to school every day.'],
            'Bikes were invented about two hundred years ago.', 3, 'My knees were scraped, but I kept trying every afternoon.', 'My cousin is learning to play the drums.', 'I learned to ride a bike.'],
        ['Pancake Saturday', ['Every {Saturday}, my dad and I make pancakes.', 'First, we mix flour, milk, and eggs in a big bowl.', 'Dad heats the pan while I add blueberries to the batter.', 'When bubbles pop on top, Dad flips the pancakes.', 'We eat them with butter and maple syrup.', 'Pancake Saturday is my favorite part of the week.'],
            'Our car needs new tires.', 4, 'The kitchen fills with the sweet smell of warm butter.', 'I have a spelling test on {Monday}.', 'My dad and I make pancakes.'],
        ['Our Class Hamster', ['Our class hamster, {Peanut}, is full of energy.', 'At night, he runs for hours on his squeaky wheel.', 'He stuffs sunflower seeds into his cheeks to save for later.', 'In the morning, he is usually curled up asleep in his nest.', 'We take turns giving him fresh water and food.', 'Taking care of {Peanut} is a big job, but we love it.'],
            'Some people are afraid of snakes.', 3, 'He even chews on cardboard tubes to keep his teeth short.', 'My sister got a new pair of boots.', 'Our class has a hamster.'],
        ['The Thunderstorm', ['Last night, a loud thunderstorm woke me up.', 'Lightning flashed and lit up my whole room.', 'Then the thunder boomed so loudly that the windows rattled.', 'My little sister ran into my room and hid under the blanket.', 'I told her a funny story until the storm moved away.', 'By morning, the sky was clear and blue again.'],
            'I want to be a pilot when I grow up.', 4, 'Rain pounded on the roof like a hundred drums.', 'We are having tacos for dinner on {Tuesday}.', 'There was a thunderstorm.'],
        ['The Talent Show', ['Our school had its first talent show in {March}.', 'My friend {Amara} juggled four oranges at once.', 'Two fifth graders did a magic trick with a disappearing coin.', 'I played "Twinkle, Twinkle, Little Star" on the piano.', 'At the end, everyone stood up and clapped.', 'I hope we have another talent show next year.'],
            'The cafeteria serves pizza on {Fridays}.', 3, 'Our principal danced across the stage in a silly hat.', 'My grandma lives in a little blue house.', 'Our school had a talent show.'],
        ["Grandpa's Farm", ['Every summer, I visit my grandpa\'s farm in {Iowa}.', 'In the morning, I help him feed the chickens.', 'Then we pick sweet corn from the tall green rows.', 'In the afternoon, we fish in the muddy pond.', 'At night, we sit on the porch and listen to the frogs.', "My grandpa's farm is my favorite place in the world."],
            'Some farms grow apples instead of corn.', 4, 'The rooster crows so early that the sky is still dark.', 'My best friend has a pet lizard.', 'I visit my grandpa every summer.'],
        ['The Lost Puppy', ['On our walk home, {Ben} and I found a lost puppy.', 'It was shivering under a bench in the park.', 'We read the tag on its collar and saw a phone number.', 'My mom called the number, and a girl answered.', 'Ten minutes later, she ran up and hugged her puppy.', 'We were so glad that the puppy was safe at home.'],
            'Cats like to sleep in sunny spots.', 3, 'The girl said its name was {Biscuit} and thanked us again and again.', 'My uncle drives a big red truck.', 'We found a puppy.'],
        ['A Trip to the Aquarium', ['Our class took a trip to the aquarium in {May}.', 'First, we watched sharks glide through a giant tank.', 'Next, we touched a sea star in the touch pool.', 'Then a diver fed the sea turtles right in front of us.', 'At the end, we each got to pick a postcard at the gift shop.', 'I learned that the ocean is full of amazing animals.'],
            'My little brother is scared of the dark.', 4, 'The sea star felt bumpy and stiff, like a rubber toy.', 'We have a new flag at school.', 'We went to the aquarium.'],
        ['Making a Volcano', ['For the science fair, {Diego} and I made a volcano.', 'We shaped the mountain out of clay around a plastic bottle.', 'Then we painted it brown and green.', 'On the big day, we poured baking soda and vinegar into the bottle.', 'Foamy red lava bubbled over the top!', 'Everyone wanted to see our volcano erupt again.'],
            'Some people like to collect stamps.', 3, 'We added red food coloring so the foam looked like lava.', 'My aunt has three cats.', 'We made a volcano.'],
        ['Our Lemonade Stand', ['Last {July}, my sister and I opened a lemonade stand.', 'First, we squeezed twenty lemons and mixed the juice with sugar and water.', 'Then we painted a bright yellow sign for the stand.', 'Our neighbors lined up to buy cups on the hot afternoon.', 'By dinnertime, we had sold every drop and earned twelve dollars.', 'We decided to give half of the money to the animal shelter.'],
            'Oranges grow on trees in warm places.', 3, 'We dropped ice cubes into every cup so the lemonade stayed cold.', 'My cousin is learning to ride a skateboard.', 'My sister and I had a lemonade stand.'],
        ['The Spelling Bee', ['In {February}, I entered the school spelling bee.', 'For weeks, my mom quizzed me on hard words every night after dinner.', 'On the day of the bee, I stood on the stage with nine other students.', 'I spelled my first two words without any trouble.', 'In the last round, {Malik} and I were the only spellers left.', 'I did not win, but I was proud that I came in second place.'],
            'Bees can visit thousands of flowers in one day.', 4, 'My hands were so sweaty that I kept wiping them on my jeans.', 'My favorite sandwich is turkey and cheese.', 'I was in the spelling bee.'],
    ];

    // Drafts for the full revise + proofread task.
    const DRAFTS = [
        {
            title: 'The County Fair',
            draft: 'Last saturday my family went to the county fair. It was fun. We went on a lot of rides and ate good food. My brother got a goldfish. My cousin has a goldfish too, and its name is Bubbles. At night their were fireworks. It was a nice day',
            off: 'My cousin has a goldfish too, and its name is Bubbles.', errors: '<i>saturday</i> → Saturday, <i>their</i> → there, a missing period at the end',
            sample: 'Last Saturday, my family spent the whole day at the county fair. We screamed our way down the giant slide and spun in the teacups until we were dizzy. Then we shared a paper boat of salty french fries and a cloud of pink cotton candy. My little brother won a goldfish by tossing a ping-pong ball into a tiny bowl. When the sky grew dark, there were fireworks that burst over the Ferris wheel in sparkles of red and gold. It was the best day of our whole summer.',
        },
        {
            title: 'My Dog Rusty',
            draft: 'My dog rusty is a good dog. He is big and brown. Every morning he brings me my shoes. He also likes to play. My friend has a hamster named Gus. Rusty is the best dog becuase he is so nice to everyone',
            off: 'My friend has a hamster named Gus.', errors: '<i>rusty</i> → Rusty, <i>becuase</i> → because, a missing period at the end',
            sample: 'My dog Rusty is a loyal, gentle giant. He is as tall as a kitchen chair, with shaggy brown fur that smells like grass. Every morning, he trots into my room and drops my sneakers on the bed. After school, he chases tennis balls until his tongue flops out of his mouth. Rusty is the best dog in the world because he greets every visitor with a wagging tail and a happy bark.',
        },
        {
            title: 'The Science Museum',
            draft: 'Our class went to the science museum on friday. We saw a lot of stuff. There was a big dinosaur. We went in a room with a pretend earthquake. The bus had green seats. i liked the planet show the best. It was really cool',
            off: 'The bus had green seats.', errors: '<i>friday</i> → Friday, <i>i</i> → I, a missing period at the end',
            sample: 'On Friday, our class explored the science museum downtown. In the first hall, a Tyrannosaurus rex skeleton towered over us, its teeth as long as bananas. Next, we stood in a shaking room that showed how an earthquake feels, and we had to grab the railing. I liked the planet show best, because the ceiling turned into a sky full of spinning planets and glowing moons. It was the most amazing field trip of the year.',
        },
        {
            title: 'Making Cookies',
            draft: 'Yesterday me and my mom made cookies. We put the stuff in a bowl. Then we mixed it. Mom put them in the oven. My uncle is a chef in a restaurant. The cookies were good. We gave some to are neighbor mrs. Diaz.',
            off: 'My uncle is a chef in a restaurant.', errors: '<i>me and my mom</i> → my mom and I, <i>are</i> → our, <i>mrs.</i> → Mrs.',
            sample: 'Yesterday, my mom and I baked chocolate chip cookies. First, we stirred butter, sugar, flour, and eggs together in a big yellow bowl. Then I dropped spoonfuls of dough onto the pan, and Mom slid it into the hot oven. Soon the whole kitchen smelled sweet and buttery. The cookies came out warm and gooey in the middle. We wrapped a stack of them in a napkin and gave them to our neighbor, Mrs. Diaz, who smiled from ear to ear.',
        },
        {
            title: 'A Rainy Day',
            draft: 'It rained all day on sunday. We couldnt go outside. We played games and stuff. Then we made a fort. My sister has a new bike. The fort was big. it was a fun day after all.',
            off: 'My sister has a new bike.', errors: '<i>sunday</i> → Sunday, <i>couldnt</i> → couldn\'t, <i>it</i> → It',
            sample: 'Rain drummed on the windows all day on Sunday. We couldn\'t go outside, so my sister and I pulled out our favorite board games. After three rounds of checkers, we built a fort out of couch cushions and Grandma\'s old quilts. It was big enough for both of us, a flashlight, and a bowl of popcorn. Inside, we told spooky stories while the rain kept pouring. It turned out to be a cozy, happy day after all.',
        },
        {
            title: 'My Soccer Game',
            draft: 'On saturday I had a soccer game. It was a big game. We were loseing at first. Then I kicked the ball and made a goal. My coach has a red car. Everyone was happy. We won the game, 3 to 2',
            off: 'My coach has a red car.', errors: '<i>saturday</i> → Saturday, <i>loseing</i> → losing, a missing period at the end',
            sample: 'On Saturday, my team played the toughest game of the season. By halftime, we were losing 2 to 1, and my legs felt like jelly. With three minutes left, Ana passed me the ball. I dribbled past two defenders and blasted a shot into the corner of the net. My teammates piled on top of me, cheering and laughing. We won the game, 3 to 2, and I will never forget that goal.',
        },
        {
            title: 'The Beach',
            draft: 'Last summer we went to the beach in florida. The water was nice. We saw some fish. My brother made a sand castle. Some beaches have black sand. we ate sandwiches for lunch. It was a good trip',
            off: 'Some beaches have black sand.', errors: '<i>florida</i> → Florida, <i>we</i> → We, a missing period at the end',
            sample: 'Last summer, my family spent a week at a beach in Florida. The warm, clear water was the color of a green marble. When I put on my goggles, I spotted a school of silver fish darting around my feet. My little brother built a sand castle with a moat that filled up every time a wave rolled in. At lunch, we munched sandy turkey sandwiches under a striped umbrella. It was the best trip our family has ever taken.',
        },
        {
            title: 'My Best Friend',
            draft: 'My best friend is named kai. He is nice. We like to do things together. We ride bikes and play video games. Kai has a brother. I like pizza. Kai is a good friend becuase he always helps me',
            off: 'I like pizza.', errors: '<i>kai</i> → Kai, <i>becuase</i> → because, a missing period at the end',
            sample: 'My best friend, Kai, is the kindest person I know. He always saves me a seat on the bus and shares his crunchy pretzels. After school, we race our bikes down Hill Street and build forts in his backyard. On rainy days, we invent new levels for our favorite video game. Last week, when I forgot my lunch, Kai gave me half of his sandwich without even being asked. Kai is a true friend because he always helps me.',
        },
        {
            title: 'The Class Play',
            draft: 'Our class put on a play in may. I was the wolf. I was nervous. My costume was good. The gym floor is made of wood. Everybody clapped at the end. it was the best day of the year',
            off: 'The gym floor is made of wood.', errors: '<i>may</i> → May, <i>it</i> → It, a missing period at the end',
            sample: 'In May, our class put on a play of "The Three Little Pigs," and I was the Big Bad Wolf. My stomach did flips while I waited behind the curtain. My costume had fuzzy gray ears, a long bushy tail, and giant furry paws. When I growled, "I\'ll huff and I\'ll puff!" the whole audience laughed. At the end, everyone clapped and cheered so loudly that the stage shook. It was the best day of the whole school year.',
        },
        {
            title: 'Planting a Tree',
            draft: 'On earth day, my dad and I planted a tree. We dug a big hole. It was hard. Then we put the tree in and added dirt. My dad likes to watch baseball. We gave the tree lots of water. Now we check on it evry day',
            off: 'My dad likes to watch baseball.', errors: '<i>earth day</i> → Earth Day, <i>evry</i> → every, a missing period at the end',
            sample: 'On Earth Day, my dad and I planted a maple tree in our front yard. We took turns digging a hole as deep as my knees, and the hard, rocky dirt made my arms ache. Then we lowered the little tree into the hole and patted fresh soil around its roots. We soaked the ground with two full buckets of water. Now I check on our tree every day, and last week I spotted its first new leaf.',
        },
        {
            title: 'Ice Skating',
            draft: 'Last winter my aunt took me ice skating at frost pond. I fell a lot. The ice was cold. My aunt helt my hand. Hockey players wear helmets. By the end i could skate by myself. It was fun!',
            off: 'Hockey players wear helmets.', errors: '<i>frost pond</i> → Frost Pond, <i>helt</i> → held, <i>i</i> → I',
            sample: 'Last winter, my aunt took me ice skating at Frost Pond. The ice was smooth, gray, and so cold that I could see my breath. At first, my feet slid in every direction, and I landed on my bottom five times. My aunt held my hand and showed me how to push and glide. By the end of the afternoon, I could skate all the way around the pond by myself. I can\'t wait to go back next winter!',
        },
        {
            title: "Grandma's Garden",
            draft: 'My grandma has a big garden in her backyard. It is nice. She grows tomatos, beans, and stuff. Every july we pick the vegetables together. My cousin plays the trumpet. Then Grandma makes soup. It is good',
            off: 'My cousin plays the trumpet.', errors: '<i>tomatos</i> → tomatoes, <i>july</i> → July, a missing period at the end',
            sample: 'My grandma\'s backyard garden is like a jungle of vegetables. Bright red tomatoes hang from tall vines, and green beans curl around wooden poles. Every July, we pick the ripe vegetables together and fill two baskets to the top. Then Grandma simmers them into a thick soup that makes the whole house smell like summer. Her garden soup is the most delicious meal I know.',
        },
        {
            title: 'Field Day',
            draft: 'Field day was on friday. We did a lot of races. I was in the sack race. I fell down, but I got up. My sister is in first grade. My team won the tug-of-war. We was so happy',
            off: 'My sister is in first grade.', errors: '<i>friday</i> → Friday, <i>We was</i> → We were, a missing period at the end',
            sample: 'Field day was on Friday, and the playground buzzed with excitement. In the sack race, I hopped like a kangaroo until I tripped and tumbled into the grass. I jumped right back up and crossed the finish line in third place. Later, my team dug our heels into the dirt and pulled the tug-of-war rope with all our strength. When the other team stumbled over the line, we cheered until our voices were hoarse.',
        },
    ];
    const ARMS_ORG = '<table class="la-organizer"><tr><th>A — Add (what details?)</th><th>R — Remove (which sentence?)</th></tr><tr><td></td><td></td></tr><tr><th>M — Move (anything out of order?)</th><th>S — Substitute (weak word → strong word)</th></tr><tr><td></td><td></td></tr></table>';

    const PLANS = [
        ['Sports', 'My first soccer goal', ['Losing 2 to 1 at halftime', 'Ana passed me the ball', 'The shot went into the corner'],
            'The day I scored my first soccer goal, my legs were shaking. Our team was losing 2 to 1, and there were only three minutes left. Ana passed me the ball near the side of the field. I dribbled past one defender, took a deep breath, and kicked as hard as I could. The ball sailed into the corner of the net! My whole team piled on top of me, and I could not stop grinning.'],
        ['Animals', 'How my cat hunts for toys', ['Crouches low and wiggles', 'Pounces on the toy mouse', 'Carries it to my bed'],
            'My cat, Pepper, hunts her toys like a tiny tiger. First, she crouches low behind the couch and wiggles her back end. Then she pounces on her gray toy mouse and bats it across the floor. When she finally "catches" it, she carries it proudly to my bed and drops it on my pillow. Pepper may live in an apartment, but she is a hunter at heart.'],
        ['Food', 'Making tacos with my family', ['Grandpa cooks the beans', 'I chop tomatoes and lettuce', 'Everyone builds their own taco'],
            'Taco night is the best night of the week at my house. Grandpa cooks a big pot of spicy beans, and the whole kitchen smells like cumin. I chop tomatoes and lettuce while my sister grates a mountain of cheese. Then everyone builds their own taco at the table. Mine always has too much cheese, but that is how I like it!'],
        ['Weather', 'The night the power went out', ['Thunder and a loud pop', 'We lit candles', 'We played cards and told stories'],
            'The night the power went out, our house became a cave. A loud clap of thunder boomed, and then every light went dark with a pop. Dad found the flashlight, and Mom lit three candles on the kitchen table. We played cards and told stories in the flickering light until we got sleepy. It was the coziest storm I can remember.'],
        ['School', 'Our class pet, a turtle named Speedy', ['Eats lettuce and worms', 'Basks under a warm lamp', 'Takes turns going home with us'],
            'Our class turtle, Speedy, is the slowest and friendliest member of Room 12. He munches lettuce and the occasional worm while we watch. Most of the day, he basks on a rock under his warm lamp with his legs stretched out. On weekends, a different student takes him home in his tank. Speedy may be slow, but he is the heart of our classroom.'],
        ['Holidays', 'Lighting the candles with my grandmother', ['We set up the candles', 'Grandma tells a story', 'The flames glow in the window'],
            'Every winter, I light holiday candles with my grandmother. We set the candles in a straight row on the windowsill. While I strike the match, Grandma tells me a story about when she was a girl. Then we watch the little flames glow against the dark window. That quiet moment with my grandmother is my favorite part of the whole holiday.'],
        ['Space', 'What astronauts eat in space', ['Food comes in pouches', 'Tortillas instead of bread', 'Drinks through a straw'],
            'Astronauts have to eat in a very special way in space. Most of their food comes in sealed pouches so crumbs do not float around the station. They eat tortillas instead of bread because bread makes crumbs that could get into the machines. Even drinks come in bags with straws. Eating in space takes careful planning!'],
        ['Music', 'My first piano recital', ['Practiced every day for a month', 'Hands shook on stage', 'Everyone clapped at the end'],
            'My first piano recital was scary and exciting at the same time. I had practiced my song every day for a whole month. When I sat down on the stage, my hands were shaking and the bright lights made me squint. I took a deep breath and played every note. When I finished, the audience clapped, and my grandma cheered the loudest of all.'],
        ['Nature', 'Watching a spider build its web', ['Started with one thread', 'Spun circles around and around', 'Waited in the middle'],
            'One morning, I watched a spider build a web outside our kitchen window. It started by letting out one long silky thread that drifted to a branch. Then it spun circles around and around, getting smaller each time. When the web was done, the spider sat very still in the middle, waiting for breakfast. I never knew a tiny spider could be such an amazing builder.'],
        ['Friends', 'How I met my best friend', ['First day at a new school', 'She asked me to play four square', 'We have been friends ever since'],
            'I met my best friend on my very first day at a new school. I was standing alone by the fence at recess, feeling nervous. A girl with a purple backpack walked over and asked if I wanted to play four square. We played until the bell rang and laughed the whole time. We have been best friends ever since that day.'],
        ['Travel', 'Our tent in the rainstorm', ['Set up the tent by the lake', 'Rain leaked through the roof', 'We moved into the car and laughed'],
            'Our camping trip turned into an adventure when a rainstorm hit. We had set up our tent right next to the lake. In the middle of the night, cold drops started leaking through the roof and onto my sleeping bag. We grabbed our pillows and ran to the car, soaked and giggling. We slept in the car that night, and it is now our family\'s favorite story.'],
        ['Hobbies', 'The geode I cracked open', ['Looked like a plain gray rock', 'Dad helped me tap it with a hammer', 'Purple crystals inside'],
            'The best rock in my collection looked boring at first. It was a lumpy gray ball about the size of an orange. Dad helped me wrap it in a towel and tap it gently with a hammer. When it cracked in half, I gasped. Inside, hundreds of purple crystals sparkled like a hidden treasure.'],
    ];
    const PLAN_ORG = '<table class="la-organizer"><tr><th>Big topic</th><th>Smaller topic</th><th>Just-right topic (one paragraph)</th></tr><tr><td></td><td></td><td></td></tr><tr><th>Detail 1</th><th>Detail 2</th><th>Detail 3</th></tr><tr><td></td><td></td><td></td></tr></table>';

    // ── Peer conference comments ──
    const NOT_HELPFUL = ['It\'s good.', 'Fix it.', 'I don\'t like it.', 'This is boring.', 'Nice job!', 'Make it better.', 'It\'s fine, I guess.',
        'You should just start over.', 'I would never write about cats.', 'Change some stuff.', 'Mine is better.', 'Cool.', 'It needs more.',
        'I didn\'t read all of it, but it looks okay.', 'Write about something else.', 'Too long.', 'Whatever you want is fine.', 'I stopped reading after the first line.'];
    const HELPFUL = {
        Praise: ['I could really picture the storm when you said the windows rattled.', 'Your first sentence about the snake in the mailbox made me want to keep reading.',
            'Using "First," "Next," and "Finally" made your steps easy to follow.', 'The part where your dog stole the pie made me laugh out loud.',
            'Your fact that sharks are older than dinosaurs surprised me.', 'The word "crept" really shows how quietly you moved.',
            'Your ending circled back to the lost mitten, and that was clever.', 'The dialogue sounded just like real kids talking.'],
        Question: ['What happened to the dog after the storm?', 'How did you feel when you crossed the finish line?', 'Where were you when you heard the noise?',
            'How much flour do you need in step 2?', 'Who was the girl at the bus stop?', 'Why did your brother hide the key?',
            'What did the cave smell like?', 'How long did it take the seeds to sprout?'],
        Suggestion: ['Your opinion about cute penguins doesn\'t belong in a report, so maybe cut that sentence.', 'Try adding what the bakery smelled like.',
            'You could move the sentence about lunch so the events are in order.', 'Maybe start with the moment the canoe tipped instead of with breakfast.',
            'You could use a stronger word than "went" in the second sentence.', 'Try ending with what you learned from the race.',
            'You might split the very long second sentence into two.', 'Try telling the steps in the order you really did them.'],
    };
    const PART_LABEL = { Praise: 'Something I liked (praise)', Question: 'A question', Suggestion: 'A suggestion' };
    const PART_LIST = ['Praise', 'Question', 'Suggestion'].map(k => PART_LABEL[k]);
    const HELP_ITEMS = Object.entries(HELPFUL).flatMap(([k, l]) => l.map(c => [c, k]));

    // ── Genre checklists before publishing ──
    const GENRE = {
        'personal narrative': ['Shows how I felt', 'Focuses on one event', 'Dialogue between characters', 'An ending that tells what I learned', 'A hook that pulls the reader into the story', 'A problem and how it was solved'],
        'how-to': ['A list of materials', 'Numbered steps', 'One action in each step', 'Exact amounts (one cup, two inches)', 'A title that starts with "How to"', 'Tips for what to do if something goes wrong'],
        report: ['Facts from more than one source', 'A list of sources at the end', 'Facts sorted under subheadings', 'A closing that sums up the main facts', 'Facts in my own words, not copied', 'Diagrams or charts with labels'],
        'opinion piece': ['My opinion stated clearly', 'Reasons that support my opinion', 'Strongest reason saved for last', 'A call to action', 'An answer to what the other side might say', 'Persuasive words such as should and must'],
    };
    const GENRES = Object.keys(GENRE);

    LA.register({
        course: 'writing',
        id: 7,
        goals: [
            'Name the five steps of the writing process in order — <b>prewrite, draft, revise, proofread, publish</b> — and tell what a writer does in each one.',
            'Tell <b>revising</b> (make it <i>better</i>: ARMS) from <b>proofreading</b> (make it <i>correct</i>: CUPS).',
            'Narrow a topic that is too big into one that fits a paragraph.',
            'Read and use <b>proofreading marks</b>, and fix capital, usage, punctuation and spelling mistakes.',
            'Take a short piece of your own writing all the way from idea to final copy.',
        ],
        reminder: 'Prewrite → Draft → Revise (ARMS: Add, Remove, Move, Substitute — make it better) → Proofread (CUPS: Capitals, Usage, Punctuation, Spelling — make it correct) → Publish.',
        tutorial: [
            {
                h: 'Real writers do it in steps',
                html: `<p>Nobody writes a perfect story in one try — not even famous authors. Writers work in <b>five steps</b>. Each
                    step has one job, so you never have to do everything at once.</p>
                    <table><tr><th>Step</th><th>The job</th><th>Ask yourself</th></tr>
                    <tr><td>1. <b>Prewrite</b></td><td>Choose a topic and plan.</td><td>What will I write about? Who will read it? What do I know?</td></tr>
                    <tr><td>2. <b>Draft</b></td><td>Get your ideas down in sentences.</td><td>Did I get all my ideas on paper?</td></tr>
                    <tr><td>3. <b>Revise</b></td><td>Make the writing <b>better</b>.</td><td>Is it clear? Interesting? In order? On topic?</td></tr>
                    <tr><td>4. <b>Proofread</b> (edit)</td><td>Make the writing <b>correct</b>.</td><td>Are capitals, punctuation and spelling right?</td></tr>
                    <tr><td>5. <b>Publish</b></td><td>Make a final copy and share it.</td><td>Is it neat? Who will I share it with?</td></tr></table>
                    <div class="la-key">A memory trick: <b>P</b>lease <b>D</b>on't <b>R</b>ush <b>P</b>rinting <b>P</b>apers → <b>P</b>rewrite, <b>D</b>raft, <b>R</b>evise, <b>P</b>roofread, <b>P</b>ublish.</div>
                    <div class="la-tip">The steps can loop. While revising, you might get a new idea and go back to planning. That is normal!</div>`,
            },
            {
                h: 'Step 1 — Prewrite: choose, narrow and plan',
                html: `<p><b>Prewriting</b> is thinking time. You choose a topic, decide your <b>purpose</b> (to entertain, inform, explain or
                    persuade) and your <b>audience</b> (who will read it), and gather ideas.</p>
                    <p><b>Narrow your topic.</b> A topic like <i>animals</i> is far too big — whole books are written about it! Make it
                    smaller and smaller until it fits a paragraph:</p>
                    <div class="la-rule">Animals → Pets → Dogs → <b>How I taught my dog to sit</b></div>
                    <p>Then plan with an organizer: a <b>list</b>, a <b>web</b> (topic in the middle, ideas around it), a <b>story map</b>
                    (beginning, middle, end), a <b>timeline</b>, or a <b>five-senses chart</b>.</p>
                    <div class="la-warn"><b>Common mistake:</b> picking a topic that is too big. "Sports" gives you a list of facts. "The day I
                    scored my first goal" gives you a real story.</div>
                    <div class="la-tip"><b>Writing to a prompt on a test?</b> Spend two minutes on a <b>scratch plan</b> before you write:
                    <i>What happened? When? Where?</i> then one line each for <b>Beginning / Middle / End</b> — and a possible <b>title</b>.
                    Four short lines save you from getting lost halfway through.</div>`,
            },
            {
                h: 'Step 2 — Draft: get it down',
                html: `<p>A <b>draft</b> is your first try. Turn your plan into sentences and paragraphs. Some writers call it a
                    <b>sloppy copy</b> — and that is okay! Mistakes are allowed in a draft.</p>
                    <ul><li>Follow your plan so you stay on topic.</li>
                    <li><b>Skip every other line.</b> You will need room for changes.</li>
                    <li>Do not stop to fix every spelling. Circle a word you are unsure of and keep going.</li></ul>
                    <div class="la-key">In a draft, ideas come first. Fixing comes later.</div>`,
            },
            {
                h: 'Step 3 — Revise with ARMS: make it better',
                html: `<p><b>Revising</b> means "seeing again." Reread your draft like a reader and make the <b>ideas, words and order</b>
                    better. Use <b>ARMS</b>:</p>
                    <table><tr><th>ARMS</th><th>What you do</th><th>Before → After</th></tr>
                    <tr><td><b>A</b>dd</td><td>Add details, examples, senses, dialogue</td><td>We ate lunch. → We ate lunch <span class="hl1">on a blanket under the oak tree</span>.</td></tr>
                    <tr><td><b>R</b>emove</td><td>Take out sentences that are off topic or repeated, and extra words</td><td>Owls hunt at night. <s>My uncle fishes at night.</s> Owls fly silently.</td></tr>
                    <tr><td><b>M</b>ove</td><td>Put ideas in a better order (time, space, importance)</td><td>Finally, we ate. First, we baked. → <span class="hl3">First, we baked. Finally, we ate.</span></td></tr>
                    <tr><td><b>S</b>ubstitute</td><td>Swap weak words for strong ones</td><td>The dog <s>went</s> <span class="hl2">dashed</span> across the yard.</td></tr></table>
                    <p>Also ask: Does my beginning grab the reader? Does my ending wrap it up? Do my sentences flow when I read them aloud?</p>
                    <div class="la-warn"><b>Revising is not recopying.</b> If your "revised" version has the exact same words, only neater,
                    you have not revised yet.</div>
                    <p><b>Get a second pair of eyes: the peer conference.</b> Trade drafts with a partner. Read carefully, then give three things:</p>
                    <table><tr><th>Give…</th><th>Helpful</th><th>Not helpful</th></tr>
                    <tr><td>one thing you <b>liked</b></td><td>"I could picture the storm when you said the windows rattled."</td><td>"It's good."</td></tr>
                    <tr><td>one <b>question</b></td><td>"What happened to the dog after the storm?"</td><td>"Huh?"</td></tr>
                    <tr><td>one <b>suggestion</b></td><td>"Your opinion about cute penguins doesn't belong in a report."</td><td>"Fix it."</td></tr></table>
                    <div class="la-tip">Helpful comments are <b>kind</b> and <b>specific</b>: they point to an exact part of the writing. The writer decides which suggestions to use.</div>`,
            },
            {
                h: 'Step 4 — Proofread with CUPS: make it correct',
                html: `<p><b>Proofreading</b> (also called <b>editing</b>) means hunting for mistakes so readers do not get lost. Check <b>CUPS</b>:</p>
                    <table><tr><th>CUPS</th><th>Look for…</th><th>Mistake → Fix</th></tr>
                    <tr><td><b>C</b>apitals</td><td>First word of a sentence, names, places, days, months, the word I</td><td>on monday → On Monday</td></tr>
                    <tr><td><b>U</b>sage</td><td>The right word: to/too/two, their/there, your/you're, a/an, than/then; verbs that match</td><td>It was to hot. → It was too hot.</td></tr>
                    <tr><td><b>P</b>unctuation</td><td>End marks, commas, apostrophes, quotation marks</td><td>I cant go. → I can't go.</td></tr>
                    <tr><td><b>S</b>pelling</td><td>Words written with the wrong letters</td><td>becuase → because</td></tr></table>
                    <div class="la-tip"><b>Usage or spelling?</b> If the wrong word is a <i>real word</i> used in the wrong place (<i>their</i> for
                    <i>there</i>), it is a <b>usage</b> mistake. If it is not a real word at all (<i>freind</i>), it is a <b>spelling</b> mistake.</div>
                    <div class="la-tip"><b>Proofreading tricks:</b> check <b>one kind of mistake per read</b> (first capitals, then end marks…);
                    <b>read aloud</b> — your ears catch what your eyes skip; read <b>backward</b>, one word at a time, to catch spelling.</div>
                    <p><b>Proofread in passes.</b> Read the draft several times, hunting for just one thing each time:</p>
                    <ol><li><b>Pass 1 — Capitals:</b> every sentence start, every name, the word <i>I</i>.</li>
                    <li><b>Pass 2 — Punctuation:</b> an end mark after every sentence, commas, apostrophes.</li>
                    <li><b>Pass 3 — Spelling and usage:</b> slide a ruler or card under each line so you see one line at a time, and point to each word.</li></ol>
                    <div class="la-key">Hunting for everything at once is how mistakes slip by. One pass, one target!</div>`,
            },
            {
                h: 'Proofreading marks',
                html: `<p>Editors use quick marks instead of rewriting. Learn these and you can edit any paper.</p>
                    <table><tr><th>Mark</th><th>Meaning</th><th>Example</th></tr>
                    <tr><td>≡ under a letter</td><td>Make it a capital</td><td>${wrapMarks(`${M.capital('m')}aria`)}</td></tr>
                    <tr><td>/ through a letter</td><td>Make it lowercase</td><td>${wrapMarks(`a ${M.lower('B')}lack cat`)}</td></tr>
                    <tr><td>^ with a word above</td><td>Insert (add) a word</td><td>${wrapMarks(`the ${M.insert('red')}pen`)}</td></tr>
                    <tr><td>^ with a comma above</td><td>Add a comma</td><td>${wrapMarks(`Yes${M.comma()} I can`)}</td></tr>
                    <tr><td>⊙</td><td>Add a period</td><td>${wrapMarks(`It was late${M.period()}`)}</td></tr>
                    <tr><td>line through, with a loop</td><td>Delete (take out)</td><td>${wrapMarks(`I love to ${M.del('to')} read`)}</td></tr>
                    <tr><td>circle + sp</td><td>Fix the spelling</td><td>${wrapMarks(`my ${M.spell('hous')}`)}</td></tr>
                    <tr><td>¶</td><td>Start a new paragraph</td><td>${wrapMarks(`${M.para()}The next day…`)}</td></tr>
                    <tr><td>#</td><td>Add a space</td><td>${wrapMarks(`I${M.space()}like pizza`)}</td></tr>
                    <tr><td>⁀</td><td>Close up the space</td><td>${wrapMarks(`foot ${M.close()} ball`)}</td></tr></table>`,
            },
            {
                h: 'Step 5 — Publish and share',
                html: `<p>Now make a <b>final copy</b> with all your changes — neat, typed or in your best handwriting — and share it.</p>
                    <p>Before you publish, check the <b>features of your kind of writing</b>:</p>
                    <table><tr><th>Personal narrative</th><th>How-to</th><th>Report</th></tr>
                    <tr><td>told with <i>I</i> and <i>me</i>; shows feelings; one event in time order; an ending that reflects</td>
                    <td>materials list; numbered steps; order words; exact amounts</td>
                    <td>a main idea; facts from more than one source, in your own words; a conclusion</td></tr></table>
                    <div class="la-chips"><span>read it to the class</span><span>class book</span><span>bulletin board</span><span>mail it</span><span>school newspaper</span><span>class website</span><span>family night</span></div>
                    <div class="la-warn"><b>Classic mix-ups:</b> fixing spelling before your ideas are good (revise first, then proofread);
                    thinking a neat copy is a revision; and skipping proofreading on the final copy — new mistakes can sneak in while you copy!</div>`,
            },
            {
                h: 'Putting it together',
                html: `<ol><li><b>Prewrite:</b> narrow the topic, decide purpose and audience, fill an organizer.</li>
                    <li><b>Draft:</b> write fast on every other line. Mistakes are okay.</li>
                    <li><b>Revise (ARMS):</b> Add details, Remove off-topic or repeated parts, Move ideas into order, Substitute strong words.</li>
                    <li><b>Proofread (CUPS):</b> Capitals, Usage, Punctuation, Spelling — one kind at a time, out loud.</li>
                    <li><b>Publish:</b> neat final copy, then share it.</li></ol>
                    <div class="la-model"><p><b>Draft:</b> we went to the park it was fun.</p>
                    <p><b>Revised:</b> we raced our scooters to Maple Park and played tag until dark.</p>
                    <p><b>Proofread &amp; published:</b> We raced our scooters to Maple Park and played tag until dark.</p></div>`,
            },
        ],
        summary: [
            { topic: 'The five steps', points: ['Prewrite → Draft → Revise → Proofread → Publish', '"Please Don\'t Rush Printing Papers"', 'Narrow a big topic until it fits'] },
            { topic: 'Revise = better (ARMS)', points: ['Add details', 'Remove off-topic or repeated parts', 'Move ideas into order', 'Substitute strong words', 'Peer conference: one thing you liked, one question, one suggestion'] },
            { topic: 'Proofread = correct (CUPS)', points: ['Capitals, Usage, Punctuation, Spelling', 'Real word in the wrong place = usage; not a word = spelling', 'One kind of mistake per read; read aloud'] },
            { topic: 'Marks', points: ['≡ capital, / lowercase, ^ insert, ⊙ period', 'line + loop delete, circle + sp spelling, ¶ new paragraph'] },
        ],
        examples: [
            { title: 'Which step?', q: 'Ana circles words she is not sure how to spell and checks them in a dictionary. Which step is she on?', steps: ['Is she planning? No — she already has writing.', 'Is she making the writing <i>better</i> (ideas, words, order)? No.', 'She is making it <i>correct</i> — spelling is the S in CUPS.'], answer: '<b>Proofread</b>' },
            { title: 'Revise or proofread?', q: 'Leo changed "The dog went across the yard" to "The dog dashed across the yard." Did he revise or proofread?', steps: ['Was anything wrong with capitals, punctuation or spelling? No — the first sentence was correct.', 'He swapped a weak word for a stronger one. That is the S in ARMS: Substitute.', 'Making writing better = revising.'], answer: '<b>Revise</b> (Substitute)' },
            { title: 'Narrow the topic', q: 'Which topic is narrow enough for one paragraph? (A) Weather (B) Storms (C) The night the power went out (D) Thunderstorms', steps: ['Weather and Storms could fill a whole book.', 'Thunderstorms is smaller, but still lots of facts.', '"The night the power went out" is one event you can tell in a paragraph.'], answer: '<b>(C)</b> The night the power went out' },
            { title: 'Read a proofreading mark', q: `What does the mark tell the writer to do? ${wrapMarks(`I love to ${M.del('to')} read books.`)}`, steps: ['The word <i>to</i> is written twice.', 'A line through a word with a little loop is the delete mark.', 'Take out the extra <i>to</i>: "I love to read books."'], answer: '<b>Delete (take out) the extra word.</b>' },
            { title: 'Find 3 mistakes', q: 'Rewrite correctly. It has 1 capital letter, 1 spelling mistake and 1 punctuation mistake: <i>on Saturday, Maya and I rode our bikes to the libary</i>', steps: ['Capitals: the first word <i>on</i> → <i>On</i>.', 'Spelling: <i>libary</i> → <i>library</i> (say it slowly: li-BRAR-y).', 'Punctuation: it is a statement, so add a period.'], answer: '<b>On Saturday, Maya and I rode our bikes to the library.</b>' },
            { title: 'Which ARMS move?', q: 'Before: "Owls hunt at night. My uncle likes to fish at night. Owls fly silently." After: "Owls hunt at night. Owls fly silently." Which ARMS move did the writer make?', steps: ['Compare: what changed? A sentence is gone.', 'The sentence about the uncle is not about owls — it is off topic.', 'Taking out an off-topic sentence is <b>R</b>emove.'], answer: '<b>Remove</b>' },
            { title: 'Usage or spelling?', q: 'What kind of mistake is in this sentence? <i>We went inside because it was to hot.</i>', steps: ['Every word is a real word, so it is not a spelling mistake.', '<i>to</i> is the wrong word — the sentence needs <i>too</i> (meaning "very").', 'Using a real word in the wrong place is a usage mistake.'], answer: '<b>Usage</b>' },
            { title: 'Helpful comment?', q: 'Is this a helpful comment on a draft? <i>"Fix it."</i>', steps: ['Does it name a part of the writing? No.', 'Does it say what to change or why? No.', 'The writer cannot use it.'], answer: '<b>Not helpful</b> — a helpful comment is specific: "You could use a stronger word than <i>went</i> in the second sentence."' },
        ],
        practice: [
            {
                id: 'which-step', name: 'Which step is it?', level: 1,
                directions: 'Read what the writer does. Circle the step of the writing process.',
                gen(rng) {
                    const step = rng.pick(STEPS);
                    const act = rng.pick(ACT[step]);
                    const name = nameFor(act);
                    return {
                        q: `${name} ${endDot(fixPronoun(act, name))} Which step is this?`,
                        ans: LA.mc(null, step, STEPS, { keepOrder: true, inline: true }),
                        hint: 'Planning before writing? First try in sentences? Making it better? Making it correct? Sharing the final copy?',
                        sol: {
                            Prewrite: 'Choosing, narrowing, gathering and planning ideas happens <b>before</b> the first draft — that is prewriting.',
                            Draft: 'Writing the ideas in sentences for the first time, mistakes and all, is <b>drafting</b>.',
                            Revise: 'Changing ideas, words or order to make the writing <b>better</b> is revising (ARMS).',
                            Proofread: 'Fixing capitals, usage, punctuation or spelling to make the writing <b>correct</b> is proofreading (CUPS).',
                            Publish: 'Making a final copy and <b>sharing</b> it with readers is publishing.',
                        }[step],
                    };
                },
            },
            {
                id: 'revise-or-proofread', name: 'Revise or proofread?', level: 1,
                directions: 'Did the writer REVISE (make it better) or PROOFREAD (make it correct)? Circle one.',
                gen(rng) {
                    const kind = rng.pick(['Revise', 'Proofread']);
                    const raw = rng.pick(CHANGE[kind]);
                    const name = nameFor(raw);
                    const ch = fixPronoun(raw, name);
                    return {
                        q: `${name} ${endDot(ch)}`,
                        ans: LA.mc(null, kind, ['Revise', 'Proofread'], { keepOrder: true, inline: true }),
                        hint: 'Was the old version actually wrong (capitals, usage, punctuation, spelling)? Or was it correct but could be better?',
                        sol: kind === 'Revise' ? 'The old version was not wrong — this change makes the ideas, words or order <b>better</b>. That is revising (ARMS).'
                            : 'This fixes a mistake in capitals, usage, punctuation or spelling, so it makes the writing <b>correct</b>. That is proofreading (CUPS).',
                    };
                },
            },
            {
                id: 'mark-meaning', name: 'What does the mark mean?', level: 1,
                directions: 'Look at the red proofreading mark. Circle what it tells the writer to do.',
                gen(rng) {
                    const type = rng.pick(Object.keys(MK));
                    const m = marked(type, rng);
                    const wrong = rng.sample(Object.keys(MARKNAME).filter(t => t !== type), 3).map(t => MARKNAME[t]);
                    return {
                        q: `What does the red mark tell the writer to do?<br>${wrapMarks(m.html)}`,
                        ans: LA.mc(rng, MARKNAME[type], wrong),
                        hint: 'Find the red mark. Is it under a letter, through a letter or word, above a caret (^), a circle, or a symbol like ⊙, ¶, # or ⁀?',
                        sol: WHYMARK[type],
                    };
                },
            },
            {
                id: 'helpful-comment', name: 'Helpful comment or not?', level: 1,
                directions: 'A classmate wrote this comment on a draft. Is it helpful? Circle the answer.',
                gen(rng) {
                    const good = rng.bool();
                    const c = good ? rng.pick(HELP_ITEMS)[0] : rng.pick(NOT_HELPFUL);
                    return {
                        q: `"${c}"`,
                        ans: LA.choice2(good ? 'Helpful' : 'Not helpful', ['Helpful', 'Not helpful']),
                        hint: 'A helpful comment is kind and SPECIFIC: it names a part of the writing, asks about it, or suggests one change.',
                        sol: good ? 'Helpful: it points to a specific part of the writing, so the writer knows exactly what worked or what to try.' : 'Not helpful: it is too vague (or unkind) for the writer to know what to keep or change.',
                    };
                },
            },
            {
                id: 'conference-part', name: 'Praise, question or suggestion?', level: 2,
                directions: 'In a peer conference you say one thing you liked, ask one question and give one suggestion. Which one is each comment?',
                gen(rng) {
                    const [c, k] = rng.pick(HELP_ITEMS);
                    return {
                        q: `"${c}"`,
                        ans: LA.mc(null, PART_LABEL[k], PART_LIST, { keepOrder: true }),
                        hint: 'Does it name something that worked, ask for more information, or tell the writer something to try?',
                        sol: { Praise: 'It names a specific thing that worked well — praise.', Question: 'It asks the writer for information a reader wants to know — a question.', Suggestion: 'It tells the writer one specific thing to try — a suggestion.' }[k],
                    };
                },
            },
            {
                id: 'genre-check', name: 'Check before you publish', level: 2,
                directions: 'Before publishing, writers check the features of their kind of writing. Circle the item that belongs on the checklist.',
                gen(rng) {
                    const g = rng.pick(GENRES);
                    const right = rng.pick(GENRE[g]);
                    const others = rng.sample(GENRES.filter(x => x !== g), 2);
                    const wrong = others.map(o => rng.pick(GENRE[o]));
                    return {
                        q: `Which item belongs on the checklist for a <b>${g}</b>?`,
                        ans: LA.mc(rng, right, wrong),
                        hint: `What does every good ${g} need? Which choices belong to a different kind of writing?`,
                        sol: `<b>${right}</b> is a feature of a ${g}. ${wrong.map((w, i) => `"${w}" belongs to a ${others[i]}`).join('; ')}.`,
                    };
                },
            },
            {
                id: 'which-mark', name: 'Which mark fixes it?', level: 2,
                directions: 'Each sentence has one problem. Circle the proofreading mark an editor should use.',
                gen(rng) {
                    const type = rng.pick(Object.keys(MK));
                    const u = unmarked(type, rng);
                    const wrong = rng.sample(Object.keys(MARKSYM).filter(t => t !== type), 3).map(t => MARKSYM[t]);
                    return {
                        q: `${u.html}`,
                        ans: LA.mc(rng, MARKSYM[type], wrong),
                        hint: `Look closely at ${u.clue}. What is wrong there?`,
                        sol: WHYMARK[type],
                    };
                },
            },
            {
                id: 'narrow', name: 'Narrow the topic', level: 2,
                directions: 'Read each question about choosing a topic. Circle the best answer.',
                gen(rng) {
                    const L = rng.pick(LADDERS);
                    if (rng.bool(0.5)) {
                        return {
                            q: 'Which topic is the <b>narrowest</b> — the best fit for <b>one paragraph</b>?',
                            ans: LA.mc(rng, L[3], L.slice(0, 3)),
                            hint: 'Could a whole book be written about it? Then it is too big. Look for one event, one thing or one how-to.',
                            sol: `"${L[3]}" is one small, specific topic. "${L[0]}" → "${L[1]}" → "${L[2]}" each still covers too much for one paragraph.`,
                        };
                    }
                    const big2 = rng.pick(LADDERS.filter(x => x[0] !== L[0] && !fitsTopic(L[3], x[0])));
                    const off = rng.pick(LADDERS.filter(x => x[0] !== L[0] && x[0] !== big2[0] && !fitsTopic(x[3], L[0])));
                    const others = [big2, off];
                    return {
                        q: `A writer's topic, <b>${L[0]}</b>, is too big. Which is the best way to narrow it?`,
                        ans: LA.mc(rng, L[3], [others[0][0], others[1][3]]),
                        hint: 'The new topic must still be part of the big topic — just much smaller.',
                        sol: `"${L[3]}" is a small part of "${L[0]}." "${others[0][0]}" is another big topic, and "${others[1][3]}" is not about ${L[0].toLowerCase()} at all.`,
                    };
                },
            },
            {
                id: 'arms', name: 'Which ARMS move?', level: 2,
                directions: 'Compare the draft (Before) with the revision (After). Circle the ARMS move the writer made.',
                gen(rng) {
                    const kind = rng.pick(['Add', 'Remove', 'Move', 'Substitute']);
                    const [before, after] = rng.pick(ARMS[kind]);
                    return {
                        q: `<b>Before:</b> ${before}<br><b>After:</b> ${after}`,
                        ans: LA.mc(null, kind, ['Add', 'Remove', 'Move', 'Substitute'], { keepOrder: true, inline: true }),
                        hint: 'Did the After version get longer, shorter, change order, or swap one word for a better one?',
                        sol: {
                            Add: 'The writer <b>added</b> details so the reader can picture more.',
                            Remove: 'The writer <b>removed</b> something that was off topic, repeated or extra.',
                            Move: 'The same words are there, but in a better <b>order</b> — the writer moved them.',
                            Substitute: 'The writer <b>swapped</b> a weak or vague word for a stronger, more exact one.',
                        }[kind],
                    };
                },
            },
            {
                id: 'best-revision', name: 'Choose the best revision', level: 2,
                directions: 'Circle the best REVISION of the draft sentence.',
                gen(rng) {
                    const [draft, good, off] = rng.pick(REVISE_BANK);
                    const same = draft.replace(/\.$/, '!');
                    return {
                        q: `Draft: <i>${draft}</i>`,
                        ans: LA.mc(rng, good, [off, same]),
                        hint: 'A real revision helps the reader SEE the topic. Adding an off-topic idea or only changing the end mark does not.',
                        sol: `<i>${good}</i> stays on the same topic and adds exact details the reader can picture. <i>${off}</i> tacks on an off-topic idea, and <i>${same}</i> only changes the end mark — neither one is a real revision.`,
                    };
                },
            },
            {
                id: 'kind-of-mistake', name: 'Capitals, usage, punctuation or spelling?', level: 2,
                directions: 'Each sentence has ONE mistake. Circle the kind of mistake (CUPS).',
                gen(rng) {
                    const cat = rng.pick(['Capitals', 'Usage', 'Punctuation', 'Spelling']);
                    let r = null;
                    while (!r) r = inject(rng.pick(S), 1, rng, cat);
                    const choices = ['Capitals', 'Usage (wrong word)', 'Punctuation', 'Spelling'];
                    const right = choices.find(c => c.startsWith(cat));
                    return {
                        q: `<i>${r.bad}</i>`,
                        ans: LA.mc(null, right, choices, { keepOrder: true }),
                        hint: 'Check each letter of CUPS. A real word in the wrong place is usage; a word that is not a real word is spelling.',
                        sol: describe(S.find(s => plain(s) === r.good), r.errs[0]) + ` Correct: <i>${r.good}</i>`,
                    };
                },
            },
            {
                id: 'fix-sentence', name: 'Proofread the sentence', level: 3,
                directions: 'Rewrite each sentence correctly. The number and kinds of mistakes are given.',
                gen(rng) {
                    let r = null, raw;
                    const n = rng.pick([2, 3, 3]);
                    while (!r) { raw = rng.pick(S); r = inject(raw, n, rng); }
                    return {
                        q: `Fix ${n} mistakes (${countLine(r.errs)}): <i>${r.bad}</i>`,
                        ans: LA.rewrite(r.good),
                        hint: 'Read it once for capitals, once for wrong words, once for punctuation and once for spelling.',
                        sol: r.errs.map(e => describe(raw, e)).join(' '),
                    };
                },
            },
            {
                id: 'edit-paragraph', name: 'Revise and proofread a paragraph', level: 3, passage: true,
                directions: 'Read the draft. Answer the revising questions, then rewrite the sentences that have mistakes.',
                gen(rng) {
                    const [title, sents, off, pos, add, addOff, addRep] = rng.pick(PARAS);
                    const all = sents.slice();
                    all.splice(pos, 0, off);
                    const offN = pos + 1;
                    const cand = rng.shuffle(all.map((s, k) => k).filter(k => k !== pos && k > 0)).slice(0, 3).sort((a, b) => a - b);
                    const bad = all.map(plain), fixes = [];
                    for (const k of cand) {
                        const n = rng.pick([1, 2, 2]);
                        let r = inject(all[k], n, rng) || inject(all[k], 1, rng);
                        if (!r) continue;
                        bad[k] = r.bad;
                        fixes.push({ k, r });
                    }
                    const passage = `<p>${bad.map((s, k) => `<sup><b>${k + 1}</b></sup>${s}`).join(' ')}</p>`;
                    const others = rng.sample(all.map((s, k) => k + 1).filter(k => k !== offN && k !== 1), 3);
                    const list = [offN, ...others].sort((a, b) => a - b).map(k => `Sentence ${k}`);
                    const items = [{
                        q: 'REVISE: Which sentence should the writer <b>remove</b> because it is off topic?',
                        ans: LA.mc(null, `Sentence ${offN}`, list, { keepOrder: true, inline: true }),
                        hint: 'Read sentence 1 — the topic. Which sentence is not about that topic?',
                        sol: `Sentence ${offN} — <i>${plain(off)}</i> — does not tell about the topic in sentence 1. Taking it out is the R in ARMS.`,
                    }, {
                        q: 'REVISE: Which detail would be the best one to <b>add</b>?',
                        ans: LA.mc(rng, plain(add), [plain(addOff), plain(addRep)]),
                        hint: 'A good added detail is on topic AND tells the reader something new.',
                        sol: `Adding <i>${plain(add)}</i> gives the reader a new detail about the topic. <i>${plain(addOff)}</i> is off topic, and <i>${plain(addRep)}</i> only repeats what the paragraph already says.`,
                    }];
                    for (const { k, r } of fixes) {
                        items.push({
                            q: `PROOFREAD: Sentence ${k + 1} has ${r.errs.length === 1 ? '1 mistake' : r.errs.length + ' mistakes'} (${countLine(r.errs)}). Rewrite it correctly.`,
                            ans: LA.rewrite(r.good),
                            hint: 'Check CUPS: capitals, the right word, punctuation and spelling.',
                            sol: r.errs.map(e => describe(all[k], e)).join(' '),
                        });
                    }
                    return { title: `Draft: ${title}`, passage, items };
                },
            },
            {
                id: 'process-order', name: 'Put the steps in order', level: 3,
                directions: 'These are things a writer did, mixed up. Write the letters in the order the writer did them, separated by commas.',
                gen(rng) {
                    const idx = rng.int(0, SCEN.length - 1);
                    const sc = SCEN[idx], name = SCEN_NAMES[idx];
                    const order = rng.shuffle([0, 1, 2, 3, 4]);
                    const letters = 'ABCDE';
                    const q = `${order.map((k, j) => `<b>${letters[j]}.</b> ${name} ${sc[k]}.`).join('<br>')}`;
                    const ansLetters = [0, 1, 2, 3, 4].map(k => letters[order.indexOf(k)]);
                    return {
                        q,
                        ans: LA.seq(ansLetters),
                        hint: 'Find the planning first and the sharing last. Then: first try in sentences → make it better → fix the mistakes.',
                        sol: `${ansLetters.join(', ')}: prewrite (${ansLetters[0]}), draft (${ansLetters[1]}), revise (${ansLetters[2]}), proofread (${ansLetters[3]}), publish (${ansLetters[4]}).`,
                    };
                },
            },
            {
                id: 'revise-draft', name: 'Writing task: revise and proofread a draft', level: 3,
                directions: 'Writing task. Plan your changes in the ARMS chart, then write your final copy on the lines.',
                gen(rng) {
                    const d = rng.pick(DRAFTS);
                    return {
                        q: `<b>${d.title}</b> — here is a first draft:<br><i>${d.draft}</i><br>Revise it with ARMS: <b>add</b> at least two details, <b>remove</b> the off-topic sentence, and <b>substitute</b> strong words for weak ones (like <i>fun, good, nice, stuff</i>). Then proofread with CUPS and write the final copy.`,
                        ans: LA.open(d.sample, [
                            `Removed the off-topic sentence ("${d.off}")`,
                            'Added at least two details that help the reader see, hear, smell, taste or feel it',
                            'Swapped weak words (fun, good, nice, went, stuff) for exact, vivid ones',
                            `Fixed the mistakes in the draft: ${d.errors}`,
                            'Proofread the final copy — no new mistakes crept in',
                        ], { lines: 9, organizer: ARMS_ORG }),
                        hint: 'Start with ARMS (make it better), and only then do CUPS (make it correct).',
                        sol: 'Your version will be different. Compare it with the checklist: every ARMS move and every CUPS fix.',
                    };
                },
            },
            {
                id: 'plan-draft', name: 'Writing task: prewrite and draft', level: 3,
                directions: 'Writing task. Narrow the topic in the chart, list three details, then write a draft paragraph.',
                gen(rng) {
                    const [big, right, details, sample] = rng.pick(PLANS);
                    return {
                        q: `Your big topic is <b>${big}</b>. Narrow it to a topic small enough for one paragraph. List three details. Then write a first draft (5–7 sentences) with a topic sentence and a closing sentence.`,
                        ans: LA.open(`<b>Just-right topic:</b> ${right}<br><b>Details:</b> ${details.join('; ')}<br><b>Draft:</b> ${sample}`, [
                            `Narrowed "${big}" to one event, thing or how-to`,
                            'Listed three details before writing',
                            'Began with a topic sentence that tells the narrowed topic',
                            'Used all three details in the middle',
                            'Ended with a closing sentence',
                        ], { lines: 8, organizer: PLAN_ORG }),
                        hint: 'Ask "What part of this topic do I know best — one time, one thing, one how-to?"',
                        sol: 'Your topic and draft will be different. Check that the topic is small enough to fit one paragraph.',
                    };
                },
            },
        ],
        assignment: [['which-step', 4], ['revise-or-proofread', 4], ['mark-meaning', 4], ['helpful-comment', 3],
            ['which-mark', 4], ['narrow', 3], ['arms', 4], ['best-revision', 3], ['kind-of-mistake', 4], ['conference-part', 2], ['genre-check', 2],
            ['fix-sentence', 4], ['edit-paragraph', 1], ['process-order', 2], ['revise-draft', 1], ['plan-draft', 1]],
    });
})();
