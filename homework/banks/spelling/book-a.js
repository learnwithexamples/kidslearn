/* Homework: Vocabulary from Classical Roots — Book A — spelling/classical-roots/book-a.html
   Every word of the book: meaning ↔ word, the example sentence with the word removed,
   part of speech, new context sentences, the Greek and Latin roots, odd-one-out sets
   and writing your own sentence. */
(function () {
    'use strict';

    // Every word of the book: [lesson, word, part of speech, definition, example sentence, form of the word used in the example]
    const WORDS = [
        [1,"bilateral","adjective","involving or affecting two sides equally","The two countries signed a bilateral trade agreement.","bilateral"],
        [1,"bipartisan","adjective","supported by or consisting of members of two political parties","The bill passed with bipartisan support in Congress.","bipartisan"],
        [1,"bisect","verb","to cut or divide into two equal parts","The river bisects the town from north to south.","bisects"],
        [1,"duplex","noun/adjective","a building divided into two separate residences; having two parts","They rented the upper unit of a duplex near downtown.","duplex"],
        [1,"duplicate","noun/verb","an exact copy; to make an exact copy of","Please duplicate this report and hand it to each committee member.","duplicate"],
        [1,"monarch","noun","a sovereign ruler such as a king or queen","The monarch addressed the nation on the eve of the holiday.","monarch"],
        [1,"monogram","noun","a design combining two or more letters (often initials)","Her luggage was embroidered with a gold monogram.","monogram"],
        [1,"monolith","noun","a large single upright block of stone; something massive and uniform","The ancient monolith stood alone on the hilltop for thousands of years.","monolith"],
        [1,"monologue","noun","a long speech by one person","The actor delivered a powerful monologue in the final act.","monologue"],
        [1,"monopoly","noun","exclusive control of a commodity or service by one entity","The company held a monopoly on local telephone service for decades.","monopoly"],
        [1,"unanimous","adjective","fully in agreement; with no dissenting opinion","The jury reached a unanimous verdict after only two hours.","unanimous"],
        [1,"unilateral","adjective","performed by or affecting only one side","The president made a unilateral decision without consulting Congress.","unilateral"],
        [2,"bicentennial","noun/adjective","a 200th anniversary or its celebration","The city held a grand parade for its bicentennial celebration.","bicentennial"],
        [2,"centenary","noun/adjective","a 100th anniversary","The university marked its centenary with a series of lectures.","centenary"],
        [2,"centigrade","adjective/noun","relating to a temperature scale with 100 degrees between the freezing and boiling points of water","Water boils at 100 degrees centigrade.","centigrade"],
        [2,"decathlon","noun","an athletic contest consisting of ten events","He trained for years before competing in the Olympic decathlon.","decathlon"],
        [2,"decimate","verb","to destroy a large part of; to kill a large portion of","The plague decimated the population of the medieval city.","decimated"],
        [2,"quadrant","noun","one of four equal sections of a plane divided by two perpendicular lines","The treasure was buried in the northeastern quadrant of the map.","quadrant"],
        [2,"quartet","noun","a group of four people or things especially musicians","The string quartet performed Beethoven in the park.","quartet"],
        [2,"quatrain","noun","a stanza or poem of four lines","The poet ended each section with a rhyming quatrain.","quatrain"],
        [2,"trilogy","noun","a series of three related works (novels, films, etc.)","She read the entire fantasy trilogy over the summer.","trilogy"],
        [2,"trisect","verb","to divide into three equal parts","The architect trisected the lot to create three equal building plots.","trisected"],
        [2,"triumvirate","noun","a group of three people sharing authority or power","The company was managed by a triumvirate of co-founders.","triumvirate"],
        [3,"catholic","adjective","broad in scope; universal; wide-ranging","Her reading was catholic: she enjoyed poetry, history, and science equally.","catholic"],
        [3,"cloister","noun/verb","a covered walkway in a monastery; to shut away from the world","The monks walked quietly through the cloister at dawn.","cloister"],
        [3,"holocaust","noun","destruction or slaughter on a mass scale","The documentary showed the horrors of the Holocaust in stark detail.","Holocaust"],
        [3,"omnipotent","adjective","having unlimited power","In many religions God is described as omnipotent.","omnipotent"],
        [3,"omnipresent","adjective","present everywhere at the same time","In the age of smartphones social media is omnipresent.","omnipresent"],
        [3,"omnivorous","adjective","eating both plants and animals; taking in everything","Humans are omnivorous and can thrive on a wide range of foods.","omnivorous"],
        [3,"panacea","noun","a solution or remedy for all difficulties or diseases","Many people mistakenly view money as a panacea for all problems.","panacea"],
        [3,"pandemonium","noun","wild and noisy disorder; chaos","Pandemonium erupted in the stadium when the home team scored.","Pandemonium"],
        [3,"preclude","verb","to prevent from happening; to make impossible","A sprained ankle precluded him from running in the race.","precluded"],
        [3,"recluse","noun","a person who lives alone and avoids other people","After retiring she became a recluse and rarely left her house.","recluse"],
        [3,"totalitarian","adjective","relating to a system of government requiring total subservience to the state","The totalitarian regime censored all newspapers and broadcasts.","totalitarian"],
        [3,"conclusion","noun","the end or finish of an event or process; a judgment or decision reached after consideration","After reviewing all the evidence, the jury reached a conclusion.","conclusion"],
        [4,"annihilate","verb","to destroy utterly; to obliterate","The massive storm threatened to annihilate the small coastal village.","annihilate"],
        [4,"aperture","noun","an opening, hole, or gap; the opening in a camera lens","The photographer adjusted the aperture to let in more light.","aperture"],
        [4,"inception","noun","the beginning or establishment of an institution or activity","The company has grown steadily since its inception in 2005.","inception"],
        [4,"incipient","adjective","in an initial stage; beginning to happen or develop","The doctor noticed incipient signs of the disease early in the examination.","incipient"],
        [4,"negate","verb","to deny the truth of; to make ineffective","New evidence negated the prosecution's main argument.","negated"],
        [4,"nihilism","noun","the rejection of all religious and moral principles; belief that life is meaningless","His philosophy slides dangerously close to nihilism.","nihilism"],
        [4,"overt","adjective","done openly; not secret","His contempt for the rule was overt and impossible to ignore.","overt"],
        [4,"renegade","noun/adjective","a person who deserts and betrays a group; rebellious","The renegade soldier refused to follow orders and went his own way.","renegade"],
        [4,"vacuous","adjective","having or showing a lack of thought or intelligence; empty","The interviewer found her answers vacuous and rehearsed.","vacuous"],
        [4,"vanity","noun","excessive pride in one's appearance or achievements; futility","She spent hours before the mirror consumed by vanity.","vanity"],
        [4,"vaunt","verb/noun","to boast about or praise excessively","He was quick to vaunt his accomplishments at every opportunity.","vaunt"],
        [4,"vacuum","noun","a space entirely devoid of matter","The scientist created a vacuum in the chamber to conduct the experiment.","vacuum"],
        [4,"evacuate","verb","to remove people from a dangerous place to a safe place","The residents were evacuated from the area due to the approaching hurricane.","evacuated"],
        [4,"overture","noun","an introduction to something more substantial","The orchestra played an overture before the main performance.","overture"],
        [5,"attenuate","verb","to reduce in force, effect, or value; to weaken","The medication helped attenuate the worst symptoms of the illness.","attenuate"],
        [5,"expletive","noun","a swear word or exclamation","He muttered an expletive under his breath when he stubbed his toe.","expletive"],
        [5,"implement","verb/noun","to put a plan into effect; a tool or instrument","The school will implement the new policy starting next semester.","implement"],
        [5,"microbe","noun","a microorganism especially a bacterium causing disease","Scientists identified the microbe responsible for the outbreak.","microbe"],
        [5,"microcosm","noun","a community or situation regarded as encapsulating the larger world","The diverse classroom was a microcosm of the city itself.","microcosm"],
        [5,"minuscule","adjective","extremely small; tiny","He wrote in minuscule letters in the margin of the book.","minuscule"],
        [5,"minutia","noun","small or trivial details (plural: minutiae)","She had a talent for remembering the minutia of every conversation.","minutia"],
        [5,"replete","adjective","filled or well supplied with something; sated","The library is replete with rare manuscripts from the medieval period.","replete"],
        [5,"satiate","verb","to satisfy a desire or appetite fully","After the long hike a warm meal satiated their hunger completely.","satiated"],
        [5,"tenuous","adjective","very weak or slight; thin and fragile","The connection between the two events is tenuous at best.","tenuous"],
        [5,"comply","verb","to act in accordance with a wish or command","The employees were asked to comply with the new company policies.","comply"],
        [5,"satisfaction","noun","the fulfillment of one's wishes, expectations, or needs","She felt a sense of satisfaction after completing the project.","satisfaction"],
        [5,"replenish","verb","to fill up again or restore to a former level","The store needs to replenish its stock of fresh produce.","replenish"],
        [5,"accomplish","verb","to achieve or complete successfully","She was able to accomplish all her goals for the year.","accomplish"],
        [5,"diminish","verb","to make or become less","The company's profits began to diminish after the economic downturn.","diminish"],
        [6,"copious","adjective","abundant in supply; plentiful","She took copious notes during the three-hour lecture.","copious"],
        [6,"macrocosm","noun","the whole of a complex structure contrasted with a small representative element","Scientists study ecosystems as macrocosms of individual species interactions.","macrocosms"],
        [6,"magnanimous","adjective","generous or forgiving especially toward a rival","The magnanimous champion congratulated her opponent warmly.","magnanimous"],
        [6,"magnate","noun","a wealthy and influential person in business or industry","The oil magnate donated millions to the city's art museum.","magnate"],
        [6,"magnitude","noun","the great size or extent of something; importance","Scientists measured the magnitude of the earthquake at 7.2.","magnitude"],
        [6,"megalomania","noun","obsession with the exercise of power; delusions of grandeur","The dictator's megalomania led him to build increasingly extravagant monuments.","megalomania"],
        [6,"polygamy","noun","the practice of having more than one spouse at a time","Polygamy is illegal in most countries.","Polygamy"],
        [6,"polygon","noun","a closed plane figure with three or more straight sides","A hexagon is a polygon with six sides.","polygon"],
        [6,"antebellum","adjective","occurring or existing before a particular war especially the American Civil War","The plantation was a fine example of antebellum architecture.","antebellum"],
        [7,"antecedent","noun/adjective","a thing or event that came before; a preceding cause","Her difficult childhood was an antecedent to her later struggles.","antecedent"],
        [7,"anterior","adjective","nearer the front; occurring before in time","The anterior lobe of the brain controls motor functions.","anterior"],
        [7,"avant-garde","noun/adjective","new and experimental ideas or methods in art or culture","The gallery featured daring avant-garde sculptures made from recycled materials.","avant-garde"],
        [7,"precept","noun","a general rule intended to regulate behavior or thought","The school's main precept was: treat others as you wish to be treated.","precept"],
        [7,"predestination","noun","the doctrine that all events are determined in advance by God or fate","He believed strongly in predestination and saw no point in resisting fate.","predestination"],
        [7,"preempt","verb","to take action to prevent another from acting first","The network preempted the scheduled program with a breaking-news broadcast.","preempted"],
        [7,"premonition","noun","a strong feeling that something is about to happen","She had an unsettling premonition that something was wrong.","premonition"],
        [7,"preposterous","adjective","contrary to reason; absurd","It seemed preposterous to suggest the earth was flat.","preposterous"],
        [7,"pretentious","adjective","attempting to impress by affecting greater importance than is actually possessed","His pretentious manner at dinner parties annoyed everyone around him.","pretentious"],
        [7,"vanguard","noun","a group of people leading the way in new developments; the foremost part","The company positioned itself in the vanguard of renewable energy technology.","vanguard"],
        [8,"posterior","adjective/noun","situated at the back; the buttocks","The posterior section of the brain is involved in visual processing.","posterior"],
        [8,"posthumous","adjective","occurring after the death of the originator","Her posthumous novel was published two years after she died.","posthumous"],
        [8,"premier","adjective/noun","first in importance or order; a head of government","The premier addressed the nation following the devastating earthquake.","premier"],
        [8,"primate","noun","a mammal of the order including apes, monkeys, and humans","The chimpanzee is a primate that shares 98% of its DNA with humans.","primate"],
        [8,"prime","adjective/noun","of first importance or quality; the most productive period","She was in the prime of her career when the opportunity arose.","prime"],
        [8,"primeval","adjective","of or resembling the earliest period of time; ancient","The explorers ventured into a primeval forest untouched by modern civilization.","primeval"],
        [8,"primordial","adjective","existing from the beginning of time; primeval","Scientists theorize that life began in a primordial soup of organic chemicals.","primordial"],
        [8,"prima donna","noun","a very temperamental person with an inflated view of their own talent or importance","The lead singer was a true prima donna, demanding special treatment backstage.","prima donna"],
        [8,"primitive","adjective","relating to, denoting, or preserving the character of an early stage in the evolutionary or historical development of something","The primitive tools were made of stone and wood.","primitive"],
        [8,"primary","adjective","of chief importance; principal","The primary goal of the project is to improve community health.","primary"],
        [8,"posterity","noun","all future generations of people","She planted the oak trees for posterity, knowing only her grandchildren would see them grown.","posterity"],
        [8,"postpone","verb","to delay or defer something","The meeting was postponed due to unforeseen circumstances.","postponed"],
        [8,"postmortem","noun","an examination of a body after death to determine the cause of death","The doctor conducted a postmortem to understand the cause of the sudden death.","postmortem"],
        [8,"postbellum","adjective","occurring or existing after a war, especially the American Civil War","The postbellum period saw significant social and economic changes.","postbellum"],
        [9,"artifact","noun","a human-made object of historical or cultural interest","Archaeologists discovered a bronze artifact buried beneath the temple.","artifact"],
        [9,"artifice","noun","clever or cunning devices used to trick others; trickery","The magician's whole act depended on artifice and misdirection.","artifice"],
        [9,"artisan","noun","a worker skilled in a particular craft","The market was lined with stalls run by local artisans selling handmade goods.","artisans"],
        [9,"artless","adjective","without cunning; sincere and natural; lacking skill","Her artless charm made everyone feel immediately at ease.","artless"],
        [9,"depict","verb","to show or represent by a drawing, painting, or other art form","The mural depicts scenes from the town's founding in the 18th century.","depicts"],
        [9,"incantation","noun","a series of words spoken as a magic spell","The wizard murmured an incantation over the bubbling cauldron.","incantation"],
        [9,"ode","noun","a lyric poem typically addressing a subject with praise","Keats wrote a famous ode to a Grecian urn.","ode"],
        [9,"parody","noun/verb","an imitation of a work for comic effect; to imitate for comic effect","The comedian's parody of the president brought the audience to tears.","parody"],
        [9,"pictograph","noun","a pictorial symbol representing a word or phrase","The ancient cave walls were covered with pictographs of animals and hunters.","pictographs"],
        [9,"recant","verb","to publicly withdraw a statement or belief","Under pressure he recanted his testimony before the court.","recanted"],
        [9,"rhapsody","noun","an ecstatic expression of feeling; an enthusiastic piece of music","She went into a rhapsody about the beauty of the Italian coast.","rhapsody"],
        [10,"accrue","verb","to accumulate over time; to come to one as a gain or advantage","Interest will accrue in your savings account each month.","accrue"],
        [10,"beneficence","noun","the quality of being kind and doing good","The philanthropist's beneficence transformed the impoverished neighborhood.","beneficence"],
        [10,"context","noun","the circumstances that form the setting for an event or statement","You must understand the historical context to interpret the speech correctly.","context"],
        [10,"crescendo","noun","the loudest or highest point of a gradual increase; a peak","The orchestra built to a thrilling crescendo in the final movement.","crescendo"],
        [10,"efficacious","adjective","successful in producing a desired result; effective","The new drug proved highly efficacious in clinical trials.","efficacious"],
        [10,"excrescence","noun","an abnormal or disfiguring outgrowth; something unsightly","The wart on his hand was an unsightly excrescence he wished removed.","excrescence"],
        [10,"facile","adjective","easily achieved but lacking depth; overly simplistic","The critic dismissed the essay as a facile treatment of a complex issue.","facile"],
        [10,"facsimile","noun","an exact copy or reproduction","The museum displayed a facsimile of the original Declaration of Independence.","facsimile"],
        [10,"mollify","verb","to appease the anger or anxiety of someone","The manager tried to mollify the upset customer with a refund.","mollify"],
        [10,"pretext","noun","a reason given to justify an action that conceals the real reason","He used the meeting as a pretext to avoid going to the party.","pretext"],
        [10,"taction","noun","the sense or act of touch","The neurologist tested the patient's taction along the arm.","taction"],
        [11,"aberration","noun","a departure from what is normal or expected","The scientist dismissed the strange result as a statistical aberration.","aberration"],
        [11,"ambience","noun","the character and atmosphere of a place","The restaurant's warm lighting created a cozy ambience.","ambience"],
        [11,"episode","noun","an event that is distinct from others; an installment of a series","That summer trip was an unforgettable episode in her childhood.","episode"],
        [11,"erratic","adjective","not even or regular in pattern; unpredictable","His erratic behavior worried his family and friends.","erratic"],
        [11,"exodus","noun","a mass departure of people","The drought triggered an exodus of families from the rural villages.","exodus"],
        [11,"obituary","noun","a notice of a death especially in a newspaper","She read the obituary of her former teacher and felt a deep sadness.","obituary"],
        [11,"transgress","verb","to go beyond the limits set by a rule or law; to sin","Anyone who transgresses the code of conduct will face consequences.","transgresses"],
        [11,"transient","adjective/noun","lasting only for a short time; a person who stays somewhere briefly","Many transient workers moved on before the end of the harvest season.","transient"],
        [11,"transitive","adjective","(of a verb) requiring a direct object to complete its meaning","In the sentence She kicked the ball the verb kicked is transitive.","transitive"],
        [11,"transitory","adjective","not permanent; tending to pass away","Fame is transitory; integrity lasts a lifetime.","transitory"],
        [11,"translucent","adjective","allowing light to pass through but not fully transparent","The translucent curtains softened the morning sunlight.","translucent"],
        [12,"advent","noun","the arrival of a notable person, thing, or event","The advent of the internet changed communication forever.","advent"],
        [12,"circumvent","verb","to find a way around an obstacle or rule","He attempted to circumvent the regulation by using a loophole.","circumvent"],
        [12,"convene","verb","to come together for a meeting; to call people together","The committee agreed to convene at noon on Monday.","convene"],
        [12,"deviate","verb","to depart from an established course or expected behavior","She rarely deviated from her morning routine.","deviated"],
        [12,"devious","adjective","showing a willingness to act deceptively; winding","The devious salesman hid the contract's most important clause in fine print.","devious"],
        [12,"impervious","adjective","not allowing fluid to pass through; unable to be affected","He seemed impervious to criticism no matter how constructive it was.","impervious"],
        [12,"intervene","verb","to come between two parties in a dispute; to take action to change a situation","The teacher intervened before the argument turned into a fight.","intervened"],
        [12,"itinerant","adjective/noun","traveling from place to place for work","The itinerant musician played in a different town every night.","itinerant"],
        [12,"itinerary","noun","a planned route or journey; a detailed travel plan","She printed her itinerary and sorted the hotel reservations by date.","itinerary"],
        [12,"telepathy","noun","the supposed transmission of thoughts or feelings between minds without physical contact","Twins sometimes claim to experience telepathy with each other.","telepathy"],
        [12,"venturesome","adjective","willing to take risks or embark on difficult journeys","The venturesome explorer set out to discover uncharted territories.","venturesome"],
        [12,"invention","noun","the action of creating something new, typically a device or machine","The invention of the telephone revolutionized communication.","invention"],
        [12,"convenient","adjective","suitable for one's needs; making life easier or more comfortable","The hotel is conveniently located near the airport.","conveniently"],
        [12,"previous","adjective","existing or occurring before in time or order","She referred to the previous chapter for context.","previous"],
        [12,"adventure","noun","an unusual and exciting, typically hazardous, experience or activity","They went on an adventure through the Amazon rainforest.","adventure"],
        [13,"abject","adjective","experienced to the maximum degree; completely without pride or dignity","The refugees lived in abject poverty on the outskirts of the city.","abject"],
        [13,"accelerate","verb","to increase in speed; to cause to happen sooner","The car accelerated rapidly as it merged onto the highway.","accelerated"],
        [13,"celerity","noun","swiftness of movement; speed","The messenger delivered the news with remarkable celerity.","celerity"],
        [13,"concur","verb","to agree; to happen at the same time","The two professors concurred that the new study was groundbreaking.","concurred"],
        [13,"conglomeration","noun","a number of different things grouped together; a large corporation","The valley contained a conglomeration of small industries and workshops.","conglomeration"],
        [13,"conjecture","noun/verb","an opinion formed without proof; to guess","Without more data his conclusion was pure conjecture.","conjecture"],
        [13,"discourse","noun/verb","written or spoken communication; to speak or write at length","Polite discourse is the foundation of a healthy democracy.","discourse"],
        [13,"incur","verb","to become subject to something unpleasant as a result of one's actions","He did not want to incur any more debt before finding a new job.","incur"],
        [13,"interjection","noun","an exclamation expressing emotion; a word or phrase inserted into a sentence","He let out an interjection of surprise when the phone rang at midnight.","interjection"],
        [13,"precursor","noun","a person or thing that comes before another of the same kind","The Model T was the precursor to all modern automobiles.","precursor"],
        [13,"succor","noun/verb","assistance and support in times of hardship and distress; to give help","The relief organization brought succor to victims of the hurricane.","succor"],
        [14,"assail","verb","to attack vigorously; to criticize strongly","The candidate was assailed by opponents from both sides of the debate.","assailed"],
        [14,"avail","noun/verb","use or benefit; to be of use or advantage","She searched everywhere to no avail - the key was simply gone.","avail"],
        [14,"convalesce","verb","to recover gradually after illness","He spent two weeks at a seaside cottage to convalesce after surgery.","convalesce"],
        [14,"desultory","adjective","lacking a plan or purpose; disconnected","The student's desultory study habits led to poor performance on the exam.","desultory"],
        [14,"evolve","verb","to develop gradually from a simple to a more complex form","The company's mission evolved significantly after the market shifted.","evolved"],
        [14,"exult","verb","to feel or show jubilant elation","The crowd exulted when the final goal was scored in overtime.","exulted"],
        [14,"prevalent","adjective","widespread in a particular area at a particular time","Flu is most prevalent during the winter months.","prevalent"],
        [14,"resilient","adjective","able to recover quickly from difficulties; flexible","The resilient community rebuilt its homes within a year after the flood.","resilient"],
        [14,"salient","adjective","most noticeable or important; prominent","She highlighted the salient points of the report for the board.","salient"],
        [14,"valor","noun","great courage in the face of danger","The firefighter received a medal for valor after rescuing three children.","valor"],
        [14,"voluble","adjective","talking fluently and at length","The voluble tour guide spoke nonstop for two hours without catching her breath.","voluble"],
        [15,"apiary","noun","a place where bees are kept; a collection of beehives","The farmer tended a thriving apiary at the edge of his orchard.","apiary"],
        [15,"aviary","noun","a large enclosure for keeping birds","The zoo's aviary housed over two hundred species of tropical birds.","aviary"],
        [15,"bovine","adjective/noun","relating to cattle; slow or dull in manner","The bovine animals grazed lazily in the afternoon heat.","bovine"],
        [15,"canine","adjective/noun","relating to dogs; a dog; a pointed tooth","The detective relied on his canine partner to track the suspect.","canine"],
        [15,"caper","noun/verb","a playful leap or jump; a dubious activity; to skip about","The lambs capered in the field on the first warm day of spring.","capered"],
        [15,"caprice","noun","a sudden and unaccountable change of mood or behavior; a whim","On a caprice she booked a flight to Paris for the weekend.","caprice"],
        [15,"capricious","adjective","given to sudden changes of mood; unpredictable","The capricious weather ruined their plans for an outdoor wedding.","capricious"],
        [15,"equestrian","adjective/noun","relating to horse riding; a person on horseback","The equestrian event was the highlight of the summer games.","equestrian"],
        [15,"equine","adjective","relating to horses","The veterinarian specialized in equine medicine.","equine"],
        [15,"equitation","noun","the art and practice of horse riding","She studied equitation for years before entering her first competition.","equitation"],
        [16,"leonine","adjective","resembling or characteristic of a lion","The king had a leonine mane of silver hair and commanded every room.","leonine"],
        [16,"lionize","verb","to treat someone as a celebrity or hero","After writing the bestselling novel she was lionized by the literary world.","lionized"],
        [16,"piscine","adjective","relating to fish","The aquarium's piscine exhibits attracted thousands of visitors each year.","piscine"],
        [16,"porcine","adjective","relating to pigs; resembling a pig","The farmer improved living conditions for the porcine livestock.","porcine"],
        [16,"serpentine","adjective","winding like a snake; complex and cunning","The serpentine road wound through the mountain pass for miles.","serpentine"],
        [16,"simian","adjective/noun","relating to or resembling an ape or monkey","Researchers studied simian behavior to understand early human ancestors.","simian"],
        [16,"ursine","adjective","relating to or resembling bears","The park ranger warned hikers about ursine activity near the campsite.","ursine"],
        [16,"zoology","noun","the branch of biology dealing with the animal kingdom","She majored in zoology and hoped to work at a wildlife research center.","zoology"]
    ];
    // Roots: [root, origin, meaning, words of the book built on it]
    const ROOTS = [
        ["MONOS","Greek","one",["monologue","monarch","monogram","monopoly","monolith"]],
        ["UNUS","Latin","one",["unanimous","unilateral"]],
        ["DUO / BI","Latin","two",["duplex","duplicate","bilateral","bipartisan","bisect"]],
        ["TRI / TRES","Greek and Latin","three",["trilogy","trisect","triumvirate"]],
        ["QUATUOR / QUARTUS","Latin","four, fourth",["quadrant","quartet","quatrain"]],
        ["DECEM","Latin","ten",["decimate","decathlon"]],
        ["CENTUM","Latin","hundred",["bicentennial","centenary","centigrade"]],
        ["PAN","Greek","all",["panacea","pandemonium"]],
        ["OMNIS","Latin","all",["omnipotent","omnipresent","omnivorous"]],
        ["HOLO","Greek","whole",["catholic","holocaust"]],
        ["CLAUDERE / CLUS","Latin","close, shut",["cloister","preclude","recluse","conclusion"]],
        ["NIHIL","Latin","nothing",["annihilate","nihilism"]],
        ["NEGARE","Latin","deny",["negate","renegade"]],
        ["VANUS / VACUUS","Latin","empty",["vacuous","vanity","vaunt","vacuum","evacuate"]],
        ["APERIRE","Latin","open",["aperture","overt","overture"]],
        ["TENUIS","Latin","thin, stretched",["attenuate","tenuous"]],
        ["PLERE","Latin","fill",["expletive","implement","replete","comply","replenish","accomplish"]],
        ["MICRO","Greek","small",["microbe","microcosm"]],
        ["MINUS","Latin","small, less",["minuscule","minutia","diminish"]],
        ["SATIS","Latin","enough",["satiate","satisfaction"]],
        ["MAGNUS","Latin","great",["magnanimous","magnate","magnitude"]],
        ["MACRO / MEGA","Greek","large, great",["macrocosm","megalomania"]],
        ["POLY","Greek","many",["polygamy","polygon"]],
        ["ANTE","Latin","before",["antebellum","antecedent","anterior"]],
        ["PRE","Latin","before",["precept","predestination","preempt","premonition","preposterous","pretentious","previous"]],
        ["AVANT","French","before",["avant-garde","vanguard"]],
        ["PRIMUS","Latin","first",["premier","primate","prime","primeval","primordial","prima donna","primitive","primary"]],
        ["POST","Latin","after",["posterior","posterity","posthumous","postpone","postmortem","postbellum"]],
        ["ARS / ART","Latin","art, skill",["artifact","artifice","artisan","artless"]],
        ["CANTARE","Latin","sing",["incantation","recant"]],
        ["PICT","Latin","paint",["depict","pictograph"]],
        ["ODE","Greek","song",["ode","parody","rhapsody"]],
        ["CRESC","Latin","grow",["accrue","crescendo","excrescence"]],
        ["FAC / FIC","Latin","make, do",["efficacious","facile","facsimile","beneficence"]],
        ["TEXT","Latin","weave",["context","pretext"]],
        ["ERR","Latin","wander",["aberration","erratic"]],
        ["TRANS","Latin","across",["transgress","transient","transitive","transitory","translucent"]],
        ["VEN / VENT","Latin","come",["advent","circumvent","convene","intervene","venturesome","invention","convenient","adventure"]],
        ["VIA","Latin","road, way",["deviate","devious","impervious","previous"]],
        ["IT / ITINER","Latin","go, journey",["itinerant","itinerary"]],
        ["JECT","Latin","throw",["abject","conjecture","interjection"]],
        ["CELER","Latin","speed",["accelerate","celerity"]],
        ["CURR / CURS","Latin","run",["concur","incur","precursor","discourse","succor"]],
        ["SAL / SIL / SULT","Latin","leap",["assail","salient","resilient","exult","desultory"]],
        ["VAL","Latin","strong, worth",["avail","convalesce","prevalent","valor"]],
        ["VOL / VOLV","Latin","roll, turn",["evolve","voluble"]],
        ["API","Latin","bee",["apiary"]],
        ["AVI","Latin","bird",["aviary"]],
        ["BOV","Latin","ox, cow",["bovine"]],
        ["CAN","Latin","dog",["canine"]],
        ["CAPR","Latin","goat",["caper","caprice","capricious"]],
        ["EQU","Latin","horse",["equestrian","equine","equitation"]],
        ["LEO","Latin","lion",["leonine","lionize"]],
        ["PISC","Latin","fish",["piscine"]],
        ["PORC","Latin","pig",["porcine"]],
        ["SERP","Latin","snake",["serpentine"]],
        ["SIMI","Latin","ape",["simian"]],
        ["URS","Latin","bear",["ursine"]],
        ["ZOO","Greek","animal",["zoology"]]
    ];
    // New context sentences (___ marks the word): [word, sentence]
    const CLOZE = [
        ["monologue","The actor held the stage alone for ten minutes with a moving ___."],
        ["monologue","Instead of a conversation, dinner became Uncle Ray's ___ about fishing."],
        ["monarch","The ___ waved to the crowd from the palace balcony."],
        ["monarch","In 1600, England's ___ was Queen Elizabeth I."],
        ["monopoly","For years one company held a ___ on all the town's ice deliveries."],
        ["monopoly","When a single business has a ___, customers have no other choice."],
        ["monolith","A single ___ of gray stone rose from the flat desert floor."],
        ["monolith","The ancient ___ was carved from one enormous block of granite."],
        ["unanimous","All twelve jurors agreed, so the verdict was ___."],
        ["unanimous","The vote to extend recess was ___; every hand went up."],
        ["unilateral","The captain made a ___ decision without asking the team."],
        ["unilateral","One country's ___ action angered its allies, who had not been consulted."],
        ["duplicate","Please ___ this form so each parent has a copy."],
        ["duplicate","The spare key is an exact ___ of the original."],
        ["bisect","Fold the square along the diagonal to ___ it into two triangles."],
        ["bisect","The highway will ___ the farm, leaving half on each side."],
        ["bilateral","The two neighbors reached a ___ agreement about the fence."],
        ["bilateral","A ___ treaty involves exactly two nations."],
        ["trilogy","The author's ___ tells one story across three books."],
        ["trilogy","The third film completed the ___."],
        ["quartet","A string ___ of two violins, a viola and a cello played at the wedding."],
        ["quartet","The four singers formed a ___ for the talent show."],
        ["quadrant","The map was divided into four sections, and the park was in the northeast ___."],
        ["quadrant","Each ___ of the pie chart shows one season's sales."],
        ["decathlon","The ___ tests athletes in ten different track and field events."],
        ["decathlon","After two days and ten events, she won the ___."],
        ["decimate","The disease could ___ the herd, leaving few cattle alive."],
        ["decimate","A late frost threatened to ___ the orchard's crop."],
        ["omnivorous","Bears are ___, eating berries, roots, fish and insects."],
        ["omnivorous","An ___ animal eats both plants and meat."],
        ["omnipotent","In the myth, the ___ god could do anything he wished."],
        ["omnipotent","No ruler is truly ___; even kings face limits."],
        ["panacea","Exercise is healthy, but it is not a ___ for every illness."],
        ["panacea","The salesman claimed his tonic was a ___ that cured all ills."],
        ["pandemonium","When the final buzzer sounded, ___ broke out in the gym."],
        ["pandemonium","A loose goat in the cafeteria caused complete ___."],
        ["recluse","The ___ lived alone in a cabin and rarely spoke to anyone."],
        ["recluse","After the scandal, the actor became a ___ and avoided all cameras."],
        ["preclude","A broken leg will ___ him from playing this season."],
        ["preclude","Heavy fog may ___ any flights from taking off today."],
        ["annihilate","The giant wave threatened to ___ the entire village."],
        ["annihilate","The champion did not just win; she seemed to ___ every opponent."],
        ["negate","One careless error could ___ a year of careful work."],
        ["negate","Adding \"not\" to a sentence will ___ its meaning."],
        ["vacuous","His ___ stare showed he had not heard a word of the lesson."],
        ["vacuous","The speech was ___, full of big words but empty of ideas."],
        ["vanity","Out of ___, he checked his reflection in every window."],
        ["vanity","Her ___ kept her in front of the mirror for an hour."],
        ["overt","The ___ cheating, done in plain view of the referee, earned a red card."],
        ["overt","There was no ___ sign of anger, but his silence said plenty."],
        ["aperture","Light enters the camera through a small ___ in the lens."],
        ["aperture","A narrow ___ in the cave wall let in a thin beam of sunlight."],
        ["tenuous","The ___ rope bridge swayed with every step."],
        ["tenuous","His ___ connection to the family was through a cousin he had never met."],
        ["minuscule","A ___ speck of dust on the lens ruined the photo."],
        ["minuscule","The ___ print on the medicine bottle needed a magnifying glass."],
        ["replete","The buffet table was ___ with cakes, pies and tarts."],
        ["replete","Her essay was ___ with vivid examples."],
        ["satiate","A giant bowl of pasta will ___ even the hungriest runner."],
        ["satiate","Nothing could ___ his curiosity about the stars."],
        ["microbe","A single ___ is far too small to see with the naked eye."],
        ["microbe","Washing your hands removes many a harmful ___."],
        ["magnitude","The ___ of the earthquake was 7.1 on the scale."],
        ["magnitude","Nobody understood the ___ of the problem until the bills arrived."],
        ["magnanimous","The ___ champion praised the player she had just defeated."],
        ["magnanimous","It was ___ of him to forgive the friend who had insulted him."],
        ["polygon","A hexagon is a ___ with six sides."],
        ["polygon","Any closed shape made of straight sides is a ___."],
        ["copious","She took ___ notes, filling three notebooks in one week."],
        ["copious","___ amounts of snow buried the cars overnight."],
        ["antecedent","In the sentence \"Maria lost her hat,\" the ___ of \"her\" is \"Maria.\""],
        ["antecedent","The bicycle was the ___ of the motorcycle."],
        ["premonition","She had a ___ that something would go wrong on the trip."],
        ["premonition","A strange ___ made him check the stove before leaving."],
        ["preposterous","The idea that cows can fly is ___."],
        ["preposterous","It is ___ to expect a puppy to sit still for an hour."],
        ["pretentious","The ___ critic used ten long words where one short one would do."],
        ["pretentious","Calling his garden shed a \"studio\" seemed a little ___."],
        ["vanguard","The young scientists were in the ___ of research on clean energy."],
        ["vanguard","The ___ of the army reached the river first."],
        ["primeval","The ___ forest had stood untouched since before humans arrived."],
        ["primeval","Fossils tell us about ___ seas full of strange creatures."],
        ["posthumous","The soldier received a ___ medal, awarded after his death."],
        ["posthumous","The poet's ___ collection was published a year after she died."],
        ["posterity","We buried a time capsule for ___ to open in a hundred years."],
        ["posterity","The photos were saved for ___, so our grandchildren could see them."],
        ["artifact","The museum displayed an ancient ___ dug up from the ruins."],
        ["artifact","A clay pot from 2000 B.C. is a precious ___."],
        ["artisan","The ___ shaped the bowl on her potter's wheel."],
        ["artisan","Each chair was hand-carved by a skilled ___."],
        ["parody","The comedy show did a ___ of the famous news program."],
        ["parody","Her song was a funny ___ of the national anthem."],
        ["recant","Under pressure, the witness refused to ___ his story."],
        ["recant","The scientist would not ___ his theory, even when mocked."],
        ["crescendo","The drums built to a thunderous ___ at the end of the song."],
        ["crescendo","The cheering rose to a ___ as the runner crossed the line."],
        ["facsimile","The museum sells a ___ of the old map, printed to look exactly like the original."],
        ["facsimile","The fake painting was a near-perfect ___ of the real one."],
        ["context","Read the whole paragraph; the word's meaning depends on its ___."],
        ["context","Taken out of ___, the quote sounds much ruder than it was."],
        ["mollify","A warm bottle of milk will ___ the crying baby."],
        ["mollify","The manager offered a free dessert to ___ the angry customer."],
        ["erratic","The ___ driver sped up, slowed down and swerved across lanes."],
        ["erratic","Her ___ sleep schedule left her tired all day."],
        ["transient","The ___ workers moved on when the harvest ended."],
        ["transient","A rainbow is ___, fading within minutes."],
        ["translucent","The ___ curtain let in soft light but hid the view."],
        ["translucent","Frosted glass is ___: light passes through, but shapes are blurry."],
        ["exodus","When the final bell rang, there was an ___ of students toward the buses."],
        ["exodus","The drought caused an ___ of farmers from the valley."],
        ["circumvent","The driver took back roads to ___ the traffic jam."],
        ["circumvent","You cannot ___ the rules just by pretending not to know them."],
        ["convene","The judges will ___ at noon to pick the winner."],
        ["convene","The council will ___ for an emergency meeting tonight."],
        ["deviate","Do not ___ from the recipe the first time you bake it."],
        ["deviate","The hikers chose to ___ from the trail and soon got lost."],
        ["devious","The ___ fox tricked the crow into dropping the cheese."],
        ["devious","His ___ plan involved a fake note and a hidden camera."],
        ["impervious","The raincoat is ___ to water."],
        ["impervious","She seemed ___ to criticism and kept smiling."],
        ["itinerary","Our ___ lists a museum on Monday and the beach on Tuesday."],
        ["itinerary","The travel agent emailed the ___ with every flight time."],
        ["itinerant","The ___ peddler traveled from village to village selling pots."],
        ["itinerant","An ___ preacher visited a different town each Sunday."],
        ["accelerate","The car will ___ quickly once the light turns green."],
        ["accelerate","Warm weather can ___ the melting of the glacier."],
        ["concur","I ___ with your opinion; the blue paint looks best."],
        ["concur","The three doctors ___ that the patient needs surgery."],
        ["conjecture","Without any evidence, her guess about the thief was only ___."],
        ["conjecture","Scientists can only ___ about what the dinosaur sounded like."],
        ["precursor","The abacus was a ___ of the modern calculator."],
        ["precursor","Dark clouds are often the ___ of a storm."],
        ["interjection","\"Wow!\" is an ___ that shows surprise."],
        ["interjection","Her sudden ___ of \"Stop!\" halted the whole class."],
        ["resilient","The ___ town rebuilt itself after the flood."],
        ["resilient","Rubber is ___; it springs back after being squeezed."],
        ["valor","The firefighter was honored for her ___ in the rescue."],
        ["valor","Medals for ___ are given to soldiers who show great courage in battle."],
        ["prevalent","Colds are more ___ in winter than in summer."],
        ["prevalent","Smartphones have become ___ among teenagers."],
        ["evolve","Over millions of years, whales began to ___ from land animals."],
        ["evolve","The small club will ___ into a national organization."],
        ["apiary","The beekeeper checked the hives in her ___ every morning."],
        ["apiary","Honey from the ___ is sold at the farmers' market."],
        ["aviary","Parrots and finches flew freely inside the zoo's ___."],
        ["aviary","The ___ is a giant cage where birds can fly."],
        ["canine","The dog's sharp ___ teeth are made for tearing meat."],
        ["canine","Wolves and foxes belong to the ___ family."],
        ["capricious","The ___ weather changed from sun to sleet in an hour."],
        ["capricious","Our ___ cat loves you one minute and ignores you the next."],
        ["equestrian","The ___ event featured horses jumping over fences."],
        ["equestrian","As an ___, she spends every afternoon in the saddle."],
        ["bovine","The ___ herd grazed quietly in the pasture."],
        ["bovine","Cows and oxen are ___ animals."],
        ["serpentine","The ___ road twisted and turned up the mountain."],
        ["serpentine","A ___ line of people wound around the block for tickets."],
        ["zoology","In ___ class we studied the life cycle of frogs."],
        ["zoology","She majored in ___ because she loves animals."]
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
        id: 'spelling/book-a',
        subject: 'Vocabulary', icon: '📖', title: 'Vocabulary from Classical Roots — Book A',
        page: 'spelling/classical-roots/book-a.html',
        color: '#c2410c',
        reminder: 'Number roots: MONO/UNI one, BI/DU two, TRI three, QUADR four, DEC ten, CENT hundred. PAN and OMNI mean all; PRE and ANTE mean before; POST means after.',
        note: 'Every answer is a word from this book. Look for the Greek or Latin root inside a word to work out its meaning.',
        practice: gens,
        assignment: [['def-to-word', 4], ['word-to-def', 4], ['part-of-speech', 3], ['fill-first-letter', 2], ['true-false', 2],
            ['fill-clue', 6], ['write-the-word', 5], ['context', 8], ['roots', 6],
            ['odd-one-out', 3], ['context-write', 4], ['write', 3]],
    });
})();
