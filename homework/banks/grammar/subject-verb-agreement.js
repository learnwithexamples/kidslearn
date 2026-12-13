/* Homework: Subject-Verb Agreement — grammar/common-mistakes/subject-verb-agreement.html
   Singular/plural subjects; is/are, was/were, has/have, does/do; there is/are; subjects joined by and,
   or/nor (closest subject); phrases between subject and verb; indefinite pronouns; collective nouns; special nouns. */
(function () {
    'use strict';

    // [subject, singular?]
    const SING = [['The teacher', 1], ['My brother', 1], ['She', 1], ['He', 1], ['Maya', 1], ['Our neighbor', 1], ['The coach', 1], ['My cousin', 1], ['The girl', 1], ['Omar', 1], ['The baby', 1], ['My grandmother', 1]];
    const PLUR = [['The teachers', 0], ['My brothers', 0], ['They', 0], ['We', 0], ['You', 0], ['Our neighbors', 0], ['The coaches', 0], ['My cousins', 0], ['The girls', 0], ['The babies', 0], ['The students', 0], ['The twins', 0]];
    const ALL = [...SING, ...PLUR];
    // [singular verb, plural verb, rest]
    const VERBS = [['walks', 'walk', 'to school every day'], ['plays', 'play', 'soccer after school'], ['sleeps', 'sleep', 'late on Saturdays'], ['eats', 'eat', 'lunch at noon'], ['reads', 'read', 'every night'],
        ['washes', 'wash', 'the dishes'], ['watches', 'watch', 'cartoons on Sunday'], ['studies', 'study', 'hard'], ['carries', 'carry', 'a heavy backpack'], ['sings', 'sing', 'in the choir'],
        ['swims', 'swim', 'at the pool'], ['likes', 'like', 'pizza'], ['needs', 'need', 'a pencil'], ['goes', 'go', 'to the park'], ['does', 'do', 'the chores'], ['has', 'have', 'a new bike'],
        ['rides', 'ride', 'the bus'], ['speaks', 'speak', 'two languages'], ['lives', 'live', 'near the lake'], ['practices', 'practice', 'the piano']];
    const BE = [['is', 'are', ['ready', 'here', 'late', 'at the park', 'hungry', 'excited']], ['was', 'were', ['tired yesterday', 'at the game', 'happy', 'late this morning', 'outside']], ['has', 'have', ['a cold', 'finished', 'a question', 'two pets']], ['does', 'do', ['the dishes', 'homework after dinner', 'a great job', 'not like spinach']]];
    // There is / there are
    const THERE_SING = ['a book', 'one problem', 'a bird', 'a cookie', 'an apple', 'a letter', 'one chair', 'a puppy', 'a hat', 'a map'];
    const THERE_PLUR = ['two books', 'many problems', 'three birds', 'some cookies', 'five apples', 'several letters', 'four chairs', 'two puppies', 'many hats', 'a few maps'];
    const THERE_WHERE = ['on the table', 'in the box', 'by the door', 'on the shelf', 'under the bed', 'in the yard', 'near the window'];
    // Phrases between subject and verb: [complete subject, singular?, head noun]
    const BETWEEN = [['The box of chocolates', 1, 'box'], ['The students in the classroom', 0, 'students'], ['The dog with the spots', 1, 'dog'], ['The books on the shelf', 0, 'books'], ['The girl with two brothers', 1, 'girl'],
        ['The flowers in the vase', 0, 'flowers'], ['A basket of apples', 1, 'basket'], ['The players on the team', 0, 'players'], ['The teacher of those students', 1, 'teacher'], ['The cookies in the jar', 0, 'cookies'],
        ['The boy next to the twins', 1, 'boy'], ['The keys to the car', 0, 'keys'], ['The picture of the mountains', 1, 'picture'], ['The puppies in the basket', 0, 'puppies'], ['The bag of marbles', 1, 'bag'],
        ['The leaves on the tree', 0, 'leaves'], ['The captain of the players', 1, 'captain'], ['The toys under the bed', 0, 'toys']];
    const COMPLEMENT = ['here', 'missing', 'gone', 'over there', 'still here', 'ready'];
    // Indefinite pronouns
    const INDEF_S = ['Everyone', 'Everybody', 'Someone', 'Somebody', 'Anyone', 'Anybody', 'No one', 'Nobody', 'Each', 'Either', 'Neither', 'One'];
    const INDEF_P = ['Both', 'Few', 'Many', 'Several'];
    const INDEF_FRAMES = [['is', 'are', 'here'], ['is', 'are', 'ready for the test'], ['has', 'have', 'a book'], ['knows', 'know', 'the answer'], ['wants', 'want', 'pizza'], ['was', 'were', 'late'], ['likes', 'like', 'the new teacher']];
    // Collective nouns acting as one unit: [noun, singular verb, plural verb, rest]
    const COLLECTIVE = [['team', 'is', 'are', 'winning'], ['class', 'starts', 'start', 'at 9 AM'], ['family', 'lives', 'live', 'nearby'], ['band', 'plays', 'play', 'loudly'], ['herd', 'grazes', 'graze', 'in the field'], ['crowd', 'is', 'are', 'cheering'],
        ['choir', 'sings', 'sing', 'every Sunday'], ['flock', 'flies', 'fly', 'south in winter'], ['audience', 'is', 'are', 'clapping'], ['group', 'meets', 'meet', 'on Tuesdays'], ['committee', 'has', 'have', 'decided'], ['jury', 'was', 'were', 'ready'], ['club', 'needs', 'need', 'new members'], ['orchestra', 'performs', 'perform', 'tonight']];
    // Special nouns: [noun, singular?, rest]
    const SPECIAL = [['The news', 1, 'on at 6 PM'], ['Mathematics', 1, 'my favorite subject'], ['Physics', 1, 'hard but fun'], ['The news', 1, 'good today'], ['Mathematics', 1, 'useful every day'],
        ['The news', 1, 'exciting tonight'], ['Physics', 1, 'full of surprises'], ['Mathematics', 1, 'on the schedule today'],
        ['These scissors', 0, 'sharp'], ['My pants', 0, 'too long'], ['These pants', 0, 'in the wash'], ['The jeans', 0, 'too tight'], ['My glasses', 0, 'broken'], ['Your glasses', 0, 'on the desk'], ['My jeans', 0, 'muddy'], ['The scissors', 0, 'in the drawer'], ['His shorts', 0, 'blue'], ['Her glasses', 0, 'new']];

    const S = HW.cap;
    const lc = s => (/^(The|My|Our|A|These|His|Her|Your) /.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
    const why = (subj, sing) => `"${subj}" is ${sing ? 'singular (one)' : 'plural (more than one)'}, so it needs the ${sing ? 'singular' : 'plural'} verb.`;

    HW.register({
        id: 'grammar/subject-verb-agreement',
        subject: 'Grammar', icon: '🤝', title: 'Subject-Verb Agreement',
        page: 'grammar/common-mistakes/subject-verb-agreement.html',
        color: '#5f3dc4',
        reminder: 'A singular subject takes a singular verb (the dog barks); a plural subject takes a plural verb (the dogs bark). Find the real subject — skip the words in between — and match it.',
        practice: [
            {
                id: 'basic', name: 'Singular or plural verb?', level: 1,
                directions: 'Choose the verb that agrees with the subject.',
                gen(rng) {
                    const [subj, sing] = rng.pick(ALL), [vs, vp, rest] = rng.pick(VERBS);
                    return { q: `${subj} ${HW.blank} ${rest}.`, topic: subj, ans: HW.choice2(sing ? vs : vp, [vp, vs]), sol: why(subj, sing) + (sing ? ' In the present tense the singular verb ends in -s.' : '') };
                },
            },
            {
                id: 'be-have-do', name: 'Is/are, was/were, has/have, does/do', level: 1,
                directions: 'Choose the correct form of the verb.',
                gen(rng) {
                    const [subj, sing] = rng.pick(ALL), [vs, vp, rests] = rng.pick(BE), rest = rng.pick(rests);
                    return { q: `${subj} ${HW.blank} ${rest}.`, topic: subj, ans: HW.choice2(sing ? vs : vp, [vs, vp]), sol: `${why(subj, sing)} ${S(sing ? vs : vp)} goes with ${sing ? 'he, she, it and one person or thing' : 'you, we, they and more than one'}.` };
                },
            },
            {
                id: 'there', name: 'There is or there are?', level: 1,
                directions: 'Look at the noun that comes after the verb. Choose is or are.',
                gen(rng) {
                    const sing = rng.bool(), noun = rng.pick(sing ? THERE_SING : THERE_PLUR), where = rng.pick(THERE_WHERE);
                    return { q: `There ${HW.blank} ${noun} ${where}.`, topic: noun, ans: HW.choice2(sing ? 'is' : 'are', ['is', 'are']), sol: `The real subject comes after the verb: "${noun}" is ${sing ? 'singular, so there is' : 'plural, so there are'}.` };
                },
            },
            {
                id: 'and', name: 'Subjects joined by "and"', level: 2,
                directions: 'Two subjects joined by "and" make a plural subject. Choose the verb.',
                gen(rng) {
                    const a = rng.pick(SING), b = rng.pick(SING.filter(x => x[0] !== a[0] && !/^(She|He)$/.test(x[0])));
                    const first = a[0], second = lc(b[0]);
                    const useBe = rng.bool(0.4);
                    const [vs, vp, rest] = useBe ? [rng.pick(['is', 'was']), null, rng.pick(['friends', 'ready', 'at the park', 'late', 'on the same team'])] : rng.pick(VERBS);
                    const plural = useBe ? (vs === 'is' ? 'are' : 'were') : vp, singular = vs;
                    return { q: `${first} and ${second} ${HW.blank} ${rest}.`, topic: first, ans: HW.choice2(plural, [singular, plural]), sol: `"${first} and ${second}" means two people, so the subject is plural: ${plural}.` };
                },
            },
            {
                id: 'or-nor', name: 'Subjects joined by "or" / "nor"', level: 2,
                directions: 'With or / nor, the verb agrees with the subject closest to it. Choose the verb.',
                gen(rng) {
                    const a = rng.pick(SING.filter(x => !/^(She|He)$/.test(x[0]))), b = rng.pick(PLUR.filter(x => !/^(They|We|You)$/.test(x[0])));
                    const singFirst = rng.bool();
                    const [x, y] = singFirst ? [a, b] : [b, a];
                    const [word, pre] = rng.pick([['or', 'Either'], ['nor', 'Neither']]);
                    const [vs, vp, rest] = rng.pick([['is', 'are', 'coming to dinner'], ['is', 'are', 'ready'], ['was', 'were', 'late'], ['has', 'have', 'the tickets'], ['wants', 'want', 'to go first'], ['needs', 'need', 'a ride']]);
                    const closestSing = y[1] === 1;
                    return { q: `${pre} ${lc(x[0])} ${word} ${lc(y[0])} ${HW.blank} ${rest}.`, topic: x[0] + y[0], ans: HW.choice2(closestSing ? vs : vp, [vs, vp]), sol: `The closest subject is "${lc(y[0])}" (${closestSing ? 'singular' : 'plural'}), so use "${closestSing ? vs : vp}".` };
                },
            },
            {
                id: 'between', name: 'Words between the subject and the verb', level: 2,
                directions: 'Skip the phrase after the subject and match the verb to the main subject.',
                gen(rng) {
                    const [subj, sing, head] = rng.pick(BETWEEN), c = rng.pick(COMPLEMENT);
                    const [vs, vp] = rng.pick([['is', 'are'], ['was', 'were']]);
                    return { q: `${subj} ${HW.blank} ${c}.`, topic: head, ans: HW.choice2(sing ? vs : vp, [vs, vp]), sol: `The subject is "${head}" (${sing ? 'singular' : 'plural'}), not "${subj.split(' ').pop()}" — so ${sing ? vs : vp}.` };
                },
            },
            {
                id: 'find-subject', name: 'Find the real subject', level: 2,
                directions: 'Write the one word the verb must agree with (the simple subject).',
                gen(rng) {
                    const [subj, sing, head] = rng.pick(BETWEEN), c = rng.pick(COMPLEMENT);
                    return { q: `${subj} ${sing ? 'is' : 'are'} ${c}.`, topic: head, ans: HW.text(head), sol: `"${subj.split(' ').slice(subj.split(' ').indexOf(head) + 1).join(' ')}" is only a phrase describing the subject; the verb agrees with "${head}".` };
                },
            },
            {
                id: 'indefinite', name: 'Indefinite pronouns', level: 2,
                directions: 'Everyone, somebody, each, nobody … are singular. Both, few, many, several are plural. Choose the verb.',
                gen(rng) {
                    const sing = rng.bool(0.6), pron = rng.pick(sing ? INDEF_S : INDEF_P), [vs, vp, rest] = rng.pick(INDEF_FRAMES);
                    const ofThe = /^(Each|Either|Neither|One|Both|Few|Many|Several)$/.test(pron) && rng.bool(0.6) ? ' of the students' : '';
                    return { q: `${pron}${ofThe} ${HW.blank} ${rest}.`, topic: pron, ans: HW.choice2(sing ? vs : vp, [vs, vp]), sol: sing ? `"${pron}" is always singular${ofThe ? ' (ignore "of the students")' : ''}, so ${vs}.` : `"${pron}" is always plural, so ${vp}.` };
                },
            },
            {
                id: 'collective', name: 'Collective nouns', level: 2,
                directions: 'A group acting as one unit (team, class, family …) takes a singular verb. Choose the verb.',
                gen(rng) {
                    const [noun, vs, vp, rest] = rng.pick(COLLECTIVE), det = ['team', 'class', 'family', 'band', 'choir', 'group', 'club', 'orchestra'].includes(noun) ? rng.pick(['The', 'Our', 'My']) : 'The';
                    return { q: `${det} ${noun} ${HW.blank} ${rest}.`, topic: noun, ans: HW.choice2(vs, [vs, vp]), sol: `"${noun}" names one group acting together, so it takes the singular verb ${vs}.` };
                },
            },
            {
                id: 'special', name: 'Tricky nouns', level: 3,
                directions: 'News, mathematics and physics are singular even though they end in -s. Scissors, pants and glasses are plural (they come in pairs). Choose the verb.',
                gen(rng) {
                    const [noun, sing, rest] = rng.pick(SPECIAL), [vs, vp] = rng.pick([['is', 'are'], ['was', 'were']]);
                    return { q: `${noun} ${HW.blank} ${rest}.`, topic: noun.split(' ').pop(), ans: HW.choice2(sing ? vs : vp, [vs, vp]), sol: sing ? `"${noun.split(' ').pop()}" ends in -s but names one thing, so it is singular: ${vs}.` : `"${noun.split(' ').pop()}" comes in a pair and is always plural: ${vp}.` };
                },
            },
            {
                id: 'fix', name: 'Fix the agreement', level: 3,
                directions: 'The verb does not agree with its subject. Rewrite the sentence correctly.',
                gen(rng) {
                    const kind = rng.pick(['basic', 'between', 'indefinite', 'collective', 'there']);
                    if (kind === 'basic') { const [subj, sing] = rng.pick(ALL), [vs, vp, rest] = rng.pick(VERBS); return { q: `<i>${subj} ${sing ? vp : vs} ${rest}.</i>`, topic: subj, ans: HW.rewrite(`${subj} ${sing ? vs : vp} ${rest}.`), sol: why(subj, sing) }; }
                    if (kind === 'between') { const [subj, sing, head] = rng.pick(BETWEEN), c = rng.pick(COMPLEMENT); return { q: `<i>${subj} ${sing ? 'are' : 'is'} ${c}.</i>`, topic: head, ans: HW.rewrite(`${subj} ${sing ? 'is' : 'are'} ${c}.`), sol: `The subject is "${head}", which is ${sing ? 'singular' : 'plural'}.` }; }
                    if (kind === 'indefinite') { const sing = rng.bool(0.7), pron = rng.pick(sing ? INDEF_S : INDEF_P), [vs, vp, rest] = rng.pick(INDEF_FRAMES); return { q: `<i>${pron} ${sing ? vp : vs} ${rest}.</i>`, topic: pron, ans: HW.rewrite(`${pron} ${sing ? vs : vp} ${rest}.`), sol: `"${pron}" is always ${sing ? 'singular' : 'plural'}.` }; }
                    if (kind === 'collective') { const [noun, vs, vp, rest] = rng.pick(COLLECTIVE); return { q: `<i>The ${noun} ${vp} ${rest}.</i>`, topic: noun, ans: HW.rewrite(`The ${noun} ${vs} ${rest}.`), sol: `"${noun}" is one group acting as a unit, so it takes ${vs}.` }; }
                    const sing = rng.bool(), noun = rng.pick(sing ? THERE_SING : THERE_PLUR), where = rng.pick(THERE_WHERE);
                    return { q: `<i>There ${sing ? 'are' : 'is'} ${noun} ${where}.</i>`, topic: noun, ans: HW.rewrite(`There ${sing ? 'is' : 'are'} ${noun} ${where}.`), sol: `"${noun}" is ${sing ? 'singular' : 'plural'}, so there ${sing ? 'is' : 'are'}.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one present-tense sentence with the given subject. Underline the verb and make sure it agrees.',
                gen(rng) {
                    const kind = rng.pick(['and', 'between', 'indefinite', 'collective']);
                    let subj, sing;
                    if (kind === 'and') { const a = rng.pick(SING.filter(x => !/^(She|He)$/.test(x[0]))), b = rng.pick(SING.filter(x => x[0] !== a[0] && !/^(She|He)$/.test(x[0]))); subj = `${a[0]} and ${lc(b[0])}`; sing = false; }
                    else if (kind === 'between') { const b = rng.pick(BETWEEN); subj = b[0]; sing = !!b[1]; }
                    else if (kind === 'indefinite') { sing = rng.bool(0.6); subj = rng.pick(sing ? INDEF_S : INDEF_P) + ' of the kids'; if (!/^(Each|Either|Neither|One|Both|Few|Many|Several) /.test(subj)) subj = subj.replace(' of the kids', ''); }
                    else { subj = 'The ' + rng.pick(COLLECTIVE)[0]; sing = true; }
                    const [vs, vp, rest] = rng.pick([['is', 'are', 'ready for the trip'], ['looks', 'look', 'great today'], ['needs', 'need', 'a rest'], ['waits', 'wait', 'by the door'], ['has', 'have', 'a long day ahead']]);
                    return { q: `Subject: <b>${subj}</b>`, topic: subj, ans: HW.open(`${subj} <u>${sing ? vs : vp}</u> ${rest}.`, [`The verb is ${sing ? 'singular' : 'plural'} to match "${subj}"`, 'Present tense', 'Capital letter and period'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['basic', 6], ['be-have-do', 5], ['there', 4], ['and', 4], ['or-nor', 4], ['between', 6], ['find-subject', 3], ['indefinite', 4], ['collective', 3], ['special', 3], ['fix', 5], ['write', 3]],
    });
})();
