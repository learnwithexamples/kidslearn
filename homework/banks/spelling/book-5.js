/* Homework: Vocabulary from Classical Roots — Book 5 — spelling/classical-roots/book-5.html
   Every word of the book: meaning ↔ word, the example sentence with the word removed,
   part of speech, new context sentences, the Greek and Latin roots, odd-one-out sets
   and writing your own sentence. */
(function () {
    'use strict';

    // Every word of the book: [lesson, word, part of speech, definition, example sentence, form of the word used in the example]
    const WORDS = [
        [1,"circuit","noun","a roughly circular path or route; the complete path of an electric current","The electrician checked every circuit in the house for faulty wiring.","circuit"],
        [1,"circular","adjective","having the form of a circle; moving in a circle","The circular track at the park is exactly one mile around.","circular"],
        [1,"circulate","verb","to move continuously in a closed path; to pass from place to place","Blood circulates through the heart and lungs many times each minute.","circulates"],
        [1,"cycle","noun/verb","a series of events that repeats; to ride a bicycle","The water cycle moves moisture from oceans to clouds to rain and back again.","cycle"],
        [1,"cyclone","noun","a system of winds rotating around a center of low pressure; a violent tropical storm","The cyclone brought high winds and heavy rain to the coastal towns.","cyclone"],
        [1,"recycle","verb","to convert waste into reusable material; to use again","Our school encourages students to recycle paper, cans, and plastic bottles.","recycle"],
        [1,"semicircle","noun","half of a circle","The students arranged their desks in a semicircle facing the board.","semicircle"],
        [1,"unicycle","noun","a cycle with a single wheel, propelled by pedaling","Learning to balance on a unicycle takes a great deal of practice.","unicycle"],
        [1,"uniform","noun","special clothing worn by members of a group","All students must wear their school uniform.","uniform"],
        [1,"unite","verb","to join together to form a single unit","The two companies will unite to form a larger corporation.","unite"],
        [2,"dependent","adjective","relying on another for support; conditional on something","Young children are dependent on adults to meet their basic needs.","dependent"],
        [2,"equality","noun","the state of being equal in rights, opportunities, or status","The civil rights movement fought for equality for all citizens.","equality"],
        [2,"equate","verb","to consider or treat as equal or equivalent","You should not equate price with quality — some cheap products are excellent.","equate"],
        [2,"equator","noun","the imaginary line around the middle of the Earth equidistant from both poles","Countries near the equator experience warm temperatures throughout the year.","equator"],
        [2,"equidistant","adjective","at equal distances from two or more places","The referee placed the ball at a point equidistant from both goal posts.","equidistant"],
        [2,"equilateral","adjective","having all sides equal in length","An equilateral triangle has three sides of exactly the same length.","equilateral"],
        [2,"pending","adjective/preposition","awaiting a decision or outcome; while waiting for","The contract is pending approval from the company's board of directors.","pending"],
        [2,"pendulum","noun","a weight hung from a fixed point that swings freely; something that shifts from one extreme to another","The pendulum of the grandfather clock swung back and forth with a steady tick.","pendulum"],
        [3,"interactive","adjective","allowing communication between a computer and a user; involving people working together","The interactive exhibit let visitors control the display with hand gestures.","interactive"],
        [3,"interfere","verb","to get in the way of; to involve oneself without being asked","Please do not interfere with the experiment once it has started.","interfere"],
        [3,"intermittent","adjective","stopping and starting at irregular intervals","The forecast called for intermittent showers throughout the afternoon.","intermittent"],
        [3,"intersect","verb","to cross or divide by passing through; to meet at a point","Main Street and Oak Avenue intersect right in the center of town.","intersect"],
        [3,"interval","noun","a space of time between events; the difference in pitch between two musical notes","The bus arrives at fifteen-minute intervals during rush hour.","intervals"],
        [3,"transact","verb","to conduct or carry out business or dealings","You can now transact almost any banking task online without visiting a branch.","transact"],
        [3,"transfer","noun/verb","moving something from one place or person to another; to move","She arranged a transfer of funds to her savings account.","transfer"],
        [3,"transfusion","noun","a process of transferring blood or fluid into a person's bloodstream","The accident victim required an emergency blood transfusion during surgery.","transfusion"],
        [3,"transmit","verb","to cause to pass from one place or person to another; to broadcast","Satellites transmit signals around the world in a fraction of a second.","transmit"],
        [5,"aquaculture","noun","the farming of fish and other aquatic organisms in controlled conditions","Aquaculture supplies much of the salmon and shrimp sold in supermarkets today.","Aquaculture"],
        [5,"aquamarine","noun/adjective","a blue-green gemstone or color; light blue-green","The artist used an aquamarine paint to capture the color of the tropical sea.","aquamarine"],
        [5,"aquatic","adjective","relating to water; living or taking place in water","Dolphins are aquatic mammals that breathe air but spend their entire lives in the ocean.","aquatic"],
        [5,"Mediterranean","adjective/noun","relating to the Mediterranean Sea or the countries around it","Mediterranean cuisine uses olive oil, fresh vegetables, and herbs abundantly.","Mediterranean"],
        [5,"subterranean","adjective","existing, occurring, or done underground","The hikers discovered a subterranean cave hidden beneath the rocky hillside.","subterranean"],
        [5,"terrace","noun","a flat area next to a building used as an outdoor space; a raised flat platform of earth","The family ate dinner on the terrace and watched the sunset over the valley.","terrace"],
        [5,"terrain","noun","the physical features of a stretch of land","The mountain terrain made the hike far more challenging than expected.","terrain"],
        [5,"territory","noun","an area of land under the control of a particular ruler or state; the area an animal defends","The hawk marked out its territory and drove away any rival birds.","territory"],
        [6,"astronaut","noun","a person trained to travel in spacecraft","The astronaut spent six months aboard the International Space Station.","astronaut"],
        [6,"astronomical","adjective","relating to astronomy; very large","The cost of replacing every window in the skyscraper was astronomical.","astronomical"],
        [6,"astronomy","noun","the scientific study of stars, planets, and the universe","She bought a telescope so she could pursue her interest in astronomy.","astronomy"],
        [6,"telecast","noun/verb","a television broadcast; to broadcast by television","The championship game was telecast live to viewers in thirty countries.","telecast"],
        [6,"teleconference","noun","a conference in which participants in different locations are linked by telecommunications","The team held a teleconference to review the project with colleagues overseas.","teleconference"],
        [6,"telegraph","noun/verb","a system for sending messages using electrical signals; to send such a message","In the 1800s, news was transmitted across the country by telegraph.","telegraph"],
        [6,"telemarketing","noun","the marketing of goods or services by telephone","The company's telemarketing team called hundreds of potential customers each day.","telemarketing"],
        [6,"telescope","noun","an optical instrument for observing distant objects","With a small telescope you can see the craters on the surface of the moon.","telescope"],
        [7,"inactive","adjective","not active; not working or in use","The volcano has been inactive for more than three hundred years.","inactive"],
        [7,"informal","adjective","not official or formal; relaxed and casual","The meeting was informal, so employees were encouraged to share ideas freely.","informal"],
        [7,"insignificant","adjective","too small or unimportant to be worth attention","The town was so small it seemed insignificant on the national map.","insignificant"],
        [7,"insomnia","noun","inability to sleep","Stress and worry are common causes of insomnia in students before exams.","insomnia"],
        [7,"semiannual","adjective","occurring twice a year","The dentist recommended semiannual checkups to keep her teeth healthy.","semiannual"],
        [7,"semicolon","noun","a punctuation mark (;) used to link two closely related independent clauses","She used a semicolon to join the two sentences without making them completely separate.","semicolon"],
        [7,"semiconscious","adjective","partially conscious; not fully awake or aware","The patient was semiconscious when the paramedics arrived on the scene.","semiconscious"],
        [7,"semiformal","adjective","partly formal; less formal than formal but more formal than casual","The dance was semiformal, so students wore dresses and dress shirts but not tuxedos.","semiformal"],
        [7,"semiprecious","adjective","having value but considered less valuable than precious gems","Amethyst and turquoise are examples of semiprecious stones used in jewelry.","semiprecious"],
        [9,"civics","noun","the study of rights and duties of citizenship","The civics class taught students how local and national government functions.","civics"],
        [9,"civil","adjective","relating to ordinary citizens; polite and courteous","Even during the heated debate, both sides managed to remain civil.","civil"],
        [9,"civilian","noun/adjective","a person not in the armed forces or police; relating to civilians","After years of military service he returned to civilian life and started a business.","civilian"],
        [9,"civility","noun","polite and courteous behavior; formal politeness","The teacher insisted on civility in all classroom discussions, no matter how heated.","civility"],
        [9,"coordinate","verb/noun","to organize people or things to work together effectively; a set of values locating a point","She volunteered to coordinate the school's community service project.","coordinate"],
        [9,"extraordinary","adjective","very unusual or remarkable; beyond the ordinary","The young pianist gave an extraordinary performance that stunned the audience.","extraordinary"],
        [9,"ordinarily","adverb","in the usual course of events; normally","Ordinarily she walked to school, but today she took the bus because of the rain.","Ordinarily"],
        [9,"uncivilized","adjective","not considered to behave according to civilized norms; barbaric","The explorer described the remote island as wild and uncivilized by modern standards.","uncivilized"],
        [10,"diameter","noun","a straight line passing through the center of a circle from side to side","The pizza had a diameter of twelve inches — enough for four people.","diameter"],
        [10,"geometry","noun","the branch of mathematics concerned with shapes, sizes, and properties of space","Geometry teaches students about angles, triangles, circles, and three-dimensional forms.","Geometry"],
        [10,"metronome","noun","a device that marks exact time in music with a regular tick","The piano student practiced her scales using a metronome set to sixty beats per minute.","metronome"],
        [10,"perimeter","noun","the continuous line forming the boundary of a closed figure; its total length","To find the perimeter of a rectangle, add the lengths of all four sides.","perimeter"],
        [10,"symmetrical","adjective","made up of exactly similar parts facing each other; balanced","A butterfly's wings are nearly perfectly symmetrical on either side of its body.","symmetrical"],
        [10,"thermal","adjective/noun","relating to heat; a rising current of warm air used by birds and gliders","The hawk rode a thermal high above the valley without flapping its wings.","thermal"],
        [10,"thermometer","noun","an instrument for measuring temperature","The nurse placed a thermometer under the patient's tongue to check for fever.","thermometer"],
        [10,"thermostat","noun","a device that automatically adjusts temperature by switching heating or cooling on and off","She set the thermostat to sixty-eight degrees before leaving for work.","thermostat"],
        [11,"construction","noun","the process of building something; a structure that has been built","The construction of the new bridge will take approximately three years.","construction"],
        [11,"contraction","noun","a shortening of a word by omission of letters; a shortening or tightening","The word 'don't' is a contraction of 'do not.'","contraction"],
        [11,"destructive","adjective","causing great damage; tending to destroy","The destructive tornado tore through the neighborhood in less than a minute.","destructive"],
        [11,"extract","noun/verb","a preparation obtained from something; to remove or take out forcibly","The dentist had to extract the badly damaged tooth.","extract"],
        [11,"protractor","noun","a semicircular instrument for measuring angles","Every student in geometry class used a protractor to measure the angles in the triangle.","protractor"],
        [11,"reconstruct","verb","to build or form again after damage; to piece together past events","Archaeologists worked to reconstruct the ancient temple from thousands of fragments.","reconstruct"],
        [11,"retract","verb","to draw back; to withdraw a statement","The landing gear retracts automatically after the plane lifts off.","retracts"],
        [11,"structure","noun/verb","something built; the arrangement of parts; to arrange","The suspension bridge is an impressive structure spanning the entire river gorge.","structure"],
        [11,"traction","noun","the grip of a wheel or tyre on a surface; pulling force; an idea gaining support","New snow tires gave the car better traction on the icy mountain road.","traction"],
        [13,"abrupt","adjective","sudden and unexpected; not smooth; curt in manner","The meeting came to an abrupt end when the fire alarm went off.","abrupt"],
        [13,"disrupt","verb","to interrupt the normal course of something; to cause disorder","A loud noise from outside disrupted the test and caused everyone to look up.","disrupted"],
        [13,"fractional","adjective","relating to a fraction; very small","There was only a fractional difference in time between the two swimmers.","fractional"],
        [13,"fracture","noun/verb","a break or crack in a bone or hard object; to break or crack","The x-ray revealed a hairline fracture in the bone just below her wrist.","fracture"],
        [13,"fragility","noun","the quality of being easily broken or damaged; delicateness","The fragility of the ancient vase made the museum staff handle it with extreme care.","fragility"],
        [13,"fragment","noun/verb","a small part broken off; to break into small pieces","Archaeologists found fragments of pottery scattered across the ancient site.","fragments"],
        [13,"interruption","noun","a break in continuity; something that stops an activity temporarily","The interruption by a late arrival broke the speaker's concentration mid-sentence.","interruption"],
        [13,"rupture","noun/verb","a break or breach; to break or burst suddenly","A water main rupture flooded the street and halted traffic for several hours.","rupture"],
        [14,"basement","noun","the floor of a building that is below street level","The family kept their old furniture and holiday decorations in the basement.","basement"],
        [14,"basis","noun","the underlying support for an idea or argument; the foundation","Hard work and honesty formed the basis of his philosophy for success.","basis"],
        [14,"bass","noun/adjective","the lowest part in music; a type of freshwater fish; low in pitch","The bass guitar provides the deep rhythmic foundation for the rest of the band.","bass"],
        [14,"composition","noun","a piece of writing or music; the way in which something is made up","The composition she wrote for the school concert was performed by the full orchestra.","composition"],
        [14,"dispose","verb","to get rid of; to place or arrange; to make willing","Please dispose of all litter in the bins provided along the trail.","dispose"],
        [14,"exposure","noun","the state of being exposed; the amount of time film is exposed to light","Long exposure to direct sunlight without sunscreen can damage the skin.","exposure"],
        [14,"position","noun/verb","a place where someone or something is; a point of view; to place","She applied for the position of team captain at the start of the season.","position"],
        [14,"positive","adjective","constructive and confident; having a value greater than zero; certain","Maintaining a positive attitude helped him push through the hardest part of the race.","positive"],
        [15,"committee","noun","a group selected to manage or investigate a particular matter","The school committee met to review the proposals for the new gymnasium.","committee"],
        [15,"communicate","verb","to share or exchange information; to convey a feeling","Athletes learn to communicate effectively with their teammates during play.","communicate"],
        [15,"conjunction","noun","a word used to connect clauses; the occurrence of two events at the same time","The conjunction 'but' shows contrast between two ideas in a sentence.","conjunction"],
        [15,"converse","verb/noun","to talk informally; the opposite or reverse of something","She loved to converse with her grandfather about his childhood adventures.","converse"],
        [15,"reaction","noun","a response to an event or situation; a chemical change","Her reaction to the surprise party was a mix of shock and delight.","reaction"],
        [15,"reelect","verb","to elect someone again to the same position","The community voted to reelect the mayor for a second four-year term.","reelect"],
        [15,"reflect","verb","to throw back light, heat, or sound; to think carefully; to bring credit or discredit","The still water reflected the mountains perfectly like a giant mirror.","reflected"],
        [15,"relate","verb","to make or show a connection between; to feel sympathy with","She found it easy to relate to the main character in the novel.","relate"]
    ];
    // Roots: [root, origin, meaning, words of the book built on it]
    const ROOTS = [
        ["UNI","Latin","one",["uniform","unite","unicycle"]],
        ["CIRC","Latin","ring, around",["circuit","circular","circulate","semicircle"]],
        ["CYCL","Greek","circle, wheel",["cycle","cyclone","recycle"]],
        ["PEND","Latin","hang",["dependent","pending","pendulum"]],
        ["EQU","Latin","equal",["equality","equate","equator","equidistant","equilateral"]],
        ["INTER","Latin","between",["interactive","interfere","intermittent","intersect","interval","interruption"]],
        ["TRANS","Latin","across",["transact","transfer","transfusion","transmit"]],
        ["AQUA","Latin","water",["aquaculture","aquamarine","aquatic"]],
        ["TERR","Latin","earth, land",["Mediterranean","subterranean","terrace","terrain","territory"]],
        ["ASTRO","Greek","star",["astronaut","astronomical","astronomy"]],
        ["TELE","Greek","far, distant",["telecast","teleconference","telegraph","telemarketing","telescope"]],
        ["IN-","Latin","not",["inactive","informal","insignificant","insomnia"]],
        ["SEMI","Latin","half",["semiannual","semicolon","semiconscious","semiformal","semiprecious"]],
        ["CIV","Latin","citizen",["civics","civil","civilian","civility","uncivilized"]],
        ["ORDIN","Latin","order",["coordinate","extraordinary","ordinarily"]],
        ["METR","Greek","measure",["diameter","geometry","metronome","perimeter","symmetrical"]],
        ["THERM","Greek","heat",["thermal","thermometer","thermostat"]],
        ["STRUCT","Latin","build",["construction","destructive","reconstruct","structure"]],
        ["TRACT","Latin","pull, draw",["contraction","extract","protractor","retract","traction"]],
        ["RUPT","Latin","break, burst",["abrupt","disrupt","rupture"]],
        ["FRAG / FRACT","Latin","break",["fractional","fracture","fragility","fragment"]],
        ["POS","Latin","put, place",["composition","dispose","exposure","position","positive"]],
        ["COM / CON","Latin","together, with",["committee","communicate","conjunction","converse"]],
        ["RE-","Latin","back, again",["reaction","reelect","reflect","relate"]]
    ];
    // New context sentences (___ marks the word): [word, sentence]
    const CLOZE = [
        ["uniform","Every player on the team wears the same blue ___."],
        ["uniform","The nurse ironed her ___ before the night shift."],
        ["unite","The two small clubs decided to ___ into one big club."],
        ["unite","A common goal can ___ people who usually disagree."],
        ["circuit","When the wire broke, the electric ___ was no longer complete."],
        ["circuit","The race cars sped around the ___ twenty times."],
        ["circular","Pizza is usually cut from a ___ crust."],
        ["circular","The hawk flew in a slow ___ path above the field."],
        ["circulate","Fans help the air ___ through the stuffy room."],
        ["circulate","Rumors ___ quickly in a small school."],
        ["cycle","Water moves through a ___ of rain, rivers, clouds and rain again."],
        ["cycle","The washing machine beeps at the end of each ___."],
        ["cyclone","The ___ ripped roofs from houses along the coast."],
        ["cyclone","Weather radar showed a huge ___ spinning over the ocean."],
        ["recycle","Please ___ those cans instead of throwing them in the trash."],
        ["recycle","Our town will ___ paper, glass and plastic."],
        ["semicircle","The students sat in a ___ around the storyteller."],
        ["semicircle","A rainbow forms a ___ across the sky."],
        ["dependent","A baby bird is completely ___ on its parents for food."],
        ["dependent","Whether we have the picnic is ___ on the weather."],
        ["equality","The new rule gives every student ___ when choosing teams."],
        ["equality","The marchers carried signs demanding ___ for all workers."],
        ["equator","Countries near the ___ are hot all year long."],
        ["equator","The ___ is an imaginary line halfway between the poles."],
        ["equidistant","The playground is ___ from both of our houses, so we meet there."],
        ["equidistant","Every point on a circle is ___ from its center."],
        ["equilateral","An ___ triangle has three sides of the same length."],
        ["equilateral","Measure each side to check that the triangle is ___."],
        ["pendulum","The clock's ___ swings back and forth once every second."],
        ["pendulum","Galileo studied how a ___ swings."],
        ["pending","The decision about the new gym is still ___."],
        ["pending","Your order is ___ until the payment goes through."],
        ["interfere","Loud music will ___ with my homework."],
        ["interfere","Please do not ___ while the referee is making a call."],
        ["intermittent","The ___ rain stopped and started all afternoon."],
        ["intermittent","An ___ beep from the smoke alarm meant the battery was low."],
        ["intersect","The two roads ___ at the traffic light near the bakery."],
        ["intersect","Draw two lines that ___ to form an X."],
        ["interval","There was a ten-minute ___ between the two acts of the play."],
        ["interval","The bell rings at regular ___s throughout the school day."],
        ["transfer","At the next station we ___ to the red line."],
        ["transfer","Use a spatula to ___ the cookies to a cooling rack."],
        ["transfusion","After the accident, the patient needed a blood ___."],
        ["transfusion","Doctors give a ___ to replace blood a patient has lost."],
        ["transmit","Radio towers ___ the signal across the valley."],
        ["transmit","Mosquitoes can ___ some diseases from one person to another."],
        ["aquatic","Frogs, otters and water lilies are all ___ life."],
        ["aquatic","The ___ center has three pools and a diving board."],
        ["aquamarine","The sea near the island was a clear ___ color."],
        ["aquamarine","Her birthstone ring held a pale blue-green ___."],
        ["subterranean","The ___ parking garage is three floors below the street."],
        ["subterranean","Moles live in ___ tunnels they dig with their claws."],
        ["terrain","The rocky ___ made the hike slow and difficult."],
        ["terrain","Camels are built for the sandy ___ of the desert."],
        ["territory","The wolf pack marks its ___ to warn other wolves away."],
        ["territory","Alaska was a ___ before it became a state."],
        ["astronaut","The ___ floated weightless inside the space station."],
        ["astronaut","Before launch, each ___ trains for years."],
        ["astronomy","In ___ class we learned how stars are born."],
        ["astronomy","My telescope sparked a lifelong interest in ___."],
        ["telescope","Through the ___ we could see the craters on the moon."],
        ["telescope","The giant ___ on the mountain studies distant galaxies."],
        ["telegraph","Before telephones, people sent urgent messages by ___."],
        ["telegraph","The ___ operator tapped out the message in Morse code."],
        ["insomnia","Her ___ kept her awake until three in the morning."],
        ["insomnia","Drinking coffee at night can cause ___."],
        ["insignificant","One grain of sand is ___ next to a whole beach."],
        ["insignificant","The scratch on the car was so ___ that nobody noticed it."],
        ["semiannual","The dentist sends a ___ reminder every six months."],
        ["semiannual","The club holds a ___ meeting in January and in July."],
        ["semicolon","Use a ___ to join two complete sentences that are closely related."],
        ["semicolon","A ___ looks like a period stacked on top of a comma."],
        ["civilian","After twenty years in the navy, he returned to ___ life."],
        ["civilian","The pilot was a ___, not a member of the air force."],
        ["civility","Even when they disagreed, the debaters treated each other with ___."],
        ["civility","Saying \"please\" and \"thank you\" is a small act of ___."],
        ["uncivilized","Throwing food at the table is ___ behavior."],
        ["uncivilized","The explorers wrongly called the islanders ___ simply because their customs were different."],
        ["extraordinary","Lifting the car to free the child was an ___ act of strength."],
        ["extraordinary","The young pianist has an ___ memory for music."],
        ["coordinate","The two teachers ___ their lessons so they do not repeat material."],
        ["coordinate","Volunteers must ___ their schedules so someone is always at the desk."],
        ["diameter","The ___ of the pizza is fourteen inches."],
        ["diameter","Measure the ___ of the circle straight through its center."],
        ["perimeter","Walk the ___ of the field to measure the fence we need."],
        ["perimeter","The ___ of a square is four times the length of one side."],
        ["symmetrical","A butterfly's wings are ___; each side mirrors the other."],
        ["symmetrical","Fold the paper heart in half to check that it is ___."],
        ["thermometer","The ___ showed a fever of 101 degrees."],
        ["thermometer","Hang the ___ in the shade to measure the air temperature."],
        ["thermostat","Turn down the ___ to save energy while we are away."],
        ["thermostat","The ___ switches the heater on when the room gets cold."],
        ["thermal","Hikers wear ___ socks to keep their feet warm."],
        ["thermal","The hot spring is heated by ___ energy from deep underground."],
        ["construction","The ___ of the new bridge will take two years."],
        ["construction","Hard hats are required at the ___ site."],
        ["extract","The dentist had to ___ the broken tooth."],
        ["extract","You can ___ juice from an orange by squeezing it."],
        ["protractor","Use a ___ to measure the angle in degrees."],
        ["protractor","The ___ showed that the angle was exactly 90 degrees."],
        ["retract","A cat can ___ its claws when it does not need them."],
        ["retract","The newspaper had to ___ the story once it proved false."],
        ["traction","Snow tires give the car better ___ on icy roads."],
        ["traction","The sneakers' rubber soles have good ___ on the gym floor."],
        ["abrupt","The bus came to an ___ stop, and everyone lurched forward."],
        ["abrupt","Her ___ change of plans surprised the whole family."],
        ["fracture","The X-ray showed a small ___ in his wrist."],
        ["fracture","A hairline ___ in the dam caused engineers to worry."],
        ["fragment","Only one ___ of the ancient vase was found."],
        ["fragment","She remembered just a ___ of the dream."],
        ["fragility","Because of its ___, the glass sculpture is kept behind a rope."],
        ["fragility","The ___ of the old book means it must be handled with gloves."],
        ["interruption","The fire drill was an ___ in the middle of our math test."],
        ["interruption","Please finish your story; sorry for the ___."],
        ["basement","We store the holiday decorations in the ___ under the house."],
        ["basement","During the tornado warning, everyone went down to the ___."],
        ["basis","The scientist's guess formed the ___ for a whole experiment."],
        ["basis","We meet on a weekly ___, every Tuesday."],
        ["dispose","Please ___ of the banana peel in the compost bin."],
        ["dispose","How should we ___ of the old batteries safely?"],
        ["exposure","Too much ___ to the sun can burn your skin."],
        ["exposure","Hikers risk ___ to the cold if they stay out overnight."],
        ["composition","Our class wrote a ___ about our summer vacations."],
        ["composition","The ___ of the rock includes quartz and iron."],
        ["committee","A ___ of five students will plan the school dance."],
        ["committee","The safety ___ meets every month to review the rules."],
        ["communicate","Bees ___ by dancing in patterns."],
        ["communicate","We ___ with our cousins overseas by video call."],
        ["conjunction","The word \"and\" is a ___ that joins two ideas."],
        ["conjunction","Circle the ___ in the sentence \"I ran, but I was late.\""],
        ["converse","The two friends ___ in Spanish when they do not want us to understand."],
        ["converse","It is polite to ___ with your dinner guests instead of looking at your phone."],
        ["reaction","Her ___ to the surprise party was a loud scream of joy."],
        ["reaction","Mixing baking soda and vinegar causes a fizzing ___."],
        ["reelect","The town voted to ___ the mayor for a second term."],
        ["reelect","If the class likes the president, they may ___ her next year."],
        ["reflect","A mirror will ___ light back toward you."],
        ["reflect","Take a moment to ___ on what you learned today."]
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
        id: 'spelling/book-5',
        subject: 'Vocabulary', icon: '📖', title: 'Vocabulary from Classical Roots — Book 5',
        page: 'spelling/classical-roots/book-5.html',
        color: '#c2410c',
        reminder: 'Break a word into its parts: tele (far) + scope (look) = telescope, an instrument for looking at faraway things.',
        note: 'Every answer is a word from this book. Look for the Greek or Latin root inside a word to work out its meaning.',
        practice: gens,
        assignment: [['def-to-word', 4], ['word-to-def', 4], ['part-of-speech', 3], ['fill-first-letter', 2], ['true-false', 2],
            ['fill-clue', 6], ['write-the-word', 5], ['context', 8], ['roots', 6],
            ['odd-one-out', 3], ['context-write', 4], ['write', 3]],
    });
})();
