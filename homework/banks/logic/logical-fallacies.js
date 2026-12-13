/* Homework: Logical Fallacies — logic/logical-fallacies.html
   Name the fallacy from short original scenarios; definitions, core errors, families, fixes; spot the fair argument. */
(function () {
    'use strict';

    // ── The fallacies the page teaches ───────────────────────────────────
    const F = {
        adhom:      { name: 'Ad Hominem', desc: 'attacking the person making the argument rather than the argument itself', core: 'Attack the person, not the argument', fam: 'relevance', fix: 'Respond to the argument itself, not to the person making it.', accept: ['ad hominem', 'ad hominem attack'] },
        authority:  { name: 'Appeal to Authority', desc: 'claiming something must be true because a famous or important person said so, even though they are not an expert on the topic', core: 'Expert said it → must be true', fam: 'relevance', fix: 'Check what real experts on this topic have found.', accept: ['appeal to authority', 'authority'] },
        crowd:      { name: 'Appeal to the Crowd (Ad Populum)', desc: 'arguing something must be true or good because many people believe it or do it', core: 'Everyone believes it → must be true', fam: 'relevance', fix: 'Look at the evidence, not at how many people believe it.', accept: ['appeal to the crowd', 'appeal to crowd', 'ad populum', 'appeal to popularity', 'bandwagon'] },
        ignorance:  { name: 'Appeal to Ignorance', desc: 'claiming something is true because it has not been proven false (or false because it has not been proven true)', core: 'Not disproven → must be true', fam: 'relevance', fix: 'Remember that a lack of proof against something is not proof for it.', accept: ['appeal to ignorance', 'ignorance'] },
        emotion:    { name: 'Appeal to Emotion', desc: 'using strong feelings to persuade instead of giving evidence', core: 'Feelings instead of evidence', fam: 'relevance', fix: 'Give evidence instead of trying to stir up feelings.', accept: ['appeal to emotion', 'emotion', 'appeal to emotions'] },
        redherring: { name: 'Red Herring', desc: 'bringing up an irrelevant topic to distract from the real issue', core: 'Irrelevant distraction', fam: 'relevance', fix: 'Stick to the question that was actually asked.', accept: ['red herring'] },
        slope:      { name: 'Slippery Slope', desc: 'claiming one small step will inevitably lead to extreme consequences through a chain of unsupported steps', core: 'Assume extreme chain of consequences', fam: 'presumption', fix: 'Show evidence for each step before claiming the extreme result.', accept: ['slippery slope'] },
        circular:   { name: 'Circular Reasoning (Begging the Question)', desc: 'using the conclusion itself as a premise, so the argument goes in a circle with no real evidence', core: 'Conclusion is used as a premise', fam: 'presumption', fix: 'Give a reason that is not just the conclusion repeated.', accept: ['circular reasoning', 'begging the question', 'circular', 'circular argument'] },
        dichotomy:  { name: 'False Dichotomy (False Dilemma)', desc: 'presenting only two options when more actually exist', core: 'Only two options, when more exist', fam: 'presumption', fix: 'Consider the other options in between.', accept: ['false dichotomy', 'false dilemma', 'either or fallacy', 'either or', 'false choice'] },
        loaded:     { name: 'Loaded Question', desc: 'asking a question that sneaks in an unproven assumption', core: 'Question hides an assumption', fam: 'presumption', fix: 'Ask a neutral question that does not assume the answer.', accept: ['loaded question'] },
        hasty:      { name: 'Hasty Generalization', desc: 'drawing a broad conclusion from too few or unrepresentative examples', core: 'Too few examples → broad conclusion', fam: 'presumption', fix: 'Gather many more examples before generalizing.', accept: ['hasty generalization', 'hasty generalisation', 'overgeneralization', 'overgeneralisation'] },
        posthoc:    { name: 'False Cause (Post Hoc)', desc: 'assuming that because A happened before B, A must have caused B', core: 'A before B → A caused B', fam: 'presumption', fix: 'Look for other possible causes before saying A caused B.', accept: ['false cause', 'post hoc', 'post hoc ergo propter hoc', 'false cause post hoc', 'correlation causation'] },
        strawman:   { name: 'Straw Man', desc: 'misrepresenting someone’s argument as a weaker or exaggerated version and attacking that instead', core: 'Distort the argument, then attack it', fam: 'weak-induction', fix: 'Reply to what the person actually said.', accept: ['straw man', 'strawman', 'straw man argument'] },
        tradition:  { name: 'Appeal to Tradition', desc: 'claiming something is right or good simply because it has always been done that way', core: 'Always done this way → must be right', fam: 'weak-induction', fix: 'Ask whether the old way is actually best, not just old.', accept: ['appeal to tradition', 'tradition'] },
        novelty:    { name: 'Appeal to Novelty', desc: 'claiming something must be better simply because it is new', core: 'It is new → must be better', fam: 'weak-induction', fix: 'Judge the new thing by evidence, not by its newness.', accept: ['appeal to novelty', 'novelty'] },
        scotsman:   { name: 'No True Scotsman', desc: 'protecting a generalization by dismissing every counterexample as “not a real” member of the group', core: 'Counterexample dismissed as “not a real” member', fam: 'weak-induction', fix: 'Accept the counterexample and revise the generalization.', accept: ['no true scotsman'] },
    };
    const KEYS = Object.keys(F);
    const NAMES = KEYS.map(k => F[k].name);
    const FAM = { relevance: 'Fallacy of relevance', presumption: 'Fallacy of presumption', 'weak-induction': 'Fallacy of weak induction or ambiguity' };
    const FAM_NAMES = Object.values(FAM);

    // ── Original scenarios: [fallacy key, text, why it is that fallacy] ──
    const SC = [
        ['adhom', 'Don’t listen to Marco’s plan for the science fair — he can’t even keep his desk tidy.', 'It attacks Marco’s tidiness instead of his plan.'],
        ['adhom', 'Why should we take Ms. Ortiz’s advice on saving money? She drives an old car.', 'The car says nothing about whether the advice is good.'],
        ['adhom', 'Tim says the bridge design is unsafe, but Tim lost the spelling bee, so ignore him.', 'Losing a spelling bee has nothing to do with the bridge argument.'],
        ['adhom', 'You can’t believe her report about recycling — she wears weird shoes.', 'Her shoes are attacked, not her report.'],
        ['adhom', 'My brother thinks we should leave earlier for the airport, but he’s always been the annoying one.', 'Calling him annoying does not answer his point about leaving early.'],
        ['adhom', 'Jen’s argument about the school garden must be wrong — she’s terrible at soccer.', 'Soccer skill is irrelevant to the garden argument.'],
        ['adhom', 'Coach Ruiz says we need more defense practice, but he wears socks with sandals, so why listen?', 'His clothing is attacked instead of his coaching point.'],
        ['authority', 'A famous basketball player says this cereal makes you smarter, so it must be true.', 'An athlete is not an expert on nutrition or brains.'],
        ['authority', 'My favorite singer says you should never study with music on, so that’s a fact.', 'Being a singer does not make someone an expert on studying.'],
        ['authority', 'A movie star said this crystal cures headaches, so it does.', 'Fame is not medical expertise.'],
        ['authority', 'The weather forecaster says this shampoo is the best, so it must be.', 'A forecaster is not an authority on shampoo.'],
        ['authority', 'A famous chef says this brand of sneakers will make you run faster. It must work!', 'A chef is not an expert on running shoes.'],
        ['authority', 'A famous actor said the Earth is cooling, so climate scientists must be wrong.', 'An actor’s fame does not outweigh the experts on this topic.'],
        ['authority', 'A famous video-game streamer says this toothpaste whitens teeth best, so it must.', 'A streamer is not a dentist.'],
        ['crowd', 'Everyone in my class has this phone case, so it must be the best one.', 'Popularity does not prove quality.'],
        ['crowd', 'Millions of people watch that show, so it must be well written.', 'Many viewers does not mean good writing.'],
        ['crowd', 'Most kids skip breakfast, so skipping breakfast must be fine.', 'Many people doing something does not make it healthy.'],
        ['crowd', 'This game has the most downloads, so it has to be the most fun.', 'The number of downloads is not evidence of fun.'],
        ['crowd', 'Everybody says the shortcut through the woods is faster, so it must be.', 'What everybody says is not a measurement.'],
        ['crowd', 'All my friends believe the old house is haunted, so it probably is.', 'A belief shared by many is still not evidence.'],
        ['crowd', 'Thousands of people shared the post, so it must be true.', 'Shares count popularity, not truth.'],
        ['ignorance', 'Nobody has proved that the lake monster doesn’t exist, so it must be real.', 'No disproof is not proof.'],
        ['ignorance', 'No one has shown that my lucky pencil doesn’t help, so it definitely helps.', 'The absence of disproof is treated as proof.'],
        ['ignorance', 'Scientists can’t prove that aliens haven’t visited Earth, so they have.', 'Not being able to rule something out does not make it true.'],
        ['ignorance', 'You can’t prove the attic isn’t haunted, so it is.', 'A lack of evidence against is not evidence for.'],
        ['ignorance', 'Nobody has proved that this tea doesn’t cure colds, so it does.', 'The claim is accepted only because it has not been disproved.'],
        ['ignorance', 'No one has proved that carrots don’t give you night vision, so they must.', 'Missing disproof is treated as proof.'],
        ['ignorance', 'No one can prove my dog doesn’t understand English, so he does.', 'Not disproven is treated as true.'],
        ['emotion', 'If you don’t buy this puppy calendar, think of how sad the puppies will be!', 'It uses sadness instead of a reason to buy.'],
        ['emotion', 'Vote for me for class president, or all the good times we had will mean nothing.', 'It tugs at friendship instead of giving reasons.'],
        ['emotion', 'Imagine how heartbroken Grandma would be if you didn’t finish the whole plate — so eat it all.', 'Guilt replaces any reason about the food.'],
        ['emotion', 'Buy this car alarm now — picture your family crying when your car gets stolen!', 'Fear is used in place of evidence that the alarm works.'],
        ['emotion', 'Think of the poor trees! We must ban every pencil in the school immediately.', 'Pity for trees replaces evidence about pencils.'],
        ['emotion', 'If you really loved your team, you’d buy the $90 jersey.', 'Loyalty feelings are used instead of a reason to buy.'],
        ['emotion', 'Give me your dessert — think how sad I’ll be if you don’t.', 'Sadness is the only “reason” offered.'],
        ['redherring', 'Dad asked why I was late, so I told him how amazing dinner smelled.', 'Dinner has nothing to do with being late.'],
        ['redherring', 'You say my room is messy, but what about the giant mess in the garage?', 'The garage distracts from the question about the room.'],
        ['redherring', 'The coach asked why I missed practice. I replied that the team really needs new uniforms.', 'Uniforms are irrelevant to missing practice.'],
        ['redherring', 'Our teacher asked who broke the globe. Nia said, “Did you know globes were invented hundreds of years ago?”', 'The history fact dodges the actual question.'],
        ['redherring', 'When asked about the late homework, Zed explained how hard the bus ride is for other kids.', 'Other kids’ bus rides distract from his homework.'],
        ['redherring', 'Why worry about my test grade when there are kids who don’t even have a school?', 'A different, unrelated problem is used to change the subject.'],
        ['redherring', 'Asked whether he finished the chores, Ravi said the neighbor’s dog barks too much.', 'The barking dog has nothing to do with the chores.'],
        ['slope', 'If we let students pick their seats, soon they’ll pick their grades and the school will fall apart.', 'A tiny change is said to lead, step by unsupported step, to disaster.'],
        ['slope', 'If I skip one piano practice, I’ll fail the recital and never play again.', 'One missed practice is turned into a chain ending in catastrophe.'],
        ['slope', 'If you stay up ten minutes late tonight, soon you’ll never sleep at all.', 'An extreme result is assumed from a small step with no evidence.'],
        ['slope', 'If the library allows snacks, next it’ll be full meals, then a food fight every day.', 'Each step in the chain is assumed, not shown.'],
        ['slope', 'Let one kid bring a toy to class and before long nobody will ever learn anything.', 'A small allowance is claimed to end in an extreme outcome.'],
        ['slope', 'If we lower the price of lunch by a dollar, the school will go broke and close within a month.', 'A small change is said to lead inevitably to ruin.'],
        ['slope', 'If we add five minutes to recess, the school day will become all play and nobody will graduate.', 'A chain of unsupported steps ends in an extreme consequence.'],
        ['circular', 'This is the best pizza because no other pizza is as good.', '“Best” and “no other is as good” say the same thing.'],
        ['circular', 'I’m trustworthy because I always tell the truth, and you can trust me on that.', 'Trust is used to prove trustworthiness.'],
        ['circular', 'Reading is important because it’s essential to read.', 'The conclusion is simply restated as the reason.'],
        ['circular', 'Our team is the greatest because no team is better than us.', 'The premise repeats the conclusion in other words.'],
        ['circular', 'The rule is fair because it’s the rule, and rules are fair.', 'The argument assumes what it is trying to prove.'],
        ['circular', 'Ghosts are real because I saw a ghost, and I know it was a ghost because ghosts are real.', 'Each claim is supported only by the other.'],
        ['circular', 'Homework helps because it’s helpful.', 'The reason is the conclusion repeated.'],
        ['dichotomy', 'Either you play soccer or you don’t care about being healthy.', 'There are many ways to be healthy besides soccer.'],
        ['dichotomy', 'You either love homework or you hate learning.', 'Someone can dislike homework and still love learning.'],
        ['dichotomy', 'We can get a dog or we can have a boring life — those are the only options.', 'Many other things could make life fun.'],
        ['dichotomy', 'Either we cancel the field trip or someone will get hurt.', 'A safe field trip is a third option.'],
        ['dichotomy', 'You’re either a cat person or a dog person. There’s nothing else.', 'People can like both, neither, or other animals.'],
        ['dichotomy', 'Finish the whole book tonight, or admit you’ll never be a reader.', 'Reading the book over several days is ignored.'],
        ['dichotomy', 'Either we win the tournament or the whole season was a waste.', 'A season can be worthwhile without a trophy.'],
        ['loaded', 'A student forgot her homework once, and the teacher asked, “Why do you always forget your homework?”', 'The question assumes she always forgets.'],
        ['loaded', '“Have you stopped sneaking cookies before dinner?”', 'It assumes the person was sneaking cookies.'],
        ['loaded', '“When did you start cheating at board games?”', 'It assumes the person cheats.'],
        ['loaded', '“Why do you hate reading so much?”', 'It assumes the person hates reading.'],
        ['loaded', '“Are you still copying answers from Maria?”', 'It assumes the copying happened.'],
        ['loaded', '“How long have you been breaking the rules at recess?”', 'It assumes rules were broken.'],
        ['loaded', 'Leo turned down one new dish, and his aunt asked, “Why are you so afraid of trying new foods?”', 'It assumes a fear from one refusal.'],
        ['hasty', 'The first two chapters were boring, so the whole book is boring.', 'Two chapters are too small a sample for the whole book.'],
        ['hasty', 'My cousin’s goldfish died in a week, so goldfish must be impossible to keep alive.', 'One goldfish is far too few to judge all goldfish.'],
        ['hasty', 'I tried one kind of sushi and didn’t like it, so all sushi is gross.', 'One dish cannot represent every kind of sushi.'],
        ['hasty', 'Our bus was late twice this week. Buses are never on time.', 'Two late buses do not show that all buses are always late.'],
        ['hasty', 'I got a bad grade on one math quiz, so I’m just bad at math.', 'One quiz is too little evidence for such a broad conclusion.'],
        ['hasty', 'Two kids in my grade love chess, so all kids my age must love chess.', 'Two kids are not a representative sample.'],
        ['hasty', 'It rained on our first two camping trips, so camping always means rain.', 'Two trips are too few to conclude “always”.'],
        ['posthoc', 'I wore my green socks and we won the game, so the socks made us win.', 'Wearing socks before winning does not mean they caused the win.'],
        ['posthoc', 'I ate ice cream and then it rained. Ice cream makes it rain.', 'One event following another is not a cause.'],
        ['posthoc', 'Every time I wash the car, it rains the next day, so washing the car causes rain.', 'The timing is a coincidence, not a cause.'],
        ['posthoc', 'Our team started losing after the new scoreboard was installed, so the scoreboard is jinxing us.', '“After” is treated as “because of”.'],
        ['posthoc', 'I sneezed and the lights went out, so my sneeze blew the fuse.', 'The sneeze came first but did not cause the outage.'],
        ['posthoc', 'A rooster crows and then the sun rises, so the rooster makes the sun come up.', 'Coming before something is not causing it.'],
        ['posthoc', 'I got a new backpack and then my grades went up, so the backpack made me smarter.', 'The backpack came first, but other things explain the grades.'],
        ['strawman', 'Mom said I should spend less time on video games. “So you want me to never have fun again?!”', '“Less time” is twisted into “never have fun”.'],
        ['strawman', 'Lia suggested a quieter lunchroom. “So you want us to eat in total silence like robots?”', '“Quieter” is exaggerated into “total silence”.'],
        ['strawman', 'The coach asked us to stretch before practice. “Oh, so we should spend the whole practice stretching and never play?”', 'A short stretch is distorted into stretching all practice.'],
        ['strawman', 'Dev said the school should recycle more. “So you think we should stop using paper altogether?”', '“Recycle more” is twisted into “no paper at all”.'],
        ['strawman', 'Ana wants a later bedtime on weekends. “So you want to stay up all night every night?”', 'A later weekend bedtime becomes “all night every night”.'],
        ['strawman', 'Grandpa said kids should walk more. “So he wants to ban cars?”', '“Walk more” is distorted into “ban cars”.'],
        ['tradition', 'Our family has always eaten fish on Fridays, so it must be the right thing to do.', '“Always done” is the only reason given.'],
        ['tradition', 'This school has used the same reading list for 40 years, so it must be the best one.', 'Age is treated as proof of quality.'],
        ['tradition', 'We’ve always had the picnic in the parking lot, so there’s no reason to look at the park.', 'Habit replaces a real comparison.'],
        ['tradition', 'People have always said “step on a crack and you break your mother’s back,” so it must be true.', 'A saying being old does not make it true.'],
        ['novelty', 'This is the newest phone, so it must take the best photos.', 'Newness is treated as proof of quality.'],
        ['novelty', 'The new math textbook just came out, so it must be better than the old one.', 'Being new is the only reason given.'],
        ['novelty', 'This diet was invented last month, so it must be the healthiest.', 'Recent does not mean healthy.'],
        ['novelty', 'The newest version of the game just dropped, so it’s obviously the best one ever.', 'The argument rests only on it being new.'],
        ['scotsman', '“No real soccer fan misses a game.” “Omar missed one.” “Then Omar isn’t a real fan.”', 'The counterexample is dismissed by redefining “real fan”.'],
        ['scotsman', '“True artists never use erasers.” “Lin uses an eraser.” “Then Lin isn’t a true artist.”', 'Lin is pushed out of the group to protect the claim.'],
        ['scotsman', '“No real gamer plays on easy mode.” “Jay does.” “Then Jay isn’t a real gamer.”', 'The exception is redefined away instead of accepted.'],
        ['scotsman', '“Real readers finish every book they start.” “Priya stopped one.” “Then she’s not a real reader.”', 'The generalization is saved by excluding the counterexample.'],
    ];
    const byKey = k => SC.filter(s => s[0] === k);

    // Fair arguments (no fallacy) for "which one is NOT a fallacy".
    const GOOD = [
        'Our class tested four brands of paper towel with equal amounts of water; brand C absorbed the most, so brand C was the most absorbent in our test.',
        'The forecast says a 90% chance of rain, so I will bring an umbrella.',
        'All squares are rectangles, and this shape is a square, so it is a rectangle.',
        'I measured the plant every week for two months; it grew faster on the sunny windowsill than in the closet.',
        'The recipe needs two eggs and we have none, so we must buy eggs before baking.',
        'The thermometer reads 38 °C, so you have a fever and should rest.',
        'The last bus leaves at 6:00 and it is 5:50, so we need to hurry.',
        'Studies of thousands of students found that regular sleep went with better test scores, so getting enough sleep probably helps.',
        'This bridge is rated for 10 tons and the truck weighs 12 tons, so the truck should not cross.',
        'The library closes at 8:00, so if we arrive at 8:30 it will be closed.',
        'A triangle’s angles add to 180°, so this triangle’s third angle is 180 − 60 − 70 = 50°.',
        'The smoke alarm went off and I smell burning, so something in the kitchen is probably burning.',
        'I compared prices at three stores; the bookstore downtown had the lowest price, so I bought the book there.',
        'The puppy has not eaten all day and seems tired, so we should take him to the vet.',
        'A can of paint covers 400 square feet and the wall is 350 square feet, so one can is enough.',
        'The dentist found two cavities, so I should brush more carefully and eat less candy.',
        'Water boils at 100 °C at sea level, so this pot of water at 100 °C at the beach is boiling.',
        'We have 24 cupcakes and 8 guests, so each guest can have 3.',
        'The trail is 5 miles long and we walk about 2.5 miles an hour, so it will take about 2 hours.',
        'Trevor is allergic to peanuts, so we will make the cookies without peanuts.',
        'An allergy doctor tested Kim and found a pollen allergy, so pollen is likely causing her sneezing.',
        'In three repeated trials, the seeds we watered sprouted and the seeds we did not water did not, so watering probably helped them sprout.',
        'It is below freezing and the roads are wet, so the roads may be icy and we should drive slowly.',
        'Rob earns $5 a week and the game costs $40, so he needs to save for 8 weeks.',
        'The sign says the pool is closed for repairs, so we cannot swim there today.',
        'The bakery sold out by 10 a.m. three days in a row, so we should go earlier tomorrow.',
        'This backpack holds 20 liters and my books need 15 liters, so they will fit.',
        'The room measures 4 m by 3 m, so the carpet must be at least 12 square meters.',
        'The experiment was repeated by five different labs with the same result, so the finding is well supported.',
        'The map shows two routes; the highway route is 10 miles shorter, so it is the shorter route.',
    ];

    const PREFIX = ['', 'Choose the best answer. ', 'From the lesson: '];
    const scenarioQ = s => `“${s[1]}”`;
    const otherKeys = (rng, k, n) => rng.sample(KEYS.filter(x => x !== k), n);
    const nameOf = k => F[k].name;

    HW.register({
        id: 'logic/logical-fallacies',
        subject: 'Logic', icon: '🚩', title: 'Logical Fallacies',
        page: 'logic/logical-fallacies.html',
        color: '#c92a2a',
        reminder: 'A fallacy is an error in reasoning that makes an argument invalid or misleading, even when it sounds convincing. Point out the error in the logic, not the person.',
        practice: [
            {
                id: 'definition', name: 'Know the fallacies', level: 1,
                directions: 'Match each fallacy with its meaning.',
                gen(rng) {
                    const k = rng.pick(KEYS), f = F[k];
                    const t = rng.int(0, 4);
                    if (t === 0) return { q: `${rng.pick(PREFIX)}Which fallacy means ${f.desc}?`, topic: 'def-' + k, ans: HW.mc(rng, f.name, otherKeys(rng, k, 3).map(nameOf)), sol: `${f.name}: ${f.core}.` };
                    if (t === 1) return { q: `${rng.pick(PREFIX)}What is <b>${f.name}</b>?`, topic: 'def-' + k, ans: HW.mc(rng, HW.cap(f.desc) + '.', otherKeys(rng, k, 3).map(x => HW.cap(F[x].desc) + '.')), sol: `${f.name} — ${f.core}.` };
                    if (t === 2) return { q: `${rng.pick(PREFIX)}Core error: “${f.core}.” Which fallacy is this?`, topic: 'def-' + k, ans: HW.mc(rng, f.name, otherKeys(rng, k, 3).map(nameOf)), sol: `${f.name} is ${f.desc}.` };
                    if (t === 3) return { q: `${rng.pick(PREFIX)}Which fallacy is a <b>${FAM[f.fam].toLowerCase()}</b>?`, topic: 'fam-' + k, ans: HW.mc(rng, f.name, rng.sample(KEYS.filter(x => F[x].fam !== f.fam), 3).map(nameOf)), sol: `${f.name} is a ${FAM[f.fam].toLowerCase()}; the others belong to different families.` };
                    const ALT = [['Ad Populum is another name for…', 'crowd'], ['Begging the Question is another name for…', 'circular'], ['False Dilemma is another name for…', 'dichotomy'], ['Post Hoc is another name for…', 'posthoc'], ['“Post hoc ergo propter hoc” means “after this, therefore because of this.” Which fallacy is this?', 'posthoc'], ['Which fallacy has a Latin name meaning “to the person”?', 'adhom'], ['Which fallacy has a Latin name meaning “to the people”?', 'crowd'], ['Which fallacy is named after a scarecrow-like dummy that is easy to knock down?', 'strawman']];
                    const [q, kk] = rng.pick(ALT);
                    return { q, topic: 'alt-' + kk, ans: HW.mc(rng, F[kk].name, otherKeys(rng, kk, 3).map(nameOf)), sol: `${F[kk].name}: ${F[kk].core}.` };
                },
            },
            {
                id: 'tf-match', name: 'True or false?', level: 1,
                directions: 'Is the statement about the fallacy true or false?',
                gen(rng) {
                    const k = rng.pick(KEYS);
                    const truth = rng.bool();
                    const other = truth ? k : rng.pick(KEYS.filter(x => x !== k));
                    const form = rng.int(0, 1);
                    const q = form === 0 ? `${F[k].name} means ${F[other].desc}.` : `The core error of ${F[k].name} is: ${F[other].core}.`;
                    return { q, topic: 'tf-' + k, ans: HW.choice2(truth ? 'True' : 'False', ['True', 'False']), sol: truth ? `Yes — that is exactly what ${F[k].name} is.` : `No — that describes ${F[other].name}. ${F[k].name} is ${F[k].desc}.` };
                },
            },
            {
                id: 'tf-scenario', name: 'Is this an example of it?', level: 1,
                directions: 'Is the argument an example of the fallacy named?',
                gen(rng) {
                    const s = rng.pick(SC);
                    const truth = rng.bool();
                    const named = truth ? s[0] : rng.pick(KEYS.filter(x => x !== s[0]));
                    return { q: `<b>${F[named].name}?</b> ${scenarioQ(s)}`, topic: 'sc-' + SC.indexOf(s), ans: HW.choice2(truth ? 'Yes' : 'No', ['Yes', 'No']), sol: truth ? `Yes. ${s[2]}` : `No — this is ${F[s[0]].name}: ${s[2].charAt(0).toLowerCase() + s[2].slice(1)}` };
                },
            },
            {
                id: 'name-fallacy', name: 'Name the fallacy', level: 2,
                directions: 'Which fallacy does the speaker commit?',
                gen(rng) {
                    const s = rng.pick(SC);
                    return { q: scenarioQ(s), topic: 'sc-' + SC.indexOf(s), ans: HW.mc(rng, F[s[0]].name, otherKeys(rng, s[0], 3).map(nameOf)), sol: `${F[s[0]].name}: ${s[2].charAt(0).toLowerCase() + s[2].slice(1)}` };
                },
            },
            {
                id: 'typed-name', name: 'Write the name of the fallacy', level: 2,
                directions: 'Write the name of the fallacy.',
                gen(rng) {
                    const s = rng.pick(SC);
                    return { q: scenarioQ(s), topic: 'sc-' + SC.indexOf(s), ans: HW.text(F[s[0]].name, [F[s[0]].name, ...F[s[0]].accept], { wide: true }), sol: s[2] };
                },
            },
            {
                id: 'core-error', name: 'What is the core error?', level: 2,
                directions: 'Choose the description of the reasoning error in the argument.',
                gen(rng) {
                    const s = rng.pick(SC);
                    return { q: scenarioQ(s), topic: 'sc-' + SC.indexOf(s), ans: HW.mc(rng, F[s[0]].core, otherKeys(rng, s[0], 3).map(x => F[x].core)), sol: `${F[s[0]].name}. ${s[2]}` };
                },
            },
            {
                id: 'which-one', name: 'Which argument commits it?', level: 2,
                directions: 'Exactly one of the arguments is an example of the fallacy named. Which one?',
                gen(rng) {
                    const k = rng.pick(KEYS);
                    const s = rng.pick(byKey(k));
                    const others = otherKeys(rng, k, 3).map(x => rng.pick(byKey(x)));
                    return { q: `Which argument is ${HW.an(F[k].name)} <b>${F[k].name}</b>?`, topic: ['sc-' + SC.indexOf(s), ...others.map(o => 'sc-' + SC.indexOf(o))], ans: HW.mc(rng, s[1], others.map(o => o[1])), sol: `${s[2]} The others are ${others.map(o => F[o[0]].name).join(', ')}.` };
                },
            },
            {
                id: 'fix-it', name: 'What should the speaker do instead?', level: 2,
                directions: 'Choose the response that avoids the fallacy.',
                gen(rng) {
                    const s = rng.pick(SC);
                    return { q: scenarioQ(s), topic: 'sc-' + SC.indexOf(s), ans: HW.mc(rng, F[s[0]].fix, otherKeys(rng, s[0], 3).map(x => F[x].fix)), sol: `This is ${F[s[0]].name} (${F[s[0]].core}), so the fix is to ${F[s[0]].fix.charAt(0).toLowerCase() + F[s[0]].fix.slice(1)}` };
                },
            },
            {
                id: 'family', name: 'Which family?', level: 2,
                directions: 'The lesson groups fallacies into fallacies of relevance, of presumption, and of weak induction & ambiguity. Which family does the fallacy belong to?',
                gen(rng) {
                    const k = rng.pick(KEYS);
                    return { q: `${rng.pick(['', 'Which family? ', 'Group it: '])}<b>${F[k].name}</b>`, topic: 'fam-' + k, ans: HW.mc(rng, FAM[F[k].fam], FAM_NAMES, { keepOrder: true }), sol: F[k].fam === 'relevance' ? 'It distracts from the real argument with something irrelevant.' : F[k].fam === 'presumption' ? 'It rests on a hidden assumption that has not been established.' : 'It misrepresents or protects a claim with weak reasoning (weak induction & ambiguity).' };
                },
            },
            {
                id: 'not-fallacy', name: 'Spot the fair argument', level: 3,
                directions: 'Three arguments contain fallacies. Which one is a reasonable argument with NO fallacy?',
                gen(rng) {
                    const good = rng.pick(GOOD);
                    const bad = rng.sample(KEYS, 3).map(k => rng.pick(byKey(k)));
                    return { q: 'Which argument does NOT contain a fallacy?', topic: ['good-' + GOOD.indexOf(good), ...bad.map(b => 'sc-' + SC.indexOf(b))], ans: HW.mc(rng, good, bad.map(b => b[1])), sol: `It gives real evidence or a valid rule for its conclusion. The others are ${bad.map(b => F[b[0]].name).join(', ')}.` };
                },
            },
            {
                id: 'explain', name: 'Name it and explain it', level: 3,
                directions: 'Name the fallacy and explain in one or two sentences what is wrong with the reasoning.',
                gen(rng) {
                    const s = rng.pick(SC);
                    return { q: scenarioQ(s), topic: 'sc-' + SC.indexOf(s), ans: HW.open(`${F[s[0]].name}. ${s[2]}`, ['Names the fallacy correctly', 'Explains the error in the reasoning, not the person'], { lines: 3 }) };
                },
            },
            {
                id: 'write-own', name: 'Write your own example', level: 3,
                directions: 'Write an original example of the fallacy, then write one sentence that points out the error.',
                gen(rng) {
                    const k = rng.pick(KEYS);
                    const s = rng.pick(byKey(k));
                    const topic = rng.pick(['school', 'sports', 'food', 'pets', 'video games', 'the weather', 'music', 'a family trip']);
                    return { q: `Write your own example of <b>${F[k].name}</b> (for example, about ${topic}). Then explain the mistake.`, topic: 'own-' + k, ans: HW.open(`“${s[1]}” — ${s[2]}`, [`Clearly shows: ${F[k].core}`, 'Explanation names the error in the reasoning'], { lines: 4 }) };
                },
            },
        ],
        assignment: [['definition', 4], ['tf-match', 5], ['tf-scenario', 6], ['name-fallacy', 5], ['typed-name', 4], ['core-error', 4], ['which-one', 5], ['fix-it', 5], ['family', 2], ['not-fallacy', 3], ['explain', 4], ['write-own', 3]],
    });
})();
