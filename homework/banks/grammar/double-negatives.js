/* Homework: Double Negatives — grammar/common-mistakes/double-negatives.html
   One negative per clause: not + nothing/nobody/nowhere/no/never/neither; hardly, barely, scarcely are already
   negative; fixing by changing to any- words or by removing "not"; "not unhappy" style understatement. */
(function () {
    'use strict';

    // Subjects that fit each negative helper verb
    const SUBJ_FOR = {
        "don't": ['I', 'We', 'They', 'You', 'The kids', 'My friends'],
        "doesn't": ['He', 'She', 'Maya', 'Omar', 'My brother', 'The cat'],
        "didn't": ['I', 'We', 'He', 'She', 'They', 'Maya', 'Omar', 'The kids', 'My sister'],
        "can't": ['I', 'We', 'He', 'She', 'They', 'Maya', 'Omar', 'The kids', 'My sister'],
        "won't": ['I', 'We', 'He', 'She', 'They', 'Maya', 'Omar', 'The kids', 'My sister'],
        "couldn't": ['I', 'We', 'He', 'She', 'They', 'Maya', 'Omar', 'The kids', 'My sister'],
        "shouldn't": ['I', 'We', 'He', 'She', 'They', 'Maya', 'Omar', 'The kids', 'My sister'],
        "haven't": ['We', 'They', 'The kids', 'My cousins', 'You'],
        "aren't": ['We', 'They', 'The kids', 'My cousins', 'You'],
        "weren't": ['We', 'They', 'The kids', 'My cousins', 'You'],
        "hasn't": ['He', 'She', 'Maya', 'The dog'],
        "isn't": ['He', 'She', 'Maya', 'The dog'],
    };
    const POS = { "don't": '', "doesn't": '', "didn't": '', "can't": 'can', "won't": 'will', "couldn't": 'could', "shouldn't": 'should', "haven't": 'have', "aren't": 'are', "weren't": 'were', "hasn't": 'has', "isn't": 'is' };
    // [negative helper, verb after the helper, verb after removing "not", any- phrase, no- phrase, ok to fix by removing "not"?]
    // 'There' entries keep their own subject.
    const SWAP = [
        ["don't", 'want', 'want', 'anything from the store', 'nothing from the store', 1],
        ["doesn't", 'want', 'wants', 'anything to eat', 'nothing to eat', 1],
        ["didn't", 'say', 'said', 'anything to me', 'nothing to me', 1],
        ["can't", 'go', 'go', 'anywhere tonight', 'nowhere tonight', 0],
        ["didn't", 'see', 'saw', 'anybody at the park', 'nobody at the park', 1],
        ["haven't", 'told', 'told', 'anyone the secret', 'no one the secret', 1],
        ["isn't", '', '', 'any milk left', 'no milk left', 1, 'There'],
        ["don't", 'have', 'have', 'any money', 'no money', 1],
        ["don't", 'have', 'have', 'any homework', 'no homework', 1],
        ["won't", 'eat', 'eat', 'anything green', 'nothing green', 1],
        ["couldn't", 'find', 'find', 'the shoes anywhere', 'the shoes nowhere', 0],
        ["shouldn't", 'tell', 'tell', 'anyone', 'no one', 1],
        ["hasn't", 'been', 'been', 'anywhere fun this summer', 'nowhere fun this summer', 1],
        ["aren't", 'doing', 'doing', 'anything wrong', 'nothing wrong', 1],
        ["didn't", 'do', 'did', 'anything wrong', 'nothing wrong', 1],
        ["doesn't", 'know', 'knows', 'anybody in this town', 'nobody in this town', 1],
        ["aren't", '', '', 'any cookies left', 'no cookies left', 1, 'There'],
        ["weren't", 'going', 'going', 'anywhere special', 'nowhere special', 1],
        ["hasn't", 'eaten', 'eaten', 'anything since breakfast', 'nothing since breakfast', 1],
        ["didn't", 'bring', 'brought', 'any snacks', 'no snacks', 1],
        ["can't", 'hear', 'hear', 'anything', 'nothing', 1],
        ["won't", 'go', 'go', 'anywhere without a flashlight', 'nowhere without a flashlight', 0],
        ["doesn't", 'need', 'needs', 'any help', 'no help', 1],
        ["didn't", 'find', 'found', 'any shells on the beach', 'no shells on the beach', 1],
    ];
    const join = (...parts) => parts.filter(Boolean).join(' ');
    // Pick an entry with a subject that fits its helper verb
    const swap = rng => { const e = rng.pick(SWAP); return { s: e[6] || rng.pick(SUBJ_FOR[e[0]]), neg: e[0], v: e[1], vpos: e[2], any: e[3], no: e[4], okRemove: e[5] }; };
    const anyS = e => join(e.s, e.neg, e.v, e.any) + '.';          // correct: I don't want anything …
    const badS = e => join(e.s, e.neg, e.v, e.no) + '.';           // wrong:   I don't want nothing …
    const noS = e => join(e.s, POS[e.neg], e.vpos, e.no) + '.';    // correct: I want nothing …
    const noWord = e => e.no.match(/\b(nothing|nobody|no one|nowhere|no)\b/)[1];
    const anyWord = e => e.any.match(/\b(anything|anybody|anyone|anywhere|any)\b/)[1];

    // not + never: [base verb, -s form, past, rest]
    const NEVER_V = [['eat', 'eats', 'ate', 'vegetables'], ['call', 'calls', 'called', 'me'], ['visit', 'visits', 'visited', 'the museum'], ['win', 'wins', 'won', 'the raffle'], ['clean', 'cleans', 'cleaned', 'the room'], ['finish', 'finishes', 'finished', 'the book'], ['listen', 'listens', 'listened', 'to me'], ['try', 'tries', 'tried', 'new foods'], ['forget', 'forgets', 'forgot', 'a birthday'], ['share', 'shares', 'shared', 'the crayons']];
    const never = rng => {
        const [base, s3, past, rest] = rng.pick(NEVER_V);
        const neg = rng.pick(["don't", "doesn't", "didn't", "won't", "can't"]);
        const s = rng.pick(SUBJ_FOR[neg]);
        const verbAfterNever = neg === "don't" ? base : neg === "doesn't" ? s3 : neg === "didn't" ? past : base;
        const lead = neg === "won't" ? 'will never' : neg === "can't" ? 'can never' : 'never';
        return { wrong: `${s} ${neg} never ${base} ${rest}.`, never: `${s} ${lead} ${verbAfterNever} ${rest}.`, ever: `${s} ${neg} ever ${base} ${rest}.`, neg };
    };
    // hardly / barely / scarcely: [negative modal, positive modal, verb phrase]
    const HARDLY_V = [["can't", 'can', 'see the board'], ["couldn't", 'could', 'hear the music'], ["can't", 'can', 'wait for summer'], ["couldn't", 'could', 'lift the box'], ["can't", 'can', 'see the stars tonight'], ["couldn't", 'could', 'believe it'], ["can't", 'can', 'stand up yet'], ["can't", 'can', 'keep my eyes open'], ["couldn't", 'could', 'reach the shelf'], ["can't", 'can', 'read the tiny print']];
    const HARDLY_FIXED = [["She doesn't barely know him.", 'She barely knows him.', 'barely'], ["I don't barely have enough time.", 'I barely have enough time.', 'barely'], ["We don't hardly ever go out.", 'We hardly ever go out.', 'hardly'], ["The old car doesn't hardly run.", 'The old car hardly runs.', 'hardly']];
    const hardly = rng => {
        if (rng.bool(0.15)) { const [wrong, right, adv] = rng.pick(HARDLY_FIXED); return { wrong, right, adv, neg: wrong.split(' ').find(w => /n't$/.test(w)) }; }
        const [neg, pos, vp] = rng.pick(HARDLY_V), adv = rng.pick(['hardly', 'barely', 'scarcely']);
        const s = rng.pick(/my eyes/.test(vp) ? ['I'] : SUBJ_FOR[neg]);
        return { wrong: `${s} ${neg} ${adv} ${vp}.`, right: `${s} ${pos} ${adv} ${vp}.`, adv, neg };
    };
    // Nobody / No one / Nothing + another negative
    // [base, -s form, past, rest, who (p = people, t = things), present tense makes sense?]
    const NOBODY_V = [['come', 'comes', 'came', 'to the party', 'p', 0], ['help', 'helps', 'helped', 'me', 'p', 1], ['see', 'sees', 'saw', 'the comet', 'p', 0], ['want', 'wants', 'wanted', 'dessert', 'p', 1], ['like', 'likes', 'liked', 'the new rule', 'p', 1], ['finish', 'finishes', 'finished', 'the race', 'p', 0], ['answer', 'answers', 'answered', 'the phone', 'p', 1], ['work', 'works', 'worked', 'in this old house', 't', 1], ['happen', 'happens', 'happened', 'at school today', 't', 0], ['change', 'changes', 'changed', 'in this town', 't', 1], ['fit', 'fits', 'fit', 'in the tiny box', 't', 1]];
    const NEITHER = [["I don't like neither option.", "I don't like either option."], ["She didn't want neither cookie.", "She didn't want either cookie."], ["We can't go on neither day.", "We can't go on either day."], ["He hasn't read neither book.", "He hasn't read either book."], ["They won't choose neither color.", "They won't choose either color."], ["Maya couldn't find neither sock.", "Maya couldn't find either sock."]];
    const nobody = rng => {
        if (rng.bool(0.2)) { const [wrong, right] = rng.pick(NEITHER); return { wrong, right, word: 'neither', fixWord: 'either' }; }
        const [base, s3, past, rest, kind, present] = rng.pick(NOBODY_V);
        const s = kind === 't' ? 'Nothing' : rng.pick(['Nobody', 'No one']);
        const k = present ? rng.int(0, 2) : 0;
        if (k === 0) return { wrong: `${s} didn't ${base} ${rest}.`, right: `${s} ${past} ${rest}.`, word: s, fixWord: past };
        if (k === 1) return { wrong: `${s} doesn't ${base} ${rest}.`, right: `${s} ${s3} ${rest}.`, word: s, fixWord: s3 };
        return { wrong: `${s} never ${s3} ${rest}.`, right: `${s} ever ${s3} ${rest}.`, word: s, fixWord: 'ever' };
    };

    const PAIRS = [['nothing', 'anything'], ['nobody', 'anybody'], ['no one', 'anyone'], ['nowhere', 'anywhere'], ['never', 'ever'], ['no', 'any'], ['neither', 'either']];
    const UNDER = [['not unhappy', 'somewhat happy', ['very unhappy', 'not at all happy']], ['not uncommon', 'fairly common', ['very rare', 'never seen']], ['not unimportant', 'quite important', ['not important at all', 'boring']],
        ['not unkind', 'fairly kind', ['very unkind', 'rude']], ['not impossible', 'possible', ['impossible', 'certain']], ['not unusual', 'fairly normal', ['very strange', 'unique']], ['not unlike', 'similar to', ['nothing like', 'the opposite of']],
        ['not unfriendly', 'fairly friendly', ['very unfriendly', 'mean']], ['not unlucky', 'fairly lucky', ['very unlucky', 'cursed']], ['not unwilling', 'fairly willing', ['refusing', 'very unwilling']], ['not uncertain', 'fairly sure', ['very unsure', 'confused']], ['not unpleasant', 'fairly pleasant', ['very unpleasant', 'awful']]];
    const CORRECT_EXTRA = ['I have never been to the beach.', 'Nobody came to the meeting.', 'We can hardly wait for the trip.', 'There is no milk left.', 'She barely knows him.', 'I like neither soup.', 'He never forgets a birthday.', 'They found nothing in the box.', 'We went nowhere last weekend.', "I don't like either hat.", 'No one answered the phone.', 'Nothing happened after the storm.'];
    const TOPICS = ['your lunch', 'a lost pet', 'a rainy day', 'homework', 'a soccer game', 'your room', 'a camping trip', 'a birthday party'];

    HW.register({
        id: 'grammar/double-negatives',
        subject: 'Grammar', icon: '🚫', title: 'Double Negatives',
        page: 'grammar/common-mistakes/double-negatives.html',
        color: '#c92a2a',
        reminder: 'One negative per clause! Negative words: not/n\'t, no, none, nobody, no one, nothing, nowhere, never, hardly, barely, scarcely, neither. Fix a double negative by removing one negative or changing it to its any- partner.',
        practice: [
            {
                id: 'spot', name: 'Double negative or not?', level: 1,
                directions: 'Does the sentence have a double negative (two negative words in one clause)?',
                gen(rng) {
                    const kind = rng.pick(['swap-bad', 'swap-any', 'swap-no', 'never-bad', 'never-ok', 'hardly-bad', 'hardly-ok', 'nobody-bad', 'extra']);
                    let q, bad, negs = [];
                    if (kind.startsWith('swap')) { const e = swap(rng); q = kind === 'swap-bad' ? badS(e) : kind === 'swap-any' ? anyS(e) : (e.okRemove ? noS(e) : anyS(e)); bad = kind === 'swap-bad'; negs = [e.neg, noWord(e)]; }
                    else if (kind.startsWith('never')) { const e = never(rng); q = kind === 'never-bad' ? e.wrong : rng.pick([e.never, e.ever]); bad = kind === 'never-bad'; negs = [e.neg, 'never']; }
                    else if (kind.startsWith('hardly')) { const e = hardly(rng); q = kind === 'hardly-bad' ? e.wrong : e.right; bad = kind === 'hardly-bad'; negs = [e.neg, e.adv]; }
                    else if (kind === 'nobody-bad') { const e = nobody(rng); q = e.wrong; bad = true; negs = [e.word, e.wrong.split(' ').find(w => /n't$/.test(w) || w === 'never') || 'never']; if (e.word === 'neither') negs = [e.wrong.split(' ').find(w => /n't$/.test(w)), 'neither']; }
                    else { q = rng.pick(CORRECT_EXTRA); bad = false; }
                    return { q, topic: q, ans: HW.choice2(bad ? 'Yes' : 'No', ['Yes', 'No']), sol: bad ? `Yes — "${negs[0]}" and "${negs[1]}" are both negatives in the same clause.` : 'No — there is only one negative word in the clause, so it is correct.' };
                },
            },
            {
                id: 'neg-words', name: 'Find the negative words', level: 1,
                directions: 'Write the two negative words in the sentence.',
                gen(rng) {
                    const kind = rng.pick(['swap', 'never', 'hardly']);
                    let q, negs;
                    if (kind === 'swap') { const e = swap(rng); q = badS(e); negs = [e.neg, noWord(e)]; }
                    else if (kind === 'never') { const e = never(rng); q = e.wrong; negs = [e.neg, 'never']; }
                    else { const e = hardly(rng); q = e.wrong; negs = [e.neg, e.adv]; }
                    return { q, topic: q, ans: HW.set(negs), sol: `"${negs[0]}" has n't (not) and "${negs[1]}" is also negative — two negatives in one clause.` };
                },
            },
            {
                id: 'pair', name: 'Negative and positive partners', level: 1,
                directions: 'Write the positive (any-) partner of the negative word, or the negative partner of the any- word.',
                gen(rng) {
                    const [neg, pos] = rng.pick(PAIRS);
                    const k = rng.int(0, 2);
                    if (k === 0) return { q: `${neg} → ${HW.blank}`, topic: neg, ans: HW.text(pos), sol: `After a negative verb, ${neg} becomes ${pos}.` };
                    if (k === 1) return { q: `Which any- word replaces <b>${neg}</b> after a negative verb?`, topic: neg, ans: HW.mc(rng, pos, rng.sample(PAIRS.map(p => p[1]).filter(p => p !== pos), 3), { inline: true }), sol: `${neg} → ${pos}.` };
                    return { q: `${pos} → ${HW.blank} (the negative partner)`, topic: neg, ans: HW.text(neg), sol: `${pos} is the positive form of ${neg}.` };
                },
            },
            {
                id: 'fix-any', name: 'Fix it with an any- word', level: 2,
                directions: 'Fix the double negative. Keep the n\'t and change the other negative word to its any- partner.',
                gen(rng) {
                    const e = swap(rng);
                    return { q: `<i>${badS(e)}</i>`, topic: e.no, ans: HW.rewrite(anyS(e)), sol: `"${e.neg}" is already negative, so ${noWord(e)} → ${anyWord(e)}.` };
                },
            },
            {
                id: 'fix-remove', name: 'Fix it by removing "not"', level: 2,
                directions: 'Fix the double negative the other way: remove the n\'t and keep the no- word.',
                gen(rng) {
                    for (;;) {
                        const e = swap(rng);
                        if (!e.okRemove) continue;
                        return { q: `<i>${badS(e)}</i>`, topic: e.no, ans: HW.rewrite(noS(e)), sol: `Keep "${noWord(e)}" and drop the n't: ${POS[e.neg] ? `${e.neg} → ${POS[e.neg]}` : `${e.neg} ${e.v} → ${e.vpos}`}.` };
                    }
                },
            },
            {
                id: 'choose', name: 'Choose the word', level: 2,
                directions: 'Choose the word that avoids a double negative.',
                gen(rng) {
                    if (rng.bool(0.8)) {
                        const e = swap(rng);
                        const q = anyS(e).replace(anyWord(e), HW.blank);
                        return { q, topic: e.any, ans: HW.choice2(anyWord(e), [anyWord(e), noWord(e)]), sol: `"${e.neg}" is already negative, so use ${anyWord(e)}, not ${noWord(e)}.` };
                    }
                    const e = never(rng);
                    return { q: e.ever.replace(' ever ', ` ${HW.blank} `), topic: e.wrong, ans: HW.choice2('ever', ['ever', 'never']), sol: 'The verb already has n\'t, so never → ever.' };
                },
            },
            {
                id: 'hardly', name: 'Hardly, barely, scarcely', level: 2,
                directions: 'Hardly, barely and scarcely are already negative. Choose the correct sentence.',
                gen(rng) {
                    const e = hardly(rng);
                    return { q: 'Which is correct?', topic: e.right, ans: HW.mc(rng, e.right, [e.wrong], { exact: true }), sol: `"${e.adv}" already means "almost not", so it cannot go with n't.` };
                },
            },
            {
                id: 'never', name: 'Not + never', level: 3,
                directions: 'Fix the double negative. Either keep never and drop the n\'t, or keep the n\'t and change never to ever.',
                gen(rng) {
                    const e = never(rng);
                    return { q: `<i>${e.wrong}</i>`, topic: e.wrong, ans: HW.rewrite(e.never, [e.never, e.ever]), sol: `Both work: "${e.never}" or "${e.ever}"` };
                },
            },
            {
                id: 'nobody', name: 'Nobody, nothing, neither', level: 3,
                directions: 'Nobody, nothing, no one and neither are already negative. Fix the sentence (remove the n\'t, or change neither to either / never to ever).',
                gen(rng) {
                    const e = nobody(rng);
                    return { q: `<i>${e.wrong}</i>`, topic: e.wrong, ans: HW.rewrite(e.right), sol: `"${e.word}" is already negative, so the clause needs no other negative${e.fixWord === 'ever' || e.fixWord === 'either' ? `: ${e.word === 'neither' ? 'neither' : 'never'} → ${e.fixWord}` : ''}.` };
                },
            },
            {
                id: 'not-un', name: 'Not unhappy?', level: 3,
                directions: 'Some double negatives are allowed on purpose: "not un-" softens the meaning. Choose what the phrase means.',
                gen(rng) {
                    const [phrase, meaning, wrong] = rng.pick(UNDER);
                    return { q: `"<b>${phrase}</b>" means …`, topic: phrase, ans: HW.mc(rng, meaning, wrong, { inline: true }), sol: `Not + un- cancel each other a little: ${phrase} = ${meaning} (an understatement).` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write a correct negative sentence about the topic that uses the word. Use only one negative in the clause.',
                gen(rng) {
                    const w = rng.pick(['anything', 'anywhere', 'anybody', 'never', 'hardly', 'nothing', 'nobody', 'barely', 'any', 'ever', 'nowhere', 'neither']);
                    const t = rng.pick(TOPICS);
                    const sample = { anything: "I didn't eat anything at the party.", anywhere: "We couldn't find the cat anywhere.", anybody: "She doesn't know anybody here.", never: 'He never misses practice.', hardly: 'I can hardly see in the fog.', nothing: 'There is nothing in the box.', nobody: 'Nobody answered the door.', barely: 'The kitten could barely climb the step.', any: "We don't have any eggs.", ever: "I haven't ever seen a whale.", nowhere: 'The lost sock was nowhere in the room.', neither: 'I liked neither movie.' }[w];
                    return { q: `Use <b>${w}</b> in a sentence about ${t}.`, topic: w, ans: HW.open(sample, [`Uses "${w}" correctly`, 'Only one negative word in the clause', 'Capital letter and end mark'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['spot', 8], ['neg-words', 6], ['pair', 2], ['fix-any', 8], ['fix-remove', 4], ['choose', 7], ['hardly', 5], ['never', 3], ['nobody', 3], ['not-un', 1], ['write', 3]],
    });
})();
