/* Writing · Step 16 · Stronger Arguments: Claims, Evidence & the Other Side */
(function () {
    'use strict';
    const lc = s => s.charAt(0).toLowerCase() + s.slice(1);

    // ── Claims with two reasons (r), matching evidence (e), two other-side points (o) and the reply to each (y). ──
    const CLAIMS = [
        { c: 'Our school should start at 8:30 instead of 7:45.',
          r: ['Students would get more sleep.', 'Fewer students would arrive late.'],
          e: ['Sleep experts recommend that children ages 6 to 12 sleep 9 to 12 hours a night.', 'Last month, our school office recorded 140 late arrivals before 8:00 a.m.'],
          o: ['A later start means school would end later, too.', 'Buses would have to change their schedules.'],
          y: ['School would end only 45 minutes later, which still leaves time for sports and homework before dark.', 'The bus company has said it could shift every route by 45 minutes without hiring more drivers.'],
          close: 'A later start would help students arrive rested and on time.' },
        { c: 'Every classroom should have a class pet.',
          r: ['Caring for a pet teaches responsibility.', 'Pets help students feel calm.'],
          e: ['In Room 6, students take turns feeding the class guinea pig, and no one has missed a day all year.', 'Our school counselor says that petting or watching an animal can help children relax.'],
          o: ['Some students are allergic to animals.', 'No one would take care of the pet over the holidays.'],
          y: ['Fish, turtles, and lizards have no fur, so they rarely cause allergies.', 'Families could sign up to take the pet home over breaks, as Room 6 already does.'],
          close: 'A class pet would make every classroom calmer and more responsible.' },
        { c: 'Homework should be limited to thirty minutes a night.',
          r: ['Kids need time to play and move.', 'Long homework assignments can cause stress.'],
          e: ['Doctors recommend that children get at least 60 minutes of physical activity every day.', 'In a survey of our fifth grade, two out of three students said homework made them feel stressed.'],
          o: ['Homework helps students practice their skills.', 'Some subjects need more than thirty minutes.'],
          y: ['Thirty minutes is still enough time to practice the most important skills each night.', 'Teachers could spread long projects over several nights so that no single night runs over thirty minutes.'],
          close: 'A thirty-minute limit would keep students practicing without wearing them out.' },
        { c: 'Our town should add bike lanes on Main Street.',
          r: ['Bike lanes make riding safer.', 'More people would ride bikes instead of driving.'],
          e: ['After the next town painted bike lanes, the number of bike crashes there dropped by half in one year.', 'In a survey of 200 families at our school, 80 said they would bike to school if there were bike lanes.'],
          o: ['Bike lanes would take away parking spaces.', 'Bike lanes cost money.'],
          y: ['The parking garage on Elm Street is only one block away, and it is never full.', 'The town engineer says a state program would pay for most of the cost.'],
          close: 'Bike lanes would make Main Street safer and less crowded.' },
        { c: 'Students should help plan the school lunch menu.',
          r: ['Less food would be wasted.', 'Students would learn about healthy eating.'],
          e: ['Last week, the cafeteria threw away 40 pounds of untouched vegetables.', 'The school dietitian says that children who help plan meals are more likely to try new foods.'],
          o: ['Kids would choose only pizza and fries.', 'Planning menus would take up class time.'],
          y: ['The menu team would still have to follow the school’s nutrition rules, so every meal would include fruits and vegetables.', 'The menu team could meet once a month during lunch, so no class time would be lost.'],
          close: 'A student menu team would mean less waste and healthier eaters.' },
        { c: 'Phones should stay in lockers during the school day.',
          r: ['Phones distract students during lessons.', 'Students would talk with each other face to face more.'],
          e: ['Our teacher counted 25 times that phones buzzed during one math lesson.', 'At Lincoln School, where phones stay in lockers, teachers say students chat and play together more at lunch.'],
          o: ['Parents need to reach their children in an emergency.', 'Phones can be useful for looking things up.'],
          y: ['Parents can always call the school office, which can find any student in minutes.', 'Every classroom already has tablets for research, so phones are not needed for that.'],
          close: 'Putting phones away would help students focus and connect.' },
        { c: 'Our school should start a paper recycling program.',
          r: ['Classrooms throw away a lot of paper.', 'Recycling paper saves trees.'],
          e: ['In one week, our class filled three bags of trash, and most of it was paper.', 'Making new paper from recycled paper uses fewer trees than making it from fresh wood.'],
          o: ['Sorting trash would take too much time.', 'Recycling bins cost money.'],
          y: ['Each classroom needs only one blue bin, and dropping paper into it takes no extra time.', 'The city recycling program has offered to give our school bins for free.'],
          close: 'A recycling program would cut our trash and protect trees.' },
        { c: 'Kids should earn an allowance by doing chores.',
          r: ['An allowance teaches kids how to handle money.', 'Families get more help at home.'],
          e: ['My cousin saved her chore money for six months and bought her own bike.', 'A survey of families in our class found that kids who earn an allowance do an average of four chores a week.'],
          o: ['Kids should help at home without being paid.', 'Some families cannot afford an allowance.'],
          y: ['Kids can still do everyday chores for free, and the allowance can be for extra jobs.', 'An allowance can be small; even a dollar a week teaches kids to save and plan.'],
          close: 'Earning an allowance teaches kids skills they will use all their lives.' },
        { c: 'Our town should plant more trees.',
          r: ['Trees cool down hot streets.', 'Trees give homes to wildlife.'],
          e: ['Scientists have measured that shaded streets can be many degrees cooler than sunny streets in summer.', 'A park ranger told our class that one old oak tree can feed and shelter hundreds of kinds of insects and birds.'],
          o: ['Trees cost money to plant and care for.', 'Falling leaves make a mess.'],
          y: ['Volunteers from three neighborhood groups have offered to plant and water the trees for free.', 'The leaves can be collected and turned into compost for the town gardens.'],
          close: 'More trees would make our town cooler and full of life.' },
        { c: 'The public library should open on Sundays.',
          r: ['Many families work all week.', 'Students need a quiet place to study before Monday tests.'],
          e: ['In a survey at the library desk, 60 families said Sunday was their only free day.', 'Our librarian says the study tables are full every Saturday afternoon, with people waiting for a seat.'],
          o: ['Opening on Sundays would cost more money for staff.', 'Library workers need a day off.'],
          y: ['The library could close on Monday mornings, when very few people visit, to balance the cost.', 'Workers could take turns, so each person still gets two days off every week.'],
          close: 'Sunday hours would let every family use the library.' },
        { c: 'Every student should learn to play an instrument.',
          r: ['Learning an instrument teaches kids not to give up.', 'Playing music builds teamwork.'],
          e: ['Our band teacher says that most beginners sound squeaky for months but keep improving if they stick with it.', 'In our school band, all forty players must listen to each other to stay together.'],
          o: ['Instruments are expensive.', 'Not everyone likes music.'],
          y: ['The school owns thirty instruments that students can borrow for free.', 'With choices from drums to violin, most students can find an instrument they enjoy.'],
          close: 'Learning an instrument would help every student grow.' },
        { c: 'Recess should be ten minutes longer.',
          r: ['Kids focus better after active play.', 'Recess helps students build friendships.'],
          e: ['Our school nurse says that running and playing help children’s brains get ready to learn.', 'At recess last week, two classes worked together to plan a kickball tournament.'],
          o: ['A longer recess means less time for learning.', 'More kids might get hurt on the playground.'],
          y: ['The ten extra minutes would come from end-of-day cleanup time, not from lessons.', 'The school could add one more playground helper so that every area is watched.'],
          close: 'A longer recess would help us learn and get along.' },
        { c: 'Plastic shopping bags should be banned in our town.',
          r: ['Plastic bags harm wildlife.', 'Plastic bags create litter.'],
          e: ['Sea turtles can mistake floating plastic bags for jellyfish and eat them.', 'At our park clean-up, volunteers picked up 300 plastic bags in two hours.'],
          o: ['Shoppers need bags to carry their groceries.', 'Some people reuse plastic bags as trash bags.'],
          y: ['Shoppers can use cloth bags, which last for years and can be washed.', 'Paper bags and compostable bags can line trash cans, too.'],
          close: 'Banning plastic bags would protect animals and keep our town clean.' },
        { c: 'Our school should take more field trips.',
          r: ['Students remember what they see in person.', 'Trips show how school subjects are used in real jobs.'],
          e: ['After our trip to the aquarium, our class scored higher on the ocean test than on any other science test.', 'At the bakery, the baker showed us how she uses fractions to double her recipes.'],
          o: ['Field trips cost too much.', 'Trips take time away from lessons.'],
          y: ['Many museums and parks offer free days for school groups.', 'A trip can be a lesson: students write, measure, and ask questions the whole time.'],
          close: 'More field trips would make learning real and memorable.' },
        { c: 'The school vending machines should sell only healthy snacks.',
          r: ['Healthy snacks give students steady energy.', 'Healthy snacks help prevent cavities.'],
          e: ['Our school nurse says that fruit and nuts keep energy steady longer than candy does.', 'A dentist who visited our class explained that sticky, sugary snacks are a major cause of cavities.'],
          o: ['Students will just bring junk food from home.', 'The school would earn less money.'],
          y: ['Even if a few students do, most will choose the healthy snacks that are easy to buy at school.', 'The middle school earned almost the same amount after it switched, because students bought more water and fruit.'],
          close: 'Healthy vending machines would keep students energized and their teeth strong.' },
        { c: 'Students should still learn cursive.',
          r: ['Cursive helps people read old letters and documents.', 'Writing by hand can help people remember.'],
          e: ['Many historical documents and old family letters are written in cursive.', 'Some scientists who study learning say that writing notes by hand helps people remember what they wrote.'],
          o: ['People type more than they write today.', 'Learning cursive takes time.'],
          y: ['People still need to sign their names and read handwritten notes and cards.', 'Ten minutes a day for one school year is enough for most students to learn cursive.'],
          close: 'Cursive is a skill that still opens doors to the past and helps us learn.' },
        { c: 'Summer vacation should be shorter, with more breaks during the school year.',
          r: ['Students forget less over short breaks.', 'More breaks would let families travel at different times of year.'],
          e: ['Teachers at our school spend the first three weeks of fall reviewing what students forgot over the summer.', 'My family can never take a trip in summer because my mom’s job is busiest then.'],
          o: ['Kids love long summers.', 'Summer camps need a long summer.'],
          y: ['Students would still have a six-week summer, plus week-long breaks in the fall and spring.', 'Camps could also run during the new fall and spring breaks.'],
          close: 'A shorter summer with more breaks would help students learn and families travel.' },
        { c: 'Our school should plant a vegetable garden.',
          r: ['Students would learn science hands-on.', 'Kids eat more vegetables when they grow them.'],
          e: ['At Oak School, students measure their garden plants every week for science class.', 'The school nurse says children are more likely to try a vegetable they helped grow.'],
          o: ['No one would water the garden in summer.', 'A garden would cost too much.'],
          y: ['Families could sign up to water it for one summer week each, as the neighborhood garden does.', 'A local hardware store has offered to donate soil and seeds.'],
          close: 'A school garden would grow scientists and healthy eaters.' },
        { c: 'Students should help write their classroom rules.',
          r: ['Students follow rules they helped make.', 'Making rules teaches students to listen to each other.'],
          e: ['When Room 4 wrote its own rules in September, the number of reminders the teacher gave dropped by half.', 'Our principal says class meetings teach students to listen to every side before deciding.'],
          o: ['Kids might make rules that are too easy.', 'Writing rules would take class time.'],
          y: ['The teacher would still approve every rule before it is posted.', 'One twenty-minute class meeting at the start of the year is enough to write the rules.'],
          close: 'Rules written together are rules followed together.' },
        { c: 'Our town should turn the empty lot on Oak Street into a playground.',
          r: ['Young children in the neighborhood have nowhere nearby to play.', 'A playground would bring neighbors together.'],
          e: ['The closest playground is two miles away, across a busy highway.', 'When the next town opened a playground, neighbors started a summer picnic there that 200 people now attend.'],
          o: ['The lot could be used for a store that pays taxes.', 'A playground needs care and repairs.'],
          y: ['The town already has three empty stores on Main Street that need renters.', 'The neighborhood association has promised to hold two clean-up days every year.'],
          close: 'A playground on Oak Street would give children a safe place to play and bring neighbors together.' },
    ];
    const paragraph = (C, k) => [C.c, `One important reason is that ${lc(C.r[k])}`, C.e[k], `Some people argue that ${lc(C.o[k])}`, `However, ${lc(C.y[k])}`, C.close];

    // ── Claim, fact, or taste? ──
    const CFT = {
        Claim: [
            'Our school should start at 8:30 instead of 7:45.', 'Every classroom should have a class pet.', 'Homework should be limited to thirty minutes a night.',
            'Zoos do more good than harm.', 'Students should help plan the school lunch menu.', 'Phones belong in lockers during lessons.',
            'Every child should learn to play an instrument.', 'Cursive is still worth learning.', 'Plastic bags should be banned in our town.',
            'Kids should earn pocket money by doing chores.', 'Our town needs more bike lanes.', 'The library should open on Sundays.',
            'Team sports are good for children.', 'School uniforms help students focus.', 'Summer vacation should be shorter, with more breaks during the year.',
            'Cities should plant more trees.', 'Vending machines at school should sell only healthy snacks.', 'Students should have a say in classroom rules.',
            'Field trips are worth the time they take away from class.', 'Video games can teach useful skills.', 'Fourth graders are old enough to walk to school alone.',
        ],
        Fact: [
            'Our school library has 9,000 books.', 'The school day starts at 7:45 a.m.', 'Water freezes at 32 degrees Fahrenheit.', 'Our town has two public pools.',
            'A soccer team has eleven players on the field.', 'Spiders have eight legs.', 'The Mississippi River flows into the Gulf of Mexico.',
            'Our class collected 412 cans for the food drive.', 'The museum is closed on Mondays.', 'Bees make honey from the nectar of flowers.',
            'Earth travels around the sun once a year.', 'The city council meets on the first Tuesday of each month.', 'Our school has three recess periods.',
            'Main Street has no bike lanes.', 'A violin has four strings.', 'Mount Everest is the tallest mountain above sea level.',
            'Our cafeteria serves lunch from 11:00 to 1:00.', 'Tadpoles grow into frogs.', 'George Washington was the first president of the United States.',
            'The town pool closed in 2019.',
        ],
        Taste: [
            'I like pizza better than tacos.', 'My favorite color is green.', 'I love the smell of rain.', 'I enjoy playing chess more than checkers.',
            'I prefer reading mysteries to reading fantasy.', 'I like winter more than summer.', 'My favorite animal is the otter.', 'I love my grandma’s banana bread.',
            'I like to listen to music while I draw.', 'I would rather swim than run.', 'I enjoy rainy Saturdays.', 'My favorite subject is science.',
            'I like peanut butter on my apples.', 'I like the sound of the ocean.', 'I love wearing my striped socks.', 'I prefer cats to dogs.',
            'Comic books are my favorite thing to read.', 'I like sitting by the window in class.', 'Purple is my favorite color.', 'I would rather go camping than go to the beach.',
        ],
    };
    const CFT_WHY = {
        Claim: 'Claim: a sensible person could disagree, and you could argue for it with reasons and evidence.',
        Fact: 'Fact: it can be checked or proved, so there is nothing to argue about.',
        Taste: 'Taste: it tells only what this person likes. Reasons will not change someone’s taste, so it is not worth arguing.',
    };

    // ── What kind of evidence? ──
    const EVKINDS = ['Fact or number', 'Expert', 'Example', 'Personal experience'];
    const EVID = [
        [0, 'A survey of 300 students at our school found that 210 walk or bike to school.'],
        [0, 'The city recorded 45 car crashes on Elm Street last year.'],
        [0, 'The cafeteria’s records show that our school throws away about 50 pounds of food every day.'],
        [0, 'The library has 12,000 books but only four computers.'],
        [0, 'In our town, the average summer high temperature is 88 degrees.'],
        [0, 'Last year, 64 of the 80 students who joined the reading challenge finished it.'],
        [0, 'The playground equipment is 30 years old.'],
        [0, 'A new crosswalk sign costs about $500.'],
        [0, 'The school bus arrives at 7:05 a.m., more than an hour before class starts.'],
        [0, 'Two out of three students in our survey said they would join a chess club.'],
        [0, 'The town pool closed in 2019 and has not reopened.'],
        [0, 'Our class collected 412 cans in one week.'],
        [1, 'Dr. Amy Chen, a children’s sleep doctor, says that tired students have trouble paying attention.'],
        [1, 'Our school nurse explains that drinking water helps students think clearly.'],
        [1, 'A park ranger told our class that dogs off their leashes can scare nesting birds.'],
        [1, 'The town’s traffic engineer says that speed bumps make drivers slow down near schools.'],
        [1, 'According to our librarian, students who read every day become stronger writers.'],
        [1, 'Coach Ellis, who has trained young athletes for many years, says stretching helps prevent injuries.'],
        [1, 'A dentist who visited our class said that sugary drinks are a leading cause of cavities.'],
        [1, 'Dr. Raj Patel, a scientist who studies bees, says that planting flowers helps bees survive.'],
        [1, 'The fire chief says that every home should have working smoke alarms.'],
        [1, 'Our music teacher, who has played in an orchestra, says that practicing a little every day works better than practicing a lot once a week.'],
        [1, 'A wildlife expert at the zoo explained that plastic bags can harm sea turtles.'],
        [1, 'The school counselor says that kids who play outside every day are often calmer in class.'],
        [2, 'For example, after Pine School started a garden, students there began eating more vegetables at lunch.'],
        [2, 'When the next town added bike lanes, many families there began biking to the farmers market.'],
        [2, 'For instance, Room 6 has a class turtle, and students take turns feeding it each day.'],
        [2, 'Oak Street Library began opening on Sundays, and its Sunday story hour is now its busiest event.'],
        [2, 'For example, one middle school moved its start time later, and fewer of its students were late.'],
        [2, 'Riverside Elementary set up a buddy bench, and its recess helpers say fewer students play alone now.'],
        [2, 'For instance, the town of Maple Grove banned plastic bags, and volunteers there found less litter along the river.'],
        [2, 'When Lincoln School put phones in lockers during class, its teachers reported fewer interruptions.'],
        [2, 'For example, the town soccer club lends cleats to new players so that anyone can join.'],
        [2, 'After the town planted trees along Main Street, shop owners there noticed more people walking by in summer.'],
        [2, 'For instance, the high school’s recycling club now collects paper from every classroom each Friday.'],
        [2, 'Hillside School began a reading-buddy program, and its first graders now ask to read aloud.'],
        [3, 'Last year, I was late to school eight times because the bus came so early.'],
        [3, 'When I started biking to school, I felt more awake in class.'],
        [3, 'My little brother tried kale for the first time because he grew it himself.'],
        [3, 'I have seen cars speed past our school every morning while I wait at the corner.'],
        [3, 'When my family visited the science museum, I learned more in one day than in a week of reading.'],
        [3, 'I used to feel lonely at recess until I joined a kickball game.'],
        [3, 'When I read before bed, I fall asleep faster.'],
        [3, 'My grandmother taught me cursive, and now I can read her old letters.'],
        [3, 'Last summer, I forgot almost all of my multiplication facts.'],
        [3, 'When our cat got sick, I learned how much it costs to take care of a pet.'],
        [3, 'I tried studying with loud music on and found that I remembered less.'],
        [3, 'My friends and I picked up two bags of litter at the park last Saturday.'],
    ];
    const EV_WHY = [
        'It gives numbers or facts that can be checked.',
        'It tells what a person with special knowledge or training says.',
        'It describes a specific case — another place, group, or person — that shows the reason is true.',
        'It tells what happened to the writer (I, my).',
    ];

    // ── Overgeneralizations: [sentence, too-strong word, careful word(s), fixed sentence] ──
    const OG = [
        ['All dogs love to swim.', 'All', 'Many', 'Many dogs love to swim.'],
        ['Everybody hates rainy days.', 'Everybody', 'Many people', 'Many people hate rainy days.'],
        ['Kids always forget their lunch money.', 'always', 'sometimes', 'Kids sometimes forget their lunch money.'],
        ['Video games are always a waste of time.', 'always', 'sometimes', 'Video games are sometimes a waste of time.'],
        ['Cats never come when you call them.', 'never', 'rarely', 'Cats rarely come when you call them.'],
        ['All teenagers stay up too late.', 'All', 'Many', 'Many teenagers stay up too late.'],
        ['Summer is always too hot for sports.', 'always', 'often', 'Summer is often too hot for sports.'],
        ['Rainy days are always boring.', 'always', 'sometimes', 'Rainy days are sometimes boring.'],
        ['All snakes are dangerous.', 'All', 'Some', 'Some snakes are dangerous.'],
        ['Fast food is never healthy.', 'never', 'rarely', 'Fast food is rarely healthy.'],
        ['All of the students agree with the new rule.', 'All', 'Most', 'Most of the students agree with the new rule.'],
        ['Kids never read for fun anymore.', 'never', 'rarely', 'Kids rarely read for fun anymore.'],
        ['Everyone in our town drives to work.', 'Everyone', 'Many people', 'Many people in our town drive to work.'],
        ['Buses are always late.', 'always', 'often', 'Buses are often late.'],
        ['All birds can fly.', 'All', 'Most', 'Most birds can fly.'],
        ['Teachers always give too much homework.', 'always', 'sometimes', 'Teachers sometimes give too much homework.'],
        ['The park is totally empty in winter.', 'totally', 'almost', 'The park is almost empty in winter.'],
        ['Nobody uses the old playground.', 'Nobody', 'Few people', 'Few people use the old playground.'],
        ['Every kid wants a phone.', 'Every', 'Many kids', 'Many kids want a phone.'],
        ['Cafeteria food never tastes good.', 'never', 'rarely', 'Cafeteria food rarely tastes good.'],
        ['All of my classmates love recess.', 'All', 'Most', 'Most of my classmates love recess.'],
        ['Sports teams always need more players.', 'always', 'often', 'Sports teams often need more players.'],
        ['Everybody loves pizza.', 'Everybody', 'Most people', 'Most people love pizza.'],
        ['Mondays are always the hardest day of the week.', 'always', 'often', 'Mondays are often the hardest day of the week.'],
        ['All fourth graders dislike fractions.', 'All', 'Some', 'Some fourth graders dislike fractions.'],
        ['Board games are never exciting.', 'never', 'rarely', 'Board games are rarely exciting.'],
        ['Kids always leave their bikes in the driveway.', 'always', 'sometimes', 'Kids sometimes leave their bikes in the driveway.'],
        ['Shoppers never bring their own bags.', 'never', 'rarely', 'Shoppers rarely bring their own bags.'],
        ['All of the trees in the park are sick.', 'All', 'Some', 'Some of the trees in the park are sick.'],
        ['Everyone at school is talking about the new principal.', 'Everyone', 'Many students', 'Many students at school are talking about the new principal.'],
        ['Movies are always better than books.', 'always', 'sometimes', 'Movies are sometimes better than books.'],
        ['The bus is always crowded.', 'always', 'usually', 'The bus is usually crowded.'],
        ['All of the students in Room 4 finished the test early.', 'All', 'Many', 'Many of the students in Room 4 finished the test early.'],
        ['Thunderstorms always knock out the power.', 'always', 'sometimes', 'Thunderstorms sometimes knock out the power.'],
        ['Everybody in my family snores.', 'Everybody', 'Most people', 'Most people in my family snore.'],
        ['Cats always land on their feet.', 'always', 'usually', 'Cats usually land on their feet.'],
        ['Fifth graders are always tired in the morning.', 'always', 'often', 'Fifth graders are often tired in the morning.'],
        ['Nobody in my class likes the new schedule.', 'Nobody', 'Few students', 'Few students in my class like the new schedule.'],
        ['All cereal is full of sugar.', 'All', 'Some', 'Some cereal is full of sugar.'],
        ['Little kids are completely scared of the dark.', 'completely', 'often', 'Little kids are often scared of the dark.'],
    ];

    // ── Advertising tricks ──
    const TRICKS = ['Bandwagon (everyone is doing it)', 'Famous person (testimonial)', 'Glittering words', 'Fear', 'Free gift or bargain', 'Unnamed experts', 'Repetition'];
    const TRICK_WHY = [
        'Bandwagon: it says that everyone else already has it or does it, so you should join the crowd.',
        'Testimonial: a famous person says they use it, hoping you will want to be like them.',
        'Glittering words: big, shiny words like “amazing” and “best ever,” but not one real fact.',
        'Fear: it makes you worry that something bad will happen unless you buy it.',
        'Free gift or bargain: it tempts you with something free or cheap instead of telling you why the product is good.',
        'Unnamed experts: it says “experts” or “studies” agree, but never says who they are, so you cannot check.',
        'Repetition: it repeats the same words or name again and again so you will remember it.',
    ];
    const ADS = [
        [0, 'Join the millions of families who start their day with Sunny O’s!'], [0, 'Everyone at your school is wearing Flash sneakers. Are you?'],
        [0, 'The whole team drinks PowerPop. Shouldn’t you?'], [0, 'Over a million kids have already downloaded Puzzle Planet. Join them today!'],
        [0, 'All your friends are going to Splash World this summer!'], [0, 'Be part of the crowd — get your Glow Band today!'],
        [0, 'Kids everywhere are switching to Crunchies. Don’t get left behind!'],
        [1, 'Olympic swimmer Maya Ross starts every race day with Oatie O’s.'], [1, 'Pop singer Leo Vance says, “Starbright toothpaste gives me my winning smile!”'],
        [1, 'Basketball champion Jordan Reyes wears AirJump sneakers — and so can you.'], [1, 'TV chef Rosa Diaz cooks only with SnapFresh pans.'],
        [1, 'Famous skateboarder Kai Turner rides only Thunder boards.'], [1, 'Movie star Ella Price says, “I never go anywhere without my Bloom backpack.”'],
        [1, 'Race-car driver Sam Ortiz drinks ZoomFuel before every race.'],
        [2, 'New! Improved! The most amazing cereal ever made!'], [2, 'Sparkle Paste: simply the best toothpaste in the universe!'],
        [2, 'Fantastic, fabulous, phenomenal — that’s Fizzle Soda!'], [2, 'The greatest, coolest, most awesome backpack of all time!'],
        [2, 'Dreamy Bread — pure magic in every bite!'], [2, 'Super-duper, ultra-mega fun — that’s the Twister Slide!'],
        [2, 'Wonderful, magical, totally perfect — Rainbow Markers!'],
        [3, 'Don’t let germs make you sick — wash with GermGone soap!'], [3, 'One slip on the ice could ruin your whole winter. Wear GripBoots.'],
        [3, 'Thieves are everywhere. Is your bike safe? Get a SteelGuard lock today.'], [3, 'Without SunShield lotion, the sun could burn you in minutes.'],
        [3, 'What if your house loses power in a storm? Be ready with a BrightBeam flashlight.'], [3, 'Cavities can sneak up on you. Protect your teeth with FreshGuard.'],
        [3, 'A cheap helmet could crack when you need it most. Ride safe with ShellTop.'],
        [4, 'Buy one Zoomball, get one FREE!'], [4, 'Free sticker in every box of Crispy Stars!'], [4, 'Half price this weekend only — hurry to Toy Town!'],
        [4, 'Get a free water bottle when you join the Swim Club!'], [4, 'Two pizzas for the price of one, today only!'],
        [4, 'Every Jumbo Pack comes with a free mystery toy!'], [4, 'Save 50% on all board games — this week only!'],
        [5, 'Scientists agree: ChewWell gum is good for your teeth.'], [5, 'Doctors recommend Sleepy Bear pillows.'],
        [5, 'Experts say BrainBoost cereal makes kids smarter.'], [5, 'Studies show that kids who use Smarty Pens get better grades.'],
        [5, 'Most dentists prefer Pearl White toothpaste.'], [5, 'Fitness experts agree: FastFeet socks help you run faster.'],
        [5, 'Research proves that Calm Cat food makes cats happier.'],
        [6, 'Crisp apples. Crisp every day. Crisp at Green Grocer.'], [6, 'Fizz, fizz, FizzPop! Fizz, fizz, FizzPop!'],
        [6, 'Clean. Cleaner. CleanStar. CleanStar. CleanStar.'], [6, 'Bounce, bounce, bounce with BounceBall!'],
        [6, 'Crunchy Crackers, Crunchy Crackers — can’t stop crunching Crunchy Crackers!'], [6, 'Remember: Sunny Juice. Sunny Juice. Sunny Juice!'],
        [6, 'Go green. Go clean. Go GreenClean!'],
    ];

    // ── Loaded vs neutral: [frame, loaded, neutral] ──
    const LOADED = [
        ['The plan to close the pool is ___.', 'ridiculous', 'unwise'],
        ['People who disagree with me are ___.', 'stupid', 'mistaken'],
        ['I ___ the new lunch schedule.', 'hate', 'dislike'],
        ['The cafeteria food is ___.', 'disgusting', 'unpopular with many students'],
        ['The other team’s fans were ___ about the referee.', 'whining', 'complaining'],
        ['The mayor’s idea is a ___.', 'crazy scheme', 'risky plan'],
        ['That store sells ___.', 'junk', 'low-quality goods'],
        ['The new rule is ___.', 'a total joke', 'not working well'],
        ['My neighbor is ___ about what happens on our street.', 'nosy', 'curious'],
        ['The coach was ___ during practice.', 'bossy', 'firm'],
        ['The council members who voted no are ___.', 'clueless', 'not yet convinced'],
        ['Taking away recess would be a ___.', 'disaster', 'mistake'],
        ['People who litter in the park are ___.', 'slobs', 'careless'],
        ['The old playground ___.', 'is a dump', 'needs repairs'],
        ['People who like the new schedule ___.', 'must be out of their minds', 'see it differently'],
        ['The ticket prices are ___.', 'a rip-off', 'too high for many families'],
        ['Kids who play video games all day are ___.', 'brain-dead', 'missing out on other activities'],
        ['The town’s plan to cut library hours is ___.', 'insane', 'a poor choice'],
        ['Our neighbor’s barking dog is a ___.', 'menace', 'noise problem'],
        ['The new playground design is ___.', 'hideous', 'plain'],
        ['The writer of that letter ___.', 'is a liar', 'has some facts wrong'],
        ['Getting rid of art class would be a ___.', 'tragedy', 'loss for students'],
        ['The parking lot is ___ after school.', 'a zoo', 'very crowded'],
        ['Drivers who speed near the school ___.', 'are maniacs', 'put children at risk'],
        ['The homework policy is ___.', 'torture', 'too demanding'],
        ['Students who forget their library books are ___.', 'hopeless', 'forgetful'],
        ['When we were loud, the bus driver ___.', 'screamed at us', 'spoke firmly to us'],
        ['The school board’s vote was a ___.', 'slap in the face', 'disappointment'],
        ['The cleanup crew did a ___ job.', 'lousy', 'rushed'],
        ['The people who want a skate park are ___.', 'troublemakers', 'skaters and their families'],
        ['The museum’s new rules are ___.', 'ridiculous', 'strict'],
        ['Those who disagree with me ___.', 'don’t know anything', 'have other reasons'],
        ['The new cafeteria line is ___.', 'a nightmare', 'slow'],
        ['Shoppers who use plastic bags are ___.', 'planet-wreckers', 'creating extra waste'],
        ['The pool’s rules are ___.', 'dumb', 'confusing'],
        ['The players on the other team are ___.', 'thugs', 'rough players'],
        ['The idea of a shorter summer is ___.', 'garbage', 'unpopular with many students'],
        ['The principal’s decision was ___.', 'outrageous', 'surprising'],
    ];

    // ── Emotional appeals ──
    const FEELINGS = ['Safety', 'Fairness', 'Belonging', 'Pride', 'Kindness'];
    const FEEL_WHY = {
        Safety: 'It talks about keeping people from getting hurt or being in danger.',
        Fairness: 'It talks about everyone getting the same chance or being treated equally.',
        Belonging: 'It talks about being part of a group, a team, or a community.',
        Pride: 'It talks about feeling proud of what you or your group can do.',
        Kindness: 'It talks about helping people or animals who need care.',
    };
    const APPEALS = [
        ['Safety', 'A crosswalk would keep children from being hit by cars on their way to school.'], ['Safety', 'A helmet protects your brain if you fall off your bike.'],
        ['Safety', 'Brighter streetlights would help everyone walk home safely at night.'], ['Safety', 'A fence around the pond would keep little children from falling in.'],
        ['Safety', 'Life jackets on every boat trip could save a life.'], ['Safety', 'Fixing the broken stairs would stop students from tripping and getting hurt.'],
        ['Safety', 'Smoke alarms in every room give families time to get out in a fire.'], ['Safety', 'A slower speed limit near the park would protect kids who chase a ball into the street.'],
        ['Fairness', 'Every class should get the same amount of time on the new computers.'], ['Fairness', 'It isn’t fair that only fifth graders get to use the big field.'],
        ['Fairness', 'The girls’ and boys’ teams should get equal practice time in the gym.'], ['Fairness', 'Students who ride the bus should get the same breakfast time as students who walk.'],
        ['Fairness', 'Every student should get a turn to be line leader, not just the fastest ones.'], ['Fairness', 'The rules should be the same for everyone, no matter who you are.'],
        ['Fairness', 'If one class gets a pizza party for reading 100 books, every class that reads 100 books should get one, too.'], ['Fairness', 'Every student should be able to go on the field trip, not just those whose families can pay.'],
        ['Belonging', 'Join our club, and you’ll always have a team to sit with at lunch.'], ['Belonging', 'Sign up for the class play, and you’ll be part of a cast that feels like family.'],
        ['Belonging', 'When we all wear our school colors on Friday, we show that we are one big team.'], ['Belonging', 'A welcome club would help new students feel at home in their very first week.'],
        ['Belonging', 'Our town festival brings neighbors together like one big family.'], ['Belonging', 'Everyone has a place in our choir, whether you sing high or low.'],
        ['Belonging', 'Mixing classes at lunch would help every student feel part of the whole school.'], ['Belonging', 'Our pen-pal program makes you part of a club with members around the world.'],
        ['Pride', 'Our school can be the first in the state to plant 1,000 trees — imagine how proud we will be!'], ['Pride', 'Show the whole town what Lincoln students can do by winning the food drive.'],
        ['Pride', 'A clean park is something our whole neighborhood can be proud of.'], ['Pride', 'You worked hard all year, and your art deserves to hang in the town hall for everyone to see.'],
        ['Pride', 'Let’s make our team the one everyone remembers for great sportsmanship.'], ['Pride', 'Our town has the oldest library in the county; let’s keep it something to be proud of.'],
        ['Pride', 'Finishing the reading challenge will prove what our class can do.'], ['Pride', 'Our school band can make the whole town proud at the parade.'],
        ['Kindness', 'Every dollar you give buys food for a hungry dog at the shelter.'], ['Kindness', 'Your old blankets can keep a shelter cat warm all winter.'],
        ['Kindness', 'A card from you could brighten the day of someone in the hospital.'], ['Kindness', 'Reading to younger kids helps them fall in love with books.'],
        ['Kindness', 'Birds struggle to find food in winter; a feeder outside our window could help them.'], ['Kindness', 'Your outgrown coats could keep another child warm.'],
        ['Kindness', 'Shoveling snow for our older neighbors shows them that we care.'], ['Kindness', 'Every can you collect means a family is less likely to go hungry this winter.'],
    ];

    // ── Find the bias: [title, four fair sentences, biased sentence] ──
    const BIAS = [
        ['Class election', ['Two students are running for class president: Mia Torres and Ben Cho.', 'Mia wants to add a game afternoon on Fridays.', 'Ben wants to start a recycling club.', 'Both candidates will give speeches on Thursday.'], 'The brilliant Mia explained her plan clearly, while Ben mumbled through his.'],
        ['Soccer final', ['The Hawks and the Tigers met in the city soccer final on Saturday.', 'The Hawks scored first, in the tenth minute.', 'The Tigers tied the game before halftime.', 'The Hawks won 2–1 with a late goal.'], 'The sloppy Hawks only won because they got lucky.'],
        ['Town meeting', ['The town council discussed a new dog park on Monday.', 'Mr. Lee said the park would give dogs a safe place to run.', 'Ms. Grant said the park would cost $40,000.', 'The council will vote next month.'], 'Ms. Grant, who obviously hates dogs, whined about the cost.'],
        ['Science fair', ['Two projects tied for first place at the science fair.', 'Ana tested which paper towel holds the most water.', 'Jake built a model of a wind turbine.', 'Each student will receive a blue ribbon.'], 'Ana’s clever project deserved to win far more than Jake’s silly toy.'],
        ['Lunch vote', ['Students voted on a new lunch choice this week.', 'Pizza Fridays received 210 votes.', 'Taco Tuesdays received 190 votes.', 'The new menu begins in March.'], 'Only kids with terrible taste voted for tacos.'],
        ['Spelling bee', ['Rosa Diaz and Omar Haddad were the last two spellers in the school spelling bee.', 'Rosa spelled “rhythm” correctly.', 'Omar misspelled “necessary.”', 'Rosa will go on to the county spelling bee in April.'], 'Omar, who clearly never studies, fell apart in the final round.'],
        ['Empty lot', ['The town is choosing between two plans for the empty lot on Oak Street.', 'One plan would build a playground.', 'The other plan would build a parking lot with forty spaces.', 'Residents may share their views at City Hall on May 5.'], 'The selfish people who want more parking do not care about children.'],
        ['Basketball game', ['The Lions played the Bears in basketball on Friday night.', 'The Bears led by six points at halftime.', 'The Lions came back in the fourth quarter.', 'The final score was Lions 48, Bears 45.'], 'The Bears’ ridiculous coach threw a tantrum when his team fell behind.'],
        ['Class book vote', ['Our class voted on which book to read next.', 'Fourteen students chose a mystery about a missing parrot.', 'Twelve students chose a story about a girl who builds a robot.', 'We will start the mystery on Monday.'], 'Only boring people wanted the robot book.'],
        ['Race for mayor', ['Two people are running for mayor: Dana Wu and Carlos Ruiz.', 'Ms. Wu wants to fix the town’s roads.', 'Mr. Ruiz wants to build a new library.', 'The election is on November 4.'], 'The wise Ms. Wu has a real plan, while Mr. Ruiz is just a dreamer.'],
        ['Fundraiser choice', ['The fifth grade is choosing between a bake sale and a car wash to raise money.', 'A bake sale last year raised $300.', 'A car wash at the middle school raised $350.', 'Students will vote on Friday.'], 'Only lazy students want a bake sale because it is less work.'],
        ['Uniform debate', ['Our school held a debate about uniforms on Tuesday.', 'Lily said uniforms would save families time in the morning.', 'Marcus said students should be able to show their own style.', 'Each speaker had three minutes.'], 'Marcus rambled on and on, but Lily spoke beautifully.'],
        ['Chess match', ['Lincoln School and Pine School met in a chess match on Saturday.', 'Lincoln won four games.', 'Pine won three games.', 'The two schools will play again in June.'], 'The Pine players were sore losers who need to learn some manners.'],
        ['Park plan', ['The parks department has two ideas for Willow Park.', 'One idea is to build a splash pad for young children.', 'The other idea is to add two tennis courts.', 'Both ideas cost about the same amount.'], 'Only spoiled tennis players would choose courts over a splash pad for little kids.'],
    ];

    // ── Problem–solution order: [problem, solutions, best + why, call to action] ──
    const PS = [
        ['Every day after lunch, our playground is covered with wrappers and juice boxes; last Friday, we picked up 87 pieces of trash.', 'We could ask the custodian to clean more often, add more trash cans, or start a student clean-up team.', 'The best solution is to add trash cans near the lunch tables, because that is where most of the litter is found.', 'Please ask the principal to order two new trash cans this week.'],
        ['Our lunch line is so long that some students have only ten minutes left to eat.', 'The school could open a second serving line, send classes at different times, or offer grab-and-go lunches.', 'Opening a second line is the best choice, because the cafeteria already has a second counter that sits empty.', 'Please bring this idea to the next PTA meeting on March 3.'],
        ['The library has become so noisy during free period that students cannot read or study.', 'We could add a quiet room, post more signs, or set up daily quiet hours.', 'Quiet hours would work best, because students who want to talk could still use the library at other times.', 'Please help by keeping your voice low from 1:00 to 2:00 every afternoon.'],
        ['Our class throws away almost a full bin of paper every week, and much of it is used on only one side.', 'We could print less, print on both sides, or reuse scrap paper for drafts.', 'A scrap-paper box for drafts is the best plan, because it costs nothing and is easy to start.', 'Starting Monday, please put one-sided paper in the green box instead of the trash.'],
        ['Cars often speed past our school at drop-off time, and two students were nearly hit last month.', 'The town could add speed bumps, hire a crossing guard, or put up flashing signs.', 'A crossing guard is the best solution, because a person can stop traffic exactly when children cross.', 'Please write to the town council before its meeting on April 10.'],
        ['Our class library has only 60 books for 25 students, and most of us have read them all.', 'We could hold a book drive, ask the PTA for money, or trade books with other classes.', 'A book swap with other classes is the best plan, because every class gets new books for free.', 'Please bring two books you have finished to Room 9 by Friday.'],
        ['The lost-and-found box is overflowing with jackets, water bottles, and lunch boxes that no one claims.', 'We could label belongings, display lost items at pickup time, or donate items after a month.', 'Displaying the items at pickup is the best idea, because parents would see them every day.', 'Parents, please check the lost-and-found table by the front door this week.'],
        ['Many students forget their water bottles, and the only fountain on our floor is broken.', 'The school could fix the fountain, buy paper cups, or let students keep a bottle at school.', 'Fixing the fountain is the best answer, because it would help every student on the floor without creating trash.', 'Please ask the principal to call a plumber before the hot weather starts.'],
        ['Our school has only one bike rack, so bikes are left leaning against the fence, where they get knocked over.', 'We could add another rack, make rules for parking, or ask some riders to walk instead.', 'Adding a second rack is the best solution, because more students want to ride every year.', 'Please sign our petition for a new bike rack in the office.'],
        ['At lunch, students throw away whole apples and unopened milk cartons every day.', 'We could serve smaller portions, start a share table, or compost the leftovers.', 'A share table is the best choice, because unopened food would go to students who are still hungry.', 'Please ask the cafeteria manager to set up a share table next month.'],
        ['The hallway near the gym is so crowded between classes that students get pushed and drop their things.', 'We could let classes leave at different times, make the hallways one-way, or open a second door.', 'One-way hallways are the best idea, because they cost nothing and stop students from bumping into each other.', 'Please vote for one-way hallways at Thursday’s student council meeting.'],
        ['The walls of the park restroom are covered in graffiti, and some families have stopped using the park.', 'The town could paint over it, add cameras, or invite students to paint a mural.', 'A student mural is the best plan, because a colorful wall made by the community shows that people care about the park.', 'Please join our mural planning meeting at the library on Saturday.'],
        ['On rainy days, students are stuck inside for recess with nothing to do.', 'We could buy board games, show a movie, or use the gym.', 'Using the gym is the best choice, because students need to move, and the gym is empty at that time.', 'Please ask the principal to open the gym for indoor recess.'],
        ['The 3:15 bus is so full that some students have to stand.', 'The district could add another bus, change the routes, or stagger pickup times.', 'Adding a second bus is the best solution, because standing on a moving bus is unsafe.', 'Please email the district office and ask for a second afternoon bus.'],
    ];
    const PS_PARTS = ['the problem', 'possible solutions', 'the best solution and why', 'what the reader should do'];

    // ── Argument doctor: what is wrong? ──
    const FLAWS = ['Overgeneralization (all, always, never…)', 'Name-calling', 'Only feelings, no facts', 'Repeats the claim instead of giving a reason'];
    const FLAW_WHY = [
        'A too-strong word (all, always, never, everyone, nobody…) makes the statement easy to prove false.',
        'It insults people instead of giving a reason. Name-calling makes readers trust the writer less.',
        'It tries to stir up feelings but gives no fact, number, example, or expert to prove the point.',
        'The “reason” just says the claim again in other words, so it proves nothing.',
    ];
    const DOCTOR = [
        [0, 'Our school should ban phones during class. Phones always distract students.'],
        [0, 'We should not have homework. No student ever learns anything from homework.'],
        [0, 'The town should close the old pool. Nobody swims there anymore.'],
        [0, 'Our class should get a pet. Every kid in the world loves animals.'],
        [0, 'Video games should be limited. All video games are bad for kids.'],
        [0, 'Our library needs new books. Everyone has already read every book on the shelves.'],
        [0, 'The bake sale should sell only cookies. Every person prefers cookies to cupcakes.'],
        [0, 'Our team should practice on Saturdays. Teams that practice on weekends never lose.'],
        [0, 'We need a new slide. The old slide is always broken.'],
        [0, 'The school should serve breakfast. All students skip breakfast at home.'],
        [1, 'We should keep the library open later. Anyone who disagrees is just lazy.'],
        [1, 'Our town needs bike lanes. The people against them are selfish drivers.'],
        [1, 'Recess should be longer. Only a grumpy old grouch would want a short recess.'],
        [1, 'The school should start a garden. People who say it is too much work are whiners.'],
        [1, 'We need a crosswalk on Elm Street. The council members are clueless.'],
        [1, 'Uniforms are a bad idea. Only boring people like uniforms.'],
        [1, 'The park should allow dogs. People who don’t want dogs there are just mean.'],
        [1, 'Our class should go to the science museum. Kids who want the zoo are babies.'],
        [1, 'We should recycle more. People who throw cans in the trash are slobs.'],
        [1, 'Plastic bags should be banned. Shoppers who still use them are planet-wreckers.'],
        [2, 'We need a crosswalk on Elm Street. Just imagine how terrible you would feel if something happened! Please, think of the children!'],
        [2, 'The animal shelter needs more money. Those sad puppy eyes will break your heart. How can you say no?'],
        [2, 'Recess should be longer. Recess makes me so happy, and I feel awful when it ends!'],
        [2, 'Our school should keep art class. Art is my whole heart, and losing it would crush me.'],
        [2, 'We should get a class hamster. Hamsters are so sweet and cuddly that I could cry!'],
        [2, 'The town should save the old oak tree. It would be so, so sad to lose it. My heart hurts just thinking about it.'],
        [2, 'We need a bigger gym. I feel so frustrated every time I play there!'],
        [2, 'Summer vacation should be longer. Summer is the happiest feeling in the world!'],
        [2, 'The library should stay open on Sundays. I would be heartbroken if it closed early! Please don’t let that happen!'],
        [2, 'The town needs a new pool. Hot days make me feel miserable and grumpy!'],
        [3, 'The school should start later because a later start time is better.'],
        [3, 'We should have a talent show because a talent show is a good idea.'],
        [3, 'Our town needs a skate park because a skate park is something our town should have.'],
        [3, 'Students should learn cursive because cursive is worth learning.'],
        [3, 'We need more field trips because more field trips are needed.'],
        [3, 'Plastic bags should be banned because they should not be allowed.'],
        [3, 'Kids should get an allowance because getting an allowance is right.'],
        [3, 'The cafeteria should serve salad because salad belongs on the menu.'],
        [3, 'Every student should learn an instrument because learning an instrument is important.'],
        [3, 'The library should open on Sundays because Sunday hours are what it needs.'],
    ];

    const YESBUT_ORG = `<table class="la-organizer"><tr><th style="width:26%">My claim</th><td></td></tr><tr><th>A reason</th><td></td></tr><tr><th>Evidence (fact, expert, example, or experience)</th><td></td></tr><tr><th>The other side says…</th><td></td></tr><tr><th>My reply (However, …)</th><td></td></tr><tr><th>Closing</th><td></td></tr></table>`;
    const replyWrong = [
        'People who say that just do not care about kids.',
        'That is a silly thing to say, and everyone knows it.',
        'That is true, so maybe we should forget the whole idea.',
        'Well, I still think I am right, no matter what.',
    ];

    LA.register({
        course: 'writing',
        id: 16,
        goals: [
            'Write a <b>claim</b> that a sensible person could disagree with — not a fact and not a taste.',
            'Back each reason with <b>evidence</b> (facts and numbers, experts, examples, personal experience) and match the evidence to the reason.',
            'Name what <b>the other side</b> would say, and <b>answer</b> it fairly with “Some people say… However…”.',
            'Use careful words instead of <b>overgeneralizations</b> and <b>loaded words</b>, and use feelings together with facts.',
            'Spot <b>persuasion tricks</b> in ads and <b>bias</b> in reports, and organize a piece in <b>problem–solution</b> order.',
        ],
        reminder: 'Claim → reason → evidence → explain. Then: “Some people say… However…”. Swap all/always/never for many/often/rarely. No name-calling. Ask of every ad: Who is it aimed at? What feeling is it using? What fact is missing?',
        tutorial: [
            {
                h: 'A claim: what you set out to prove',
                html: `<p>In writing step 12 you wrote <b>opinion</b> paragraphs. Now you will make them <b>stronger</b>, the way lawyers, scientists and good debaters do.
                    It starts with a <b>claim</b>: the one opinion your whole piece sets out to prove.</p>
                    <div class="la-rule">The claim test: could a sensible person say, “I disagree — and here is why”?</div>
                    <table><tr><th>Kind</th><th>Example</th><th>Can you argue it?</th></tr>
                    <tr><td><span class="hl1">Claim</span></td><td><i>Our school should start at 8:30.</i></td><td><b>Yes</b> — people disagree, and reasons and evidence can change minds.</td></tr>
                    <tr><td><span class="hl3">Fact</span></td><td><i>Our school starts at 7:45.</i></td><td><b>No</b> — just check the schedule.</td></tr>
                    <tr><td><span class="hl2">Taste</span></td><td><i>I like pizza better than tacos.</i></td><td><b>No</b> — it is only about what <i>you</i> like. No reason will change someone’s taste.</td></tr></table>
                    <div class="la-tip">A good claim is <b>specific</b>. “Recess is good” is weak. “Recess should be ten minutes longer” tells the reader exactly what you want.</div>`,
            },
            {
                h: 'Reasons need evidence',
                html: `<p>A <b>reason</b> tells <i>why</i>. <b>Evidence</b> <i>proves</i> the reason. Four kinds of evidence, usually strongest first:</p>
                    <table><tr><th>Kind</th><th>What it is</th><th>Example (claim: <i>School should start later.</i>)</th></tr>
                    <tr><td><b>Fact or number</b></td><td>can be checked</td><td><i>Last month, the office recorded 140 late arrivals.</i></td></tr>
                    <tr><td><b>Expert</b></td><td>someone with special knowledge</td><td><i>Dr. Chen, a children’s sleep doctor, says tired students have trouble paying attention.</i></td></tr>
                    <tr><td><b>Example</b></td><td>a specific case somewhere else</td><td><i>When one middle school started later, fewer of its students were late.</i></td></tr>
                    <tr><td><b>Personal experience</b></td><td>what happened to you</td><td><i>I was late eight times last year because the bus came so early.</i></td></tr></table>
                    <p>Use a three-step chain: <span class="hl1">reason</span> → <span class="hl3">evidence</span> → <span class="hl4">explain the link</span>.</p>
                    <div class="la-model"><span class="hl1">One important reason is that students would get more sleep.</span> <span class="hl3">Sleep experts recommend that children ages 6 to 12 sleep 9 to 12 hours a night.</span> <span class="hl4">With a 7:45 start, many of us wake up too early to get that much sleep.</span></div>
                    <div class="la-warn"><b>Match the evidence to the reason.</b> A fact about late arrivals does not prove a reason about sleep. And evidence that only repeats the claim (“A later start is better”) proves nothing.</div>`,
            },
            {
                h: 'Answer the other side',
                html: `<p>Strong arguers do something surprising: they bring up what the <b>other side</b> would say — and then answer it.
                    This shows the reader you have thought it through, so they trust you more.</p>
                    <ul><li><b>Other side</b> (grade-6 word: <i>counterargument</i>): the best point someone who disagrees would make.</li>
                    <li><b>Reply</b> (grade-6 word: <i>rebuttal</i>): your answer to <i>that exact point</i>.</li></ul>
                    <div class="la-chips"><span>Some people say…, but…</span><span>It is true that…; however,…</span><span>Although…,…</span><span>Others argue…. Yet…</span><span>I understand that…. Still,…</span></div>
                    <div class="la-model"><span class="hl2">Some people argue that a later start means school would end later, too.</span> <span class="hl1">However, school would end only 45 minutes later, which still leaves time for sports and homework before dark.</span></div>
                    <div class="la-warn"><b>Classic mistakes:</b> ignoring the other side · naming it and never answering · a “reply” that talks about something else (“But recess is fun!”) · insulting the other side (“Only a fool would say that”) · giving up (“That’s true, so never mind”).</div>`,
            },
            {
                h: 'Careful words: don’t overgeneralize',
                html: `<p>An <b>overgeneralization</b> says something is true of <i>all</i> people or things, <i>every</i> time. One exception proves it false — and then the reader stops trusting you.</p>
                    <div class="la-cols"><div><h4>Too strong ✗</h4><p>all, every, everyone, everybody, none, nobody, always, never, totally, completely</p>
                    <p><i>Everybody hates rainy days.</i></p></div>
                    <div><h4>Careful ✓</h4><p>many, most, some, a few, often, usually, sometimes, rarely, almost, tend to, can</p>
                    <p><i>Many people dislike rainy days.</i></p></div></div>
                    <div class="la-tip">Watch the verb when you swap the word: <i>Everyone <b>drives</b></i> → <i>Many people <b>drive</b></i>. <i>Nobody <b>uses</b> it</i> → <i>Few people <b>use</b> it</i>.</div>
                    <p>Sometimes “all” is simply true: <i>All spiders have eight legs.</i> Use the strong word only when it is a checked fact.</p>`,
            },
            {
                h: 'Loaded words and feelings',
                html: `<p><b>Loaded words</b> are insults or angry words: <i>stupid, ridiculous, lazy, junk, disgusting</i>. They might make your friends cheer, but they never persuade someone who disagrees — they make that person stop listening.</p>
                    <table><tr><th>Loaded ✗</th><th>Calm and fair ✓</th></tr>
                    <tr><td>a stupid idea</td><td>an unwise idea</td></tr><tr><td>ridiculous</td><td>hard to believe</td></tr>
                    <tr><td>lazy</td><td>unwilling</td></tr><tr><td>whining</td><td>complaining</td></tr>
                    <tr><td>junk</td><td>low-quality goods</td></tr><tr><td>bossy / nosy</td><td>firm / curious</td></tr></table>
                    <p>An <b>emotional appeal</b> speaks to a feeling the reader already has: <b>safety</b>, <b>fairness</b>, <b>belonging</b>, <b>pride</b>, or <b>kindness</b> to people and animals.
                    Feelings are powerful — but they work best <i>together with</i> facts, never <i>instead of</i> them.</p>
                    <div class="la-cols"><div><h4>Only feelings ✗</h4><p><i>Imagine how terrible you would feel! Think of the children!</i></p></div>
                    <div><h4>Feelings + facts ✓</h4><p><i>A crosswalk would keep children safe: two students were nearly hit at that corner last month.</i></p></div></div>`,
            },
            {
                h: 'Spot the persuasion tricks',
                html: `<p>Ads and one-sided writing use tricks to get you to buy or believe something <i>without</i> good evidence. Learn their names so they cannot fool you.</p>
                    <table><tr><th>Trick</th><th>How it works</th><th>Example (made up)</th></tr>
                    <tr><td><b>Bandwagon</b></td><td>Everyone is doing it — join the crowd!</td><td><i>Join the millions who start the day with Sunny O’s!</i></td></tr>
                    <tr><td><b>Famous person</b> (testimonial)</td><td>A star uses it, so you should, too.</td><td><i>Olympic swimmer Maya Ross eats Oatie O’s.</i></td></tr>
                    <tr><td><b>Glittering words</b></td><td>Shiny words, no facts.</td><td><i>New! Improved! The best ever!</i></td></tr>
                    <tr><td><b>Fear</b></td><td>Something bad will happen unless you buy it.</td><td><i>Germs are everywhere — wash with GermGone!</i></td></tr>
                    <tr><td><b>Free gift or bargain</b></td><td>Free or cheap, so grab it now!</td><td><i>Free sticker in every box!</i></td></tr>
                    <tr><td><b>Unnamed experts</b></td><td>“Experts” or “studies” — but who?</td><td><i>Doctors recommend Sleepy Bear pillows.</i></td></tr>
                    <tr><td><b>Repetition</b></td><td>Say the name again and again.</td><td><i>Fizz, fizz, FizzPop!</i></td></tr></table>
                    <div class="la-key"><b>Three questions for any ad:</b> Who is it aimed at? What feeling is it using? What fact is missing?</div>`,
            },
            {
                h: 'Bias: an unfair slant',
                html: `<p><b>Bias</b> is when writing leans unfairly toward one side. A report about a game, an election, or a debate should treat both sides the same way. Watch for:</p>
                    <ul><li>kind words for one side and unkind words for the other (<i>the brilliant Mia … Ben mumbled</i>);</li>
                    <li>guessing at someone’s feelings or motives (<i>Ms. Grant, who obviously hates dogs…</i>);</li>
                    <li>telling only one side’s points, or leaving out facts that help the other side.</li></ul>
                    <div class="la-cols"><div><h4>Biased</h4><p><i>The sloppy Hawks only won because they got lucky.</i></p></div>
                    <div><h4>Fair</h4><p><i>The Hawks won 2–1 with a late goal.</i></p></div></div>
                    <div class="la-tip">To write fairly, report what each side actually <b>said</b> and <b>did</b>, using the same kind of words for both. Save your opinion for an opinion piece — and label it.</div>`,
            },
            {
                h: 'Putting it together: problem–solution order and a checklist',
                html: `<p>Many persuasive pieces follow <b>problem–solution</b> order:</p>
                    <ol><li><b>The problem</b>, with a fact that shows it is real.</li>
                    <li><b>Possible solutions</b> — show you considered more than one.</li>
                    <li><b>The best solution and why</b>.</li>
                    <li><b>What the reader should do</b> (your call to action).</li></ol>
                    <div class="la-model">Every day after lunch, our playground is covered with wrappers; last Friday we picked up 87 pieces of trash.
                    We could ask the custodian to clean more often, add trash cans, or start a student clean-up team.
                    The best solution is to add trash cans near the lunch tables, because that is where most of the litter is found.
                    Please ask the principal to order two new trash cans this week.</div>
                    <p><b>Stronger-argument checklist:</b></p>
                    <ol><li>Is my claim arguable and specific?</li>
                    <li>Does every reason have evidence that matches it — and a sentence explaining the link?</li>
                    <li>Did I name the other side’s best point and reply to <i>that</i> point?</li>
                    <li>Did I swap <i>all/always/never</i> for careful words, and loaded words for calm ones?</li>
                    <li>Do my feelings come with facts? Did I avoid ad tricks?</li>
                    <li>Do I end by telling the reader what to do?</li></ol>`,
            },
        ],
        summary: [
            { topic: 'Claim', points: ['Arguable: a sensible person could disagree', 'Not a fact, not a taste', 'Specific'] },
            { topic: 'Evidence', points: ['Facts/numbers, experts, examples, personal experience', 'Reason → evidence → explain the link', 'Evidence must match the reason'] },
            { topic: 'The other side', points: ['Name their best point', 'Reply to THAT point: “Some people say… However…”', 'No insults, no giving up'] },
            { topic: 'Watch out', points: ['Overgeneralizing (all, always, never)', 'Loaded words; feelings with no facts', 'Ad tricks and biased reports'] },
        ],
        examples: [
            {
                title: 'Claim, fact, or taste?', q: '(A) “Our town has one skate park.” (B) “Our town should build a second skate park.” (C) “Skateboarding is my favorite sport.”',
                steps: ['(A) can be checked — count the skate parks. Fact.', '(B) says what should happen; people could disagree and give reasons. Claim.', '(C) is about what the writer likes. Taste.'],
                answer: '(A) <b>fact</b> · (B) <b>claim</b> · (C) <b>taste</b>',
            },
            {
                title: 'What kind of evidence?', q: '“Ms. Ortiz, a nutrition scientist, says that kids who eat breakfast pay better attention in the morning.”',
                steps: ['Does it give numbers? No.', 'Is it about the writer? No — no “I” or “my.”', 'It tells what a person with special training says.'],
                answer: '<b>Expert</b>',
            },
            {
                title: 'Choose the best reply', q: 'Claim: <i>Our town should build a skate park.</i> Other side: <i>It would cost too much.</i> Which reply answers that point? (A) Skating is really fun. (B) Volunteers have offered to build the ramps, which would cut the cost in half. (C) People who say that are just grumpy.',
                steps: ['The other side is talking about <b>cost</b>.', '(A) is about fun, not cost — it does not answer the point.', '(C) is name-calling.', '(B) answers the cost worry directly with a fact.'],
                answer: '<b>(B)</b>',
            },
            {
                title: 'Fix an overgeneralization', q: '“Kids never eat their vegetables.” Find the too-strong word and fix it with <i>rarely</i>.',
                steps: ['“Never” means not one kid, not one time — one exception proves it false.', 'Swap in the careful word: rarely.'],
                answer: '<b>never</b> → “Kids <b>rarely</b> eat their vegetables.”',
            },
            {
                title: 'Name the ad trick', q: '“Tennis star Nia Brooks drinks AquaPeak water after every match!”',
                steps: ['Ask: why should I buy it? Because a famous person uses it.', 'No fact tells us why the water is better.'],
                answer: '<b>Famous person (testimonial)</b>',
            },
            {
                title: 'Find the bias', q: '1 The Bulldogs and the Eagles played baseball on Sunday. 2 The Eagles scored three runs in the first inning. 3 The clumsy Bulldogs dropped ball after ball. 4 The Eagles won 5–2.',
                steps: ['Sentences 1, 2 and 4 report facts in neutral words.', 'Sentence 3 uses an unkind word (“clumsy”) for one team only.'],
                answer: 'Sentence <b>3</b>',
            },
            {
                title: 'Problem–solution order', q: 'Order these: (A) Please sign up for a reading-buddy slot by Friday. (B) Many first graders are still learning to read and get little practice reading aloud. (C) Reading buddies are the best choice, because older students are already in the building and it costs nothing. (D) The school could hire tutors, buy reading apps, or start reading buddies.',
                steps: ['Problem first: (B).', 'Then possible solutions: (D).', 'Then the best solution and why: (C).', 'End with what the reader should do: (A).'],
                answer: '<b>B, D, C, A</b>',
            },
        ],
        practice: [
            {
                id: 'claim-fact-taste', name: 'Claim, fact, or taste?', level: 1,
                directions: 'Is each sentence a claim you could argue, a fact, or a taste? Choose one.',
                gen(rng) {
                    const k = rng.pick(['Claim', 'Claim', 'Fact', 'Taste']);
                    return {
                        q: rng.pick(CFT[k]),
                        ans: LA.mc(null, k, ['Claim', 'Fact', 'Taste'], { keepOrder: true, inline: true }),
                        hint: 'Can it be checked (fact)? Is it only about what the writer likes (taste)? Or could a sensible person disagree and argue about it (claim)?',
                        sol: CFT_WHY[k],
                    };
                },
            },
            {
                id: 'evidence-kind', name: 'What kind of evidence?', level: 1,
                directions: 'What kind of evidence is each sentence? Choose one.',
                gen(rng) {
                    const [k, s] = rng.pick(EVID);
                    return {
                        q: s,
                        ans: LA.mc(null, EVKINDS[k], EVKINDS, { keepOrder: true }),
                        hint: 'Numbers? A person with special training? A case from another place or group? Or something that happened to the writer (I, my)?',
                        sol: `${EVKINDS[k]}: ${EV_WHY[k]}`,
                    };
                },
            },
            {
                id: 'og-spot', name: 'Spot the overgeneralization', level: 1,
                directions: 'Each sentence says too much. Write the one word that makes it too strong.',
                gen(rng) {
                    const i = rng.int(0, OG.length - 1);
                    const [s, w] = OG[i];
                    return {
                        topic: 'og-' + i,
                        q: s,
                        ans: LA.text(w),
                        hint: 'Look for a word like all, every, everyone, nobody, always, never, or totally.',
                        sol: `<b>${w}</b> claims it is true of everyone or every time. One exception would prove it false.`,
                    };
                },
            },
            {
                id: 'ad-trick', name: 'Name the ad trick', level: 1,
                directions: 'Each ad line is made up. Which persuasion trick does it use? Choose one.',
                gen(rng) {
                    const [k, s] = rng.pick(ADS);
                    const wrong = rng.sample(TRICKS.filter((_, j) => j !== k), 3);
                    return {
                        q: `“${s}”`,
                        ans: LA.mc(rng, TRICKS[k], wrong),
                        hint: 'Ask: WHY does the ad say I should buy it? Because of a crowd, a star, shiny words, a worry, a deal, “experts,” or a name said again and again?',
                        sol: TRICK_WHY[k],
                    };
                },
            },
            {
                id: 'match-evidence', name: 'Match the evidence to the reason', level: 2,
                directions: 'Choose the evidence that best proves the reason.',
                gen(rng) {
                    const i = rng.int(0, CLAIMS.length - 1), C = CLAIMS[i], k = rng.int(0, 1);
                    const other = rng.pick(CLAIMS.filter((_, j) => j !== i)).e[rng.int(0, 1)];
                    return {
                        topic: 'cl-' + i,
                        q: `Claim: <i>${C.c}</i><br>Reason: <b>${C.r[k]}</b>`,
                        ans: LA.mc(rng, C.e[k], [C.e[1 - k], other, C.o[k]]),
                        hint: 'Find the evidence about THIS reason. Cross out evidence for a different reason, for a different topic, or for the other side.',
                        sol: `“${C.e[k]}” proves this reason. One choice proves a different reason, one is about another topic, and one is the other side’s point.`,
                    };
                },
            },
            {
                id: 'best-reply', name: 'Answer the other side', level: 2,
                directions: 'Read the claim and the other side’s point. Choose the reply that answers that point best.',
                gen(rng) {
                    const i = rng.int(0, CLAIMS.length - 1), C = CLAIMS[i], k = rng.int(0, 1);
                    return {
                        topic: 'cl-' + i,
                        q: `Claim: <i>${C.c}</i><br>Other side: <i>${C.o[k]}</i>`,
                        ans: LA.mc(rng, C.y[k], [C.r[1 - k], rng.pick(replyWrong.slice(0, 2)), rng.pick(replyWrong.slice(2))]),
                        hint: 'What exactly is the other side worried about? The best reply talks about THAT worry, calmly, with a fact or a plan.',
                        sol: `The best reply answers the worry itself. One choice gives a different reason without answering the point, one insults or brushes off the other side, and one gives up or just repeats “I’m right.”`,
                    };
                },
            },
            {
                id: 'loaded', name: 'Loaded or calm?', level: 2,
                directions: 'You are writing a persuasive letter. Choose the calmer, fairer word or phrase for the blank.',
                gen(rng) {
                    const [frame, loaded, neutral] = rng.pick(LOADED);
                    return {
                        q: frame.replace('___', LA.blank),
                        ans: LA.mc(rng, neutral, [loaded], { inline: true }),
                        hint: 'Which choice insults or exaggerates? Pick the one that would not make a reader who disagrees stop listening.',
                        sol: `“${neutral}” is calm and fair. “${loaded}” is a loaded word that insults or exaggerates.`,
                    };
                },
            },
            {
                id: 'label-parts', name: 'Claim, reason, evidence, other side, or reply?', level: 2,
                directions: 'Read the paragraph. What job does the underlined sentence do? Choose one.',
                gen(rng) {
                    const i = rng.int(0, CLAIMS.length - 1), C = CLAIMS[i], k = rng.int(0, 1);
                    const parts = paragraph(C, k);
                    const t = rng.int(0, 4);
                    const labels = ['Claim', 'Reason', 'Evidence', 'Other side', 'Reply to the other side'];
                    const why = [
                        'It is the opinion the whole paragraph sets out to prove.',
                        'It tells WHY the claim is right.',
                        'It gives a fact, an expert, an example, or an experience that proves the reason.',
                        'It tells what someone who disagrees would say (“Some people argue…”).',
                        'It answers the other side’s point (“However,…”).',
                    ];
                    return {
                        topic: 'cl-' + i,
                        q: parts.map((s, j) => (j === t ? `<u>${s}</u>` : s)).join(' '),
                        ans: LA.mc(null, labels[t], labels, { keepOrder: true }),
                        hint: 'Signal words help: “One reason…”, “Some people argue…”, “However,…”. Evidence comes right after the reason it proves.',
                        sol: `${labels[t]}: ${why[t]}`,
                    };
                },
            },
            {
                id: 'appeal', name: 'Which feeling?', level: 2,
                directions: 'Each sentence appeals to a feeling. Which feeling is it aimed at? Choose one.',
                gen(rng) {
                    const [f, s] = rng.pick(APPEALS);
                    return {
                        q: s,
                        ans: LA.mc(null, f, FEELINGS, { keepOrder: true, inline: true }),
                        hint: 'Is it about not getting hurt, being treated equally, being part of a group, feeling proud, or helping someone in need?',
                        sol: `${f}: ${FEEL_WHY[f]}`,
                    };
                },
            },
            {
                id: 'og-fix', name: 'Fix the overgeneralization', level: 3,
                directions: 'Rewrite each sentence. Replace the too-strong word with the careful word in parentheses. Change the verb only if it must agree.',
                gen(rng) {
                    const i = rng.int(0, OG.length - 1);
                    const [s, w, careful, fixed] = OG[i];
                    return {
                        topic: 'og-' + i,
                        q: `${s} (${careful})`,
                        ans: LA.rewrite(fixed, [fixed]),
                        hint: `Which word is too strong? Put “${careful}” in its place, then check that the verb still sounds right.`,
                        sol: `“${w}” → “${careful}.” The careful word makes the sentence something you could actually prove.`,
                    };
                },
            },
            {
                id: 'find-bias', name: 'Find the bias', level: 3,
                directions: 'Each report should be fair to both sides, but one sentence is biased. Write the number of that sentence.',
                gen(rng) {
                    const i = rng.int(0, BIAS.length - 1);
                    const [title, fair, bad] = BIAS[i];
                    const pos = rng.int(1, 4);
                    const all = fair.slice();
                    all.splice(pos, 0, bad);
                    return {
                        topic: 'bias-' + i,
                        q: `<b>${title}:</b> ` + all.map((s, k) => `<b>${k + 1}</b> ${s}`).join(' '),
                        ans: LA.text(String(pos + 1), [String(pos + 1)]),
                        hint: 'Look for kind words for one side and unkind words for the other, or a guess about what someone secretly thinks.',
                        sol: `Sentence ${pos + 1} is biased: it uses judging words for one side instead of reporting what happened. The other sentences just report facts.`,
                    };
                },
            },
            {
                id: 'ps-order', name: 'Problem–solution order', level: 3,
                directions: 'Put the four parts in problem–solution order. Write the letters in order, separated by commas.',
                gen(rng) {
                    const i = rng.int(0, PS.length - 1);
                    const order = rng.shuffle([0, 1, 2, 3]);
                    const letters = 'ABCD';
                    const answer = [0, 1, 2, 3].map(p => letters[order.indexOf(p)]);
                    return {
                        topic: 'ps-' + i,
                        q: order.map((p, j) => `<b>(${letters[j]})</b> ${PS[i][p]}`).join('<br>'),
                        ans: LA.seq(answer),
                        hint: 'Start with the problem (it has a fact). Then the list of ideas, then the one chosen “because…”, then what the reader should do.',
                        sol: `${answer.map((l, p) => `${l} = ${PS_PARTS[p]}`).join(', ')}.`,
                    };
                },
            },
            {
                id: 'doctor', name: 'Argument doctor', level: 3,
                directions: 'Each argument has one weakness. Choose it.',
                gen(rng) {
                    const [k, s] = rng.pick(DOCTOR);
                    return {
                        q: `<i>${s}</i>`,
                        ans: LA.mc(null, FLAWS[k], FLAWS, { keepOrder: true }),
                        hint: 'Is there a too-strong word, an insult, only feelings, or a “reason” that just says the claim again?',
                        sol: FLAW_WHY[k],
                    };
                },
            },
            {
                id: 'yes-but', name: 'Write a “Yes, but” paragraph', level: 3,
                directions: 'Plan in the organizer, then write a paragraph: your claim, one reason with evidence, what the other side says, your reply, and a closing.',
                gen(rng) {
                    const i = rng.int(0, CLAIMS.length - 1), C = CLAIMS[i], k = rng.int(0, 1);
                    return {
                        topic: 'cl-' + i,
                        q: `Claim: <b>${C.c}</b> (You may argue the other side if you disagree.) Use the other side’s point: <i>${C.o[k]}</i>`,
                        ans: LA.open(paragraph(C, k).join(' '),
                            ['States a clear, arguable claim first', 'Gives a reason and evidence that matches it', 'Names the other side fairly (“Some people argue…”)', 'Replies to that exact point (“However,…”)', 'Uses careful words — no all/always/never, no name-calling', 'Ends with a closing sentence'],
                            { lines: 8, organizer: YESBUT_ORG }),
                        hint: 'Fill in the organizer row by row. Your reply must talk about the other side’s exact worry.',
                        sol: 'Compare with the sample and the checklist. Your reason and evidence may be different.',
                    };
                },
            },
        ],
        assignment: [
            ['claim-fact-taste', 5], ['evidence-kind', 4], ['og-spot', 3], ['ad-trick', 4],
            ['match-evidence', 3], ['best-reply', 3], ['loaded', 3], ['label-parts', 3], ['appeal', 3],
            ['og-fix', 3], ['find-bias', 3], ['ps-order', 2], ['doctor', 3], ['yes-but', 1],
        ],
    });
})();
