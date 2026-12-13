/* Writing · Step 15 · Audience, Purpose & Voice: Formal and Informal Writing */
(function () {
    'use strict';

    // ── Writing jobs and their main purpose ──
    const PURPOSE = [
        ['a poster asking classmates to join the park clean-up', 'Persuade'],
        ['a letter asking the principal to add a second recess', 'Persuade'],
        ['a speech to convince voters to choose you for class president', 'Persuade'],
        ['an ad for your lemonade stand', 'Persuade'],
        ['a note asking your parents to let you get a hamster', 'Persuade'],
        ['a letter asking the mayor for a crosswalk near your school', 'Persuade'],
        ['a flyer urging neighbors to recycle more', 'Persuade'],
        ['a paragraph convincing your family to visit the nature museum', 'Persuade'],
        ['a letter asking a cereal company to use less packaging', 'Persuade'],
        ['a speech asking the school board to start a chess club', 'Persuade'],
        ['a letter to the editor saying the town needs more bike lanes', 'Persuade'],
        ['a poster urging students to bring reusable water bottles', 'Persuade'],
        ['a note convincing your sister to trade chores with you', 'Persuade'],
        ['an email asking the library to stay open on Sundays', 'Persuade'],
        ['a paragraph convincing your class to pick the zoo for the field trip', 'Persuade'],
        ['a commercial for a new kind of backpack', 'Persuade'],
        ['a petition asking the cafeteria to serve salad every day', 'Persuade'],
        ['a report on how volcanoes erupt', 'Inform'],
        ['directions for feeding the class fish while the teacher is away', 'Inform'],
        ['a museum label explaining what a fossil is', 'Inform'],
        ['a newsletter article giving the date and time of the science fair', 'Inform'],
        ['a how-to page on planting tomato seeds', 'Inform'],
        ['an encyclopedia entry about the planet Mars', 'Inform'],
        ['a recipe card for banana bread', 'Inform'],
        ['a news story about the opening of the new library', 'Inform'],
        ['a biography of a famous inventor', 'Inform'],
        ['a pamphlet explaining how bees make honey', 'Inform'],
        ['a map key showing what each symbol means', 'Inform'],
        ['a list of which items go in the blue recycling bin', 'Inform'],
        ['the rules for a board game you invented', 'Inform'],
        ['a lab report on your plant experiment', 'Inform'],
        ['an article explaining how hurricanes form', 'Inform'],
        ['a summary of the history of the Olympic Games', 'Inform'],
        ['a funny story about a dog who wants to be a chef', 'Entertain'],
        ['a poem about the first snowfall of the year', 'Entertain'],
        ['a comic strip about a superhero squirrel', 'Entertain'],
        ['a play script for a puppet show', 'Entertain'],
        ['a tall tale about a cowgirl who lassoes a tornado', 'Entertain'],
        ['a mystery story for a class story contest', 'Entertain'],
        ['a riddle book for your little cousin', 'Entertain'],
        ['a limerick about a cat who loves to sing', 'Entertain'],
        ['a fairy tale with a talking frog', 'Entertain'],
        ['a not-too-scary campfire story', 'Entertain'],
        ['a joke page for the class newsletter', 'Entertain'],
        ['a fable about a proud peacock', 'Entertain'],
        ['a silly song about a pickle who flies to the moon', 'Entertain'],
        ['an adventure story about a dragon who is afraid of the dark', 'Entertain'],
        ['a personal story about the funniest day you ever had at camp', 'Entertain'],
        ['a science fiction story set on a space station', 'Entertain'],
    ];
    const PURPOSE_WHY = {
        Persuade: 'The writer wants the reader to agree or to DO something.',
        Inform: 'The writer wants to teach facts or explain how something works or what to do.',
        Entertain: 'The writer wants the reader to enjoy a story, poem, or joke.',
    };

    // ── Formal or informal sentences ──
    const INFORMAL = [
        'Hey, what’s up? Wanna come over later?', 'That movie was sooo awesome!!!', 'Thanks a bunch for the cool sweater, Grandma!',
        'Can’t wait to see ya on Saturday!', 'We’re gonna be a little late, sorry!', 'The game was kind of boring, to be honest.',
        'Guess what? I got a puppy!', 'My mom says it’s totally fine if you sleep over.', 'LOL, that joke cracked me up.',
        'Grab your stuff and meet me at the park.', 'The beach was super fun, and the water was freezing!', 'Yeah, I’ll bring the snacks.',
        'Dude, you have to see my new bike.', 'Sorry I missed your call — I was at practice.', 'Science class was a blast today.',
        'Ugh, I forgot my lunch again.', 'See you at the pool, OK?', 'This pizza is the best thing ever!',
        'My little bro ate all the cookies.', 'Text me when you get home.', 'Our hike was awesome — we saw a moose!',
        'No way! You got tickets to the game?', 'I’m kinda nervous about the test tomorrow.', 'Thx for helping me with my project.',
        'Wish you were here at the lake!', 'Mom’s making tacos, so come hungry.', 'Hang on, I’ll ask my dad.',
        'The new kid in our class is really nice.', 'Gotta run — practice starts soon!', 'Wanna trade stickers at recess?',
        'That roller coaster was crazy fast!', 'Miss you tons. Write back soon!', 'Our cat knocked over the fishbowl. What a mess!',
        'How’s it going at your new school?',
    ];
    const FORMAL = [
        'Thank you for visiting our classroom on Tuesday.', 'The museum is open from 9 a.m. to 5 p.m., Monday through Saturday.',
        'I am writing to request information about your summer programs.', 'Visitors must remain on the marked trails at all times.',
        'Honeybees share information by performing a dance.', 'Please accept my apology for arriving late to the meeting.',
        'The committee will announce the winners on Friday, May 9.', 'I would appreciate it if you could send me a copy of the schedule.',
        'The Pacific Ocean covers about one third of Earth’s surface.', 'Students should report to the gymnasium at 10 a.m.',
        'Our class respectfully requests a new set of library books.', 'The bridge was completed after four years of construction.',
        'We are grateful for your generous donation to the food drive.', 'Applications must be received by March 1.',
        'Could you please tell me whether the pool will be open on holidays?', 'The survey shows that most students walk to school.',
        'I am pleased to accept your invitation to speak at the assembly.', 'The library will be closed on Monday for repairs.',
        'Earthworms help farmers by loosening the soil.', 'Please contact me if you have any questions.',
        'The experiment was repeated three times to check the results.', 'I am writing to inform you that a swing at Oak Park is broken.',
        'Thank you for considering my request.', 'Families are invited to attend the spring concert on April 12.',
        'Each student will receive a certificate at the ceremony.', 'The package arrived damaged, and two pieces were missing.',
        'Penguins cannot fly, but they are excellent swimmers.', 'I look forward to hearing from you.',
        'The city council will discuss the new park at its next meeting.', 'Volunteers are needed to help with the book fair.',
        'Please return the permission form by Wednesday.', 'Our school has collected more than 500 cans for the food bank.',
        'The author answered questions from students after the reading.', 'Members of the chess club meet every Thursday after school.',
    ];

    // ── Writing jobs: which voice? ──
    const JOBS_INF = [
        'a text to your best friend about weekend plans', 'a postcard to your cousin from the beach', 'a birthday card for your brother',
        'a note to your mom on the fridge', 'a diary entry about your day', 'a chat message to your teammate after a game',
        'a letter to your grandpa about your soccer game', 'a get-well card for your friend', 'a comic for your little sister',
        'a sticky note reminding your dad to buy milk', 'an email to your cousin about summer camp', 'a card for a friend who moved away',
        'a joke you text to your uncle', 'a caption for a photo in your family scrapbook', 'a sleepover invitation for your best friend',
        'a letter to your pen pal about your pets', 'a note thanking your friend for lending you a book', 'a message to your aunt about your new puppy',
    ];
    const JOBS_FOR = [
        'a science report on the water cycle', 'a letter to the mayor about a broken streetlight', 'an email to a teacher you have never met',
        'a museum label for a dinosaur skeleton', 'a speech to the whole school at an assembly', 'an application to join the student council',
        'a letter to a company about a toy that broke', 'a news article for the school newspaper', 'a request to the library director for a new book series',
        'an email to the principal asking to start a club', 'a thank-you letter to a scientist who visited your class', 'a book report for your teacher',
        'a letter to a senator about saving a forest', 'an invitation asking the mayor to visit your class', 'an encyclopedia entry about sharks',
        'a sign at the zoo explaining what elephants eat', 'a letter to the editor of the town newspaper', 'an email to a museum asking about tours',
        'a speech to the town council about a new playground',
    ];

    // ── Who is the audience? [piece, right reader, wrong readers] ──
    const AUD = [
        ['Once upon a time, a little bunny named Pip lost his red ball. Can you help Pip find it? Look under the bed!', 'children who are four or five years old', ['a group of scientists', 'the town council']],
        ['Dear Mayor Ruiz: The corner of Elm Street needs a stop sign because cars drive fast near our school.', 'a city leader', ['a little brother', 'a friend at summer camp']],
        ['Remember your cleats and a water bottle for Saturday’s game! We play the Hawks at 9.', 'players on a soccer team', ['a museum director', 'a pen pal in another country']],
        ['Thank you for the scarf you knitted! It keeps my neck warm at the bus stop, and it smells like your house.', 'a grandparent', ['a newspaper editor', 'a toy company']],
        ['Welcome to Room 12! Cubbies are by the door, lunch is at 11:45, and Ms. Lee loves questions.', 'a new student joining the class', ['the mayor', 'a famous scientist']],
        ['Our results show that plants given music grew no taller than plants kept in silence. More tests are needed.', 'judges at a science fair', ['a baby sister', 'a friend at a sleepover']],
        ['Wanna see something hilarious? My cat got stuck in a paper bag and walked backward for ten minutes!', 'a close friend', ['the school principal', 'a business owner']],
        ['Visitors, please stay behind the yellow line. The tigers are fed at 2:00 p.m. every day.', 'people visiting a zoo', ['a teacher grading a report', 'a friend at a sleepover']],
        ['Hey, kids! Brushing your teeth keeps the sugar bugs away. Brush for two whole minutes, morning and night!', 'young children', ['dentists at a meeting', 'the city council']],
        ['Dear Customer Service: The board game I ordered arrived with no dice. Please send a set of dice to the address below.', 'workers at a game company', ['a grandparent', 'a classmate']],
        ['Doors open at 6:30. Please find your child’s classroom first, then join us in the gym for the concert.', 'parents and families', ['kindergarten students', 'a pen pal']],
        ['Hey Coach! I’ll be ten minutes late Tuesday because of a dentist visit. I’ll warm up fast, promise!', 'a coach the writer knows well', ['a stranger', 'readers of the town newspaper']],
        ['Fourth graders: Sign up for the Reading Rockets challenge! Read twenty books by June and earn a pizza party.', 'students in fourth grade', ['parents of babies', 'the school board']],
        ['Did you know that sloths move so slowly that tiny plants called algae grow on their fur? Read on for more strange animal facts!', 'young readers of a kids’ science magazine', ['a doctor at a hospital', 'the mayor']],
        ['I miss you tons! Our new house has a creaky staircase and a huge yard. Write back soon!', 'a friend who lives far away', ['a city official', 'a company']],
        ['Thank you for speaking to our class about your job as a pilot. We learned how planes stay in the air.', 'a guest speaker who visited the class', ['a younger cousin', 'a bakery']],
        ['Please water the tomatoes every morning and pick any that are bright red. The hose is behind the shed.', 'a neighbor taking care of the garden', ['a magazine', 'the principal']],
        ['To the families of Pine Street: Our block party is Saturday at 3:00! Bring a dish to share and meet your neighbors.', 'people who live on Pine Street', ['a sports team in another town', 'a pen pal in Brazil']],
        ['Dear Ms. Rivera, I loved your book about the lost penguin! How did you think of the ending?', 'the author of a book', ['a zookeeper', 'a city bus driver']],
        ['ATTENTION, SHOPPERS: Our store will close at 6:00 tonight for the holiday.', 'people shopping in a store', ['students in a classroom', 'a best friend']],
        ['Mom, I fed Biscuit and walked her around the block. I’m at Theo’s house until 5!', 'a parent', ['a newspaper editor', 'a teacher you have never met']],
        ['Dear Editor: Our town should keep the library open on Sundays. Many families are too busy to visit on weekdays.', 'readers of a newspaper', ['a little brother', 'a soccer coach']],
        ['Peekaboo! Who is hiding behind the big green tree? It’s a giraffe!', 'toddlers and preschoolers', ['the city council', 'high school students']],
        ['Room 8 needs volunteers to read with first graders on Fridays. Sign up in the office if you are in grade 4 or 5!', 'older students at the school', ['first graders', 'a company']],
        ['Please forgive the noise this week. Our class is building birdhouses in the room next to yours. — Room 14', 'the class next door', ['people at the zoo', 'the author of a book']],
        ['Hi Aunt Mei! The telescope is amazing — I saw four of Jupiter’s moons last night!', 'a relative who gave a gift', ['a store manager', 'a teacher grading a test']],
        ['Dear Members of the City Council: Please add a bike lane on Main Street. Last month, two riders were hurt by car doors.', 'city leaders who make rules', ['kids at a birthday party', 'a pen pal']],
        ['Players, line up by height! Bring your gloves to the field and listen for your name.', 'members of a baseball team', ['museum visitors', 'a grandparent']],
        ['Water the class plant on Mondays. Feed the fish one pinch of food on Fridays. Thank you for helping our room!', 'a student who is a class helper', ['a newspaper editor', 'a toy company']],
        ['Guess what I found in the creek today? A crayfish! It pinched my finger, but I didn’t cry (much).', 'a friend or family member', ['a business', 'a principal the writer has never met']],
        ['Hello, campers! Today’s activities are swimming, archery, and crafts. Lunch is at noon in the dining hall.', 'children at a summer camp', ['parents at a school meeting', 'a museum']],
        ['Dear Park Ranger: Our scout troop would like to camp at Bear Lake in July. Do we need a permit?', 'someone who works at a park', ['a best friend', 'a baby']],
        ['Hey Grandpa! Can you teach me how to fish when we visit? I promise to put the worm on the hook myself this time!', 'a grandparent', ['a fishing company', 'a newspaper']],
        ['Students: The bus for the field trip leaves at 8:15 sharp. Wear sneakers and bring a bag lunch.', 'students going on a trip', ['the bus company', 'a pen pal']],
        ['Welcome, visitors! This garden was planted by the students of Lincoln School. Please stay on the stone path.', 'people visiting a garden', ['a teacher grading homework', 'a best friend at camp']],
        ['Dear Dr. Patel: Thank you for checking my sore throat and giving me a sticker. I feel much better!', 'a doctor', ['a coach', 'a store']],
        ['Calling all builders! Join the cardboard boat race on Saturday. Teams of two must build a boat that floats for one minute.', 'kids who like to build things', ['doctors at a hospital', 'a judge']],
        ['Sorry I ate the last cookie. I’ll bake you a whole new batch this weekend — with extra chocolate chips!', 'a family member or friend', ['the mayor', 'a museum']],
    ];

    // ── Trade the word: [formal, informal, another informal, sentence frame with ___] ──
    const TRADE = [
        ['children', 'kids', 'kiddos', 'The ___ planted twenty trees behind the school.'],
        ['many', 'a lot of', 'tons of', 'The park welcomes ___ visitors each summer.'],
        ['supplies', 'stuff', 'junk', 'Please bring your art ___ to class on Monday.'],
        ['received', 'got', 'snagged', 'Our class ___ a letter from the mayor.'],
        ['photograph', 'pic', 'snap', 'The ___ shows the bridge before it was painted.'],
        ['television', 'TV', 'the tube', 'Millions of families watched the moon landing on ___.'],
        ['impressive', 'awesome', 'super cool', 'The view from the top of the tower is ___.'],
        ['discover', 'find out', 'figure out', 'Scientists hope to ___ how whales find their way.'],
        ['repair', 'fix up', 'patch up', 'Workers will ___ the bridge next spring.'],
        ['purchase', 'grab', 'snag', 'Visitors may ___ tickets at the front desk.'],
        ['very', 'super', 'really, really', 'The water in the cave is ___ cold.'],
        ['somewhat', 'kind of', 'sort of', 'The math test was ___ difficult.'],
        ['yes', 'yeah', 'yep', 'Please answer ___ or no on the form.'],
        ['acceptable', 'OK', 'cool', 'Is it ___ to bring a guest to the concert?'],
        ['damage', 'mess up', 'wreck', 'Heavy rain can ___ young plants.'],
        ['enormous', 'humongous', 'ginormous', 'Blue whales are ___ animals.'],
        ['excellent', 'awesome', 'rad', 'The team’s performance was ___.'],
        ['arrived', 'showed up', 'popped in', 'The guests ___ at noon.'],
        ['investigate', 'check out', 'scope out', 'The scientists will ___ the cave.'],
        ['frightened', 'freaked out', 'spooked', 'The loud thunder ___ the horses.'],
        ['contact', 'hit up', 'ping', 'Please ___ the office if you have questions.'],
        ['relax', 'chill', 'chill out', 'Visitors can ___ in the shady garden.'],
        ['disappointed', 'bummed', 'super sad', 'Many fans were ___ when the game was canceled.'],
        ['extremely', 'totally', 'crazy', 'The desert is ___ hot in July.'],
        ['approximately', 'like', 'kinda', 'The trail is ___ two miles long.'],
        ['understand', 'get', 'dig', 'Readers need to ___ how plants make food.'],
        ['delicious', 'yummy', 'super tasty', 'The baker’s bread is ___.'],
        ['friends', 'buddies', 'pals', 'The two scientists were close ___ for many years.'],
        ['exhausted', 'wiped out', 'beat', 'After the long race, the runners were ___.'],
        ['unusual', 'weird', 'freaky', 'Scientists noticed an ___ sound coming from the ice.'],
        ['funds', 'bucks', 'cash', 'The club raised ___ for the animal shelter.'],
        ['a great deal of', 'loads of', 'a ton of', 'The project took ___ time.'],
        ['astonished', 'blown away', 'floored', 'The scientists were ___ by the results.'],
        ['several', 'a bunch of', 'heaps of', 'The museum has ___ dinosaur skeletons.'],
        ['enjoyed', 'dug', 'were really into', 'The students ___ the puppet show.'],
        ['leave', 'split', 'bail', 'Visitors must ___ the park by sunset.'],
        ['police officer', 'cop', 'copper', 'A ___ visited our class to talk about safety.'],
        ['ate', 'scarfed down', 'chowed down on', 'The bears ___ the berries.'],
        ['anxious', 'freaked out', 'super stressed', 'Many students feel ___ before a big test.'],
        ['information', 'info', 'the scoop', 'The website has ___ about the museum’s hours.'],
    ];

    // ── Which sentence fits the voice? [form, opening, right, wrong1, wrong2] ──
    const FITS = [
        ['a report on bats', 'Bats are the only mammals that can truly fly.', 'Their wings are made of thin skin stretched between long finger bones.', 'Honestly, bats are kinda creepy, lol.', 'My uncle found a bat in his garage once.'],
        ['a postcard to your cousin', 'Hi Leo! Greetings from the Grand Canyon!', 'It’s SO big — I felt like an ant standing at the edge!', 'The canyon was carved over millions of years by the Colorado River.', 'Please respond at your earliest convenience.'],
        ['a letter to the principal', 'Dear Principal Ortiz: I am writing to ask whether our class may start a recycling club.', 'Twelve students have already offered to collect the bins every Friday.', 'It would be, like, totally epic!!!', 'By the way, my dog ate a sock yesterday.'],
        ['a thank-you note to Grandma', 'Dear Grandma, Thank you for the purple scarf!', 'I wore it to the bus stop this morning, and my neck stayed toasty warm.', 'Your gift has been received and will be used as appropriate.', 'Wool is a fiber that comes from sheep, goats, and other animals.'],
        ['a museum label', 'The Stegosaurus lived about 150 million years ago.', 'The plates along its back may have helped it warm up or cool down.', 'Check out those spikes — so cool!!', 'I visited this museum with my scout troop last spring.'],
        ['a text to your best friend', 'Hey Nia! Are you coming to the pool tomorrow?', 'I’ll bring the giant inflatable donut!', 'Kindly confirm your attendance by 5:00 p.m.', 'Swimming pools are kept clean with chlorine.'],
        ['an email to a teacher you have never met', 'Dear Mr. Banerjee, My name is Rosa Diaz, and I am in Ms. Lee’s fourth-grade class.', 'I am writing to ask if the chess club still has room for new members.', 'Sooo can I join chess club or what?', 'My favorite color is green, and I have two cats.'],
        ['a spooky story', 'The old house at the end of Crow Lane had been empty for years.', 'Its dark windows stared at the street like hollow eyes.', 'The house was built in 1902 and has four bedrooms and two bathrooms.', 'LOL, it was just a regular old house.'],
        ['a news article in the school paper', 'Lincoln School raised $820 at Saturday’s bake sale.', 'The money will buy new books for the school library.', 'OMG, the brownies were insanely good!!', 'I personally ate six cookies.'],
        ['a speech to the whole school', 'Good morning, students and teachers.', 'Today I would like to tell you about our new reading challenge.', 'So yeah, um, reading is cool, I guess.', 'Please excuse my messy hair; I woke up late.'],
        ['a birthday card for your little brother', 'Happy birthday, Max! You’re seven today!', 'I can’t wait to build your new dinosaur puzzle with you.', 'Please accept my sincere wishes on the anniversary of your birth.', 'Seven is the number of continents on Earth.'],
        ['a how-to poster for the science fair', 'How to Make a Rain Gauge. Step 1: Cut the top off a clear plastic bottle.', 'Step 2: Turn the top upside down and set it inside the bottle like a funnel.', 'Step 2: Do the funnel thingy, you know what I mean.', 'Step 2: Ask a grown-up for help, because my mom is super nice.'],
        ['a letter to a company', 'Dear Customer Service: On May 3, I bought a box kite from your website.', 'When it arrived, one of the wooden sticks was snapped in half.', 'It’s a total piece of junk, you guys!!', 'My best friend has the same kite in blue.'],
        ['a diary entry', 'Dear Diary, Today was the best day EVER.', 'Coach let me pitch for the first time, and I struck out two batters!', 'The game commenced at 3:00 p.m. and concluded at 4:45 p.m.', 'Baseball is played by two teams of nine players.'],
        ['a report on volcanoes', 'A volcano is an opening in Earth’s crust.', 'When pressure builds up, melted rock called magma can push up through this opening.', 'Volcanoes are basically giant pimples on the Earth. Gross!', 'I really want to visit Hawaii someday.'],
        ['an invitation to your grandparents', 'Dear Grandma and Grandpa, Our class is putting on a play, and I really hope you can come!', 'It’s on Friday, May 9, at 6:00 p.m. in the school gym, and I’m playing a talking pumpkin.', 'Attendance is requested at the designated time and location.', 'The gym floor was polished last summer.'],
        ['an email to a zoo', 'Dear Education Office: My class is writing reports about African animals.', 'Could you please tell me how much food a giraffe eats in one day?', 'Giraffes are, like, the coolest, right??', 'My report is due Friday, and I haven’t even started it.'],
        ['a funny story', 'Pickles the goat had one dream: to become a famous ballet dancer.', 'Every morning, she practiced twirling on her tiny hooves until she tumbled into the hay.', 'Goats are mammals that eat grass, leaves, and shrubs.', 'In conclusion, goats should be allowed in ballet schools.'],
        ['a note to a friend', 'Jada, thanks for lending me your markers!', 'My poster looks amazing — the glitter one was perfect for the stars.', 'I hereby return the markers in satisfactory condition.', 'Markers come in many colors and sizes.'],
        ['a letter to the editor', 'Dear Editor: Our town needs a crosswalk on Maple Avenue.', 'Last month, three students were almost hit by cars while crossing there.', 'Drivers on Maple are total maniacs, seriously!', 'I like to eat pancakes on Saturdays.'],
        ['a science lab report', 'Question: Do bean plants grow taller in sunlight or in shade?', 'Results: The plants in sunlight grew an average of 6 centimeters, and the plants in shade grew 2 centimeters.', 'Results: The sunny plants totally crushed it!', 'Results: I named my favorite plant Sprout.'],
        ['a get-well card for a friend', 'Dear Omar, I’m so sorry you broke your arm!', 'Everyone in class signed this card, and we saved you a seat at lunch.', 'Your injury has been noted in our records.', 'The human body has 206 bones.'],
        ['a book review for the school website', 'In this adventure novel, a girl and her dog sail across a stormy lake to save their town.', 'The author describes each storm so clearly that I could almost feel the spray.', 'Gonna be honest, this book is lit.', 'Please send me a free copy of your newest book.'],
        ['a speech for a class election', 'My name is Theo, and I would like to be your class treasurer.', 'I am careful with numbers, and I kept the bake sale money organized last year.', 'Vote for me or you’re a total loser!', 'I have a cat named Muffin who likes to sit in boxes.'],
        ['a postcard from camp to your parents', 'Dear Mom and Dad, Camp is great!', 'Yesterday we canoed across the lake, and I saw a loon dive under the water!', 'The camp employs fourteen counselors and three cooks.', 'I am writing to request additional funds for the camp store.'],
        ['a morning announcement', 'Good morning, Hawks! Here are today’s announcements.', 'The library book fair begins today at 8:30 in the gym.', 'Um, the book fair is somewhere, I dunno, go find it.', 'Last night I had spaghetti for dinner.'],
        ['a mystery story', 'Someone had taken the trophy from the glass case, and only one clue was left behind.', 'On the floor lay a single muddy sneaker print, pointing toward the gym.', 'Trophies are usually made of metal or plastic.', 'Please return the trophy by Friday or contact the office.'],
        ['a note for a substitute teacher', 'Thank you for teaching Room 8 today.', 'The morning work is in the blue folder on my desk.', 'The kids are kinda wild, so good luck, LOL!', 'I’m at the dentist because I chipped my tooth on a popcorn kernel.'],
        ['a thank-you letter to a scientist', 'Dear Dr. Okafor: Thank you for visiting our class to talk about coral reefs.', 'Your photos of the parrotfish helped us understand how reefs stay healthy.', 'Your talk was dope, Doc!', 'We had pizza for lunch afterward.'],
        ['a text to your cousin', 'Guess what?! We’re coming to visit next weekend!', 'Mom says we can go to the water park together!', 'We shall arrive at your residence on Saturday afternoon.', 'Water parks use thousands of gallons of water every day.'],
        ['an encyclopedia entry', 'The Great Wall of China is a series of walls built over many centuries.', 'Parts of it were built more than 2,000 years ago to keep out invaders.', 'It’s basically the longest, coolest wall ever!', 'My aunt walked on it and got a blister.'],
        ['an email to your coach', 'Dear Coach Ellis, I will miss practice on Tuesday because I have a dentist appointment.', 'I will practice my free throws at home so I am ready for Saturday’s game.', 'Practice is sooo boring anyway, lol.', 'The dentist’s office has a fish tank with a pufferfish in it.'],
        ['a weather report on the class morning news', 'Good morning! Today will be sunny, with a high of 72 degrees.', 'Clouds will move in tonight, and there is a chance of rain tomorrow.', 'Honestly, rain is the worst — it ruins everything!', 'Once upon a time, a cloud named Fluffy wanted to be a rainbow.'],
        ['a fable', 'Long ago, a proud peacock refused to share the pond with the plain brown ducks.', '“This water is far too fine for birds as dull as you,” he sniffed.', 'Peacocks can be found in many zoos today.', 'In my opinion, ducks are better than peacocks.'],
        ['an application to be a class library helper', 'I would like to apply to be a class library helper.', 'I know how to shelve books in ABC order, and I always return books on time.', 'Pick me — I’m basically a book genius!!!', 'My favorite food is macaroni and cheese.'],
        ['a first letter to a pen pal', 'Hi Amara! My name is Sam, and I’m your new pen pal from Ohio.', 'I’m ten, I have a goofy dog named Waffles, and I love building blanket forts.', 'Ohio is a state in the Midwest with more than 11 million residents.', 'I am writing to request information about your country’s population.'],
        ['a report on the moon', 'The moon travels around Earth about once a month.', 'It has no air, so there is no wind to blow away astronauts’ footprints.', 'The moon is super pretty, don’t you think?', 'My little sister thinks the moon is made of cheese.'],
        ['a welcome sign for families at open house', 'Welcome, families! We are so glad you are here.', 'Please visit the gym for a free school map and a snack.', 'Don’t get lost — this place is a total maze, haha!', 'The school’s heater was replaced last year.'],
    ];

    // ── Find the voice-breaker: [form, voice, four good sentences, breaker, why] ──
    const BREAK = [
        ['A museum guide', 'formal', ['The Riverside Museum opens at nine o’clock every morning.', 'Visitors may view fossils on the first floor.', 'Guided tours begin every hour.', 'Strollers are welcome on all floors.'], 'The mammoth tusks are seriously epic, you guys.', 'slang (“seriously epic, you guys”)'],
        ['A report on honeybees', 'formal', ['Honeybees live in large groups called colonies.', 'Each colony has one queen, who lays the eggs.', 'Worker bees collect nectar and pollen from flowers.', 'The bees turn nectar into honey and store it in wax cells.'], 'Honestly, bees freak me out big time.', 'slang and a personal feeling (“freak me out big time”)'],
        ['A letter to the mayor', 'formal', ['I am writing about the broken swings at Oak Park.', 'Two swings have been missing since March.', 'Many young children play there every afternoon.', 'Please ask the parks department to repair them before summer.'], 'It’s a total bummer, Mayor!', 'slang (“a total bummer”)'],
        ['A report on a famous pilot', 'formal', ['Amelia Earhart was an American pilot.', 'In 1932, she became the first woman to fly alone across the Atlantic Ocean.', 'She wrote books and gave speeches about flying.', 'In 1937, her plane disappeared over the Pacific Ocean.'], 'She was, like, the coolest pilot ever!', 'slang (“like, the coolest … ever”)'],
        ['A school newsletter', 'formal', ['The spring concert will be held on Thursday, April 17.', 'Doors open at 6:30 p.m. in the school gym.', 'Each grade will perform two songs.', 'Families are asked to stay seated until the final song.'], 'Bring earplugs if you can’t handle the recorders, LOL.', 'a joke and slang (“LOL”)'],
        ['A science report on volcanoes', 'formal', ['A volcano forms where melted rock rises through Earth’s crust.', 'Melted rock under the ground is called magma.', 'When it flows out onto the surface, it is called lava.', 'Some volcanoes erupt often, while others stay quiet for hundreds of years.'], 'Lava is basically nature’s hot sauce, haha.', 'a joke (“nature’s hot sauce, haha”)'],
        ['An email to a teacher', 'formal', ['I was absent on Monday because I had a fever.', 'Could you please tell me which pages I missed in our math book?', 'I will finish the work by Thursday.', 'Thank you for your help.'], 'Math is so not my thing, but whatever.', 'slang (“so not my thing … whatever”)'],
        ['A sign at the zoo', 'formal', ['Red pandas live in the mountain forests of Asia.', 'They spend most of their time in trees.', 'Bamboo makes up most of their diet.', 'Red pandas wrap their bushy tails around themselves to keep warm.'], 'They are the cutest little furballs EVER!!!', 'an excited, chatty sentence with capitals and “!!!”'],
        ['A book report', 'formal', ['This novel tells the story of a boy who trains a wild horse.', 'The boy is patient and never gives up.', 'The author uses vivid details to describe the open prairie.', 'I recommend this book to readers who enjoy animal stories.'], 'The ending made me cry all over my cereal, no joke.', 'chatty, joking words (“all over my cereal, no joke”)'],
        ['A report on recycling', 'formal', ['Recycling turns used materials into new products.', 'Old newspapers can become new paper and cardboard.', 'Aluminum cans can be melted down and made into new cans.', 'Recycling saves energy and keeps trash out of landfills.'], 'Throwing cans in the trash is so dumb, dude.', 'slang and name-calling (“so dumb, dude”)'],
        ['A report on penguins', 'formal', ['Emperor penguins live in Antarctica.', 'They are the largest of all penguins.', 'The father keeps the egg warm on his feet for about two months.', 'Penguins huddle together to stay warm in the freezing wind.'], 'Penguins waddle like they’re wearing too-tight pants, lol.', 'a joke and slang (“lol”)'],
        ['A letter to a company', 'formal', ['On June 2, I ordered a puzzle from your online store.', 'When the box arrived, three pieces were missing.', 'I have included a photo of the puzzle.', 'Please send the missing pieces or a new puzzle.'], 'Seriously, who packs this stuff?!', 'a rude, slangy question (“who packs this stuff?!”)'],
        ['A postcard to a friend', 'friendly', ['The beach is amazing!', 'Yesterday I found a starfish in a tide pool.', 'My brother built a sandcastle taller than his knees.', 'Wish you were here!'], 'The ocean temperature has been measured at 68 degrees Fahrenheit.', 'stiff, report-like words in a chatty postcard'],
        ['A note to a friend', 'friendly', ['Thanks for coming to my party!', 'You were the best at the piñata game.', 'My mom says you can come swimming next week.', 'Save me a seat on the bus tomorrow!'], 'Your attendance at the event was greatly appreciated.', 'stiff, formal words (“Your attendance at the event”)'],
        ['A thank-you note to an aunt', 'friendly', ['Thank you so much for the telescope, Aunt Mei!', 'Last night I saw the craters on the moon for the first time.', 'They looked like tiny bowls of gray sand.', 'Can we look at Saturn together when you visit?'], 'Please be advised that the item arrived in good condition.', 'stiff, business-like words (“Please be advised”)'],
        ['A diary entry', 'friendly', ['Today was the worst day ever.', 'I tripped in the lunchroom and spilled my milk everywhere.', 'Luckily, my friend Ben helped me clean it up.', 'Tomorrow has to be better!'], 'The incident occurred at approximately 12:15 p.m.', 'stiff, report-like words (“The incident occurred at approximately”)'],
        ['A letter to Grandpa', 'friendly', ['Guess what, Grandpa? I made the soccer team!', 'Practice is on Tuesdays and Thursdays.', 'Coach says I’m fast enough to play forward.', 'I hope you can come to my first game!'], 'I am pleased to inform you of my selection for the athletic program.', 'stiff, formal words (“I am pleased to inform you”)'],
        ['A note to your little sister', 'friendly', ['I left you a surprise in the toy box!', 'Look under the big teddy bear.', 'It’s something to help you finish your puzzle.', 'Have fun!'], 'The aforementioned surprise must be located by 5:00 p.m.', 'stiff, hard words (“aforementioned … must be located”)'],
    ];

    // ── Name the problem ──
    const PROB = ['Slang or too-casual words', 'Too stiff and formal', 'A joke that does not belong', 'Information the reader does not need'];
    const PROBLEMS = [
        // 0 slang (formal pieces)
        [0, 'a letter to the principal', 'Dear Principal Ortiz: Our class would like to start a garden. <u>We’d need, like, a bunch of dirt and stuff.</u> Could we meet to talk about it?'],
        [0, 'an email to the librarian', 'Dear Mr. Kim, Could you please hold the next book in the space series for me? <u>It’s super lit.</u> Thank you!'],
        [0, 'a report on sharks', 'Great white sharks can smell blood from far away. <u>They’re crazy good hunters, for real.</u> They swim fast to catch seals.'],
        [0, 'a letter to a company', 'Dear Customer Service: The puzzle I ordered was missing six pieces. <u>That’s so not cool, guys.</u> Please send the missing pieces.'],
        [0, 'a speech to the school board', 'Good evening, members of the board. <u>So, yeah, the lunch line is mad long.</u> Students wait more than fifteen minutes to get their food.'],
        [0, 'a thank-you letter to a fire captain', 'Dear Captain Reyes: Thank you for showing our class the fire truck. <u>The siren was awesome sauce!</u> We learned a lot about fire safety.'],
        [0, 'a science report', 'Plants need sunlight to make their food. <u>Without it, they’re pretty much toast.</u> Leaves catch the light and use it to make sugar.'],
        [0, 'an email to a museum', 'Dear Museum Staff, Are you open on Memorial Day? <u>My fam wants to come check it out.</u> Thank you for your help.'],
        [0, 'a letter to the mayor', 'Dear Mayor Chen: The streetlight on Pine Street has been out for weeks. <u>It’s super sketchy walking there at night.</u> Please have it repaired soon.'],
        [0, 'a book report', 'The main character is a brave girl who sails alone around an island. <u>She’s a total boss.</u> She solves every problem with clever ideas.'],
        // 1 too stiff (friendly pieces)
        [1, 'a text to your best friend', 'Hey Jamal! <u>I wish to inform you that I shall attend your birthday celebration.</u> Can’t wait!'],
        [1, 'a postcard to your cousin', 'Hi Rosa! <u>The beach has been found to be satisfactory.</u> I found three shells today!'],
        [1, 'a note to your mom', 'Mom, I went to Ella’s house. <u>Kindly be advised that I shall return prior to dinner.</u> Love, Ben'],
        [1, 'a birthday card for Grandpa', 'Happy birthday, Grandpa! <u>Please accept my sincere wishes for a pleasant anniversary of your birth.</u> I love you!'],
        [1, 'a thank-you note to a friend', 'Thanks for the comic book, Leo! <u>Your gift has been received and is greatly appreciated.</u> I already read it twice!'],
        [1, 'a note to a teammate', 'Great game today, Ana! <u>Your performance at the goal was exemplary.</u> Want to practice penalty kicks this weekend?'],
        [1, 'a message to your sister', 'Hey Lily! <u>I request that you return my headphones at your earliest convenience.</u> Thanks!'],
        [1, 'an invitation to a friend', 'Want to come to my sleepover on Friday? <u>Your presence is requested at 6:00 p.m.</u> We’re making pizza!'],
        [1, 'a diary entry', 'Dear Diary, Today I finally learned to ride my bike without training wheels! <u>The activity was completed successfully at 4:30 p.m.</u> I can’t stop smiling.'],
        [1, 'a get-well card for a friend', 'Feel better soon, Omar! <u>We regret that your illness has prevented your attendance.</u> We miss you at lunch!'],
        // 2 joke out of place (formal pieces)
        [2, 'a letter to a company', 'Dear Customer Service: My new toaster stopped working after two days. <u>I guess it just wasn’t a morning person!</u> Please send a replacement.'],
        [2, 'a report on Mars', 'Mars is the fourth planet from the sun. <u>Why did the astronaut break up with Mars? He needed space!</u> Mars has two small moons.'],
        [2, 'an email to a teacher', 'Dear Ms. Park, I was absent yesterday because I had a cold. <u>My nose was running faster than I can!</u> Could you please send me the homework?'],
        [2, 'a letter to the mayor', 'Dear Mayor Ruiz: Cars drive very fast on Elm Street near our school. <u>Why did the chicken cross the road? It didn’t — Elm Street is too dangerous!</u> Please add a crosswalk.'],
        [2, 'a science report on cows', 'A cow’s stomach has four parts. <u>That’s why cows are always in the moo-d for food!</u> The four parts help cows digest grass.'],
        [2, 'a museum label about mummies', 'Ancient Egyptians wrapped mummies in long strips of linen. <u>Talk about a bad wrap!</u> The whole process could take about seventy days.'],
        [2, 'a request to the library director', 'Dear Ms. Lopez: Could the library buy more books about sharks? <u>Don’t worry, the books won’t bite!</u> Many students in my class are studying ocean animals.'],
        [2, 'a book report', 'This book explains how bridges are built. <u>I’d tell you a joke about a bridge, but you’d never get over it.</u> The diagrams show how each part holds weight.'],
        [2, 'a letter to a bakery', 'Dear Owner: Our class is collecting food for the food bank. <u>We knead your help — get it?</u> Could you donate a few loaves of bread?'],
        [2, 'a report on tornadoes', 'A tornado is a spinning column of air that reaches from a cloud down to the ground. <u>What did the tornado say to the barn? “Want to go for a spin?”</u> Tornado winds can blow faster than 200 miles per hour.'],
        // 3 unneeded information (formal pieces)
        [3, 'a letter ordering a kite', 'Dear Sir or Madam: I would like to order one red box kite. <u>My cousin Jenny got braces last week.</u> I have enclosed a check for $15.'],
        [3, 'an email to a coach', 'Dear Coach Ellis, I will miss practice on Tuesday because of a doctor’s appointment. <u>The doctor’s office has a fish tank with an orange fish in it.</u> I will be back on Thursday.'],
        [3, 'a report on dolphins', 'Dolphins breathe air through a blowhole on the top of their heads. <u>My favorite stuffed animal is a dolphin named Splash.</u> They can hold their breath for several minutes.'],
        [3, 'a letter to the principal', 'Dear Principal Ortiz: I would like to start a chess club. Fourteen students have signed up. <u>I had waffles for breakfast this morning.</u> Could we meet on Thursdays in Room 12?'],
        [3, 'a speech for class president', 'I would like to be your class president. <u>My shoe size is five and a half.</u> I will work to get more books for our class library.'],
        [3, 'a letter to a toy company', 'Dear Customer Service: The wheel on my toy truck cracked after one day. <u>My birthday is in October.</u> Please send me a new wheel.'],
        [3, 'an email to a museum', 'Dear Museum Staff, How much does a student ticket cost? <u>My dog Rufus is scared of thunder.</u> Thank you for your help.'],
        [3, 'a science report on seeds', 'Seeds need water, air, and warmth to sprout. <u>My grandma’s kitchen is painted yellow.</u> Once a seedling breaks through the soil, it needs sunlight to grow.'],
        [3, 'a letter to the editor', 'Dear Editor: Our town should build a skate park. <u>My little brother is learning to tie his shoes.</u> Skaters need a safe place away from cars.'],
        [3, 'a request to a zoo', 'Dear Education Office: I am writing a report about elephants. <u>I am typing it on my mom’s laptop, which is silver.</u> Could you tell me how much an elephant eats in a day?'],
    ];
    const PROB_WHY = [
        'This piece needs a formal voice, but the underlined words are slang or chatty talk.',
        'This piece is for someone close, but the underlined words sound stiff, like a business letter.',
        'The underlined part is a joke or pun. It does not belong in a serious, formal piece.',
        'The underlined sentence is true, but it has nothing to do with the writer’s purpose. The reader does not need it.',
    ];

    // ── Stronger voice: [flat, strong] ──
    const VOICE = [
        ['The first day at my new school was hard.', 'On my first day at Pine Hill, I walked into the wrong classroom twice and ate lunch next to the trash cans.'],
        ['My dog is funny.', 'My dog, Biscuit, sneezes every time she sees the mail carrier, as if she is allergic to letters.'],
        ['Losing my tooth was exciting.', 'When my wiggly tooth finally popped out into my apple, I ran through the house holding it up like a gold medal.'],
        ['The car trip was long.', 'After six hours in the back seat, I had counted 212 red cars and heard my brother hum the same song forty times.'],
        ['I was nervous at bat.', 'Waiting for my turn at bat, I squeezed the handle so hard my fingers turned white.'],
        ['I did not like spinach.', 'I used to slip my spinach to the dog under the table — and even he spit it out.'],
        ['The thunderstorm was scary.', 'When the thunder cracked right over our roof, I dove under my blanket and waited for the next boom.'],
        ['My grandma is nice.', 'My grandma keeps a jar of lemon drops by her front door, just in case a kid on our street has a bad day.'],
        ['The beach was fun.', 'At the beach, I chased the waves out and then ran shrieking when they chased me back.'],
        ['I like to read.', 'I read under my covers with a flashlight until my mom calls, “Lights out — and I mean the flashlight, too!”'],
        ['My little brother is annoying.', 'My little brother copies every word I say, even when I say, “Stop copying me!”'],
        ['The snow day was good.', 'On our snow day, we built a fort so big that my dad had to crawl in on his elbows.'],
        ['The science fair was interesting.', 'At the science fair, my baking-soda volcano erupted early and soaked the judge’s clipboard.'],
        ['My room is messy.', 'My room is so messy that I once found a lost sock inside my pillowcase.'],
        ['The roller coaster was fast.', 'On the roller coaster, the wind pulled my cheeks back so hard that I looked like a surprised fish.'],
        ['Our cat is lazy.', 'Our cat, Pudding, sleeps in the laundry basket all day and gets up only when she hears the can opener.'],
        ['I was proud of my drawing.', 'When my owl drawing went up in the school hallway, I walked past it five times before lunch.'],
        ['The camp food was bad.', 'At camp, the oatmeal was so thick that my spoon stood straight up in the bowl.'],
        ['Moving away was sad.', 'On moving day, I pressed my hand against my empty bedroom wall one last time and whispered goodbye.'],
        ['The puppy was cute.', 'The puppy tripped over her own floppy ears and then licked my chin as if to say, “I meant to do that.”'],
        ['The spelling test was hard.', 'On the spelling test, the word <i>necessary</i> looked stranger every time I wrote it.'],
        ['The haunted house was spooky.', 'In the haunted house, something cold brushed my neck, and I grabbed my sister’s arm so hard she yelped.'],
        ['My birthday was great.', 'For my birthday, Dad made pancakes shaped like the number ten, but the zero came out looking like a potato.'],
        ['Winter is cold.', 'In January, the wind bites my ears so hard that I wear two hats at the bus stop.'],
        ['My best friend is kind.', 'When I forgot my lunch, my best friend Noor split her sandwich exactly in half without even being asked.'],
        ['The hike was tiring.', 'By the top of the trail, my legs felt like wet noodles and my water bottle was empty.'],
        ['The library is quiet.', 'The library is so quiet that I can hear the clock tick and the pages turn three tables away.'],
        ['I like summer.', 'Summer means sticky popsicle fingers, wet swimsuits on the porch rail, and fireflies blinking in the backyard.'],
        ['The fireworks were pretty.', 'The fireworks burst into gold and green umbrellas, and the booms thumped in my chest.'],
        ['I was surprised at my party.', 'When everyone jumped out and yelled “Surprise!” I dropped my backpack, and my mouth fell open so wide a fly could have flown in.'],
        ['Our neighbor’s garden is nice.', 'Mrs. Patel’s garden has sunflowers taller than the mailbox and tomatoes so red they almost glow.'],
        ['Cleaning my room was boring.', 'Cleaning my room took so long that I found a birthday card from two years ago — still in its envelope.'],
        ['The baby was loud.', 'My baby cousin howled so loudly at the restaurant that the cook peeked out of the kitchen.'],
        ['The rain was heavy.', 'The rain drummed on the car roof so loudly that we had to shout to hear each other.'],
        ['I like my bike.', 'My bike has one squeaky pedal that sings a little song every time I ride up Hill Street.'],
        ['The movie was funny.', 'During the movie, I laughed so hard that popcorn flew out of my bag and landed in my dad’s hair.'],
        ['I was tired in the morning.', 'This morning I was so sleepy that I poured orange juice on my cereal.'],
        ['The play went well.', 'When the curtain closed on our class play, the clapping sounded like rain on a tin roof.'],
    ];

    // ── What is missing for this reader? [what it is, text, missing, present1, present2] ──
    const MISSING = [
        ['A note to a new neighbor', 'Please come to our block party on Saturday at 4:00! Bring a dish to share. — The Garcia family', 'where the party is', 'what day the party is', 'what to bring'],
        ['An email to a teacher who does not know the writer', 'Hello, I was out sick on Monday. Could you please send me the homework? Thank you!', 'the writer’s name and class', 'what the writer is asking for', 'why the writer was absent'],
        ['A lost-dog poster', 'LOST DOG! Max is a small brown dog with a red collar. He is very friendly. Please call us if you see him!', 'a phone number to call', 'what Max looks like', 'the dog’s name'],
        ['An invitation for Grandma and Grandpa', 'Our class play is on Friday, May 9, at 6:00 p.m. I am the narrator! Please come!', 'where the play is', 'what day the play is', 'what part the writer has'],
        ['An email to a museum', 'Dear Museum Staff, Our class would like to visit. How much do tickets cost for a group? Thank you, Ava Chen', 'how many people are in the group', 'who is writing', 'what the writer wants to know'],
        ['A bake sale flyer', 'BAKE SALE! Cookies, brownies, and lemon bars. All money goes to the animal shelter. Come to the school gym!', 'the date and time', 'what is for sale', 'where the sale is'],
        ['A note to a new classmate', 'Want to join Art Club? We meet every Tuesday after school. Bring a sketchbook!', 'where the club meets', 'when the club meets', 'what to bring'],
        ['A letter to a toy company', 'Dear Customer Service: On May 3, I bought a Speedy Racer car from your store. Its back wheel snapped off on the first day. Sincerely, Leo Park', 'what the writer wants the company to do', 'which toy it is', 'what went wrong'],
        ['A note to Mom', 'Mom, I went to the park with Theo. — Sam', 'when Sam will be home', 'where Sam went', 'who Sam is with'],
        ['Directions for a family caring for the class hamster', 'Nibbles gets one scoop of food from the green bag. Please give her fresh water, too.', 'how often to feed her', 'how much food to give', 'which food to use'],
        ['An email to a coach', 'Dear Coach Ellis, I will miss practice because I have a dentist appointment. — Mia Ruiz', 'which practice she will miss', 'why she will miss it', 'who is writing'],
        ['A thank-you letter to a guest speaker', 'Dear Dr. Okafor: Thank you so much! We learned a lot. Sincerely, the students in Room 12', 'what the class is thanking her for', 'who the letter is from', 'who the letter is to'],
        ['A birthday invitation', 'You’re invited to Nora’s 10th birthday party! Saturday, June 14, from 2 to 5 p.m. Bring a swimsuit!', 'where the party is', 'when the party is', 'what to bring'],
        ['A lemonade stand sign', 'LEMONADE! Fresh-squeezed and ice-cold. Today only, in front of 22 Oak Street!', 'how much a cup costs', 'where the stand is', 'when the stand is open'],
        ['A message to the school librarian', 'Dear Mr. Kim, Could you please hold a book for me? I will pick it up on Friday. Thank you! — Grace Lee, Room 9', 'which book she wants', 'when she will pick it up', 'who is asking'],
        ['A sleepover invitation', 'Please come to my sleepover at 14 Elm Street on Friday from 6 p.m. until 10 a.m. Saturday! We’ll watch movies. Please let me know if you can come.', 'how and by when to reply', 'where the sleepover is', 'when it starts'],
        ['A note to the principal', 'Dear Principal Ortiz: May our class hold a bake sale? We would give the money to the animal shelter. Sincerely, Room 14', 'when the bake sale would be', 'what the class wants to do', 'what the money is for'],
        ['An email to an author who has written many books', 'Dear Ms. Rivera, I loved your book! Why did the main character decide to leave the island? Your fan, Diego', 'which of her books he read', 'what his question is', 'who is writing'],
        ['A “found” notice on the class board', 'FOUND: a blue water bottle covered in stickers. It was by the swings.', 'where the owner can get it back', 'what was found', 'where it was found'],
        ['A note for a substitute teacher', 'Our class goes to music at 10:15. Please walk us there.', 'where the music room is', 'what time music starts', 'where the class goes'],
        ['A request to a zoo', 'Dear Education Office: I am writing a report. Could you please send me some information? Sincerely, Omar Haddad, 18 Pine Lane, Austin, TX 78701', 'what animal the report is about', 'where to send the information', 'who is writing'],
        ['A text to Grandma', 'Hi Grandma! Can you pick me up today? I’ll wait at Lake Field by the snack stand.', 'what time to come', 'where to come', 'what the writer is asking'],
        ['An invitation to the science fair', 'Come see our science fair! It is on Thursday, March 5, in the school cafeteria. Every fourth grader made a project.', 'what time it starts', 'what day it is', 'where it is'],
        ['A note for the neighbor who will feed your cat', 'Thank you for feeding Pepper while we are away! Her food is in the pantry. Give her one can every morning and every night.', 'which days the family will be away', 'how much food to give', 'where the food is'],
        ['A field trip permission note', 'Our class is going to the aquarium on Tuesday, April 8. The bus leaves at 9:00 a.m., and the trip is free. Please sign and return this form.', 'by what date to return the form', 'where the class is going', 'how much the trip costs'],
        ['A book swap poster', 'BOOK SWAP! Bring a book, take a book. Friday, 2:00 to 3:00 p.m.', 'where the swap is', 'when the swap is', 'how the swap works'],
        ['A note to the bus driver', 'Please let Ana off the bus at a different stop today. Thank you! — Mrs. Diaz', 'which stop Ana should get off at', 'which day the change is for', 'who wrote the note'],
        ['A car wash poster', 'TEAM CAR WASH! Saturday, 9 a.m. to noon, in the Lincoln School parking lot. All money buys new uniforms for the Tigers.', 'how much a car wash costs', 'where the car wash is', 'what the money is for'],
    ];

    // ── Mood ──
    const MOODS = ['cheerful', 'spooky', 'calm', 'tense'];
    const MOOD = [
        ['cheerful', 'Sunlight sparkled on the pond, and the ducks splashed and quacked as the children giggled on the bank.', ['sparkled', 'giggled']],
        ['cheerful', 'Balloons bobbed above the picnic tables while music played and everyone sang along.', ['bobbed', 'sang along']],
        ['cheerful', 'The kitchen smelled of warm cinnamon rolls, and Grandpa whistled a happy tune as he set the table.', ['warm cinnamon rolls', 'whistled a happy tune']],
        ['cheerful', 'Bright kites danced across the blue sky as kids skipped along the beach.', ['bright', 'danced', 'skipped']],
        ['cheerful', 'The puppy wagged his whole body and bounced from one laughing friend to the next.', ['wagged', 'bounced', 'laughing']],
        ['cheerful', 'Colorful flowers lined the path, and butterflies fluttered from bloom to bloom in the warm sunshine.', ['colorful', 'fluttered', 'warm sunshine']],
        ['cheerful', 'On the last day of school, friends cheered, hugged, and tossed confetti into the bright summer air.', ['cheered', 'hugged', 'confetti']],
        ['cheerful', 'The ice cream truck jingled down the street, and kids raced out of their houses waving dollar bills.', ['jingled', 'waving']],
        ['cheerful', 'Snow sparkled like sugar, and the sledders shrieked with joy as they zoomed down the hill.', ['sparkled', 'shrieked with joy']],
        ['cheerful', 'The parade marched by with shiny trumpets, waving clowns, and a float covered in sunflowers.', ['shiny', 'waving', 'sunflowers']],
        ['spooky', 'The old door creaked open, and a cold draft carried the smell of damp stone.', ['creaked', 'cold draft', 'damp']],
        ['spooky', 'Shadows stretched across the empty hallway, and somewhere upstairs, a floorboard groaned.', ['shadows', 'empty', 'groaned']],
        ['spooky', 'A single candle flickered in the attic window of the house where no one had lived for years.', ['flickered', 'no one had lived']],
        ['spooky', 'Thick fog crept between the twisted trees, and an owl hooted somewhere in the dark.', ['crept', 'twisted', 'in the dark']],
        ['spooky', 'The eyes in the old painting seemed to follow her as she tiptoed down the dim hall.', ['seemed to follow', 'tiptoed', 'dim']],
        ['spooky', 'The wind whispered through the broken window, and the torn curtains drifted like pale ghosts.', ['whispered', 'broken', 'pale ghosts']],
        ['spooky', 'Something scratched softly at the cellar door, then stopped.', ['scratched', 'cellar', 'then stopped']],
        ['spooky', 'In the silent, dusty library, a book slid off the shelf by itself.', ['silent', 'dusty', 'by itself']],
        ['spooky', 'The moon slipped behind a cloud, and the path through the woods went black.', ['slipped behind a cloud', 'went black']],
        ['spooky', 'Cobwebs hung from the dusty piano, and one low note sounded though no one was near it.', ['cobwebs', 'no one was near it']],
        ['calm', 'Gentle waves lapped against the dock as the sun slowly sank behind the hills.', ['gentle', 'lapped', 'slowly']],
        ['calm', 'Snow drifted down without a sound, covering the sleeping garden in a soft white blanket.', ['drifted', 'without a sound', 'soft']],
        ['calm', 'The cat curled up by the fireplace and purred while rain pattered softly on the window.', ['curled up', 'purred', 'softly']],
        ['calm', 'A canoe glided across the still lake, leaving only a thin ripple behind it.', ['glided', 'still']],
        ['calm', 'In the quiet meadow, bees hummed and tall grass swayed in the soft breeze.', ['quiet', 'hummed', 'swayed']],
        ['calm', 'Grandma rocked slowly on the porch, sipping tea as the crickets began to sing.', ['rocked slowly', 'sipping']],
        ['calm', 'The baby slept peacefully in her crib while a lullaby played quietly.', ['peacefully', 'lullaby', 'quietly']],
        ['calm', 'Clouds drifted lazily across the sky as the cows grazed in the green field.', ['drifted lazily', 'grazed']],
        ['calm', 'Moonlight rested on the sleeping town, and every street was still.', ['rested', 'sleeping', 'still']],
        ['calm', 'The stream trickled over smooth stones beneath the shady willow trees.', ['trickled', 'smooth', 'shady']],
        ['tense', 'With three seconds left, Maya dribbled toward the basket as the crowd held its breath.', ['three seconds left', 'held its breath']],
        ['tense', 'Jamal’s heart pounded as he gripped the rope and inched across the narrow bridge.', ['pounded', 'gripped', 'inched']],
        ['tense', 'The timer ticked down — ten seconds — and Rosa still had not found the last answer.', ['ticked down', 'ten seconds']],
        ['tense', 'The rescue boat raced through the crashing waves toward the stranded swimmer.', ['raced', 'crashing', 'stranded']],
        ['tense', 'Leo’s hands shook as he waited for the judge to read the winner’s name.', ['hands shook', 'waited']],
        ['tense', 'The runners crouched at the starting line, muscles tight, waiting for the whistle.', ['crouched', 'muscles tight']],
        ['tense', 'Sweat dripped down the climber’s face as her fingers searched for the next hold.', ['sweat dripped', 'searched']],
        ['tense', 'The ball spun toward the corner of the goal, and the goalie dove with outstretched arms.', ['spun', 'dove']],
        ['tense', 'The ice cracked under Ben’s boot, and he froze, afraid to take another step.', ['cracked', 'froze', 'afraid']],
        ['tense', 'The bus doors started to close as Priya sprinted the last few steps, her backpack bouncing.', ['started to close', 'sprinted']],
    ];
    const MOOD_HINT = {
        cheerful: 'bright, happy words',
        spooky: 'dark, creepy, mysterious words',
        calm: 'slow, soft, quiet words',
        tense: 'fast, nervous, “will it happen in time?” words',
    };

    // ── Make it formal. [informal|formal] chunks; contractions are written out by rule. ──
    const MF = [
        'The [kids|children] [didn’t|did not] want to leave the aquarium.',
        '[Lots of|Many] people [can’t|cannot] swim.',
        'Our class [got|received] [a ton of|many] letters from the mayor.',
        'The museum has [a bunch of|several] [awesome|impressive] fossils.',
        'Bats [aren’t|are not] blind, but they use sound to find food.',
        'The scientists wanted to [find out|discover] why the frogs were disappearing.',
        '[It’s|It is] [super|very] hot in the desert during the day.',
        'The [pic|photograph] shows the bridge before it was painted.',
        'Workers will [fix up|repair] the old library next summer.',
        'Many students [wanna|want to] join the club.',
        'The storm [messed up|damaged] [a lot of|many] gardens.',
        'Penguins [can’t|cannot] fly, but they are [awesome|excellent] swimmers.',
        'The [kids|children] collected [tons of|many] cans for the food drive.',
        'Our class [checked out|visited] the new science center.',
        '[Mom|My mother] works as a nurse at the hospital.',
        'The test was [kind of|somewhat] hard, but most students did well.',
        'Many families watched the moon landing on [TV|television].',
        'The [guys|workers] [didn’t|did not] finish the road until June.',
        'The volcano [blew up|erupted] in 1980.',
        '[It’s|It is] [OK|acceptable] to bring a water bottle on the trip.',
        'The horses [got freaked out|became frightened] during the storm.',
        'The [cops|police officers] [showed up|arrived] within minutes.',
        '[We’re|We are] [gonna|going to] plant trees on Earth Day.',
        'Our school [doesn’t|does not] have enough [stuff|supplies] for the art club.',
        'The [info|information] on the website [isn’t|is not] correct.',
        'The blue whale is [humongous|enormous].',
        'The hive is [crazy busy|extremely busy] in the spring.',
        'Students [gotta|must] wear helmets on the bike trip.',
        'The hikers were [wiped out|exhausted] after the long climb.',
        '[There’s|There is] [a ton of|a great deal of] ice at the South Pole.',
        'The [kids|children] [were really into|enjoyed] the puppet show.',
        'The movie was [kind of|somewhat] long.',
        'The class raised [a bunch of|a large amount of] money for the shelter.',
        'The library [won’t|will not] be open on Monday.',
        'The [kids|students] [aren’t|are not] allowed to run in the halls.',
        'Scientists [aren’t|are not] [totally|completely] sure how many kinds of insects live on Earth.',
        '[Lots of|Many] birds fly south for the winter.',
        'The farmer [got|bought] [a bunch of|several] new goats.',
        'The fans were [bummed|disappointed] when the game was canceled.',
        '[Dad|My father] [fixed up|repaired] the broken fence.',
        '[It’s|It is] [way|much] colder at the top of the mountain.',
        '[Tons of|Many] tourists visit the canyon every year.',
        'The band [totally rocked|performed very well] at the concert.',
        'We [couldn’t|could not] [figure out|determine] how the magic trick worked.',
        'Visitors [gotta|must] [hang on to|keep] their tickets.',
        'The garden looked [awesome|beautiful] in June.',
        'The puppies [chowed down on|ate] their food in seconds.',
        'The new rule [isn’t|is not] fair to [kids|students] who ride the bus.',
        '[You’ll|You will] [need|need] a coat for the field trip.',
        'The [kids|children] [got|became] restless during the long speech.',
    ];
    const CONTRACTION = /^[A-Za-z]+’(t|s|re|ll)$/;
    function makeFormal(src) {
        const parts = [], box = [];
        let informal = '', formal = '';
        src.replace(/\[([^|\]]+)\|([^\]]+)\]|([^[]+)/g, (m, a, b, plain) => {
            if (plain) { informal += plain; formal += plain; return m; }
            if (a === b) { informal += a; formal += a; return m; }   // placeholder: no change
            informal += `<u>${a}</u>`; formal += b;
            if (CONTRACTION.test(a)) parts.push([a, b]); else { parts.push([a, b]); box.push(b); }
            return m;
        });
        const accept = [formal];
        if (/cannot/.test(formal)) accept.push(formal.replace(/cannot/g, 'can not'));
        return { informal, formal, box, parts, accept };
    }

    // ── Make it friendly: [reader, stiff sentence, sample] ──
    const FRIENDLY = [
        ['a text to your best friend', 'I wish to inform you that I will be unable to attend the movie this evening.', 'Sorry, I can’t make it to the movie tonight!'],
        ['a postcard to Grandma', 'The weather at the lake has been satisfactory, and the cabin is adequate.', 'The weather at the lake is great, and our cabin is so cozy!'],
        ['a note to your cousin', 'I am pleased to report that I have been selected for the soccer team.', 'Guess what? I made the soccer team!'],
        ['a thank-you note to a friend', 'Your gift of a comic book was received and is appreciated.', 'Thanks so much for the comic book — I love it!'],
        ['a note to your brother', 'Please return my headphones at your earliest convenience.', 'Hey, can I have my headphones back soon?'],
        ['a text to a friend', 'Your presence is requested at my residence on Saturday at 2:00 p.m.', 'Want to come over to my house on Saturday at 2?'],
        ['a birthday card for Grandpa', 'I extend my sincere wishes for a pleasant birthday.', 'Happy birthday, Grandpa! I hope it’s your best one yet!'],
        ['a note to a friend', 'It is my opinion that the new playground is of excellent quality.', 'The new playground is awesome!'],
        ['a text to a friend', 'I regret to inform you that my dog consumed your drawing.', 'Uh-oh — my dog ate your drawing! I’m so sorry!'],
        ['a postcard to your uncle', 'The family vacation has been enjoyable and educational.', 'Our vacation is so much fun, and I’m learning tons about sharks!'],
        ['a message to a teammate', 'Your performance in today’s game was outstanding.', 'You played an amazing game today!'],
        ['a thank-you note to your aunt', 'The sweater you sent has been found to fit correctly.', 'The sweater you sent fits perfectly — thank you!'],
        ['a letter to a friend who moved away', 'The members of our class have noted your absence with sadness.', 'Everyone in class misses you so much!'],
        ['a text to your brother at college', 'I would like to know the date of your return home.', 'When are you coming home? I miss you!'],
        ['a note to a friend', 'I am requesting that you bring your bicycle tomorrow.', 'Bring your bike tomorrow, OK?'],
        ['a note to your mom', 'I have departed for Ella’s residence and will return prior to dinner.', 'I went to Ella’s house. I’ll be back before dinner!'],
        ['a letter to your cousin', 'The puppy that our family acquired is small and energetic.', 'Our new puppy is tiny and full of energy!'],
        ['a text to a friend', 'Please confirm whether you are able to attend the sleepover.', 'Can you come to the sleepover? Let me know!'],
        ['a thank-you note to Grandma', 'The cookies you mailed were consumed within one day.', 'We ate all your cookies in one day — they were so yummy!'],
        ['a postcard to a friend', 'I found the field trip to the aquarium to be informative.', 'The aquarium trip was so cool — I learned a ton about jellyfish!'],
        ['a letter to your pen pal', 'Please describe the weather conditions in your town during the winter season.', 'What’s winter like where you live?'],
        ['a text to a friend', 'I will be unavailable for play on Saturday due to a family obligation.', 'I can’t play on Saturday because we have a family party.'],
        ['a card for a friend', 'Congratulations are in order regarding your victory in the spelling bee.', 'Congrats on winning the spelling bee — you rock!'],
        ['a text to a friend', 'Kindly refrain from revealing the ending of the book to me.', 'Don’t tell me how the book ends!'],
        ['a note to the kid next door', 'You are invited to participate in a game of basketball at the park.', 'Want to shoot some hoops at the park?'],
        ['a note to your sister', 'I wish to express my gratitude for your assistance with my homework.', 'Thanks for helping me with my homework!'],
        ['a letter to Grandpa', 'Our garden has produced a large quantity of tomatoes.', 'Our garden is bursting with tomatoes!'],
        ['a text to a friend', 'The amusement park ride was of considerable height and speed.', 'That ride was SO high and SO fast!'],
    ];

    // ── One message, two readers ──
    const TWO = [
        { news: 'Your science fair project won first place.', a: 'your best friend', b: 'your principal',
          sa: 'Guess what?! My volcano won FIRST PLACE at the science fair! The judges loved the part where it fizzed over. Want to see my blue ribbon at recess?',
          sb: 'Dear Principal Ortiz,<br>I am happy to tell you that my project on volcanoes won first place at the science fair. Thank you for supporting the fair and all of the students who entered.<br>Sincerely,<br>Maya Lopez' },
        { news: 'You will miss Saturday’s game because of a family trip.', a: 'a teammate', b: 'your coach',
          sa: 'Hey Ana! I can’t come Saturday — we’re driving to my cousin’s wedding. Score a goal for me, OK?',
          sb: 'Dear Coach Ellis,<br>I am sorry, but I will miss Saturday’s game because my family will be out of town for a wedding. I will be back for practice on Tuesday.<br>Thank you,<br>Jada Brooks' },
        { news: 'Your class is collecting books for a book swap.', a: 'your six-year-old brother', b: 'the owner of a bookstore',
          sa: 'Hey, buddy! My class is having a book swap. Can you give one of your picture books? Then you get to pick a new one!',
          sb: 'Dear Ms. Grant:<br>My fourth-grade class is holding a book swap on May 2 so that every student can take home a new book. Would your store be willing to donate a few children’s books? Thank you for considering our request.<br>Sincerely,<br>Leo Park' },
        { news: 'You found a lost puppy near your house.', a: 'your grandma', b: 'the city animal shelter',
          sa: 'Grandma, you won’t believe it! A fluffy puppy followed me home today. She has big floppy ears and keeps licking my shoes!',
          sb: 'Dear Animal Shelter Staff,<br>Today I found a small white puppy with a blue collar near 40 Oak Street. She has no name tag. Has anyone reported a lost puppy like this? Please call my family at the number below.<br>Thank you,<br>Sam Rivera' },
        { news: 'Your soccer team needs new uniforms.', a: 'a teammate', b: 'the owner of a local store',
          sa: 'Our shirts are SO faded — mine is almost pink now! Let’s ask the pizza place to help us get new ones.',
          sb: 'Dear Mr. Adeyemi:<br>I play on the Tigers, a soccer team for nine- and ten-year-olds. Our uniforms are eight years old and badly faded. Would your store be willing to sponsor new uniforms? We would print your store’s name on every shirt.<br>Sincerely,<br>Kai Brooks' },
        { news: 'You loved a book about a girl who trains a wolf pup.', a: 'a classmate', b: 'the author of the book',
          sa: 'You HAVE to read this book! There’s a girl who raises a wolf pup, and the part in the snowstorm made my heart pound. Want to borrow it?',
          sb: 'Dear Ms. Rivera,<br>I just finished your book about the girl and the wolf pup, and it is my favorite book this year. The snowstorm chapter was so exciting that I read it twice. How did you learn so much about wolves?<br>Your reader,<br>Diego Flores' },
        { news: 'The water fountain at the park near your home is broken.', a: 'a friend', b: 'the mayor',
          sa: 'Bring a water bottle to the park — the fountain is busted again! Last time I pushed the button and nothing came out.',
          sb: 'Dear Mayor Chen:<br>The water fountain at Willow Park has not worked for three weeks. Many children and families play there on hot afternoons and have nothing to drink. Please ask the parks department to repair it.<br>Respectfully,<br>Grace Lee' },
        { news: 'You want to start a chess club.', a: 'a friend', b: 'the principal',
          sa: 'Want to start a chess club with me? We could play every Thursday, and I’ll teach you my sneaky knight trick!',
          sb: 'Dear Principal Ortiz:<br>I am writing to ask if I may start a chess club. Twelve students would like to join, and Ms. Kim has offered to supervise on Thursdays after school in Room 12. May we begin next month?<br>Sincerely,<br>Omar Haddad' },
        { news: 'Your family is moving to another state.', a: 'your best friend', b: 'your teacher',
          sa: 'I have bad news — we’re moving to Texas in June! I’m going to miss you SO much. Promise you’ll video-chat with me every week?',
          sb: 'Dear Mr. Diaz,<br>I wanted to let you know that my family is moving to Texas in June. I have learned so much in your class this year, especially about fractions. Thank you for being a great teacher.<br>Sincerely,<br>Nora Patel' },
        { news: 'You got a telescope and want to learn to use it.', a: 'your grandpa', b: 'the leader of the town astronomy club',
          sa: 'Grandpa, I got a telescope! Last night I saw the craters on the moon. Can we look at the stars together when you visit?',
          sb: 'Dear Dr. Okafor:<br>I am ten years old, and I recently got my first telescope. I would like to learn how to find planets. Does your astronomy club welcome young members, and when do you meet?<br>Thank you,<br>Theo Grant' },
        { news: 'Your class would like to visit the fire station.', a: 'a classmate', b: 'the fire chief',
          sa: 'Imagine if we got to visit the fire station! Maybe they’d let us sit in the truck and turn on the siren!',
          sb: 'Dear Chief Brooks:<br>Our third-grade class is studying community helpers. Could our class of 22 students visit the fire station one morning in April? We would like to learn how firefighters stay safe.<br>Sincerely,<br>Rosa Martinez' },
        { news: 'You broke your arm and will miss three days of school.', a: 'your best friend', b: 'your teacher',
          sa: 'Guess who has a bright green cast? ME! I fell off the monkey bars. I’ll be back Thursday — save me a seat and sign my cast!',
          sb: 'Dear Ms. Lee,<br>I broke my arm on Saturday and will miss school until Thursday. Could you please send home the work I will miss? I can still write with my left hand.<br>Thank you,<br>Ben Ruiz' },
        { news: 'You saw a rare bird at the lake.', a: 'your cousin', b: 'the local nature center',
          sa: 'You won’t believe what I saw at the lake — a bald eagle! It swooped down and grabbed a fish right out of the water!',
          sb: 'Dear Nature Center Staff,<br>On Sunday morning, I saw a bald eagle catch a fish at the north end of Mill Lake. I took a photo, which I have attached. Do you keep a record of bird sightings?<br>Sincerely,<br>Lily Brooks' },
        { news: 'Your class raised $200 at a bake sale for the animal shelter.', a: 'a friend', b: 'the director of the animal shelter',
          sa: 'We did it! The bake sale made $200 for the shelter! Your lemon bars sold out first — you’re a baking genius!',
          sb: 'Dear Ms. Fischer:<br>The students in Room 9 held a bake sale on Friday and raised $200 for the animal shelter. We have enclosed a check. We hope the money helps buy food and blankets for the animals.<br>Sincerely,<br>the students of Room 9' },
    ];
    const TWO_ORG = `<table class="la-organizer"><tr><th style="width:24%"></th><th>Reader 1</th><th>Reader 2</th></tr><tr><th>Who is it?</th><td></td><td></td></tr><tr><th>Greeting and closing</th><td></td><td></td></tr><tr><th>Voice (formal or friendly?)</th><td></td><td></td></tr><tr><th>Details this reader needs</th><td></td><td></td></tr></table>`;

    LA.register({
        course: 'writing',
        id: 15,
        goals: [
            'Before you write, ask the three big questions: <b>Who</b> will read it (audience)? <b>Why</b> am I writing (purpose)? <b>What form</b> will it take?',
            'Tell <b>formal</b> language from <b>informal</b> language, and trade casual words for formal ones (and stiff words for friendly ones).',
            'Give your writing a strong <b>voice</b> with exact details, and choose words that build a <b>mood</b>.',
            'Find and fix <b>voice problems</b>: slang where it does not belong, stiff words in a friendly note, jokes out of place, and information the reader does not need.',
            'Write the <b>same message for two different readers</b>.',
        ],
        reminder: 'Before you write: WHO is reading? WHY am I writing (persuade, inform, entertain)? WHAT form? Formal = full words, no slang, polite and exact. Informal = chatty, contractions OK. Pick one voice and keep it all the way through.',
        tutorial: [
            {
                h: 'Three questions before you write',
                html: `<p>Every piece of writing has a job to do and a person to do it for. Before you write one word, ask yourself three questions:</p>
                    <table><tr><th>Question</th><th>Its name</th><th>Example answers</th></tr>
                    <tr><td><b>Who</b> will read this?</td><td><span class="hl1">Audience</span></td><td>my best friend, Grandma, my teacher, the mayor, first graders</td></tr>
                    <tr><td><b>Why</b> am I writing?</td><td><span class="hl2">Purpose</span></td><td>to <b>P</b>ersuade, to <b>I</b>nform, or to <b>E</b>ntertain (think <b>PIE</b>)</td></tr>
                    <tr><td><b>What form</b> will it take?</td><td><span class="hl3">Form</span></td><td>a text, a postcard, a report, a business letter, a speech, a poster</td></tr></table>
                    <p>Then put yourself in the reader’s shoes with five <b>audience checks</b>:</p>
                    <ol><li>What does my reader <b>already know</b>? (Grandma knows your dog. The mayor does not.)</li>
                    <li>What must I <b>explain</b>? (A new neighbor needs the address, not just “my house.”)</li>
                    <li>What will <b>interest</b> this reader? (A principal cares about learning and safety.)</li>
                    <li>What words will this reader <b>understand</b>? (Short, easy words for a five-year-old.)</li>
                    <li>What do I want my reader to <b>do or feel</b>?</li></ol>
                    <div class="la-key">The same writer sounds different to different readers — just as you talk one way on the playground and another way to the principal.</div>`,
            },
            {
                h: 'Formal and informal language',
                html: `<p><b>Informal</b> writing sounds like friendly talk. <b>Formal</b> writing sounds polite, careful, and serious.</p>
                    <div class="la-cols"><div><h4>Informal 😊</h4><ul>
                    <li>For friends and family: texts, notes, postcards, cards, diaries</li>
                    <li>Contractions: <i>can’t, I’m, we’re</i></li>
                    <li>Casual words: <i>kids, cool, stuff, a lot of</i></li>
                    <li>Exclamation marks, jokes, short or unfinished sentences: <i>Wish you were here!</i></li></ul></div>
                    <div><h4>Formal 🎩</h4><ul>
                    <li>For reports, business letters, emails to adults you do not know well, speeches, signs, articles</li>
                    <li>Full words: <i>cannot, I am, we are</i></li>
                    <li>Exact, grown-up words: <i>children, impressive, supplies, many</i></li>
                    <li>Complete sentences, polite phrases, facts — no slang, no “!!!”</li></ul></div></div>
                    <div class="la-cols"><div><h4>To a friend</h4><p><i>Hey Leo! Can’t come Saturday — we’ve got my cousin’s wedding. Score a goal for me!</i></p></div>
                    <div><h4>To the coach</h4><p><i>Dear Coach Ellis, I am sorry, but I will miss Saturday’s game because of a family wedding. I will be back for practice on Tuesday.</i></p></div></div>
                    <div class="la-tip"><b>Middle ground:</b> a thank-you note to Grandma or an email to your own teacher can be warm <i>and</i> polite. Friendly does not mean sloppy, and formal does not mean cold.</div>`,
            },
            {
                h: 'Trade the word: informal ↔ formal',
                html: `<p>Turning informal writing into formal writing is often a matter of trading words.</p>
                    <table><tr><th>Informal</th><th>Formal</th><th>Informal</th><th>Formal</th></tr>
                    <tr><td>kids</td><td>children</td><td>got</td><td>received</td></tr>
                    <tr><td>a lot of, tons of</td><td>many, a great deal of</td><td>buy, grab</td><td>purchase</td></tr>
                    <tr><td>stuff</td><td>supplies, materials, belongings</td><td>find out</td><td>discover, learn</td></tr>
                    <tr><td>awesome, cool</td><td>impressive, excellent</td><td>fix up</td><td>repair</td></tr>
                    <tr><td>super, really</td><td>very, extremely</td><td>kind of</td><td>somewhat</td></tr>
                    <tr><td>pic, TV, info</td><td>photograph, television, information</td><td>gonna, wanna, gotta</td><td>going to, want to, must</td></tr>
                    <tr><td>yeah, OK</td><td>yes, acceptable</td><td>Mom, Dad</td><td>my mother, my father</td></tr>
                    <tr><td>Hi!</td><td>Dear Ms. Lopez:</td><td>See ya!</td><td>Sincerely,</td></tr></table>
                    <div class="la-rule">In formal writing, write out contractions: <i>can’t → cannot</i>, <i>don’t → do not</i>, <i>it’s → it is</i>, <i>we’re → we are</i>.</div>
                    <div class="la-warn"><b>The other way round:</b> stiff words make a friendly note sound like a robot. To a friend, <i>“I wish to inform you that I shall attend your party”</i> becomes <i>“I’ll be at your party!”</i></div>`,
            },
            {
                h: 'Match the voice to the form',
                html: `<p>Each <b>form</b> of writing has a usual voice. Think of a ladder from most relaxed to most formal:</p>
                    <table><tr><th>Form</th><th>Usual voice</th></tr>
                    <tr><td>text, note to a friend, diary, postcard, birthday card</td><td><b>Informal</b> — chatty, fun</td></tr>
                    <tr><td>thank-you note to a relative, letter to a pen pal, invitation to a friend</td><td><b>Friendly</b> — warm, but with complete sentences</td></tr>
                    <tr><td>email to your own teacher or coach</td><td><b>Polite</b> — a greeting, clear sentences, your name</td></tr>
                    <tr><td>report, news article, museum label, business letter, speech, email to an adult you have never met</td><td><b>Formal</b> — no slang, exact facts</td></tr></table>
                    <p>A story can use <b>any</b> voice — funny, spooky, serious — as long as it stays the same all the way through.</p>
                    <div class="la-tip"><b>Greetings and closings show the voice:</b> <i>Hi Maya! … See you soon!</i> (informal) · <i>Dear Grandma, … Love,</i> (friendly) · <i>Dear Mr. Kim, … Thank you,</i> (polite) · <i>Dear Mayor Chen: … Sincerely,</i> (formal).</div>`,
            },
            {
                h: 'Voice: the “you” on the page',
                html: `<p><b>Voice</b> is what makes writing sound like a real person who knows and cares about the topic. Readers can almost hear you talking.
                    Voice comes from three things: <span class="hl1">exact details only you would notice</span>, <span class="hl2">honest feelings</span>, and <span class="hl3">well-chosen words</span>.</p>
                    <div class="la-cols"><div><h4>Flat (no voice)</h4><p><i>My dog is funny.</i></p><p><i>The car trip was long.</i></p></div>
                    <div><h4>Strong voice</h4><p><i>My dog, Biscuit, sneezes every time she sees the mail carrier, as if she is allergic to letters.</i></p>
                    <p><i>After six hours in the back seat, I had counted 212 red cars.</i></p></div></div>
                    <p>Voices come in kinds: <b>playful</b>, <b>excited</b>, <b>serious</b>, <b>friendly</b>, <b>mysterious</b>, <b>formal</b>. A thank-you for a gift you longed for sounds excited; a memory of a grandparent who has died sounds serious and gentle; a report sounds formal.</p>
                    <div class="la-warn"><b>Strong voice is not the same as loud.</b> “The trip was really, really, REALLY long!!!” still has no voice. One exact detail beats three exclamation marks.</div>
                    <div class="la-tip"><b>Two different “voices”:</b> in grammar, <i>active voice</i> and <i>passive voice</i> are about how a sentence is built. In this lesson, <i>voice</i> means the personality of your writing.</div>`,
            },
            {
                h: 'Mood: the feeling you give the reader',
                html: `<p><b>Mood</b> is the feeling a reader gets from a piece. You build it with verbs, adjectives, and setting details.</p>
                    <table><tr><th>Mood</th><th>Words that build it</th></tr>
                    <tr><td><b>Cheerful</b></td><td>sunny, bright, giggled, skipped, sparkling, warm</td></tr>
                    <tr><td><b>Spooky</b></td><td>shadowy, creaked, whispered, damp, flickering, silent</td></tr>
                    <tr><td><b>Calm</b></td><td>gentle, drifted, soft, still, hummed, slowly</td></tr>
                    <tr><td><b>Tense</b></td><td>pounding, gripped, raced, sudden, sharp, “three seconds left”</td></tr></table>
                    <p>The same street can feel completely different:</p>
                    <div class="la-cols"><div><h4>Cheerful</h4><p><i>Sunlight <span class="hl1">sparkled</span> on Maple Street as kids <span class="hl1">skipped</span> past the <span class="hl1">bright</span> flower boxes.</i></p></div>
                    <div><h4>Spooky</h4><p><i>Fog <span class="hl4">crept</span> down Maple Street, and a gate <span class="hl4">creaked</span> somewhere in the <span class="hl4">shadows</span>.</i></p></div></div>`,
            },
            {
                h: 'Four voice problems — and staying in one voice',
                html: `<p>When you revise, hunt for these four problems:</p>
                    <table><tr><th>Problem</th><th>Example</th><th>Fix</th></tr>
                    <tr><td><b>Slang</b> in a formal piece</td><td>Letter to a company: <i>Your puzzle is so not cool, guys.</i></td><td><i>The puzzle was missing six pieces.</i></td></tr>
                    <tr><td><b>Too stiff</b> in a friendly piece</td><td>Text to a friend: <i>I shall attend your celebration.</i></td><td><i>I’ll be at your party!</i></td></tr>
                    <tr><td>A <b>joke</b> where it does not belong</td><td>Report on cows: <i>They’re always in the moo-d for food!</i></td><td>Cut it.</td></tr>
                    <tr><td><b>Information the reader does not need</b></td><td>Order letter: <i>My cousin got braces last week.</i></td><td>Cut it.</td></tr></table>
                    <div class="la-rule">Choose one voice and keep it from the first sentence to the last.</div>
                    <div class="la-warn"><b>Classic mistakes:</b> writing to a teacher or a company as if texting a friend · sounding like a robot to Grandma ·
                    “!!!” and “LOL” in a report · switching voice in the middle (a report that suddenly says <i>“that was pretty cool”</i>) ·
                    forgetting that a stranger does not know who “Max” is or where “my house” is · words that are too hard or too babyish for the reader.</div>`,
            },
            {
                h: 'Putting it together: one message, two readers',
                html: `<p>Here is the same news written for two different readers. Notice how the greeting, words, details, and closing all change.</p>
                    <div class="la-cols"><div><h4>To your best friend</h4><div class="la-model">Guess what?! My volcano won FIRST PLACE at the science fair! The judges loved the part where it fizzed over. Want to see my ribbon at recess?</div></div>
                    <div><h4>To the principal</h4><div class="la-model">Dear Principal Ortiz,<br>I am happy to tell you that my project on volcanoes won first place at the science fair. Thank you for supporting the fair and the students who entered.<br>Sincerely,<br>Maya Lopez</div></div></div>
                    <p><b>Your audience-and-voice checklist:</b></p>
                    <ol><li>Who is my reader? Why am I writing? What form is it?</li>
                    <li>Formal or informal? Choose the right greeting and closing.</li>
                    <li>Did I give every detail <i>this</i> reader needs (who, what, when, where)?</li>
                    <li>Did I cut slang (formal) or stiff words (friendly)? Did I cut jokes and facts that do not belong?</li>
                    <li>Does my piece have a real voice — exact details and honest feelings?</li>
                    <li>Read it aloud as the reader. Does it sound right <i>to them</i>?</li></ol>`,
            },
        ],
        summary: [
            { topic: 'Before writing', points: ['Audience: who reads it?', 'Purpose: persuade, inform, entertain (PIE)', 'Form: text, letter, report, speech…'] },
            { topic: 'Formal vs informal', points: ['Formal: full words, exact vocabulary, no slang', 'Informal: chatty, contractions, exclamations', 'Trade words: kids → children, got → received'] },
            { topic: 'Voice and mood', points: ['Voice = the real “you”: exact details + honest feelings', 'Mood = the feeling words create: cheerful, spooky, calm, tense'] },
            { topic: 'Voice problems', points: ['Slang in formal writing; stiff words to a friend', 'Jokes or unneeded information', 'Switching voice halfway through'] },
        ],
        examples: [
            {
                title: 'What is the purpose?', q: 'You are writing a flyer that asks families to donate old coats for the winter coat drive. Persuade, inform, or entertain?',
                steps: ['Ask: what do I want the reader to DO or FEEL?', 'I want families to give coats — to take action.', 'Writing that tries to get the reader to agree or act is persuasive.'],
                answer: '<b>Persuade</b>',
            },
            {
                title: 'Formal or informal?', q: '(A) “Wanna come see my hamster? She’s super cute!” (B) “The animal shelter is open from noon to 6 p.m. on weekends.”',
                steps: ['(A) has “Wanna,” “She’s,” and “super” — chatty words and a contraction, like talking to a friend.', '(B) uses full words and exact facts, like a sign or a notice.'],
                answer: '(A) <b>informal</b>; (B) <b>formal</b>',
            },
            {
                title: 'Which sentence fits the voice?', q: 'A report on owls begins: “Owls hunt mostly at night.” Which sentence comes next? (A) “Owls are kinda freaky, LOL.” (B) “Their large eyes collect light, which helps them see in the dark.” (C) “My neighbor has an owl clock in her kitchen.”',
                steps: ['A report is formal and sticks to facts about the topic.', '(A) uses slang — wrong voice.', '(C) is personal information the reader does not need.', '(B) is a formal, on-topic fact.'],
                answer: '<b>(B)</b>',
            },
            {
                title: 'Find the voice-breaker', q: 'A sign at the aquarium: 1 Sea otters live along the Pacific coast. 2 They float on their backs to eat. 3 Otters use rocks to crack open shellfish. 4 They’re, like, the most adorable things ever!!! 5 Thick fur keeps them warm in cold water.',
                steps: ['The sign is formal: it gives facts in full sentences.', 'Sentence 4 uses “like” and “!!!” — chatty and excited.', 'Every other sentence is a calm fact.'],
                answer: 'Sentence <b>4</b>',
            },
            {
                title: 'Name the problem', q: 'A letter to a pet store: “Dear Manager: Do you sell heated rocks for lizards? <u>My lizard’s name is Ziggy and he likes grapes.</u> Please let me know the price.”',
                steps: ['The store manager needs to know what the writer wants to buy and that a price is needed.', 'The lizard’s name and favorite food do not help answer the question.', 'It is not slang, not stiff, and not a joke — it is extra information.'],
                answer: '<b>Information the reader does not need</b>',
            },
            {
                title: 'Make it formal', q: 'Rewrite for a report: “The <u>kids</u> <u>couldn’t</u> believe how <u>huge</u> the dinosaur was.” Word box: <i>children, enormous</i>',
                steps: ['Trade the casual word: kids → children.', 'Write out the contraction: couldn’t → could not.', 'Trade huge → enormous.'],
                answer: '<b>The children could not believe how enormous the dinosaur was.</b>',
            },
            {
                title: 'One message, two readers', q: 'News: the class garden grew 40 pumpkins. Write one sentence for your cousin and one for the school newsletter.',
                steps: ['Cousin: informal, excited, a fun detail.', 'Newsletter: formal, exact facts, full words, no slang.'],
                answer: 'Cousin: <i>Our garden grew 40 pumpkins — one is as big as a beach ball!</i> · Newsletter: <i>The fourth-grade garden produced 40 pumpkins this fall.</i>',
            },
        ],
        practice: [
            {
                id: 'purpose', name: 'What is your purpose?', level: 1,
                directions: 'What is your main purpose for each writing job? Choose persuade, inform, or entertain.',
                gen(rng) {
                    const [job, p] = rng.pick(PURPOSE);
                    return {
                        q: `You are writing ${job}.`,
                        ans: LA.mc(null, p, ['Persuade', 'Inform', 'Entertain'], { keepOrder: true, inline: true }),
                        hint: 'Ask: do I want the reader to agree or act, to learn something, or to enjoy it?',
                        sol: `${p}. ${PURPOSE_WHY[p]}`,
                    };
                },
            },
            {
                id: 'formal-informal', name: 'Formal or informal?', level: 1,
                directions: 'Is each sentence formal or informal? Choose one.',
                gen(rng) {
                    const f = rng.bool();
                    const s = rng.pick(f ? FORMAL : INFORMAL);
                    return {
                        q: s,
                        ans: LA.mc(null, f ? 'Formal' : 'Informal', ['Formal', 'Informal'], { keepOrder: true, inline: true }),
                        hint: 'Look for contractions, slang, “!!!” and chatty words (informal) — or full words, exact facts, and polite phrases (formal).',
                        sol: f ? 'Formal: it uses full words, exact facts or polite phrases, and no slang.' : 'Informal: it sounds like friendly talk, with casual words, contractions, or exclamations.',
                    };
                },
            },
            {
                id: 'which-voice', name: 'Which voice fits the job?', level: 1,
                directions: 'Should each piece of writing use a formal or an informal voice? Choose one.',
                gen(rng) {
                    const f = rng.bool(19 / 37);
                    const job = rng.pick(f ? JOBS_FOR : JOBS_INF);
                    return {
                        q: `You are writing ${job}.`,
                        ans: LA.mc(null, f ? 'Formal' : 'Informal', ['Formal', 'Informal'], { keepOrder: true, inline: true }),
                        hint: 'Is the reader someone you know well, writing just for fun? Or is it a stranger, an official, or a school or public piece?',
                        sol: f ? 'Formal: the reader is an adult you do not know well, an official, or the public — or it is a school report or sign.' : 'Informal: the reader is a friend or family member, so a chatty voice fits.',
                    };
                },
            },
            {
                id: 'audience', name: 'Who is the audience?', level: 1,
                directions: 'Read each piece of writing. Who is the most likely reader? Choose one.',
                gen(rng) {
                    const [piece, right, wrong] = rng.pick(AUD);
                    return {
                        q: `<i>${piece}</i>`,
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Look at the greeting, how easy or hard the words are, and what the reader is asked to know or do.',
                        sol: `The writer is speaking to ${right}: the words, details, and voice are chosen for that reader.`,
                    };
                },
            },
            {
                id: 'trade-word', name: 'Trade the word', level: 2,
                directions: 'Choose the word or words that fit formal writing.',
                gen(rng) {
                    const i = rng.int(0, TRADE.length - 1);
                    const [form, inf, inf2, frame] = TRADE[i];
                    if (rng.bool()) {
                        return {
                            topic: 'trade-' + i,
                            q: `In a report: ${frame.replace('___', LA.blank)}`,
                            ans: LA.mc(rng, form, [inf, inf2]),
                            hint: 'A report needs exact, grown-up words — no slang.',
                            sol: `<b>${form}</b> is the formal choice. “${inf}” and “${inf2}” are casual words for talking with friends.`,
                        };
                    }
                    const others = rng.sample(TRADE.filter((_, k) => k !== i), 2).map(t => t[0]);
                    return {
                        topic: 'trade-' + i,
                        q: `Which is the formal partner of the informal word or phrase <b>${inf}</b>?`,
                        ans: LA.mc(rng, form, others),
                        hint: `Find the choice that means the same as “${inf}.” Try it in a sentence.`,
                        sol: `<b>${form}</b> means the same as “${inf}” but sounds formal. The other choices have different meanings.`,
                    };
                },
            },
            {
                id: 'fits-voice', name: 'Which sentence fits?', level: 2,
                directions: 'Read the beginning of each piece. Choose the next sentence that keeps the same voice and stays on topic.',
                gen(rng) {
                    const [form, open, right, w1, w2] = rng.pick(FITS);
                    return {
                        q: `<b>${LA.cap(form)}:</b> <i>${open}</i>`,
                        ans: LA.mc(rng, right, [w1, w2]),
                        hint: `What voice does ${form} need? Throw out the choice in the wrong voice and the one the reader does not need.`,
                        sol: `This sentence keeps the voice that ${form} needs and stays on its purpose. One wrong choice switches to the wrong voice; the other is something this reader does not need.`,
                    };
                },
            },
            {
                id: 'stronger-voice', name: 'Which has stronger voice?', level: 2,
                directions: 'Both sentences say the same thing. Choose the one with the stronger voice.',
                gen(rng) {
                    const [flat, strong] = rng.pick(VOICE);
                    return {
                        q: 'Which sentence has the stronger voice?',
                        ans: LA.mc(rng, strong, [flat]),
                        hint: 'Which one has exact details that only this writer would notice — so you can picture it?',
                        sol: `The stronger sentence shows exact, personal details. “${flat}” only tells, so it could have been written by anyone.`,
                    };
                },
            },
            {
                id: 'mood', name: 'Name the mood', level: 2,
                directions: 'What mood does each sentence create? Choose one.',
                gen(rng) {
                    const [m, s, clues] = rng.pick(MOOD);
                    return {
                        q: `<i>${s}</i>`,
                        ans: LA.mc(null, m, MOODS, { keepOrder: true, inline: true }),
                        hint: 'Look at the verbs and describing words. Are they bright, creepy, soft, or fast and nervous?',
                        sol: `${LA.cap(m)}: words such as <i>${clues.join(', ')}</i> are ${MOOD_HINT[m]}.`,
                    };
                },
            },
            {
                id: 'missing-info', name: 'What is missing for this reader?', level: 2,
                directions: 'Read each message. Choose the information the reader needs but does NOT get.',
                gen(rng) {
                    const [what, text, missing, p1, p2] = rng.pick(MISSING);
                    return {
                        q: `<b>${what}:</b> <i>${text}</i>`,
                        ans: LA.mc(rng, missing, [p1, p2]),
                        hint: 'Pretend you are the reader. What question would you still have to ask? Cross out what the message already tells you.',
                        sol: `The message never tells ${missing}. It already gives ${p1} and ${p2}.`,
                    };
                },
            },
            {
                id: 'voice-breaker', name: 'Find the voice-breaker', level: 3,
                directions: 'Each piece is written in one voice, but one sentence breaks it. Write the number of that sentence.',
                gen(rng) {
                    const i = rng.int(0, BREAK.length - 1);
                    const [form, voice, good, bad, why] = BREAK[i];
                    const pos = rng.int(1, 4);
                    const all = good.slice();
                    all.splice(pos, 0, bad);
                    return {
                        topic: 'brk-' + i,
                        q: `<b>${form}</b> (${voice} voice): ` + all.map((s, k) => `<b>${k + 1}</b> ${s}`).join(' '),
                        ans: LA.text(String(pos + 1), [String(pos + 1)]),
                        hint: voice === 'formal' ? 'This piece is formal. Which sentence sounds chatty, slangy, or jokey?' : 'This piece is friendly. Which sentence sounds stiff, like a report or a business letter?',
                        sol: `Sentence ${pos + 1} breaks the ${voice} voice: ${why}.`,
                    };
                },
            },
            {
                id: 'name-problem', name: 'Name the voice problem', level: 3,
                directions: 'What is wrong with the underlined part? Choose one.',
                gen(rng) {
                    const i = rng.int(0, PROBLEMS.length - 1);
                    const [k, form, text] = PROBLEMS[i];
                    return {
                        topic: 'prob-' + i,
                        q: `In ${form}: <i>${text}</i>`,
                        ans: LA.mc(null, PROB[k], PROB, { keepOrder: true }),
                        hint: 'First decide: should this piece be formal or friendly? Then ask whether the underlined part is slang, stiff, a joke, or simply not needed.',
                        sol: PROB_WHY[k],
                    };
                },
            },
            {
                id: 'make-formal', name: 'Make it formal', level: 3,
                directions: 'Rewrite each sentence for a school report. Trade each underlined casual word for a formal word from the word box, and write out every underlined contraction.',
                gen(rng) {
                    const src = rng.pick(MF);
                    const m = makeFormal(src);
                    const box = m.box.length ? `<br>Word box: <i>${rng.shuffle(m.box).join(', ')}</i>` : '<br>(Write out the contraction.)';
                    return {
                        q: m.informal + box,
                        ans: LA.rewrite(m.formal, m.accept),
                        hint: 'Match each underlined word to the box word that means the same. Turn each contraction into two words.',
                        sol: m.parts.map(([a, b]) => `${a} → ${b}`).join('; ') + '. The sentence now sounds formal.',
                    };
                },
            },
            {
                id: 'make-friendly', name: 'Make it friendly', level: 3,
                directions: 'Each sentence sounds too stiff for its reader. Rewrite it in a friendly voice. Keep the same message.',
                gen(rng) {
                    const [reader, stiff, sample] = rng.pick(FRIENDLY);
                    return {
                        q: `In ${reader}: <i>${stiff}</i>`,
                        ans: LA.open(sample, ['Keeps the same message', 'Sounds like me talking to someone I know well', 'Uses everyday words instead of stiff ones (contractions are fine)', 'Has correct capitals and end punctuation'], { lines: 2 }),
                        hint: 'How would you say this out loud to this person? Swap long, stiff words for everyday ones.',
                        sol: 'Compare with the sample. Many friendly versions are right, as long as the message stays the same.',
                    };
                },
            },
            {
                id: 'two-readers', name: 'One message, two readers', level: 3,
                directions: 'Write the same news twice: once for each reader. Plan in the organizer first.',
                gen(rng) {
                    const t = rng.pick(TWO);
                    return {
                        q: `<b>News:</b> ${t.news} Write a short message (2–4 sentences) to <b>${t.a}</b>. Then write one to <b>${t.b}</b>.`,
                        ans: LA.open(`<b>To ${t.a}:</b><br>${t.sa}<br><br><b>To ${t.b}:</b><br>${t.sb}`,
                            ['Message 1 is friendly: chatty words and a fun detail', 'Message 2 is formal: a polite greeting, full words, no slang, and a closing', 'Each message gives the details that reader needs', 'Both messages share the same news', 'Each message keeps one voice all the way through'],
                            { lines: 10, organizer: TWO_ORG }),
                        hint: 'For each reader ask: How well do I know them? What do they need to know? What do I want them to do?',
                        sol: 'Compare with the samples and the checklist. Your details may be different.',
                    };
                },
            },
        ],
        assignment: [
            ['purpose', 4], ['formal-informal', 5], ['which-voice', 3], ['audience', 3],
            ['trade-word', 4], ['fits-voice', 3], ['stronger-voice', 3], ['mood', 3], ['missing-info', 2],
            ['voice-breaker', 3], ['name-problem', 3], ['make-formal', 4], ['make-friendly', 2], ['two-readers', 1],
        ],
    });
})();
