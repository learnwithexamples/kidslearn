/* Homework: Vocabulary from Classical Roots — Book 4 — spelling/classical-roots/book-4.html
   Every word of the book: meaning ↔ word, the example sentence with the word removed,
   part of speech, new context sentences, the Greek and Latin roots, odd-one-out sets
   and writing your own sentence. */
(function () {
    'use strict';

    // Every word of the book: [lesson, word, part of speech, definition, example sentence, form of the word used in the example]
    const WORDS = [
        [1,"gradually","adverb","slowly and in small stages; by degrees","The weather gradually improved as the storm moved away.","gradually"],
        [1,"graduate","verb/noun","to earn a degree or diploma; a person who has done so","She worked hard to graduate at the top of her class.","graduate"],
        [1,"graduation","noun","the ceremony for receiving a degree or diploma","The whole family attended his graduation from middle school.","graduation"],
        [1,"sensation","noun","a physical feeling caused by something touching the body; great excitement","The ice-cold water created a tingling sensation on her skin.","sensation"],
        [1,"sensational","adjective","causing great excitement or interest","The magician performed a sensational trick that amazed the crowd.","sensational"],
        [1,"senseless","adjective","lacking common sense; unconscious","It was senseless to go outside without a coat in the snow.","senseless"],
        [1,"sensible","adjective","showing good judgment; practical","Wearing a helmet when biking is the sensible thing to do.","sensible"],
        [1,"sensitive","adjective","quick to feel or notice; easily affected by others' feelings","She is very sensitive to criticism and takes it personally.","sensitive"],
        [1,"conform","verb","to act in accordance with rules or customs","Students must conform to the school's dress code.","conform"],
        [1,"deform","verb","to spoil the shape or appearance of","The accident deformed the car's front bumper.","deformed"],
        [1,"formal","adjective","following proper rules or customs; official","The wedding was a formal event requiring fancy dress.","formal"],
        [1,"magnify","verb","to make something appear larger","Use this lens to magnify the tiny text.","magnify"],
        [1,"maximum","noun","the greatest amount or highest degree","The maximum speed limit on this road is 65 mph.","maximum"],
        [2,"motel","noun","a roadside hotel for motorists","The family stopped at a motel halfway through their long road trip.","motel"],
        [2,"motionless","adjective","not moving; completely still","The deer stood motionless at the edge of the forest.","motionless"],
        [2,"motivate","verb","to cause someone to act or try harder","The coach's pep talk helped motivate the team before the big game.","motivate"],
        [2,"motive","noun","a reason for doing something","The detective tried to find the motive behind the mysterious disappearance.","motive"],
        [2,"motor","noun","a machine that produces power to make something move","The electric motor in the toy car made its wheels spin.","motor"],
        [2,"numerator","noun","the top number in a fraction that tells how many parts you have","In the fraction three-fourths, three is the numerator.","numerator"],
        [2,"numerical","adjective","relating to or expressed as numbers","The students arranged the cards in numerical order from one to twenty.","numerical"],
        [2,"numerous","adjective","many; consisting of a great number","The park was home to numerous species of birds and butterflies.","numerous"],
        [2,"mobile","adjective","able to move or be moved easily","The mobile crane can be transported to different sites.","mobile"],
        [2,"motion","noun","the act or process of moving","The motion of the waves rocked the boat.","motion"],
        [3,"delicacy","noun","something that is fine or delicate; a rare, exotic food","Oysters are considered a delicacy in many parts of the world.","delicacy"],
        [3,"delicate","adjective","very fine in texture or structure; easily broken or damaged","The lace tablecloth was so delicate that she handled it with great care.","delicate"],
        [3,"delicatessen","noun","a store or section of a store that sells prepared foods and specialty meats","Mom picked up sandwiches at the delicatessen on the way home.","delicatessen"],
        [3,"delicious","adjective","highly pleasing to the taste or smell","The freshly baked cookies smelled absolutely delicious.","delicious"],
        [3,"delightful","adjective","causing delight; charming and pleasant","We had a delightful afternoon picnicking in the sunny park.","delightful"],
        [3,"quest","noun","a long search for something important","The knight set off on a quest to find the mysterious treasure.","quest"],
        [3,"questionable","adjective","doubtful; not certain or reliable","His questionable excuse for missing practice didn't convince the coach.","questionable"],
        [3,"questionnaire","noun","a written set of questions used to gather information","Each student filled out a questionnaire about their favorite subjects.","questionnaire"],
        [5,"partial","adjective","not complete; favoring one side more than the other","He only finished a partial draft of the essay before time ran out.","partial"],
        [5,"particle","noun","a very small piece of something","A particle of dust floated in the beam of sunlight.","particle"],
        [5,"particular","adjective","specific; more than others; hard to please","She was very particular about how her room was organized.","particular"],
        [5,"partition","noun/verb","a dividing wall or screen; to divide into parts","The classroom was divided by a partition to create two separate spaces.","partition"],
        [5,"partner","noun","a person who shares in an activity with another","She chose her best friend as her partner for the science project.","partner"],
        [5,"studio","noun","a room where an artist works or where recordings are made","The painter worked all day in her sunlit studio.","studio"],
        [5,"studiousness","noun","the quality of being diligent and hardworking in one's studies","His studiousness paid off when he earned straight A's on his report card.","studiousness"],
        [5,"understudy","noun/verb","an actor who learns another's role to replace them if needed; to learn a role this way","She served as the understudy for the lead in the school play.","understudy"],
        [6,"deserve","verb","to have earned or be worthy of something","After months of hard work, the team deserved the championship trophy.","deserved"],
        [6,"server","noun","a person who serves food; a computer that provides data to others","The server brought the food to the table quickly and politely.","server"],
        [6,"service","noun","work done to help others; a system supplying public needs","The restaurant was known for its fast and friendly service.","service"],
        [6,"serviceable","adjective","functional and adequate; able to be used","The old bike was not flashy but perfectly serviceable for getting to school.","serviceable"],
        [6,"variable","adjective/noun","liable to change; an element that can vary","Rainfall in this region is highly variable from one year to the next.","variable"],
        [6,"variation","noun","a change or difference in form, position, or condition","Each shell on the beach showed a beautiful variation in color and pattern.","variation"],
        [6,"variety","noun","a number of different things; diversity","The farmers' market offered a variety of fresh fruits and vegetables.","variety"],
        [6,"various","adjective","more than one; of different kinds","Students were given various options for their book report project.","various"],
        [7,"ease","noun/verb","freedom from difficulty; to make less difficult","She solved the puzzle with ease, finishing in under two minutes.","ease"],
        [7,"easiest","adjective","requiring the least effort; simplest","The easiest route to school takes only five minutes to walk.","easiest"],
        [7,"finale","noun","the last section of a performance or event","The fireworks display was the grand finale of the Fourth of July celebration.","finale"],
        [7,"finalist","noun","a competitor who reaches the final round","She was proud to be named a finalist in the national spelling bee.","finalist"],
        [7,"finally","adverb","at the end; after a long time","After weeks of waiting, the package finally arrived at her door.","finally"],
        [7,"finite","adjective","having limits or bounds; not infinite","The amount of water on Earth is finite, so we must use it wisely.","finite"],
        [7,"uneasy","adjective","feeling anxious or uncomfortable","He felt uneasy walking alone on the dark street at night.","uneasy"],
        [7,"unfinished","adjective","not completed; still needing more work","She left the unfinished painting on her easel and went to bed.","unfinished"],
        [9,"familiar","adjective","well known from long association; common; informal","The smell of her grandmother's cooking was warm and familiar.","familiar"],
        [9,"familiarity","noun","close acquaintance with something; informal friendliness","His familiarity with the software made him the go-to person in the office.","familiarity"],
        [9,"familiarize","verb","to make someone knowledgeable about something","She spent the weekend familiarizing herself with the new math textbook.","familiarizing"],
        [9,"specialist","noun","a person with expert knowledge in a particular area","The eye specialist recommended glasses to correct her vision.","specialist"],
        [9,"specialty","noun","a product or skill that someone is especially known for","Fresh pasta is the chef's specialty at this Italian restaurant.","specialty"],
        [9,"species","noun","a group of living things that share common traits and can breed together","The giant panda is an endangered species protected by international law.","species"],
        [9,"specific","adjective","clearly defined; precise","The teacher gave specific instructions for completing the assignment.","specific"],
        [9,"specify","verb","to state exactly and in detail","Please specify which size shirt you want when placing your order.","specify"],
        [10,"active","adjective","engaged in physical movement or action; working","The children stayed active all afternoon playing in the backyard.","active"],
        [10,"activity","noun","the condition of being active; a specific task or exercise","Swimming is her favorite physical activity on hot summer days.","activity"],
        [10,"actor","noun","a person who performs in plays, movies, or other productions","The young actor memorized all of his lines in just two days.","actor"],
        [10,"actually","adverb","in fact; really; used for emphasis","I actually finished my homework before dinner for once.","actually"],
        [10,"enact","verb","to make a bill into law; to put into practice; to perform","Congress voted to enact the new environmental protection bill.","enact"],
        [10,"officer","noun","a person in authority; a police officer or military officer","The police officer helped the lost child find her parents.","officer"],
        [10,"official","adjective/noun","authorized or approved; a person holding a position of authority","The official start time of the race was precisely eight o'clock.","official"],
        [10,"officiate","verb","to perform the duties of an official; to conduct a ceremony","The mayor was asked to officiate at the ribbon-cutting ceremony.","officiate"],
        [11,"captivate","verb","to attract and hold the interest of someone strongly","The storyteller's vivid descriptions captivated every child in the room.","captivated"],
        [11,"captive","noun/adjective","a person or animal kept in confinement; imprisoned","The captive bird was released back into the wild after it healed.","captive"],
        [11,"captivity","noun","the state of being kept captive or imprisoned","The animals at the rescue center had never known life outside of captivity.","captivity"],
        [11,"recapture","verb","to capture again; to recover a previous feeling or time","The photo helped her recapture the joy she felt on that summer day.","recapture"],
        [11,"statement","noun","a declaration of something; a written or spoken remark","The witness gave a detailed statement to the detective.","statement"],
        [11,"stationary","adjective","not moving or not intended to be moved","The exercise bicycle is stationary but it still provides a great workout.","stationary"],
        [11,"statue","noun","a carved or modeled figure of a person or animal","A bronze statue of the town founder stands in the center of the park.","statue"],
        [11,"understate","verb","to express in restrained terms; to describe as less than it really is","To say he was disappointed would be to understate how he truly felt.","understate"],
        [13,"classic","adjective/noun","judged over time to be of the highest quality; a work of enduring excellence","The teacher assigned a classic novel that students still read a century later.","classic"],
        [13,"classical","adjective","relating to ancient Greek and Roman culture; traditional in style","She enjoyed both classical music and modern pop songs.","classical"],
        [13,"classification","noun","the action of sorting things into groups; a category","The library uses the Dewey Decimal classification system to organize its books.","classification"],
        [13,"classify","verb","to arrange into groups based on shared qualities","Scientists classify living things into kingdoms, phyla, and other categories.","classify"],
        [13,"gratify","verb","to please someone; to satisfy a desire","It gratified the teacher to see her students succeed.","gratified"],
        [13,"gratitude","noun","the quality of being thankful; appreciation for kindness","She expressed her gratitude with a heartfelt thank-you letter.","gratitude"],
        [13,"gratuity","noun","a tip given to someone in return for a service","The satisfied diners left a generous gratuity for their attentive waiter.","gratuity"],
        [13,"ungrateful","adjective","not showing thanks; not appreciating kindness received","It seemed ungrateful to complain after such a generous gift.","ungrateful"],
        [14,"disorganized","adjective","not organized; lacking order or planning","His desk was so disorganized that he could never find what he needed.","disorganized"],
        [14,"organ","noun","a part of the body with a specific function; a large keyboard instrument","The heart is the organ responsible for pumping blood through the body.","organ"],
        [14,"organism","noun","a living thing such as a plant, animal, or bacterium","A single drop of pond water can contain millions of tiny organisms.","organisms"],
        [14,"organist","noun","a person who plays the organ","The organist practiced for hours to prepare for the Sunday service.","organist"],
        [14,"organization","noun","an organized group of people; the act of organizing","She joined a volunteer organization that helps feed families in need.","organization"],
        [14,"probability","noun","the likelihood that something will happen","The weather forecast gave a high probability of rain for the weekend.","probability"],
        [14,"probable","adjective","likely to happen or be true","It seems probable that the game will be canceled because of the storm.","probable"],
        [14,"probe","noun/verb","a device used to explore; to investigate thoroughly","The scientist used a probe to measure the temperature deep in the ocean.","probe"],
        [15,"local","adjective/noun","relating to a particular place or area; a local person","The local library offers free reading programs for children all summer.","local"],
        [15,"location","noun","a particular place or position","The new school will be built at a central location close to the bus routes.","location"],
        [15,"locomotion","noun","movement from one place to another","Wheels are one of humanity's greatest inventions for locomotion.","locomotion"],
        [15,"relocate","verb","to move to a new place","The company decided to relocate its headquarters to a larger building.","relocate"],
        [15,"technicality","noun","a point of procedure or detail based on rules; a minor detail","The case was dismissed on a legal technicality rather than on its merits.","technicality"],
        [15,"technician","noun","a worker skilled in a technical subject","The computer technician repaired the broken laptop in under an hour.","technician"],
        [15,"technique","noun","a particular way of doing something skillfully","The art teacher showed students a new brush technique for blending colors.","technique"],
        [15,"technology","noun","the application of scientific knowledge for practical purposes; machinery and devices","Modern technology has made it easy to communicate with people around the world.","technology"]
    ];
    // Roots: [root, origin, meaning, words of the book built on it]
    const ROOTS = [
        ["FORM","Latin","shape",["conform","deform","formal"]],
        ["MAGN / MAX","Latin","great, large",["magnify","maximum"]],
        ["GRAD","Latin","step",["gradually","graduate","graduation"]],
        ["SENS","Latin","feel",["sensation","sensational","senseless","sensible","sensitive"]],
        ["MOV / MOT / MOB","Latin","move",["mobile","motion","motel","motionless","motivate","motive","motor"]],
        ["NUMER","Latin","number",["numerator","numerical","numerous"]],
        ["DELIC","Latin","pleasing, delightful",["delicacy","delicate","delicatessen","delicious"]],
        ["QUEST","Latin","ask, seek",["quest","questionable","questionnaire"]],
        ["PART","Latin","part, piece",["partial","particle","particular","partition","partner"]],
        ["STUD","Latin","be eager, study",["studio","studiousness","understudy"]],
        ["SERV","Latin","serve",["deserve","server","service","serviceable"]],
        ["VARI","Latin","different, change",["variable","variation","variety","various"]],
        ["FIN","Latin","end, limit",["finale","finalist","finally","finite","unfinished"]],
        ["FAMIL","Latin","household, family",["familiar","familiarity","familiarize"]],
        ["SPEC","Latin","kind, sort",["specialist","specialty","species","specific","specify"]],
        ["ACT","Latin","do, drive",["active","activity","actor","actually","enact"]],
        ["OFFIC","Latin","duty, service",["officer","official","officiate"]],
        ["CAPT","Latin","take, seize",["captivate","captive","captivity","recapture"]],
        ["STAT","Latin","stand",["statement","stationary","statue","understate"]],
        ["CLASS","Latin","group, rank",["classic","classical","classification","classify"]],
        ["GRAT","Latin","pleasing, thankful",["gratify","gratitude","gratuity","ungrateful"]],
        ["ORGAN","Greek","tool, working part",["disorganized","organ","organism","organist","organization"]],
        ["PROB","Latin","test, prove",["probability","probable","probe"]],
        ["LOC","Latin","place",["local","location","locomotion","relocate"]],
        ["TECHN","Greek","skill, art",["technicality","technician","technique","technology"]]
    ];
    // New context sentences (___ marks the word): [word, sentence]
    const CLOZE = [
        ["gradually","The sky turned from black to gray very ___ as the sun came up."],
        ["gradually","Add the flour ___, a spoonful at a time, so the batter stays smooth."],
        ["graduation","Grandma cried happy tears at my sister's ___ ceremony."],
        ["graduation","Everyone threw their caps in the air at the end of ___."],
        ["sensation","When my foot fell asleep, I felt a strange tingling ___."],
        ["sensation","The warm bath gave her a cozy ___ all over."],
        ["senseless","Breaking the window for no reason was a ___ thing to do."],
        ["senseless","It would be ___ to water the garden during a rainstorm."],
        ["sensible","Wearing boots in the snow is the ___ choice."],
        ["sensible","The ___ plan is to pack a lunch instead of buying one."],
        ["sensitive","My teeth are so ___ that ice cream makes them ache."],
        ["sensitive","Be gentle; the puppy's ears are very ___ to loud noise."],
        ["magnify","A hand lens will ___ the ant so you can count its legs."],
        ["magnify","The microscope can ___ a drop of pond water 400 times."],
        ["maximum","The elevator sign says the ___ load is twelve people."],
        ["maximum","On this road the ___ speed is 25 miles per hour."],
        ["mobile","The ___ library is a bus full of books that visits our street."],
        ["mobile","After the cast came off, his arm was ___ again."],
        ["motionless","The deer stood ___ in the field, hoping we would not see it."],
        ["motionless","The statue of the soldier has stood ___ in the park for a century."],
        ["motivate","A sticker chart helps ___ my little brother to brush his teeth."],
        ["motivate","The coach's speech was meant to ___ the team before the big game."],
        ["motive","The detective asked what ___ the thief had for stealing an old clock."],
        ["motive","Her only ___ for joining the club was to make new friends."],
        ["numerous","There are ___ reasons to recycle, and saving trees is only one."],
        ["numerous","The night sky was filled with ___ stars."],
        ["numerator","In the fraction 3/8, the ___ is 3."],
        ["numerator","Write the ___ above the line and the denominator below it."],
        ["delicate","The ___ glass ornament shattered when it slipped from her hand."],
        ["delicate","Butterfly wings are so ___ that touching them can cause harm."],
        ["delicious","The soup smelled so ___ that everyone asked for seconds."],
        ["delicious","These ___ cookies are still warm from the oven."],
        ["questionnaire","Please fill out this ___ about your favorite school lunches."],
        ["questionnaire","The ___ had twenty questions about our reading habits."],
        ["partial","The eclipse was only ___, so part of the sun stayed visible."],
        ["partial","He gave a ___ answer and left out the most important part."],
        ["particle","A tiny ___ of dust floated in the sunbeam."],
        ["particle","Not a single ___ of food was left on the plate."],
        ["partition","A folding ___ divided the big room into two classrooms."],
        ["partition","The office ___ was just tall enough to hide my desk."],
        ["understudy","When the lead actor got sick, the ___ performed the role perfectly."],
        ["understudy","As the ___, she learned every line in case she had to step in."],
        ["deserve","After working all weekend, you ___ a day off."],
        ["deserve","The brave firefighters ___ our thanks."],
        ["serviceable","The old bike is scratched but still ___ for the ride to school."],
        ["serviceable","These boots are not fancy, but they are ___ in the rain."],
        ["variety","The market sells a wide ___ of apples, from tart to sweet."],
        ["variety","For ___, we eat a different kind of soup every night."],
        ["variable","The weather in April is ___; sunshine one hour and hail the next."],
        ["variable","In the equation, x is a ___ that can stand for any number."],
        ["finale","Fireworks lit up the sky for the concert's grand ___."],
        ["finale","In the ___ of the play, all the characters sing together."],
        ["finalist","Each ___ gets to compete in the last round of the spelling bee."],
        ["finalist","Out of two hundred entries, her poem was chosen as a ___."],
        ["finite","A tank holds a ___ amount of water, so turn off the tap."],
        ["finite","We have a ___ number of days before the project is due."],
        ["uneasy","The creaking noises in the dark house made me feel ___."],
        ["uneasy","She grew ___ as the storm clouds gathered."],
        ["familiar","The song sounded ___, but I could not remember its name."],
        ["familiar","After a week in the new town, the streets started to feel ___."],
        ["familiarize","Take a few minutes to ___ yourself with the new keyboard."],
        ["familiarize","The tour will ___ the new students with the school building."],
        ["species","The giant panda is an endangered ___ of bear."],
        ["species","Scientists discovered a new ___ of frog in the rainforest."],
        ["specific","Give me a ___ time, not just \"later.\""],
        ["specific","The recipe calls for a ___ kind of flour."],
        ["specify","The form asks you to ___ your shirt size."],
        ["specify","Please ___ which day you can come to practice."],
        ["specialist","The doctor sent me to a heart ___ for more tests."],
        ["specialist","A snake ___ visited our class with three pythons."],
        ["enact","The council will vote tonight to ___ a new recycling law."],
        ["enact","The students will ___ a scene from the story for the class."],
        ["officiate","A referee from another town will ___ at Saturday's match."],
        ["officiate","The mayor asked a judge to ___ at the opening ceremony."],
        ["official","The ___ rules of the game are printed inside the box lid."],
        ["official","We need an ___ letter from the school before we can enter."],
        ["actually","It looks like a rock, but it is ___ a sleeping turtle."],
        ["actually","I thought the test was Friday, but it is ___ on Thursday."],
        ["captivate","The magician's tricks will ___ children and adults alike."],
        ["captivate","A good storyteller can ___ an audience for an hour."],
        ["captivity","Tigers born in ___ may never learn to hunt."],
        ["captivity","After years in ___, the eagle was released into the wild."],
        ["recapture","The zookeepers worked quickly to ___ the escaped monkey."],
        ["recapture","The old photo helps me ___ the feeling of that summer."],
        ["stationary","Keep the ladder ___ while I climb up."],
        ["stationary","The bike at the gym is ___; it does not go anywhere."],
        ["understate","To say the hurricane was \"a bit of wind\" is to ___ the damage."],
        ["understate","He tends to ___ his skills, even though he is the best player."],
        ["classify","Scientists ___ whales as mammals, not fish."],
        ["classify","We can ___ these rocks by color and hardness."],
        ["classification","The library uses a ___ system to put every book in its place."],
        ["classification","A spider's ___ is arachnid, not insect."],
        ["gratitude","She wrote a thank-you card to show her ___ for the gift."],
        ["gratitude","With great ___, the town thanked the volunteers."],
        ["gratuity","My dad left a ___ of three dollars for the waiter."],
        ["gratuity","For large groups, the restaurant adds a ___ to the bill."],
        ["ungrateful","It would be ___ to complain about a present someone made by hand."],
        ["ungrateful","The ___ prince never thanked the servants who helped him."],
        ["organism","A bacterium is a living ___ made of just one cell."],
        ["organism","Every ___, from an ant to an elephant, needs water."],
        ["organization","The ___ collects coats for families who need them in winter."],
        ["organization","Good ___ of your notes makes studying easier."],
        ["probable","Dark clouds make rain ___ this afternoon."],
        ["probable","The most ___ cause of the flat tire is that nail."],
        ["probe","The dentist used a thin tool to ___ the sore tooth."],
        ["probe","Scientists sent a space ___ to study the rings of Saturn."],
        ["relocate","The family will ___ to Texas when Mom starts her new job."],
        ["relocate","The zoo had to ___ the penguins to a cooler building."],
        ["location","The treasure map marked the ___ of the hidden chest with an X."],
        ["location","The new school is in a ___ close to the park."],
        ["locomotion","Hopping is a frog's main form of ___."],
        ["locomotion","Wheels, wings and legs are all tools for ___."],
        ["technique","The art teacher showed us a ___ for blending colors."],
        ["technique","Her swimming ___ improved after months of practice."],
        ["technician","A ___ came to repair the broken copier."],
        ["technician","The lab ___ carefully labeled every test tube."],
        ["technology","Phones and computers are examples of modern ___."],
        ["technology","New farming ___ helps grow more food on less land."]
    ];

    const W = WORDS.map(([lesson, word, pos, def, ex, form]) => ({ lesson, word, pos, def, ex, form, key: word.toLowerCase(), main: pos.split(/[\/,]/)[0].trim() }));
    const byKey = new Map(W.map(w => [w.key, w]));
    const R = ROOTS.map(([root, origin, meaning, words], i) => ({
        i, root, origin, meaning, words: words.map(x => byKey.get(x.toLowerCase())).filter(Boolean),
        stems: root.split('/').map(v => v.replace(/[^a-z]/gi, '').toLowerCase()).filter(v => v.length >= 2).map(v => v.slice(0, Math.min(v.length, 3))),
        tokens: new Set(meaning.toLowerCase().split(/[^a-z]+/).filter(t => t.length >= 3)),
    }));
    const rootOf = new Map();
    R.forEach(r => r.words.forEach(w => { if (!rootOf.has(w.key)) rootOf.set(w.key, r); }));
    const sameRoot = (a, b) => rootOf.has(a.key) && rootOf.get(a.key) === rootOf.get(b.key);
    const sameLesson = (a, b) => a.lesson === b.lesson;
    // Two roots "overlap" when their meanings share a word (UNI one / MONO one): never used against each other.
    const overlap = (r1, r2) => r1 === r2 || [...r1.tokens].some(t => r2.tokens.has(t));
    const esc = HW.esc;
    const uniqMeanings = r => [...new Set(R.filter(x => !overlap(x, r)).map(x => esc(x.meaning)))];
    const S = HW.cap;
    const POS4 = ['noun', 'verb', 'adjective', 'adverb'];
    const POS_WHY = { noun: 'it names a person, thing, quality or idea', verb: 'it tells what someone or something does', adjective: 'it describes a noun', adverb: 'it tells how, when or to what degree' };
    const SINGLE = W.filter(w => POS4.includes(w.pos));
    const ONE_WORD = W.filter(w => /^[A-Za-z]+$/.test(w.word));
    const CL = CLOZE.map(([word, s]) => ({ w: byKey.get(word.toLowerCase()), s })).filter(c => c.w && /___/.test(c.s));
    const blankSentence = (s, lead) => s.replace(/___/, (lead ? `<b>${lead}</b>` : '') + HW.blank);
    const multi = (list, k) => list.length >= k;

    // Near-synonyms and opposites that could also fit a sentence: never offered against each other.
    const EXCLUDE = [['pungent','acerbic'],['pungent','acrid'],['acerbic','caustic'],['acrid','caustic'],['imply','infer'],['abhor','odious'],['vigilant','circumspect'],['prodigy','precocious'],['recluse','introvert'],['apathy','malaise'],['pugnacious','belligerent'],['pugnacious','bellicose'],['irate','belligerent'],['mendacious','duplicity'],['censure','castigate'],['censure','reproof'],['censure','reprobate'],['castigate','chasten'],['denigrate','malign'],['denigrate','traduce'],['malign','traduce'],['impugn','malign'],['impugn','traduce'],['abate','subside'],['abate','decrease'],['gregarious','affable'],['affable','debonair'],['lucid','pellucid'],['lucent','pellucid'],['lucid','lucent'],['elucidate','explicate'],['tenacity','fortitude'],['egregious','flagrant'],['exhort','adjure'],['exhort','importune'],['adjure','importune'],['cede','concession'],['abjure','recant'],['placate','appease'],['placate','pacify'],['appease','pacify'],['mollify','assuage'],['mollify','appease'],['placid','quiescent'],['placid','recumbent'],['ephemeral','transient'],['ephemeral','transitory'],['vacuous','inane'],['copious','profuse'],['copious','replete'],['copious','numerous'],['superfluous','redundant'],['superfluous','extraneous'],['redundant','extraneous'],['verbose','loquacious'],['verbose','voluble'],['loquacious','voluble'],['obdurate','obstinate'],['obdurate','recalcitrant'],['obstinate','recalcitrant'],['dour','surly'],['sagacious','judicious'],['sapient','sagacious'],['sapient','sage'],['credulous','naive'],['deity','divinity'],['edict','ordinance'],['edict','mandate'],['mandate','ordinance'],['edict','dictum'],['emissary','legate'],['potentate','monarch'],['potentate','autocrat'],['autocrat','dictator'],['potentate','viceroy'],['resolve','resolute'],['infraction','transgress'],['infringe','transgress'],['infraction','infringe'],['delicate','fragile'],['delicate','fragility'],['motive','incentive'],['partial','fractional'],['stationary','motionless'],['motionless','static'],['dormant','quiescent'],['dormant','inactive'],['subdue','subjugate'],['succumb','capitulation'],['divert','deviate'],['interfere','intervene'],['intervene','interpose'],['intercede','intervene'],['intercede','interpose'],['juxtapose','interpose'],['interval','interruption'],['tortuous','circuitous'],['serpentine','tortuous'],['serpentine','circuitous'],['devious','tortuous'],['devious','circuitous'],['vociferous','clamor'],['abound','replete'],['allege','aver'],['allege','purport'],['aver','purport'],['acquiesce','accede'],['acquiesce','comply'],['accede','comply'],['defer','postpone'],['defer','procrastinate'],['postpone','procrastinate'],['hypothesis','conjecture'],['hypothesis','premise'],['conjecture','speculate'],['levity','jocular'],['audible','inaudible'],['formal','informal'],['active','inactive'],['civil','uncivilized'],['civility','uncivilized'],['finite','unfinished'],['ostentatious','pretentious'],['ostentatious','flamboyant'],['pretentious','flamboyant'],['meretricious','ostentatious'],['vaunt','ostentatious'],['prodigal','profuse'],['altercation','retort'],['demagogue','politician'],['sanctimonious','hypocrisy'],['impeccable','probity'],['rectitude','probity'],['malefactor','rogue'],['malefactor','reprobate'],['rogue','reprobate'],['bonanza','boon'],['beatific','benign'],['benign','benignant'],['perturb','daunt'],['hierarchy','echelon'],['anarchy','pandemonium'],['exodus','diaspora'],['abrogate','expunge'],['abrogate','annul'],['vindictive','malevolent'],['malevolent','inimical'],['amicable','cordial'],['amity','accord'],['querulous','censorious'],['querulous','irascible'],['apocalypse','cataclysm'],['precipice','declivity'],['gorge','declivity'],['conclave','conclave']];
    const EXCL = new Set(EXCLUDE.flatMap(([a, b]) => [a + '|' + b, b + '|' + a]));
    const STOP = new Set(['with','from','that','something','someone','especially','person','people','thing','things','which','into','very','having','being','used','make','another','other','more','most','about','through','their','between','upon','over','without','often','relating','state','quality','action','process','such','like','than','this','these','those','when','where','what','whom','only','some','many','much','also','made','give','given','take','taken','onto','able','ones','each','every','both','same','ways','form','forms','part','parts','acts','done','does','against','toward','towards','under','after','before','particular','particularly','manner','order','extremely','very','sense','nature','condition','purpose','result','certain','cause','causing','relate','related','relation','among','around','along','usually','typically','involving','showing','making','having','lacking','without','because','while','whose','where','there','here','them','they','would','could','should','seen','rather','instead','degree','general','generally','example','kind','sort','type','level','high','great','good','bad']);
    const content = def => new Set(def.toLowerCase().replace(/[^a-z' ]+/g, ' ').split(' ').filter(t => t.length >= 4 && !STOP.has(t)).map(t => t.replace(/(ing|ies|ied|ed|es|s|ly)$/, '')));
    W.forEach(w => { w.words = content(w.def); });
    const sharesWord = (a, b) => [...a.words].some(t => t.length >= 3 && b.words.has(t));
    /** k words that could be confused with w in a multiple choice: same part of speech, but never the same root or lesson,
     *  never a definition that shares a content word with w's, and never a listed near-synonym or opposite. */
    function distractors(w, k, rng, pool = W) {
        const ok = x => x !== w && x.key !== w.key && x.def !== w.def && !sameRoot(x, w) && !sameLesson(x, w) && !sharesWord(x, w) && !EXCL.has(x.key + '|' + w.key);
        let cands = pool.filter(x => ok(x) && x.main === w.main);
        if (cands.length < k) cands = pool.filter(ok);
        return rng.sample(cands, k);
    }
    const rootHint = w => { const r = rootOf.get(w.key); return r ? ` Root ${r.root} = "${r.meaning}".` : ''; };
    const exampleWithWord = w => esc(w.ex).replace(new RegExp('(?<![A-Za-z])' + w.form.replace(/[-\s]/g, '[-\\s]') + '(?![A-Za-z])', 'i'), m => `<b>${m}</b>`);
    const exampleBlank = (w, lead) => esc(w.ex).replace(new RegExp('(?<![A-Za-z])' + w.form.replace(/[-\s]/g, '[-\\s]') + '(?![A-Za-z])', 'i'), (lead ? `<b>${lead}</b>` : '') + HW.blank);
    const letters = w => w.word.replace(/[^A-Za-z]/g, '').length;

    const gens = [
        {
            id: 'def-to-word', name: 'Which word means…?', level: 1,
            directions: 'Choose the word from this book that matches the meaning.',
            gen(rng) {
                const w = rng.pick(W);
                const wrong = distractors(w, 3, rng).map(x => x.word);
                return { q: `Which word means <i>${esc(w.def)}</i>?`, topic: w.key, ans: HW.mc(rng, w.word, wrong, { inline: true }), sol: `${S(w.word)} (${w.main}) means "${w.def}".${rootHint(w)}` };
            },
        },
        {
            id: 'word-to-def', name: 'What does the word mean?', level: 1,
            directions: 'Choose the meaning of the word in bold.',
            gen(rng) {
                const w = rng.pick(W);
                const wrong = distractors(w, 3, rng).map(x => esc(x.def));
                return { q: `What does <b>${esc(w.word)}</b> mean?`, topic: w.key, ans: HW.mc(rng, esc(w.def), wrong), sol: `${S(w.word)}: ${w.def}. Example: ${w.ex}` };
            },
        },
        {
            id: 'part-of-speech', name: 'Part of speech', level: 1,
            directions: 'How is the word in bold used in the sentence: as a noun, a verb, an adjective or an adverb?',
            gen(rng) {
                const w = rng.pick(SINGLE);
                return { q: exampleWithWord(w), topic: w.key, ans: HW.mc(rng, S(w.pos), POS4.map(S), { keepOrder: true, inline: true }), sol: `${S(w.word)} is ${HW.an(w.pos)} ${w.pos}: ${POS_WHY[w.pos]} ("${w.def}").` };
            },
        },
        {
            id: 'fill-first-letter', name: 'Fill the blank (first letter given)', level: 1,
            directions: 'Write the missing word from this book. Its first letter is given.',
            gen(rng) {
                const w = rng.pick(W);
                return { q: exampleBlank(w, w.form[0].toLowerCase()), topic: w.key, ans: HW.text(w.form, [w.form, w.word]), sol: `${S(w.word)} means "${w.def}".${rootHint(w)}` };
            },
        },
        {
            id: 'true-false', name: 'True or false?', level: 1,
            directions: 'Is the meaning given for the word right? Circle True or False.',
            gen(rng) {
                const w = rng.pick(W);
                if (rng.bool()) return { q: `<b>${esc(w.word)}</b> means <i>${esc(w.def)}</i>.`, topic: w.key, ans: HW.tf(true), sol: `True: ${w.word} means "${w.def}".` };
                const o = distractors(w, 1, rng)[0];
                return { q: `<b>${esc(w.word)}</b> means <i>${esc(o.def)}</i>.`, topic: [w.key, o.key], ans: HW.tf(false), sol: `False: ${w.word} means "${w.def}". "${o.def}" is the meaning of ${o.word}.` };
            },
        },
        {
            id: 'fill-clue', name: 'Fill the blank', level: 2,
            directions: 'Write the missing word from this book. The clue in brackets gives its meaning.',
            gen(rng) {
                const w = rng.pick(W);
                return { q: `${exampleBlank(w)} <i>[${esc(w.def)}]</i>`, topic: w.key, ans: HW.text(w.form, [w.form, w.word]), sol: `${S(w.word)}: ${w.def}.${rootHint(w)}` };
            },
        },
        {
            id: 'write-the-word', name: 'Write the word', level: 2,
            directions: 'Write the word from this book that has this meaning. The number of letters and the first letter are given.',
            gen(rng) {
                const w = rng.pick(ONE_WORD);
                return { q: `<i>${esc(w.def)}</i> &nbsp;(${letters(w)} letters, starts with <b>${w.word[0].toLowerCase()}</b>)`, topic: w.key, ans: HW.text(w.word), sol: `${S(w.word)} (${w.main}). Example: ${w.ex}` };
            },
        },
        {
            id: 'context', name: 'Which word fits?', level: 2,
            directions: 'Choose the word that fits the sentence.',
            gen(rng) {
                const c = rng.pick(CL);
                const wrong = distractors(c.w, 3, rng).map(x => x.word);
                return { q: blankSentence(esc(c.s)), topic: c.w.key, ans: HW.mc(rng, c.w.word, wrong, { inline: true }), sol: `${S(c.w.word)} means "${c.w.def}", which is what the sentence needs.` };
            },
        },
        {
            id: 'roots', name: 'Greek and Latin roots', level: 2,
            directions: 'Answer the question about the root.',
            gen(rng) {
                const t = rng.int(0, 2);
                if (t === 0) {
                    const r = rng.pick(R);
                    const wrong = rng.sample(uniqMeanings(r), 3);
                    return { q: `The ${r.origin} root <b>${esc(r.root)}</b> means…`, topic: 'root:' + r.i, ans: HW.mc(rng, esc(r.meaning), wrong, { inline: true }), sol: `${r.root} = "${r.meaning}", as in ${r.words.slice(0, 3).map(w => w.word).join(', ')}.` };
                }
                if (t === 1) {
                    const r = rng.pick(R.filter(x => x.words.length));
                    const w = rng.pick(r.words);
                    const others = W.filter(x => rootOf.has(x.key) && !overlap(rootOf.get(x.key), r) && x.key !== w.key);
                    const wrong = rng.sample(others, 3).map(x => x.word);
                    return { q: `Which word is built on the root <b>${esc(r.root)}</b>, meaning <i>${esc(r.meaning)}</i>?`, topic: w.key, ans: HW.mc(rng, w.word, wrong, { inline: true }), sol: `${S(w.word)} ("${w.def}") comes from ${r.root}, "${r.meaning}". The other words come from other roots.` };
                }
                const w = rng.pick(W.filter(x => rootOf.has(x.key)));
                const r = rootOf.get(w.key);
                const wrong = rng.sample(uniqMeanings(r), 3);
                return { q: `<b>${esc(w.word)}</b> is built on a ${r.origin} root that means…`, topic: w.key, ans: HW.mc(rng, esc(r.meaning), wrong, { inline: true }), sol: `${S(w.word)} comes from ${r.root}, "${r.meaning}": ${w.def}.` };
            },
        },
        {
            id: 'odd-one-out', name: 'Which word does NOT belong?', level: 3,
            directions: 'Three of the words share the same root. Circle the one that does NOT belong.',
            gen(rng) {
                const visible = (w, r) => r.stems.some(s => w.key.includes(s));
                const groups = R.filter(r => r.words.filter(w => visible(w, r)).length >= 3);
                for (;;) {
                    const r = rng.pick(groups);
                    const three = rng.sample(r.words.filter(w => visible(w, r)), 3);
                    const odd = rng.pick(W.filter(x => rootOf.has(x.key) && !overlap(rootOf.get(x.key), r) && !visible(x, r)));
                    const o = rootOf.get(odd.key);
                    return {
                        q: `<b>${rng.shuffle([...three, odd]).map(x => esc(x.word)).join('</b> &nbsp;·&nbsp; <b>')}</b>`, topic: [...three, odd].map(x => x.key),
                        ans: HW.mc(rng, odd.word, three.map(x => x.word), { inline: true }),
                        sol: `${three.map(x => x.word).join(', ')} all come from ${r.root} ("${r.meaning}"); ${odd.word} comes from ${o.root} ("${o.meaning}").`,
                    };
                }
            },
        },
        {
            id: 'context-write', name: 'Fill the blank in a new sentence', level: 3,
            directions: 'Write the word from this book that fits the sentence. The first letter and the number of letters are given.',
            gen(rng) {
                const c = rng.pick(CL.filter(x => /^[A-Za-z]+$/.test(x.w.word)));
                return { q: `${blankSentence(esc(c.s), c.w.word[0].toLowerCase())} <i>(${letters(c.w)} letters)</i>`, topic: c.w.key, ans: HW.text(c.w.word), sol: `${S(c.w.word)} means "${c.w.def}".${rootHint(c.w)}` };
            },
        },
        {
            id: 'write', name: 'Write your own sentence', level: 3,
            directions: 'Write one complete sentence of your own that uses the word and shows what it means.',
            gen(rng) {
                const w = rng.pick(W);
                return {
                    q: `<b>${esc(w.word)}</b> (${esc(w.pos)}): <i>${esc(w.def)}</i>`, topic: w.key,
                    ans: HW.open(exampleWithWord(w), [`Uses ${w.word} as ${HW.an(w.main)} ${w.main}`, `Shows the meaning: ${w.def}`, 'Complete sentence with a capital letter and end punctuation'], { lines: 2 }),
                };
            },
        },
    ];

    HW.register({
        id: 'spelling/book-4',
        subject: 'Vocabulary', icon: '📖', title: 'Vocabulary from Classical Roots — Book 4',
        page: 'spelling/classical-roots/book-4.html',
        color: '#c2410c',
        reminder: 'A root is the part of a word that carries its basic meaning. GRAD means step, so gradually means step by step; MOT means move, so a motor makes things move.',
        note: 'Every answer is a word from this book. Look for the Greek or Latin root inside a word to work out its meaning.',
        practice: gens,
        assignment: [['def-to-word', 4], ['word-to-def', 4], ['part-of-speech', 3], ['fill-first-letter', 2], ['true-false', 2],
            ['fill-clue', 6], ['write-the-word', 5], ['context', 8], ['roots', 6],
            ['odd-one-out', 3], ['context-write', 4], ['write', 3]],
    });
})();
