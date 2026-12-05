/* Spelling · Step 3 · Consonant Choices: ck/k, tch/ch, dge/ge. */
(function () {
    'use strict';

    // ── Word lists. The ending pattern of every word is checked: "short" endings (ck, tch, dge, ff/ll/ss/zz)
    //    come straight after ONE short vowel; the others come after a consonant or a long vowel / vowel team. ──
    const W = {
        ck: ['back', 'black', 'pack', 'sack', 'snack', 'track', 'stack', 'crack', 'quack', 'neck', 'deck', 'check', 'speck', 'peck',
            'kick', 'pick', 'sick', 'stick', 'trick', 'brick', 'chick', 'click', 'thick', 'quick', 'lick', 'flick', 'lock', 'rock',
            'sock', 'clock', 'block', 'dock', 'shock', 'flock', 'duck', 'luck', 'truck', 'stuck', 'cluck', 'pluck', 'tuck',
            'jacket', 'pocket', 'rocket', 'ticket', 'chicken', 'bucket', 'sticker', 'locker', 'packet', 'cricket', 'tickle', 'pickle',
            'buckle', 'freckle'],
        k_cons: ['milk', 'silk', 'desk', 'mask', 'task', 'ask', 'risk', 'disk', 'dusk', 'husk', 'tusk', 'bank', 'tank', 'pink', 'sink',
            'think', 'drink', 'wink', 'blink', 'honk', 'skunk', 'trunk', 'junk', 'bunk', 'chunk', 'dunk', 'shrink', 'ink', 'monk',
            'sulk', 'bulk', 'elk', 'whisk', 'brisk', 'flask', 'dark', 'park', 'bark', 'fork', 'cork', 'pork', 'shark', 'spark', 'stork',
            'smirk', 'frisk'],
        k_team: ['week', 'cheek', 'seek', 'peek', 'creek', 'sleek', 'book', 'cook', 'look', 'hook', 'took', 'brook', 'shook', 'crook',
            'soak', 'cloak', 'oak', 'croak', 'beak', 'leak', 'peak', 'speak', 'weak', 'sneak', 'squeak', 'streak', 'steak', 'break',
            'bleak'],
        ke: ['bike', 'cake', 'joke', 'smoke', 'like', 'hike', 'lake', 'make', 'rake', 'take', 'wake', 'bake', 'shake', 'snake',
            'flake', 'brake', 'poke', 'woke', 'broke', 'spoke', 'stroke', 'choke', 'duke', 'spike', 'strike', 'stake', 'quake',
            'awake', 'mistake', 'cupcake', 'pancake'],
        tch: ['catch', 'match', 'patch', 'hatch', 'latch', 'scratch', 'batch', 'fetch', 'sketch', 'stretch', 'ditch', 'itch',
            'pitch', 'stitch', 'switch', 'witch', 'twitch', 'hitch', 'glitch', 'notch', 'blotch', 'hutch', 'clutch', 'crutch',
            'kitchen', 'pitcher', 'ketchup', 'snatch', 'splotch', 'crutch', 'hatchet'],
        ch_cons: ['lunch', 'bench', 'pinch', 'punch', 'bunch', 'crunch', 'munch', 'branch', 'ranch', 'inch', 'perch', 'torch',
            'porch', 'march', 'arch', 'church', 'search', 'mulch', 'trench', 'drench', 'hunch', 'clench', 'starch'],
        ch_team: ['coach', 'teach', 'beach', 'reach', 'peach', 'poach', 'couch', 'pouch', 'ouch', 'screech', 'speech',
            'bleach', 'preach', 'approach', 'slouch', 'grouch', 'crouch'],
        dge: ['badge', 'edge', 'hedge', 'ledge', 'wedge', 'pledge', 'ridge', 'bridge', 'fridge', 'dodge', 'lodge', 'judge',
            'fudge', 'nudge', 'smudge', 'budge', 'grudge', 'trudge', 'badger', 'gadget', 'hedgehog', 'midget'],
        ge_cons: ['large', 'change', 'range', 'orange', 'hinge', 'fringe', 'plunge', 'sponge', 'lunge', 'bulge', 'charge', 'barge',
            'strange', 'arrange', 'merge', 'urge', 'gorge', 'forge', 'verge', 'cringe', 'exchange', 'surge', 'challenge'],
        ge_long: ['cage', 'page', 'stage', 'rage', 'wage', 'age', 'huge', 'engage', 'stooge'],
        ff: ['cliff', 'stiff', 'sniff', 'puff', 'stuff', 'fluff', 'staff', 'muff', 'huff', 'cuff', 'bluff', 'scuff', 'gruff', 'whiff'],
        ll: ['hill', 'bell', 'doll', 'fill', 'will', 'spill', 'well', 'smell', 'shell', 'tell', 'yell', 'skull', 'dull', 'gull',
            'still', 'drill', 'grill', 'chill', 'spell', 'sell', 'hull', 'spill', 'skill', 'thrill'],
        ss: ['kiss', 'miss', 'dress', 'mess', 'less', 'boss', 'moss', 'toss', 'class', 'grass', 'glass', 'pass', 'chess', 'press',
            'cross', 'floss', 'guess', 'bless', 'loss', 'fuss', 'mass', 'brass', 'dress'],
        zz: ['fuzz', 'buzz', 'jazz', 'fizz', 'frizz'],
    };
    // Final f, l, s, z that is NOT doubled: after a consonant or a vowel team (golf, girl, leaf, seal),
    // and the true rule-breakers (one short vowel, but only one letter). "pal" is left out of the fill drill
    // because "pall" is also a word; "of", "his", "has", "is", "as", "was" are left out because their s or f
    // does not say /s/ or /f/.
    const SINGLE = {
        cons: ['golf', 'elf', 'self', 'shelf', 'gulf', 'scarf', 'turf', 'surf', 'girl', 'curl', 'hurl', 'twirl', 'swirl', 'whirl'],
        team: ['leaf', 'roof', 'beef', 'loaf', 'chief', 'proof', 'reef', 'seal', 'feel', 'tool', 'cool', 'mail', 'tail', 'boil', 'soil',
            'goal', 'heel', 'wheel', 'nail', 'snail', 'meal', 'pool', 'spool', 'coil', 'foil', 'sail'],
        breaker: ['bus', 'gas', 'yes', 'this', 'plus', 'us', 'if', 'chef', 'quiz'],
    };
    // midget and stooge are words we would rather not teach; drop them.
    W.dge = W.dge.filter(w => w !== 'midget');
    W.ge_long = W.ge_long.filter(w => w !== 'stooge');
    for (const k in W) W[k] = [...new Set(W[k])];

    // Words that break the rules (with the reason).
    const BREAKERS = {
        much: 'ch comes right after a short vowel, but there is no t.', such: 'ch comes right after a short vowel, but there is no t.',
        rich: 'ch comes right after a short vowel, but there is no t.', which: 'ch comes right after a short vowel, but there is no t.',
        sandwich: 'ch comes after a short vowel, but there is no t.', attach: 'ch comes after a short vowel, but there is no t.',
        ostrich: 'ch comes after a short vowel, but there is no t.', spinach: 'ch comes after a short vowel, but there is no t.',
        yak: 'k comes right after a short vowel — most words would use ck.', kangaroo: 'k comes before a, where we usually write c.',
        koala: 'k comes before o, where we usually write c.', kayak: 'k comes before a, where we usually write c.',
        karate: 'k comes before a, where we usually write c.', kazoo: 'k comes before a, where we usually write c.',
        bus: 'it has one s after a short vowel — most short words like this double the s.', gas: 'it has one s after a short vowel — most short words double it.',
        yes: 'it has one s after a short vowel — most short words double it.', this: 'it has one s after a short vowel — most short words double it.',
        if: 'it has one f after a short vowel — most short words double it (cliff, stuff).', pal: 'it has one l after a short vowel — most short words double it (hill, bell).',
        plus: 'it has one s after a short vowel — most short words double it.',
        us: 'it has one s after a short vowel — most short words double it.',
        chef: 'it has one f after a short vowel — most short words double it (cliff, stuff).',
        kale: 'k comes before a, where we usually write c.', detach: 'ch comes after a short vowel, but there is no t.',
        karaoke: 'k comes before a, where we usually write c.',
        touch: 'it has a short u sound before ch, but there is no t.',
        trek: 'k comes right after a short vowel — most words would use ck.', wok: 'k comes right after a short vowel — most words would use ck.',
        quiz: 'it has one z after a short vowel — most short words double it (buzz, fizz).',
        roll: 'it doubles the l, but the o is long — the double letter usually comes after a short vowel.',
        troll: 'it doubles the l, but the o is long — the double letter usually comes after a short vowel.',
        scroll: 'it doubles the l, but the o is long — the double letter usually comes after a short vowel.',
        stroll: 'it doubles the l, but the o is long — the double letter usually comes after a short vowel.',
        gross: 'it doubles the s, but the o is long — the double letter usually comes after a short vowel.',
    };
    // What a student who trusted the rule would write (all checked: none is a real word).
    const RULE_SPELLING = {
        much: 'mutch', such: 'sutch', rich: 'ritch', which: 'whitch', sandwich: 'sandwitch', attach: 'attatch', detach: 'detatch',
        ostrich: 'ostritch', spinach: 'spinatch', touch: 'toutch', yak: 'yack', trek: 'treck', wok: 'wock',
        kangaroo: 'cangaroo', koala: 'coala', kayak: 'cayak', karate: 'carate', kazoo: 'cazoo', kale: 'cale', karaoke: 'caraoke',
        gas: 'gass', yes: 'yess', this: 'thiss', plus: 'pluss', us: 'uss', chef: 'cheff', quiz: 'quizz',
        roll: 'rol', troll: 'trol', scroll: 'scrol', stroll: 'strol', gross: 'gros',
    };

    const FAMILY = {
        ck: 'k', k_cons: 'k', k_team: 'k', ke: 'k', tch: 'ch', ch_cons: 'ch', ch_team: 'ch', dge: 'j', ge_cons: 'j', ge_long: 'j',
        ff: 'floss', ll: 'floss', ss: 'floss', zz: 'floss',
    };
    const END = { ck: 'ck', k_cons: 'k', k_team: 'k', ke: 'ke', tch: 'tch', ch_cons: 'ch', ch_team: 'ch', dge: 'dge', ge_cons: 'ge', ge_long: 'ge', ff: 'ff', ll: 'll', ss: 'ss', zz: 'zz' };
    const KIND = { ck: 'short', tch: 'short', dge: 'short', ff: 'short', ll: 'short', ss: 'short', zz: 'short', k_cons: 'cons', ch_cons: 'cons', ge_cons: 'cons', k_team: 'long', ke: 'long', ch_team: 'long', ge_long: 'long' };
    const PAT_OF = {};
    for (const p in W) for (const w of W[p]) PAT_OF[w] = p;
    const ALL = Object.keys(PAT_OF);

    // Split around the ending pattern.
    function parts(w, p) {
        const e = END[p];
        const i = (p === 'tch' || p === 'dge') ? w.indexOf(e) : w.lastIndexOf(e);
        return { pre: w.slice(0, i), post: w.slice(i + e.length) };
    }
    const VOWEL_NAME = { a: 'a', e: 'e', i: 'i', o: 'o', u: 'u' };
    // "short a", "long i" … for the vowel just before the ending (used when the letters alone do not tell).
    function vowelNote(w, p) {
        const { pre } = parts(w, p);
        const v = pre.slice(-1);
        if (!VOWEL_NAME[v]) return '';
        if (KIND[p] === 'short') return `short ${v}`;
        if (p === 'ke' || p === 'ge_long') return `long ${v}`;
        return '';
    }
    const gap = '<span style="letter-spacing:2px">___</span>';
    const frame = (w, p) => { const { pre, post } = parts(w, p); return `${pre}${gap}${post}`; };
    // Accept the whole word or just the missing letters ("ck" for du___ → duck).
    const fill = (w, p) => { const { pre, post } = parts(w, p); return LA.text(w, [w, w.slice(pre.length, w.length - post.length)]); };

    // Real words a respelling could make (never offered as "wrong"), found with a dictionary check.
    const REAL = new Set(['duke', 'like', 'lick', 'pick', 'kick', 'sick', 'wick', 'tick', 'sack', 'tack', 'back', 'rack', 'lack',
        'bake', 'lake', 'make', 'rake', 'take', 'wake', 'poke', 'woke', 'joke', 'spike', 'stake', 'stack', 'stroke', 'struck', 'brake',
        'break', 'snack', 'shack', 'quack', 'wok', 'cash', 'rich', 'such', 'much', 'which', 'hush', 'bag', 'rig', 'brig', 'dog',
        'log', 'jug', 'bug', 'hug', 'lag', 'rag', 'wag', 'stag', 'rang', 'lung', 'hing', 'cadge', 'of', 'his', 'mis', 'pas', 'les',
        'wil', 'disc', 'elk', 'bloc', 'chic', 'sac', 'tic', 'pic', 'spec', 'doge', 'loge', 'raj', 'ok',
        'marsh', 'doc', 'hick', 'jock', 'mack', 'pock', 'smock', 'chock', 'brooke', 'wack', 'flack', 'flak', 'sic', 'bach', 'cack',
        'spock', 'brock', 'banc', 'los', 'mos', 'bos', 'ich', 'ches', 'spick', 'friz', 'stich', 'pac', 'sok', 'bel']);
    for (const w of ALL) REAL.add(w);

    // Wrong spellings real students write.
    function misspell(w) {
        const p = PAT_OF[w];
        const { pre, post } = parts(w, p);
        const out = {
            ck: [pre + 'k' + post, pre + 'c' + post],
            k_cons: [pre + 'ck' + post, pre + 'c' + post],
            k_team: [pre + 'ck', pre + 'ke'],
            ke: [pre + 'k', pre + 'ck'],
            tch: [pre + 'ch' + post],
            ch_cons: [pre + 'tch' + post, pre + 'sh' + post],
            ch_team: [pre + 'tch' + post],
            dge: [pre + 'ge' + post, pre + 'j' + post],
            ge_cons: [pre + 'dge', pre + 'j'],
            ge_long: [pre + 'dge', pre + 'j'],
            ff: [pre + 'f'], ll: [pre + 'l'], ss: [pre + 's'], zz: [pre + 'z'],
        }[p];
        return [...new Set(out.filter(x => x && x.length > 2 && x !== w && !REAL.has(x)))];
    }
    const CHOOSABLE = ALL.filter(w => misspell(w).length >= 1);

    const LETTER = { k_cons: 'k', k_team: 'k', ck: 'ck', ke: 'ke', tch: 'tch', ch_cons: 'ch', ch_team: 'ch', dge: 'dge', ge_cons: 'ge', ge_long: 'ge' };
    const WHY = {
        ck: w => `In <b>${w}</b>, the /k/ sound comes right after <b>one short vowel</b>, so use <b>ck</b>.`,
        k_cons: w => `In <b>${w}</b>, the /k/ sound comes after a <b>consonant</b> (${parts(w, 'k_cons').pre.slice(-1)}), so just <b>k</b>.`,
        k_team: w => `In <b>${w}</b>, the /k/ sound comes after a <b>vowel team</b> (${parts(w, 'k_team').pre.slice(-2)}), so just <b>k</b>.`,
        ke: w => `In <b>${w}</b>, the vowel is <b>long</b> (it says its name), so use <b>k + silent e</b>.`,
        tch: w => `In <b>${w}</b>, the /ch/ sound comes right after <b>one short vowel</b>, so use <b>tch</b>.`,
        ch_cons: w => `In <b>${w}</b>, the /ch/ sound comes after a <b>consonant</b> (${parts(w, 'ch_cons').pre.slice(-1)}), so just <b>ch</b>.`,
        ch_team: w => `In <b>${w}</b>, the /ch/ sound comes after a <b>vowel team</b> (${parts(w, 'ch_team').pre.slice(-2)}), so just <b>ch</b>.`,
        dge: w => `In <b>${w}</b>, the /j/ comes right after <b>one short vowel</b>, so use <b>dge</b>.`,
        ge_cons: w => `In <b>${w}</b>, the /j/ comes after a <b>consonant</b> (${parts(w, 'ge_cons').pre.slice(-1)}), so just <b>ge</b>.`,
        ge_long: w => `In <b>${w}</b>, the vowel is <b>long</b>, so just <b>ge</b>.`,
        ff: w => `<b>${w}</b> is a short word with one short vowel, so the f is doubled: <b>ff</b>.`,
        ll: w => `<b>${w}</b> is a short word with one short vowel, so the l is doubled: <b>ll</b>.`,
        ss: w => `<b>${w}</b> is a short word with one short vowel, so the s is doubled: <b>ss</b>.`,
        zz: w => `<b>${w}</b> is a short word with one short vowel, so the z is doubled: <b>zz</b>.`,
    };
    const why = w => WHY[PAT_OF[w]](w);
    const HINT = {
        k: 'Look at the letter just before the ending. One short vowel? A consonant? A vowel team or a long vowel?',
        ch: 'Look at the letter just before the ending. Is it one short vowel, a consonant, or a vowel team?',
        j: 'Is the vowel before the /j/ short, long, or is there a consonant in between?',
        floss: 'What comes right before the last sound: one short vowel, a consonant, or a vowel team? Remember the few rule-breakers.',
    };
    const hint = w => HINT[FAMILY[PAT_OF[w]]];

    const K_START = ['kite', 'kit', 'kid', 'king', 'kick', 'kept', 'kettle', 'kitten', 'kind', 'keep', 'kiss', 'kilt', 'key', 'kennel',
        'kelp', 'kiwi', 'kidney', 'kingdom', 'kitchen', 'ketchup'];
    const C_START = ['cat', 'cap', 'cot', 'cup', 'cub', 'cut', 'cake', 'cave', 'coat', 'cold', 'cone', 'cook', 'cute', 'crab', 'clap',
        'club', 'cage', 'camp', 'cool', 'cow', 'cozy', 'cuddle', 'cabin', 'camel', 'candle', 'corn', 'cliff', 'crib', 'crust', 'clock',
        'cross', 'crown', 'cloud', 'cookie', 'curl', 'cup', 'cactus', 'cobweb'];

    // Sentences with target words in { }.
    const SENT = [
        'The {duck} swam over to the {dock}.', 'Can you {catch} the ball with one hand?', 'We ate {lunch} on a {bench} in the {park}.',
        'The {judge} gave my {fudge} a blue ribbon.', 'Grandpa sat on the {porch} and read a {book}.', 'Please {fetch} my {jacket} from the {hook}.',
        'The old {bridge} crossed a little {creek}.', 'I {think} the {milk} is in the {fridge}.', 'Mom cut me a big {wedge} of {cake}.',
        'The {chick} hid under the {hedge}.', 'Please do not {touch} the {clock}.', 'A {skunk} ran across the {track}.',
        'Our {coach} made us {stretch} before the race.', 'Mom sewed a {patch} on my {sock}.', 'We like to {hike} near the {lake}.',
        'The cat will {scratch} you if you {poke} it.', 'There is a big {crack} in the {brick} wall.', 'I keep my {badge} in my {pocket}.',
        'The {witch} stirred a pot in the {kitchen}.', 'Please {pack} a {snack} for the trip.', 'The school {stage} was {large} and {dark}.',
        'My dog likes to {sniff} every {rock}.', 'I had to {change} my wet {sock}.', 'A {quick} {snake} slid under the {rock}.',
        'We sat on the {edge} of the {dock}.', 'Let\'s pitch the tent near the {beach}.', 'Mom made {fudge} in the {kitchen}.',
        'A {sponge} can {soak} up the {spill}.', 'Who left this {sticker} on my {desk}?', 'Ben wore an {orange} {jacket} to the game.',
        'The {chicken} began to {peck} at the grain.', 'The {truck} got {stuck} in the mud.', 'We {dodge} the ball in gym {class}.',
        'The {pink} {cake} was {huge}.', 'A big {branch} fell during the storm.', 'I can {smell} the {peach} pie.',
        'Sit {still} and {watch} the show.', 'A {gull} landed on a {rock} by the shore.', 'Can you {match} each {sock}?',
        'The {bell} rang for {lunch}.', 'My {thick} {book} fell off the {desk}.', 'He drew a {sketch} of a {duck}.',
        'The {judge} wore a {black} robe.', 'Turn left at the {bridge}.', 'The bees {buzz} around the {peach} tree.',
        'Let\'s {speak} softly so the baby can {sleep}.', 'Put the {ketchup} on the {top} shelf.', 'I hit my {cheek} on the {edge} of the table.',
        'The {bike} {brake} would not work.', 'A {frog} sat on a {log}.',
    ];
    const isSlot = w => !!PAT_OF[w] && misspell(w).length > 0;
    const fillS = (s, fn) => s.replace(/\{(\w+)\}/g, (_, w) => fn(w));
    const SLOTS = [];
    SENT.forEach((s, si) => { [...s.matchAll(/\{(\w+)\}/g)].forEach((m, k) => { if (isSlot(m[1])) SLOTS.push([si, k, m[1]]); }); });

    const WHY_CHOICES = ['It comes right after one short vowel.', 'It comes after a consonant.', 'It comes after a long vowel or a vowel team.', 'It breaks the rule — learn it by heart.'];
    const KIND_IDX = { short: 0, cons: 1, long: 2 };

    LA.register({
        course: 'spelling',
        id: 3,
        goals: [
            'Listen to the sound <b>just before</b> the ending to choose between <b>ck / k / ke</b>.',
            'Choose <b>tch</b> or <b>ch</b>, and <b>dge</b> or <b>ge</b>, the same way.',
            'Use <b>c</b> or <b>k</b> at the start of a word, and double <b>f, l, s, z</b> at the end of short words.',
            'Know the rule-breakers: <i>much, such, rich, which</i> and friends.',
        ],
        reminder: 'Right after ONE short vowel → the big endings ck, tch, dge (duck, catch, badge). After a consonant or a long vowel → the small endings k, ch, ge (milk, lunch, large, cake, cage).',
        tutorial: [
            {
                h: 'Listen before the ending',
                html: `<p>Some sounds at the end of a word have a short spelling and a long spelling:</p>
                    <table><tr><th>Sound</th><th>Long spelling</th><th>Short spelling</th></tr>
                    <tr><td>/k/</td><td><b>ck</b> (duck)</td><td><b>k</b> (milk, week) or <b>ke</b> (bike)</td></tr>
                    <tr><td>/ch/</td><td><b>tch</b> (catch)</td><td><b>ch</b> (lunch, coach)</td></tr>
                    <tr><td>/j/</td><td><b>dge</b> (badge)</td><td><b>ge</b> (large, cage)</td></tr></table>
                    <div class="la-key">To choose, listen to the sound <b>just before</b> the ending. If it is <b>one short vowel</b>,
                    use the long spelling. If it is a <b>consonant</b> or a <b>long vowel</b>, use the short spelling.</div>
                    <div class="la-tip"><b>Bodyguard letters:</b> the c in ck, the t in tch and the d in dge are silent bodyguards.
                    They stand between the short vowel and the ending to keep the vowel short. A short vowel needs a bodyguard;
                    a consonant or a long vowel does not.</div>`,
            },
            {
                h: 'ck, k or ke?',
                html: `<div class="la-cols"><div><h4>ck — after one short vowel</h4><p>ba<b>ck</b>, ne<b>ck</b>, sti<b>ck</b>, so<b>ck</b>, du<b>ck</b>, ja<b>ck</b>et, po<b>ck</b>et</p></div>
                    <div><h4>k — after a consonant</h4><p>mil<b>k</b>, des<b>k</b>, pin<b>k</b>, ban<b>k</b>, dar<b>k</b>, for<b>k</b></p></div>
                    <div><h4>k — after a vowel team</h4><p>wee<b>k</b>, boo<b>k</b>, soa<b>k</b>, spea<b>k</b></p></div>
                    <div><h4>ke — after a long vowel</h4><p>bi<b>ke</b>, ca<b>ke</b>, jo<b>ke</b>, du<b>ke</b></p></div></div>
                    <div class="la-rule">snack (short a → ck) · snake (long a → ke) · bank (consonant → k) · beak (vowel team → k)</div>
                    <div class="la-tip"><b>Rule-breakers:</b> <i>yak, trek</i> and <i>wok</i> have one short vowel but end in just k.</div>
                    <div class="la-warn"><b>Never</b> start a word with ck, and never put ck right after a consonant or two vowels:
                    <i>milck</i> and <i>bookc</i> are always wrong.</div>`,
            },
            {
                h: 'tch or ch?',
                html: `<div class="la-cols"><div><h4>tch — after one short vowel</h4><p>ca<b>tch</b>, fe<b>tch</b>, i<b>tch</b>, no<b>tch</b>, hu<b>tch</b>, ki<b>tch</b>en</p></div>
                    <div><h4>ch — after a consonant</h4><p>lun<b>ch</b>, ben<b>ch</b>, pin<b>ch</b>, por<b>ch</b>, mar<b>ch</b></p></div>
                    <div><h4>ch — after a vowel team</h4><p>coa<b>ch</b>, tea<b>ch</b>, bea<b>ch</b>, cou<b>ch</b></p></div></div>
                    <div class="la-warn"><b>Rule-breakers:</b> <i>much, such, rich, which</i> (and <i>sandwich, attach, ostrich, spinach</i>)
                    have a short vowel but no t, and so does <i>touch</i>. Learn them with a sentence: "<b>Which</b> <b>rich</b> man ate <b>such</b> a <b>much</b>-too-big sandwich?"</div>`,
            },
            {
                h: 'dge or ge?',
                html: `<p>The /j/ sound at the end of a word is <b>never</b> spelled j. Use dge or ge.</p>
                    <div class="la-cols"><div><h4>dge — after one short vowel</h4><p>ba<b>dge</b>, e<b>dge</b>, bri<b>dge</b>, do<b>dge</b>, ju<b>dge</b></p></div>
                    <div><h4>ge — after a consonant</h4><p>lar<b>ge</b>, chan<b>ge</b>, oran<b>ge</b>, spon<b>ge</b>, bul<b>ge</b></p></div>
                    <div><h4>ge — after a long vowel</h4><p>ca<b>ge</b>, pa<b>ge</b>, sta<b>ge</b>, hu<b>ge</b></p></div></div>
                    <div class="la-tip">The e in ge and dge is silent. It tells the g to say /j/ (soft g). Without it, <i>huge</i> would be <i>hug</i>!</div>
                    <p>In longer words whose last syllable is said quickly, /ij/ is often spelled <b>age</b>: <i>cabbage, village, message</i>.</p>`,
            },
            {
                h: 'c or k at the start?',
                html: `<p>At the <b>start</b> of a word, /k/ is spelled c or k. Look at the <b>next letter</b>.</p>
                    <div class="la-cols"><div><h4>k before e, i, y</h4><p><b>k</b>ite, <b>k</b>ing, <b>k</b>ettle, <b>k</b>ey, <b>k</b>itten</p></div>
                    <div><h4>c before a, o, u (and before l, r)</h4><p><b>c</b>at, <b>c</b>ot, <b>c</b>up, <b>c</b>lap, <b>c</b>rab</p></div></div>
                    <div class="la-tip"><b>Why?</b> c before e, i or y usually says /s/ (<i>city, cent</i>). So to keep the /k/ sound before e, i, y, we use k.</div>
                    <p>A few words borrowed from other languages break this: <i>kangaroo, koala, kayak, karate, kazoo, kale</i>.</p>`,
            },
            {
                h: 'Double f, l, s and z',
                html: `<p>The same idea works for <b>f, l, s</b> and <b>z</b>: at the end of a short word, right after <b>one short vowel</b>, double them.</p>
                    <div class="la-chips"><span>cliff</span><span>stuff</span><span>hill</span><span>bell</span><span>kiss</span><span>grass</span><span>buzz</span><span>jazz</span></div>
                    <div class="la-tip">Remember the word <b>floss</b> — it follows its own rule: one short vowel, then a double s.</div>
                    <div class="la-cols"><div><h4>No doubling after a consonant</h4><p>gol<b>f</b>, shel<b>f</b>, gir<b>l</b>, cur<b>l</b></p></div>
                    <div><h4>No doubling after a vowel team</h4><p>lea<b>f</b>, roo<b>f</b>, sea<b>l</b>, boi<b>l</b></p></div></div>
                    <div class="la-warn"><b>Rule-breakers:</b> <i>if, bus, yes, gas, this, us, plus, pal, chef, quiz</i> have a short vowel but just
                    one letter. (<i>Of, is, has, his</i> have one letter too, but their f or s does not say /f/ or /s/.) And <i>roll, troll,
                    scroll, stroll, gross</i> double the letter even though the o is long. Learn these by heart.</div>`,
            },
            {
                h: 'Putting it together',
                html: `<ol><li>Say the word and stop just <b>before</b> the last sound.</li>
                    <li>What do you hear there?
                    <ul><li><b>One short vowel</b> → the long spelling: ck, tch, dge, ff, ll, ss, zz.</li>
                    <li><b>A consonant</b> → the short spelling: k, ch, ge.</li>
                    <li><b>A long vowel or a vowel team</b> → k (or ke), ch, ge.</li></ul></li>
                    <li>Check the rule-breakers you know (<i>much, such, rich, which</i>).</li></ol>
                    <table><tr><th></th><th>/k/</th><th>/ch/</th><th>/j/</th></tr>
                    <tr><td>after one short vowel</td><td>duck</td><td>catch</td><td>badge</td></tr>
                    <tr><td>after a consonant</td><td>milk</td><td>lunch</td><td>large</td></tr>
                    <tr><td>after a long vowel / team</td><td>bike, week</td><td>coach</td><td>cage</td></tr></table>`,
            },
        ],
        summary: [
            { topic: 'After one short vowel', points: ['ck, tch, dge: duck, catch, badge', 'ff, ll, ss, zz: cliff, hill, kiss, buzz', 'Rule-breakers: much, such, rich, which, touch; bus, yes, if, this'] },
            { topic: 'After a consonant', points: ['k, ch, ge: milk, lunch, large'] },
            { topic: 'After a long vowel or team', points: ['ke or k: bike, week', 'ch: coach · ge: cage, huge'] },
            { topic: 'Start of a word', points: ['k before e, i, y: kite, key', 'c before a, o, u: cat, cup', 'Rule-breakers: kangaroo, koala, kayak'] },
        ],
        examples: [
            { title: 'ck or k?', q: 'Finish the word with ck or k: <b>du___</b>', steps: ['The letter just before the ending is u — one short vowel.', 'After one short vowel, use ck.', 'The word is <i>duck</i>.'], answer: '<b>duck</b>' },
            { title: 'ck, k or ke?', q: 'Finish the word: <b>sna___</b> (long a)', steps: ['The vowel is long — it says its name.', 'After a long vowel, use k + silent e.', 'The word is <i>snake</i>. (With a short a it would be <i>snack</i>.)'], answer: '<b>snake</b>' },
            { title: 'tch or ch?', q: 'Finish the word with tch or ch: <b>lun___</b>', steps: ['The letter before the ending is n, a consonant.', 'After a consonant, just ch.', 'The word is <i>lunch</i>.'], answer: '<b>lunch</b>' },
            { title: 'dge or ge?', q: 'Finish the word with dge or ge: <b>bri___</b> (short i)', steps: ['One short vowel (i) comes right before the /j/.', 'After one short vowel, use dge.', 'The word is <i>bridge</i>.'], answer: '<b>bridge</b>' },
            { title: 'Why?', q: 'Why does <b>coach</b> end in ch and not tch?', steps: ['Look before the ending: o and a.', 'oa is a vowel team (long o).', 'After a vowel team, just ch.'], answer: 'It comes after a vowel team.' },
            { title: 'c or k?', q: 'c or k: <b>_ite</b>', steps: ['The next letter is i.', 'Before e, i or y we use k (c would say /s/).', 'The word is <i>kite</i>.'], answer: '<b>kite</b>' },
            { title: 'Proofread', q: 'Find the misspelled word: "We sat on the <i>ege</i> of the <i>dock</i>."', steps: ['<i>dock</i>: short o → ck. Correct.', '<i>ege</i>: short e before /j/ needs the bodyguard d.', 'Correct spelling: <i>edge</i>.'], answer: '<b>ege → edge</b>' },
        ],
        practice: [
            {
                id: 'c-or-k', name: 'c or k at the start?', level: 1,
                directions: 'Write c or k to start each word. Write the whole word (or just the missing letters).',
                gen(rng) {
                    const isK = rng.bool();
                    const w = rng.pick(isK ? K_START : C_START);
                    return {
                        q: `<b>${gap}${w.slice(1)}</b> &nbsp;(c or k?)`,
                        ans: LA.text(w, [w, w[0]]),
                        hint: 'Look at the letter right after the blank. Is it e, i or y?',
                        sol: isK ? `The next letter is <b>${w[1]}</b>. Before e, i or y, use <b>k</b>: <b>${w}</b>.` : `The next letter is <b>${w[1]}</b>. Before a, o, u or a consonant, use <b>c</b>: <b>${w}</b>.`,
                    };
                },
            },
            {
                id: 'ck-or-k', name: 'ck or k?', level: 1,
                directions: 'Finish each word with ck or k. Write the whole word (or just the missing letters).',
                gen(rng) {
                    const w = rng.pick([...W.ck, ...W.k_cons]);
                    const p = PAT_OF[w];
                    return { q: `<b>${frame(w, p)}</b> &nbsp;(ck or k?)`, ans: fill(w, p), hint: HINT.k, sol: why(w) };
                },
            },
            {
                id: 'tch-or-ch', name: 'tch or ch?', level: 1,
                directions: 'Finish each word with tch or ch. Write the whole word (or just the missing letters).',
                gen(rng) {
                    const w = rng.pick([...W.tch, ...W.ch_cons, ...W.ch_team]);
                    const p = PAT_OF[w];
                    return { q: `<b>${frame(w, p)}</b> &nbsp;(tch or ch?)`, ans: fill(w, p), hint: HINT.ch, sol: why(w) };
                },
            },
            {
                id: 'dge-or-ge', name: 'dge or ge?', level: 2,
                directions: 'Finish each word with dge or ge. Write the whole word (or just the missing letters).',
                gen(rng) {
                    const w = rng.pick([...W.dge, ...W.ge_cons, ...W.ge_long]);
                    const p = PAT_OF[w];
                    const note = vowelNote(w, p);
                    return { q: `<b>${frame(w, p)}</b> ${note ? `(${note})` : ''} &nbsp;(dge or ge?)`, ans: fill(w, p), hint: HINT.j, sol: why(w) };
                },
            },
            {
                id: 'which-ending', name: 'ck, k or ke?', level: 2,
                directions: 'Finish each word with ck, k or ke. Use the vowel sound given. Write the whole word (or just the missing letters).',
                gen(rng) {
                    const w = rng.pick([...W.ck.filter(x => /ck$/.test(x)), ...W.ke, ...W.k_team]);
                    const p = PAT_OF[w];
                    const note = vowelNote(w, p);
                    return { q: `<b>${frame(w, p)}</b> ${note ? `(${note})` : ''} &nbsp;(ck, k or ke?)`, ans: fill(w, p), hint: HINT.k, sol: why(w) };
                },
            },
            {
                id: 'why-rule', name: 'Why that ending?', level: 2,
                directions: 'Read the word. Why does it end the way it does? Circle the letter.',
                gen(rng) {
                    if (rng.bool(0.15)) {
                        const w = rng.pick(['much', 'such', 'rich', 'which', 'sandwich', 'attach']);
                        return {
                            q: `Why is <b>${w}</b> spelled with <b>ch</b> at the end?`,
                            ans: LA.mc(null, WHY_CHOICES[3], WHY_CHOICES, { keepOrder: true }),
                            hint: 'What comes just before the ch? What would the rule say?',
                            sol: `<b>${w}</b> is a rule-breaker: ${BREAKERS[w]}`,
                        };
                    }
                    const w = rng.pick(ALL.filter(x => !['ff', 'll', 'ss', 'zz'].includes(PAT_OF[x])));
                    const p = PAT_OF[w];
                    return {
                        q: `Why does <b>${w}</b> use <b>${LETTER[p]}</b>?`,
                        ans: LA.mc(null, WHY_CHOICES[KIND_IDX[KIND[p]]], WHY_CHOICES, { keepOrder: true }),
                        hint: 'Look at the letter (or letters) just before the ending, and say the vowel.',
                        sol: why(w),
                    };
                },
            },
            {
                id: 'floss', name: 'Double f, l, s, z', level: 2,
                directions: 'Finish each short word: one letter or two? Write the whole word (or just the missing letters).',
                gen(rng) {
                    const r = rng.next();
                    if (r < 0.55) {
                        const p = rng.pick(['ff', 'll', 'll', 'ss', 'ss', 'zz']);
                        const w = rng.pick(W[p]);
                        const l = p[0];
                        return { q: `<b>${w.slice(0, -2)}${gap}</b> &nbsp;(${l} or ${l}${l}?)`, ans: LA.text(w, [w, w.slice(-2)]), hint: HINT.floss, sol: why(w) };
                    }
                    const kind = r < 0.8 ? rng.pick(['cons', 'team']) : 'breaker';
                    const w = rng.pick(SINGLE[kind]);
                    const l = w.slice(-1);
                    const before = w.slice(0, -1);
                    const sol = kind === 'cons' ? `In <b>${w}</b>, the ${l} comes after a <b>consonant</b> (${before.slice(-1)}), so it is not doubled.`
                        : kind === 'team' ? `In <b>${w}</b>, the ${l} comes after a <b>vowel team</b> (${before.match(/[aeiou]+$/)[0]}), so it is not doubled.`
                        : `<b>${w}</b> is a rule-breaker: ${BREAKERS[w]} Learn it by heart.`;
                    return { q: `<b>${before}${gap}</b> &nbsp;(${l} or ${l}${l}?)`, ans: LA.text(w, [w, l]), hint: HINT.floss, sol, topic: kind === 'breaker' ? 'floss-breaker' : undefined };
                },
            },
            {
                id: 'choose', name: 'Choose the correct spelling', level: 2,
                directions: 'Circle the word that is spelled correctly.',
                gen(rng) {
                    const w = rng.pick(CHOOSABLE);
                    return { q: 'Which word is spelled correctly?', ans: LA.mc(rng, w, rng.sample(misspell(w), 2), { inline: true }), hint: hint(w), sol: why(w) };
                },
            },
            {
                id: 'sentence', name: 'Complete the sentence', level: 2,
                directions: 'Circle the correct spelling to complete the sentence.',
                gen(rng) {
                    const [si, k, w] = rng.pick(SLOTS);
                    let i = 0;
                    const q = fillS(SENT[si], x => (i++ === k ? LA.blank : x));
                    return { q, ans: LA.mc(rng, w, rng.sample(misspell(w), 2), { inline: true }), hint: hint(w), sol: why(w) };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const w = rng.pick(ALL.filter(x => x.length <= 6));
                    return { q: '🔊 Press <b>Listen</b> and spell the word you hear.', say: w, ans: LA.text(w), hint: hint(w), sol: why(w) };
                },
            },
            {
                id: 'word-sort', name: 'Sort by ending', level: 3,
                directions: 'Sort the words. Write them in the order asked, separated by commas.',
                gen(rng) {
                    const fam = rng.pick(['k', 'k', 'ch', 'j']);
                    const groups = { k: [['ck', 'after one short vowel'], ['k_cons', 'after a consonant'], ['ke', 'after a long vowel']],
                        ch: [['tch', 'after one short vowel'], ['ch_cons', 'after a consonant'], ['ch_team', 'after a vowel team']],
                        j: [['dge', 'after one short vowel'], ['ge_cons', 'after a consonant'], ['ge_long', 'after a long vowel']] }[fam];
                    const order = rng.shuffle(groups);
                    const words = order.map(([p]) => rng.pick(W[p].filter(x => x.length <= 7)));
                    return {
                        q: `Words: <i>${rng.shuffle(words).join(', ')}</i>. Write them in this order: ${order.map(([p, d]) => `<b>${END[p]}</b> ${d}`).join('; ')}.`,
                        ans: LA.seq(words),
                        hint: 'For each word, look at what comes just before the ending.',
                        sol: order.map(([p], j) => `${END[p]}: <b>${words[j]}</b>`).join(' · '),
                    };
                },
            },
            {
                id: 'rule-breakers', name: 'Rule-breakers', level: 3,
                directions: 'Some words break the spelling rules. Answer each question about them.',
                gen(rng) {
                    const odd = rng.pick(Object.keys(BREAKERS));
                    if (RULE_SPELLING[odd] && rng.bool(0.45)) {
                        return {
                            q: `Following the rule, Sam wrote <i>${RULE_SPELLING[odd]}</i>. But this word is a rule-breaker. Write it the correct way.`,
                            ans: LA.text(odd),
                            hint: 'Think of the rule-breakers in this step. Which letter does the real word leave out or change?',
                            sol: `The correct spelling is <b>${odd}</b>. It is a rule-breaker: ${BREAKERS[odd]}`,
                            topic: 'breaker-' + odd,
                        };
                    }
                    let pool;
                    if (/^k[aou]/.test(odd)) pool = C_START.concat(K_START);
                    else if (['roll', 'troll', 'scroll', 'stroll', 'gross'].includes(odd)) pool = [...W.ll, ...W.ss].filter(w => w.length <= 5);
                    else if (['bus', 'gas', 'yes', 'this', 'if', 'pal', 'plus', 'us', 'chef', 'quiz'].includes(odd)) pool = [...W.ff, ...W.ll, ...W.ss, ...W.zz];
                    else if (['yak', 'trek', 'wok'].includes(odd)) pool = W.ck.filter(w => w.length <= 5);
                    else pool = W.tch.filter(w => w.length <= 6);
                    return {
                        q: 'Three words follow the rules. Which word <b>breaks</b> a spelling rule?',
                        ans: LA.mc(rng, odd, rng.sample(pool, 3), { inline: true }),
                        hint: 'Check each word: what comes just before the ending? Which letter starts it?',
                        sol: `<b>${odd}</b> is a rule-breaker: ${BREAKERS[odd]} The other words follow the rules.`,
                        topic: 'breaker-' + odd,
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One word in each sentence is misspelled. Write it correctly.',
                gen(rng) {
                    const [si, k, w] = rng.pick(SLOTS);
                    const bad = rng.pick(misspell(w));
                    let i = 0;
                    const q = fillS(SENT[si], x => (i++ === k ? bad : x));
                    return { q: `Find the misspelled word and write it correctly: "${q}"`, ans: LA.text(w), hint: 'Check every word that ends in a /k/, /ch/, /j/, /f/, /l/, /s/ or /z/ sound.', sol: `<b>${bad}</b> should be <b>${w}</b>. ${why(w)}` };
                },
            },
        ],
        assignment: [['c-or-k', 4], ['ck-or-k', 5], ['tch-or-ch', 5], ['dge-or-ge', 4], ['which-ending', 4], ['why-rule', 4], ['floss', 4],
            ['choose', 4], ['sentence', 3], ['word-sort', 3], ['rule-breakers', 4], ['proofread', 5]],
    });
})();
