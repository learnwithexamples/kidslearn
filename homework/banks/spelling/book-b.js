/* Homework: Vocabulary from Classical Roots — Book B — spelling/classical-roots/book-b.html
   Every word of the book: meaning ↔ word, the example sentence with the word removed,
   part of speech, new context sentences, the Greek and Latin roots, odd-one-out sets
   and writing your own sentence. */
(function () {
    'use strict';

    // Every word of the book: [lesson, word, part of speech, definition, example sentence, form of the word used in the example]
    const WORDS = [
        [1,"contend","verb","to struggle or compete; to argue or maintain","The two teams contend for the championship every year.","contend"],
        [1,"defer","verb","to put off to a later time; to yield to another's judgment","She decided to defer her college enrollment for a year.","defer"],
        [1,"dilatory","adjective","slow to act; tending to delay","His dilatory habits caused him to miss several important deadlines.","dilatory"],
        [1,"elation","noun","a feeling of great happiness and excitement","The crowd felt pure elation when their team scored the winning goal.","elation"],
        [1,"infer","verb","to deduce a conclusion from evidence or reasoning","From her tone you could infer that she was displeased with the result.","infer"],
        [1,"intent","noun/adjective","a purpose or goal; determined to do something","His intent was to finish the project before the weekend.","intent"],
        [1,"percussion","noun","musical instruments played by striking; the act of striking forcefully","The percussion section of the orchestra kept the rhythm for the whole piece.","percussion"],
        [1,"perennial","adjective/noun","lasting for a long time; a plant that lives more than two years","The feud between the two families was a perennial source of tension.","perennial"],
        [1,"permeate","verb","to spread throughout; to penetrate every part of","The smell of fresh bread began to permeate the entire house.","permeate"],
        [1,"persevere","verb","to continue in a course of action despite difficulty","She had to persevere through many setbacks before finally succeeding.","persevere"],
        [1,"eloquent","adjective","having or showing the ability to use language clearly and effectively","The speaker gave an eloquent speech that moved the audience.","eloquent"],
        [2,"adversity","noun","a difficult or unpleasant situation; misfortune","Many great leaders developed character through adversity.","adversity"],
        [2,"avert","verb","to prevent or ward off; to turn away","Quick thinking helped avert a serious accident on the highway.","avert"],
        [2,"contort","verb","to twist or bend out of normal shape","The acrobat could contort her body into impossible positions.","contort"],
        [2,"distort","verb","to give a misleading account; to pull out of shape","The fun-house mirror would distort your reflection in amusing ways.","distort"],
        [2,"introvert","noun","a person who tends to be inward-thinking and prefers solitude","As an introvert he preferred a quiet evening reading to a loud party.","introvert"],
        [2,"perverse","adjective","showing a stubborn desire to behave in an unacceptable way","It was perverse of him to enjoy long traffic jams.","perverse"],
        [2,"prose","noun","ordinary written or spoken language as opposed to poetry","His prose style was crisp, clear, and easy to follow.","prose"],
        [2,"retort","noun/verb","a sharp or witty reply; to make such a reply","She had a quick retort for every criticism thrown her way.","retort"],
        [2,"subservient","adjective","obsequiously submissive; serving a secondary purpose","The assistant's subservient attitude made others uncomfortable.","subservient"],
        [2,"subvert","verb","to undermine the power and authority of an established system","The rebels tried to subvert the government's control over the region.","subvert"],
        [2,"tortuous","adjective","full of twists and turns; excessively complex","The tortuous mountain road made many passengers carsick.","tortuous"],
        [3,"compound","noun/verb/adjective","a combination of two or more things; to add to or increase","The doctor warned that stress could compound his medical condition.","compound"],
        [3,"excerpt","noun/verb","a short passage taken from a longer work; to extract a passage","She read an excerpt from her novel at the literary festival.","excerpt"],
        [3,"exhilarate","verb","to make someone feel very happy and full of energy","The roller coaster ride seemed to exhilarate even the most nervous riders.","exhilarate"],
        [3,"exonerate","verb","to officially absolve from blame or criminal charge","New evidence helped exonerate the man who had been wrongly convicted.","exonerate"],
        [3,"exorbitant","adjective","unreasonably high; exceeding what is fair","The restaurant's exorbitant prices shocked the tourists.","exorbitant"],
        [3,"exposition","noun","a comprehensive description and explanation; the part of a story that introduces setting and characters","The teacher praised the student's clear and detailed exposition of the problem.","exposition"],
        [3,"expound","verb","to present and explain a theory or idea in detail","The professor spent an hour expounding on the causes of the war.","expounding"],
        [3,"extraneous","adjective","irrelevant or unrelated to the subject","The editor removed all extraneous details from the article to sharpen the focus.","extraneous"],
        [3,"impose","verb","to put something in place by force; to take unfair advantage","It would be rude to impose on your hosts by staying too long.","impose"],
        [3,"imposter","noun","a person who pretends to be someone else in order to deceive","The imposter used a false identity to gain entry to the building.","imposter"],
        [3,"proponent","noun","a person who advocates for something","She was a vocal proponent of renewable energy sources.","proponent"],
        [4,"extraterrestrial","adjective/noun","originating from outside Earth; a being from outer space","Scientists search for signs of extraterrestrial life in distant galaxies.","extraterrestrial"],
        [4,"extrovert","noun","an outgoing and socially confident person","As an extrovert he thrived in large social gatherings.","extrovert"],
        [4,"mediate","verb","to intervene to help resolve a dispute","A neutral third party was brought in to mediate the labor dispute.","mediate"],
        [4,"mediocrity","noun","the quality of being only moderately good; ordinariness","He refused to settle for mediocrity and always pushed for excellence.","mediocrity"],
        [4,"medium","noun/adjective","the middle point or degree; a means of communication","Television became the dominant medium for news in the 20th century.","medium"],
        [4,"non sequitur","noun","a statement that does not follow logically from what preceded it","His sudden comment about the weather was a complete non sequitur in the middle of the debate.","non sequitur"],
        [4,"obsequious","adjective","excessively eager to please or obey; fawning","The obsequious waiter hovered constantly, refilling water glasses after every sip.","obsequious"],
        [4,"sequester","verb","to isolate or hide away; to take legal possession of assets","The jury was sequestered to prevent outside influence during the high-profile trial.","sequestered"],
        [4,"subsequent","adjective","coming after something in time or order","The initial storm caused flooding and subsequent power outages across the region.","subsequent"],
        [5,"abstain","verb","to refrain voluntarily from doing something; to choose not to vote","Members who had a conflict of interest were asked to abstain from voting.","abstain"],
        [5,"coherent","adjective","logical and consistent; forming a unified whole","Her argument was coherent and well-supported by evidence.","coherent"],
        [5,"colloquial","adjective","used in ordinary conversation rather than formal speech","Using colloquial expressions in a formal essay made the writing seem unprofessional.","colloquial"],
        [5,"commiserate","verb","to express sympathy for someone in sorrow or disappointment","Friends gathered to commiserate with him after his team's playoff loss.","commiserate"],
        [5,"commodious","adjective","roomy and comfortable","The house had a commodious living room perfect for hosting gatherings.","commodious"],
        [5,"condone","verb","to accept or allow behavior considered wrong","The school did not condone bullying of any kind.","condone"],
        [5,"contrite","adjective","feeling genuine remorse for wrongdoing","The contrite student apologized sincerely for cheating on the exam.","contrite"],
        [5,"impertinent","adjective","not respectful; not relevant to the matter at hand","His impertinent remarks during the meeting offended several colleagues.","impertinent"],
        [5,"pertinacious","adjective","stubbornly persistent in a course of action","Her pertinacious effort to master the piano finally paid off after years of practice.","pertinacious"],
        [5,"tenacity","noun","the quality of being persistent and determined","The athlete's tenacity carried her through the grueling final miles of the marathon.","tenacity"],
        [6,"adjunct","noun/adjective","something added to another thing but not essential; supplementary","The writing workshop was an adjunct to the main literature course.","adjunct"],
        [6,"aptitude","noun","a natural ability to learn or excel at something","She showed a remarkable aptitude for mathematics at an early age.","aptitude"],
        [6,"astringent","adjective/noun","harsh or severe; a substance that tightens body tissues","His astringent criticism left little room for encouragement.","astringent"],
        [6,"conjugate","verb","to give the different forms of a verb; to combine","Students must learn to conjugate irregular verbs in Spanish.","conjugate"],
        [6,"injunction","noun","an authoritative warning or order; a court order prohibiting an action","The court issued an injunction preventing the company from dumping waste in the river.","injunction"],
        [6,"inept","adjective","having no skill; clumsy; inappropriate","The inept chef managed to burn even the simplest dishes.","inept"],
        [6,"juncture","noun","a point in time especially a critical one; a place where things join","At this juncture it is essential that we make the right decision.","juncture"],
        [6,"strait","noun/adjective","a narrow body of water connecting two seas; strict or difficult","The ship navigated carefully through the narrow strait.","strait"],
        [6,"stringent","adjective","extremely strict and precise","The organization maintained stringent safety standards in all its facilities.","stringent"],
        [6,"subjugate","verb","to bring under domination or control","Historically powerful empires tried to subjugate neighboring peoples.","subjugate"],
        [7,"abhor","verb","to regard with extreme disgust and hatred","She abhorred any act of cruelty toward animals.","abhorred"],
        [7,"abound","verb","to exist in large numbers; to be richly supplied","Wildlife abounds in the national park along the river.","abounds"],
        [7,"abrasive","adjective/noun","tending to scratch or wear down; blunt and unfeeling in manner","His abrasive personality made it hard to maintain close friendships.","abrasive"],
        [7,"abscond","verb","to leave suddenly and secretly in order to escape","The suspect absconded before police arrived at his apartment.","absconded"],
        [7,"abstemious","adjective","not self-indulgent; moderate in eating and drinking","The abstemious monk ate only a simple meal of bread and water each day.","abstemious"],
        [7,"ascertain","verb","to find out for certain; to discover with confidence","Investigators worked to ascertain the exact cause of the fire.","ascertain"],
        [7,"discern","verb","to recognize or perceive clearly; to distinguish","She could discern a faint outline through the fog.","discern"],
        [7,"discreet","adjective","careful and prudent in speech or behavior","Please be discreet about the surprise party — do not tell anyone.","discreet"],
        [7,"infraction","noun","a violation of a law or agreement","Parking in a no-parking zone is a minor traffic infraction.","infraction"],
        [7,"infringe","verb","to actively break the terms of a law or right","Using copyrighted music without permission can infringe on an artist's rights.","infringe"],
        [7,"suffrage","noun","the right to vote in political elections","The women's suffrage movement fought for decades to win women the vote.","suffrage"],
        [8,"absolve","verb","to declare someone free from blame or obligation","The judge absolved the defendant of all charges due to insufficient evidence.","absolved"],
        [8,"analyze","verb","to examine in detail in order to explain and interpret","The scientist began to analyze the water samples from the river.","analyze"],
        [8,"catalyst","noun","a substance that speeds up a chemical reaction; a person or event that causes change","The speech acted as a catalyst for widespread social reform.","catalyst"],
        [8,"concise","adjective","giving much information clearly and briefly","His concise explanation made a difficult concept easy to understand.","concise"],
        [8,"herbicide","noun","a chemical substance used to destroy unwanted plants or weeds","Farmers sometimes use herbicide to control weeds in their fields.","herbicide"],
        [8,"precise","adjective","exact, accurate, and careful about details","The surgeon's precise movements were essential to the success of the operation.","precise"],
        [8,"resolute","adjective","firmly determined; unwavering in purpose","The resolute explorer pressed on despite harsh weather conditions.","resolute"],
        [8,"resolve","verb/noun","to settle a problem or dispute; firm determination","With great resolve she committed to finishing the project on time.","resolve"],
        [8,"superfluous","adjective","unnecessary; more than what is needed","The editor removed all superfluous adjectives to sharpen the prose.","superfluous"],
        [8,"superlative","adjective/noun","of the highest quality; the highest or extreme degree of something","Her performance was described by critics as simply superlative.","superlative"],
        [9,"improvise","verb","to create or perform something without preparation","The jazz musician was known to improvise brilliantly during live concerts.","improvise"],
        [9,"ostensible","adjective","stated or appearing to be true but not necessarily so","Her ostensible reason for leaving early was a headache.","ostensible"],
        [9,"ostentatious","adjective","characterized by a vulgar display of wealth or knowledge to impress others","The ostentatious mansion featured gold-plated fixtures in every room.","ostentatious"],
        [9,"refute","verb","to prove a statement or theory to be wrong","The lawyer worked hard to refute the prosecution's evidence.","refute"],
        [9,"reiterate","verb","to say or do something again for emphasis","She had to reiterate her instructions because the student had not been listening.","reiterate"],
        [9,"repartee","noun","quick witty remarks exchanged in conversation","His sparkling repartee made him the most entertaining guest at every party.","repartee"],
        [9,"repertoire","noun","the body of works known or regularly performed by a performer","The pianist's repertoire included compositions from three centuries of music.","repertoire"],
        [9,"repose","noun/verb","a state of rest or calm; to lie at rest","The cat found its repose in the sunniest corner of the room.","repose"],
        [9,"reticent","adjective","not revealing one's thoughts easily; reserved in speech","The reticent witness refused to answer several questions from the prosecutor.","reticent"],
        [9,"visionary","noun/adjective","a person with original ideas about the future; showing foresight","The visionary architect designed buildings that looked decades ahead of their time.","visionary"],
        [10,"auspicious","adjective","presenting favorable circumstances; giving a good omen","The sunny weather felt like an auspicious start to their road trip.","auspicious"],
        [10,"introspection","noun","the examination of one's own mental state and feelings","After the argument he spent hours in quiet introspection.","introspection"],
        [10,"retrospect","noun","a survey or review of past events or situations","In retrospect she realized how foolish the decision had been.","retrospect"],
        [10,"specimen","noun","an individual animal or plant used as an example; a sample for study","The biologist collected a specimen of each insect found in the meadow.","specimen"],
        [10,"specter","noun","a ghost; something that haunts or disturbs the mind","The specter of failure haunted him throughout the competition.","specter"],
        [10,"spectrum","noun","a band of colors or a range of values arranged in order","The debate touched on issues across the entire political spectrum.","spectrum"],
        [10,"speculate","verb","to form a theory without firm evidence; to invest in risky ventures","Reporters began to speculate about the cause of the plane's disappearance.","speculate"],
        [10,"surveillance","noun","close observation especially of a suspected person or group","Security cameras provide round-the-clock surveillance of the building.","surveillance"],
        [10,"vigil","noun","a period of staying awake to keep watch or pray","Villagers held an overnight vigil outside the hospital waiting for news.","vigil"],
        [10,"vigilant","adjective","keeping careful watch for possible danger or difficulty","Hikers must remain vigilant for sudden changes in mountain weather.","vigilant"],
        [10,"adolescence","noun","the period of life between childhood and adulthood","Adolescence is often marked by rapid physical and emotional changes.","Adolescence"],
        [10,"faction","noun","a small, organized, dissenting group within a larger one","The political party was divided into several factions.","factions"],
        [10,"counterfeit","adjective/verb","made in imitation of something valuable with the intent to deceive; to make an illegal copy","The police seized a large shipment of counterfeit goods.","counterfeit"],
        [10,"textile","noun","a type of cloth or woven fabric","The factory produces a wide range of textiles for clothing and home furnishings.","textiles"],
        [10,"efficient","adjective","performing or functioning in the best possible manner with the least waste of time and effort","The new software is much more efficient than the old version.","efficient"],
        [11,"ad hoc","adjective/adverb","created or done for a particular purpose without prior planning","An ad hoc committee was formed to deal with the unexpected crisis.","ad hoc"],
        [11,"admonish","verb","to warn or reprimand firmly but kindly","The coach admonished the players for arriving late to practice.","admonished"],
        [11,"advocate","verb/noun","to publicly recommend a cause; a person who publicly supports a cause","She became a strong advocate for children's rights after her own experience.","advocate"],
        [11,"assimilate","verb","to take in and understand; to absorb into a culture","It took the new immigrants several years to assimilate into their adopted country.","assimilate"],
        [11,"evoke","verb","to bring a feeling, memory, or image to mind","The old photograph evoked memories of long summer days at the beach.","evoked"],
        [11,"olfactory","adjective","relating to the sense of smell","The olfactory system is remarkably sensitive and closely tied to memory.","olfactory"],
        [11,"provocative","adjective","causing a strong reaction; intended to arouse interest or controversy","The author's provocative essay sparked a national debate.","provocative"],
        [11,"redolent","adjective","strongly suggestive of; having a strong smell of something","The attic was redolent of old books and cedar chests.","redolent"],
        [11,"resonate","verb","to produce or evoke a strong response; to produce resonance","Her speech resonated with the audience long after the event ended.","resonated"],
        [11,"sonic","adjective","relating to sound waves or the speed of sound","The sonic boom shook the windows as the jet passed overhead.","sonic"],
        [11,"vociferous","adjective","making or characterized by a loud and vehement outcry","Vociferous protesters gathered outside the government building.","Vociferous"],
        [12,"assent","noun/verb","agreement; to agree or consent","The committee gave its assent to the proposed budget changes.","assent"],
        [12,"contiguous","adjective","sharing a common border; touching; next to each other","The two contiguous properties were separated by a low stone wall.","contiguous"],
        [12,"dissent","noun/verb","disagreement with a prevailing opinion; to disagree formally","One juror's dissent prevented the court from reaching a unanimous verdict.","dissent"],
        [12,"presentiment","noun","a feeling that something unpleasant is about to happen; a premonition","She had a strange presentiment that the trip would end badly.","presentiment"],
        [12,"sensuous","adjective","relating to or affecting the senses in a pleasing way","The painting had a sensuous quality that drew viewers in immediately.","sensuous"],
        [12,"sentinel","noun","a soldier or guard standing watch","The lone sentinel stood motionless at the palace gate all through the night.","sentinel"],
        [12,"tactile","adjective","relating to the sense of touch","Pottery is a highly tactile craft that requires sensitive hands.","tactile"],
        [12,"tangent","noun/adjective","a line that touches a curve at one point; a completely different subject","He went off on a tangent about medieval history during the science class.","tangent"],
        [12,"tangible","adjective","perceptible by touch; clear and definite; real","After months of effort they finally saw tangible results from their work.","tangible"],
        [13,"assuage","verb","to make an unpleasant feeling less intense","She tried to assuage her friend's fears with calming words.","assuage"],
        [13,"festoon","verb/noun","to decorate with ribbons or flowers; a chain of decorations","The hall was festooned with colorful banners and streamers.","festooned"],
        [13,"fete","noun/verb","a celebration or festival; to honor with a celebration","The town held a grand fete to honor the returning hero.","fete"],
        [13,"jeopardy","noun","danger of harm, loss, or failure","Reckless spending put the entire project in jeopardy.","jeopardy"],
        [13,"jocular","adjective","fond of joking; characterized by humor","His jocular tone helped lighten the mood during a tense meeting.","jocular"],
        [13,"procrastinate","verb","to delay doing something that should be done","She tended to procrastinate on assignments until the last possible minute.","procrastinate"],
        [13,"prodigal","adjective/noun","wasteful and extravagant; a person who spends recklessly","His prodigal lifestyle drained his entire inheritance within two years.","prodigal"],
        [13,"prodigy","noun","a person with exceptional talent; a highly talented young person","The young chess prodigy defeated every adult opponent in the tournament.","prodigy"],
        [13,"profane","adjective/verb","not respectful of religious practice; to treat something sacred with disrespect","Using profane language in the ceremony offended many in attendance.","profane"],
        [13,"profuse","adjective","produced freely and in large amounts; generous","She offered profuse apologies after accidentally knocking over the display.","profuse"],
        [13,"suave","adjective","charming, confident, and sophisticated in manner","The suave diplomat knew exactly what to say to smooth over the situation.","suave"],
        [14,"condole","verb","to express sympathy; to grieve with someone who has suffered a loss","Friends and family came to condole with the bereaved family.","condole"],
        [14,"doleful","adjective","expressing sorrow; mournful","The dog gave a doleful whine when its owner left for work.","doleful"],
        [14,"irascible","adjective","having or showing a tendency to be easily angered","The irascible professor would snap at students who came late to class.","irascible"],
        [14,"irate","adjective","feeling or characterized by great anger","The irate customer demanded to speak with the manager immediately.","irate"],
        [14,"ire","noun","anger; intense displeasure","He could barely contain his ire when he discovered the mistake.","ire"],
        [14,"malevolent","adjective","having or showing a wish to do evil to others","The antagonist in the story was driven by a malevolent desire for revenge.","malevolent"],
        [14,"volition","noun","the faculty or power of using one's will; a conscious choice","She chose to leave the company entirely of her own volition.","volition"],
        [14,"zeal","noun","great energy or enthusiasm for a cause or objective","The young teacher approached every lesson with infectious zeal.","zeal"],
        [14,"zealot","noun","a person who is fanatically devoted to a cause","The political zealot refused to consider any viewpoint other than his own.","zealot"],
        [15,"circuitous","adjective","longer than the most direct way; roundabout","The circuitous route through the mountains added hours to their journey.","circuitous"],
        [15,"circumference","noun","the boundary line of a circle; the distance around something circular","The circumference of the Earth at the equator is about 40,000 kilometers.","circumference"],
        [15,"circumspect","adjective","wary and unwilling to take risks; cautious and careful","A circumspect investor researches thoroughly before committing funds.","circumspect"],
        [15,"configuration","noun","an arrangement of parts; the shape or outline of something","The configuration of the new office space improved collaboration among teams.","configuration"],
        [15,"cyclic","adjective","occurring in cycles; regularly repeated","The cyclic pattern of the seasons governs much of agricultural life.","cyclic"],
        [15,"encyclopedic","adjective","covering a wide range of subjects in great detail; comprehensive","His encyclopedic knowledge of history impressed even his professors.","encyclopedic"],
        [15,"figurative","adjective","used in a way that is not literal; using metaphors or figures of speech","'He is drowning in homework' is a figurative expression.","figurative"],
        [15,"orb","noun","a spherical object; a globe","The moon appeared as a pale orb in the cloudless night sky.","orb"],
        [15,"orbit","noun/verb","the curved path of a celestial body around another; to travel in a circle around","Satellites orbit the Earth at varying altitudes.","orbit"],
        [16,"cavernous","adjective","like a cavern; vast and dark or hollow","The cavernous warehouse echoed with the sound of machinery.","cavernous"],
        [16,"concave","adjective","having a surface that curves inward like the inside of a bowl","A concave mirror focuses light to a single point.","concave"],
        [16,"effigy","noun","a model or dummy representing a hated person; a sculpture of a person","Angry protesters burned an effigy of the reviled politician in the town square.","effigy"],
        [16,"excavate","verb","to dig out material from the ground; to uncover by digging","Archaeologists excavated the ancient ruins buried beneath the desert sand.","excavated"],
        [16,"feign","verb","to pretend to be affected by a feeling or condition","She tried to feign indifference but her excitement was obvious.","feign"],
        [16,"feint","noun/verb","a deceptive or pretended move to distract an opponent; to make such a move","The boxer used a feint to trick his opponent before landing the real punch.","feint"],
        [16,"ideology","noun","a system of ideas forming the basis of an economic or political theory","The two parties were separated not just by policy but by deep ideology.","ideology"],
        [16,"idyll","noun","an extremely happy or peaceful period; a short poem describing rural life","The summer they spent on the farm was a perfect rural idyll.","idyll"],
        [16,"rote","noun/adjective","learning by mechanical repetition without deep understanding","He memorized the multiplication tables by rote until they were automatic.","rote"],
        [16,"rotund","adjective","large and round in shape; plump","A rotund figure in a red suit is one familiar image of Santa Claus.","rotund"],
        [16,"rotunda","noun","a round building or room with a dome","The Capitol's famous rotunda is one of the most photographed spaces in Washington D.C.","rotunda"]
    ];
    // Roots: [root, origin, meaning, words of the book built on it]
    const ROOTS = [
        ["LOC / LOQU","Latin","speak, word",["eloquent","colloquial"]],
        ["TEND / TENT","Latin","stretch, strive",["contend","intent"]],
        ["FER","Latin","carry, bring",["defer","infer"]],
        ["LAT","Latin","carry",["dilatory","elation"]],
        ["PER-","Latin","through, thoroughly",["percussion","perennial","permeate","persevere"]],
        ["VERS / VERT","Latin","turn",["adversity","avert","introvert","perverse","subvert","extrovert"]],
        ["TORT","Latin","twist",["contort","distort","retort","tortuous"]],
        ["PON / POS","Latin","put, place",["compound","exposition","expound","impose","imposter","proponent","repose"]],
        ["EX-","Latin","out, out of",["excerpt","exhilarate","exonerate","exorbitant","extraneous"]],
        ["TERR","Latin","earth",["extraterrestrial"]],
        ["MEDI","Latin","middle",["mediate","mediocrity","medium"]],
        ["SEQU / SECU","Latin","follow",["non sequitur","obsequious","sequester","subsequent"]],
        ["TEN / TIN / TAIN","Latin","hold",["abstain","pertinacious","tenacity","impertinent"]],
        ["HER / HES","Latin","stick, cling",["coherent"]],
        ["MISER","Latin","wretched, pitiful",["commiserate"]],
        ["JUNCT / JUG","Latin","join",["adjunct","conjugate","injunction","juncture","subjugate"]],
        ["APT","Latin","fit, suitable",["aptitude","inept"]],
        ["STRING / STRICT","Latin","bind, draw tight",["astringent","stringent","strait"]],
        ["AB-","Latin","away, from",["abhor","abound","abrasive","abscond","abstemious","absolve"]],
        ["CERN / CERT","Latin","separate, decide",["ascertain","discern","discreet"]],
        ["FRACT / FRAG","Latin","break",["infraction","infringe","suffrage"]],
        ["SOLV / SOLU","Latin","loosen, free",["absolve","resolute","resolve"]],
        ["LYS","Greek","loosen, break down",["analyze","catalyst"]],
        ["CIS / CIDE","Latin","cut, kill",["concise","herbicide","precise"]],
        ["SUPER","Latin","above, over",["superfluous","superlative"]],
        ["SPEC / SPIC","Latin","look, see",["auspicious","introspection","retrospect","specimen","specter","spectrum","speculate","circumspect"]],
        ["VIGIL","Latin","awake, watchful",["vigil","vigilant","surveillance"]],
        ["OSTEN","Latin","show",["ostensible","ostentatious"]],
        ["VOC / VOK","Latin","call, voice",["advocate","evoke","provocative","vociferous"]],
        ["SON","Latin","sound",["resonate","sonic"]],
        ["SENT / SENS","Latin","feel",["assent","dissent","presentiment","sensuous","sentinel"]],
        ["TACT / TANG","Latin","touch",["contiguous","tactile","tangent","tangible"]],
        ["OLFACT / ODOR","Latin","smell",["olfactory","redolent"]],
        ["SUAV / SUAD","Latin","sweet, pleasant",["assuage","suave"]],
        ["FEST","Latin","feast",["festoon","fete"]],
        ["JOC","Latin","joke",["jocular"]],
        ["PROD / PRO-","Latin","forth, forward",["prodigal","prodigy","procrastinate","profuse","profane"]],
        ["DOL","Latin","grieve, suffer",["condole","doleful"]],
        ["IRA","Latin","anger",["irascible","irate","ire"]],
        ["VOL","Latin","wish, will",["volition","malevolent"]],
        ["ZEL","Greek","eager devotion",["zeal","zealot"]],
        ["CIRC / CIRCUM","Latin","ring, around",["circuitous","circumference","circumspect"]],
        ["FIG","Latin","shape, form",["configuration","figurative","effigy"]],
        ["CYCL","Greek","circle, wheel",["cyclic","encyclopedic"]],
        ["ORB","Latin","circle, ring",["orb","orbit"]],
        ["CAV","Latin","hollow",["cavernous","concave","excavate"]],
        ["FEIGN / FICT","Latin","shape, pretend",["feign","feint","effigy"]],
        ["IDE","Greek","idea, form, picture",["ideology","idyll"]],
        ["ROT","Latin","wheel, turn",["rote","rotund","rotunda"]]
    ];
    // New context sentences (___ marks the word): [word, sentence]
    const CLOZE = [
        ["eloquent","Her ___ speech moved the audience to tears."],
        ["eloquent","The ___ lawyer chose every word with care."],
        ["contend","Three teams will ___ for the championship this weekend."],
        ["contend","Scientists ___ that the ice is melting faster than expected."],
        ["defer","We will ___ the picnic until the rain stops."],
        ["defer","On medical questions, I ___ to my doctor."],
        ["infer","From the muddy paw prints, I ___ that the dog went outside."],
        ["infer","Readers can ___ the character's sadness from her silence."],
        ["perennial","The ___ flowers return to our garden every spring."],
        ["perennial","Traffic is a ___ problem in the city."],
        ["permeate","The smell of fresh bread began to ___ the whole house."],
        ["permeate","Water will ___ the soil and reach the roots."],
        ["persevere","Though the puzzle was hard, she chose to ___ until it was solved."],
        ["persevere","Runners must ___ through the last painful mile."],
        ["adversity","The family faced ___ with courage after the fire."],
        ["adversity","True friends stand by you in times of ___."],
        ["avert","The driver swerved to ___ a crash."],
        ["avert","She had to ___ her eyes from the bright sun."],
        ["distort","The funhouse mirror will ___ your reflection."],
        ["distort","Do not ___ the facts to make your side look better."],
        ["introvert","As an ___, he prefers a quiet evening with a book to a big party."],
        ["introvert","The ___ recharged alone after the crowded reunion."],
        ["retort","When teased about his hat, he gave a quick, witty ___."],
        ["retort","\"At least I tried,\" was her sharp ___."],
        ["tortuous","The ___ mountain road had a hundred hairpin turns."],
        ["tortuous","The lawyer's ___ explanation twisted around and around."],
        ["excerpt","The teacher read an ___ from the novel's first chapter."],
        ["excerpt","The magazine printed an ___ of the senator's speech."],
        ["exhilarate","The roller coaster will ___ anyone who loves speed."],
        ["exhilarate","The cold mountain air seemed to ___ the hikers."],
        ["exonerate","New fingerprint evidence helped ___ the wrongly accused man."],
        ["exonerate","The video will ___ her; it shows she was nowhere near the scene."],
        ["exorbitant","The hotel charged an ___ price of forty dollars for a sandwich."],
        ["exorbitant","Fans complained about the ___ cost of concert tickets."],
        ["extraneous","Cut any ___ details that do not support your main idea."],
        ["extraneous","The ___ noise from the hallway made it hard to concentrate."],
        ["imposter","The ___ wore a doctor's coat but had never been to medical school."],
        ["imposter","The guards caught the ___ pretending to be the prince."],
        ["extraterrestrial","The movie's ___ visitor arrived in a glowing spaceship."],
        ["extraterrestrial","Scientists search for ___ life on distant planets."],
        ["mediate","A counselor will ___ the dispute between the two students."],
        ["mediate","Can you ___ between your brothers so they stop fighting?"],
        ["mediocrity","The team's season of ___ ended with as many losses as wins."],
        ["mediocrity","Settling for ___ will not get you into the finals."],
        ["subsequent","The first chapter was slow, but ___ chapters were exciting."],
        ["subsequent","After the flood, ___ storms caused even more damage."],
        ["obsequious","The ___ waiter bowed and agreed with everything the rich guest said."],
        ["obsequious","His ___ flattery of the boss annoyed his coworkers."],
        ["abstain","Vegetarians ___ from eating meat."],
        ["abstain","Two council members chose to ___ rather than vote."],
        ["coherent","After the fall, he was too dizzy to give a ___ answer."],
        ["coherent","A ___ essay connects each paragraph to the next."],
        ["colloquial","\"Gonna\" is a ___ way of saying \"going to.\""],
        ["colloquial","Save ___ expressions for talking with friends, not formal essays."],
        ["condone","The principal will not ___ bullying of any kind."],
        ["condone","Staying silent may seem to ___ the cheating."],
        ["tenacity","With sheer ___, the climber reached the summit on her fourth try."],
        ["tenacity","The puppy's ___ with the rope toy made us laugh."],
        ["aptitude","His ___ for numbers showed early in math class."],
        ["aptitude","The test measures ___ for learning languages."],
        ["inept","The ___ waiter dropped three plates in one night."],
        ["inept","I am so ___ at drawing that my dog looks like a potato."],
        ["stringent","The lab has ___ safety rules; goggles are required at all times."],
        ["stringent","The ___ diet allowed no sugar at all."],
        ["subjugate","The empire sought to ___ every tribe along the river."],
        ["subjugate","No army could ___ the mountain people."],
        ["juncture","At this ___, we must decide whether to continue or turn back."],
        ["juncture","The two rivers meet at a ___ near the old mill."],
        ["abhor","I ___ cruelty to animals."],
        ["abhor","Most cats ___ getting wet."],
        ["abound","Wildflowers ___ in the meadow every June."],
        ["abound","Fish ___ in the clear waters of the lake."],
        ["abscond","The cashier tried to ___ with the day's earnings."],
        ["abscond","The raccoon managed to ___ with our whole bag of marshmallows."],
        ["ascertain","The detective tried to ___ where the suspect had been at midnight."],
        ["ascertain","Call the station to ___ when the train leaves."],
        ["discern","In the fog, we could barely ___ the shape of the lighthouse."],
        ["discern","A good judge can ___ truth from lies."],
        ["discreet","Be ___ about the surprise party; do not let her hear a word."],
        ["discreet","The ___ waiter never repeated what he overheard at the tables."],
        ["infraction","Parking in the fire lane is a minor ___."],
        ["infraction","The referee called an ___ and awarded a free kick."],
        ["infringe","Copying the song without permission would ___ on the artist's rights."],
        ["infringe","The new fence must not ___ on the neighbor's land."],
        ["catalyst","The fiery speech was the ___ for the protest."],
        ["catalyst","In the experiment, the metal acts as a ___ to speed up the reaction."],
        ["concise","Keep your summary ___: one paragraph, no extra words."],
        ["concise","Her ___ directions got us there without a single wrong turn."],
        ["resolute","The ___ captain refused to abandon the ship."],
        ["resolute","She was ___ in her decision to finish the race."],
        ["superfluous","The third umbrella was ___; we already had two."],
        ["superfluous","Cut the ___ words to make your sentence stronger."],
        ["improvise","When the script was lost, the actors had to ___ their lines."],
        ["improvise","With no tent, the campers chose to ___ a shelter from branches."],
        ["refute","The scientist used data to ___ the false claim."],
        ["refute","You cannot ___ an argument just by shouting louder."],
        ["reiterate","Let me ___ the rule: no running near the pool."],
        ["reiterate","The coach would ___ the same advice before every game."],
        ["reticent","The ___ boy said little about his weekend."],
        ["reticent","Usually ___, Grandpa surprised us by telling story after story."],
        ["repertoire","The pianist added two new pieces to her ___."],
        ["repertoire","The chef's ___ includes dishes from six countries."],
        ["auspicious","Sunshine on moving day seemed an ___ start to life in the new house."],
        ["auspicious","Winning the first game was an ___ beginning to the season."],
        ["speculate","Fans can only ___ about who will be the next coach."],
        ["speculate","Without more data, scientists would not ___ about the cause."],
        ["specimen","The biologist put the beetle ___ in a glass jar."],
        ["specimen","This rock is a fine ___ of volcanic glass."],
        ["vigilant","The ___ guard noticed the open window at once."],
        ["vigilant","Stay ___ for ticks after hiking in tall grass."],
        ["surveillance","The store's ___ camera recorded the shoplifter."],
        ["surveillance","Police kept the suspect's house under ___ for a week."],
        ["admonish","The librarian had to ___ the boys for shouting."],
        ["admonish","Mom would ___ us gently when we forgot our manners."],
        ["advocate","The doctor is a strong ___ for daily exercise."],
        ["advocate","Many parents ___ for smaller class sizes."],
        ["evoke","The smell of pine needles will ___ memories of winter holidays."],
        ["evoke","The sad song is meant to ___ a feeling of loneliness."],
        ["vociferous","The ___ fans could be heard three blocks from the stadium."],
        ["vociferous","A ___ protest met the plan to close the library."],
        ["resonate","The bell's deep tone seemed to ___ through the whole valley."],
        ["resonate","Her message about kindness will ___ with young readers."],
        ["dissent","One judge chose to ___ from the majority opinion."],
        ["dissent","The club allows members to voice ___ at meetings."],
        ["tangible","A trophy is ___ proof of the team's hard work."],
        ["tangible","The new bridge made a ___ difference in travel time."],
        ["tactile","Blind readers use the ___ dots of Braille."],
        ["tactile","Kittens are ___ learners who explore by touch."],
        ["sentinel","A lone ___ stood guard at the castle gate all night."],
        ["sentinel","The meerkat acts as a ___, watching for hawks while the others feed."],
        ["assuage","A cup of tea helped ___ her nerves before the exam."],
        ["assuage","Nothing could ___ his guilt about the broken vase."],
        ["jeopardy","The flood put the whole harvest in ___."],
        ["jeopardy","Skipping practice may put your spot on the team in ___."],
        ["jocular","His ___ remarks kept the long car ride fun."],
        ["jocular","The ___ host had the audience laughing within a minute."],
        ["procrastinate","If you ___ on the project, you will be up all night before it is due."],
        ["procrastinate","I tend to ___ by cleaning my desk instead of studying."],
        ["prodigy","At six, the piano ___ was already performing with orchestras."],
        ["prodigy","The chess ___ beat adult champions before she turned ten."],
        ["profuse","She offered ___ apologies for arriving an hour late."],
        ["profuse","The ___ bleeding was stopped with a tight bandage."],
        ["irate","The ___ customer demanded to see the manager."],
        ["irate","An ___ neighbor pounded on the door about the loud music."],
        ["malevolent","The ___ witch in the story cursed the entire kingdom."],
        ["malevolent","His ___ smile made it clear he wished us harm."],
        ["zealot","The ___ refused to listen to any opinion but his own."],
        ["zealot","A fitness ___, she runs even in blizzards and scolds anyone who skips a workout."],
        ["circumference","The ___ of the Earth is about 25,000 miles."],
        ["circumference","Wrap the string around the ball to measure its ___."],
        ["circuitous","We took a ___ route home, winding through every back street."],
        ["circuitous","Her ___ answer never quite reached the point."],
        ["orbit","The moon completes one ___ around Earth about every 27 days."],
        ["orbit","Satellites ___ the planet at great speed."],
        ["cavernous","The ___ warehouse echoed with every footstep."],
        ["cavernous","The empty stadium felt ___ without the crowd."],
        ["excavate","Archaeologists began to ___ the buried city."],
        ["excavate","The workers had to ___ a deep pit for the foundation."],
        ["feign","The opossum will ___ death to fool a predator."],
        ["feign","He tried to ___ surprise, though he had known about the party for days."],
        ["rotund","The ___ snowman had a belly as wide as a barrel."],
        ["rotund","A ___ little robin hopped across the lawn."]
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
        id: 'spelling/book-b',
        subject: 'Vocabulary', icon: '📖', title: 'Vocabulary from Classical Roots — Book B',
        page: 'spelling/classical-roots/book-b.html',
        color: '#c2410c',
        reminder: 'Prefixes change the direction of a root: VERT (turn) gives avert (turn away), introvert (turn inward) and subvert (turn from below).',
        note: 'Every answer is a word from this book. Look for the Greek or Latin root inside a word to work out its meaning.',
        practice: gens,
        assignment: [['def-to-word', 4], ['word-to-def', 4], ['part-of-speech', 3], ['fill-first-letter', 2], ['true-false', 2],
            ['fill-clue', 6], ['write-the-word', 5], ['context', 8], ['roots', 6],
            ['odd-one-out', 3], ['context-write', 4], ['write', 3]],
    });
})();
