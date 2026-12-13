/* Homework: Vocabulary from Classical Roots — Book 6 — spelling/classical-roots/book-6.html
   Every word of the book: meaning ↔ word, the example sentence with the word removed,
   part of speech, new context sentences, the Greek and Latin roots, odd-one-out sets
   and writing your own sentence. */
(function () {
    'use strict';

    // Every word of the book: [lesson, word, part of speech, definition, example sentence, form of the word used in the example]
    const WORDS = [
        [1,"prospect","noun/verb","the possibility of future success; to search for valuable resources","The prospect of finding gold drew miners to California.","prospect"],
        [1,"respect","noun/verb","admiration for someone or something; to regard with honor","Students should show respect to their teachers.","respect"],
        [1,"spectator","noun","a person who watches an event","Thousands of spectators filled the stadium.","spectators"],
        [1,"spectacle","noun","a visually striking performance or display","The fireworks show was a magnificent spectacle.","spectacle"],
        [1,"spectacular","adjective","impressive, dramatic, striking to see","The view from the mountaintop was spectacular.","spectacular"],
        [1,"visible","adjective","able to be seen","The stars were visible in the clear night sky.","visible"],
        [1,"visor","noun","a shield for the eyes, often on a helmet or cap","He lowered the visor on his helmet before riding his bike.","visor"],
        [1,"revise","verb","to look over again in order to correct or improve","She decided to revise her essay before submitting it.","revise"],
        [1,"supervise","verb","to watch over and direct","The teacher will supervise the students during the exam.","supervise"],
        [1,"envision","verb","to imagine or picture something in the mind","She could envision a future where she was a successful artist.","envision"],
        [1,"visionary","noun/adjective","a person with original ideas about the future; having clear ideas about what the future should be like","The inventor was a visionary who changed the world with his ideas.","visionary"],
        [1,"visage","noun","a person's face or facial expression","Her calm visage helped to soothe the frightened children.","visage"],
        [1,"suspect","verb/noun","to think something is likely; a person believed to be guilty","The detective began to suspect the butler of the crime.","suspect"],
        [1,"introspection","noun","the act of looking inward and examining one's own thoughts and feelings","After the argument, she took some time for introspection to understand her emotions.","introspection"],
        [1,"spectrum","noun","a range or scope of something, often colors or opinions","The rainbow displayed a beautiful spectrum of colors.","spectrum"],
        [2,"audible","adjective","able to be heard","The whisper was barely audible from across the room.","audible"],
        [2,"audience","noun","a group of people who gather to watch or listen to something","The comedian made the audience laugh all night.","audience"],
        [2,"audition","noun/verb","a trial performance to test ability; to try out for a role","She went to an audition for the school play.","audition"],
        [2,"auditorium","noun","a large room or building for gatherings and performances","The graduation ceremony was held in the auditorium.","auditorium"],
        [2,"inaudible","adjective","not able to be heard","The sound was inaudible over the loud music.","inaudible"],
        [2,"megaphone","noun","a device used to amplify the voice","The coach used a megaphone to give instructions to the team.","megaphone"],
        [2,"phonics","noun","a method of teaching reading and spelling based on the sounds of letters","The teacher used phonics to help the students learn to read.","phonics"],
        [2,"saxophone","noun","a musical instrument that is a type of woodwind","She played a beautiful solo on the saxophone.","saxophone"],
        [2,"stereophonic","adjective","relating to or denoting sound reproduction using two or more channels to create a sense of directionality","The concert was recorded in stereophonic sound to capture the full experience.","stereophonic"],
        [2,"symphony","noun","a long piece of music usually for an orchestra","The orchestra performed a beautiful symphony.","symphony"],
        [3,"avocation","noun","a hobby or minor occupation","Painting is her avocation; she works as an accountant.","avocation"],
        [3,"vocal","adjective","relating to the voice; outspoken","She was very vocal about her opinions on the issue.","vocal"],
        [3,"vocalist","noun","a singer","The band's vocalist has an amazing voice.","vocalist"],
        [3,"vocation","noun","a person's occupation or calling","Teaching is not just a job for her; it's her vocation.","vocation"],
        [3,"addictive","adjective","causing a strong and harmful need to regularly have or do something","Video games can be addictive for some people.","addictive"],
        [3,"contradict","verb","to assert the opposite of a statement made by someone","Her actions contradict her words.","contradict"],
        [3,"dictation","noun","the act of saying words aloud to be typed, written down, or recorded","The teacher gave a dictation exercise to the students.","dictation"],
        [3,"dictator","noun","a ruler with total power over a country, typically one who has obtained control by force","The dictator ruled the country with an iron fist.","dictator"],
        [3,"predict","verb","to say what will happen before it occurs","Meteorologists predict the weather using various tools.","predict"],
        [3,"verdict","noun","a decision on a disputed issue in a civil or criminal case","The jury reached a verdict after deliberating for several hours.","verdict"],
        [5,"postscript","noun","a note added at the end of a letter (P.S.)","She added a postscript to remind him about the meeting.","postscript"],
        [5,"describe","verb","to give an account of something in words","She described the beautiful sunset in detail.","described"],
        [5,"transcribe","verb","to make a written copy of something","She transcribed the interview for the article.","transcribed"],
        [5,"autobiography","noun","the story of a person's life written by that person","He wrote an autobiography about his childhood.","autobiography"],
        [5,"autograph","noun","a person's own signature","He asked the author for her autograph.","autograph"],
        [5,"biography","noun","the story of a person's life written by someone else","She read a biography of Abraham Lincoln.","biography"],
        [5,"geography","noun","the study of the Earth's physical features and landscapes","She studied geography to learn about different countries.","geography"],
        [5,"paragraph","noun","a distinct section of a piece of writing","She wrote a new paragraph to explain her point.","paragraph"],
        [5,"cartography","noun","the science or practice of drawing maps","He studied cartography to create accurate maps.","cartography"],
        [5,"choreography","noun","the art of designing sequences of movements in which motion, form, or both are specified","She studied choreography to create dance routines.","choreography"],
        [5,"polygraph","noun","a machine that measures and records physiological responses to determine truthfulness","The detective used a polygraph to question the suspect.","polygraph"],
        [5,"script","noun","the written text of a play, movie, or broadcast","The actors studied the script before the performance.","script"],
        [5,"prescription","noun","a doctor's written direction for medicine","The doctor gave me a prescription for antibiotics.","prescription"],
        [5,"subscription","noun","payment for regular delivery of a publication or service","I renewed my subscription to the magazine.","subscription"],
        [5,"scribe","noun","a person who copies documents by hand","In ancient times, scribes recorded important events.","scribes"],
        [6,"antisocial","adjective","avoiding or hostile to social interaction","He felt antisocial and stayed home instead of going to the party.","antisocial"],
        [6,"association","noun","a group organized for a common purpose; a connection","She joined the parent-teacher association at her school.","association"],
        [6,"dissociate","verb","to separate or disconnect from something","He tried to dissociate himself from the scandal.","dissociate"],
        [6,"society","noun","a community of people with shared customs and organization","We must work together to improve our society.","society"],
        [6,"sociologist","noun","a person who studies human society and social behavior","The sociologist conducted research on family structures.","sociologist"],
        [7,"decrease","verb","to make or become smaller or less","The temperature will decrease overnight.","decrease"],
        [7,"dejected","adjective","sad and depressed; in low spirits","She felt dejected after losing the game.","dejected"],
        [7,"demote","verb","to lower in rank or position","He was demoted from manager to assistant.","demoted"],
        [7,"denominator","noun","the bottom number in a fraction","In the fraction 3/4, four is the denominator.","denominator"],
        [7,"descend","verb","to move downward; to come from an ancestor","The airplane began to descend for landing.","descend"],
        [7,"subside","verb","to become less intense, violent, or severe","The storm began to subside after an hour.","subside"],
        [7,"subdue","verb","to bring under control, especially by force","The police managed to subdue the suspect.","subdue"],
        [7,"subsistence","noun","the means of maintaining life; livelihood","Farmers rely on subsistence agriculture to support their families.","subsistence"],
        [7,"subheading","noun","a title or heading given to a subsection of a piece of writing","The article was divided into sections with clear subheadings.","subheadings"],
        [7,"submerge","verb","to go under a liquid, usually water","The submarine will submerge to avoid detection.","submerge"],
        [7,"destructive","adjective","causing great damage","The hurricane was highly destructive to the coastal town.","destructive"],
        [7,"delinquent","adjective","failing in or neglectful of a duty or obligation; guilty of a misdeed or offense","The delinquent teenager was caught vandalizing the school.","delinquent"],
        [7,"subservient","adjective","prepared to obey others unquestioningly","The assistant was subservient to the manager's orders.","subservient"],
        [7,"submarine","noun,adjective","a watercraft capable of underwater operation; existing, occurring, or done under the surface of the sea","The submarine explored the depths of the ocean.","submarine"],
        [7,"sublimate","verb","to change directly from a solid to a gas; to redirect energy or impulses into a more acceptable form","The ice will sublimate in the sun.","sublimate"],
        [8,"memorabilia","noun","objects kept or collected because of their historical interest or personal significance","He collected sports memorabilia from his favorite team.","memorabilia"],
        [8,"remembrance","noun","the action of remembering something","They held a ceremony in remembrance of the fallen soldiers.","remembrance"],
        [8,"memorandum","noun","a written message, especially in business or diplomacy","She sent a memorandum to all employees about the new policy.","memorandum"],
        [8,"commemorate","verb","to honor the memory of someone or something","They held an event to commemorate the anniversary of the founding of the city.","commemorate"],
        [9,"deportation","noun","the act of forcing someone to leave a country","The illegal immigrant faced deportation.","deportation"],
        [9,"portable","adjective","able to be easily carried or moved","She bought a portable speaker for the picnic.","portable"],
        [9,"portfolio","noun","a case for carrying important papers; a collection of the best work samples","The artist showed her portfolio to potential clients.","portfolio"],
        [9,"rapport","noun","a harmonious relationship; good communication","The teacher quickly established rapport with her students.","rapport"],
        [9,"export","verb","to carry goods out of a country for sale","The company plans to export its products to Europe.","export"],
        [9,"import","verb","to carry goods into a country for sale","The company plans to import electronics from Asia.","import"],
        [9,"admit","verb","to allow someone to enter a place","The theater will admit only ticket holders.","admit"],
        [9,"emit","verb","to send out or give off (such as light, heat, or sound)","The lamp emits a soft glow.","emits"],
        [9,"missile","noun","an object that is thrown or launched, often as a weapon","The military launched a missile during the exercise.","missile"],
        [9,"mission","noun","a specific task or duty assigned to a person or group","The astronauts completed their mission successfully.","mission"],
        [9,"omit","verb","to leave out or exclude","Please do not omit any important details in your report.","omit"],
        [9,"submit","verb","to present or hand in for consideration or judgment","Please submit your assignment by Friday.","submit"],
        [9,"commitment","noun","a promise or dedication to a cause or activity","She showed great commitment to her studies.","commitment"],
        [9,"demise","noun","the end or failure of something; death","The company's sudden demise surprised everyone.","demise"],
        [9,"emissary","noun","a person sent on a special mission, usually as a diplomatic representative","The emissary was sent to negotiate peace between the two countries.","emissary"],
        [10,"divert","verb","to turn aside from a course; to distract","They had to divert traffic due to the accident.","divert"],
        [10,"reverse","adjective/verb","opposite in direction; to turn backward","Put the car in reverse to back out of the driveway.","reverse"],
        [10,"versatile","adjective","able to adapt or be used in many different ways","She is a versatile athlete who plays many sports.","versatile"],
        [10,"version","noun","a particular form or variant of something","This is the latest version of the software.","version"],
        [10,"versus","preposition","against, in contrast to","Tonight's game is the Hawks versus the Eagles.","versus"],
        [10,"vertebrate","noun","an animal with a backbone","Mammals, birds, and fish are all vertebrates.","vertebrates"],
        [11,"commander","noun","a person in authority; a military leader","The commander gave orders to the troops.","commander"],
        [11,"management","noun","the act of controlling or directing something","Good management is essential for business success.","management"],
        [11,"maneuver","verb/noun","to move skillfully; a planned movement","The pilot had to maneuver around the storm.","maneuver"],
        [11,"manicure","verb/noun","care and treatment of the hands and nails","She went to the salon for a manicure.","manicure"],
        [11,"manual","adjective/noun","done by hand; an instruction book","Read the manual before assembling the furniture.","manual"],
        [11,"manuscript","noun/adjective","a handwritten or typed document before publication","The author submitted her manuscript to the publisher.","manuscript"],
        [11,"emancipate","verb","to set free, especially from legal, social, or political restrictions","The new law will emancipate the workers from unfair labor practices.","emancipate"],
        [11,"mandate","noun/verb","an official order or commission to do something; to give someone authority to act","The government issued a mandate requiring all citizens to wear masks.","mandate"],
        [11,"resolution","noun","a firm decision to do or not to do something; the act of solving a problem","She made a resolution to exercise more regularly.","resolution"],
        [11,"manufacture","verb","to make something, especially on a large scale using machinery","The company manufactures cars in its factory.","manufactures"],
        [11,"absolve","verb","to free from guilt or responsibility","The court absolved her of all charges.","absolved"],
        [13,"cosmopolitan","adjective","representative of many countries; at home anywhere, not bound by local or national limitations","New York is a cosmopolitan city with people from all over the world.","cosmopolitan"],
        [13,"metropolitan","adjective","having to do with a city and its surrounding communities","The metropolitan area includes the city and nearby suburbs.","metropolitan"],
        [13,"policy","noun","a plan for action; a governing principle","The school has a strict policy against bullying.","policy"],
        [13,"politician","noun","a person who is running for, or serving in, political office","The politician gave a speech about education reform.","politician"],
        [13,"gene","noun","a unit of heredity that is transferred from a parent to offspring and is held to determine some characteristic of the offspring","Scientists study genes to understand how traits are inherited.","genes"],
        [13,"nationalism","noun","a strong feeling of pride in and devotion to one's country","Nationalism can unite people within a country.","Nationalism"],
        [13,"political","adjective","relating to the government or public affairs of a country","They discussed political issues during the debate.","political"],
        [13,"innate","adjective","existing from birth; inborn; natural","She has an innate talent for music.","innate"],
        [13,"generation","noun","all the people born and living at about the same time","Each generation has its own unique experiences and challenges.","generation"],
        [13,"generosity","noun","the quality of being kind and grateful to others","Her generosity helped many people in need.","generosity"],
        [13,"international","adjective","involving two or more countries","The international conference brought together leaders from around the world.","international"],
        [13,"nationality","noun","the status of belonging to a particular nation","Her nationality is Canadian.","nationality"],
        [13,"congenial","adjective","pleasant because of a personality, qualities, or interests that are similar to one's own","She found the new city to be very congenial.","congenial"],
        [13,"naturalize","verb","to make someone a citizen of a country where they were not born","He was naturalized as a citizen after living in the country for five years.","naturalized"],
        [13,"metropolis","noun","a large and important city, often the chief city of a country or region","New York City is a bustling metropolis known for its diversity and culture.","metropolis"],
        [14,"inspire","verb","to motivate, guide, or influence; to give hope and courage","Her courage inspired others to stand up for their beliefs.","inspired"],
        [14,"perspire","verb","to cool the body by emitting water through the pores; to sweat","Athletes perspire heavily during intense exercise.","perspire"],
        [14,"respiration","noun","the act of breathing","The doctor checked the patient's respiration rate.","respiration"],
        [14,"spirited","adjective","having inner drive; lively; excited","The team put up a spirited defense in the final quarter.","spirited"],
        [14,"conspiracy","noun","a secret plan by a group to do something unlawful or harmful","The police uncovered a conspiracy to commit fraud.","conspiracy"],
        [14,"transpire","verb","to happen; to become known","It transpired that the meeting had been canceled.","transpired"],
        [14,"photogenic","adjective","looking attractive in photographs","She is very photogenic and always looks great in pictures.","photogenic"],
        [14,"photosynthesis","noun","the process by which green plants use sunlight to make food from carbon dioxide and water","Photosynthesis is essential for the survival of plants and the production of oxygen.","Photosynthesis"],
        [14,"photographer","noun","a person who takes photographs, especially as a profession","The photographer captured stunning images of the sunset.","photographer"],
        [14,"telephoto","adjective","relating to or denoting a lens with a long focal length that produces a large image of a distant object","She used a telephoto lens to capture close-up shots of the wildlife.","telephoto"],
        [14,"flamingo","noun","a tall wading bird with mainly pink or scarlet plumage and long legs and neck","The flamingo stood gracefully in the shallow water.","flamingo"],
        [14,"flammable","adjective","easily set on fire","Be careful with flammable materials near open flames.","flammable"],
        [14,"inflammation","noun","a localized physical condition in which part of the body becomes reddened, swollen, hot, and often painful, especially as a reaction to injury or infection","The doctor explained that the redness and swelling were signs of inflammation.;Inflamation is caused by specific protiens in the body.","inflammation"],
        [14,"inflammatory","adjective","causing or related to inflammation","The doctor prescribed medication to reduce the inflammatory response.","inflammatory"],
        [14,"flamboyant","adjective","tending to attract attention because of their exuberance, confidence, and stylishness","The artist was known for his flamboyant style and colorful paintings.","flamboyant"],
        [15,"horrible","adjective","awful; able to cause horror","The movie was so horrible that I couldn't finish watching it.","horrible"],
        [15,"identifiable","adjective","able to be recognized; capable of being identified","The suspect was identifiable by his unique tattoo.","identifiable"],
        [15,"illegible","adjective","not able to be read","His handwriting was so messy it was illegible.","illegible"],
        [15,"predictable","adjective","able to be foretold; capable of being predicted","The ending of the movie was predictable.","predictable"],
        [15,"colonize","verb","to establish a colony in or on; to settle among and establish control over the indigenous people of an area","European countries began to colonize parts of Africa in the 19th century.","colonize"],
        [15,"generalize","verb","to make a general or broad statement by inferring from specific cases","It's not fair to generalize about all students based on one experience.","generalize"],
        [15,"visualize","verb","to form a mental image of; to make visible","She tried to visualize the scene described in the book.","visualize"],
        [15,"vocalize","verb","to produce sound with the voice; to express something aloud","The teacher asked the students to vocalize their thoughts during the discussion.","vocalize"],
        [15,"socialize","verb","to interact with others; to engage in social activities","Children need time to socialize and make friends at school.","socialize"],
        [15,"trivialize","verb","to make something seem less important or significant","It's not fair to trivialize her achievements just because they were done at a young age.","trivialize"]
    ];
    // Roots: [root, origin, meaning, words of the book built on it]
    const ROOTS = [
        ["VIS","Latin","see, sight",["visible","visor","revise","supervise","envision","visionary","visage","visualize"]],
        ["SPEC / SPECT","Latin","look at, watch",["prospect","respect","spectator","spectacle","spectacular","suspect","introspection","spectrum"]],
        ["AUD","Latin","hear",["audible","audience","audition","auditorium","inaudible"]],
        ["PHON","Greek","sound",["megaphone","phonics","saxophone","stereophonic","symphony"]],
        ["VOC / VOK","Latin","voice, call",["avocation","vocal","vocalist","vocation","vocalize"]],
        ["DICT","Latin","say, speak",["contradict","dictation","dictator","predict","verdict","predictable"]],
        ["SCRIB / SCRIPT","Latin","write",["postscript","describe","transcribe","script","prescription","subscription","scribe","manuscript"]],
        ["GRAPH","Greek","write",["autobiography","autograph","biography","geography","paragraph","cartography","choreography","polygraph"]],
        ["SOC / SOCI","Latin","companion, associate",["antisocial","association","dissociate","society","sociologist","socialize"]],
        ["DE-","Latin","down, away from",["decrease","dejected","demote","descend","delinquent"]],
        ["SUB-","Latin","under, below",["subside","subdue","subheading","submerge","subservient","submarine","submit"]],
        ["MEM","Latin","remember",["memorabilia","remembrance","memorandum","commemorate"]],
        ["PORT","Latin","carry",["deportation","portable","portfolio","rapport","export","import"]],
        ["MIT / MISS","Latin","send",["admit","emit","missile","mission","omit","commitment","emissary"]],
        ["VERS / VERT","Latin","turn",["divert","reverse","versatile","version","versus","vertebrate"]],
        ["MAN / MANU","Latin","hand",["commander","management","maneuver","manicure","manual","emancipate","mandate","manufacture"]],
        ["POLI / POLIT","Greek","city, citizen",["cosmopolitan","metropolitan","policy","politician","political","metropolis"]],
        ["GEN","Latin and Greek","birth, race, family",["gene","generation","generosity","congenial","generalize"]],
        ["NAT","Latin","born",["nationalism","innate","international","nationality","naturalize"]],
        ["SPIR","Latin","breathe",["inspire","perspire","respiration","spirited","conspiracy","transpire"]],
        ["PHOTO","Greek","light",["photogenic","photosynthesis","photographer","telephoto"]],
        ["FLAM","Latin","flame",["flamingo","flammable","inflammation","inflammatory","flamboyant"]],
        ["-ABLE / -IBLE","Latin","able to be",["horrible","identifiable","illegible","predictable","audible","portable"]]
    ];
    // New context sentences (___ marks the word): [word, sentence]
    const CLOZE = [
        ["spectator","Every ___ in the stands jumped up when the ball went in."],
        ["spectator","I was only a ___ at the race, not a runner."],
        ["spectacle","The parade of a thousand lanterns was a ___ no one forgot."],
        ["spectacle","The fireworks made a brilliant ___ over the harbor."],
        ["spectacular","From the mountaintop we had a ___ view of three states."],
        ["spectacular","The gymnast's ___ flip earned a perfect score."],
        ["visible","On a clear night, thousands of stars are ___."],
        ["visible","The tiny crack is barely ___ unless you look closely."],
        ["revise","Before you hand in the essay, ___ it to fix any unclear sentences."],
        ["revise","The author had to ___ the ending after readers found it confusing."],
        ["supervise","A lifeguard must ___ the pool whenever swimmers are in it."],
        ["supervise","Mom asked me to ___ my little brother while she cooked."],
        ["envision","Close your eyes and ___ the house you would like to build."],
        ["envision","The architect could ___ the finished tower before a single brick was laid."],
        ["suspect","The police ___ that the fire was started on purpose."],
        ["suspect","I ___ the dog ate the cookies, because crumbs cover his bed."],
        ["spectrum","A prism splits white light into a ___ of colors."],
        ["spectrum","The survey showed a wide ___ of opinions, from strongly for to strongly against."],
        ["audible","Her whisper was barely ___ from the back of the room."],
        ["audible","The crack of the bat was ___ all over the park."],
        ["audience","The ___ clapped for five minutes after the final song."],
        ["audience","Please face the ___ when you give your speech."],
        ["audition","She practiced her song for weeks before the ___ for the musical."],
        ["audition","Twenty actors came to the ___ for one small part."],
        ["auditorium","The whole school gathered in the ___ for the talent show."],
        ["auditorium","The ___ seats eight hundred people."],
        ["inaudible","The announcement was ___ over the roar of the train."],
        ["inaudible","Dogs can hear sounds that are ___ to humans."],
        ["megaphone","The coach used a ___ so the whole field could hear him."],
        ["megaphone","Shouting through a ___, the lifeguard cleared the beach."],
        ["symphony","The orchestra played a ___ by Beethoven."],
        ["symphony","A ___ usually has four movements."],
        ["vocal","The singer rested her ___ cords before the concert."],
        ["vocal","He was ___ about his dislike of the new rules and said so at every meeting."],
        ["vocation","Teaching is more than a job to her; it is a ___."],
        ["vocation","He found his true ___ as a doctor in a small village."],
        ["avocation","Painting is my ___; I do it for fun on weekends."],
        ["avocation","Her ___ is bird-watching, though she works as an accountant."],
        ["contradict","The two witnesses ___ each other, so one must be wrong."],
        ["contradict","It is rude to ___ your grandmother at the dinner table."],
        ["predict","Weather forecasters ___ snow for tomorrow."],
        ["predict","Can you ___ how the story will end?"],
        ["verdict","The jury returned a ___ of not guilty."],
        ["verdict","After tasting all five pies, the judge announced her ___."],
        ["dictator","The ___ allowed no elections and jailed anyone who disagreed."],
        ["dictator","Under the ___, newspapers printed only what he approved."],
        ["describe","Can you ___ the man who took your bag?"],
        ["describe","Use three adjectives to ___ your favorite place."],
        ["transcribe","The secretary will ___ the recorded meeting into a written report."],
        ["transcribe","Students were asked to ___ the poem in their best handwriting."],
        ["autobiography","In her ___, the astronaut tells the story of her own life."],
        ["autobiography","An ___ is written by the person it is about."],
        ["autograph","The baseball star signed his ___ on my glove."],
        ["autograph","Fans lined up for an ___ after the show."],
        ["biography","The ___ of Lincoln describes his childhood in a log cabin."],
        ["biography","I read a ___ of the scientist Marie Curie."],
        ["geography","In ___ we learned the names of the seven continents."],
        ["geography","The ___ of the island includes mountains and a wide bay."],
        ["paragraph","Each ___ should begin with a topic sentence."],
        ["paragraph","Indent the first line of every new ___."],
        ["prescription","The doctor wrote a ___ for antibiotics."],
        ["prescription","You cannot buy this medicine without a ___."],
        ["postscript","In a ___ at the bottom of the letter, she added, \"P.S. Bring cookies!\""],
        ["postscript","He signed the letter, then wrote a ___ about the weather."],
        ["antisocial","The ___ cat hid under the bed whenever guests arrived."],
        ["antisocial","Refusing every invitation can seem ___."],
        ["society","In a fair ___, everyone follows the same laws."],
        ["society","The historical ___ meets to preserve old photos of the town."],
        ["sociologist","A ___ studies how people behave in groups."],
        ["sociologist","The ___ interviewed families about how they share chores."],
        ["decrease","The temperature will ___ by ten degrees tonight."],
        ["decrease","Turning off lights helps ___ the electric bill."],
        ["dejected","After losing the final, the players walked off looking ___."],
        ["dejected","He felt ___ when nobody came to his party."],
        ["demote","The boss decided to ___ the careless manager to clerk."],
        ["demote","A series of lost games may ___ the team to a lower league."],
        ["descend","We will ___ the stairs slowly because they are icy."],
        ["descend","The plane began to ___ toward the runway."],
        ["subside","The flood waters will ___ in a few days."],
        ["subside","Her fever started to ___ after the medicine."],
        ["submerge","The diver will ___ the camera to film the coral."],
        ["submerge","Fully ___ the beans in water and soak them overnight."],
        ["submarine","The ___ dove deep below the waves to avoid detection."],
        ["submarine","The crew of the ___ lived underwater for three months."],
        ["subdue","The firefighters worked all night to ___ the blaze."],
        ["subdue","It took two zookeepers to ___ the frightened ostrich."],
        ["commemorate","The statue was built to ___ the soldiers who died in the war."],
        ["commemorate","Each year the town holds a parade to ___ its founding."],
        ["memorandum","The principal sent a ___ reminding teachers about the fire drill."],
        ["memorandum","A short ___ announced the new lunch schedule."],
        ["remembrance","We planted a tree in ___ of our grandfather."],
        ["remembrance","The holiday is a day of ___ for those who served."],
        ["portable","This ___ speaker fits in my backpack."],
        ["portable","The campers brought a ___ stove to cook dinner."],
        ["export","The country will ___ coffee beans to buyers around the world."],
        ["export","Farmers here ___ most of their wheat to other nations."],
        ["import","Our store will ___ chocolate from Belgium."],
        ["import","The United States must ___ bananas because few grow here."],
        ["portfolio","The artist showed a ___ of her best drawings to the college."],
        ["portfolio","Keep your finished essays in a ___ for the end of the year."],
        ["admit","I must ___ that I forgot to feed the fish."],
        ["admit","The theater will not ___ anyone after the show begins."],
        ["omit","Please ___ the last paragraph; it repeats what you already said."],
        ["omit","Do not ___ your name from the top of the test."],
        ["emit","Fireflies ___ a soft green light."],
        ["emit","Old cars ___ more smoke than new ones."],
        ["submit","Students must ___ their science projects by Friday."],
        ["submit","You can ___ the form online or by mail."],
        ["mission","The rescue team's ___ was to find the lost hikers before dark."],
        ["mission","The spacecraft's ___ is to photograph the far side of the moon."],
        ["divert","Police had to ___ traffic around the parade."],
        ["divert","A funny video can ___ my attention from homework."],
        ["reverse","Put the car in ___ to back out of the driveway."],
        ["reverse","Read the list in ___ order, starting from the end."],
        ["versatile","A ___ actor can play a villain one night and a clown the next."],
        ["versatile","Eggs are a ___ food that can be boiled, fried or baked."],
        ["vertebrate","A fish is a ___ because it has a backbone."],
        ["vertebrate","Insects are not ___ animals; they have no spine."],
        ["manual","Read the ___ before you try to assemble the bookshelf."],
        ["manual","Digging the garden by hand is hard ___ labor."],
        ["manuscript","The author mailed her ___ to the publisher."],
        ["manuscript","The museum displays a ___ written by monks a thousand years ago."],
        ["manufacture","The factory will ___ ten thousand bicycles this year."],
        ["manufacture","This company used to ___ typewriters."],
        ["maneuver","The captain had to ___ the ship carefully through the narrow channel."],
        ["maneuver","It took a clever ___ to park the truck in that tiny space."],
        ["emancipate","The new law will ___ the enslaved people in the territory."],
        ["emancipate","Lincoln's proclamation helped ___ millions of people."],
        ["metropolis","Tokyo is a huge ___ with millions of residents."],
        ["metropolis","Lights from the ___ glowed on the horizon."],
        ["politician","The ___ promised to build a new park if elected."],
        ["politician","Every ___ in the debate wanted to talk about schools."],
        ["generation","My grandparents' ___ grew up without television."],
        ["generation","Each ___ of the family has lived in this farmhouse."],
        ["generosity","Thanks to his ___, the library has a new reading room."],
        ["generosity","Her ___ showed when she shared her lunch with the new student."],
        ["innate","Birds have an ___ ability to build nests without lessons."],
        ["innate","Her ___ sense of rhythm made dancing easy."],
        ["nationality","Her passport lists her ___ as Canadian."],
        ["nationality","Students of every ___ attend the international school."],
        ["inspire","The brave speech will ___ others to help."],
        ["inspire","Great teachers ___ their students to ask questions."],
        ["perspire","Runners ___ heavily in the summer heat."],
        ["perspire","Nervous speakers often ___ under the bright lights."],
        ["respiration","During ___, the lungs take in oxygen and release carbon dioxide."],
        ["respiration","The nurse counted the patient's ___ rate for one minute."],
        ["conspiracy","The spies formed a ___ to steal the secret plans."],
        ["conspiracy","The children's ___ to surprise Dad worked perfectly."],
        ["photosynthesis","Through ___, plants use sunlight to make their food."],
        ["photosynthesis","Without light, ___ cannot happen, and the plant will die."],
        ["flammable","Keep the ___ paint away from the campfire."],
        ["flammable","Dry leaves are highly ___."],
        ["flamboyant","The singer wore a ___ costume covered in feathers and sequins."],
        ["flamboyant","His ___ style made him stand out in any crowd."],
        ["inflammation","Ice reduces the ___ around a sprained ankle."],
        ["inflammation","Redness and swelling are signs of ___."],
        ["illegible","The doctor's handwriting was so ___ that the pharmacist called to check."],
        ["illegible","Rain had made the address on the package ___."],
        ["identifiable","The bird is easily ___ by its bright red head."],
        ["identifiable","Make sure your lunchbox is ___ by writing your name on it."],
        ["predictable","The movie's ending was so ___ that I guessed it in the first ten minutes."],
        ["predictable","The tides are ___; the chart shows exactly when the water will rise."],
        ["colonize","Ants will quickly ___ any pile of sugar left on the counter."],
        ["colonize","The settlers planned to ___ the new land along the river."],
        ["generalize","You cannot ___ about all dogs after meeting only one."],
        ["generalize","It is unfair to ___ from a single bad day to a whole year."],
        ["visualize","Before the dive, she would ___ every twist and turn."],
        ["visualize","The map helps me ___ how far the trip really is."],
        ["vocalize","The baby began to ___ with coos and babbles."],
        ["vocalize","Try to ___ your worries instead of keeping them inside."],
        ["socialize","Puppies need to ___ with other dogs to learn good manners."],
        ["socialize","At lunch, students ___ with friends from other classes."],
        ["trivialize","Do not ___ her fear of spiders; it is real to her."],
        ["trivialize","Calling the flood \"a little water\" would ___ the damage."]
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
        id: 'spelling/book-6',
        subject: 'Vocabulary', icon: '📖', title: 'Vocabulary from Classical Roots — Book 6',
        page: 'spelling/classical-roots/book-6.html',
        color: '#c2410c',
        reminder: 'Find the root inside the word: VIS = see, AUD = hear, PORT = carry, SCRIB = write. The prefix (sub-, de-, re-) and the ending shape its exact meaning.',
        note: 'Every answer is a word from this book. Look for the Greek or Latin root inside a word to work out its meaning.',
        practice: gens,
        assignment: [['def-to-word', 4], ['word-to-def', 4], ['part-of-speech', 3], ['fill-first-letter', 2], ['true-false', 2],
            ['fill-clue', 6], ['write-the-word', 5], ['context', 8], ['roots', 6],
            ['odd-one-out', 3], ['context-write', 4], ['write', 3]],
    });
})();
