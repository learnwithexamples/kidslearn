/* Writing · Step 12 · Opinion, Persuasion & Letters */
(function () {
    'use strict';
    const lc = s => (/^(I|P\.E\.)\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

    // ── Opinion topics. r = three real reasons (r[1] is the one the example supports), ex = an example,
    //    opp = supports the OTHER side, off = off topic, circ = just repeats the opinion, cta = call to action,
    //    close = the opinion restated (lower-case start; follows "In conclusion,"). ──
    const OPS = [
        { q: 'Should our town build a dog park?', op: 'Our town should build a dog park.', r: ['Dogs need a safe place to run off their leashes.', 'A dog park would give neighbors a place to meet and talk.', 'Dogs that get enough exercise are calmer and bark less at home.'], ex: 'For example, at the dog park in the next town, owners chat every morning while their dogs play.', opp: 'Dog parks can be noisy and muddy.', off: 'Cats like to sleep in sunny windows.', circ: 'We should have a dog park because a dog park is a good idea.', cta: 'Please vote yes on the dog park at the town meeting on May 3.', close: 'a dog park would make our town better for dogs and people alike.' },
        { q: 'Should recess be longer?', op: 'Our school should make recess longer.', r: ['Kids pay better attention in class after they run and play.', 'Recess gives kids time to make friends and solve problems together.', 'Many kids do not get enough exercise during the rest of the day.'], ex: 'For example, during recess my class worked out the rules for a new tag game together.', opp: 'A longer recess would leave less time for reading and math.', off: 'The cafeteria serves tacos on Tuesdays.', circ: 'Recess should be longer because a longer recess is better.', cta: 'Please ask the principal to add ten minutes to recess starting next month.', close: 'a longer recess would help us learn, make friends, and stay healthy.' },
        { q: 'Should every school have a garden?', op: 'Every school should have a garden.', r: ['Students can learn science by watching plants grow.', 'Kids are more likely to try vegetables they grew themselves.', 'Working in a garden is good exercise in the fresh air.'], ex: 'For example, our class tasted the snap peas we planted, and almost everyone asked for more.', opp: 'Gardens take a lot of work to keep up in the summer.', off: 'Our school bus is painted yellow.', circ: 'Schools need gardens because gardens are something schools need.', cta: 'Let’s ask the PTA to buy seeds and soil for a school garden this spring.', close: 'a garden would help students learn, eat well, and stay active.' },
        { q: 'Should kids do chores to earn an allowance?', op: 'Kids should do chores to earn an allowance.', r: ['Chores teach kids how to take care of a home.', 'Earning money teaches kids that money comes from work.', 'Kids who help at home give their families more free time together.'], ex: 'For example, when I earned five dollars by raking leaves, I thought hard before I spent it.', opp: 'Some kids are too busy with homework to do chores.', off: 'Piggy banks come in many colors.', circ: 'Kids should earn an allowance because earning an allowance is right.', cta: 'Tonight, sit down with your family and make a chore chart together.', close: 'doing chores for an allowance teaches kids skills they will use all their lives.' },
        { q: 'Is a dog a better pet than a cat?', op: 'A dog makes a better pet than a cat.', r: ['Dogs can learn many tricks and commands.', 'Walking a dog gets the whole family outside.', 'Dogs are loyal and love to be with their owners.'], ex: 'For example, my family walks our dog two miles every evening.', opp: 'Cats are easier to care for because they do not need walks.', off: 'Goldfish can live in a small tank.', circ: 'Dogs are better pets because they are just better.', cta: 'If your family is choosing a pet, visit an animal shelter and meet a dog this weekend.', close: 'a dog is a loyal, active friend that makes a great pet.' },
        { q: 'Should teachers give homework on weekends?', op: 'Teachers should not give homework on weekends.', r: ['Kids need rest so they come back to school ready to learn.', 'Weekends are a time for families to be together.', 'Kids learn a lot from sports, clubs, and hobbies, too.'], ex: 'For example, last weekend my family spent all of Saturday at my grandmother’s birthday party.', opp: 'Weekend homework helps kids remember what they learned on Friday.', off: 'Our school library has new beanbag chairs.', circ: 'There should be no weekend homework because homework on weekends is bad.', cta: 'Please talk to your teacher about making weekends homework-free.', close: 'weekends without homework would give kids time to rest, be with family, and learn in new ways.' },
        { q: 'Should students wear school uniforms?', op: 'Students should not have to wear school uniforms.', r: ['Choosing clothes lets kids show who they are.', 'Uniforms can cost families extra money.', 'Kids learn to make good choices when they pick their own clothes.'], ex: 'For example, families must buy uniforms even when their kids already have plenty of clothes.', opp: 'Uniforms make getting dressed in the morning faster.', off: 'Our gym has a shiny wooden floor.', circ: 'Uniforms are a bad idea because they are not a good idea.', cta: 'Please vote no on uniforms at the school board meeting next week.', close: 'letting kids choose their own clothes is better for kids and families.' },
        { q: 'Should kids read the book before they see the movie?', op: 'Kids should read the book before they see the movie.', r: ['Books include details that movies leave out.', 'Reading lets you imagine the characters your own way.', 'Reading builds your vocabulary and makes you a stronger reader.'], ex: 'For example, when I read about the dragon, I pictured it with purple scales and tiny wings.', opp: 'Movies are faster to finish than books.', off: 'Popcorn is made from a kind of corn.', circ: 'You should read the book first because reading the book first is the right way.', cta: 'Next time a movie comes out, check out the book from the library first.', close: 'reading the book first makes the story richer and makes you a better reader.' },
        { q: 'Should the public library stay open later?', op: 'Our library should stay open until 8 p.m.', r: ['Many parents work until evening and cannot bring their kids earlier.', 'Students need a quiet place to do homework after school.', 'Longer hours mean more people can borrow books and use the computers.'], ex: 'For example, my apartment is so noisy in the evening that I can hardly finish my math.', opp: 'Keeping the library open later would cost the town more money.', off: 'The post office sells stamps.', circ: 'The library should stay open later because later hours are what it should have.', cta: 'Please sign our letter at the front desk asking for later library hours.', close: 'later hours would help families, students, and everyone in town.' },
        { q: 'Should our school sell only healthy snacks?', op: 'Our school should sell only healthy snacks.', r: ['Healthy snacks give kids energy to learn all afternoon.', 'Kids form eating habits that can last their whole lives.', 'Sugary snacks can cause cavities.'], ex: 'For example, my little brother started asking for carrots after he tried them at school.', opp: 'Kids like chips and candy, so the school earns more money selling them.', off: 'Our principal rides a bike to work.', circ: 'Healthy snacks should be sold because they are the snacks that should be sold.', cta: 'Ask the principal to fill the snack machine with fruit, nuts, and cheese.', close: 'healthy snacks would help us learn, build good habits, and keep our teeth strong.' },
        { q: 'Where should our class go on its field trip?', op: 'Our class should take its field trip to the science museum.', r: ['The museum has hands-on exhibits about what we are studying.', 'Scientists at the museum teach free classes for students.', 'The museum is only a twenty-minute bus ride away.'], ex: 'For example, a museum scientist showed my cousin’s class how to build a simple circuit.', opp: 'The zoo has more animals to see than the museum.', off: 'Our class pet is a turtle named Pickles.', circ: 'We should go to the science museum because it is the place we should go.', cta: 'Please vote for the science museum when Ms. Rivera passes out the ballots on Friday.', close: 'the science museum is the right place for us to learn and have fun.' },
        { q: 'Should our town build a skate park?', op: 'Our town should build a skate park.', r: ['A skate park gives kids a healthy way to stay active.', 'Skaters need a safe place away from busy streets.', 'Skate parks bring visitors who shop at local stores.'], ex: 'For example, my older brother and his friends skate in empty parking lots because there is nowhere else to go.', opp: 'Skateboarders can get hurt doing tricks.', off: 'Our town has a parade every July.', circ: 'We need a skate park because a skate park is needed.', cta: 'Come to the town meeting on Tuesday and speak up for a skate park.', close: 'a skate park would keep kids safe, active, and close to home.' },
        { q: 'Should all students learn a second language?', op: 'Every student should learn a second language.', r: ['Knowing another language lets you talk with more people.', 'Learning a language helps you understand other cultures.', 'Many jobs need workers who speak more than one language.'], ex: 'For example, learning Spanish taught me about the foods and holidays of Mexico.', opp: 'Learning a new language takes a lot of time.', off: 'Our school has a new water fountain.', circ: 'Students should learn another language because learning languages is something they should do.', cta: 'Ask your school to start a language club this year.', close: 'learning a second language opens doors to new people, places, and jobs.' },
        { q: 'Should our class get a class pet?', op: 'Our class should get a class pet.', r: ['Caring for a pet teaches responsibility.', 'Watching a pet up close helps us learn about animals.', 'A pet can make the classroom feel calm and friendly.'], ex: 'For example, the class next door keeps a chart of how much their guinea pig eats and grows.', opp: 'Some students are allergic to animal fur.', off: 'Our whiteboard markers come in six colors.', circ: 'We should get a class pet because having a class pet is what we should do.', cta: 'Let’s write a plan for feeding and cleaning and show it to our teacher on Monday.', close: 'a class pet would teach us responsibility and make our room a happier place.' },
        { q: 'Should kids have limits on screen time?', op: 'Kids should have limits on screen time.', r: ['Too much screen time can make it hard to fall asleep.', 'Kids need time to play outside and move their bodies.', 'Limits leave more time for reading, hobbies, and family.'], ex: 'For example, on days I play outside after school, I sleep better and feel more awake.', opp: 'Some games and videos teach useful skills.', off: 'Our TV remote needs new batteries.', circ: 'Screen time needs limits because it should be limited.', cta: 'Tonight, make a screen-time plan with your family and post it on the fridge.', close: 'limits on screen time help kids sleep well, stay active, and enjoy other things.' },
        { q: 'Should our town add bike lanes?', op: 'Our town should add bike lanes to Main Street.', r: ['Bike lanes keep riders safe from cars.', 'More people will ride bikes if they feel safe.', 'Biking instead of driving makes the air cleaner.'], ex: 'For example, after the next town added bike lanes, many more families started biking to school.', opp: 'Bike lanes would leave less room for parking.', off: 'Main Street has a great ice cream shop.', circ: 'We should add bike lanes because bike lanes should be added.', cta: 'Write to the mayor and ask for bike lanes on Main Street.', close: 'bike lanes would make our town safer, healthier, and cleaner.' },
        { q: 'Should every classroom have a recycling bin?', op: 'Every classroom should have a recycling bin.', r: ['Classrooms throw away lots of paper that could be recycled.', 'Recycling bins remind students to care for the planet.', 'Recycling saves trees and keeps trash out of landfills.'], ex: 'For example, when our class got a blue bin, kids started reminding each other to recycle.', opp: 'Bins take up space in small classrooms.', off: 'Our classroom clock is five minutes fast.', circ: 'Every classroom needs a recycling bin because recycling bins belong in classrooms.', cta: 'Please ask the custodian for a recycling bin for our room this week.', close: 'a recycling bin in every classroom would help our school and our planet.' },
        { q: 'Should school start later in the morning?', op: 'School should start later in the morning.', r: ['Kids who get more sleep pay better attention.', 'Fewer kids would be late if school started later.', 'Well-rested kids stay healthier.'], ex: 'For example, my friend misses the bus almost every Monday because it comes so early.', opp: 'A later start would mean school ends later, too.', off: 'Our school mascot is a tiger.', circ: 'School should start later because a later start is better.', cta: 'Ask the school board to move the start time to 8:30 next year.', close: 'a later start would help students be rested, healthy, and on time.' },
        { q: 'Should our school hold a talent show?', op: 'Our school should hold a talent show.', r: ['A talent show lets students share their skills.', 'Performing in front of others builds confidence.', 'A talent show could raise money for the library.'], ex: 'For example, my shy cousin sang in her school’s talent show, and now she raises her hand in class.', opp: 'Some students are nervous about performing.', off: 'The gym floor was just painted.', circ: 'We should have a talent show because talent shows are what schools should have.', cta: 'Sign up at the office by Friday to help plan the talent show.', close: 'a talent show would let us share our talents, grow braver, and help the library.' },
        { q: 'Should our town plant more trees?', op: 'Our town should plant more trees.', r: ['Trees give shade on hot days.', 'Trees help clean the air we breathe.', 'Trees give homes to birds and squirrels.'], ex: 'For example, trees take in carbon dioxide and give off oxygen.', opp: 'Falling leaves have to be raked every fall.', off: 'Our town library has a book sale in June.', circ: 'We should plant more trees because more trees should be planted.', cta: 'Join our tree-planting day at City Park on Saturday morning.', close: 'more trees would make our town cooler, cleaner, and full of life.' },
        { q: 'Should students have gym class every day?', op: 'Students should have gym class every day.', r: ['Exercise keeps kids’ hearts and muscles strong.', 'Moving helps kids focus better in class.', 'Gym class teaches teamwork and new sports.'], ex: 'For example, after our class takes a short stretch break, everyone works more quietly.', opp: 'Daily gym class would take time away from other subjects.', off: 'Our art room has a new pottery wheel.', circ: 'We need gym every day because every day is when we need gym.', cta: 'Please add daily gym class to next year’s schedule.', close: 'daily gym class would make us stronger, more focused, and better teammates.' },
        { q: 'Should students help choose the school lunch menu?', op: 'Students should help choose the school lunch menu.', r: ['Kids know which foods they will actually eat.', 'Less food would be thrown away.', 'Planning menus teaches kids about healthy eating.'], ex: 'For example, at lunch today, I saw piles of untouched green beans go into the trash.', opp: 'Kids might choose only pizza and fries.', off: 'The lunch line is next to the gym.', circ: 'Kids should help pick the menu because kids picking the menu is right.', cta: 'Let’s ask the cafeteria manager to start a student menu team.', close: 'letting students help plan lunch would mean less waste and healthier, happier eaters.' },
        { q: 'Should our school have a field day?', op: 'Our school should have a field day every spring.', r: ['Field day gets everyone moving and playing outside.', 'Students from different classes get to know each other.', 'Field day rewards everyone for a year of hard work.'], ex: 'For example, at another school’s field day, my cousin met her best friend in the sack race.', opp: 'Field day could be canceled if it rains.', off: 'Our school has twenty-two classrooms.', circ: 'We should have a field day because our school should have one.', cta: 'Ask your teacher to put field day on the school calendar today.', close: 'field day is a wonderful way to play, make friends, and celebrate the year.' },
        { q: 'Should students be allowed to check out more library books?', op: 'Students should be allowed to check out five library books at a time.', r: ['Kids who read more become better readers.', 'Some kids read two books in just a few days.', 'Having more books at home helps kids find what they love.'], ex: 'For example, my sister finished both of her books by Tuesday and had nothing to read until Friday.', opp: 'More books checked out means fewer on the shelves for others.', off: 'Our librarian has a cat named Dewey.', circ: 'We should get more books because more books is what we should get.', cta: 'Please ask the librarian to raise the limit to five books.', close: 'a higher limit would help every student read more.' },
        { q: 'Should our school start a student newspaper?', op: 'Our school should start a student newspaper.', r: ['Writing articles would help students become better writers.', 'A newspaper would keep families up to date on school news.', 'Working on a newspaper teaches kids to work as a team and meet deadlines.'], ex: 'For example, when our class wrote a newsletter for Family Night, parents read every page and asked for more.', opp: 'A newspaper would take a lot of time that teachers do not have.', off: 'Our school colors are blue and gold.', circ: 'We should have a student newspaper because having one would be good.', cta: 'Please come to Room 12 on Friday after school if you want to help start our newspaper.', close: 'a student newspaper would make us better writers and keep everyone informed.' },
        { q: 'Should our town build a public swimming pool?', op: 'Our town should build a public swimming pool.', r: ['Swimming is great exercise for people of all ages.', 'A pool would give families a cool place to go on hot summer days.', 'Kids need a safe place to take swimming lessons.'], ex: 'For example, last July it was over 95 degrees for a whole week, and families had nowhere nearby to cool off.', opp: 'A pool would cost a lot of money to build and take care of.', off: 'The town library has a new mystery section.', circ: 'Our town should build a pool because a pool is something our town should have.', cta: 'Please sign the pool petition at City Hall before June 1.', close: 'a public pool would keep our town healthy, cool, and safe in the water.' },
        { q: 'Should students learn to cook at school?', op: 'Students should learn to cook at school.', r: ['Cooking lets kids use math, like measuring and doubling recipes.', 'Kids who know how to cook can make healthy meals for themselves.', 'Cooking is a skill everyone needs as a grown-up.'], ex: 'For example, after my cousin took a cooking class, she started packing her own healthy lunches.', opp: 'Cooking classes would need a kitchen, and our school does not have one.', off: 'Our gym has a new climbing wall.', circ: 'Kids should learn to cook at school because learning to cook at school is a good thing.', cta: 'Please ask the PTA to pay for an after-school cooking class this spring.', close: 'cooking lessons would teach us skills we will use for the rest of our lives.' },
        { q: 'Should older students read with younger students each week?', op: 'Older students should read with younger students every week.', r: ['Young children learn to read faster with extra practice.', 'Reading aloud helps older students become smoother readers, too.', 'Reading buddies help kids from different grades become friends.'], ex: 'For example, my fourth-grade class read with first graders last year, and by spring many of us read aloud with much more expression.', opp: 'Reading with buddies would take time away from the older students’ own lessons.', off: 'The first graders have a class hamster.', circ: 'Older students should read with younger ones because reading buddies are a good idea.', cta: 'Please let our class start reading with Room 3 every Friday afternoon.', close: 'reading buddies would help readers of every age grow.' },
        { q: 'Should every student learn to play an instrument?', op: 'Every student should learn to play a musical instrument.', r: ['Learning music teaches kids to keep practicing and not give up.', 'Playing in a band teaches students to listen and work together.', 'Reading music uses counting and patterns, just like math.'], ex: 'For example, in our school band, all thirty players have to listen to one another to stay together.', opp: 'Instruments can cost a lot for families to buy or rent.', off: 'Our music room has blue carpet.', circ: 'Every student should play an instrument because playing an instrument is important.', cta: 'Please sign up for band at the music table during lunch this week.', close: 'learning an instrument would help every student grow in many ways.' },
        { q: 'Should our town hold free movie nights in the park?', op: 'Our town should hold free movie nights in the park this summer.', r: ['Free movie nights would give families something fun to do that costs nothing.', 'Movie nights would bring neighbors together.', 'More people would visit and enjoy our park.'], ex: 'For example, when our street showed a movie on a big sheet last August, more than fifty neighbors came and met each other.', opp: 'Neighbors who live near the park might be bothered by the noise at night.', off: 'The bakery on Main Street opens at 6 a.m.', circ: 'We should have movie nights in the park because movie nights in the park would be good.', cta: 'Please call the parks department before May 15 and say you want movie nights.', close: 'free movie nights would bring our whole town together in the park.' },
        { q: 'Should classes sometimes be taught outdoors?', op: 'Our class should have some lessons outside on nice days.', r: ['Fresh air and sunshine help kids feel calm and ready to learn.', 'Some subjects, like science, are easier to learn when you can see real plants and bugs.', 'A change of place makes lessons easier to remember.'], ex: 'For example, we learned more about insects in one hour in the school garden than in a week of reading about them.', opp: 'Outdoor lessons can be hard to hear because of wind and traffic.', off: 'Our classroom has twenty-four desks.', circ: 'We should have lessons outside because outdoor lessons are better.', cta: 'Please let us hold next Tuesday’s science lesson in the garden as a test.', close: 'lessons outside would help us learn with fresh air and real-life examples.' },
        { q: 'Should students choose their own seats in class?', op: 'Students should be allowed to choose their own seats.', r: ['Kids know where they can see and hear best.', 'Choosing a seat teaches students to make responsible choices.', 'Students feel more comfortable when they sit where they like.'], ex: 'For example, in Ms. Diaz’s class, students may keep the seat they chose only if they stay on task, and almost all of them do.', opp: 'Friends who sit together may talk instead of working.', off: 'Our classroom windows face the playground.', circ: 'Students should choose their seats because picking seats is a good idea.', cta: 'Please let our class try choosing our own seats for two weeks, starting Monday.', close: 'choosing our own seats would help us learn and make good decisions.' },
        { q: 'Should our school give every student a reusable water bottle?', op: 'Our school should give every student a reusable water bottle.', r: ['Reusable bottles would cut down on plastic trash.', 'Students who keep water nearby drink more and stay healthy.', 'Families would save money on bottled water.'], ex: 'For example, after the class next door got reusable bottles, their teacher noticed students sipping water all day long.', opp: 'Some students might lose their bottles or forget to bring them.', off: 'The cafeteria has new purple chairs.', circ: 'Every student should get a reusable bottle because reusable bottles are a great idea.', cta: 'Please vote yes on the water bottle plan at the student council meeting this Thursday.', close: 'reusable bottles would help our planet, our health, and our families.' },
        { q: 'Should kids be allowed to play tag at recess?', op: 'Kids should be allowed to play tag at recess.', r: ['Tag gets kids running, which keeps them healthy.', 'Tag teaches kids to follow rules and play fair.', 'Tag needs no equipment, so anyone can join in.'], ex: 'For example, our class made a rule that tags must be gentle, and everyone follows it so the game can keep going.', opp: 'Kids sometimes bump into each other and fall during tag.', off: 'The swings were painted red last summer.', circ: 'Tag should be allowed because kids should be able to play tag.', cta: 'Please ask the principal to allow tag at recess, with gentle-tag rules, starting next week.', close: 'tag is a healthy, fair, and free game that every kid can enjoy.' },
        { q: 'Should our library add a makerspace (a corner with tools and supplies for building projects)?', op: 'Our school library should add a makerspace.', r: ['A makerspace lets students build and test their own ideas.', 'Building projects teaches kids to solve problems.', 'A makerspace would bring more students into the library.'], ex: 'For example, when our class built bridges out of craft sticks, we had to fix our designs again and again until they held weight.', opp: 'Makerspace tools and supplies would cost money to buy.', off: 'The library has a poster of a famous author.', circ: 'Our library should have a makerspace because a makerspace belongs in our library.', cta: 'Please ask the librarian to set up a makerspace corner before the end of the year.', close: 'a makerspace would turn our library into a place to build, solve problems, and learn.' },
        { q: 'Should the school day include quiet reading time?', op: 'Every school day should include twenty minutes of quiet reading time.', r: ['Kids who read every day become stronger readers.', 'Quiet reading time helps students calm down and focus.', 'Some kids do not have a quiet place to read at home.'], ex: 'For example, our class reads quietly for ten minutes after lunch recess, and we are calmer for the rest of the afternoon.', opp: 'Quiet reading time would leave less time for other subjects.', off: 'Our principal has a pet parrot.', circ: 'We should have quiet reading time because quiet reading time is good for us.', cta: 'Please add twenty minutes of quiet reading to our class schedule, starting next week.', close: 'quiet reading time would make us stronger, calmer readers.' },
    ];
    const opinionPara = (o, blank) => {
        const parts = [o.op, `${blank === 0 ? LA.blank : 'First,'} ${lc(o.r[0])}`, `Also, ${lc(o.r[1])}`,
            blank === 1 ? `${LA.blank} ${o.ex.replace(/^For example, /, '')}` : o.ex,
            `Most importantly, ${lc(o.r[2])}`, `${blank === 2 ? LA.blank : 'In conclusion,'} ${o.close}`];
        return parts.join(' ');
    };
    const opinionSample = o => `${opinionPara(o, -1)} ${o.cta}`;

    // ── Fact or opinion (opinions carry their one signal word) ──
    const OPIN = [
        ['Our playground is the best one in the city.', 'best'], ['Pizza is a delicious lunch.', 'delicious'], ['Everyone should learn to swim.', 'should'],
        ['Homework is boring.', 'boring'], ['I believe our town needs a pool.', 'believe'], ['Winter is the worst season.', 'worst'],
        ['Kids must eat a big breakfast.', 'must'], ['Soccer is more exciting than baseball.', 'exciting'], ['That movie was terrible.', 'terrible'],
        ['Our school ought to build a bigger library.', 'ought'], ['The new park is beautiful.', 'beautiful'], ['Recess is too short.', 'too'],
        ['Math is the easiest subject.', 'easiest'], ['Cats make wonderful pets.', 'wonderful'], ['Board games are better than video games.', 'better'],
        ['Chess is a fun game.', 'fun'], ['Broccoli tastes awful.', 'awful'], ['This is the prettiest garden on our street.', 'prettiest'],
        ['Field day is exciting.', 'exciting'], ['Spiders are creepy.', 'creepy'], ['The school should paint the gym blue.', 'should'],
        ['I feel that kids need more art classes.', 'feel'], ['Rainy days are gloomy.', 'gloomy'], ['The museum is a great place for a field trip.', 'great'],
        ['Jazz is the coolest kind of music.', 'coolest'], ['Our town is the friendliest town in the state.', 'friendliest'], ['Snakes are scary.', 'scary'],
        ['Everyone should read this book.', 'should'], ['Hamsters are cute.', 'cute'], ['Friday is the best day of the week.', 'best'],
        ['Tomatoes are disgusting.', 'disgusting'], ['I think we need a new slide.', 'think'], ['Our team has the nicest uniforms.', 'nicest'],
        ['The library is a peaceful place.', 'peaceful'], ['Carrots are the worst snack.', 'worst'], ['Art class is amazing.', 'amazing'],
        ['Puppies are adorable.', 'adorable'], ['That song is annoying.', 'annoying'], ['Science is an interesting subject.', 'interesting'],
        ['The parade was fantastic.', 'fantastic'], ['Mushrooms are gross.', 'gross'], ['The ocean is a magical place.', 'magical'],
        ['Strawberry is the tastiest ice cream flavor.', 'tastiest'], ['Fall is the loveliest season.', 'loveliest'], ['Bowling is a silly sport.', 'silly'],
        ['Our class play was hilarious.', 'hilarious'], ['Rainy Saturdays are dull.', 'dull'], ['Owls are fascinating birds.', 'fascinating'],
        ['The new cafeteria menu is excellent.', 'excellent'], ['Our science fair was the greatest event of the year.', 'greatest'],
    ];
    const FACT = [
        'Our school has 412 students.', 'Recess at our school lasts 20 minutes.', 'The library opens at 9 a.m.', 'Water freezes at 32 degrees Fahrenheit.',
        'A week has seven days.', 'The town pool is 25 meters long.', 'Spiders have eight legs.', 'Our class has a pet turtle.', 'Main Street has two traffic lights.',
        'The school bus picks us up at 7:45.', 'A soccer team has 11 players on the field.', 'Abraham Lincoln was the 16th president of the United States.',
        'The Pacific Ocean is the largest ocean on Earth.', 'The cheetah is the fastest land animal.', 'The bake sale raised $150.', 'Broccoli is a vegetable.',
        'July has 31 days.', 'Our town has three parks.', 'The lunch period is 30 minutes long.', 'The museum is closed on Mondays.',
        'The new playground has two slides.', 'Our school was built in 1965.', 'Kittens are baby cats.', 'Twenty students signed the letter to the mayor.',
        'Our library lets students borrow two books at a time.', 'A dog park opened in the next town last year.', 'The skate park plan has room for twelve ramps.',
        'Bike lanes are marked with white lines.', 'Trees take in carbon dioxide and give off oxygen.', 'Most of the students in our class walk to school.',
        'The gym is next to the cafeteria.', 'It rained four inches last week.', 'Our mayor was elected in November.', 'The zoo has two giraffes.',
    ];

    // ── Letters ──
    const FRIENDLY = ['Grandma', 'Aunt Rosa', 'Uncle Ben', 'Maya', 'Coach Ellis', 'Cousin Leo', 'Grandpa Joe', 'Mom', 'Jamal', 'Aunt Mei', 'Uncle Tariq', 'Priya', 'Nana', 'Mr. Kim'];
    const BUSINESS = ['Mayor Chen', 'Ms. Lopez', 'Mr. Grant', 'Dr. Okafor', 'Principal Ortiz', 'Editor', 'Senator Davis', 'Ms. Fischer', 'Mr. Adeyemi', 'Dr. Patel', 'Judge Morales', 'Chief Brooks'];
    const CLOSINGS = ['Your friend', 'Love', 'Sincerely', 'Yours truly', 'Best wishes', 'Your granddaughter', 'Your pal', 'Sincerely yours', 'With love', 'See you soon', 'Your nephew', 'Your grandson', 'Your best friend', 'Hugs', 'Respectfully', 'Warm wishes', 'Your niece', 'Thank you again'];
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const SIGNERS = ['Maya', 'Leo', 'Ava Chen', 'Sam', 'Nora Patel', 'Jamal', 'Rosa', 'Kai Brooks', 'Lily', 'Omar Haddad', 'Grace', 'Diego Flores', 'Ella', 'Theo'];
    const BODY = ['I hope you are having a great summer.', 'Thank you for the books you sent me.', 'Our class is collecting cans for the food drive.',
        'I am writing to ask about tours of your museum.', 'My soccer team won its first game on Saturday!', 'Please let me know when you can visit.',
        'The toy I ordered arrived broken.', 'I can’t wait to see you at the lake.', 'We built a snow fort in the backyard.', 'I would like to request a copy of your catalog.',
        'Our new puppy chewed my homework!', 'Would you be able to speak at our career day?', 'Mom says we can visit you in July.', 'I am writing about the broken swing at Oak Park.'];
    const PARTS = ['Heading (date)', 'Greeting', 'Body', 'Closing', 'Signature'];

    const FRIENDLY_JOBS = ['tell your cousin about your new puppy', 'thank Grandma for the sweater she knitted you', 'invite your best friend to a sleepover',
        'tell your pen pal what your town is like', 'tell your friend from camp about your summer', 'congratulate your friend on winning a race',
        'tell your uncle about your part in the school play', 'cheer up a friend who is home sick', 'tell your aunt about your trip to the beach',
        'ask a friend who moved away how she likes her new school', 'thank your neighbor for feeding your cat', 'tell your grandpa about your science fair project',
        'share the news about your new baby sister with your cousin', 'invite your grandparents to your soccer game', 'wish your cousin a happy birthday',
        'tell your friend a funny story about your dog', 'write to your big brother at college', 'thank your friend for the get-well card',
        'tell your pen pal about your favorite holiday', 'thank your aunt for taking you to the zoo', 'tell your best friend from your old school about your new class',
        'invite your cousin to visit during spring break', 'tell your grandpa about the book you are reading', 'send your friend a riddle and ask her to guess the answer'];
    const BUSINESS_JOBS = ['ask a zoo for information about class trips', 'complain to a toy company about a toy that broke', 'ask the mayor to fix a broken swing at the park',
        'request a free catalog from a seed company', 'ask the library if you can volunteer there', 'ask a museum if your scout troop can visit',
        'ask the principal for permission to start a chess club', 'tell the newspaper editor your opinion about the new skate park',
        'ask the city council to add a crosswalk near your school', 'tell a cereal company that the prize in your box was broken',
        'ask a national park office to send you trail maps', 'ask for a refund for a game that arrived damaged', 'invite the fire chief to speak at career day',
        'ask a local store to donate prizes for the school fair', 'tell the school board your idea for a later start time', 'ask a scientist at a university to answer questions for your report',
        'thank a company for donating computers to your school',
        'ask the town newspaper to write a story about your school’s food drive', 'ask the parks department to add a bench at the playground',
        'ask a bakery to donate bread for your class food drive', 'ask a summer camp office to send you information about its programs',
        'ask the city to fix a pothole on your street', 'invite a children’s author you have never met to visit your school'];

    const FRIENDLY_ORG = `<table class="la-organizer"><tr><th style="width:24%">Date</th><td></td></tr><tr><th>Greeting</th><td></td></tr><tr><th>Body: my news</th><td></td></tr><tr><th>Body: a question for them</th><td></td></tr><tr><th>Closing</th><td></td></tr><tr><th>Signature</th><td></td></tr></table>`;
    const BUSINESS_ORG = `<table class="la-organizer"><tr><th style="width:24%">Heading (my address + date)</th><td></td></tr><tr><th>Inside address</th><td></td></tr><tr><th>Greeting (with a colon)</th><td></td></tr><tr><th>Body: why I am writing</th><td></td></tr><tr><th>Body: details and request</th><td></td></tr><tr><th>Closing + signature</th><td></td></tr></table>`;
    const OREO_ORG = `<table class="la-organizer"><tr><th style="width:24%">O — Opinion</th><td></td></tr><tr><th>R — Reason 1</th><td></td></tr><tr><th>R — Reason 2</th><td></td></tr><tr><th>E — Example or fact</th><td></td></tr><tr><th>R — Strongest reason</th><td></td></tr><tr><th>O — Opinion again + call to action</th><td></td></tr></table>`;

    const LETTERS = [
        { kind: 'friendly', t: 'Write a friendly letter to a grandparent telling about your week.', s: `May 12, 2026<br><br>Dear Grandpa,<br><br>This week was busy! On Tuesday, I got a part in the class play. I am a talking tree, and I have six lines. On Saturday, Mom and I planted tomatoes in the backyard, just the way you showed me. How is your garden doing? Did the beans come up yet?<br><br>Your grandson,<br>Leo` },
        { kind: 'friendly', t: 'Write a thank-you letter to someone who gave you a gift or helped you.', s: `December 28, 2026<br><br>Dear Aunt Rosa,<br><br>Thank you so much for the art kit you sent for my birthday. I have already used the watercolors to paint a picture of our cat sleeping in the sun. The thin brushes are perfect for whiskers! I will send you a copy of my best painting. When are you coming to visit?<br><br>Love,<br>Maya` },
        { kind: 'friendly', t: 'Write a friendly letter to a pen pal in another country describing your town.', s: `March 3, 2026<br><br>Dear Amara,<br><br>I live in a small town next to a river. In the summer, families fish and float on tubes, and in the winter the river sometimes freezes. My favorite place is the bakery on Main Street, where the cinnamon rolls are as big as my hand. What is your town like? What do kids there do for fun?<br><br>Your pen pal,<br>Sam` },
        { kind: 'friendly', t: 'Write a friendly letter inviting a friend to come to your birthday party.', s: `June 2, 2026<br><br>Dear Priya,<br><br>I am having a birthday party at Lake Park on Saturday, June 14, from 2 to 5 p.m. We will have a picnic, a water-balloon toss, and a lemon cake. Please bring a swimsuit and a towel. I really hope you can come! Can you ask your mom and let me know by Wednesday?<br><br>Your friend,<br>Nora` },
        { kind: 'friendly', t: 'Write a friendly letter to a friend who moved away.', s: `October 9, 2026<br><br>Dear Jamal,<br><br>Our class misses you! We are studying volcanoes now, and we made one that erupted all over Mr. Diaz's shoes. Everyone laughed, even Mr. Diaz. I still play four square at recess, but it is not the same without you. Do you like your new school? Have you made any new friends?<br><br>Your best friend,<br>Theo` },
        { kind: 'friendly', t: 'Write a friendly letter to your future self, ten years from now.', s: `September 1, 2026<br><br>Dear Future Me,<br><br>Right now I am nine years old, and I just started fourth grade. My favorite things are soccer, drawing dragons, and my dog, Biscuit. I want to be a vet when I grow up. Did that happen? Do you still draw? I hope you are still kind to people and still laugh at silly jokes.<br><br>Your younger self,<br>Ava` },
        { kind: 'business', t: 'Write a business letter to your principal asking to start a new club.', s: `412 Elm Street<br>Springfield, OH 45501<br>February 3, 2026<br><br>Principal Ortiz<br>Lincoln Elementary School<br>200 School Road<br>Springfield, OH 45501<br><br>Dear Principal Ortiz:<br><br>I am writing to ask if our school can start a chess club. Fourteen students in grades 3 to 5 have already said they would join. Ms. Kim has offered to supervise on Thursdays after school in Room 12. Chess teaches planning and patience, and it would give students a calm way to make friends. Could we start the club in March?<br><br>Sincerely,<br>Omar Haddad` },
        { kind: 'business', t: 'Write a business letter to a company about a toy that broke.', s: `18 Pine Lane<br>Austin, TX 78701<br>April 20, 2026<br><br>Customer Service<br>Bright Blocks Toy Company<br>500 Market Street<br>Chicago, IL 60601<br><br>Dear Customer Service:<br><br>On April 2, I bought your Rocket Builder set. After one week, the wheels on the launch pad cracked, even though I followed the directions. I have kept the box and my receipt. Please send me replacement wheels or a new set.<br><br>Sincerely,<br>Grace Lee` },
        { kind: 'business', t: 'Write a business letter to your mayor about a problem in your neighborhood.', s: `7 Willow Court<br>Riverside, CA 92501<br>May 5, 2026<br><br>Mayor Chen<br>City Hall<br>100 Main Street<br>Riverside, CA 92501<br><br>Dear Mayor Chen:<br><br>The swing set at Oak Park has been broken since March. Two swings are missing, and the chains on the others are rusty. Many young children play there every day, and they have nowhere to swing. Please ask the parks department to repair the swings before summer vacation begins.<br><br>Respectfully,<br>Diego Flores` },
        { kind: 'business', t: 'Write a business letter to a museum asking about a class visit.', s: `95 Ocean Avenue<br>Portland, ME 04101<br>January 15, 2026<br><br>Education Office<br>Coastal Science Museum<br>3 Harbor Road<br>Portland, ME 04101<br><br>Dear Education Office:<br><br>My fourth-grade class is studying ocean animals, and we would like to visit your museum in April. There are 24 students and 4 adults in our group. Do you offer guided tours for students? What days are open for school groups, and how much does a visit cost?<br><br>Sincerely,<br>Lily Brooks` },
        { kind: 'business', t: 'Write a letter to the editor of your town newspaper giving your opinion about a town issue.', s: `22 Maple Drive<br>Greenville, SC 29601<br>August 30, 2026<br><br>Editor<br>The Greenville Gazette<br>10 Press Street<br>Greenville, SC 29601<br><br>Dear Editor:<br><br>Our town should build a skate park. Right now, skaters ride in parking lots, where cars can hit them. A skate park would give kids a safe, healthy place to be active, and visitors would shop at our stores. Please support the skate park at the town meeting on September 10.<br><br>Sincerely,<br>Kai Brooks` },
        { kind: 'business', t: 'Write a business letter inviting a community helper to speak at your school’s career day.', s: `61 Birch Road<br>Madison, WI 53703<br>March 18, 2026<br><br>Chief Brooks<br>Madison Fire Station 4<br>8 Engine Way<br>Madison, WI 53703<br><br>Dear Chief Brooks:<br><br>Our school is holding a career day on Friday, April 24, and we would be honored if you could speak to our third graders. Many of us want to learn how firefighters train and stay safe. Your talk would last about twenty minutes, starting at 10 a.m. Please let us know if you are able to come.<br><br>Sincerely,<br>Rosa Martinez` },
    ];

    // Wrong-case helpers for the letter punctuation drill
    const lower = s => s.toLowerCase();
    const titleCase = s => s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    LA.register({
        course: 'writing',
        id: 12,
        goals: [
            'Tell a <b>fact</b> from an <b>opinion</b> and spot opinion signal words.',
            'Write an <b>opinion paragraph</b>: opinion, strong reasons, an example, the strongest reason last, and a <b>call to action</b>.',
            'Choose reasons that really support an opinion — not off-topic, not for the other side, and not just the opinion said again.',
            'Write and punctuate the five parts of a <b>friendly letter</b> and the parts of a <b>business letter</b>.',
        ],
        reminder: 'OREO: Opinion, Reasons, Example, Opinion again (+ call to action). Save the strongest reason for last. Friendly greeting: Dear Maya, — business greeting: Dear Mayor Chen: — closing: only the first word capitalized + comma.',
        tutorial: [
            {
                h: 'Opinions and persuasion',
                html: `<p>A <b>fact</b> can be checked and proved: <i>Our school has 412 students.</i> An <b>opinion</b> tells what someone
                    thinks, feels, or believes: <i>Our school has the best lunches.</i> People can disagree with an opinion.</p>
                    <p>In <b>opinion writing</b>, you share what you think and give reasons. In <b>persuasive writing</b>, you go one step
                    further: you try to get readers to <b>agree</b> with you or to <b>do</b> something.</p>
                    <div class="la-chips"><span>think</span><span>believe</span><span>feel</span><span>should</span><span>must</span><span>best</span><span>worst</span><span>great</span><span>terrible</span><span>beautiful</span><span>boring</span><span>fun</span></div>
                    <div class="la-tip">These words often <b>signal an opinion</b>. But careful: <i>The cheetah is the fastest land animal</i> is a
                    fact, because speed can be measured. Ask: <b>Could I prove it?</b></div>`,
            },
            {
                h: 'Build it like an OREO',
                html: `<table><tr><th></th><th>Part</th><th>Example</th></tr>
                    <tr><td><b>O</b></td><td><b>Opinion</b> — state it clearly in the first sentence</td><td><i>Our town should build a dog park.</i></td></tr>
                    <tr><td><b>R</b></td><td><b>Reasons</b> — at least three, each a real "because"</td><td><i>Dogs need a safe place to run off their leashes.</i></td></tr>
                    <tr><td><b>E</b></td><td><b>Examples</b> or facts that prove a reason</td><td><i>For example, at the dog park in the next town, owners chat every morning while their dogs play.</i></td></tr>
                    <tr><td><b>O</b></td><td><b>Opinion again</b>, in new words — plus a call to action</td><td><i>In conclusion, a dog park would make our town better for dogs and people. Please vote yes on May 3!</i></td></tr></table>
                    <p><b>Linking words</b> guide the reader: <span class="hl3">First</span>, <span class="hl3">Also</span>, <span class="hl3">In addition</span>,
                    <span class="hl3">For example</span>, <span class="hl3">Most importantly</span>, <span class="hl3">In conclusion</span>.</p>
                    <div class="la-model">Our town should build a dog park. <span class="hl3">First,</span> dogs need a safe place to run off their leashes.
                    <span class="hl3">Also,</span> a dog park would give neighbors a place to meet and talk. <span class="hl3">For example,</span> at the dog park in
                    the next town, owners chat every morning while their dogs play. <span class="hl3">Most importantly,</span> dogs that get enough exercise
                    are calmer and bark less at home. <span class="hl3">In conclusion,</span> a dog park would make our town better for dogs and people alike.
                    Please vote yes on the dog park at the town meeting on May 3.</div>`,
            },
            {
                h: 'Strong reasons — and three kinds of weak ones',
                html: `<p>A strong reason answers <b>"Why?"</b> with something the reader can check or picture. Watch out for these:</p>
                    <table><tr><th>Weak reason</th><th>Example (opinion: <i>Recess should be longer.</i>)</th><th>Problem</th></tr>
                    <tr><td><b>Circular</b></td><td><i>Recess should be longer because a longer recess is better.</i></td><td>It just says the opinion again.</td></tr>
                    <tr><td><b>Off topic</b></td><td><i>The cafeteria serves tacos on Tuesdays.</i></td><td>True, but not about recess.</td></tr>
                    <tr><td><b>Other side</b></td><td><i>A longer recess would leave less time for math.</i></td><td>It helps the opposite opinion!</td></tr></table>
                    <div class="la-rule">Save your strongest reason for last — it is what the reader remembers.</div>
                    <div class="la-tip"><b>Know your audience.</b> Writing to the principal? Give reasons a principal cares about (learning, safety).
                    Writing to kids? Give reasons kids care about. Be polite, even when you disagree — insults never persuade anyone.</div>`,
            },
            {
                h: 'End with a call to action',
                html: `<p>Persuasive writing ends by telling the reader <b>exactly what to do</b>. A good call to action is
                    <b>specific</b>: who, what, and when.</p>
                    <div class="la-cols"><div><h4>Weak ending</h4><p><i>That is what I think.</i><br><i>The end.</i><br><i>So yeah.</i></p></div>
                    <div><h4>Strong call to action</h4><p><i>Please vote yes on the dog park at the town meeting on May 3.</i><br><i>Ask the principal to add ten minutes to recess starting next month.</i></p></div></div>
                    <div class="la-warn"><b>Classic mistakes:</b> hiding your opinion until the end, giving only one reason, putting the strongest reason
                    first and then trailing off, and forgetting to say what the reader should do.</div>`,
            },
            {
                h: 'The friendly letter',
                html: `<p>A <b>friendly letter</b> goes to someone you know well: family, friends, a pen pal. It has five parts.</p>
                    <div class="la-model" style="max-width:430px">
                    <p style="text-align:right"><span class="hl1">May 12, 2026</span> &nbsp;← <b>heading</b> (date)</p>
                    <p><span class="hl2">Dear Grandpa,</span> &nbsp;← <b>greeting</b></p>
                    <p><span class="hl3">This week was busy! I got a part in the class play. How is your garden doing?</span> &nbsp;← <b>body</b></p>
                    <p><span class="hl4">Your grandson,</span> &nbsp;← <b>closing</b><br>Leo &nbsp;← <b>signature</b></p></div>
                    <table><tr><th>Part</th><th>Capitals</th><th>Punctuation</th></tr>
                    <tr><td>Date</td><td>the month</td><td>comma between the day and the year: <i>May 12, 2026</i></td></tr>
                    <tr><td>Greeting</td><td><b>every</b> word: <i>Dear Aunt Rosa</i></td><td><b>comma</b> after it</td></tr>
                    <tr><td>Closing</td><td><b>only the first</b> word: <i>Your friend</i></td><td><b>comma</b> after it</td></tr></table>`,
            },
            {
                h: 'The business letter',
                html: `<p>A <b>business letter</b> is a formal letter to a company, an official, or someone you do not know well. Use it to
                    <b>ask for something</b>, <b>share a concern</b>, give an <b>opinion</b> (a letter to the editor), or <b>thank</b> a group.</p>
                    <div class="la-model">412 Elm Street<br>Springfield, OH 45501<br>February 3, 2026 &nbsp;← <b>heading</b> (your address + date)<br><br>
                    Principal Ortiz<br>Lincoln Elementary School<br>200 School Road<br>Springfield, OH 45501 &nbsp;← <b>inside address</b> (who it goes to)<br><br>
                    <b>Dear Principal Ortiz:</b> &nbsp;← greeting with a <b>colon</b><br><br>
                    I am writing to ask if our school can start a chess club… &nbsp;← <b>body</b>: why you are writing, details, your request<br><br>
                    Sincerely, &nbsp;← closing<br>Omar Haddad &nbsp;← signature</div>
                    <table><tr><th>Friendly letter</th><th>Business letter</th></tr>
                    <tr><td>To people you know well</td><td>To companies, officials, editors</td></tr>
                    <tr><td>Greeting ends with a comma: <i>Dear Maya,</i></td><td>Greeting ends with a colon: <i>Dear Mayor Chen:</i></td></tr>
                    <tr><td>Chatty, friendly words</td><td>Polite, clear, to the point</td></tr>
                    <tr><td><i>Love, Your pal, See you soon,</i></td><td><i>Sincerely, Yours truly, Respectfully,</i></td></tr></table>`,
            },
            {
                h: 'Putting it together: a persuasive letter checklist',
                html: `<ol><li><b>Plan</b> with the OREO organizer. Know your audience.</li>
                    <li>State your <b>opinion</b> in the first sentence.</li>
                    <li>Give <b>three real reasons</b> with an <b>example</b> or fact. Strongest reason last.</li>
                    <li>Use <b>linking words</b>: First, Also, For example, Most importantly, In conclusion.</li>
                    <li>Restate your opinion and end with a specific <b>call to action</b>.</li>
                    <li>Put it in the right <b>letter format</b> and check every capital, comma, and colon.</li></ol>
                    <div class="la-tip">Read it aloud as if you were the person getting the letter. Would <i>you</i> be convinced?</div>`,
            },
        ],
        summary: [
            { topic: 'Fact or opinion', points: ['Fact: can be proved', 'Opinion: what someone thinks or feels', 'Signals: think, should, best, worst, fun…'] },
            { topic: 'OREO', points: ['Opinion first', 'Reasons + examples; strongest last', 'Opinion again + call to action'] },
            { topic: 'Weak reasons', points: ['Circular (says the opinion again)', 'Off topic', 'Supports the other side'] },
            { topic: 'Letters', points: ['Friendly: date, greeting, body, closing, signature', 'Business adds addresses; greeting ends with a colon', 'Closing: first word capitalized + comma'] },
        ],
        examples: [
            {
                title: 'Fact or opinion?', q: '"Our town has three parks." / "Our town has the prettiest parks in the state."',
                steps: ['Can we prove the first one? Yes — count the parks.', 'The second uses <i>prettiest</i>; people could disagree.'],
                answer: 'First: <b>fact</b>. Second: <b>opinion</b>.',
            },
            {
                title: 'Which reason supports it?', q: 'Opinion: <i>Our school should sell only healthy snacks.</i> (A) Kids like chips, so the school earns more selling them. (B) Healthy snacks give kids energy to learn all afternoon. (C) Our principal rides a bike to work.',
                steps: ['(A) helps the other side.', '(C) is off topic.', '(B) gives a real reason that supports the opinion.'],
                answer: '<b>(B)</b>',
            },
            {
                title: 'Spot the circular reason', q: '"Recess should be longer because a longer recess is better." Is this a strong reason?',
                steps: ['Ask "Why is a longer recess better?" — the sentence does not say.', 'It only repeats the opinion in different words.'],
                answer: '<b>No — it is circular.</b> A real reason: "Kids pay better attention after they run and play."',
            },
            {
                title: 'Choose a call to action', q: 'Opinion: <i>Our town should plant more trees.</i> Which ending is a call to action? (A) Trees give shade. (B) Join our tree-planting day at City Park on Saturday morning. (C) That is what I think.',
                steps: ['(A) is a reason, not an action.', '(C) does not ask the reader to do anything.', '(B) tells the reader what to do, where, and when.'],
                answer: '<b>(B)</b>',
            },
            {
                title: 'Fix a greeting and closing', q: 'Correct these for a friendly letter: <i>dear aunt rosa</i> / <i>Your Friend</i>',
                steps: ['Greeting: capitalize every word and add a comma → <i>Dear Aunt Rosa,</i>', 'Closing: capitalize only the first word and add a comma → <i>Your friend,</i>'],
                answer: '<b>Dear Aunt Rosa,</b> and <b>Your friend,</b>',
            },
            {
                title: 'Friendly or business?', q: 'You want to ask the city council to put a crosswalk near your school. Which kind of letter?',
                steps: ['You are writing to officials you do not know well.', 'You are making a formal request.'],
                answer: '<b>Business letter</b> (greeting ends with a colon: <i>Dear Council Members:</i>)',
            },
        ],
        practice: [
            {
                id: 'fact-opinion', name: 'Fact or opinion?', level: 1,
                directions: 'Write F if the sentence is a fact or O if it is an opinion.',
                gen(rng) {
                    const isFact = rng.bool();
                    const o = isFact ? null : rng.pick(OPIN);
                    const s = isFact ? rng.pick(FACT) : o[0];
                    const tricky = isFact && /(largest|fastest)/.test(s);
                    return {
                        q: s,
                        ans: LA.mc(null, isFact ? 'Fact' : 'Opinion', ['Fact', 'Opinion'], { keepOrder: true, inline: true }),
                        hint: 'Could you prove it by counting, measuring, or looking it up? Or does it tell what someone thinks or feels?',
                        sol: isFact ? (tricky ? 'Fact. It sounds like an opinion word, but size and speed can be measured, so it can be proved.' : 'Fact. It can be checked and proved.') : `Opinion. The word <b>${o[1]}</b> shows what someone thinks; others could disagree.`,
                    };
                },
            },
            {
                id: 'letter-part', name: 'Name the letter part', level: 1,
                directions: 'Which part of a letter is each line? Choose one.',
                gen(rng) {
                    const k = rng.int(0, 4);
                    let line;
                    if (k === 0) line = `${rng.pick(MONTHS)} ${rng.int(1, 28)}, ${rng.int(2024, 2027)}`;
                    else if (k === 1) line = rng.bool() ? `Dear ${rng.pick(FRIENDLY)},` : `Dear ${rng.pick(BUSINESS)}:`;
                    else if (k === 2) line = rng.pick(BODY);
                    else if (k === 3) line = `${rng.pick(CLOSINGS)},`;
                    else line = rng.pick(SIGNERS);
                    const why = ['A date at the top is the heading.', 'It starts with Dear and names the reader — the greeting.', 'A sentence with the message is part of the body.', 'It comes after the body and ends with a comma — the closing.', 'The writer’s name at the very end is the signature.'];
                    return {
                        q: `<b>${line}</b>`,
                        ans: LA.mc(null, PARTS[k], PARTS, { keepOrder: true, inline: true }),
                        hint: 'Picture a letter from top to bottom: date, greeting, message, closing, name.',
                        sol: why[k],
                    };
                },
            },
            {
                id: 'letter-kind', name: 'Friendly or business letter?', level: 1,
                directions: 'Which kind of letter would you write? Choose one.',
                gen(rng) {
                    const f = rng.bool();
                    const job = rng.pick(f ? FRIENDLY_JOBS : BUSINESS_JOBS);
                    return {
                        q: `You want to ${job}.`,
                        ans: LA.mc(null, f ? 'Friendly letter' : 'Business letter', ['Friendly letter', 'Business letter'], { keepOrder: true, inline: true }),
                        hint: 'Is the reader someone you know well, or a company, official, or group you are writing to formally?',
                        sol: f ? 'You are writing to someone you know well about personal news, so it is a friendly letter.' : 'You are writing formally to a company, an official, or a group, so it is a business letter.',
                    };
                },
            },
            {
                id: 'best-reason', name: 'Which reason supports the opinion?', level: 2,
                directions: 'Choose the reason that best supports the opinion.',
                gen(rng) {
                    const o = rng.pick(OPS);
                    const right = rng.pick(o.r);
                    return {
                        topic: 'op-' + o.op,
                        q: `Opinion: <i>${o.op}</i>`,
                        ans: LA.mc(rng, right, [o.opp, o.off, o.circ]),
                        hint: 'Throw out the choice that helps the other side, the one about something else, and the one that only says the opinion again.',
                        sol: `"${right}" gives a real reason. "${o.opp}" supports the other side, "${o.off}" is off topic, and "${o.circ}" is circular.`,
                    };
                },
            },
            {
                id: 'opinion-word', name: 'Find the opinion word', level: 2,
                directions: 'Write the word that shows the sentence is an opinion.',
                gen(rng) {
                    const [s, w] = rng.pick(OPIN);
                    const acc = w === 'ought' ? ['ought', 'ought to'] : w === 'too' ? ['too', 'too short'] : w === 'exciting' && /more exciting/.test(s) ? ['exciting', 'more exciting'] : [w];
                    return {
                        q: s, ans: LA.text(w, acc),
                        hint: 'Look for a word that judges (good or bad), or a word like think, feel, should, or must.',
                        sol: `<b>${w}</b> tells what the writer thinks or feels. Someone else might not agree.`,
                    };
                },
            },
            {
                id: 'letter-punct', name: 'Fix the letter parts', level: 2,
                directions: 'Rewrite each letter part with correct capital letters and punctuation.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    if (t === 0) {
                        const n = rng.pick(FRIENDLY), right = `Dear ${n},`;
                        const bad = rng.pick([lower(`dear ${n}`), `Dear ${n}`, `dear ${n},`, `Dear ${n}:`].filter(x => x !== right));
                        return { q: `Greeting for a <b>friendly</b> letter: <i>${bad}</i>`, ans: LA.rewrite(right, [right], { lines: 1 }), hint: 'Capitalize every word in a greeting. A friendly letter greeting ends with a comma.', sol: `<b>${right}</b> Every word is capitalized, and a friendly greeting ends with a comma.` };
                    }
                    if (t === 1) {
                        const n = rng.pick(BUSINESS), right = `Dear ${n}:`;
                        const bad = rng.pick([lower(`dear ${n}`), `Dear ${n},`, `dear ${n}:`, `Dear ${n}`].filter(x => x !== right));
                        return { q: `Greeting for a <b>business</b> letter: <i>${bad}</i>`, ans: LA.rewrite(right, [right], { lines: 1 }), hint: 'Capitalize every word in a greeting. A business letter greeting ends with a colon.', sol: `<b>${right}</b> Every word is capitalized, and a business greeting ends with a colon (:).` };
                    }
                    if (t === 2) {
                        const c = rng.pick(CLOSINGS), right = `${c},`;
                        const opts = [lower(c), c, lower(c) + ','];
                        if (c.includes(' ')) opts.push(titleCase(c), titleCase(c) + ',');
                        const bad = rng.pick(opts.filter(x => x !== right));
                        return { q: `Closing: <i>${bad}</i>`, ans: LA.rewrite(right, [right], { lines: 1 }), hint: 'In a closing, capitalize only the first word. Then add a comma.', sol: `<b>${right}</b> Only the first word of a closing is capitalized, and a comma follows it.` };
                    }
                    const m = rng.pick(MONTHS), d = rng.int(1, 28), y = rng.int(2024, 2027), right = `${m} ${d}, ${y}`;
                    const bad = rng.pick([`${lower(m)} ${d} ${y}`, `${m} ${d} ${y}`, `${lower(m)} ${d}, ${y}`, `${m}, ${d} ${y}`]);
                    return { q: `Date (heading): <i>${bad}</i>`, ans: LA.rewrite(right, [right], { lines: 1 }), hint: 'Capitalize the month. Put a comma between the day and the year.', sol: `<b>${right}</b> The month is capitalized, and a comma separates the day from the year.` };
                },
            },
            {
                id: 'linking', name: 'Linking words', level: 2,
                directions: 'Choose the linking word or phrase that belongs in the blank.',
                gen(rng) {
                    const o = rng.pick(OPS);
                    const k = rng.int(0, 2);
                    const right = ['First,', 'For example,', 'In conclusion,'][k];
                    const wrong = [['In conclusion,', 'For example,'], ['In conclusion,', 'First of all,'], ['For example,', 'First of all,']][k];
                    return {
                        topic: 'op-' + o.op,
                        q: opinionPara(o, k),
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: k === 0 ? 'This is the first reason after the opinion.' : k === 1 ? 'Does this sentence give a new reason, or show a real-life case of the reason before it?' : 'This sentence says the opinion again at the end.',
                        sol: k === 0 ? '<b>First,</b> introduces the first reason.' : k === 1 ? '<b>For example,</b> introduces a specific case that proves the reason before it.' : '<b>In conclusion,</b> signals the ending, where the opinion is restated.',
                    };
                },
            },
            {
                id: 'cut-reason', name: 'Which sentence does not support?', level: 3,
                directions: 'Read the opinion paragraph. Choose the sentence that does NOT support the writer’s opinion.',
                gen(rng) {
                    const o = rng.pick(OPS);
                    const type = rng.pick(['opp', 'off']);
                    const bad = o[type];
                    const rs = o.r.slice();
                    rs.splice(rng.int(1, 3), 0, bad);
                    return {
                        topic: 'op-' + o.op,
                        q: `${o.op} ${rs.join(' ')} ${o.cta}`,
                        ans: LA.mc(rng, bad, o.r.slice()),
                        hint: 'Check each sentence: does it give a reason to AGREE with the first sentence?',
                        sol: type === 'opp' ? `"${bad}" gives a reason for the other side, so it weakens the writer’s opinion.` : `"${bad}" is off topic; it has nothing to do with the opinion.`,
                    };
                },
            },
            {
                id: 'circular', name: 'Spot the circular reason', level: 3,
                directions: 'Choose the "reason" that only repeats the opinion instead of giving a real reason.',
                gen(rng) {
                    const o = rng.pick(OPS);
                    return {
                        topic: 'op-' + o.op,
                        q: `Opinion: <i>${o.op}</i><br>Which one is NOT a real reason?`,
                        ans: LA.mc(rng, o.circ, rng.sample(o.r, 2)),
                        hint: 'Ask "Why?" after each one. Which choice gives no new information — just the opinion in other words?',
                        sol: `"${o.circ}" goes in a circle: it gives the opinion as its own reason. The others tell WHY.`,
                    };
                },
            },
            {
                id: 'cta', name: 'Choose the call to action', level: 3,
                directions: 'Choose the best call to action to end the opinion piece.',
                gen(rng) {
                    const o = rng.pick(OPS);
                    const other = rng.pick(OPS.filter(x => x !== o)).cta;
                    return {
                        topic: 'op-' + o.op,
                        q: `Opinion: <i>${o.op}</i><br>Which sentence is the best call to action?`,
                        ans: LA.mc(rng, o.cta, [other, rng.pick(o.r), rng.pick(['That is all I have to say.', 'Anyway, that is what I think.', 'The end.', 'Thank you for reading my paragraph.'])]),
                        hint: 'A call to action tells THIS reader exactly what to do about THIS opinion.',
                        sol: `"${o.cta}" asks the reader to do something specific about this topic. One choice is about a different topic, one is a reason, and one does not ask for any action.`,
                    };
                },
            },
            {
                id: 'write-opinion', name: 'Write an opinion paragraph', level: 3,
                directions: 'Plan with the OREO organizer. Then write an opinion paragraph.',
                gen(rng) {
                    const o = rng.pick(OPS);
                    return {
                        topic: 'op-' + o.op,
                        q: `<b>${o.q}</b> Write a paragraph that gives your opinion, at least three reasons, an example, and a call to action. (You may take either side.)`,
                        ans: LA.open(opinionSample(o), ['States my opinion in the first sentence', 'Gives at least three real reasons (none circular or off topic)', 'Includes an example or fact', 'Saves the strongest reason for last', 'Uses linking words (First, Also, For example, In conclusion)', 'Restates the opinion and ends with a call to action'], { lines: 8, organizer: OREO_ORG }),
                        hint: 'Decide your opinion first. Then list your reasons and pick the strongest one to go last.',
                        sol: 'Compare with the sample and the checklist. Your reasons may be different — or even on the other side.',
                    };
                },
            },
            {
                id: 'write-letter', name: 'Write a letter', level: 3,
                directions: 'Plan your letter in the organizer. Then write the letter with all of its parts.',
                gen(rng) {
                    const L = rng.pick(LETTERS);
                    const f = L.kind === 'friendly';
                    return {
                        q: L.t,
                        ans: LA.open(L.s, f
                            ? ['A date, with a comma between the day and year', 'A greeting with every word capitalized and a comma', 'A body with news and at least one question', 'A closing with only the first word capitalized and a comma', 'My signature']
                            : ['A heading (my address and the date) and an inside address', 'A greeting with a colon (Dear Mayor Chen:)', 'A body that says why I am writing, gives details, and makes a clear request', 'A polite tone', 'A closing (Sincerely,) and my signature'],
                        { lines: 9, organizer: f ? FRIENDLY_ORG : BUSINESS_ORG }),
                        hint: f ? 'Date, greeting, body, closing, signature. What news will you share? What will you ask?' : 'Heading, inside address, greeting with a colon, body, closing, signature. What exactly are you asking for?',
                        sol: f ? 'A friendly letter has a date, a greeting with a comma, a body with news and a question, a closing with a comma, and a signature. Compare with the sample.' : 'A business letter has your address and the date, the reader’s address, a greeting with a colon, a polite body that makes a clear request, a closing, and a signature. Compare with the sample.',
                    };
                },
            },
        ],
        assignment: [
            ['fact-opinion', 5], ['letter-part', 5], ['letter-kind', 3],
            ['best-reason', 4], ['opinion-word', 4], ['letter-punct', 6], ['linking', 3],
            ['cut-reason', 4], ['circular', 3], ['cta', 3], ['write-opinion', 1], ['write-letter', 1],
        ],
    });
})();
