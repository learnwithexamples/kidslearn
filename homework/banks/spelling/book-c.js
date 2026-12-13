/* Homework: Vocabulary from Classical Roots — Book C — spelling/classical-roots/book-c.html
   Every word of the book: meaning ↔ word, the example sentence with the word removed,
   part of speech, new context sentences, the Greek and Latin roots, odd-one-out sets
   and writing your own sentence. */
(function () {
    'use strict';

    // Every word of the book: [lesson, word, part of speech, definition, example sentence, form of the word used in the example]
    const WORDS = [
        [1,"anthropology","noun","the study of human societies, cultures, and origins","Anthropology helped her understand the customs of ancient civilizations.","Anthropology"],
        [1,"autocrat","noun","a ruler who has absolute power","The autocrat ruled the country without any regard for its citizens' rights.","autocrat"],
        [1,"automaton","noun","a moving mechanical device that resembles a human; a person who acts mechanically","The workers on the assembly line moved like automatons, repeating the same motions endlessly.","automatons"],
        [1,"autonomy","noun","the right or condition of self-government; personal independence","The teenager yearned for more autonomy and less supervision from her parents.","autonomy"],
        [1,"autopsy","noun","an examination of a body after death to determine the cause of death","The medical examiner performed an autopsy to establish the exact cause of death.","autopsy"],
        [1,"egoism","noun","the habit of valuing everything only in relation to one's personal interest; self-centeredness","His egoism prevented him from ever truly listening to those around him.","egoism"],
        [1,"feminism","noun","the advocacy of women's rights and equality with men","The history class covered the key figures in the early feminism movement.","feminism"],
        [1,"feminist","noun/adjective","a person who advocates for women's rights and equality","She became a passionate feminist after studying the history of women's suffrage.","feminist"],
        [1,"gynecology","noun","the branch of medicine dealing with the health of the female reproductive system","She chose to specialize in gynecology after completing her medical degree.","gynecology"],
        [1,"homicide","noun","the killing of one person by another","The detective was assigned to investigate the homicide that occurred near the waterfront.","homicide"],
        [1,"humane","adjective","having compassion and benevolence toward people or animals","The organization's mission was to promote humane treatment of all living creatures.","humane"],
        [1,"humanism","noun","a philosophy that emphasizes human reason, dignity, and potential","Renaissance humanism shifted intellectual focus from divine authority to human capability.","humanism"],
        [1,"humanities","noun","academic subjects such as literature, philosophy, art, and history","She majored in the humanities because she loved studying literature, art, and history.","humanities"],
        [1,"misanthrope","noun","a person who dislikes and distrusts other people in general","The misanthrope rarely left his house and avoided all social interaction.","misanthrope"],
        [1,"virile","adjective","having strength and vigor; strongly masculine","The novel's hero was portrayed as virile, courageous, and resourceful.","virile"],
        [1,"biography","noun","a written account of someone's life","She wrote a biography of Abraham Lincoln.","biography"],
        [2,"congenital","adjective","present from birth; innate","The child was born with a congenital heart defect that required surgery.","congenital"],
        [2,"engender","verb","to cause or give rise to a feeling or situation","The mayor's speech was meant to engender trust between citizens and police.","engender"],
        [2,"genealogy","noun","the study of family origins and history; a line of descent","He spent years tracing his genealogy and discovered relatives on three continents.","genealogy"],
        [2,"genesis","noun","the origin or beginning of something","The documentary traced the genesis of jazz back to New Orleans in the early 1900s.","genesis"],
        [2,"genocide","noun","the deliberate killing of a large group based on ethnicity or nationality","The international tribunal was established to prosecute those responsible for genocide.","genocide"],
        [2,"genre","noun","a category of artistic composition characterized by a particular style or subject matter","Mystery is her favorite literary genre because she loves solving puzzles.","genre"],
        [2,"genteel","adjective","polite and refined in manner; characteristic of the upper class","The genteel hostess greeted every guest with practiced elegance.","genteel"],
        [2,"gentile","noun/adjective","a person who is not Jewish; relating to non-Jewish people","The ancient text described customs observed by both Jewish people and gentiles.","gentiles"],
        [2,"gentry","noun","people of good social position just below the nobility; the upper class","The local gentry attended the annual ball held at the manor house.","gentry"],
        [2,"heterogeneous","adjective","diverse in character or content; made up of different kinds","The class was a heterogeneous group of students from many different backgrounds.","heterogeneous"],
        [2,"homogeneous","adjective","of the same kind; uniform in structure or composition","The neighborhood had once been a homogeneous community but had grown more diverse over time.","homogeneous"],
        [2,"indigenous","adjective","originating or occurring naturally in a particular place; native","The museum featured artifacts from indigenous peoples who had lived in the region for thousands of years.","indigenous"],
        [2,"ingenious","adjective","clever, original, and inventive","The engineer devised an ingenious solution to the drainage problem.","ingenious"],
        [2,"progenitor","noun","a person or thing from which others descend or originate; an ancestor","Historians consider Darwin the progenitor of modern evolutionary theory.","progenitor"],
        [2,"progeny","noun","a person's offspring or descendants","The wealthy patriarch divided his estate equally among his progeny.","progeny"],
        [3,"avuncular","adjective","relating to an uncle; kind and friendly toward younger people","The avuncular professor always had time to offer advice to struggling students.","avuncular"],
        [3,"bigamy","noun","the offense of marrying someone while already married to another person","He was charged with bigamy after it was discovered he had two wives in different cities.","bigamy"],
        [3,"familial","adjective","relating to or characteristic of a family","The reunion centered on familial bonds that years of distance had not weakened.","familial"],
        [3,"fraternal","adjective","relating to brothers; brotherly in nature","The two soldiers shared a fraternal bond forged through years of service together.","fraternal"],
        [3,"fraternize","verb","to associate or form a friendship with others especially when this is discouraged","The opposing players were seen fraternizing on the field after the game.","fraternizing"],
        [3,"matriarchy","noun","a system of society or government ruled by women","Some anthropologists have described ancient Minoan society as a matriarchy.","matriarchy"],
        [3,"matriculate","verb","to be enrolled at a college or university","She was the first in her family to matriculate at a four-year university.","matriculate"],
        [3,"matrix","noun","an environment in which something develops; a rectangular array of numbers","The city's transportation grid formed the matrix on which the whole economy depended.","matrix"],
        [3,"monogamy","noun","the practice of being married to only one person at a time","Most Western legal systems are built around the expectation of monogamy.","monogamy"],
        [3,"patriarch","noun","a man who rules a family or group; a founder or father figure","The elderly patriarch presided over every family gathering with quiet authority.","patriarch"],
        [3,"patrimony","noun","property or cultural legacy inherited from one's father or ancestors","The old estate had been part of the family's patrimony for two centuries.","patrimony"],
        [3,"patronage","noun","the support given by a patron to an artist or institution; regular business given to a shop","The museum depended heavily on the patronage of wealthy local donors.","patronage"],
        [3,"patronize","verb","to treat in a condescending way; to be a regular customer of","She refused to patronize any store that treated its workers poorly.","patronize"],
        [3,"patronymic","noun/adjective","a name derived from one's father's name; relating to such a name","In many cultures a patronymic surname links children directly to their fathers.","patronymic"],
        [3,"uxorious","adjective","excessively fond of or submissive to one's wife","His uxorious behavior earned teasing from friends who joked he never made a decision without consulting her.","uxorious"],
        [4,"entity","noun","a thing with distinct and independent existence","The corporation was recognized as a legal entity separate from its owners.","entity"],
        [4,"essence","noun","the intrinsic nature of something; the most important quality","Simplicity is the essence of good design.","essence"],
        [4,"euthanasia","noun","the painless killing of a patient suffering from an incurable illness","The ethics of euthanasia continues to be debated by medical professionals and lawmakers.","euthanasia"],
        [4,"innate","adjective","inborn; existing from birth; natural","She had an innate talent for music that no formal training could fully explain.","innate"],
        [4,"moribund","adjective","at the point of death; in terminal decline","The once-thriving newspaper industry appeared moribund in the digital age.","moribund"],
        [4,"mortify","verb","to cause someone to feel deeply embarrassed or ashamed","He was mortified when he tripped and fell in front of the entire school.","mortified"],
        [4,"naive","adjective","showing a lack of experience or wisdom; innocent and unsuspecting","It was naive of her to trust a stranger with her personal information.","naive"],
        [4,"nascent","adjective","just coming into existence; beginning to develop","The nascent technology company had only five employees and one product.","nascent"],
        [4,"nonentity","noun","a person or thing of no importance","Before his breakthrough role the actor had been a complete nonentity in Hollywood.","nonentity"],
        [4,"orthopedics","noun","the branch of medicine dealing with the correction of bone and muscle deformities","After the accident she was referred to an orthopedics specialist for her broken wrist.","orthopedics"],
        [4,"pedagogue","noun","a teacher especially one who is overly formal or strict","The old pedagogue demanded perfect grammar in every written assignment.","pedagogue"],
        [4,"pedant","noun","a person excessively concerned with rules and minor details","The pedant corrected every grammatical slip in casual conversation much to everyone's annoyance.","pedant"],
        [4,"postmortem","noun/adjective","an examination performed after death; an analysis done after an event is over","The team held a postmortem review to understand why the project had failed.","postmortem"],
        [4,"puerile","adjective","childishly silly and immature","His puerile jokes were met with eye rolls from the adults in the room.","puerile"],
        [4,"renaissance","noun","a revival or renewed interest especially in culture, art, and learning","The city experienced a cultural renaissance after the new arts district opened.","renaissance"],
        [5,"acrophobia","noun","an extreme or irrational fear of heights","His acrophobia made it impossible for him to climb even a short ladder.","acrophobia"],
        [5,"amicable","adjective","having a friendly and pleasant manner; showing goodwill","After months of dispute the neighbors reached an amicable agreement.","amicable"],
        [5,"amity","noun","a friendly relationship between people or countries","The treaty was signed in a spirit of international amity.","amity"],
        [5,"appease","verb","to relieve or satisfy a demand by making concessions; to soothe","She brought cookies to the meeting hoping to appease her irritated colleagues.","appease"],
        [5,"bibliophile","noun","a person who collects or has a great love of books","The bibliophile's home was packed from floor to ceiling with carefully organized volumes.","bibliophile"],
        [5,"enamored","adjective","filled with love and admiration for someone or something","He was completely enamored of the coastal town and vowed to return every summer.","enamored"],
        [5,"hydrophobia","noun","extreme fear of water; a symptom of rabies","The infected animal displayed hydrophobia and refused to drink despite its thirst.","hydrophobia"],
        [5,"inimical","adjective","tending to obstruct or harm; hostile","Sitting for twelve hours a day is inimical to good health.","inimical"],
        [5,"odious","adjective","extremely unpleasant; offensive or repulsive","The odious smell from the landfill drifted across the entire neighborhood.","odious"],
        [5,"pacific","adjective","peaceful in character or intent; tending to avoid conflict","She had a pacific personality and always sought compromise over confrontation.","pacific"],
        [5,"pacify","verb","to bring peace or calm to a situation or person","The parents tried to pacify the crying child with a favorite toy.","pacify"],
        [5,"philanthropy","noun","the desire to promote the well-being of others especially through charitable donations","His philanthropy funded hospitals and schools across three continents.","philanthropy"],
        [5,"phobia","noun","an extreme or irrational fear of or aversion to something","She developed a phobia of flying after a turbulent flight as a child.","phobia"],
        [5,"xenophobia","noun","a deep dislike or fear of foreigners or strangers","The speech was criticized for encouraging xenophobia rather than tolerance.","xenophobia"],
        [6,"antipathy","noun","a deep-seated feeling of aversion or dislike","She felt a strong antipathy toward dishonesty in any form.","antipathy"],
        [6,"apathy","noun","lack of interest, enthusiasm, or concern","Voter apathy reached an all-time high as turnout dropped below thirty percent.","apathy"],
        [6,"complacent","adjective","showing smug or uncritical satisfaction with oneself; not sufficiently alert to danger","The team became complacent after an early lead and nearly lost the game.","complacent"],
        [6,"covet","verb","to yearn to possess something belonging to another","He tried not to covet his neighbor's brand-new sports car.","covet"],
        [6,"cupidity","noun","greed for money or possessions","The manager's cupidity led him to embezzle funds from the company over several years.","cupidity"],
        [6,"dysentery","noun","an intestinal infection causing severe diarrhea","Contaminated water supplies led to an outbreak of dysentery in the refugee camp.","dysentery"],
        [6,"dyslexia","noun","a learning difficulty that primarily affects reading and spelling","With proper support children with dyslexia can develop strong reading skills.","dyslexia"],
        [6,"empathy","noun","the ability to understand and share the feelings of another","Good counselors must be capable of empathy as well as sound advice.","empathy"],
        [6,"implacable","adjective","unable to be appeased; relentlessly harsh","The implacable critic found fault with every performance regardless of its quality.","implacable"],
        [6,"misogamy","noun","a dislike or hatred of marriage","His lifelong misogamy meant he preferred the freedom of living alone.","misogamy"],
        [6,"misogyny","noun","dislike or prejudice against women","The organization worked to expose and combat misogyny in the workplace.","misogyny"],
        [6,"pathological","adjective","relating to or caused by disease; compulsive","His pathological need to control every situation made teamwork nearly impossible.","pathological"],
        [6,"pathos","noun","a quality that evokes pity, sadness, or sympathy","The final scene of the film was full of pathos that left the audience in tears.","pathos"],
        [6,"placate","verb","to make someone less angry; to appease","The manager tried to placate the upset client with a full refund.","placate"],
        [6,"placid","adjective","not easily upset or excited; calm and peaceful","The placid surface of the lake reflected the mountains perfectly.","placid"],
        [7,"ablution","noun","the act of washing oneself; a ceremonial washing","Morning ablutions were part of his strict daily routine.","ablutions"],
        [7,"deluge","noun/verb","a severe flood or heavy rainfall; to overwhelm with a great quantity","The city was deluged with calls after the emergency announcement.","deluged"],
        [7,"divest","verb","to deprive someone of power or possessions; to sell off a business interest","The court ordered the company to divest its holdings in the foreign subsidiary.","divest"],
        [7,"domain","noun","an area of knowledge or activity; a territory controlled by a ruler","Quantum physics is not within the domain of everyday experience.","domain"],
        [7,"domestic","adjective","relating to the home; not foreign","She preferred domestic travel to the stress of international airports.","domestic"],
        [7,"domicile","noun","a place of permanent residence; a person's home","The legal documents listed the countryside estate as his official domicile.","domicile"],
        [7,"domineer","verb","to assert authority over others in an arrogant way","She refused to let her older brother domineer over her decisions.","domineer"],
        [7,"dominion","noun","sovereignty or control; a territory under a ruler's power","The ancient empire extended its dominion across most of the known world.","dominion"],
        [7,"dormant","adjective","temporarily inactive; in a state of rest or sleep","The volcano had been dormant for centuries before suddenly showing signs of activity.","dormant"],
        [7,"investiture","noun","the formal ceremony of investing a person with an office, rank, or honor","The investiture ceremony celebrated the prince's elevation to his new title.","investiture"],
        [7,"somnambulate","verb","to walk and carry out actions while asleep; to sleepwalk","His roommate was alarmed to discover him somnambulating through the halls at midnight.","somnambulating"],
        [7,"somnolent","adjective","sleepy; inducing drowsiness","The somnolent hum of the air conditioner made it hard to stay awake during the lecture.","somnolent"],
        [7,"travesty","noun","a false or distorted representation of something; a mockery","The rushed trial was described as a travesty of justice by human rights observers.","travesty"],
        [7,"vested","adjective","having a personal stake in or fixed rights to something","She had a vested interest in the outcome because her savings were tied to the company.","vested"],
        [7,"vestment","noun","a robe or garment worn by clergy during a church service","The priest adjusted his vestment before leading the congregation in prayer.","vestment"],
        [8,"allude","verb","to make an indirect reference to something","Without naming names the speaker alluded to recent scandals in the department.","alluded"],
        [8,"carnivorous","adjective","feeding on other animals; flesh-eating","Lions and tigers are carnivorous animals that hunt prey in the wild.","carnivorous"],
        [8,"collusion","noun","secret cooperation for an illegal or deceitful purpose","The investigation uncovered evidence of collusion between the contractors and city officials.","collusion"],
        [8,"concoct","verb","to create or devise by combining ingredients or ideas","She concocted a plausible excuse for arriving late to the meeting.","concocted"],
        [8,"cuisine","noun","a style of cooking associated with a particular country or culture","The restaurant offered authentic French cuisine prepared by a classically trained chef.","cuisine"],
        [8,"delusion","noun","a belief held despite evidence to the contrary","His delusion that he was being followed made everyday life extremely difficult.","delusion"],
        [8,"herbivorous","adjective","feeding on plants","Cows, deer, and rabbits are herbivorous animals that graze on grass and vegetation.","herbivorous"],
        [8,"imbibe","verb","to drink especially alcoholic drinks; to absorb ideas","She loved to imbibe the atmosphere of old libraries filled with leather-bound books.","imbibe"],
        [8,"mellifluous","adjective","sweet or musical in sound; pleasingly smooth","The singer's mellifluous voice filled the concert hall with ease.","mellifluous"],
        [8,"potable","adjective","safe to drink","The hikers carried purification tablets to make stream water potable.","potable"],
        [8,"potion","noun","a liquid with healing or magical powers; a medicinal drink","The folk tale described a love potion that could make any two people fall in love.","potion"],
        [8,"precocious","adjective","having developed certain abilities at an earlier age than usual","The precocious child was reading chapter books before her fourth birthday.","precocious"],
        [8,"saline","adjective/noun","containing salt; a salt solution used in medical treatment","The nurse administered a saline solution through the patient's IV drip.","saline"],
        [8,"voracious","adjective","wanting or devouring great quantities; very eager","He was a voracious reader who finished three novels every week.","voracious"],
        [9,"affront","noun/verb","an action or remark that causes offense; to offend publicly","He took her dismissive comment as a personal affront to his professionalism.","affront"],
        [9,"capitalist","noun/adjective","a person who uses wealth to invest in trade; relating to capitalism","As a capitalist he believed that free markets drove innovation and prosperity.","capitalist"],
        [9,"capitulation","noun","the act of surrendering or giving in to demands","The capitulation of the fortress ended three months of siege.","capitulation"],
        [9,"cerebral","adjective","relating to the brain; intellectual rather than emotional","Chess is considered a cerebral game that requires careful strategic thinking.","cerebral"],
        [9,"cerebration","noun","the working of the brain; thinking","After hours of intense cerebration he finally solved the mathematical puzzle.","cerebration"],
        [9,"confront","verb","to face up to and deal with a problem; to challenge someone directly","She knew she had to confront her fear of public speaking if she wanted to advance.","confront"],
        [9,"decapitate","verb","to cut off the head of; to behead","History's most notorious tyrants used decapitation as a public punishment.","decapitation"],
        [9,"deface","verb","to mar the surface or appearance of something; to vandalize","Vandals defaced the public mural with graffiti overnight.","defaced"],
        [9,"efface","verb","to erase or obliterate; to make oneself inconspicuous","Time had effaced the carved inscription on the ancient stone tablet.","effaced"],
        [9,"effrontery","noun","rude and shameless boldness","The student had the effrontery to demand extra credit after skipping most of the classes.","effrontery"],
        [9,"facade","noun","the front of a building; an outward appearance that hides the true nature","The cheerful facade he presented at work masked his deep personal struggles.","facade"],
        [9,"facet","noun","one side of a cut gem; a particular aspect of something","Every facet of the negotiation had to be carefully considered before signing.","facet"],
        [9,"precipice","noun","a very steep rock face or cliff; a dangerous situation","The hikers stood at the edge of the precipice and looked down into the valley.","precipice"],
        [9,"precipitate","verb/adjective","to cause to happen suddenly; done without due deliberation; rash","His precipitate decision to resign without another job lined up shocked his colleagues.","precipitate"],
        [9,"recapitulation","noun","a summary or repetition of the main points of something","The final chapter served as a recapitulation of all the book's major themes.","recapitulation"],
        [10,"disgorge","verb","to discharge or pour out violently; to eject from the throat","The factory pipe disgorged waste into the river for decades before the violation was discovered.","disgorged"],
        [10,"gargantuan","adjective","enormous; gigantic","The gargantuan cruise ship dwarfed every other vessel in the harbor.","gargantuan"],
        [10,"gargoyle","noun","a grotesque carved stone figure used as a rainwater spout on buildings","Students sketched the gargoyle perched high on the cathedral's stone facade.","gargoyle"],
        [10,"gorge","noun/verb","a narrow valley with steep rocky walls; to eat greedily","After the long hike he sat down and gorged himself on sandwiches and fruit.","gorged"],
        [10,"indentation","noun","a notch or recess in a surface; a deep inward curve","The first paragraph begins with an indentation of five spaces.","indentation"],
        [10,"indenture","noun/verb","a formal legal agreement binding one party to work for another; to bind by such contract","The apprentice signed an indenture binding him to the blacksmith for seven years.","indenture"],
        [10,"inexorable","adjective","impossible to stop or prevent; relentless","The inexorable rise of sea levels threatens low-lying coastal cities around the world.","inexorable"],
        [10,"oracle","noun","a priest or shrine through which a deity gives advice; a wise and authoritative person","The oracle at Delphi was consulted by rulers from across the ancient world.","oracle"],
        [10,"oration","noun","a formal speech given on a ceremonial occasion","The graduation oration moved many in the audience to tears.","oration"],
        [10,"orifice","noun","an opening especially a natural one in the body","The doctor examined each orifice carefully during the routine physical examination.","orifice"],
        [10,"orthodontist","noun","a dentist who specializes in correcting irregularities of the teeth","The orthodontist recommended braces to correct the misalignment of her teeth.","orthodontist"],
        [10,"osculate","verb","to kiss; in mathematics to touch at a single point without crossing","The two curves osculate at exactly one point on the graph.","osculate"],
        [10,"regurgitate","verb","to bring swallowed food back up; to repeat information without understanding it","Students who merely regurgitate facts without analysis rarely earn top marks.","regurgitate"],
        [10,"supercilious","adjective","behaving as though one is superior to others; condescending","His supercilious smirk irritated everyone who worked with him.","supercilious"],
        [10,"trident","noun","a three-pronged spear","In Roman mythology Neptune carried a trident as a symbol of his power over the sea.","trident"],
        [11,"accolade","noun","an award or expression of praise; a ceremony of knighthood","The film received every major accolade including Best Picture at the awards ceremony.","accolade"],
        [11,"accord","noun/verb","agreement; to give or grant","The two nations signed an accord to end the conflict and establish trade relations.","accord"],
        [11,"carnage","noun","the killing of a large number of people; great slaughter","The battlefield was a scene of carnage that shocked even the most experienced soldiers.","carnage"],
        [11,"carrion","noun","the decaying flesh of dead animals","Vultures circle overhead drawn by the smell of carrion on the desert floor.","carrion"],
        [11,"concordance","noun","agreement; an alphabetical index of the main words in a text","The scholars used a biblical concordance to locate every passage containing the word 'mercy'.","concordance"],
        [11,"cordial","adjective/noun","warm and friendly; a sweet fruit-flavored drink","The cordial welcome extended to every new employee made the office feel like a community.","cordial"],
        [11,"corporal","adjective","relating to the human body; of or for a non-commissioned military officer","Corporal punishment in schools has been banned in many countries.","Corporal"],
        [11,"corporeal","adjective","having a physical material form; relating to the body","The ghost story raised questions about whether a corporeal form was needed to experience pain.","corporeal"],
        [11,"corps","noun","a body of people engaged in a particular activity; a military unit","She joined the Peace Corps after graduating and served in West Africa for two years.","Corps"],
        [11,"corpulent","adjective","excessively overweight; fat","The corpulent figure in the old portrait suggested a life of great wealth and indulgence.","corpulent"],
        [11,"corpus","noun","a collection of written texts; the main body of something","The linguist analyzed a large corpus of historical documents to study language change.","corpus"],
        [11,"decolletage","noun","a low neckline on a woman's dress; a woman's neck and chest revealed by this","The formal gown featured an elegant decolletage that was sophisticated and understated.","decolletage"],
        [11,"incarnate","adjective/verb","embodied in human form; to embody in flesh","Many fans considered him the spirit of rock and roll incarnate.","incarnate"],
        [11,"ossify","verb","to turn to bone; to become rigid and unable to change","Bureaucracies tend to ossify over time and resist any new ideas or methods.","ossify"],
        [12,"assiduous","adjective","showing great care and perseverance","The assiduous student reviewed her notes every night without fail.","assiduous"],
        [12,"consanguinity","noun","the quality of being descended from the same ancestor; close kinship","Marriage between close relatives is prohibited by laws against consanguinity in most societies.","consanguinity"],
        [12,"dermatology","noun","the branch of medicine dealing with skin disorders","After developing a rare rash she was referred to a specialist in dermatology.","dermatology"],
        [12,"dissident","noun/adjective","a person who opposes official policy; opposed to official policy","The dissident was imprisoned for publishing essays critical of the government.","dissident"],
        [12,"dorsal","adjective","relating to the upper side or back of an animal","A shark's dorsal fin cutting through the water is an unmistakable sight.","dorsal"],
        [12,"dossier","noun","a collection of documents about a particular person, event, or subject","The spy agency maintained a detailed dossier on every person of interest.","dossier"],
        [12,"endorse","verb","to declare public support for; to sign the back of a check","The popular athlete was paid handsomely to endorse the new sports drink.","endorse"],
        [12,"enervate","verb","to make someone feel drained of energy or vitality","The relentless summer heat enervated the entire team before practice even began.","enervated"],
        [12,"epidermis","noun","the outer layer of the skin; the outer layer of a plant","A sunburn damages the epidermis causing redness, peeling, and pain.","epidermis"],
        [12,"gastric","adjective","relating to the stomach","The patient complained of severe gastric pain after eating the spoiled food.","gastric"],
        [12,"gastronome","noun","a connoisseur of good food","As a dedicated gastronome he traveled to three cities just to sample the local specialties.","gastronome"],
        [12,"sanguine","adjective","optimistic especially in a difficult situation; blood-red in color","Despite the setbacks she remained sanguine about the project's ultimate success.","sanguine"],
        [12,"seance","noun","a meeting at which people attempt to communicate with the dead","The characters in the novel held a seance to contact the spirit of the old general.","seance"],
        [12,"sedentary","adjective","tending to spend much time seated; requiring little physical activity","A sedentary lifestyle combined with a poor diet increases the risk of heart disease.","sedentary"],
        [12,"supersede","verb","to take the place of something previously in authority or use","Digital streaming has largely superseded physical media like DVDs.","superseded"],
        [13,"ambidextrous","adjective","able to use both hands equally well","The ambidextrous tennis player could switch her racket between hands during long rallies.","ambidextrous"],
        [13,"deflect","verb","to cause something to change direction; to turn aside","The goalkeeper deflected the ball just over the crossbar with a brilliant save.","deflected"],
        [13,"dexterity","noun","skill and grace in physical movement especially with the hands","Surgeons must have extraordinary dexterity to perform delicate operations.","dexterity"],
        [13,"digital","adjective","relating to fingers; relating to data expressed as numerical digits","The digital revolution transformed how people communicate, work, and learn.","digital"],
        [13,"emancipate","verb","to set free from legal, social, or political restriction","The new law would emancipate every enslaved person in the territory.","emancipate"],
        [13,"genuflect","verb","to lower one knee briefly as a sign of reverence; to be servilely obedient","Parishioners genuflect before entering the pew as a sign of reverence.","genuflect"],
        [13,"inflection","noun","a change in the form of a word; a change in pitch or tone of voice","His voice carried an upward inflection at the end of every sentence.","inflection"],
        [13,"manacle","noun/verb","a metal band fastened around a prisoner's wrist; to restrain with manacles","The prisoner's wrists were bound in manacles during the courtroom hearing.","manacles"],
        [13,"mandate","noun/verb","an official order or authority; to give official authorization","The new law mandated that all public buildings install wheelchair ramps.","mandated"],
        [13,"manifest","adjective/verb","clear and obvious; to make clear or evident","Her frustration began to manifest itself in short, clipped answers to every question.","manifest"],
        [13,"manipulate","verb","to handle skillfully; to influence or manage in a clever way","He knew how to manipulate statistics to make his argument seem stronger than it was.","manipulate"],
        [13,"rapacious","adjective","aggressively greedy; disposed to seize by force","The rapacious developer bought up every piece of land in the neighborhood.","rapacious"],
        [13,"rapt","adjective","completely absorbed; entranced","The children sat in rapt attention as the storyteller described the dragon's lair.","rapt"],
        [13,"reflection","noun","the throwing back of light; serious thought; an image in a mirror","After the argument she spent the evening in quiet reflection on her own behavior.","reflection"],
        [13,"surreptitious","adjective","done secretly and without permission","He cast a surreptitious glance at his neighbor's exam paper.","surreptitious"],
        [14,"apprehend","verb","to arrest or seize; to grasp mentally; to anticipate with fear","Police apprehended the suspect within hours of the robbery.","apprehended"],
        [14,"complicity","noun","involvement in an illegal act or wrongdoing","Evidence of his complicity in the fraud scheme was found on his computer.","complicity"],
        [14,"comprise","verb","to consist of; to make up","The committee comprises twelve members from five different departments.","comprises"],
        [14,"duplicity","noun","deceitfulness; saying one thing while meaning or doing another","The duplicity of the double agent was revealed only after years of investigation.","duplicity"],
        [14,"entrepreneur","noun","a person who starts and runs a business taking on financial risk","The young entrepreneur launched her app with nothing more than a laptop and a good idea.","entrepreneur"],
        [14,"explicate","verb","to explain and analyze in detail","The professor took thirty minutes to explicate the dense passage from the medieval text.","explicate"],
        [14,"explicit","adjective","stated clearly and in detail; not implied or ambiguous","The contract included an explicit clause about prohibited uses of the intellectual property.","explicit"],
        [14,"exploit","noun/verb","a bold achievement; to make full use of; to take unfair advantage of","The company was accused of exploiting cheap foreign labor to maximize profits.","exploiting"],
        [14,"imply","verb","to suggest or indicate something indirectly","Her tone implied that she was disappointed even though she said nothing critical.","implied"],
        [14,"impregnable","adjective","unable to be captured; too strong to overcome","The castle's thick stone walls and deep moat made it virtually impregnable.","impregnable"],
        [14,"ploy","noun","a cunning plan or strategy intended to gain an advantage","Asking for a glass of water was just a ploy to delay bedtime.","ploy"],
        [14,"ply","verb/noun","to work steadily at a trade; to travel regularly over a route; a layer of material","The ferryboat plied the river between the two cities all day long.","plied"],
        [14,"reprehend","verb","to express sharp disapproval or criticism of","The editorial board strongly reprehended the senator's inflammatory remarks.","reprehended"],
        [14,"reprisal","noun","an act of retaliation","The bombing was feared to trigger a reprisal that could escalate into full-scale war.","reprisal"],
        [14,"supplicate","verb","to ask or beg for something earnestly and humbly","The villagers supplicated the king to reduce their tax burden after the failed harvest.","supplicated"],
        [15,"aggression","noun","hostile or violent behavior; forceful pursuit of aims","Random acts of aggression on the streets prompted increased police patrols.","aggression"],
        [15,"antipodes","noun","the opposite side of the Earth; a direct opposite","Australia and New Zealand are sometimes called the antipodes because of their position relative to Europe.","antipodes"],
        [15,"degradation","noun","the process of becoming worse; humiliation; decomposition","Soil degradation caused by overfarming threatens food production worldwide.","degradation"],
        [15,"digress","verb","to depart from the main subject in speech or writing","The professor tended to digress into personal anecdotes much to his students' amusement.","digress"],
        [15,"expedient","adjective/noun","convenient and practical though possibly improper; a means of achieving an end","Raising tuition was seen as politically expedient but educationally damaging.","expedient"],
        [15,"expedite","verb","to make an action happen sooner; to assist the progress of","Please expedite this order — the client needs it by Friday without fail.","expedite"],
        [15,"gradation","noun","a scale of successive changes; a change by degrees or stages","The artist achieved a beautiful gradation of color from deep blue to pale white.","gradation"],
        [15,"gradient","noun","a sloping surface; the rate of change of a variable quantity","The steep gradient of the road made cycling up the hill extremely difficult.","gradient"],
        [15,"impede","verb","to delay or prevent by obstructing","Fallen trees blocked the road and impeded the rescue vehicles for hours.","impeded"],
        [15,"pedigree","noun","the ancestry of a person or animal; a background of distinguished lineage","The show dog's impressive pedigree traced back to three national champions.","pedigree"],
        [15,"pedometer","noun","an instrument that counts the number of steps taken","She wore a pedometer to track her goal of ten thousand steps each day.","pedometer"],
        [15,"podiatry","noun","the branch of medicine dealing with disorders of the foot and lower leg","After months of foot pain she finally made an appointment with a podiatry specialist.","podiatry"],
        [15,"podium","noun","a small platform on which a speaker or conductor stands; an Olympic medal position","The gold medalist stepped up to the highest tier of the podium to receive her medal.","podium"],
        [15,"regress","verb/noun","to return to an earlier or less developed state","Under extreme stress some adults regress to childlike behavior.","regress"],
        [16,"ambulatory","adjective","relating to walking; able to walk","The patient was ambulatory within two days of the surgery.","ambulatory"],
        [16,"constituent","noun/adjective","a member of a constituency; a component or ingredient","Every elected official is accountable to his or her constituents.","constituents"],
        [16,"desist","verb","to stop or abstain from doing something","The lawyer sent a cease-and-desist letter ordering them to stop using the trademarked name.","desist"],
        [16,"destitute","adjective","extremely poor and lacking basic necessities","The earthquake left thousands of families destitute, without shelter or food.","destitute"],
        [16,"interstice","noun","a small gap or crack in a structure","Moss grew in every interstice between the old cobblestones of the courtyard.","interstice"],
        [16,"obstinate","adjective","stubbornly refusing to change one's opinion or course of action","The obstinate mule refused to move no matter how much the farmer coaxed it.","obstinate"],
        [16,"oust","verb","to drive out or remove from a position","The board voted to oust the CEO following the financial scandal.","oust"],
        [16,"preamble","noun","a preliminary statement especially the introduction to a formal document","The preamble to the Constitution explains the purpose and principles of the document.","preamble"],
        [16,"recalcitrant","adjective","having an obstinately uncooperative attitude toward authority","The recalcitrant student refused to follow classroom rules despite repeated warnings.","recalcitrant"],
        [16,"restitution","noun","the restoration of something lost or stolen; making amends","As part of his sentence he was ordered to pay restitution to all of his victims.","restitution"],
        [16,"restive","adjective","unable to keep still; restless or impatient","The long delay made the crowd increasingly restive and difficult to manage.","restive"],
        [16,"stance","noun","the way in which someone stands; a person's position or attitude on an issue","The candidate's stance on healthcare reform was the central issue of the debate.","stance"],
        [16,"static","adjective/noun","lacking movement or change; electrical interference causing noise","House prices remained static throughout the year despite rising demand.","static"],
        [16,"subsist","verb","to maintain or support oneself especially at a minimal level","The survivors had to subsist on berries and insects for three weeks before being rescued.","subsist"]
    ];
    // Roots: [root, origin, meaning, words of the book built on it]
    const ROOTS = [
        ["BIO","Greek","life",["biography"]],
        ["ANTHROP","Greek","human being",["anthropology","misanthrope","philanthropy"]],
        ["AUTO","Greek","self",["autocrat","automaton","autonomy","autopsy"]],
        ["FEMIN","Latin","woman",["feminism","feminist"]],
        ["GYN","Greek","woman",["gynecology","misogyny"]],
        ["HOMO / HUMAN","Latin","human being",["homicide","humane","humanism","humanities"]],
        ["VIR","Latin","man",["virile"]],
        ["GEN","Latin and Greek","birth, kind, race",["congenital","engender","genealogy","genesis","genocide","genre","genteel","gentile","gentry","indigenous","ingenious","progenitor","progeny"]],
        ["HETERO / HOMO","Greek","other / same",["heterogeneous","homogeneous"]],
        ["GAM","Greek","marriage",["bigamy","monogamy","misogamy"]],
        ["FRATER","Latin","brother",["fraternal","fraternize"]],
        ["MATER / MATRI","Latin","mother",["matriarchy","matriculate","matrix"]],
        ["PATER / PATRI","Latin","father",["patriarch","patrimony","patronage","patronize","patronymic"]],
        ["ESSE / ENT","Latin","be",["entity","essence","nonentity"]],
        ["NAT / NASC","Latin","be born",["innate","nascent","naive","renaissance"]],
        ["MORT","Latin","death",["moribund","mortify","postmortem"]],
        ["PED","Greek","child",["orthopedics","pedagogue","pedant"]],
        ["PHIL","Greek","love",["bibliophile","philanthropy"]],
        ["PHOB","Greek","fear",["acrophobia","hydrophobia","phobia","xenophobia"]],
        ["AM","Latin","love, friend",["amicable","amity","enamored","inimical"]],
        ["PAC","Latin","peace",["appease","pacific","pacify"]],
        ["PATH","Greek","feeling, suffering",["antipathy","apathy","empathy","pathological","pathos"]],
        ["PLAC","Latin","please, calm",["complacent","implacable","placate","placid"]],
        ["CUP","Latin","desire",["covet","cupidity"]],
        ["DYS","Greek","bad, difficult",["dysentery","dyslexia"]],
        ["MIS","Greek","hate",["misogamy","misogyny","misanthrope"]],
        ["LAV / LU","Latin","wash",["ablution","deluge"]],
        ["VEST","Latin","clothe",["divest","investiture","vested","vestment","travesty"]],
        ["DOM","Latin","house, master",["domain","domestic","domicile","domineer","dominion"]],
        ["DORM / SOMN","Latin","sleep",["dormant","somnambulate","somnolent"]],
        ["LUD / LUS","Latin","play",["allude","collusion","delusion"]],
        ["VOR","Latin","eat, devour",["carnivorous","herbivorous","voracious"]],
        ["COCT / CUIS","Latin","cook",["concoct","cuisine","precocious"]],
        ["BIB / POT","Latin","drink",["imbibe","potable","potion"]],
        ["SAL","Latin","salt",["saline"]],
        ["FRONT","Latin","forehead, front",["affront","confront","effrontery"]],
        ["CAPIT / CIPIT","Latin","head",["capitalist","capitulation","decapitate","precipice","precipitate","recapitulation"]],
        ["CEREBR","Latin","brain",["cerebral","cerebration"]],
        ["FAC","Latin","face",["deface","efface","facade","facet"]],
        ["GORG / GURG","Latin","throat",["disgorge","gorge","regurgitate"]],
        ["DENT / DONT","Latin and Greek","tooth",["indentation","indenture","orthodontist","trident"]],
        ["OR","Latin","mouth, speak",["inexorable","oracle","oration","orifice"]],
        ["CORD","Latin","heart",["accord","concordance","cordial"]],
        ["CARN","Latin","flesh",["carnage","carrion","incarnate","carnivorous"]],
        ["CORP","Latin","body",["corporal","corporeal","corps","corpulent","corpus"]],
        ["OSS","Latin","bone",["ossify"]],
        ["SED / SID / SESS","Latin","sit, settle",["assiduous","dissident","sedentary","supersede","seance"]],
        ["SANGU","Latin","blood",["consanguinity","sanguine"]],
        ["DERM","Greek","skin",["dermatology","epidermis"]],
        ["DORS","Latin","back",["dorsal","dossier","endorse"]],
        ["GASTR","Greek","stomach",["gastric","gastronome"]],
        ["DEXTER","Latin","right hand, skillful",["ambidextrous","dexterity"]],
        ["FLECT / FLEX","Latin","bend",["deflect","genuflect","inflection","reflection"]],
        ["MAN","Latin","hand",["emancipate","manacle","mandate","manifest","manipulate"]],
        ["RAP / RAPT","Latin","seize",["rapacious","rapt","surreptitious"]],
        ["PREHEND / PRIS","Latin","grasp, seize",["apprehend","comprise","entrepreneur","reprehend","reprisal","impregnable"]],
        ["PLIC / PLY","Latin","fold",["complicity","duplicity","explicate","explicit","exploit","imply","ploy","ply","supplicate"]],
        ["GRAD / GRESS","Latin","step, go",["aggression","degradation","digress","gradation","gradient","regress"]],
        ["PED (Latin)","Latin","foot",["expedient","expedite","impede","pedigree","pedometer"]],
        ["POD","Greek","foot",["antipodes","podiatry","podium"]],
        ["AMBUL","Latin","walk",["ambulatory","preamble"]],
        ["STA / STIT","Latin","stand, set",["constituent","desist","destitute","interstice","obstinate","restitution","stance","static","subsist"]]
    ];
    // New context sentences (___ marks the word): [word, sentence]
    const CLOZE = [
        ["anthropology","In ___, students study how human cultures differ around the world."],
        ["anthropology","Her ___ fieldwork took her to a village in the Andes."],
        ["autocrat","The ___ ruled alone, ignoring the advice of every minister."],
        ["autocrat","An ___ does not share power with a parliament."],
        ["autonomy","The province won ___ and now makes its own laws."],
        ["autonomy","Teenagers want more ___ over their schedules."],
        ["autopsy","The ___ showed that the man had died of a heart attack."],
        ["autopsy","A doctor performs an ___ to find the cause of death."],
        ["homicide","Detectives from the ___ unit investigated the suspicious death."],
        ["homicide","The jury had to decide whether the death was an accident or ___."],
        ["humane","The ___ shelter finds homes for abandoned pets."],
        ["humane","Treating prisoners in a ___ way is required by law."],
        ["misanthrope","The ___ built his house far from any neighbor and welcomed no visitors."],
        ["misanthrope","Only a ___ could dislike every single person at the party."],
        ["genealogy","Her ___ research traced the family back to a farm in Ireland."],
        ["genealogy","The ___ chart showed six generations of ancestors."],
        ["genre","Mystery is my favorite ___ of fiction."],
        ["genre","The band blends two musical ___s: jazz and hip-hop."],
        ["heterogeneous","The ___ class included students from twelve countries."],
        ["heterogeneous","A ___ mixture, like a salad, has parts you can see are different."],
        ["homogeneous","Milk is a ___ mixture; every drop is the same."],
        ["homogeneous","The ___ group of players all came from one small town."],
        ["indigenous","The kangaroo is ___ to Australia."],
        ["indigenous","The ___ people of the region had lived there for thousands of years before settlers arrived."],
        ["ingenious","Her ___ invention turns rainwater into drinking water."],
        ["ingenious","The ___ plan fooled even the clever detective."],
        ["progeny","The prize bull's ___ filled farms across the county."],
        ["progeny","The old oak's ___ sprouted all over the hillside."],
        ["fraternal","The ___ twins look nothing alike, unlike identical twins."],
        ["fraternal","A ___ bond formed among the soldiers who served together."],
        ["matriarchy","In a ___, the oldest woman leads the family."],
        ["matriarchy","Elephant herds are a ___ led by the eldest female."],
        ["patriarch","The ___ of the family sat at the head of the table and carved the turkey."],
        ["patriarch","As ___, Grandfather made every major decision for the clan."],
        ["patronize","We try to ___ the small bookshop instead of the big chain store."],
        ["patronize","Do not ___ me by explaining things I already understand."],
        ["innate","A bird's ability to sing is partly ___ and partly learned."],
        ["innate","Her ___ talent for drawing showed up before she could read."],
        ["naive","The ___ tourist paid triple the price for a plastic souvenir."],
        ["naive","It was ___ to think the puppy would not chew the shoes."],
        ["nascent","The ___ company had only three employees and one product."],
        ["nascent","A ___ friendship formed between the two new students."],
        ["moribund","The ___ factory had laid off nearly all its workers."],
        ["moribund","The town's ___ main street had more empty shops than open ones."],
        ["mortify","It would ___ me if my parents danced at the school party."],
        ["mortify","Tripping on stage in front of everyone was enough to ___ anyone."],
        ["pedagogue","The strict ___ drilled the students on grammar for hours."],
        ["pedagogue","A good ___ knows when to lecture and when to listen."],
        ["pedant","The ___ interrupted the story to correct one tiny date."],
        ["pedant","Only a ___ would care whether the comma goes inside the quotation marks in a text message."],
        ["puerile","The ___ prank of putting a frog in the desk was not funny to the teacher."],
        ["puerile","His ___ jokes belonged in a third-grade classroom."],
        ["amicable","The two neighbors reached an ___ agreement about the shared driveway."],
        ["amicable","Their divorce was ___, and they remain friends."],
        ["appease","The babysitter tried to ___ the crying toddler with a cookie."],
        ["appease","Giving the bully your lunch money will not ___ him for long."],
        ["bibliophile","The ___ owned more books than her shelves could hold."],
        ["bibliophile","A true ___, he reads three novels a week."],
        ["inimical","Salt water is ___ to most garden plants."],
        ["inimical","The two leaders were openly ___ to each other at the summit."],
        ["odious","Cleaning the clogged drain is an ___ chore."],
        ["odious","The villain's ___ cruelty made the audience boo."],
        ["pacify","The zookeeper used a soft voice to ___ the frightened gorilla."],
        ["pacify","A lullaby will often ___ a fussy baby."],
        ["philanthropy","Her ___ built three hospitals in poor regions."],
        ["philanthropy","Through ___, the retired athlete funds scholarships for students."],
        ["xenophobia","___ led some townspeople to shun the new immigrant families."],
        ["xenophobia","Learning about other cultures is one cure for ___."],
        ["apathy","Voter ___ kept turnout below thirty percent."],
        ["apathy","The students' ___ showed in their blank stares."],
        ["empathy","Her ___ for the lost child made her stop and help."],
        ["empathy","Reading novels can build ___ by showing us other lives."],
        ["antipathy","The cat's ___ toward the new puppy was obvious from its hissing."],
        ["antipathy","His ___ to cold weather kept him indoors all winter."],
        ["complacent","After winning three games, the team grew ___ and stopped practicing hard."],
        ["complacent","Do not become ___ about safety just because nothing has gone wrong yet."],
        ["implacable","The ___ enemy refused every offer of peace."],
        ["implacable","Her ___ anger lasted for years."],
        ["placid","The ___ lake reflected the mountains like a mirror."],
        ["placid","Our ___ old dog barely lifts his head when the doorbell rings."],
        ["covet","It is wrong to ___ your neighbor's new bicycle."],
        ["covet","Many players ___ the trophy, but only one team wins it."],
        ["dyslexia","Because of her ___, she reads with special fonts that keep letters from jumbling."],
        ["dyslexia","Students with ___ may need extra time on reading tests."],
        ["deluge","A ___ of rain flooded the streets within an hour."],
        ["deluge","The contest received a ___ of entries from all fifty states."],
        ["divest","The company decided to ___ itself of its failing toy division."],
        ["divest","The king was forced to ___ himself of his crown."],
        ["domestic","The ___ cat is a distant cousin of the lion."],
        ["domestic","Washing dishes and sweeping are ___ chores."],
        ["domicile","The form asks for your current ___, meaning where you live."],
        ["domicile","After years abroad, she returned to her childhood ___."],
        ["dormant","The volcano has been ___ for two hundred years."],
        ["dormant","Many plants lie ___ through the winter."],
        ["somnolent","The ___ students yawned through the after-lunch lecture."],
        ["somnolent","The warm fire made the whole family ___."],
        ["allude","The speaker chose to ___ to the scandal without naming anyone."],
        ["allude","Many poems ___ to ancient Greek myths."],
        ["delusion","His belief that he could fly was a dangerous ___."],
        ["delusion","It is a ___ to think you can learn a language in a week."],
        ["carnivorous","The ___ lion eats only meat."],
        ["carnivorous","Sharp teeth are a sign of a ___ animal."],
        ["herbivorous","The ___ cow spends its day grazing on grass."],
        ["herbivorous","Deer are ___ and never hunt other animals."],
        ["voracious","The ___ reader finished the library's entire mystery shelf."],
        ["voracious","After the hike, the kids had ___ appetites."],
        ["potable","The sign warned that the stream water was not ___."],
        ["potable","Rescue workers handed out bottles of ___ water."],
        ["precocious","The ___ child was reading chapter books at age four."],
        ["precocious","A ___ talent for music led him to compose at age nine."],
        ["confront","She decided to ___ the friend who had spread the rumor."],
        ["confront","The hikers had to ___ a bear on the trail."],
        ["facade","Behind the cheerful ___, he was deeply worried."],
        ["facade","The old building's stone ___ hides a modern office inside."],
        ["facet","Honesty is one ___ of her character; humor is another."],
        ["facet","Each ___ of the diamond catches the light."],
        ["precipice","The hikers stopped at the edge of the ___ and looked down a thousand feet."],
        ["precipice","The company stood on the ___ of bankruptcy."],
        ["capitulation","The army's ___ ended the long siege."],
        ["capitulation","Giving in to the toddler's tantrum was a complete ___."],
        ["gorge","The river carved a deep ___ through the rock."],
        ["gorge","A narrow bridge crosses the ___ far below."],
        ["oracle","In the ancient story, the ___ predicted the king's downfall."],
        ["oracle","Travelers consulted the ___ before making important decisions."],
        ["regurgitate","Mother birds ___ food for their chicks."],
        ["regurgitate","Do not just ___ facts on the test; explain what they mean."],
        ["cordial","The two rivals exchanged a ___ handshake before the match."],
        ["cordial","We received a ___ welcome from the hosts."],
        ["corpulent","The ___ king needed two servants to help him onto his horse."],
        ["corpulent","After years of feasting, the once-thin prince grew ___."],
        ["incarnate","To the frightened children, the storm seemed like fury ___."],
        ["incarnate","The kind nurse was patience ___."],
        ["assiduous","The ___ student reviewed her notes every single night."],
        ["assiduous","Years of ___ practice made the violinist a master."],
        ["sedentary","A ___ job at a desk means you must exercise after work."],
        ["sedentary","Too much ___ screen time is unhealthy for children."],
        ["supersede","The new rules ___ the old ones starting Monday."],
        ["supersede","Email has largely ___d the handwritten letter."],
        ["endorse","The famous athlete agreed to ___ the new sneakers."],
        ["endorse","Three former mayors ___ her campaign."],
        ["sanguine","Despite the rain, the coach remained ___ about the team's chances."],
        ["sanguine","Her ___ outlook kept everyone's spirits up."],
        ["enervate","The humid heat will ___ even the strongest hikers."],
        ["enervate","A long illness can ___ the body for weeks."],
        ["ambidextrous","The ___ pitcher can throw with either hand."],
        ["ambidextrous","Being ___, she writes with her left hand and paints with her right."],
        ["dexterity","The surgeon's ___ allowed her to tie knots smaller than a grain of rice."],
        ["dexterity","Juggling five balls takes great ___."],
        ["manipulate","The puppeteer could ___ the strings to make the puppet dance."],
        ["manipulate","The scammer tried to ___ the elderly man into sending money."],
        ["mandate","The new law will ___ seat belts on all school buses."],
        ["mandate","The governor's ___ required masks in hospitals."],
        ["rapt","The children listened in ___ attention to the storyteller."],
        ["rapt","With ___ wonder, she watched the eclipse."],
        ["surreptitious","He took a ___ glance at his neighbor's test paper."],
        ["surreptitious","The ___ midnight snack left crumbs that gave her away."],
        ["apprehend","Police hope to ___ the thief before he strikes again."],
        ["apprehend","The security guards managed to ___ the shoplifter in the parking lot."],
        ["explicit","The teacher gave ___ instructions: write your name, then number the lines."],
        ["explicit","The sign was ___: no dogs allowed on the beach."],
        ["imply","Her raised eyebrow seemed to ___ that she did not believe me."],
        ["imply","Dark clouds ___ that rain is coming."],
        ["impregnable","The castle on the cliff was ___ to attackers."],
        ["impregnable","The goalkeeper made the net seem ___ all game."],
        ["digress","The professor would often ___ from the lecture to tell stories about his dog."],
        ["digress","Let me ___ for a moment to explain how we got here."],
        ["expedite","Paying extra will ___ delivery of the package."],
        ["expedite","The clerk promised to ___ our passport application."],
        ["impede","Fallen trees will ___ traffic on the mountain road."],
        ["impede","A sprained ankle may ___ her training for weeks."],
        ["pedigree","The puppy's ___ lists champions going back five generations."],
        ["pedigree","The horse's ___ made it worth a fortune."],
        ["podium","The winner stepped onto the ___ to receive her gold medal."],
        ["podium","The speaker gripped the ___ and began her talk."],
        ["regress","Without practice over the summer, your skills may ___."],
        ["regress","The patient seemed to ___ after a week of improvement."],
        ["obstinate","The ___ mule refused to take a single step."],
        ["obstinate","He was too ___ to admit he had taken the wrong road."],
        ["destitute","The flood left hundreds of families ___, without homes or food."],
        ["destitute","The charity helps ___ families find shelter."],
        ["static","The picture on the old television was ___, frozen in place."],
        ["static","Sales stayed ___ all year, neither rising nor falling."],
        ["stance","The boxer took a wide ___ before the bell rang."],
        ["stance","The mayor's ___ on the new park has not changed."]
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
        id: 'spelling/book-c',
        subject: 'Vocabulary', icon: '📖', title: 'Vocabulary from Classical Roots — Book C',
        page: 'spelling/classical-roots/book-c.html',
        color: '#c2410c',
        reminder: 'Body and family roots: CAPIT head, CORP body, PED foot, MAN hand, PATER father, MATER mother, GEN birth. PHIL = love and PHOB = fear.',
        note: 'Every answer is a word from this book. Look for the Greek or Latin root inside a word to work out its meaning.',
        practice: gens,
        assignment: [['def-to-word', 4], ['word-to-def', 4], ['part-of-speech', 3], ['fill-first-letter', 2], ['true-false', 2],
            ['fill-clue', 6], ['write-the-word', 5], ['context', 8], ['roots', 6],
            ['odd-one-out', 3], ['context-write', 4], ['write', 3]],
    });
})();
