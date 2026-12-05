/* Spelling · Step 10 · Homophones & Confused Words (spell by meaning). */
(function () {
    'use strict';
    const b = LA.b;

    // ── Homophone groups: [word, meaning, memory trick (optional)] ──
    const H = [
        [['their', 'belonging to them', '<i>their</i> has <b>heir</b> inside it, and an heir is someone who owns things.'],
            ['there', 'in or at that place (also: <i>there is</i>, <i>there are</i>)', '<i>there</i> has <b>here</b> inside it, and both are places.'],
            ["they're", 'they are', "<i>they're</i> = <i>they are</i>; the apostrophe stands for the missing <b>a</b>."]],
        [['to', 'toward, or the little word before an action word (as in “I like ___ swim”)', '<i>to</i> points the way: go <i>to</i> school, love <i>to</i> read.'],
            ['too', 'also, or more than enough', '<i>too</i> has one more <b>o</b> than it needs: more than enough o’s!'],
            ['two', 'the number 2', '<i>two</i> starts with <b>tw</b>, like <i>twin, twelve, twice, twenty</i>, all about two.']],
        [['your', 'belonging to you', '<i>your</i> is always followed by a thing you own: <i>your bike</i>.'],
            ["you're", 'you are', "<i>you're</i> = <i>you are</i>; the apostrophe stands for the missing <b>a</b>."]],
        [['its', 'belonging to it', '<i>its</i> is like <i>his</i> and <i>hers</i>: owner words have no apostrophe.'],
            ["it's", 'it is or it has', "<i>it's</i> = <i>it is</i> or <i>it has</i>; the apostrophe stands for missing letters."]],
        [['whose', 'belonging to whom', '<i>whose</i> asks about an owner, like <i>his</i> or <i>hers</i>: no apostrophe.'],
            ["who's", 'who is or who has', "<i>who's</i> = <i>who is</i> or <i>who has</i>."]],
        [['hear', 'to take in sounds with your ears', 'You h<b>ear</b> with your <b>ear</b>.'],
            ['here', 'in this place', '<i>here</i> is a place word, like <i>there</i> and <i>where</i>.']],
        [['knew', 'understood (past of <i>know</i>)', '<i>knew</i> is the past of <i>know</i>; both have a silent <b>k</b>.'],
            ['new', 'not old', '<i>new</i> is the opposite of <i>old</i>.']],
        [['write', 'to put words on paper', '<i>write</i>, <i>wrote</i> and <i>written</i> all start with <b>wr</b>.'],
            ['right', 'correct, or the opposite of left', '<i>right</i> has <b>igh</b> like <i>light</i> and <i>bright</i>.']],
        [['which', 'what one (a question word)', '<i>which</i> starts with <b>wh</b>, like <i>what, where, when</i>.'],
            ['witch', 'a person in stories who does magic', 'A <i>witch</i> has a <b>t</b>, like a <b>t</b>all hat.']],
        [['weather', 'rain, sun, wind and snow', 'We <b>eat</b> outside in good w<b>eat</b>her.'],
            ['whether', 'if (often with <i>or not</i>)', '<i>whether</i> starts with <b>wh</b> like the question words <i>which</i> and <i>what</i>.']],
        [['piece', 'a part of something', 'Have a <b>pie</b>ce of <b>pie</b>.'],
            ['peace', 'calm, with no fighting', '<b>Pea</b>ce: no war, just calm.']],
        [['break', 'to smash, or a short rest', 'Don’t br<b>eak</b> it!'],
            ['brake', 'the part that stops a car or bike', 'There’s a r<b>ake</b> in the br<b>ake</b>s.']],
        [['plain', 'simple, or a wide flat land', 'The r<b>ain</b> falls on the pl<b>ain</b>.'],
            ['plane', 'an airplane', '<i>plane</i> is the end of air<b>plane</b>.']],
        [['flour', 'powder used to bake bread', 'We bake <b>our</b> bread with fl<b>our</b>.'],
            ['flower', 'the blossom of a plant', 'A fl<b>ow</b>er grows; both have <b>ow</b>.']],
        [['threw', 'tossed (past of <i>throw</i>)', '<i>threw</i> is the past of <i>throw</i>: thr…w, thr…w.'],
            ['through', 'in one side and out the other', 'You go <i>through</i> a tunnel.']],
        [['allowed', 'let; given permission', '<i>allowed</i> has <b>allow</b> inside it.'],
            ['aloud', 'out loud', '<i>aloud</i> has <b>loud</b> inside it.']],
        [['passed', 'went by, or handed (past of the action <i>pass</i>)', '<i>passed</i> is an action word: you could say <i>went by</i> instead.'],
            ['past', 'an earlier time, or beyond', 'If it is not an action, use <i>past</i>: <i>in the past</i>, <i>walk past</i>.']],
        [['by', 'next to, or done by someone', '<i>by</i> is a short little word: <i>sit by me</i>.'],
            ['buy', 'to pay money for something', 'Yo<b>u</b> b<b>u</b>y things.'],
            ['bye', 'short for goodbye', '<i>bye</i> is the end of good<b>bye</b>.']],
        [['for', 'meant for, or in exchange for', '<i>for</i> is the short word: <i>a gift for you</i>.'],
            ['four', 'the number 4', '<i>four</i> keeps its <b>u</b> in <i>fourteen</i> and <i>fourth</i>.']],
        [['one', 'the number 1', '<i>one</i> is the number, as in <i>someone</i> and <i>everyone</i>.'],
            ['won', 'came first (past of <i>win</i>)', '<b>W</b>on and <b>w</b>in both start with w.']],
        [['sea', 'a big body of salt water', 'The s<b>ea</b> is full of salt water.'],
            ['see', 'to look with your eyes', 'S<b>ee</b> has two e’s, like two eyes.']],
        [['eight', 'the number 8', '<i>eight</i> has <b>eigh</b>, like <i>weigh</i> and <i>neighbor</i>.'],
            ['ate', 'past of <i>eat</i>', '<i>ate</i> uses the same letters as <i>eat</i>!']],
        [['blew', 'past of <i>blow</i>', '<i>blew</i> is the past of <i>blow</i>: bl…w, bl…w.'],
            ['blue', 'a color', '<i>blue</i> ends like <i>true</i> and <i>glue</i>.']],
        [['road', 'a street', 'A r<b>oa</b>d is a street.'],
            ['rode', 'past of <i>ride</i>', '<i>ride</i> → <i>rode</i>: both end in silent e.']],
        [['know', 'to be sure of something', '<i>know</i> has a silent k, like <i>knowledge</i>.'],
            ['no', 'not yes, or not any', '<i>no</i> is the opposite of <i>yes</i>.']],
        [['hole', 'an opening or empty space', 'A hole is an empty space.'],
            ['whole', 'all of something', '<i>whole</i> = all of it. Think <i>w</i> for “with nothing missing.”']],
        [['hour', '60 minutes', '<i>hour</i> starts with a silent h.'],
            ['our', 'belonging to us', '<i>our</i> = belongs to us.']],
        [['meat', 'food from animals', 'You <b>eat</b> m<b>eat</b>.'],
            ['meet', 'to come together with someone', 'M<b>ee</b>t has two e’s for two people meeting.']],
        [['tail', 'the end part of an animal', 'An animal’s t<b>ai</b>l.'],
            ['tale', 'a story', 'You <i>tell</i> a <i>tale</i>.']],
        [['sale', 'selling things, often at a low price', 'A s<b>ale</b> is where you buy things.'],
            ['sail', 'cloth that catches the wind on a boat', 'The wind fills the s<b>ai</b>l with <b>ai</b>r.']],
        [['bear', 'a big furry animal', 'A b<b>ear</b> has round <b>ear</b>s.'],
            ['bare', 'with no covering', 'B<b>are</b> feet <b>are</b> uncovered.']],
        [['pair', 'a set of two', 'A p<b>air</b> = two of a kind.'],
            ['pear', 'a sweet fruit', 'A p<b>ea</b>r is something you <b>ea</b>t.']],
        [['week', 'seven days', 'A w<b>ee</b>k has s<b>e</b>v<b>e</b>n days: two e’s each.'],
            ['weak', 'not strong', '<i>weak</i> is the opposite of strong.']],
        [['son', 'a boy child', 'A s<b>o</b>n is a b<b>o</b>y.'],
            ['sun', 'the star that lights our sky', 'The s<b>u</b>n is <b>u</b>p in the sky.']],
        [['heard', 'past of <i>hear</i>', 'You h<b>ear</b>d it with your <b>ear</b>.'],
            ['herd', 'a group of animals', 'A <i>herd</i> of cows.']],
        [['wait', 'to stay until something happens', '<i>wait</i> is an action: wait for me.'],
            ['weight', 'how heavy something is', 'w<b>eigh</b>t comes from w<b>eigh</b>.']],
        [['mail', 'letters and packages', 'M<b>ai</b>l comes in the m<b>ai</b>lbox.'],
            ['male', 'a boy or man, or a boy animal', '<i>male</i> and <i>female</i> end the same way.']],
        [['night', 'the time when it is dark', '<i>night</i> rhymes with and looks like <i>light</i>.'],
            ['knight', 'a soldier in armor long ago', 'A <b>k</b>night has a silent <b>k</b> that he keeps from long ago.']],
        [['steal', 'to take what is not yours', 'Don’t st<b>eal</b> a m<b>eal</b>.'],
            ['steel', 'a strong metal', 'St<b>ee</b>l is strong; think of a st<b>ee</b>l wh<b>ee</b>l.']],
        [['stair', 'one step', 'Climb the st<b>air</b>s up into the <b>air</b>.'],
            ['stare', 'to look hard for a long time', 'Why <b>are</b> you st<b>are</b>-ing?']],
        [['dear', 'loved, or the start of a letter', '<i>Dear</i> Grandma: a word for someone you love.'],
            ['deer', 'a wild animal; males have antlers', 'A d<b>ee</b>r has two big eyes (two e’s).']],
        [['main', 'most important', 'The <i>main</i> idea, the <i>main</i> road.'],
            ['mane', 'long hair on a horse’s or lion’s neck', 'A horse’s mane.']],
        [['scent', 'a smell', '<i>scent</i> has <b>sc</b> like <i>science</i>; noses smell scents.'],
            ['cent', 'a penny', 'A <b>c</b>ent is a <b>c</b>oin.'],
            ['sent', 'past of <i>send</i>', '<i>send</i> → <i>sent</i>.']],
        [['wood', 'what trees are made of', 'W<b>oo</b>d comes from a tree in the w<b>oo</b>ds.'],
            ['would', 'a helping verb (I would like…)', '<i>would</i>, <i>could</i>, <i>should</i>: <b>O</b>h <b>U</b> <b>L</b>ucky <b>D</b>uck.']],
        [['principal', 'the head of a school', 'The princip<b>al</b> is your p<b>al</b>.'],
            ['principle', 'a rule or a belief', 'A princip<b>le</b> is a ru<b>le</b>.']],
        [['stationary', 'standing still, not moving', 'Station<b>a</b>ry = st<b>a</b>nding still.'],
            ['stationery', 'writing paper and envelopes', 'Station<b>e</b>ry is for l<b>e</b>tt<b>e</b>rs and <b>e</b>nvelopes.']],
        [['board', 'a flat piece of wood, or a whiteboard', 'A b<b>oa</b>rd is a flat piece of wood.'],
            ['bored', 'not interested', '<i>bored</i> is a feeling, like <i>scared</i> and <i>tired</i>.']],
        [['groan', 'a low, unhappy sound', 'A gr<b>oa</b>n is a sound, like a m<b>oa</b>n.'],
            ['grown', 'got bigger (past of <i>grow</i>)', '<i>grow</i> → <i>grown</i>.']],
        [['waist', 'the middle of your body', 'A belt goes around your w<b>ai</b>st.'],
            ['waste', 'to use carelessly, or trash', 'Don’t w<b>aste</b> p<b>aste</b>.']],
        [['toe', 'a part of your foot', 'A t<b>oe</b> is on your f<b>oo</b>t.'],
            ['tow', 'to pull with a rope or chain', 'A t<b>ow</b> truck.']],
        [['berry', 'a small juicy fruit', 'A b<b>err</b>y, like a ch<b>err</b>y.'],
            ['bury', 'to cover up in the ground', 'Dogs b<b>u</b>ry bones.']],
        [['made', 'built or created (past of <i>make</i>)', '<i>make</i> → <i>made</i>.'],
            ['maid', 'a person whose job is cleaning', 'A m<b>ai</b>d.']],
        [['seen', 'past of <i>see</i> (with <i>have</i>)', '<i>see</i> → <i>have seen</i>.'],
            ['scene', 'a part of a play, or a view', 'A <i>scene</i> in a play.']],
        [['course', 'a path or a class (also in <i>of course</i>)', 'A golf <i>course</i>, a math <i>course</i>, and <i>of course</i>: all with <b>ou</b>.'],
            ['coarse', 'rough', 'C<b>oa</b>rse sand is rough, like a b<b>oa</b>rd.']],
        [['missed', 'did not catch or hit (past of <i>miss</i>)', '<i>miss</i> → <i>missed</i>.'],
            ['mist', 'a light fog', 'Mist is a light fog.']],
        [['guessed', 'made a guess (past of <i>guess</i>)', '<i>guess</i> → <i>guessed</i>.'],
            ['guest', 'a visitor', 'A gu<b>est</b> is the b<b>est</b> visitor.']],
        [['rain', 'water falling from clouds', 'Rain falls from clouds.'],
            ['reign', 'the time a king or queen rules', 'A ruler r<b>eig</b>ns and <b>sig</b>ns laws: both have a silent g.'],
            ['rein', 'a strap used to steer a horse', 'A horse’s rein.']],
        [['patience', 'waiting calmly', '<i>patience</i> ends like <i>science</i>: one idea, not people.'],
            ['patients', 'people a doctor takes care of', '<i>patients</i> are people, so it is a plural ending in <b>s</b>.']],
        [['hair', 'what grows on your head', 'H<b>air</b> blows in the <b>air</b>.'],
            ['hare', 'an animal like a big rabbit', 'The h<b>are</b> and the tortoise <b>are</b> racing.']],
        [['flew', 'past of <i>fly</i>', '<i>fly</i> → <i>flew</i>.'],
            ['flu', 'an illness', '<i>flu</i> is short for influenza.']],
        [['great', 'very good, or very big', '<i>great</i> is one of the few words where <b>ea</b> says long a, like <i>break</i>.'],
            ['grate', 'to shred food into tiny bits', 'You gr<b>ate</b> cheese on a pl<b>ate</b>.']],
        [['some', 'a few, or an amount', '<i>some</i> = a few.'],
            ['sum', 'the answer to an addition problem', 'A s<b>um</b> is a math word, like n<b>um</b>ber.']],
        [['peak', 'the pointed top of a mountain', 'A p<b>ea</b>k is pointed, like the letter <b>A</b>.'],
            ['peek', 'a quick look', 'P<b>ee</b>k with your two eyes (two e’s).']],
        [['cell', 'a tiny living part, or a small room', 'A <b>c</b>ell is a small room or a tiny living part.'],
            ['sell', 'to trade something for money', '<i>sell</i> → <i>sold</i>; you sell at a <b>s</b>ale.']],
        [['beat', 'to win against', 'Beat the other team.'],
            ['beet', 'a dark red vegetable', 'A b<b>ee</b>t is a vegetable, like gr<b>ee</b>n beans.']],
        [['fair', 'fun festival, or treating everyone the same', 'A f<b>air</b> with rides in the open <b>air</b>.'],
            ['fare', 'the price of a ride', 'You pay a f<b>are</b> when you <b>are</b> riding the bus.']],
        [['loan', 'something lent', 'A l<b>oa</b>n is borrowed.'],
            ['lone', 'alone, the only one', '<i>lone</i> is inside a<b>lone</b>.']],
    ];
    // ── Commonly confused words that do NOT sound exactly alike ──
    const C = [
        [['accept', 'to take or agree to', '<b>A</b>ccept = <b>a</b>gree to take.'],
            ['except', 'but; leaving out', '<b>Ex</b>cept = <b>ex</b>clude, leave out.']],
        [['affect', 'to change something (an action)', '<b>A</b>ffect is the <b>A</b>ction.'],
            ['effect', 'a result (a thing)', '<b>E</b>ffect is the <b>E</b>nd result.']],
        [['lose', 'to misplace, or not win', '<i>lose</i> lost one of its o’s.'],
            ['loose', 'not tight', 'A g<b>oose</b> got l<b>oose</b>!']],
        [['than', 'used to compare', 'Th<b>a</b>n is for comp<b>a</b>ring.'],
            ['then', 'next, or at that time', 'Th<b>e</b>n is for wh<b>e</b>n (time).']],
        [['quiet', 'not noisy', 'Qui-et has two syllables, like a qui-et pet.'],
            ['quite', 'very, or completely', '<i>quite</i> has one syllable and ends in silent e, like <i>white</i>.']],
        [['desert', 'a very dry place where little rain falls', 'A desert has <b>one s</b>, like the one <b>s</b>and dune you might see.'],
            ['dessert', 'a sweet treat after a meal', 'De<b>ss</b>ert has two s’s for <b>s</b>trawberry <b>s</b>hortcake. You always want seconds!']],
        [['breath', 'the air you take in (a thing)', '<i>breath</i> (short e) is a thing you hold.'],
            ['breathe', 'to take in air (an action)', 'The <b>e</b> on br<b>ea</b>th<b>e</b> makes ea say long e: you breathe.']],
        [['chose', 'picked (in the past)', '<i>chose</i> rhymes with <i>nose</i>: it already happened.'],
            ['choose', 'to pick (now or later)', '<i>choose</i> rhymes with <i>shoes</i>: “Choose your shoes.”']],
        [['were', 'past of <i>are</i>', '<i>were</i> = the past of <i>are</i>: <i>we are → we were</i>.'],
            ['where', 'in what place', '<i>where</i> has <b>here</b> in it: a place word.'],
            ["we're", 'we are', 'The apostrophe stands for the missing <b>a</b> of <i>are</i>.']],
        [['advice', 'helpful ideas someone gives you (a thing)', '<i>advice</i> ends in <b>ice</b>: you can get some nice <b>ice</b> or some good adv<b>ice</b>. Both are things.'],
            ['advise', 'to give someone helpful ideas (an action)', '<i>advise</i> ends in <b>s</b> and sounds like <i>wise</i>: you advise someone to be wise.']],
        [['angel', 'a heavenly being in stories, or a very kind person', 'An ang<b>el</b> ends like jew<b>el</b> and cam<b>el</b>; say it “AYN-jel.”'],
            ['angle', 'the space between two lines that meet, like a corner', 'An ang<b>le</b> sounds like “ANG-gul” and ends like triang<b>le</b>.']],
        [['dairy', 'milk, cheese and foods made from milk', 'Cows on a d<b>air</b>y farm breathe fresh <b>air</b>; say it “DARE-ee.”'],
            ['diary', 'a book where you write about your day', 'In my d<b>i</b>ary, <b>I</b> write about my day; say it “DIE-uh-ree.”']],
        [['picture', 'a drawing, painting or photo', 'A pic<b>t</b>ure has a <b>t</b> you can hear: “PIK-chur.”'],
            ['pitcher', 'a jug for pouring, or the baseball player who throws', 'A pi<b>tch</b>er pi<b>tch</b>es the ball or pours from its spout: “PITCH-er.”']],
    ];
    const GROUP = {}, DEF = {}, TRICK = {}, KIND = {};
    for (const [list, kind] of [[H, 'h'], [C, 'c']]) for (const g of list) {
        const words = g.map(x => x[0]);
        for (const [w, d, t] of g) { GROUP[w] = words; DEF[w] = d; TRICK[w] = t || ''; KIND[w] = kind; }
    }
    const APOS = { "they're": 'they are', "you're": 'you are', "it's": 'it is', "who's": 'who is', "we're": 'we are' };
    const APOS_GROUPS = ['their', 'your', 'its', 'whose'];

    // ── Sentence bank. {word} marks the target word(s); a capital inside { } means it starts the sentence. ──
    const S = [
        // their / there / they're
        'The twins left {their} boots by the door.', 'Birds build {their} nests in the spring.', 'The players shook hands with {their} coach.',
        'My neighbors painted {their} fence bright yellow.', 'The kids packed {their} lunches for the field trip.', 'Bats use {their} ears to find food in the dark.',
        'The students showed {their} projects at the science fair.', 'Do you know where the campers put {their} tents?',
        'Put the books over {there} on the shelf.', 'Is {there} any milk left in the fridge?', '{There} are eight planets in our solar system.',
        'We drove to the beach and swam {there} all day.', '{There} is a spider on the ceiling!', 'I left my jacket {there} yesterday.',
        'Look! {There} goes the ice cream truck.', 'Once upon a time, {there} lived a kind dragon.',
        'The cookies smell great because {they\'re} still warm.', '{They\'re} going to the zoo on Saturday.', 'My cousins say {they\'re} excited about the trip.',
        'I like these shoes because {they\'re} so comfortable.', 'The geese are loud when {they\'re} flying south.', 'Ask the twins if {they\'re} ready to leave.',
        'Watch the puppies — {they\'re} chasing a butterfly!', 'Mom bought strawberries, and {they\'re} very sweet.',
        // your / you're
        'Please wash {your} hands before dinner.', 'Is this {your} backpack on the floor?', 'Don’t forget {your} library book.',
        'I love {your} drawing of the ocean.', 'Put on {your} helmet before you ride.', 'What is {your} favorite season?', 'Did {your} team win the game?',
        '{You\'re} the fastest runner on the team!', 'Tell me when {you\'re} ready to go.', 'I think {you\'re} going to love this book.',
        'If {you\'re} cold, grab a blanket.', '{You\'re} welcome to join our game.', 'Call me when {you\'re} done with the puzzle.', 'Raise your hand if {you\'re} hungry.',
        // its / it's
        'The dog wagged {its} tail.', 'The tree lost all of {its} leaves in the fall.', 'The bird fed {its} chicks a worm.',
        'Our town is proud of {its} new library.', 'The turtle pulled {its} head into the shell.', 'Every planet travels in {its} own path around the sun.',
        'The kitten licked {its} paw.', 'The company changed {its} name last year.',
        '{It\'s} raining, so bring an umbrella.', 'I think {it\'s} time for lunch.', '{It\'s} been a long day.', 'Look at that kite — {it\'s} stuck in the tree!',
        'My bike is old, but {it\'s} still fast.', '{It\'s} my turn to feed the fish.', 'Wear a coat because {it\'s} cold outside.', 'I like this song because {it\'s} so catchy.',
        // whose / who's
        '{Whose} jacket is on the floor?', 'Do you know {whose} turn it is?', 'That is the girl {whose} dog won the prize.', '{Whose} idea was it to bake cupcakes?',
        'I found a lunchbox, but I don’t know {whose} it is.', 'The boy {whose} kite broke was sad.', '{Whose} shoes are these?',
        '{Who\'s} coming to the party?', '{Who\'s} been eating my cereal?', 'Do you know {who\'s} going first?', 'I wonder {who\'s} knocking at the door.',
        '{Who\'s} ready for recess?', 'Guess {who\'s} here!', 'Tell me {who\'s} bringing the snacks.',
        // more apostrophe-test sentences
        'The farmers sold {their} corn at the market.', 'The ducks led {their} babies to the pond.', 'Is {there} a pencil I can borrow?',
        'My grandparents live in Maine, and we visit them {there} every summer.', 'The tomatoes are red, so {they\'re} ready to pick.', 'I hope {they\'re} not lost!',
        'Did you bring {your} swimsuit?', 'Thanks for sharing {your} crayons.', 'I can tell {you\'re} tired.', '{You\'re} going to need a jacket.',
        'The spider fixed {its} web.', 'A camel stores fat in {its} hump.', '{It\'s} hard to whistle with a mouth full of crackers.', 'Hurry up, {it\'s} almost time for the bus!',
        'The teacher asked {whose} paper had no name.', '{Whose} bike is leaning on the fence?', '{Who\'s} in charge of the class plant?', 'I can’t see {who\'s} at the front of the line.',
        // to / too / two
        'We walked {to} the park after school.', 'Give the ball {to} your sister.', 'She likes {to} read before bed.', 'We drove from Ohio {to} Texas.', 'Send a letter {to} Grandpa.',
        'This soup is {too} hot to eat.', 'Can I come {too}?', 'My little brother wants a turn, {too}.', 'The music was {too} loud, so I covered my ears.', 'I ate {too} much popcorn.',
        'Our cat had {two} kittens.', 'I have {two} brothers and one sister.', 'We waited {two} hours for the bus.', 'A bicycle has {two} wheels.', 'Cut the sandwich into {two} halves.',
        // the rest of the homophones
        'Can you {hear} the thunder?', 'I {hear} music next door.', 'Speak up so everyone can {hear} you.',
        'Come over {here} and look at this!', 'We have lived {here} for five years.', 'Please sign your name {here}.',
        'I {knew} the answer right away.', 'She {knew} all the words to the song.', 'Nobody {knew} where the cat was hiding.',
        'I got {new} sneakers for my birthday.', 'Our class has a {new} student from Brazil.', 'Let’s try a {new} game today.',
        'Please {write} your name at the top.', 'I like to {write} stories about dragons.', 'Did you {write} a thank-you note?',
        'Turn {right} at the stop sign.', 'You got every answer {right}!', 'Raise your {right} hand.',
        '{Which} flavor do you want?', 'I can’t decide {which} book to read.', '{Which} way is the library?',
        'The {witch} in the story had a talking cat.', 'Lena dressed up as a {witch} with a tall black hat.',
        'The {weather} is sunny and warm today.', 'We checked the {weather} before our hike.', 'Stormy {weather} kept us inside.',
        'I don’t know {whether} we will win.', 'Ask Mom {whether} we can stay up late.', 'We will play {whether} it rains or not.',
        'May I have a {piece} of pie?', 'One {piece} of the puzzle is missing.', 'Write your answer on a {piece} of paper.',
        'The two countries signed a {peace} treaty.', 'I need some {peace} and quiet.', 'The dove is a sign of {peace}.',
        'Be careful not to {break} the glass.', 'We get a short {break} after math.', 'If you drop that egg, it will {break}.',
        'Press the {brake} to stop your bike.', 'The driver stepped on the {brake} at the red light.',
        'I like {plain} yogurt with no fruit in it.', 'Buffalo once roamed the wide, grassy {plain}.', 'She wore a {plain} white shirt.',
        'Our {plane} landed in Chicago.', 'The paper {plane} flew across the room.', 'We waved at the {plane} high in the sky.',
        'Mix the {flour}, sugar and eggs.', 'Bread is made from {flour} and water.',
        'A bee landed on the {flower}.', 'She picked a yellow {flower} from the garden.',
        'Max {threw} the ball to his dog.', 'The pitcher {threw} a perfect strike.',
        'The train went {through} a long tunnel.', 'We walked {through} the forest.', 'Sunlight came in {through} the window.',
        'Dogs are not {allowed} in the store.', 'We were {allowed} to stay up late.',
        'Our teacher read the poem {aloud}.', 'Please read the directions {aloud}.',
        'We {passed} a fire truck on the highway.', 'I {passed} my swimming test!', 'She {passed} the salt to her dad.',
        'We walked {past} the bakery.', 'In the {past}, people wrote letters with feather pens.', 'It is ten minutes {past} three.',
        'Sit {by} me on the bus.', 'This book was written {by} my favorite author.', 'Please finish the project {by} Friday.',
        'I want to {buy} a new kite.', 'We went to the market to {buy} apples.',
        'Say {bye} to Grandma before we leave.', 'We waved {bye} to the ship.',
        'This present is {for} you.', 'We waited {for} the bus.', 'Thank you {for} the card.',
        'A square has {four} sides.', 'A dog has {four} legs.', 'We left at {four} o’clock.',
        'I have only {one} sister.', 'Just {one} cookie, please.',
        'Our team {won} the game.', 'She {won} first prize at the art show.',
        'Whales swim in the {sea}.', 'We collected shells by the {sea}.',
        'I can {see} the moon tonight.', 'Let’s go {see} a movie.',
        'A spider has {eight} legs.', 'School starts at {eight} o’clock.',
        'I {ate} a banana for breakfast.', 'The goat {ate} the whole carrot.',
        'The wind {blew} my hat away.', 'She {blew} out the candles.',
        'The sky is bright {blue} today.', 'He wore a {blue} jacket.',
        'Look both ways before you cross the {road}.', 'The {road} to the farm is bumpy.',
        'We {rode} our bikes to the lake.', 'Sara {rode} a horse at camp.',
        'Do you {know} the way home?', 'I {know} how to tie my shoes.',
        'There is {no} milk left.', '{No}, thank you.',
        'The dog dug a {hole} in the yard.', 'My sock has a {hole} in it.',
        'I can’t believe you ate the {whole} pizza!', 'We spent the {whole} day at the beach.',
        'The movie lasted one {hour}.', 'We waited an {hour} for the bus.',
        'This is {our} house.', '{Our} teacher loves science.',
        'The lion ate the {meat}.', 'Do you want {meat} or beans in your taco?',
        'Let’s {meet} at the park at noon.', 'I’m happy to {meet} you.',
        'The cat swished its {tail}.', 'A monkey can hang by its {tail}.',
        'Grandpa told us a {tale} about a clever fox.', 'My favorite fairy {tale} has a talking frog.',
        'The shoes were on {sale} for half price.', 'We had a bake {sale} at school.',
        'The wind filled the boat’s {sail}.', 'Next summer we will {sail} to the island.',
        'A brown {bear} caught a fish.', 'The {bear} slept all winter.',
        'Don’t walk on the hot sand in {bare} feet.', 'The trees were {bare} in winter.',
        'I need a new {pair} of socks.', 'A {pair} of ducks swam by.',
        'I ate a juicy {pear}.', 'The {pear} tree is full of fruit.',
        'There are seven days in a {week}.', 'We go swimming once a {week}.',
        'After being sick, I felt {weak}.', 'The bridge was too {weak} to hold a truck.',
        'Their {son} is in third grade.', 'The king had one {son}.',
        'The {sun} shines brightly at noon.', 'Wear a hat in the hot {sun}.',
        'I {heard} a strange noise.', 'Have you {heard} the news?',
        'A {herd} of cows stood in the field.', 'The {herd} of elephants walked to the river.',
        'Please {wait} for me!', 'We had to {wait} in line.',
        'The baby’s {weight} was seven pounds.', 'The doctor checked my height and {weight}.',
        'Did we get any {mail} today?', 'The {mail} carrier brought a package.',
        'A {male} lion has a big mane.', 'The {male} cardinal is bright red.',
        'Owls hunt at {night}.', 'Good {night}, sleep tight!',
        'The {knight} wore shiny armor.', 'A brave {knight} guarded the castle.',
        'The raccoon tried to {steal} our snacks.', 'It is wrong to {steal}.',
        'The bridge is made of {steel}.', 'The pot is {steel}, so it won’t break.',
        'I tripped on the top {stair}.', 'Each {stair} creaked as we climbed.',
        'It is rude to {stare} at people.', 'The cat likes to {stare} at the fish tank.',
        'My {dear} friend sent me a card.', 'The letter began, “{Dear} Grandma.”',
        'A {deer} ran across the trail.', 'The {deer} nibbled the grass.',
        'The {main} road goes through town.', 'What is the {main} idea of the story?',
        'The horse shook its long {mane}.', 'The lion’s {mane} is golden.',
        'The {scent} of roses filled the room.', 'The dog followed the {scent} of the fox.',
        'A penny is worth one {cent}.', 'I don’t have a single {cent} left.',
        'I {sent} my aunt a letter.', 'The coach {sent} in a new player.',
        'The table is made of {wood}.', 'We gathered {wood} for the campfire.',
        'I {would} love to visit Japan.', '{Would} you like some juice?',
        'The {principal} visited our classroom.', 'Our {principal} reads to us at morning meeting.',
        'Honesty is an important {principle}.', 'Our club follows one simple {principle}: be kind.',
        'The exercise bike is {stationary}, so it never moves.', 'The car stayed {stationary} at the red light.',
        'Mom wrote a letter on fancy {stationery}.', 'The shop sells {stationery}, such as paper and envelopes.',
        'The teacher wrote on the {board}.', 'We played a {board} game.',
        'I was {bored} on the long car ride.', 'The kids got {bored} waiting.',
        'The tired horse let out a {groan}.', 'We heard a {groan} when the bell rang for more homework.',
        'Wow, you have {grown} so tall!', 'The seeds have {grown} into plants.',
        'She tied a belt around her {waist}.', 'The water came up to my {waist}.',
        'Don’t {waste} water.', 'Recycling keeps {waste} out of the ocean.',
        'I stubbed my {toe} on the table.', 'My big {toe} pokes through my sock.',
        'The truck came to {tow} our car.', 'We had to {tow} the broken boat to shore.',
        'The bird ate a red {berry}.', 'Is this {berry} safe to eat?',
        'Dogs like to {bury} bones.', 'Pirates {bury} treasure in stories.',
        'Grandma {made} soup for us.', 'This shirt is {made} of cotton.',
        'In the story, the {maid} cleaned the castle.', 'The hotel {maid} made the beds.',
        'Have you {seen} my shoes?', 'I have never {seen} snow.',
        'The last {scene} of the play was funny.', 'The painting shows a winter {scene}.',
        'We ran around the race {course}.', 'Of {course} you can come!',
        'The sandpaper felt {coarse}.', 'The dog has {coarse}, wiry fur.',
        'I {missed} the bus this morning.', 'We {missed} you at the party.',
        'A light {mist} covered the lake.', 'The {mist} made the windows damp.',
        'I {guessed} the answer to the riddle.', 'Nobody {guessed} the secret.',
        'We have a {guest} staying with us.', 'Our {guest} brought flowers.',
        'The {rain} kept us inside.', 'Heavy {rain} flooded the street.',
        'The queen’s {reign} lasted fifty years.', 'During his {reign}, the king built many bridges.',
        'Pull the left {rein} to turn the horse.', 'The rider held one {rein} in each hand.',
        'Fishing takes a lot of {patience}.', 'Thank you for your {patience}.',
        'The doctor has many {patients} today.', 'The nurse checked on her {patients}.',
        'She brushed her long {hair}.', 'I got my {hair} cut.',
        'The tortoise raced the {hare}.', 'A {hare} has long ears and strong back legs.',
        'The bird {flew} to its nest.', 'We {flew} to Florida last winter.',
        'I stayed home with the {flu}.', 'Wash your hands so you don’t catch the {flu}.',
        'We had a {great} time at the fair.', 'You did a {great} job!',
        'Please {grate} the cheese for the pasta.', 'Dad will {grate} some carrots for the salad.',
        'May I have {some} water?', '{Some} birds fly south for the winter.',
        'The {sum} of 4 and 5 is 9.', 'Add the numbers to find the {sum}.',
        'We climbed to the {peak} of the mountain.', 'Snow covered the mountain {peak}.',
        'Don’t {peek} at your presents!', 'Take a quick {peek} in the oven.',
        'A {cell} is the smallest living part of your body.', 'The prisoner sat in a small {cell}.',
        'We {sell} lemonade in the summer.', 'The farmer will {sell} eggs at the market.',
        'Our team {beat} the Tigers.', 'Can you {beat} my high score?',
        'A {beet} is a dark red vegetable.', 'We pulled a {beet} from the garden.',
        'We rode the Ferris wheel at the county {fair}.', 'It’s not {fair} that he got two turns.',
        'The bus {fare} is two dollars.', 'Dad paid the taxi {fare}.',
        'The bank gave them a {loan} to buy a house.', 'Thanks for the {loan} of your pencil.',
        'A {lone} wolf howled on the hill.', 'One {lone} tree stood in the field.',
        // confused words
        'I {accept} your apology.', 'Please {accept} this gift.', 'The store does not {accept} cash.', 'Will you {accept} the job?',
        'Everyone came {except} Tom.', 'I like all fruit {except} grapes.', 'We have class every day {except} Sunday.', 'All the cookies are gone {except} one.',
        'Cold weather can {affect} your plants.', 'Not enough sleep will {affect} how you feel.', 'Noise can {affect} how well you study.', 'Will the rain {affect} the game?',
        'The medicine had a good {effect}.', 'What {effect} did the storm have on the town?', 'The new rule had a big {effect} on recess.', 'The movie’s special {effect} was amazing.',
        'Don’t {lose} your mittens.', 'If we {lose} this game, we’re out.', 'I always {lose} my pencils.', 'Try not to {lose} your place in the book.',
        'My tooth is {loose}!', 'The dog got {loose} and ran away.', 'This belt is too {loose}.', 'A {loose} board on the porch squeaks.',
        'My dog is bigger {than} your cat.', 'I would rather read {than} watch TV.', 'A whale is heavier {than} an elephant.', 'This book is longer {than} that one.',
        'First we ate, and {then} we played.', 'Finish your homework, and {then} you can go outside.', 'Mix the batter, {then} pour it into the pan.', 'We lived in Texas back {then}.',
        'Please be {quiet} in the library.', 'The house was {quiet} at night.', 'A mouse is a {quiet} little animal.', 'Everyone was {quiet} during the test.',
        'The test was {quite} easy.', 'I’m not {quite} finished yet.', 'The puzzle was {quite} hard.', 'It is {quite} cold this morning.',
        'Camels can live in the hot {desert}.', 'The Sahara is a huge {desert}.', 'Cactuses grow in the {desert}.', 'Very little rain falls in the {desert}.',
        'We had ice cream for {dessert}.', 'What’s for {dessert}?', 'Apple pie is my favorite {dessert}.', 'You may have {dessert} after dinner.',
        'Take a deep {breath}.', 'I held my {breath} under water.', 'On a cold day, you can see your {breath}.', 'The runner was out of {breath}.',
        'Fish {breathe} with gills.', 'It was hard to {breathe} at the top of the mountain.', 'Remember to {breathe} slowly when you are nervous.', 'Whales come up to {breathe} air.',
        'Yesterday I {chose} the red bike.', 'She {chose} a book about sharks.', 'Last week we {chose} a class pet.', 'Grandpa {chose} the blue paint.',
        'Today you can {choose} the game.', 'Which color will you {choose}?', 'It is hard to {choose} just one cupcake.', 'Please {choose} a partner.',
        'The kids {were} playing tag.', 'We {were} late for school.', 'You {were} right about the weather.', 'The cookies {were} still warm.',
        '{Where} is my backpack?', 'I know {where} you hid it.', '{Where} do penguins live?', 'This is the park {where} we met.',
        '{We\'re} going to the beach tomorrow.', '{We\'re} so happy you came!', 'Hooray, {we\'re} almost there!', 'Mom says {we\'re} having tacos tonight.',
        'Grandpa gave me good {advice} about fishing.', 'Can I ask you for some {advice}?', 'My coach’s {advice} was to keep my eye on the ball.',
        'The doctor will {advise} you to rest.', 'I {advise} you to bring an umbrella.', 'Mom likes to {advise} us before a big test.',
        'The {angel} on top of the tree glowed.', 'You were an {angel} to help me clean up!', 'In the play, Mia wore {angel} wings.',
        'Each corner of a square is a right {angle}.', 'Use a ruler to measure the {angle}.', 'From this {angle}, the tower looks crooked.',
        'Milk and cheese are {dairy} foods.', 'The cows on the {dairy} farm are milked every morning.', 'Yogurt is in the {dairy} aisle.',
        'I write in my {diary} every night.', 'She keeps her {diary} locked with a tiny key.', 'My {diary} has a page for every day of the year.',
        'Draw a {picture} of your house.', 'Grandma has a {picture} of me on her fridge.', 'This {picture} shows a sunset over the lake.',
        'Pour the lemonade from the {pitcher}.', 'The {pitcher} threw the ball to home plate.', 'Fill the {pitcher} with cold water.',
        // two or more target words (used by "fix two")
        '{Their} house is right over {there}.', '{They\'re} bringing {their} dog to the park.', '{It\'s} time to give the dog {its} bath.',
        '{Your} sister said {you\'re} coming {too}.', 'I {knew} you would like the {new} game.', 'Please {write} the {right} answer.',
        'I can {hear} the birds from {here}.', 'We {ate} {eight} pancakes!', 'The wind {blew} my {blue} hat away.',
        '{Who\'s} going to find out {whose} shoe this is?', 'We {rode} our bikes down the dirt {road}.', 'I {threw} the ball {through} the hoop.',
        '{Our} flight leaves in one {hour}.', 'Can I have a {piece} of cake {too}?', 'We went {to} the store to {buy} {two} apples.',
        'I {know} there is {no} more milk.', 'The {knight} rode all {night}.', '{Whose} {pair} of shoes is this?',
        'We saw a {bear} and {its} cub.', 'Did you {see} the seals in the {sea}?', 'I {heard} a {herd} of goats.',
        'The {weather} report says {it\'s} going to snow.', '{There} are {four} kids in my family.', 'I {won} {one} game and lost two.',
        '{Your} cookies are {too} good to share!', 'We {made} a {great} sandcastle.', 'The {principal} said {you\'re} all invited.',
        'Mix the {flour}, and {then} add the eggs.', 'I’d rather have {dessert} {than} vegetables.', '{We\'re} not sure {where} the puppy went.',
        'Don’t {lose} your {new} gloves.', 'The house was {quite} {quiet} after the guests left.', 'Everyone {except} Ben could {hear} the bell.',
        'The {sun} came out after the {rain}.', 'Mrs. Lee said her {son} {ate} three tacos.', 'Please {write} a {tale} about a dragon.',
        'The {deer} lifted {its} {tail} and ran.', '{Some} kids walked {by} the lake.', 'We will {meet} at the {fair} at noon.',
        'Take a deep {breath} and {then} jump.', 'Yesterday I {chose} the {plain} bagel.', 'The {plane} flew {through} the clouds.',
    ];
    // Each sentence → { s, slots: [{word, cap}] }
    const parse = s => ({ s, slots: [...s.matchAll(/\{([^}]+)\}/g)].map(m => ({ word: m[1].toLowerCase(), cap: /^[A-Z]/.test(m[1]) })) });
    const ALL = S.map(parse);
    for (const x of ALL) for (const sl of x.slots) if (!GROUP[sl.word]) throw new Error('lesson-10: unknown word ' + sl.word);
    const ONE = ALL.filter(x => x.slots.length === 1);
    const MULTI = ALL.filter(x => x.slots.length >= 2);
    // Split the one-slot sentences into pools so the same sentence rarely appears twice on one sheet.
    const POOL = [0, 1, 2].map(k => ONE.filter((_, i) => i % 3 === k));
    const isApos = w => APOS_GROUPS.includes(GROUP[w][0]);
    const capIf = (w, cap) => (cap ? LA.cap(w) : w);
    /** Fill a sentence: fn(slotIndex, slot) returns the HTML for that slot. */
    const fill = (x, fn) => { let i = 0; return x.s.replace(/\{([^}]+)\}/g, () => { const k = i++; return fn(k, x.slots[k]); }); };
    const plain = x => fill(x, (k, sl) => capIf(sl.word, sl.cap));
    const others = w => GROUP[w].filter(o => o !== w);
    const meaning = w => `<i>${w}</i> means “${DEF[w]}.”`;
    const why = w => `${meaning(w)} ${TRICK[w]}`;
    const HINTS = {
        their: 'Ask: does it show who owns something? Does “they are” fit? Is it a place, or “there is / there are”?',
        your: 'Try “you are” in the blank. Does the sentence still make sense?',
        its: 'Try “it is” or “it has” in the blank. Does the sentence still make sense?',
        whose: 'Try “who is” or “who has” in the blank. Does the sentence still make sense?',
        to: 'Is it a number? Does it mean “also” or “more than enough”? If not, it is the little word that points the way.',
        were: 'Try “we are.” Is it asking about a place? Or is it the past of “are”?',
    };
    const hintFor = w => HINTS[GROUP[w][0]] || `Think about what the sentence means. Which word means ${GROUP[w].map(o => '“' + DEF[o].replace(/<[^>]+>/g, '') + '”').join(' and which means ')}?`;

    /** The substitution test, written out for the sentence. */
    function testSol(x, w) {
        const sl = x.slots[0];
        const rest = x.s.slice(x.s.indexOf('}') + 1).trim();
        const hasForm = /^(been|got|gone)\b/.test(rest);
        const exp = c => (c === "it's" || c === "who's") && hasForm ? APOS[c].replace(' is', ' has') : APOS[c];
        const show = c => fill(x, () => `<b>${capIf(exp(c), sl.cap)}</b>`);
        if (APOS[w]) return `Test: “${show(w)}” makes sense, so write <b>${capIf(w, sl.cap)}</b> (= ${exp(w)}).`;
        const c = GROUP[w].find(o => APOS[o]);
        const owner = w === 'there' ? 'It is not an owner word either: it tells a place or starts “there is / there are.”' : `Use the owner word <b>${w}</b> (${DEF[w]}).`;
        return `Test: “${show(c)}” does not make sense, so it cannot be <i>${c}</i>. ${owner}`;
    }

    // ── Sample sentences for the "use both words" writing task ──
    const BOTH = [
        [['their', 'there', "they're"], "<i>They're</i> hanging <i>their</i> coats over <i>there</i>."],
        [['to', 'too', 'two'], 'The <i>two</i> of us went <i>to</i> the pool, and Dad came <i>too</i>.'],
        [['your', "you're"], "<i>You're</i> going to love <i>your</i> new bike."],
        [['its', "it's"], "<i>It's</i> fun to watch the puppy chase <i>its</i> tail."],
        [['whose', "who's"], "<i>Who's</i> going to tell me <i>whose</i> sock this is?"],
        [['hear', 'here'], 'Come <i>here</i> so you can <i>hear</i> the song.'],
        [['knew', 'new'], 'I <i>knew</i> you would like your <i>new</i> puppy.'],
        [['write', 'right'], 'Did I <i>write</i> the <i>right</i> answer?'],
        [['weather', 'whether'], 'I wonder <i>whether</i> the <i>weather</i> will be sunny tomorrow.'],
        [['piece', 'peace'], 'I ate a <i>piece</i> of cake in <i>peace</i> and quiet.'],
        [['break', 'brake'], 'If the <i>brake</i> stops working, the bike might <i>break</i>.'],
        [['plain', 'plane'], 'The <i>plane</i> flew over the wide, flat <i>plain</i>.'],
        [['flour', 'flower'], 'I spilled <i>flour</i> on the <i>flower</i> by the kitchen window.'],
        [['threw', 'through'], 'Jake <i>threw</i> the ball <i>through</i> the hoop.'],
        [['allowed', 'aloud'], 'We are not <i>allowed</i> to talk <i>aloud</i> during the test.'],
        [['passed', 'past'], 'We <i>passed</i> the library and walked <i>past</i> the park.'],
        [['by', 'buy', 'bye'], 'We said <i>bye</i> to Dad and went to <i>buy</i> snacks at the shop <i>by</i> the station.'],
        [['for', 'four'], 'I made <i>four</i> cards <i>for</i> my friends.'],
        [['one', 'won'], 'Our team <i>won</i> by <i>one</i> point.'],
        [['sea', 'see'], 'From the cliff we could <i>see</i> the <i>sea</i>.'],
        [['eight', 'ate'], 'The hungry puppy <i>ate</i> <i>eight</i> treats.'],
        [['blew', 'blue'], 'The wind <i>blew</i> my <i>blue</i> kite into a tree.'],
        [['road', 'rode'], 'We <i>rode</i> our bikes along the bumpy <i>road</i>.'],
        [['know', 'no'], 'I <i>know</i> there are <i>no</i> cookies left.'],
        [['hole', 'whole'], 'The mouse ate the <i>whole</i> cracker and ran into its <i>hole</i>.'],
        [['hour', 'our'], '<i>Our</i> bus comes in one <i>hour</i>.'],
        [['meat', 'meet'], 'Let’s <i>meet</i> at the shop that sells <i>meat</i> pies.'],
        [['tail', 'tale'], 'The <i>tale</i> was about a fox with a bushy <i>tail</i>.'],
        [['sale', 'sail'], 'Dad found a new <i>sail</i> for our boat at the <i>sale</i>.'],
        [['bear', 'bare'], 'The <i>bear</i> climbed the <i>bare</i> tree.'],
        [['pair', 'pear'], 'I bought a <i>pair</i> of socks and a <i>pear</i>.'],
        [['week', 'weak'], 'I felt <i>weak</i> for a <i>week</i> after the flu.'],
        [['night', 'knight'], 'The <i>knight</i> guarded the castle all <i>night</i>.'],
        [['heard', 'herd'], 'We <i>heard</i> the <i>herd</i> of cows mooing.'],
        [['wait', 'weight'], '<i>Wait</i> here while the nurse checks your <i>weight</i>.'],
        [['principal', 'principle'], 'Our <i>principal</i> has one <i>principle</i>: every student matters.'],
        [['accept', 'except'], 'The shop will <i>accept</i> every coin <i>except</i> pennies.'],
        [['affect', 'effect'], 'The storm will <i>affect</i> our trip; one <i>effect</i> is a late start.'],
        [['lose', 'loose'], 'If your shoelace is <i>loose</i>, you might <i>lose</i> your shoe.'],
        [['than', 'then'], 'I ate lunch, and <i>then</i> I felt fuller <i>than</i> ever.'],
        [['quiet', 'quite'], 'The library was <i>quite</i> <i>quiet</i> this morning.'],
        [['desert', 'dessert'], 'In the hot <i>desert</i>, we dreamed about a cold <i>dessert</i>.'],
        [['breath', 'breathe'], '<i>Breathe</i> in slowly, and then hold your <i>breath</i>.'],
        [['chose', 'choose'], 'Yesterday I <i>chose</i> the game, so today you can <i>choose</i>.'],
        [['were', 'where', "we're"], "<i>We're</i> not sure <i>where</i> the kids <i>were</i> going."],
        [['advice', 'advise'], 'I <i>advise</i> you to follow your coach’s <i>advice</i>.'],
        [['angel', 'angle'], 'The paper <i>angel</i> had wings folded at a sharp <i>angle</i>.'],
        [['dairy', 'diary'], 'In my <i>diary</i>, I wrote about our trip to the <i>dairy</i> farm.'],
        [['picture', 'pitcher'], 'I drew a <i>picture</i> of the <i>pitcher</i> throwing a fastball.'],
    ];

    LA.register({
        course: 'spelling',
        id: 10,
        goals: [
            'Know what <b>homophones</b> are and why you must spell them by <b>meaning</b>, not by sound.',
            'Use the <b>apostrophe test</b> to choose <i>their/they’re</i>, <i>its/it’s</i>, <i>your/you’re</i> and <i>whose/who’s</i>.',
            'Choose correctly among <i>there/their/they’re</i>, <i>to/too/two</i> and dozens of other homophones, with a memory trick for each.',
            'Tell apart look-alike words such as <i>accept/except</i>, <i>affect/effect</i>, <i>lose/loose</i> and <i>than/then</i>.',
            'Proofread sentences for homophone mistakes that a spell checker cannot catch.',
        ],
        reminder: 'Homophones sound alike but mean different things: spell by MEANING. Apostrophe test: if “it is / they are / you are / who is” fits, use the apostrophe word (it’s, they’re, you’re, who’s); owner words have no apostrophe (its, their, your, whose).',
        tutorial: [
            {
                h: 'Same sound, different word',
                html: `<p><b>Homophones</b> are words that <b>sound the same</b> but are <b>spelled differently</b> and <b>mean different things</b>.
                    (<i>homo</i> = same, <i>phone</i> = sound.) Your ears cannot help you choose. Only the <b>meaning</b> of the sentence can.</p>
                    <table><tr><th>Sounds like…</th><th>Spelling 1</th><th>Spelling 2</th></tr>
                    <tr><td>/nō/</td><td><b>know</b>: be sure of something</td><td><b>no</b>: not yes</td></tr>
                    <tr><td>/pēs/</td><td><b>piece</b>: a part of something</td><td><b>peace</b>: calm, no fighting</td></tr>
                    <tr><td>/plān/</td><td><b>plane</b>: an airplane</td><td><b>plain</b>: simple, or flat land</td></tr>
                    <tr><td>/flour/</td><td><b>flour</b>: powder for baking</td><td><b>flower</b>: a blossom</td></tr></table>
                    <div class="la-key">A spell checker will <b>not</b> catch a homophone mistake. “I ate a peace of pie” has no misspelled
                    words, but it is still wrong! You are the only one who can fix it.</div>`,
            },
            {
                h: 'The apostrophe test',
                html: `<p>Many mix-ups are between a <b>contraction</b> (two words squeezed together) and an <b>owner word</b> (a possessive
                    pronoun). The apostrophe in a contraction stands for <b>missing letters</b>.</p>
                    <table><tr><th>Contraction (has ’)</th><th>Owner word (no ’)</th></tr>
                    <tr><td><b>it’s</b> = it is / it has</td><td><b>its</b> = belonging to it</td></tr>
                    <tr><td><b>they’re</b> = they are</td><td><b>their</b> = belonging to them</td></tr>
                    <tr><td><b>you’re</b> = you are</td><td><b>your</b> = belonging to you</td></tr>
                    <tr><td><b>who’s</b> = who is / who has</td><td><b>whose</b> = belonging to whom</td></tr></table>
                    <div class="la-rule">Say the long form in the blank. If it makes sense → use the apostrophe. If not → no apostrophe.</div>
                    <ul><li>“The dog wagged ___ tail.” → “The dog wagged <i>it is</i> tail”? No sense. → <b>its</b></li>
                    <li>“___ raining.” → “<i>It is</i> raining.” Makes sense. → <b>It’s</b></li></ul>
                    <div class="la-warn"><b>Watch out:</b> owner words like <i>his, hers, ours, its, theirs, yours, whose</i> <b>never</b>
                    have an apostrophe. Think: “<i>his</i> has none, so <i>its</i> has none.”</div>`,
            },
            {
                h: 'There, their, they’re · to, too, two',
                html: `<div class="la-cols"><div><h4>there · their · they’re</h4>
                    <ul><li><b>there</b> = a place, or <i>there is / there are</i>. It has <b>here</b> inside: t<b>here</b>, w<b>here</b>, <b>here</b>.</li>
                    <li><b>their</b> = belongs to them. It has <b>heir</b> inside, and an heir owns things.</li>
                    <li><b>they’re</b> = they are.</li></ul>
                    <p class="la-model">“<i>They’re</i> putting <i>their</i> bikes over <i>there</i>.”</p></div>
                    <div><h4>to · too · two</h4>
                    <ul><li><b>two</b> = the number 2. <b>Tw</b> words are about two: <i>twin, twice, twelve</i>.</li>
                    <li><b>too</b> = also, or more than enough. It has an extra o: <i>too many o’s!</i></li>
                    <li><b>to</b> = everything else: <i>go to school, love to read</i>.</li></ul>
                    <p class="la-model">“The <i>two</i> puppies ran <i>to</i> the gate, and the kitten came <i>too</i>.”</p></div></div>
                    <div class="la-tip">For <b>too</b>, try swapping in <i>also</i> or <i>very much</i>. If it works, you need the extra o.</div>`,
            },
            {
                h: 'Memory tricks for more homophones',
                html: `<p>For most pairs there is no rule, so use a <b>memory trick</b>: a word hidden inside, a picture, or a rhyme.</p>
                    <table><tr><th>Word</th><th>Meaning</th><th>Trick</th></tr>
                    <tr><td><b>hear</b> / here</td><td>listen / this place</td><td>You h<b>ear</b> with your <b>ear</b>.</td></tr>
                    <tr><td><b>piece</b> / peace</td><td>a part / calm</td><td>A <b>pie</b>ce of <b>pie</b>.</td></tr>
                    <tr><td><b>brake</b> / break</td><td>stops a bike / smash</td><td>A r<b>ake</b> in the br<b>ake</b>s.</td></tr>
                    <tr><td><b>plane</b> / plain</td><td>airplane / simple</td><td><i>plane</i> is the end of air<b>plane</b>.</td></tr>
                    <tr><td><b>meet</b> / meat</td><td>come together / food</td><td>Two e’s for two people meeting; you <b>eat</b> m<b>eat</b>.</td></tr>
                    <tr><td><b>ate</b> / eight</td><td>past of eat / 8</td><td><i>ate</i> has the same letters as <i>eat</i>.</td></tr>
                    <tr><td><b>principal</b> / principle</td><td>head of school / a rule</td><td>The princip<b>al</b> is your p<b>al</b>; a princip<b>le</b> is a ru<b>le</b>.</td></tr>
                    <tr><td><b>stationery</b> / stationary</td><td>paper / not moving</td><td>Station<b>e</b>ry for l<b>e</b>tt<b>e</b>rs; station<b>a</b>ry = st<b>a</b>nding still.</td></tr>
                    <tr><td><b>would</b> (could, should)</td><td>helping verb</td><td><b>O</b>h <b>U</b> <b>L</b>ucky <b>D</b>uck.</td></tr></table>
                    <div class="la-chips"><span>knew / new</span><span>write / right</span><span>threw / through</span><span>blew / blue</span><span>road / rode</span><span>hole / whole</span><span>hour / our</span><span>tail / tale</span><span>bear / bare</span><span>pair / pear</span><span>week / weak</span><span>heard / herd</span></div>`,
            },
            {
                h: 'Past-tense pairs: passed, threw, knew…',
                html: `<p>Many homophones come in pairs where <b>one word is a past-tense verb</b>. If the sentence needs an action that
                    already happened, choose the verb, and check it against its present form.</p>
                    <table><tr><th>Action (past)</th><th>Present form</th><th>Its sound-alike</th></tr>
                    <tr><td><b>passed</b></td><td>pass</td><td><b>past</b>: “walk past,” “in the past”</td></tr>
                    <tr><td><b>threw</b></td><td>throw</td><td><b>through</b>: in one side and out the other</td></tr>
                    <tr><td><b>knew</b></td><td>know</td><td><b>new</b>: not old</td></tr>
                    <tr><td><b>rode</b></td><td>ride</td><td><b>road</b>: a street</td></tr>
                    <tr><td><b>blew</b></td><td>blow</td><td><b>blue</b>: a color</td></tr>
                    <tr><td><b>won</b></td><td>win</td><td><b>one</b>: the number 1</td></tr>
                    <tr><td><b>heard</b></td><td>hear</td><td><b>herd</b>: a group of animals</td></tr>
                    <tr><td><b>guessed</b> · <b>missed</b></td><td>guess · miss</td><td><b>guest</b> (a visitor) · <b>mist</b> (light fog)</td></tr></table>
                    <div class="la-tip"><b>Try it:</b> put the sentence into the present. “We <i>passed</i> the school” → “We <i>pass</i> the
                    school.” Works! But “We walked <i>past</i> the school” → “We walked <i>pass</i> the school”? No. So use <i>past</i>.</div>`,
            },
            {
                h: 'Look-alike words that are easy to mix up',
                html: `<p>These words do <b>not</b> sound exactly the same, but they are close enough to trip up even adults.</p>
                    <table><tr><th>Words</th><th>How to tell them apart</th></tr>
                    <tr><td><b>accept</b> / <b>except</b></td><td><b>A</b>ccept = <b>a</b>gree to take. <b>Ex</b>cept = <b>ex</b>clude, leave out.</td></tr>
                    <tr><td><b>affect</b> / <b>effect</b></td><td><b>A</b>ffect is the <b>A</b>ction (a verb). <b>E</b>ffect is the <b>E</b>nd result (a thing).</td></tr>
                    <tr><td><b>lose</b> / <b>loose</b></td><td><i>lose</i> = misplace or not win. <i>loose</i> = not tight: “A g<b>oose</b> got l<b>oose</b>.”</td></tr>
                    <tr><td><b>than</b> / <b>then</b></td><td>Th<b>a</b>n is for comp<b>a</b>ring. Th<b>e</b>n is for wh<b>e</b>n (time, next).</td></tr>
                    <tr><td><b>quiet</b> / <b>quite</b></td><td>qui-et (two syllables) = not noisy. quite (one syllable) = very.</td></tr>
                    <tr><td><b>desert</b> / <b>dessert</b></td><td>De<b>ss</b>ert has two s’s for <b>s</b>trawberry <b>s</b>hortcake: you always want seconds.</td></tr>
                    <tr><td><b>breath</b> / <b>breathe</b></td><td>Take a <i>breath</i> (thing). You <i>breathe</i> (action); the final e makes ea say long e.</td></tr>
                    <tr><td><b>chose</b> / <b>choose</b></td><td><i>chose</i> rhymes with <i>nose</i> (past). <i>choose</i> rhymes with <i>shoes</i> (now).</td></tr>
                    <tr><td><b>were</b> / <b>where</b> / <b>we’re</b></td><td>past of <i>are</i> / a place (has <b>here</b>) / we are</td></tr>
                    <tr><td><b>advice</b> / <b>advise</b></td><td>Good adv<b>ice</b> is a thing, like n<b>ice</b> <b>ice</b>. To adv<b>ise</b> (sounds like <i>wise</i>) is the action.</td></tr>
                    <tr><td><b>angel</b> / <b>angle</b></td><td>“AYN-jel” ends like cam<b>el</b>. “ANG-gul” ends like triang<b>le</b>.</td></tr>
                    <tr><td><b>dairy</b> / <b>diary</b></td><td>A d<b>air</b>y farm has fresh <b>air</b> and cows. In a d<b>i</b>ary, <b>I</b> write about my day.</td></tr>
                    <tr><td><b>picture</b> / <b>pitcher</b></td><td>Say them carefully: “PIK-chur” (a drawing) has a <b>c</b> and a <b>t</b>; “PITCH-er” (a jug, or the player who pitches) has <b>tch</b>.</td></tr></table>
                    <div class="la-tip">Many look-alike mistakes come from saying a word too fast. Say it slowly, part by part, before you write it.</div>`,
            },
            {
                h: 'Putting it together: a homophone check',
                html: `<p>When you proofread, stop at every word that has a sound-alike and ask:</p>
                    <ol><li><b>What does this sentence mean?</b> Read the whole sentence, not just the word.</li>
                    <li><b>Is there an apostrophe word?</b> Say the long form (<i>it is, they are, you are, who is, we are</i>). Does it fit?</li>
                    <li><b>Is it a past-tense action?</b> Check it against the present form (<i>threw → throw</i>).</li>
                    <li><b>Use the memory trick.</b> (<i>a piece of pie</i>, <i>hear with your ear</i>…)</li></ol>
                    <div class="la-warn"><b>Classic mistakes:</b> <i>Your welcome</i> (✗) → <i>You’re welcome</i> ✓ ·
                    <i>The dog wagged it’s tail</i> (✗) → <i>its</i> ✓ · <i>I’m going to</i> (✓) but <i>me to</i> → <i>me too</i> ✓ ·
                    <i>Their going home</i> (✗) → <i>They’re</i> ✓</div>
                    <div class="la-tip"><b>Study routine:</b> write each pair in your word book with its meaning and a little
                    picture or trick. Then write one sentence that uses <b>both</b> words correctly.</div>`,
            },
        ],
        summary: [
            { topic: 'Homophones', points: ['Same sound, different spelling and meaning', 'Spell by meaning; a spell checker won’t help'] },
            { topic: 'Apostrophe test', points: ['it’s = it is · they’re = they are · you’re = you are · who’s = who is', 'Owner words have no apostrophe: its, their, your, whose'] },
            { topic: 'Big three', points: ['there = place (has “here”) · their = owns (has “heir”)', 'two = 2 · too = also/very · to = everything else'] },
            { topic: 'Look-alikes', points: ['Affect = Action, Effect = End result', 'Than compares; then tells when', 'Dessert has two s’s for strawberry shortcake'] },
        ],
        examples: [
            { title: 'Which word means…?', q: 'Which word means “the part that stops a car or bike”: <b>break</b> or <b>brake</b>?', steps: ['Think of the meanings: <i>break</i> = to smash; <i>brake</i> = the stopping part.', 'Memory trick: “a r<b>ake</b> in the br<b>ake</b>s.”'], answer: '<b>brake</b>' },
            { title: 'The apostrophe test', q: '“The cat licked ___ paw.” Write <b>its</b> or <b>it’s</b>.', steps: ['Try the long form: “The cat licked <i>it is</i> paw.”', 'That makes no sense, so it is not the contraction.', 'The paw belongs to the cat, so use the owner word with no apostrophe.'], answer: '<b>its</b>' },
            { title: 'There, their, they’re', q: '“The kids forgot ___ lunches.” Choose <b>there</b>, <b>their</b> or <b>they’re</b>.', steps: ['Is it a place? No: the word is followed by a thing (<i>lunches</i>).', 'Does “they are” fit? “The kids forgot <i>they are</i> lunches”? No.', 'The lunches belong to the kids, so use the owner word.'], answer: '<b>their</b>' },
            { title: 'To, too, two', q: '“This box is ___ heavy for me.”', steps: ['Is it the number 2? No.', 'Try “very much”: “This box is <i>very much</i> heavy”: it means <i>more than enough</i>.', 'That meaning takes the extra o.'], answer: '<b>too</b>' },
            { title: 'Past-tense pairs', q: '“The ball flew ___ the window.” <b>threw</b> or <b>through</b>?', steps: ['<i>threw</i> is the past of <i>throw</i>. Is there a throwing action here? The action is <i>flew</i>.', 'The ball went in one side of the window and out the other.'], answer: '<b>through</b>' },
            { title: 'Look-alike words', q: '“My tooth is ___!” <b>lose</b> or <b>loose</b>?', steps: ['<i>lose</i> = misplace or not win. <i>loose</i> = not tight.', 'A wobbly tooth is not tight.', 'Trick: “A g<b>oose</b> got l<b>oose</b>.”'], answer: '<b>loose</b>' },
            { title: 'Proofread', q: 'Find and fix the two mistakes: “Their going to the park to fly there new kite.”', steps: ['<i>Their going</i>: try “they are going.” It fits, so write <b>They’re</b>.', '<i>there new kite</i>: the kite belongs to them, so write <b>their</b>.', '<i>to the park</i> and <i>to fly</i> are correct: “to” points the way.'], answer: '<b>They’re</b> going to the park to fly <b>their</b> new kite.' },
        ],
        practice: [
            {
                id: 'meaning', name: 'Which word means…?', level: 1,
                directions: 'Read the meaning. Circle the word that matches it.',
                gen(rng) {
                    const w = rng.pick(Object.keys(GROUP));
                    return {
                        q: `Which word means “${DEF[w]}”?`,
                        ans: LA.mc(rng, w, others(w), { inline: true }),
                        hint: 'Read each choice and think of a sentence you know that uses it.',
                        sol: why(w),
                    };
                },
            },
            {
                id: 'partner', name: 'Write the sound-alike', level: 1,
                directions: 'Write the homophone of the word in bold that has the meaning given.',
                gen(rng) {
                    const w = rng.pick(Object.keys(GROUP).filter(k => KIND[k] === 'h'));
                    const p = rng.pick(others(w));
                    return {
                        q: `${b(w)} → a word that sounds the same but means “${DEF[p]}”:`,
                        ans: LA.text(p),
                        hint: `It sounds exactly like <i>${w}</i>. Think of a sentence that uses this meaning, and picture how the word looks.`,
                        sol: why(p),
                    };
                },
            },
            {
                id: 'choose', name: 'Choose the right homophone', level: 2,
                directions: 'Circle the word that correctly completes the sentence.',
                gen(rng) {
                    const x = rng.pick(POOL[0].filter(y => !isApos(y.slots[0].word) && KIND[y.slots[0].word] === 'h'));
                    const { word: w, cap } = x.slots[0];
                    return {
                        q: fill(x, () => LA.blank),
                        ans: LA.mc(rng, capIf(w, cap), others(w).map(o => capIf(o, cap)), { inline: true }),
                        hint: hintFor(w),
                        sol: why(w),
                        topic: x.s,
                    };
                },
            },
            {
                id: 'apostrophe', name: 'The apostrophe test', level: 2,
                directions: 'Use the apostrophe test. Write the word from the ( ) that completes the sentence.',
                gen(rng) {
                    const x = rng.pick(ONE.filter(y => isApos(y.slots[0].word)));
                    const { word: w, cap } = x.slots[0];
                    return {
                        q: `${fill(x, () => LA.blank)} (${GROUP[w].map(o => capIf(o, cap)).join(' / ')})`,
                        ans: LA.text(capIf(w, cap)),
                        hint: hintFor(w),
                        sol: testSol(x, w),
                        topic: x.s,
                    };
                },
            },
            {
                id: 'confused', name: 'Look-alike words', level: 2,
                directions: 'Circle the word that correctly completes the sentence.',
                gen(rng) {
                    const x = rng.pick(ONE.filter(y => KIND[y.slots[0].word] === 'c'));
                    const { word: w, cap } = x.slots[0];
                    return {
                        q: fill(x, () => LA.blank),
                        ans: LA.mc(rng, capIf(w, cap), others(w).map(o => capIf(o, cap)), { inline: true }),
                        hint: hintFor(w),
                        sol: why(w),
                        topic: x.s,
                    };
                },
            },
            {
                id: 'right-wrong', name: 'Right or wrong?', level: 2,
                directions: 'Look at the underlined word. If it is correct, write C. If it is wrong, write the correct word.',
                gen(rng) {
                    const x = rng.pick(POOL[2].filter(y => !isApos(y.slots[0].word) && KIND[y.slots[0].word] === 'h'));
                    const { word: w, cap } = x.slots[0];
                    const ok = rng.bool(0.4);
                    const shown = ok ? w : rng.pick(others(w));
                    return {
                        q: fill(x, () => LA.u(capIf(shown, cap))),
                        ans: ok ? LA.text('C', ['C', 'correct', w]) : LA.text(capIf(w, cap)),
                        hint: `What does the sentence need here? <i>${shown}</i> means “${DEF[shown]}.”`,
                        sol: ok ? `Correct as written. ${why(w)}` : `<i>${shown}</i> means “${DEF[shown]},” which does not fit. ${why(w)}`,
                        topic: x.s,
                    };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const x = rng.pick(ONE);
                    const { word: w, cap } = x.slots[0];
                    return {
                        q: `🔊 Press <b>Listen</b>. Type the word that goes in the blank: “${fill(x, () => LA.blank)}”`,
                        say: plain(x),
                        ans: LA.text(capIf(w, cap)),
                        hint: hintFor(w),
                        sol: why(w),
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One word in each sentence is the wrong homophone or look-alike. Find it and write the correct word.',
                gen(rng) {
                    const x = rng.pick(POOL[1]);
                    const { word: w, cap } = x.slots[0];
                    const bad = rng.pick(others(w));
                    return {
                        q: `“${fill(x, () => capIf(bad, cap))}”`,
                        ans: LA.text(capIf(w, cap)),
                        hint: 'Check every word that has a sound-alike. Does its meaning fit the sentence?',
                        sol: `<b>${capIf(bad, cap)}</b> should be <b>${capIf(w, cap)}</b>. ${why(w)}`,
                        topic: x.s,
                    };
                },
            },
            {
                id: 'fix-two', name: 'Fix two mistakes', level: 3,
                directions: 'Two words in each sentence are wrong. Write the two correct words in order, separated by a comma.',
                gen(rng) {
                    const x = rng.pick(MULTI);
                    const pick = rng.sample(x.slots.map((_, i) => i), 2).sort((a, c) => a - c);
                    const bad = {};
                    for (const k of pick) bad[k] = rng.pick(others(x.slots[k].word));
                    const right = pick.map(k => capIf(x.slots[k].word, x.slots[k].cap));
                    return {
                        q: `“${fill(x, (k, sl) => capIf(k in bad ? bad[k] : sl.word, sl.cap))}”`,
                        ans: LA.seq(right),
                        hint: 'Read slowly. At each word that has a sound-alike, ask what the sentence means there.',
                        sol: `${pick.map(k => `<b>${capIf(bad[k], x.slots[k].cap)}</b> → <b>${capIf(x.slots[k].word, x.slots[k].cap)}</b>`).join(', ')}. Correct: “${plain(x)}”`,
                    };
                },
            },
            {
                id: 'use-both', name: 'Write a sentence with both', level: 3,
                directions: 'Write ONE sentence that uses all the words in bold correctly.',
                gen(rng) {
                    const [words, sample] = rng.pick(BOTH);
                    return {
                        q: `Use ${words.map(w => b(w)).join(' and ')} in one sentence.`,
                        ans: LA.open(sample, [
                            `I used ${words.join(' and ')}, each spelled correctly.`,
                            `Each word matches its meaning: ${words.map(w => `${w} = ${DEF[w].replace(/<[^>]+>/g, '')}`).join('; ')}.`,
                            'My sentence starts with a capital letter and ends with an end mark.',
                        ], { lines: 2 }),
                        hint: `Remember the meanings: ${words.map(w => `<i>${w}</i> = ${DEF[w]}`).join('; ')}.`,
                        sol: 'Any sentence where each word has its own meaning is correct. Check each word against its meaning.',
                    };
                },
            },
        ],
        assignment: [['meaning', 5], ['partner', 5], ['choose', 7], ['apostrophe', 6], ['confused', 6], ['right-wrong', 5], ['proofread', 5], ['fix-two', 4], ['use-both', 2]],
    });
})();
