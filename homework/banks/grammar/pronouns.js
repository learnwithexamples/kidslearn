/* Homework: Pronouns — grammar/parts-of-speech/pronouns.html
   Subject and object pronouns, possessive pronouns and possessive adjectives, reflexive,
   demonstrative, interrogative and indefinite pronouns; I vs me, who vs whom, its vs it's. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const GIRLS = ['Maya', 'Priya', 'Sofia', 'Elena', 'Aisha', 'Hana', 'Zara', 'Rosa'];
    const BOYS = ['Omar', 'Lucas', 'Jamal', 'Noah', 'Mateo', 'Theo', 'Felix', 'Kai'];
    const NAMES = [...GIRLS, ...BOYS];
    const THINGS = ['notebook', 'backpack', 'sandwich', 'kite', 'bicycle', 'puzzle', 'jacket', 'lunchbox', 'drawing', 'umbrella'];
    const PL_THINGS = ['books', 'pencils', 'shoes', 'cookies', 'markers', 'cards', 'tickets', 'gloves'];

    // Pronoun sets: subject, object, possessive adjective, possessive pronoun, reflexive
    const PERS = [
        { subj: 'I', obj: 'me', pa: 'my', pp: 'mine', refl: 'myself', be: 'am' },
        { subj: 'you', obj: 'you', pa: 'your', pp: 'yours', refl: 'yourself', be: 'are' },
        { subj: 'he', obj: 'him', pa: 'his', pp: 'his', refl: 'himself', be: 'is' },
        { subj: 'she', obj: 'her', pa: 'her', pp: 'hers', refl: 'herself', be: 'is' },
        { subj: 'it', obj: 'it', pa: 'its', pp: null, refl: 'itself', be: 'is' },
        { subj: 'we', obj: 'us', pa: 'our', pp: 'ours', refl: 'ourselves', be: 'are' },
        { subj: 'they', obj: 'them', pa: 'their', pp: 'theirs', refl: 'themselves', be: 'are' },
    ];
    const KINDS = ['Subject pronoun', 'Object pronoun', 'Possessive pronoun', 'Possessive adjective', 'Reflexive pronoun', 'Demonstrative pronoun', 'Interrogative pronoun', 'Indefinite pronoun'];
    const WHY = {
        'Subject pronoun': 'it does the action (it is the subject)',
        'Object pronoun': 'it receives the action or follows a preposition',
        'Possessive pronoun': 'it shows ownership and stands alone, with no noun after it',
        'Possessive adjective': 'it shows ownership and comes right before a noun',
        'Reflexive pronoun': 'it ends in -self/-selves and refers back to the subject',
        'Demonstrative pronoun': 'it points to a specific thing (this, that, these, those)',
        'Interrogative pronoun': 'it asks a question (who, whom, whose, what, which)',
        'Indefinite pronoun': 'it refers to no specific person or thing',
    };
    const INDEF = ['Everyone', 'Someone', 'Nobody', 'Everybody', 'Somebody', 'No one'];
    const INDEF_THING = ['something', 'anything', 'everything', 'nothing'];
    const INTER = ['Who', 'What', 'Which', 'Whose'];

    /**
     * A sentence built from templates.  Returns { s, items: [[word, kind], …] } where every
     * listed word appears exactly once in the sentence.
     */
    function sentence(rng) {
        const p = rng.pick(PERS.filter(x => x.subj !== 'it' && x.subj !== 'you')), q = rng.pick(PERS.filter(x => x !== p && x.subj !== 'it'));
        const name = rng.pick(NAMES), thing = rng.pick(THINGS), things = rng.pick(PL_THINGS);
        const verbPast = rng.pick(['gave', 'showed', 'handed', 'lent']);
        const t = rng.int(0, 11);
        switch (t) {
            case 0: return { s: `${S(p.subj)} ${verbPast} ${name} ${p.pa} ${thing}.`, items: [[p.subj, 'Subject pronoun'], [p.pa, 'Possessive adjective']] };
            case 1: return { s: `${name} called ${p.obj} ${rng.pick(['yesterday', 'after school', 'last night'])}.`, items: [[p.obj, 'Object pronoun']] };
            case 2: return { s: `This ${thing} is ${p.pp || q.pp}.`, items: [['This', 'Demonstrative pronoun'], [p.pp || q.pp, 'Possessive pronoun']] };
            case 3: return { s: `${S(p.subj)} ${rng.pick(['made', 'fixed', 'built', 'painted'])} the ${thing} ${p.refl}.`, items: [[p.subj, 'Subject pronoun'], [p.refl, 'Reflexive pronoun']] };
            case 4: return p.obj === p.pa ? sentence(rng) : { s: `${name} thanked ${p.obj} for ${p.pa} help.`, items: [[p.obj, 'Object pronoun'], [p.pa, 'Possessive adjective']] };
            case 5: return { s: `Who ${verbPast} ${p.obj} the ${thing}?`, items: [['Who', 'Interrogative pronoun'], [p.obj, 'Object pronoun']] };
            case 6: return { s: `${rng.pick(INDEF)} liked ${p.pa} ${thing}.`, items: [[null, 'Indefinite pronoun'], [p.pa, 'Possessive adjective']] };
            case 7: return { s: `Those ${things} are ${p.pp || q.pp}.`, items: [['Those', 'Demonstrative pronoun'], [p.pp || q.pp, 'Possessive pronoun']] };
            case 8: return p.obj === q.obj || p.subj === q.obj || [p.subj, q.subj].sort().join() === 'I,we' ? sentence(rng) : { s: `${S(p.subj)} saw ${q.obj} at the ${rng.pick(['park', 'library', 'game', 'pool'])}.`, items: [[p.subj, 'Subject pronoun'], [q.obj, 'Object pronoun']] };
            case 9: return { s: `${rng.pick(INDEF)} left ${p.pa} ${thing} on the bus.`, items: [[null, 'Indefinite pronoun'], [p.pa, 'Possessive adjective']] };
            case 10: return { s: `${rng.pick(INTER.filter(w => w !== 'Whose'))} did ${p.subj === 'I' ? 'I' : p.subj} ${rng.pick(['forget', 'choose', 'bring'])}?`, items: [[null, 'Interrogative pronoun'], [p.subj, 'Subject pronoun']] };
            default: return { s: `That is ${p.pp || q.pp}, and these are ${rng.pick(PERS.filter(x => x.pp && x.pp !== (p.pp || q.pp))).pp}.`, items: [['That', 'Demonstrative pronoun'], ['these', 'Demonstrative pronoun'], [p.pp || q.pp, 'Possessive pronoun']] };
        }
    }
    // Fill in the words the template left as null (the first word of the sentence), and keep only sentences where each word appears once.
    function good(rng) {
        for (;;) {
            const x = sentence(rng);
            x.items = x.items.map(([w, k]) => [w || x.s.split(' ')[0].replace(/[?.,]/, ''), k]);
            const words = x.items.map(i => i[0].toLowerCase());
            if (new Set(words).size !== words.length) continue;
            const lower = x.s.toLowerCase();
            if (words.every(w => (lower.match(new RegExp(`\\b${w}\\b`, 'g')) || []).length === 1)) return x;
        }
    }
    const mark = (s, w, f) => s.replace(new RegExp(`\\b${w}\\b`, 'i'), m => f(m));
    const genderOf = n => GIRLS.includes(n) ? PERS[3] : PERS[2];

    HW.register({
        id: 'grammar/pronouns',
        subject: 'Grammar', icon: '👥', title: 'Pronouns',
        page: 'grammar/parts-of-speech/pronouns.html',
        color: '#5f3dc4',
        reminder: 'A pronoun takes the place of a noun. Subject pronouns (I, he, she, we, they) do the action; object pronouns (me, him, her, us, them) receive it. Possessive pronouns (mine, yours, hers) stand alone; possessive adjectives (my, your, her) come before a noun.',
        practice: [
            {
                id: 'find', name: 'Find the pronouns', level: 1,
                directions: 'Write every pronoun in the sentence. (Count possessive words like my and their too.)',
                gen(rng) {
                    const x = good(rng);
                    return { q: x.s, ans: HW.set(x.items.map(i => i[0])), sol: x.items.map(([w, k]) => `${w} (${k.toLowerCase()})`).join('; ') + '.' };
                },
            },
            {
                id: 'kind', name: 'What kind of pronoun?', level: 1,
                directions: 'What kind of pronoun is the underlined word?',
                gen(rng) {
                    const x = good(rng);
                    const [w, k] = rng.pick(x.items);
                    const wrong = rng.sample(KINDS.filter(z => z !== k), 3);
                    return { q: mark(x.s, w, HW.u), topic: w.toLowerCase(), ans: HW.mc(rng, k, KINDS.filter(z => z === k || wrong.includes(z)), { keepOrder: true }), sol: `"${w}" is ${HW.an(k)} ${k.toLowerCase()}: ${WHY[k]}.` };
                },
            },
            {
                id: 'replace', name: 'Replace the noun', level: 1,
                directions: 'Write the pronoun that can replace the underlined word or words.',
                gen(rng) {
                    const a = rng.pick(NAMES), b = rng.pick(NAMES.filter(n => n !== a)), thing = rng.pick(THINGS), things = rng.pick(PL_THINGS);
                    const t = rng.int(0, 5);
                    let s, ans, why;
                    if (t === 0) { const p = genderOf(a); s = `${HW.u(a)} went to the store.`; ans = S(p.subj); why = `${a} is the subject and is a ${GIRLS.includes(a) ? 'girl' : 'boy'}, so "${S(p.subj)}" replaces the name.`; }
                    else if (t === 1) { const p = genderOf(b); s = `The teacher called ${HW.u(b)}.`; ans = p.obj; why = `${b} receives the action, so the object pronoun "${p.obj}" fits.`; }
                    else if (t === 2) { s = `${HW.u(a + ' and ' + b)} are playing soccer.`; ans = 'They'; why = `Two people doing the action are replaced by the subject pronoun "They".`; }
                    else if (t === 3) { s = `Please give the ${things} to ${HW.u(a + ' and ' + b)}.`; ans = 'them'; why = `Two people receiving something are replaced by the object pronoun "them".`; }
                    else if (t === 4) { s = `${HW.u('The ' + thing)} is on the desk.`; ans = 'It'; why = `A thing as the subject is replaced by "It".`; }
                    else { s = `${a} found ${HW.u('the ' + things)} under the bed.`; ans = 'them'; why = `Several things receiving the action are replaced by "them".`; }
                    return { q: s, topic: ans.toLowerCase(), ans: HW.text(ans), sol: why };
                },
            },
            {
                id: 'i-me', name: 'Subject or object pronoun?', level: 2,
                directions: 'Choose the pronoun that fits.',
                gen(rng) {
                    const a = rng.pick(NAMES), p = rng.pick(PERS.filter(x => x.subj !== 'it' && x.subj !== 'you'));
                    const subjCase = rng.bool();
                    const verbs = ['went to the store', 'played chess', 'baked cookies', 'walked the dog', 'won the race'];
                    const objVerbs = ['The teacher called', 'Grandma waved at', 'The coach picked', 'Please give the book to', 'The puppy followed'];
                    const q = subjCase
                        ? (rng.bool() ? `${a} and ${HW.blank} ${rng.pick(verbs)}.` : `${HW.blank} ${rng.pick(verbs)}.`)
                        : (rng.bool() ? `${rng.pick(objVerbs)} ${a} and ${HW.blank}.` : `${rng.pick(objVerbs)} ${HW.blank}.`);
                    const correct = subjCase ? (q.startsWith(HW.blank) ? S(p.subj) : p.subj) : p.obj;
                    const wrong = subjCase ? (q.startsWith(HW.blank) ? S(p.obj) : p.obj) : p.subj;
                    if (correct.toLowerCase() === wrong.toLowerCase()) return this.gen(rng);
                    return { q, topic: p.subj, ans: HW.mc(rng, correct, [wrong], { inline: true }), sol: subjCase ? `The pronoun does the action (it is part of the subject), so use the subject pronoun "${p.subj}"${/and/.test(q) ? ' — try the sentence without the other name: "' + S(p.subj) + ' ' + q.split(HW.blank)[1].trim().replace(/^\./, '') + '"' : ''}.` : `The pronoun receives the action, so use the object pronoun "${p.obj}".` };
                },
            },
            {
                id: 'possessive', name: 'Possessive pronoun or possessive adjective?', level: 2,
                directions: 'Choose the word that fits. (my / your / her come before a noun; mine / yours / hers stand alone.)',
                gen(rng) {
                    const p = rng.pick(PERS.filter(x => x.pp && x.pp !== x.pa)), thing = rng.pick(THINGS);
                    const alone = rng.bool();
                    const q = alone
                        ? rng.pick([`This ${thing} is ${HW.blank}.`, `The ${rng.pick(['decision', 'choice', 'turn'])} is ${HW.blank}.`, `That seat is ${HW.blank}.`])
                        : rng.pick([`${HW.blank} ${thing} is on the desk.`, `Where is ${HW.blank} ${thing}?`, `${HW.blank} ${rng.pick(['house', 'garden', 'team'])} is the best.`]);
                    const first = q.startsWith(HW.blank);
                    const correct = alone ? p.pp : (first ? S(p.pa) : p.pa), wrong = alone ? p.pa : (first ? S(p.pp) : p.pp);
                    return { q, topic: p.subj, ans: HW.mc(rng, correct, [wrong], { inline: true }), sol: alone ? `No noun follows, so the possessive pronoun "${p.pp}" stands alone.` : `A noun follows, so the possessive adjective "${p.pa}" is needed before it.` };
                },
            },
            {
                id: 'reflexive', name: 'Reflexive pronouns', level: 2,
                directions: 'Write the reflexive pronoun that refers back to the subject.',
                gen(rng) {
                    const p = rng.pick(PERS), name = rng.pick(NAMES);
                    const subj = p.subj === 'he' || p.subj === 'she' ? (rng.bool() ? S(p.subj) : (p.subj === 'she' ? rng.pick(GIRLS) : rng.pick(BOYS))) : p.subj === 'it' ? rng.pick(['The cat', 'The robot', 'The puppy']) : p.subj === 'they' && rng.bool() ? `${name} and ${rng.pick(NAMES.filter(n => n !== name))}` : S(p.subj);
                    const pred = p.subj === 'it' ? rng.pick(['cleaned', 'hurt', 'turned', 'fixed']) : rng.pick(['taught', 'made this cake', 'built the fort', 'hurt', 'introduced', 'dressed']);
                    const q = `${subj} ${pred} ${HW.blank}${/taught/.test(pred) ? ' to play the guitar' : ''}.`;
                    return { q, topic: p.refl, ans: HW.text(p.refl), sol: `The subject (${subj}) does the action to itself, so the reflexive pronoun is "${p.refl}".` };
                },
            },
            {
                id: 'who-whom', name: 'Who, whom or whose?', level: 2,
                directions: 'Choose the interrogative pronoun that fits.',
                gen(rng) {
                    const t = rng.int(0, 3), name = rng.pick(NAMES);
                    if (t === 0) { const q = `${HW.blank} ${rng.pick(['is going to the party', 'left the door open', 'wants the last cookie', 'is at the door', 'took my pencil'])}?`; return { q, topic: 'who', ans: HW.mc(rng, 'Who', ['Who', 'Whom', 'Whose'], { keepOrder: true, inline: true }), sol: 'The pronoun is the subject (it does the action), so "Who" is right.' }; }
                    if (t === 1) { const q = `${rng.pick(['To', 'With', 'For'])} ${HW.blank} did ${name} ${rng.pick(['give the book', 'go to the park', 'bake the cake'])}?`; return { q, topic: 'whom', ans: HW.mc(rng, 'whom', ['who', 'whom', 'whose'], { keepOrder: true, inline: true }), sol: 'After a preposition (to, with, for) the pronoun is an object, so "whom" is right.' }; }
                    if (t === 2) { const q = `${HW.blank} ${rng.pick(THINGS)} is this?`; return { q, topic: 'whose', ans: HW.mc(rng, 'Whose', ['Who', 'Whom', 'Whose'], { keepOrder: true, inline: true }), sol: '"Whose" asks who owns something.' }; }
                    const q = `${HW.blank} do you prefer, ${rng.pick(['the red one or the blue one', 'tea or juice', 'soccer or chess'])}?`;
                    return { q, topic: 'which', ans: HW.mc(rng, 'Which', ['Who', 'Which', 'Whose'], { keepOrder: true, inline: true }), sol: '"Which" asks about a choice between things.' };
                },
            },
            {
                id: 'demonstrative', name: 'this, that, these or those?', level: 2,
                directions: 'Choose the demonstrative pronoun. (this/these = near, that/those = far; this/that = one, these/those = more than one)',
                gen(rng) {
                    const near = rng.bool(), one = rng.bool();
                    const w = near ? (one ? 'This' : 'These') : (one ? 'That' : 'Those');
                    const thing = rng.pick(THINGS), things = rng.pick(PL_THINGS);
                    const q = one ? `${HW.blank} is my favorite ${thing} (${near ? 'near' : 'far'}, one).` : `${HW.blank} are the ${things} I need (${near ? 'near' : 'far'}, more than one).`;
                    return { q, topic: w.toLowerCase(), ans: HW.mc(rng, w, ['This', 'That', 'These', 'Those'], { keepOrder: true, inline: true }), sol: `${near ? 'Near' : 'Far'} and ${one ? 'one thing' : 'more than one'}: "${w}".` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Decide if the statement is true or false.',
                gen(rng) {
                    const x = good(rng);
                    const [w, k] = rng.pick(x.items);
                    const t = rng.int(0, 2);
                    if (t === 0) { const claim = rng.bool(); const kk = claim ? k : rng.pick(KINDS.filter(z => z !== k)); return { q: `<i>${x.s}</i><br>"${w}" is ${HW.an(kk)} ${kk.toLowerCase()}.`, topic: w.toLowerCase(), ans: HW.tf(claim), sol: `"${w}" is ${HW.an(k)} ${k.toLowerCase()}: ${WHY[k]}.` }; }
                    if (t === 1) { const words = x.s.replace(/[?.,]/g, '').split(' ').filter(z => !x.items.some(i => i[0].toLowerCase() === z.toLowerCase()) && z.length > 2 && !NAMES.includes(z) && !/^(the|and|for|did)$/i.test(z)); const o = rng.pick(words); return { q: `<i>${x.s}</i><br>"${o}" is a pronoun.`, topic: o.toLowerCase(), ans: HW.tf(false), sol: `"${o}" does not take the place of a noun; the pronouns are ${x.items.map(i => i[0]).join(', ')}.` }; }
                    const facts = [['A pronoun takes the place of a noun.', true, 'That is what pronouns do: they stop us repeating the same noun.'], ['"Me" is a subject pronoun.', false, '"Me" is an object pronoun; "I" is the subject pronoun.'], ['Reflexive pronouns end in -self or -selves.', true, 'myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.'], ['"Its" means "it is".', false, '"Its" shows belonging; "it\'s" is the contraction of "it is".'], ['"Everyone" is an indefinite pronoun.', true, 'It refers to no specific person.'], ['"Whom" is used for the subject of a question.', false, '"Who" is for subjects; "whom" is for objects.'], ['"Hers" can stand alone without a noun after it.', true, '"Hers" is a possessive pronoun: "The book is hers."']];
                    const [claim, truth, why] = rng.pick(facts);
                    return { q: claim, topic: claim.slice(0, 15), ans: HW.tf(truth), sol: why };
                },
            },
            {
                id: 'fix', name: 'Fix the pronoun', level: 3,
                directions: 'One pronoun is wrong. Rewrite the sentence correctly.',
                gen(rng) {
                    const a = rng.pick(NAMES), p = rng.pick(PERS.filter(x => !['it', 'you'].includes(x.subj)));
                    const t = rng.int(0, 4);
                    let right, wrong, why;
                    if (t === 0) { const v = rng.pick(['went to the store', 'played chess', 'built a fort', 'rode bikes']); right = `${a} and I ${v}.`; wrong = rng.bool() ? `Me and ${a} ${v}.` : `${a} and me ${v}.`; why = `"I" is the subject, so it must be the subject pronoun — and the other person's name goes first.`; }
                    else if (t === 1) { const v = rng.pick(['The teacher called', 'Grandma thanked', 'The coach chose']); right = `${v} ${a} and me.`; wrong = `${v} ${a} and I.`; why = `The pronoun receives the action, so it must be the object pronoun "me".`; }
                    else if (t === 2) { const n = rng.pick(['dog', 'cat', 'bird', 'robot']), v = rng.pick(['wagged its tail', 'cleaned its paws', 'found its way home', 'lost its ball']); right = `The ${n} ${v}.`; wrong = right.replace('its', "it's"); why = `"Its" (no apostrophe) shows belonging; "it's" means "it is".`; }
                    else if (t === 3) { const v = rng.pick(['is going to the party', 'left the door open', 'wants the last cookie']); right = `Who ${v}?`; wrong = `Whom ${v}?`; why = `The pronoun is the subject of the question, so use "who".`; }
                    else { const v = rng.pick(['waved to', 'sat with', 'played against']); right = `${S(p.subj)} and ${a} ${v} us.`; wrong = `${S(p.obj)} and ${a} ${v} us.`; if (p.subj === 'I') { right = `${a} and I ${v} them.`; wrong = `${a} and me ${v} them.`; } why = `The pronoun is part of the subject, so use the subject form "${p.subj}".`; }
                    return { q: `<i>${wrong}</i>`, topic: right.slice(0, 12), ans: HW.rewrite(right), sol: why };
                },
            },
            {
                id: 'find-kind', name: 'Find the pronoun of a kind', level: 3,
                directions: 'Write the pronoun of the kind that is asked for.',
                gen(rng) {
                    const x = good(rng);
                    const unique = x.items.filter(([, k]) => x.items.filter(i => i[1] === k).length === 1);
                    if (!unique.length) return this.gen(rng);
                    const [w, k] = rng.pick(unique);
                    return { q: `${x.s}<br>Write the <b>${k.toLowerCase()}</b>.`, topic: w.toLowerCase(), ans: HW.text(w), sol: `"${w}" — ${WHY[k]}.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one complete sentence that uses the pronoun as the kind named. Underline the pronoun.',
                gen(rng) {
                    const x = good(rng);
                    const [w, k] = rng.pick(x.items);
                    return { q: `Pronoun: <b>${w.toLowerCase()}</b> &nbsp; Kind: ${k.toLowerCase()}`, topic: w.toLowerCase(), ans: HW.open(mark(x.s, w, HW.u), [`Uses "${w.toLowerCase()}" as ${HW.an(k)} ${k.toLowerCase()} (${WHY[k]})`, 'Capital letter and end mark', 'The pronoun is underlined'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['find', 6], ['kind', 6], ['replace', 5], ['i-me', 6], ['possessive', 5], ['reflexive', 4], ['who-whom', 3], ['demonstrative', 3], ['tf', 3], ['fix', 4], ['find-kind', 3], ['write', 2]],
    });
})();
