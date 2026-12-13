/* Homework: Quotation Marks — grammar/punctuation/quotation-marks.html
   Dialogue with the comma or end mark inside the quotes, capital first word, dialogue tags before and
   after, split quotations, titles of short works, question marks inside or outside. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const SPEAKERS = [...NAMES, 'Mom', 'Dad', 'Grandma', 'the teacher', 'the coach'];
    const STATE = ['I love reading books', 'Dinner is ready', 'Class is dismissed', 'The bus is late again', 'I finished my homework', 'My favorite color is green', 'We should go home', 'I have soccer practice today', 'The cookies are ready', 'I will be there at noon', 'The library closes at six', 'My cat can open doors'];
    const QUEST = ['Where are you going', 'What time is it', 'Can you help me', 'Did you feed the cat', 'Who won the game', 'May I have another cookie', 'Why is the sky blue', 'Are we there yet', 'Have you seen my shoes'];
    const EXCL = ['Watch out', "I can't believe it", 'We won', 'That was amazing', 'Stop right there', 'Happy birthday', 'Look at that rainbow'];
    const SAID = ['said', 'replied', 'announced', 'explained', 'whispered', 'added'];
    const ASKED = ['asked', 'wondered'];
    const SHOUTED = ['shouted', 'exclaimed', 'yelled', 'cried'];
    const cap = s => /^(Mom|Dad|Grandma|[A-Z])/.test(s) ? s : S(s);

    /** A correctly punctuated line of dialogue.  { s, quote, mark, speaker, verb, tagFirst, stripped } */
    function dialogue(rng, type = rng.pick(['state', 'quest', 'excl'])) {
        const speaker = rng.pick(SPEAKERS);
        const quote = type === 'state' ? rng.pick(STATE) : type === 'quest' ? rng.pick(QUEST) : rng.pick(EXCL);
        const mark = type === 'state' ? '.' : type === 'quest' ? '?' : '!';
        const verb = type === 'state' ? rng.pick(SAID) : type === 'quest' ? rng.pick(ASKED) : rng.pick(SHOUTED);
        const tagFirst = rng.bool(0.4);
        const tag = rng.bool() ? `${speaker} ${verb}` : `${verb} ${speaker}`;
        const s = tagFirst ? `${cap(speaker)} ${verb}, "${quote}${mark}"` : `"${quote}${mark === '.' ? ',' : mark}" ${tag}.`;
        const stripped = tagFirst ? `${cap(speaker)} ${verb} ${quote}` : `${quote} ${tag}`;
        return { s, quote, mark, speaker, verb, tagFirst, stripped, type };
    }
    // Split quotations: [first part, tag, second part] — one sentence interrupted
    const SPLITS = [['I think', 'we should go home'], ['After school', 'I have soccer practice'], ['If it rains', 'the game will be canceled'], ['On Saturday', 'we are going to the zoo'], ['When you finish', 'please wash your hands'], ['Before dinner', 'you need to clean your room'], ['In my opinion', 'the blue one is better']];
    // Two complete sentences: ["I'm tired," she said. "Let's go home."]
    const TWO = [["I'm tired", "Let's go home"], ['The movie starts at seven', "We should leave now"], ['I lost my pencil', 'May I borrow one'], ['The cake is ready', 'Who wants a slice'], ['It is snowing', 'Grab your coat']];
    const TITLES = {
        song: ['Summer Rain', 'Dancing in the Kitchen', 'Blue Bicycle', 'The Lighthouse Waltz'], poem: ['The Lost Kite', 'Winter Morning', "My Grandmother's Garden", 'Ode to a Pancake'],
        'short story': ['The Talking Fox', 'A Night in the Lighthouse', 'The Secret Door', 'The Last Snowball'], article: ['How Bees Make Honey', 'Why Leaves Change Color', 'Robots in the Classroom'],
        chapter: ['The Journey Begins', 'A Surprise at Sea', 'Home Again'], episode: ['The Missing Map', 'Camp Chaos', 'The Great Cookie Race'],
    };
    const LONG = { book: ['Tales of the Silver River', 'The Mountain Kingdom', 'Secrets of the Deep'], movie: ['Rocket Dog', 'The Last Dragon Egg'], 'TV show': ['Planet Explorers', 'Kitchen Detectives'], album: ['Songs for a Rainy Day'], play: ["The Dragon's Dance"], magazine: ['Young Inventors Monthly'] };
    const FRAMES = { song: ['We sang % at the concert.', 'My favorite song is %.'], poem: ['I memorized the poem %.', 'We read the poem % in class.'], 'short story': ['We read the short story % in class.', 'My favorite short story is %.'], article: ['I read an article called %.', 'The article % was interesting.'], chapter: ['Tonight we read the chapter %.', 'The chapter % was exciting.'], episode: ['We watched the episode %.', 'The episode % made us laugh.'] };
    function title(rng) {
        const kind = rng.pick(Object.keys(TITLES)), t = rng.pick(TITLES[kind]), f = rng.pick(FRAMES[kind]);
        // A title that ends the sentence: the period goes inside the closing quotation mark (US style, as the page teaches).
        if (/%\.$/.test(f)) return { kind, t, s: f.replace('%.', `"${t}."`), bare: f.replace('%', t), misplaced: f.replace('%.', `"${t}".`) };
        return { kind, t, s: f.replace('%', `"${t}"`), bare: f.replace('%', t), misplaced: f.replace('%', `"${t}`).replace(/\.$/, '."') };
    }

    HW.register({
        id: 'grammar/quotation-marks',
        subject: 'Grammar', icon: '💬', title: 'Quotation Marks',
        page: 'grammar/punctuation/quotation-marks.html',
        color: '#087f5b',
        reminder: 'Quotation marks go around the exact words someone says and around titles of short works (songs, poems, stories). Commas and periods go inside the closing quotation mark; the first word of a quote is capitalized; a comma separates the quote from "she said".',
        practice: [
            {
                id: 'correct', name: 'Which is punctuated correctly?', level: 1,
                directions: 'Choose the line of dialogue that is punctuated correctly.',
                gen(rng) {
                    const x = dialogue(rng);
                    let bad;
                    if (x.tagFirst) bad = [x.s.replace(', "', ' "'), x.s.replace(/"$/, '').replace(new RegExp(`\\${x.mark}$`), '') + `"${x.mark}`, x.s.replace(`"${x.quote}`, `"${x.quote.charAt(0).toLowerCase()}${x.quote.slice(1)}`)];
                    else bad = [x.s.replace(`${x.mark === '.' ? ',' : x.mark}" `, `" ${x.mark === '.' ? ',' : x.mark} `).replace('" , ', '", '), x.s.replace(`${x.mark === '.' ? ',' : x.mark}" `, '" '), x.s.replace(/^"/, '')];
                    bad = [...new Set(bad.filter(b => b !== x.s))];
                    return { q: 'Which is correct?', topic: x.quote, ans: HW.mc(rng, x.s, rng.sample(bad, 2), { exact: true }), sol: x.tagFirst ? `A comma follows "${x.speaker} ${x.verb}", the quote starts with a capital letter, and the ${x.mark === '.' ? 'period' : x.mark === '?' ? 'question mark' : 'exclamation point'} goes inside the closing quotation mark.` : `The exact words are inside the quotation marks, and the ${x.mark === '.' ? 'comma' : x.mark === '?' ? 'question mark' : 'exclamation point'} before "${x.verb}" goes inside the closing quotation mark.` };
                },
            },
            {
                id: 'exact-words', name: 'The exact words', level: 1,
                directions: 'Write only the words that were actually spoken (without the quotation marks).',
                gen(rng) {
                    const x = dialogue(rng);
                    return { q: x.s, topic: x.quote, ans: HW.text(x.quote, [x.quote, x.quote + x.mark], { wide: true }), sol: `Only the words inside the quotation marks were spoken; "${x.speaker} ${x.verb}" is the dialogue tag.` };
                },
            },
            {
                id: 'speaker', name: 'Who is speaking?', level: 1,
                directions: 'Write who said the words, and tell whether the quote is a statement, a question or an exclamation.',
                gen(rng) {
                    const x = dialogue(rng);
                    const who = cap(x.speaker).replace(/^the /, 'The ');
                    if (rng.bool()) return { q: `${x.s}<br>Who is speaking?`, topic: x.quote, ans: HW.text(who, [who, x.speaker, x.speaker.replace(/^the /, '')]), sol: `The dialogue tag "${x.speaker} ${x.verb}" names the speaker.` };
                    const kind = { '.': 'Statement', '?': 'Question', '!': 'Exclamation' }[x.mark];
                    return { q: `${x.s}<br>What kind of sentence is the quote?`, topic: x.quote, ans: HW.mc(rng, kind, ['Statement', 'Question', 'Exclamation'], { keepOrder: true, inline: true }), sol: `The mark inside the closing quotation mark (${x.mark}) shows it is ${HW.an(kind.toLowerCase())} ${kind.toLowerCase()}.` };
                },
            },
            {
                id: 'punctuate', name: 'Punctuate the dialogue', level: 2,
                directions: 'Rewrite the sentence with quotation marks and the correct punctuation.',
                gen(rng) {
                    const x = dialogue(rng);
                    return { q: `<i>${x.stripped}</i>`, topic: x.quote, ans: HW.rewrite(x.s), sol: x.tagFirst ? `Comma after the tag, capital letter to start the quote, ${x.mark === '.' ? 'period' : 'end mark'} inside the closing quotation mark.` : x.mark === '.' ? `A comma (not a period) goes inside the closing quotation mark before the tag "${x.verb}".` : `The ${x.mark === '?' ? 'question mark' : 'exclamation point'} belongs to the quote, so it goes inside the closing quotation mark.` };
                },
            },
            {
                id: 'titles', name: 'Titles of short works', level: 2,
                directions: 'Choose the sentence that punctuates the title correctly.',
                gen(rng) {
                    const x = title(rng);
                    return { q: 'Which is correct?', topic: x.t, ans: HW.mc(rng, x.s, [x.bare, x.misplaced], { exact: true }), sol: `The title of a ${x.kind} (a short work) goes in quotation marks, and only the title.` };
                },
            },
            {
                id: 'quotes-italics', name: 'Quotation marks or italics?', level: 2,
                directions: 'Short works (songs, poems, stories, articles, chapters, episodes) take quotation marks; long works (books, movies, TV shows, albums, plays) are written in italics.',
                gen(rng) {
                    const short = rng.bool();
                    const kind = short ? rng.pick(Object.keys(TITLES)) : rng.pick(Object.keys(LONG));
                    const t = short ? rng.pick(TITLES[kind]) : rng.pick(LONG[kind]);
                    const q = rng.bool() ? `The title of ${HW.an(kind)} ${kind}` : `The ${kind} <b>${t}</b>`;
                    return { q, topic: kind, ans: HW.choice2(short ? 'Quotation marks' : 'Italics', ['Quotation marks', 'Italics']), sol: short ? `A ${kind} is a short work, so its title takes quotation marks: "${t}".` : `A ${kind} is a long work, so its title is written in italics: <i>${t}</i>.` };
                },
            },
            {
                id: 'inside-outside', name: 'Inside or outside?', level: 2,
                directions: 'Choose the correctly punctuated sentence. A question mark goes inside the quotation marks if the quote is the question, outside if the whole sentence is the question.',
                gen(rng) {
                    const name = rng.pick(NAMES);
                    if (rng.bool()) { const qq = rng.pick(QUEST); const right = `${name} asked, "${qq}?"`; return { q: 'Which is correct?', topic: qq, ans: HW.mc(rng, right, [`${name} asked, "${qq}"?`], { exact: true }), sol: 'The quoted words are the question, so the question mark goes inside the quotation marks.' }; }
                    const st = rng.pick(STATE); const right = `Did ${name} really say, "${st}"?`;
                    return { q: 'Which is correct?', topic: st, ans: HW.mc(rng, right, [`Did ${name} really say, "${st}?"`], { exact: true }), sol: 'The whole sentence is the question, not the quoted words, so the question mark goes outside the quotation marks.' };
                },
            },
            {
                id: 'split', name: 'Split quotations', level: 2,
                directions: 'Choose the correctly punctuated split quotation.',
                gen(rng) {
                    const name = rng.pick(NAMES), verb = rng.pick(['said', 'explained', 'added']);
                    if (rng.bool()) {
                        const [a, b] = rng.pick(SPLITS);
                        const right = `"${a}," ${name} ${verb}, "${b}."`;
                        return { q: 'Which is correct?', topic: a, ans: HW.mc(rng, right, [`"${a}," ${name} ${verb}, "${S(b)}."`, `"${a}" ${name} ${verb} "${b}."`], { exact: true }), sol: 'One sentence is interrupted by the tag, so commas go on both sides of the tag and the second part stays lowercase.' };
                    }
                    const [a, b] = rng.pick(TWO);
                    const right = `"${a}," ${name} ${verb}. "${b}${/^(May|Who)/.test(b) ? '?' : '.'}"`;
                    return { q: 'Which is correct?', topic: a, ans: HW.mc(rng, right, [`"${a}," ${name} ${verb}, "${b.charAt(0).toLowerCase()}${b.slice(1)}${/^(May|Who)/.test(b) ? '?' : '.'}"`], { exact: true }), sol: 'These are two complete sentences, so a period follows the tag and the second quote starts with a capital letter.' };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Decide if the statement is true or false.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) { const x = dialogue(rng); const claim = rng.bool(); const shown = claim ? x.s : (x.tagFirst ? x.s.replace(', "', ' "') : x.s.replace(`${x.mark === '.' ? ',' : x.mark}" `, `" ${x.mark === '.' ? ',' : x.mark} `).replace('" , ', '", ')); return { q: `<i>${shown}</i><br>This line of dialogue is punctuated correctly.`, topic: x.quote, ans: HW.tf(claim), sol: `Correct: ${x.s}` }; }
                    if (t === 1) { const short = rng.bool(); const kind = short ? rng.pick(Object.keys(TITLES)) : rng.pick(Object.keys(LONG)); const claim = rng.bool(); return { q: `The title of ${HW.an(kind)} ${kind} goes in ${claim === short ? 'quotation marks' : 'italics'}.`, topic: kind, ans: HW.tf(claim), sol: short ? `A ${kind} is a short work: quotation marks.` : `A ${kind} is a long work: italics.` }; }
                    const facts = [['Commas and periods go inside the closing quotation mark.', true, '"I\'m going home," she said.'], ['Start a new paragraph each time the speaker changes.', true, 'That shows the reader who is talking.'], ['The first word inside quotation marks is capitalized.', true, 'Mom said, "Dinner is ready."'], ['Quotation marks are used to make a word look important.', false, 'Use them for exact words or irony, not for emphasis; emphasis uses bold or italics.'], ['A question mark always goes outside the quotation marks.', false, 'It goes inside when the quote itself is the question.'], ['Quotation marks come in pairs.', true, 'Always close what you open.'], ['The title of a book goes in quotation marks.', false, 'Long works like books use italics; short works use quotation marks.']];
                    const [claim, truth, why] = rng.pick(facts);
                    return { q: claim, topic: claim.slice(0, 20), ans: HW.tf(truth), sol: why };
                },
            },
            {
                id: 'fix', name: 'Fix the dialogue', level: 3,
                directions: 'Each line has one mistake. Rewrite it correctly.',
                gen(rng) {
                    const x = dialogue(rng);
                    const t = rng.int(0, 3);
                    let broken, why;
                    if (t === 0 && !x.tagFirst && x.mark === '.') { broken = x.s.replace(',"', '",'); why = 'The comma goes inside the closing quotation mark.'; }
                    else if (t === 1) { broken = x.tagFirst ? x.s.replace(/"$/, '') : x.s.replace(/^"/, ''); why = 'Quotation marks come in pairs: the closing (or opening) mark was missing.'; }
                    else if (t === 2) { broken = x.s.replace(`"${x.quote}`, `"${x.quote.charAt(0).toLowerCase()}${x.quote.slice(1)}`); why = 'The first word of a quotation is capitalized.'; }
                    else if (!x.tagFirst && x.mark === '.') { broken = x.s.replace(',"', '."'); why = 'Before a dialogue tag, the quote ends with a comma, not a period.'; }
                    else { broken = x.tagFirst ? x.s.replace(', "', ' "') : x.s.replace(`${x.mark}" `, `" ${x.mark} `); why = x.tagFirst ? 'A comma separates the dialogue tag from the quote.' : 'The end mark belongs to the quote and goes inside the closing quotation mark.'; }
                    if (broken === x.s) return this.gen(rng);
                    return { q: `<i>${broken}</i>`, topic: x.quote, ans: HW.rewrite(x.s), sol: why };
                },
            },
            {
                id: 'split-rewrite', name: 'Write a split quotation', level: 3,
                directions: 'Rewrite with quotation marks and commas. The words in brackets are the dialogue tag, which interrupts the sentence.',
                gen(rng) {
                    const name = rng.pick(NAMES), verb = rng.pick(['said', 'explained', 'added']);
                    const [a, b] = rng.pick(SPLITS);
                    const right = `"${a}," ${name} ${verb}, "${b}."`;
                    return { q: `<i>${a} [${name} ${verb}] ${b}</i>`, topic: a, ans: HW.rewrite(right), sol: 'Commas go inside the first closing quotation mark and after the tag; the second part continues in lowercase because it is the same sentence.' };
                },
            },
            {
                id: 'write', name: 'Write your own dialogue', level: 3,
                directions: 'Write one line of dialogue as described, punctuated correctly.',
                gen(rng) {
                    const x = dialogue(rng);
                    const what = { state: 'tells something', quest: 'asks a question', excl: 'shouts something exciting' }[x.type];
                    const where = x.tagFirst ? 'before the quote' : 'after the quote';
                    return { q: `${cap(x.speaker)} ${what}. Put the dialogue tag (${x.speaker} ${x.verb}) ${where}.`, topic: x.speaker + x.type, ans: HW.open(x.s, ['Quotation marks around the exact words only', x.tagFirst ? 'Comma after the tag; the quote starts with a capital letter' : `A ${x.mark === '.' ? 'comma' : x.mark === '?' ? 'question mark' : 'exclamation point'} inside the closing quotation mark, before the tag`, 'End mark inside the quotation marks (or a period after the tag)'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['correct', 6], ['exact-words', 5], ['speaker', 5], ['punctuate', 7], ['titles', 4], ['quotes-italics', 4], ['inside-outside', 3], ['split', 3], ['tf', 4], ['fix', 4], ['split-rewrite', 2], ['write', 3]],
    });
})();
