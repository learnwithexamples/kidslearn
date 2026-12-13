/* Grammar · Step 11 · Capitalization, Commas & Titles (grades 3–6). */
(function () {
    'use strict';
    const b = LA.b, cap = LA.cap;

    // ── Capital or not? The {word} is shown lowercase; its spelling in braces is the correct one. ──
    const WHY = {
        date: 'Days of the week, months and holidays are proper nouns, so they get a capital.',
        season: 'Seasons (spring, summer, fall, autumn, winter) are NOT capitalized.',
        titleName: 'A title right before a person’s name is part of the name, so it gets a capital.',
        titleGen: 'A title used without a name is just a common noun.',
        famName: 'A family word used as a name gets a capital. (Test: you could put a real name in its place.)',
        famMy: 'After my, your, his, her, our or their, a family word is not a name — no capital.',
        dir: 'A direction (north, south, east, west, left, right) is not capitalized when it just tells which way.',
        region: 'When a direction word names a region of the country (the South, the Midwest), it is a proper noun.',
        place: 'This is part of the name of one specific place or thing, so it is a proper noun.',
        common: 'This is a general word, not the name of one special person, place or thing — a common noun.',
        lang: 'Languages, nationalities and countries are always capitalized.',
        subject: 'School subjects are not capitalized — unless the subject is a language (English, Spanish).',
        I: 'The word I is always a capital letter.',
        name: 'Names of people and pets are proper nouns.',
        team: 'The name of a team is a proper noun.',
        brand: 'A brand name is a proper noun, so it gets a capital — but the product word after it (bricks, crayons, sneakers) is a common noun.',
        history: 'Names of historical events, eras and documents (the Civil War, the Middle Ages, the Constitution) are proper nouns.',
        planet: 'The names of planets are proper nouns. <i>Earth</i> gets a capital when it is the name of our planet.',
        earth: 'Here <i>earth</i> means dirt or soil, not the name of the planet — no capital.',
        sunmoon: 'In everyday writing, <i>the sun</i> and <i>the moon</i> are common nouns — no capital.',
        org: 'The name of an organization or group is a proper noun.',
        award: 'The name of a special award or prize is a proper noun.',
        quote: 'The first word of a quoted sentence gets a capital, even in the middle of your sentence.',
        closing: 'In a letter closing, only the FIRST word gets a capital.',
    };
    const CAPQ = [
        ['We go swimming every {summer}.', 'season'], ['My birthday is in {July}.', 'date'], ['Is {Aunt} Rosa coming to dinner?', 'titleName'],
        ['My {aunt} lives in Ohio.', 'famMy'], ['Can {Mom} drive us to practice?', 'famName'], ['I asked my {mom} for help.', 'famMy'],
        ['We drove {south} for three hours.', 'dir'], ['My cousins live in the {South}.', 'region'], ['Our class visited the {Grand} Canyon.', 'place'],
        ['We hiked up a tall {mountain}.', 'common'], ['We hiked up {Mount} Rainier.', 'place'], ['We canoed on the {Mississippi} River.', 'place'],
        ['We canoed on the Mississippi {River}.', 'place'], ['The {river} was very cold.', 'common'], ['My favorite day is {Saturday}.', 'date'],
        ['In the {fall}, the leaves turn red.', 'season'], ['Leo speaks {Spanish} at home.', 'lang'], ['Our {principal} visited our class.', 'titleGen'],
        ['Have you met {Principal} Ortiz?', 'titleName'], ['The {doctor} checked my ears.', 'titleGen'], ['We visited {Dr.} Patel on Monday.', 'titleName'],
        ['We celebrate {Thanksgiving} in November.', 'date'], ['Our class {holiday} party is on Friday.', 'common'], ['My dog’s name is {Pepper}.', 'name'],
        ['Main {Street} is closed today.', 'place'], ['Our {street} is very quiet.', 'common'], ['Ava and {I} went sledding.', 'I'],
        ['I live in the city of {Chicago}.', 'place'], ['I live in a big {city}.', 'common'], ['My grandparents are from {Mexico}.', 'lang'],
        ['We study {science} after lunch.', 'subject'], ['We study {French} after lunch.', 'lang'], ['My favorite {planet} is Saturn.', 'common'],
        ['My favorite planet is {Saturn}.', 'place'], ['The {Pacific} Ocean is huge.', 'place'], ['We swam in the {ocean}.', 'common'],
        ['Our school is {Lincoln} Elementary School.', 'place'], ['I go to an {elementary} school.', 'common'], ['The {Fourth} of July is a holiday.', 'date'],
        ['We met {Coach} Rivera at the field.', 'titleName'], ['The {coach} blew her whistle.', 'titleGen'], ['In {winter}, we build snow forts.', 'season'],
        ['My brother was born on a {Tuesday}.', 'date'], ['After dinner, {Grandpa} told us a story.', 'famName'], ['My {grandpa} told us a story.', 'famMy'],
        ['The {Statue} of Liberty stands in New York Harbor.', 'place'], ['We saw a {statue} in the park.', 'common'], ['My {teacher} is Mr. Kim.', 'titleGen'],
        ['We crossed the {Golden} Gate Bridge.', 'place'], ['We crossed a long {bridge}.', 'common'], ['Lake {Michigan} is one of the Great Lakes.', 'place'],
        ['We fished in a small {lake}.', 'common'], ['Our soccer team is called the {Tigers}.', 'team'], ['Turn {left} at the corner.', 'dir'],
        ['We drove {east} to the coast.', 'dir'], ['We visited Japan last {spring}.', 'season'], ['I read a book about {Abraham} Lincoln.', 'name'],
        ['Lincoln was the sixteenth {president}.', 'titleGen'], ['We read about {President} Lincoln.', 'titleName'], ['We visited {Uncle} Ben on Sunday.', 'titleName'],
        ['My {uncle} makes great pancakes.', 'famMy'], ['This book is written in {English}.', 'lang'], ['Our {dentist} is very friendly.', 'titleGen'],
        ['The puppy’s name is {Biscuit}.', 'name'], ['Mia was born in {Texas}.', 'place'], ['Mia was born in a small {town}.', 'common'],
        ['The parade is on {Memorial} Day.', 'date'], ['Our family visited the {Midwest} last year.', 'region'], ['We learned about {history} today.', 'subject'],
        ['Thank you, {Dad}, for the ride.', 'famName'], ['We have {math} on Mondays.', 'subject'],
        ['Our family drives {north} every summer.', 'dir'], ['Grandpa grew up in the {West}.', 'region'], ['We celebrate {Earth} Day in April.', 'date'],
        ['School starts the day after {Labor} Day.', 'date'], ['The {library} closes at six.', 'common'], ['We borrowed books from the {Hillside} Public Library.', 'place'],
        ['My {sister} loves to draw.', 'famMy'], ['Can {Grandma} come to the game?', 'famName'], ['I wrote a letter to {Senator} Lopez.', 'titleName'],
        ['The {senator} gave a speech.', 'titleGen'], ['In {autumn}, we rake the leaves.', 'season'], ['My cousin is learning {Chinese}.', 'lang'],
        ['We have {art} on Thursdays.', 'subject'], ['The {Rocky} Mountains are covered in snow.', 'place'], ['Our {dog} loves the snow.', 'common'],
        ['Our team, the {Rockets}, won again.', 'team'], ['I helped {Mrs.} Gomez carry her groceries.', 'titleName'],
        ['We built a castle with {Lego} bricks.', 'brand'], ['We built a castle with Lego {bricks}.', 'brand'], ['I colored the map with {Crayola} crayons.', 'brand'],
        ['I colored the map with Crayola {crayons}.', 'brand'], ['We learned about the {Civil} War.', 'history'], ['The {war} lasted four years.', 'common'],
        ['Knights lived in castles during the {Middle} Ages.', 'history'], ['The {Constitution} was signed in 1787.', 'history'], ['The {Boston} Tea Party happened in 1773.', 'history'],
        ['We read part of the {Declaration} of Independence.', 'history'], ['{Earth} is the third planet from the sun.', 'planet'], ['Mars is smaller than {Earth}.', 'planet'],
        ['We saw {Venus} shining after sunset.', 'planet'], ['Plant the seeds in the soft {earth}.', 'earth'], ['The worm wiggled back into the {earth}.', 'earth'],
        ['The {sun} rose over the hills.', 'sunmoon'], ['The {moon} was full last night.', 'sunmoon'], ['Earth travels around the {sun}.', 'sunmoon'],
        ['My sister joined the {Girl} Scouts.', 'org'], ['The {Red} Cross helps people after floods.', 'org'], ['My aunt works for a {company} that makes toys.', 'common'],
        ['My grandma is {Korean}.', 'lang'], ['We ate {Italian} food for dinner.', 'lang'], ['The {mayor} cut the ribbon.', 'titleGen'],
        ['We met {Mayor} Chen at the fair.', 'titleName'], ['She won the {Nobel} Prize for her work.', 'award'], ['Our class won a {prize} for the best float.', 'common'],
        ['Dad said, "{We} leave at noon."', 'quote'], ['Mia asked, "{Can} I come too?"', 'quote'], ['Yours {truly},', 'closing'], ['Your loving {grandson},', 'closing'],
    ];
    const capParts = ([s]) => {
        const w = s.match(/\{([^}]+)\}/)[1];
        const shown = s.replace(/\{([^}]+)\}/, (_, x) => `<b>${x.toLowerCase()}</b>`);
        return { w, shown, yes: /^[A-Z]/.test(w) };
    };

    // ── Rewrite with capitals: correct sentences; the question shows them all lowercase. ──
    const CAPFIX = [
        'My uncle lives on Maple Street in Denver, Colorado.', 'Last spring Dr. Patel visited the Grand Canyon.', 'Can Mom and I go to the parade on the Fourth of July?',
        'Our class went to the Field Museum in Chicago on Friday.', 'In June my family drove across Texas to visit Aunt Lucy.', 'The Nile River is the longest river in Africa.',
        'Mr. and Mrs. Lee speak Korean and English.', 'We celebrate Thanksgiving on the fourth Thursday in November.', 'On Monday, Coach Rivera taught us a new play.',
        'Grandma flew from Miami to Seattle in December.', 'Is your birthday in March or in April?', 'Jamal and I read about Harriet Tubman in our history book.',
        'The Rocky Mountains stretch from Canada to New Mexico.', 'My cousin goes to Jefferson Middle School in Ohio.', 'We watched fireworks over the Hudson River on New Year’s Eve.',
        'Last winter we went sledding with Uncle Ray.', 'Does Dad know that Principal Gomez called?', 'Our family visited the Statue of Liberty in New York.',
        'The Pacific Ocean is bigger than the Atlantic Ocean.', 'Ms. Rivera teaches French on Tuesdays.', 'This summer we will camp at Yellowstone National Park.',
        'My best friend moved to Paris, France, in August.', 'We learned about Mars and Jupiter in science class.', 'Every fall my grandpa makes apple pie for Halloween.',
        'Kenji was born in Tokyo, Japan.', 'Our team, the Hawks, won the game on Saturday.', 'The Golden Gate Bridge is in San Francisco.',
        'Have you ever been to Mexico City?', 'In the spring, Aunt Maria plants tulips.', 'Dr. Chen said my arm will heal by Valentine’s Day.',
        'We drove north to visit Grandma in Vermont.', 'The Amazon River flows through Brazil.', 'Our neighbor, Mrs. Okafor, grew up in Nigeria.',
        'Lin and I made cards for Mother’s Day.', 'My sister was born on a Wednesday in October.', 'The Mississippi River flows through the Midwest.',
        'Next Friday, Mom will take us to the Museum of Science.', 'Ravi speaks Hindi with his grandparents.', 'We took a ferry across Lake Michigan.',
        'Our school closes for Labor Day.', 'The Wright brothers flew their first plane in North Carolina.', 'President Lincoln gave a famous speech in Pennsylvania.',
        'My mom and Aunt Jen both love the Boston Red Sox.', 'In July we hiked the trails of Mount Hood.',
        'Last Tuesday, Aunt Mei took us to the Brooklyn Bridge.', 'My dad and I visited Grandpa in Phoenix, Arizona.', 'Every summer we swim in Lake Erie.',
        'Our neighbor speaks Italian, Spanish, and English.', 'Dr. Lopez said I can play soccer again in May.', 'The Great Wall of China is very long.',
        'On Saturday, Coach Diaz took our team to see the Chicago Cubs.', 'This fall my sister started at Roosevelt High School.', 'Is Mount Everest taller than Mount Kilimanjaro?',
        'My mom grew up in the South, near Atlanta.',
        'My aunt teaches Spanish and science at Lincoln Middle School.', 'We studied the American Revolution in history class.', 'Last summer we drove west to the Rocky Mountains.',
        'My brother built a rocket out of Lego bricks.', 'The Constitution was signed in Philadelphia.', 'Knights and castles were common in the Middle Ages.',
        'Earth and Mars both have seasons.', 'The Red Cross helped families after the flood in Iowa.', 'We met Mayor Chen, and the mayor shook our hands.',
        'On Saturday the moon looked orange over Lake Erie.', 'Grandpa said, "We will plant the garden in May."',
    ];
    const lowerAll = s => s.toLowerCase();

    // ── Titles (stored correctly capitalized). Small words kept lowercase in the middle: ──
    const SMALL = ['a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'of', 'in', 'on', 'at', 'to', 'by'];
    const TITLES = [
        'The Secret of the Old Lighthouse', 'A Dragon in My Backpack', 'The Boy Who Talked to Owls', 'Rain on the Roof', 'My Dog Is a Superhero',
        'The Mystery at Maple Lake', 'How the Zebra Got Its Stripes', 'Tales of the Deep Blue Sea', 'A Day at the Beach', 'The Cat and the Moon',
        'When the Snow Falls', 'The Lost Key', 'The Girl and the Giant', 'Ode to a Tomato', 'Pancakes for Breakfast', 'The Night the Lights Went Out',
        'A Home for a Hermit Crab', 'The Song of the Whales', 'Kids in the Kitchen', 'The Race to the Moon', 'My Summer at Camp',
        'The Case of the Missing Sock', 'A Robot Named Rex', 'The Giant Pumpkin Contest', 'Secrets of the Rain Forest', 'The Last Day of School',
        'What Is in the Box', 'The Queen of the Ants', 'A Trip to the Farm', 'The Moon Is a Balloon', 'Snowflakes and Sunshine', 'Life on a Coral Reef',
        'Why Owls Hunt at Night', 'The Brave Little Tugboat', 'Dancing in the Rain', 'The Silver Moon', 'Ten Tips for New Puppy Owners', 'The Planets and Their Moons',
    ];
    const titleWhy = t => {
        const smalls = t.split(' ').slice(1, -1).filter(w => SMALL.includes(w));
        return `Capitalize the first word, the last word and every important word${smalls.length ? `. Short words like <i>${[...new Set(smalls)].join(', ')}</i> stay lowercase in the middle` : ''}.`;
    };
    const LONG = ['book', 'movie', 'magazine', 'newspaper', 'TV series', 'play', 'album'];
    const SHORT = ['song', 'poem', 'short story', 'magazine article', 'chapter of a book', 'TV episode'];
    const PERIODICALS = ['Young Explorer', 'The Riverside Times', 'Puzzle Planet', 'The Morning Star', 'Animal Pals', 'Sports Kids Now', 'The Valley Herald', 'Science Spark'];
    const SERIES = ['Ocean Detectives', 'The Cooking Kids', 'Space Rangers', 'Backyard Builders', 'The Pet Vet', 'Planet Puzzlers'];
    const MARKS = ['italics (or underline when you write by hand)', 'quotation marks'];

    // Sentences with a SHORT work's title; {T} becomes the title.
    const QFRAMES = [
        ['My favorite song is {T}.', 'song'], ['We sang {T} at the spring concert.', 'song'], ['Our class read the poem {T} aloud.', 'poem'],
        ['Did you read the short story {T}?', 'short story'], ['I read an article called {T} in a kids’ magazine.', 'article'],
        ['The first chapter is called {T}.', 'chapter'], ['Grandpa taught me the song {T}.', 'song'], ['Jada wrote a poem called {T} for the contest.', 'poem'],
        ['{T} is the best story in the whole book.', 'story'], ['Have you heard the song {T}?', 'song'], ['Ms. Reed read us the story {T}.', 'story'],
        ['The poem {T} has four stanzas.', 'poem'],
    ];
    const quoteIt = (frame, t) => frame.replace(/\{T\}([.,])?/, (_, p) => `"${t}${p || ''}"`);

    // ── Commas in a series ──
    const LISTS = [
        ['For the picnic we packed {L}.', ['sandwiches', 'apples', 'juice', 'carrots', 'cookies', 'cheese']],
        ['At the zoo we saw {L}.', ['lions', 'zebras', 'giraffes', 'monkeys', 'elephants', 'hippos', 'penguins']],
        ['Please bring {L} to class.', ['pencils', 'crayons', 'glue', 'scissors', 'markers', 'notebooks']],
        ['My favorite sports are {L}.', ['soccer', 'basketball', 'tennis', 'swimming', 'baseball', 'hockey']],
        ['We planted {L} in the garden.', ['tomatoes', 'beans', 'carrots', 'sunflowers', 'peppers', 'pumpkins']],
        ['{L} went to the library after school.', ['Ava', 'Ben', 'Kim', 'Omar', 'Lily', 'Raj', 'Sofia', 'Theo']],
        ['The puppy {L}.', ['jumped', 'barked', 'wagged its tail', 'rolled over', 'chased the ball']],
        ['We need {L} for the cake.', ['flour', 'sugar', 'eggs', 'butter', 'milk']],
        ['The flag has {L} stripes.', null],
        ['In the pond we found {L}.', ['frogs', 'tadpoles', 'snails', 'turtles', 'minnows']],
        ['Our class visited {L} on the trip.', ['Ohio', 'Indiana', 'Kentucky', 'Illinois']],
        ['Mom bought {L} at the market.', ['peaches', 'plums', 'corn', 'bread', 'honey']],
        ['At recess we {L}.', ['played tag', 'jumped rope', 'swung on the swings', 'built a fort']],
    ].filter(x => x[1]);
    const series = items => items.length === 2 ? items.join(' and ') : `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
    const noCommas = items => `${items.slice(0, -1).join(' ')} and ${items[items.length - 1]}`;
    const fillL = (frame, txt) => { const s = frame.replace('{L}', txt); return cap(s); };

    // ── Dates and places ──
    const CITIES = [['Tulsa', 'Oklahoma'], ['Austin', 'Texas'], ['Portland', 'Maine'], ['Boise', 'Idaho'], ['Tampa', 'Florida'], ['Denver', 'Colorado'], ['Reno', 'Nevada'],
        ['Salem', 'Oregon'], ['Dayton', 'Ohio'], ['Mobile', 'Alabama'], ['Fresno', 'California'], ['Albany', 'New York'], ['Omaha', 'Nebraska'], ['Madison', 'Wisconsin'],
        ['Tucson', 'Arizona'], ['Raleigh', 'North Carolina'], ['Spokane', 'Washington'], ['Savannah', 'Georgia']];
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    // {C} city+state, {D} full date, {W} weekday + month day, {G} an older date
    const DFRAMES = [
        'We moved to {C} on {D}.', 'On {D}, our family visited {C}.', '{C}, is where my cousin was born.', 'My grandma was born on {G}, in {C}.',
        'The letter from {C}, arrived on {W}.', 'The fair in {C}, starts on {D}.', '{D}, was the day our puppy came home.', 'Dad flew to {C}, on {W}.',
        'The science fair will be held on {W}.', 'Our new library opened on {D}.', 'My aunt lives in {C}.', 'The postcard came from {C}.',
    ];
    function makeDate(rng, frame) {
        const [city, state] = rng.pick(CITIES);
        const m = rng.pick(MONTHS), d = rng.int(1, 28), y = rng.int(2015, 2025), gy = rng.int(1950, 1965), wd = rng.pick(DAYS);
        const right = frame.replace(/\{C\}/, `${city}, ${state}`).replace(/\{D\}/, `${m} ${d}, ${y}`).replace(/\{G\}/, `${m} ${d}, ${gy}`).replace(/\{W\}/, `${wd}, ${m} ${d}`);
        const kinds = [];
        if (/\{D\}|\{G\}/.test(frame)) kinds.push('date');
        if (/\{W\}/.test(frame)) kinds.push('weekday');
        if (/\{C\}/.test(frame)) kinds.push('place');
        return { right, bare: right.replace(/,/g, ''), kinds, city, state };
    }
    const dateWhy = (r) => {
        const bits = [];
        if (r.kinds.includes('date')) bits.push('a comma between the day and the year (and after the year if the sentence keeps going)');
        if (r.kinds.includes('weekday')) bits.push('a comma between the day of the week and the month');
        if (r.kinds.includes('place')) bits.push('a comma between the city and the state (and after the state if the sentence keeps going)');
        return `Use ${bits.join('; ')}.`;
    };

    // ── Introductions and direct address: correct sentences; codes w = intro word, c = intro clause/phrase, a = direct address ──
    const CI = [
        ['Yes, Carlos, you may go.', 'wa'], ['No, I have not finished my homework.', 'w'], ['Well, we could try again tomorrow.', 'w'],
        ['Kim, please pass the salt.', 'a'], ['Can you help me, Dad?', 'a'], ['Thank you for the card, Grandma.', 'a'],
        ['Class, please line up at the door.', 'a'], ['Yes, the library is open today.', 'w'], ['When the bell rang, we ran outside.', 'c'],
        ['After we finished dinner, we played cards.', 'c'], ['Because it was raining, the game was canceled.', 'c'], ['If you see Omar, tell him to call me.', 'c'],
        ['Oh, I forgot my lunch again.', 'w'], ['Leo, did you feed the fish?', 'a'], ['Did you feed the fish, Leo?', 'a'],
        ['I think, Maya, that you are right.', 'a'], ['No, Ms. Park, I did not see the bus.', 'wa'], ['Well, Jamal, what do you think?', 'wa'],
        ['Yes, we can go to the park after school.', 'w'], ['Before the movie started, we bought popcorn.', 'c'], ['While Mom was cooking, I set the table.', 'c'],
        ['Friends, thank you for coming to my party.', 'a'], ['Mr. Diaz, may I sharpen my pencil?', 'a'], ['Grandpa, tell us the story about the bear.', 'a'],
        ['As soon as the sun came up, the birds began to sing.', 'c'], ['Although it was cold, we went swimming.', 'c'], ['Yes, Mom, I brushed my teeth.', 'wa'],
        ['Well, that was a surprise!', 'w'], ['Please sit down, everyone.', 'a'], ['Since you asked so nicely, you may have two cookies.', 'c'],
        ['No, the store is closed on Sundays.', 'w'], ['Lily, your painting is beautiful.', 'a'], ['Your painting is beautiful, Lily.', 'a'],
        ['Until the rain stops, we will stay inside.', 'c'], ['Oh, look at that rainbow!', 'w'], ['Unless you hurry, you will miss the bus.', 'c'],
        ['Coach, can I play goalie today?', 'a'], ['Yes, you may borrow my markers.', 'w'], ['Whenever it snows, our school closes early.', 'c'],
        ['Thank you, Dr. Smith, for helping my dog.', 'a'], ['At the end of the day, we cleaned our desks.', 'c'], ['In the middle of the night, the puppy started barking.', 'c'],
        ['On the first day of spring, we planted seeds.', 'c'], ['Hey, Rosa, wait for me!', 'wa'], ['No, Grandpa, I have never seen a moose.', 'wa'],
        ['No, thank you, Ms. Lee.', 'wa'], ['Mom, where are my soccer shoes?', 'a'], ['Are you ready for the test, class?', 'a'],
        ['Well, I guess we can share.', 'w'], ['Oh, I love this song!', 'w'], ['After the parade ended, we went out for ice cream.', 'c'],
        ['If it snows tomorrow, we will build a snowman.', 'c'], ['Yes, Coach, I will run one more lap.', 'wa'], ['During the long, cold winter, the bears slept in their dens.', 'c'],
        ['Grandma, thank you for the sweater.', 'a'], ['Because the bus was late, we missed the first bell.', 'c'],
    ];
    const ciWhy = code => [
        code.includes('w') ? 'a comma follows an introductory word (yes, no, well, oh, hey)' : '',
        code.includes('c') ? 'a comma follows the introductory clause or phrase' : '',
        code.includes('a') ? 'commas set off the name of the person being spoken to' : '',
    ].filter(Boolean).join('; ');

    // ── Comma reasons (for "why the comma?") ──
    const REASON = {
        series: 'to separate items in a series', date: 'to separate the day and the year in a date', place: 'to separate a city and a state',
        w: 'after an introductory word like yes, no or well', a: 'to set off the name of a person being spoken to',
        c: 'after an introductory clause or phrase', compound: 'before the conjunction in a compound sentence',
        i: 'to set off an interrupting word or phrase', tag: 'before a tag question at the end', not: 'to set off a contrast that begins with not',
    };
    // Reasons that could also fit each other's sentences ("Leo, not Ben, scored" is a contrast AND an interrupter) are never offered together.
    const CLASH = { i: ['a', 'not'], not: ['i'], a: ['i'] };
    const COMPOUND = ['The rain stopped, and the sun came out.', 'I wanted to swim, but the pool was closed.', 'We can play chess, or we can read.',
        'The bus was late, so we walked to school.', 'Penguins cannot fly, but they swim very well.', 'The lights went down, and the movie began.',
        'Ravi forgot his lunch, so his friend shared a sandwich.', 'The hill looked steep, but the climb was easy.'];

    // ── Commas around extras: i = interrupter, tag = tag question, not = contrast with not, too = too in the middle ──
    const INT = [
        ['The trip, however, was canceled.', 'i'], ['My brother, of course, ate the last cookie.', 'i'], ['Our team, in fact, has never lost a home game.', 'i'],
        ['The answer, I think, is seven.', 'i'], ['Owls, for example, can turn their heads very far.', 'i'], ['This bridge, by the way, is over one hundred years old.', 'i'],
        ['The test, I hope, will be easy.', 'i'], ['Ms. Lee, on the other hand, likes cats better than dogs.', 'i'], ['The museum, however, is closed on Mondays.', 'i'],
        ['Some birds, for example, cannot fly.', 'i'], ['My little sister, of course, wanted to come along.', 'i'], ['The story, in my opinion, was too short.', 'i'],
        ['Snakes, in fact, have no eyelids.', 'i'], ['The rain, I believe, will stop by noon.', 'i'], ['Some animals, for instance, sleep all winter.', 'i'],
        ['The movie, by the way, starts at seven.', 'i'], ['Our dog, however, refused to take a bath.', 'i'], ['The coach, I think, was proud of us.', 'i'],
        ['The pizza, of course, was gone in minutes.', 'i'], ['My grandpa, in fact, was born in Kenya.', 'i'], ['These shoes, on the other hand, are very comfortable.', 'i'],
        ['Jupiter, for example, has dozens of moons.', 'i'], ['The library, as you know, opens at nine.', 'i'], ['Tomatoes, believe it or not, are a kind of fruit.', 'i'],
        ['The puppy, after all, is only ten weeks old.', 'i'],
        ['You’re coming to the party, aren’t you?', 'tag'], ['It’s cold today, isn’t it?', 'tag'], ['You can swim, can’t you?', 'tag'],
        ['Sam finished his project, didn’t he?', 'tag'], ['The bus is late again, isn’t it?', 'tag'], ['We won the game, didn’t we?', 'tag'],
        ['You don’t like spinach, do you?', 'tag'], ['Maya can play the piano, can’t she?', 'tag'], ['That was a great movie, wasn’t it?', 'tag'],
        ['They live next door, don’t they?', 'tag'], ['The store opens at nine, doesn’t it?', 'tag'], ['You haven’t seen my keys, have you?', 'tag'],
        ['We should leave soon, shouldn’t we?', 'tag'],
        ['I ordered soup, not salad.', 'not'], ['We need the blue paint, not the red paint.', 'not'], ['The party is on Saturday, not Sunday.', 'not'],
        ['Leo, not Ben, scored the goal.', 'not'], ['The sound came from a frog, not a toad.', 'not'], ['Our class voted for pizza, not tacos.', 'not'],
        ['Ana is my cousin, not my sister.', 'not'], ['Turn left at the bakery, not the bank.', 'not'], ['The meeting starts at two, not three.', 'not'],
        ['Mia, not her brother, fed the fish.', 'not'],
        ['I, too, was surprised by the ending.', 'too'], ['My dad, too, loves old cartoons.', 'too'], ['Kai, too, wanted a turn on the swing.', 'too'],
        ['Our teacher, too, laughed at the joke.', 'too'],
    ];
    const INT_HINT = {
        i: 'Find the words that interrupt the sentence. Could you lift them out and still have a complete sentence?',
        tag: 'Find the short question tacked onto the end of the statement.',
        not: 'Find the part that begins with <i>not</i> and shows a contrast.',
        too: 'Where does <i>too</i> sit — at the end, or in the middle, interrupting the sentence?',
    };
    const INT_SOL = {
        i: 'An interrupter can be lifted out and the sentence still works, so it gets a comma on <b>both sides</b>.',
        tag: 'A comma separates the statement from the tag question at the end.',
        not: 'A contrast that begins with <i>not</i> is set off with a comma (with commas on both sides when it sits in the middle).',
        too: 'When <i>too</i> interrupts the middle of a sentence, it gets a comma on both sides.',
    };

    // ── Commas for clarity: [with comma, its meaning, without comma, its meaning] ──
    const CLEAR = [
        ['Let’s eat, Grandma.', 'We are inviting Grandma to come and eat.', 'Let’s eat Grandma.', 'We are planning to eat Grandma. (Yikes!)'],
        ['Can you call, Dad?', 'We are asking Dad if he can make a phone call.', 'Can you call Dad?', 'We are asking someone to phone Dad.'],
        ['Let’s draw, Maya.', 'We are inviting Maya to draw with us.', 'Let’s draw Maya.', 'We are going to make a picture of Maya.'],
        ['Let’s watch, Kai.', 'We are telling Kai that we should watch.', 'Let’s watch Kai.', 'We are going to watch what Kai does.'],
        ['Keep calling, Sam.', 'We are telling Sam to keep making phone calls.', 'Keep calling Sam.', 'Someone is told to keep phoning Sam.'],
        ['Call me, Mr. Lee.', 'We are asking Mr. Lee to phone us.', 'Call me Mr. Lee.', 'The speaker’s name is Mr. Lee, and you should use it.'],
        ['Lily, my sister is here.', 'Someone tells Lily that the speaker’s sister has arrived.', 'Lily, my sister, is here.', 'Lily is the speaker’s sister, and she has arrived.'],
        ['Omar, my coach is calling.', 'Someone tells Omar that the speaker’s coach is calling.', 'Omar, my coach, is calling.', 'Omar is the speaker’s coach, and he is calling.'],
        ['Kim, said the teacher, is late.', 'The teacher said that Kim is late.', 'Kim said the teacher is late.', 'Kim said that the teacher is late.'],
        ['Mom, said Dad, is the best cook.', 'Dad said that Mom is the best cook.', 'Mom said Dad is the best cook.', 'Mom said that Dad is the best cook.'],
        ['I thanked my sisters, Ana and Rosa.', 'I thanked two people: my sisters, who are named Ana and Rosa.', 'I thanked my sisters, Ana, and Rosa.', 'I thanked my sisters and also two other people, Ana and Rosa.'],
        ['Don’t stop, Max.', 'Max is being told to keep going.', 'Don’t stop Max.', 'Someone is told not to get in Max’s way.'],
        ['Help, Rosa!', 'Someone is calling out to Rosa because they need help.', 'Help Rosa!', 'Someone is told to go and help Rosa.'],
        ['We are going to paint, Ava.', 'We are telling Ava that we are going to paint.', 'We are going to paint Ava.', 'We are going to put paint on Ava.'],
        ['Are you ready to film, Jada?', 'We are asking Jada if she is ready to start filming.', 'Are you ready to film Jada?', 'We are asking someone if they are ready to film Jada.'],
        ['Let’s ask, Dad.', 'We are telling Dad that we should ask.', 'Let’s ask Dad.', 'We are going to ask Dad a question.'],
    ];

    // ── Commas that do NOT belong: ^, marks the bad comma. Kinds: sv, two, first, last, conj, my, vo ──
    const EXTRA = [
        ['The girl in the green coat^, won the race.', 'sv'], ['My best friend from camp^, sent me a postcard.', 'sv'], ['Everyone in the band^, practiced after school.', 'sv'],
        ['The big box on the porch^, is for you.', 'sv'], ['Our new neighbors from Ohio^, have three dogs.', 'sv'], ['The tallest tree in the park^, fell in the storm.', 'sv'],
        ['All of the students^, brought their lunches.', 'sv'], ['The dog with the long, floppy ears^, barked at us.', 'sv'], ['The students who finished early^, read quietly.', 'sv'],
        ['On Monday, May 5, our class^, visited the museum.', 'sv'],
        ['We bought apples^, and pears at the market.', 'two'], ['Ava^, and Ben walked to school together.', 'two'], ['The puppy barked^, and wagged its tail.', 'two'],
        ['I like soccer^, and swimming.', 'two'], ['Mom packed sandwiches^, and juice for the trip.', 'two'], ['The cat jumped onto the couch^, and fell asleep.', 'two'],
        ['Yes, I would like milk^, and cookies.', 'two'], ['When the bell rang, we grabbed our coats^, and hats.', 'two'],
        ['We need^, eggs, flour, and sugar.', 'first'], ['At the zoo we saw^, lions, zebras, and bears.', 'first'], ['My favorite colors are^, red, blue, and green.', 'first'],
        ['Please bring^, pencils, paper, and glue.', 'first'],
        ['Pencils, crayons, and markers^, are in the box.', 'last'], ['Ava, Ben, and Kim^, rode their bikes to the park.', 'last'], ['Cats, dogs, and rabbits^, make good pets.', 'last'],
        ['Kim, Leo, and I^, finished the puzzle.', 'last'],
        ['I wanted to go, but^, it was raining.', 'conj'], ['We ate lunch, and^, then we played tag.', 'conj'], ['The sky was gray, but^, the rain held off.', 'conj'],
        ['She studied hard, and^, she passed the test.', 'conj'], ['We packed apples, grapes, and^, cheese.', 'conj'],
        ['My sister was born in May^, 2019.', 'my'], ['The new school opened in September^, 2021.', 'my'], ['We moved to Ohio in June^, 2020.', 'my'],
        ['The big storm hit in August^, 2017.', 'my'],
        ['Jamal said^, that he was tired.', 'vo'], ['Mom told us^, to clean our rooms.', 'vo'], ['I know^, that you can do it.', 'vo'],
        ['My uncle in Tulsa, Oklahoma, sent me^, a card.', 'vo'],
    ];
    const EXTRA_WHY = {
        sv: 'Never put a comma between a subject and its verb, even when the subject is long.',
        two: 'Only two things (two nouns or two actions) are joined by <i>and</i> — no comma between them.',
        first: 'No comma goes before the first item in a list.',
        last: 'No comma goes after the last item in a list.',
        conj: 'The comma goes <b>before</b> <i>and</i> or <i>but</i>, never after it.',
        my: 'A month and a year alone (<i>May 2019</i>) take no comma.',
        vo: 'Do not put a comma between a verb and the words that finish its meaning.',
    };

    // ── Friendly-letter greetings and closings ──
    const LETTER = [
        ['dear grandma', 'Dear Grandma,'], ['dear uncle jamal', 'Dear Uncle Jamal,'], ['dear mr. lopez', 'Dear Mr. Lopez,'], ['dear ms. chen', 'Dear Ms. Chen,'],
        ['dear aunt rosa', 'Dear Aunt Rosa,'], ['dear coach rivera', 'Dear Coach Rivera,'], ['dear dr. adams', 'Dear Dr. Adams,'], ['dear grandpa joe', 'Dear Grandpa Joe,'],
        ['dear mom and dad', 'Dear Mom and Dad,'], ['dear mrs. ito', 'Dear Mrs. Ito,'], ['dear lily', 'Dear Lily,'], ['dear cousin maria', 'Dear Cousin Maria,'],
        ['your friend', 'Your friend,'], ['love', 'Love,'], ['your grandson', 'Your grandson,'], ['sincerely', 'Sincerely,'], ['with love', 'With love,'],
        ['your pen pal', 'Your pen pal,'], ['best wishes', 'Best wishes,'], ['your student', 'Your student,'], ['hugs and kisses', 'Hugs and kisses,'],
        ['your loving granddaughter', 'Your loving granddaughter,'], ['see you soon', 'See you soon,'], ['your best friend', 'Your best friend,'],
    ];

    // ── Correct the sentence: [wrong, right, mistakes, why, hint]
    const DLR = [
        ['we packed sandwiches apples and juice', 'We packed sandwiches, apples, and juice.', 4, 'Capital <i>W</i>; commas after <i>sandwiches</i> and <i>apples</i> (series); period.', 'A capital, commas in a list, and the end mark.'],
        ['yes carlos you may go', 'Yes, Carlos, you may go.', 5, 'Capital <i>Y</i>; comma after <i>Yes</i>; capital <i>Carlos</i>; comma after <i>Carlos</i> (direct address); period.', 'Two capitals, two commas, and the end mark.'],
        ['my aunt lives in denver colorado.', 'My aunt lives in Denver, Colorado.', 4, 'Capitals <i>M</i>, <i>Denver</i>, <i>Colorado</i>; comma between city and state.', 'Capitals (three) and a comma in a place name.'],
        ['last summer we visited aunt lucy in boston.', 'Last summer we visited Aunt Lucy in Boston.', 4, 'Capitals <i>L</i>, <i>Aunt</i> (title before a name), <i>Lucy</i>, <i>Boston</i>. (<i>summer</i> stays lowercase.)', 'Four capitals. Watch out for the season!'],
        ['kim please pass the salt.', 'Kim, please pass the salt.', 2, 'Capital <i>Kim</i>; comma after the name of the person spoken to.', 'A capital and a comma for direct address.'],
        ['our class read the poem Snow Day.', 'Our class read the poem "Snow Day."', 2, 'Capital <i>O</i>; quotation marks around a poem title, with the period inside.', 'A capital and quotation marks for a short work.'],
        ['the fourth of july is my favorite holiday', 'The Fourth of July is my favorite holiday.', 4, 'Capitals <i>T</i>, <i>Fourth</i>, <i>July</i> (a holiday name); period.', 'Three capitals and the end mark.'],
        ['every spring dr. patel plants roses.', 'Every spring Dr. Patel plants roses.', 3, 'Capitals <i>E</i>, <i>Dr.</i>, <i>Patel</i>. (<i>spring</i> stays lowercase.)', 'Three capitals. Watch out for the season!'],
        ['can mom and i go to the parade', 'Can Mom and I go to the parade?', 4, 'Capital <i>C</i>; <i>Mom</i> used as a name; <i>I</i>; question mark.', 'Three capitals and the end mark.'],
        ['when the bell rang we lined up for lunch', 'When the bell rang, we lined up for lunch.', 3, 'Capital <i>W</i>; comma after the introductory clause; period.', 'A capital, a comma after an introduction, and the end mark.'],
        ['my favorite song is Dancing in the Rain.', 'My favorite song is "Dancing in the Rain."', 2, 'Capital <i>M</i>; quotation marks around a song title, with the period inside.', 'A capital and quotation marks for a short work.'],
        ['grandma was born on june 12 1960 in ohio.', 'Grandma was born on June 12, 1960, in Ohio.', 5, 'Capitals <i>G</i>, <i>June</i>, <i>Ohio</i>; commas before and after the year.', 'Three capitals and two commas in a date.'],
        ['leo did you finish your homework', 'Leo, did you finish your homework?', 3, 'Capital <i>Leo</i>; comma after the name (direct address); question mark.', 'A capital, a comma for direct address, and the end mark.'],
        ['we saw lions zebras and giraffes at the zoo', 'We saw lions, zebras, and giraffes at the zoo.', 4, 'Capital <i>W</i>; commas after <i>lions</i> and <i>zebras</i>; period.', 'A capital, commas in a list, and the end mark.'],
        ['thank you for the gift grandpa.', 'Thank you for the gift, Grandpa.', 3, 'Capital <i>T</i>; comma before the name of the person spoken to; capital <i>Grandpa</i> (used as a name).', 'Two capitals and a comma for direct address.'],
        ['no i have not seen your hat.', 'No, I have not seen your hat.', 3, 'Capital <i>N</i>; comma after <i>No</i>; capital <i>I</i>.', 'Two capitals and a comma after an introductory word.'],
        ['our school is closed on monday for labor day.', 'Our school is closed on Monday for Labor Day.', 4, 'Capitals <i>O</i>, <i>Monday</i>, <i>Labor</i>, <i>Day</i>.', 'Four capitals: days and holidays.'],
        ['well that was a surprise', 'Well, that was a surprise!', 3, 'Capital <i>W</i>; comma after <i>Well</i>; end mark (! or .).', 'A capital, a comma after an introductory word, and the end mark.'],
        ['in october we went to a pumpkin farm in vermont.', 'In October we went to a pumpkin farm in Vermont.', 3, 'Capitals <i>I</i>, <i>October</i>, <i>Vermont</i>.', 'Three capitals: a month and a state.'],
        ['my cousin lives in austin texas.', 'My cousin lives in Austin, Texas.', 4, 'Capitals <i>M</i>, <i>Austin</i>, <i>Texas</i>; comma between city and state.', 'Three capitals and a comma in a place name.'],
        ['mr. kim teaches math science and art.', 'Mr. Kim teaches math, science, and art.', 4, 'Capitals <i>Mr.</i> and <i>Kim</i>; commas after <i>math</i> and <i>science</i>. (School subjects stay lowercase.)', 'Two capitals and commas in a list.'],
        ['ava ben and i played tag after school.', 'Ava, Ben, and I played tag after school.', 5, 'Capitals <i>Ava</i>, <i>Ben</i>, <i>I</i>; commas after <i>Ava</i> and <i>Ben</i>.', 'Three capitals and commas in a list.'],
        ['have you ever seen the pacific ocean', 'Have you ever seen the Pacific Ocean?', 4, 'Capitals <i>H</i>, <i>Pacific</i>, <i>Ocean</i>; question mark.', 'Three capitals and the end mark.'],
        ['we celebrate thanksgiving in november.', 'We celebrate Thanksgiving in November.', 3, 'Capitals <i>W</i>, <i>Thanksgiving</i>, <i>November</i>.', 'Three capitals.'],
        ['on july 4 2026 the united states turned 250 years old.', 'On July 4, 2026, the United States turned 250 years old.', 6, 'Capitals <i>O</i>, <i>July</i>, <i>United</i>, <i>States</i>; commas before and after the year.', 'Four capitals and two commas in a date.'],
        ['we drove south to visit grandpa in florida.', 'We drove south to visit Grandpa in Florida.', 3, 'Capitals <i>W</i>, <i>Grandpa</i> (used as a name), <i>Florida</i>. (<i>south</i> is just a direction.)', 'Three capitals. Is every direction a name?'],
        ['jada wrote a poem called The Silver Moon.', 'Jada wrote a poem called "The Silver Moon."', 2, 'Capital <i>Jada</i>; quotation marks around a poem title, with the period inside.', 'A capital and quotation marks for a short work.'],
        ['ms. ortiz said we will study spanish next year.', 'Ms. Ortiz said we will study Spanish next year.', 3, 'Capitals <i>Ms.</i>, <i>Ortiz</i>, <i>Spanish</i> (a language).', 'Three capitals.'],
        ['please bring pencils crayons and glue', 'Please bring pencils, crayons, and glue.', 4, 'Capital <i>P</i>; commas after <i>pencils</i> and <i>crayons</i>; period.', 'A capital, commas in a list, and the end mark.'],
        ['if it rains on saturday we will go to the museum', 'If it rains on Saturday, we will go to the museum.', 4, 'Capitals <i>I</i> and <i>Saturday</i>; comma after the introductory clause; period.', 'Two capitals, a comma after an introduction, and the end mark.'],
        ['my brother was born on friday march 3 2017.', 'My brother was born on Friday, March 3, 2017.', 5, 'Capitals <i>M</i>, <i>Friday</i>, <i>March</i>; commas after <i>Friday</i> and after <i>3</i>.', 'Three capitals and two commas in a date.'],
        ['yes dad i fed the cat.', 'Yes, Dad, I fed the cat.', 5, 'Capitals <i>Y</i>, <i>Dad</i>, <i>I</i>; commas after <i>Yes</i> and after <i>Dad</i>.', 'Three capitals and two commas.'],
        ['the fair in tampa florida starts in march.', 'The fair in Tampa, Florida, starts in March.', 6, 'Capitals <i>T</i>, <i>Tampa</i>, <i>Florida</i>, <i>March</i>; commas after the city and after the state.', 'Four capitals and two commas in a place name.'],
        ['did you sing the song Rain on the Roof at camp', 'Did you sing the song "Rain on the Roof" at camp?', 3, 'Capital <i>D</i>; quotation marks around the song title; question mark at the end (outside the quotation marks, because the title is not a question).', 'A capital, quotation marks for a short work, and the end mark.'],
        ['no grandma we have never been to new mexico.', 'No, Grandma, we have never been to New Mexico.', 6, 'Capital <i>N</i>; comma after <i>No</i>; capital <i>Grandma</i> and a comma after it (direct address); capitals <i>New</i>, <i>Mexico</i>.', 'Four capitals and two commas.'],
        ['the hawks won the game on sunday october 5.', 'The Hawks won the game on Sunday, October 5.', 5, 'Capitals <i>T</i>, <i>Hawks</i> (a team name), <i>Sunday</i>, <i>October</i>; comma between the weekday and the month.', 'Four capitals and a comma in a date.'],
        ['we read a chapter called The Snowy Night in class today', 'We read a chapter called "The Snowy Night" in class today.', 3, 'Capital <i>W</i>; quotation marks around a chapter title; period.', 'A capital, quotation marks for a short work, and the end mark.'],
        ['mom bought peaches plums and corn at the market.', 'Mom bought peaches, plums, and corn at the market.', 3, 'Capital <i>M</i>; commas after <i>peaches</i> and <i>plums</i>.', 'A capital and commas in a list.'],
        ['we visited aunt mei in seattle washington', 'We visited Aunt Mei in Seattle, Washington.', 7, 'Capitals <i>W</i>, <i>Aunt</i> (a title before a name), <i>Mei</i>, <i>Seattle</i>, <i>Washington</i>; comma between city and state; period.', 'Five capitals, a comma in a place name, and the end mark.'],
        ['for the bake sale we made muffins cookies and brownies', 'For the bake sale we made muffins, cookies, and brownies.', 4, 'Capital <i>F</i>; commas after <i>muffins</i> and <i>cookies</i>; period.', 'A capital, commas in a list, and the end mark.'],
        ['oh i almost forgot my library book', 'Oh, I almost forgot my library book.', 4, 'Capital <i>O</i>; comma after <i>Oh</i>; capital <i>I</i>; period.', 'Two capitals, a comma after an introductory word, and the end mark.'],
        ['mia can you help me carry this box', 'Mia, can you help me carry this box?', 3, 'Capital <i>Mia</i>; comma after the name of the person spoken to; question mark.', 'A capital, a comma for direct address, and the end mark.'],
        ['my dog was born on april 2 2020', 'My dog was born on April 2, 2020.', 4, 'Capitals <i>M</i> and <i>April</i>; comma between the day and the year; period.', 'Two capitals, a comma in a date, and the end mark.'],
        ['our class sang the song Rain on the Roof.', 'Our class sang the song "Rain on the Roof."', 2, 'Capital <i>O</i>; quotation marks around a song title, with the period inside.', 'A capital and quotation marks for a short work.'],
        ['every winter my family goes skiing in colorado', 'Every winter my family goes skiing in Colorado.', 3, 'Capitals <i>E</i> and <i>Colorado</i>; period. (<i>winter</i> stays lowercase.)', 'Two capitals and the end mark. Watch out for the season!'],
        ['thank you mr. ruiz for the field trip', 'Thank you, Mr. Ruiz, for the field trip.', 6, 'Capital <i>T</i>; capitals <i>Mr.</i> and <i>Ruiz</i>; commas before and after the name of the person spoken to; period.', 'Three capitals, two commas for direct address, and the end mark.'],
        ['after the game ended we went out for pizza', 'After the game ended, we went out for pizza.', 3, 'Capital <i>A</i>; comma after the introductory clause; period.', 'A capital, a comma after an introduction, and the end mark.'],
        ['did you read the poem Snowflakes and Sunshine', 'Did you read the poem "Snowflakes and Sunshine"?', 3, 'Capital <i>D</i>; quotation marks around the poem title; question mark outside the quotation marks (the title is not a question).', 'A capital, quotation marks for a short work, and the end mark.'],
        ['my mom speaks spanish french and english', 'My mom speaks Spanish, French, and English.', 7, 'Capitals <i>M</i>, <i>Spanish</i>, <i>French</i>, <i>English</i> (languages); commas after <i>Spanish</i> and <i>French</i>; period.', 'Four capitals, commas in a list, and the end mark.'],
        ['well i think the answer is seven', 'Well, I think the answer is seven.', 4, 'Capital <i>W</i>; comma after <i>Well</i>; capital <i>I</i>; period.', 'Two capitals, a comma after an introductory word, and the end mark.'],
        ['grandpa was born in dayton ohio in 1958', 'Grandpa was born in Dayton, Ohio, in 1958.', 6, 'Capitals <i>G</i>, <i>Dayton</i>, <i>Ohio</i>; commas after the city and after the state; period.', 'Three capitals, two commas in a place name, and the end mark.'],
        ['school ends on friday june 6', 'School ends on Friday, June 6.', 5, 'Capitals <i>S</i>, <i>Friday</i>, <i>June</i>; comma between the weekday and the month; period.', 'Three capitals, a comma in a date, and the end mark.'],
        ['yes ms. ito i finished my report', 'Yes, Ms. Ito, I finished my report.', 7, 'Capital <i>Y</i>; comma after <i>Yes</i>; capitals <i>Ms.</i> and <i>Ito</i>; comma after the name (direct address); capital <i>I</i>; period.', 'Four capitals, two commas, and the end mark.'],
        ['we saw owls hawks and eagles at the nature center', 'We saw owls, hawks, and eagles at the nature center.', 4, 'Capital <i>W</i>; commas after <i>owls</i> and <i>hawks</i>; period.', 'A capital, commas in a list, and the end mark.'],
        ['have you ever been to the grand canyon', 'Have you ever been to the Grand Canyon?', 4, 'Capitals <i>H</i>, <i>Grand</i>, <i>Canyon</i>; question mark.', 'Three capitals and the end mark.'],
        ['my teacher is from lima peru.', 'My teacher is from Lima, Peru.', 4, 'Capitals <i>M</i>, <i>Lima</i>, <i>Peru</i>; comma between the city and the country.', 'Three capitals and a comma in a place name.'],
        ['when it started to rain we ran inside', 'When it started to rain, we ran inside.', 3, 'Capital <i>W</i>; comma after the introductory clause; period.', 'A capital, a comma after an introduction, and the end mark.'],
        ['the movie theater on main street opens at noon', 'The movie theater on Main Street opens at noon.', 4, 'Capitals <i>T</i>, <i>Main</i>, <i>Street</i> (a street name); period.', 'Three capitals and the end mark.'],
        ['jada wrote a short story called The Lost Key.', 'Jada wrote a short story called "The Lost Key."', 2, 'Capital <i>Jada</i>; quotation marks around a short story title, with the period inside.', 'A capital and quotation marks for a short work.'],
        ['please come here kim', 'Please come here, Kim.', 4, 'Capital <i>P</i>; comma before the name of the person spoken to; capital <i>Kim</i>; period.', 'Two capitals, a comma for direct address, and the end mark.'],
        ['last july we flew to tokyo japan', 'Last July we flew to Tokyo, Japan.', 6, 'Capitals <i>L</i>, <i>July</i>, <i>Tokyo</i>, <i>Japan</i>; comma between the city and the country; period.', 'Four capitals, a comma in a place name, and the end mark.'],
        ['no we do not have school on memorial day', 'No, we do not have school on Memorial Day.', 5, 'Capital <i>N</i>; comma after <i>No</i>; capitals <i>Memorial</i> and <i>Day</i> (a holiday); period.', 'Three capitals, a comma after an introductory word, and the end mark.'],
        ['the puppy chewed my socks shoes and mittens', 'The puppy chewed my socks, shoes, and mittens.', 4, 'Capital <i>T</i>; commas after <i>socks</i> and <i>shoes</i>; period.', 'A capital, commas in a list, and the end mark.'],
        ['dad can we go to the lake on sunday', 'Dad, can we go to the lake on Sunday?', 4, 'Capital <i>Dad</i> (used as a name); comma after it (direct address); capital <i>Sunday</i>; question mark.', 'Two capitals, a comma for direct address, and the end mark.'],
        ['my sister was born on december 25 2016 in boston', 'My sister was born on December 25, 2016, in Boston.', 6, 'Capitals <i>M</i>, <i>December</i>, <i>Boston</i>; commas before and after the year; period.', 'Three capitals, two commas in a date, and the end mark.'],
        ['we learned about the rocky mountains in science', 'We learned about the Rocky Mountains in science.', 4, 'Capitals <i>W</i>, <i>Rocky</i>, <i>Mountains</i>; period. (<i>science</i> is a school subject — lowercase.)', 'Three capitals and the end mark. Is every subject capitalized?'],
        ['because it was cold grandma made soup', 'Because it was cold, Grandma made soup.', 4, 'Capital <i>B</i>; comma after the introductory clause; capital <i>Grandma</i> (used as a name); period.', 'Two capitals, a comma after an introduction, and the end mark.'],
        ['my favorite chapter is called The Night the Lights Went Out.', 'My favorite chapter is called "The Night the Lights Went Out."', 2, 'Capital <i>M</i>; quotation marks around a chapter title, with the period inside.', 'A capital and quotation marks for a short work.'],
        ['is your birthday in may or june', 'Is your birthday in May or June?', 4, 'Capitals <i>I</i>, <i>May</i>, <i>June</i>; question mark.', 'Three capitals and the end mark.'],
        ['lily omar and i built a robot', 'Lily, Omar, and I built a robot.', 6, 'Capitals <i>Lily</i>, <i>Omar</i>, <i>I</i>; commas after <i>Lily</i> and <i>Omar</i>; period.', 'Three capitals, commas in a list, and the end mark.'],
        ['our school visited the field museum in chicago illinois.', 'Our school visited the Field Museum in Chicago, Illinois.', 6, 'Capitals <i>O</i>, <i>Field</i>, <i>Museum</i>, <i>Chicago</i>, <i>Illinois</i>; comma between city and state.', 'Five capitals and a comma in a place name.'],
        ['every fall my uncle visits from texas', 'Every fall my uncle visits from Texas.', 3, 'Capitals <i>E</i> and <i>Texas</i>; period. (<i>fall</i> is a season and <i>my uncle</i> is not a name — both stay lowercase.)', 'Two capitals and the end mark. Watch the season and the family word!'],
        ['hey sam wait for me', 'Hey, Sam, wait for me!', 5, 'Capital <i>H</i>; comma after <i>Hey</i>; capital <i>Sam</i> and a comma after it (direct address); end mark (! or .).', 'Two capitals, two commas, and the end mark.'],
        ['we drove west to visit dr. chen in ohio', 'We drove west to visit Dr. Chen in Ohio.', 5, 'Capitals <i>W</i>, <i>Dr.</i>, <i>Chen</i>, <i>Ohio</i>; period. (<i>west</i> is just a direction.)', 'Four capitals and the end mark. Is every direction a name?'],
        ['our family loves the song Pancakes for Breakfast', 'Our family loves the song "Pancakes for Breakfast."', 3, 'Capital <i>O</i>; quotation marks around the song title; period inside the closing mark.', 'A capital, quotation marks for a short work, and the end mark.'],
        ['grandma lives in a small town in the south', 'Grandma lives in a small town in the South.', 3, 'Capitals <i>G</i> and <i>South</i> (a region of the country); period.', 'Two capitals and the end mark. Is the direction a region here?'],
        ['if you see coach rivera tell her i said hi', 'If you see Coach Rivera, tell her I said hi.', 6, 'Capitals <i>I</i>, <i>Coach</i>, <i>Rivera</i>; comma after the introductory clause; capital <i>I</i>; period.', 'Four capitals, a comma after an introduction, and the end mark.'],
        ['the trip however was canceled', 'The trip, however, was canceled.', 4, 'Capital <i>T</i>; commas on both sides of the interrupter <i>however</i>; period.', 'A capital, two commas around an interrupter, and the end mark.'],
        ['the answer i think is seven', 'The answer, I think, is seven.', 5, 'Capital <i>T</i>; commas on both sides of <i>I think</i> (an interrupter); capital <i>I</i>; period.', 'Two capitals, two commas around an interrupter, and the end mark.'],
        ['i ordered soup not salad', 'I ordered soup, not salad.', 3, 'Capital <i>I</i>; comma before the contrast that begins with <i>not</i>; period.', 'A capital, a comma before a contrast, and the end mark.'],
        ['i too was surprised by the ending', 'I, too, was surprised by the ending.', 4, 'Capital <i>I</i>; commas on both sides of <i>too</i> in the middle of the sentence; period.', 'A capital, two commas, and the end mark.'],
        ['it’s cold today isn’t it', 'It’s cold today, isn’t it?', 3, 'Capital <i>I</i>; comma before the tag question <i>isn’t it</i>; question mark.', 'A capital, a comma before a tag question, and the end mark.'],
        ['we studied the civil war in history class', 'We studied the Civil War in history class.', 4, 'Capitals <i>W</i>, <i>Civil</i>, <i>War</i> (a historical event); period. (<i>history</i> is a school subject — lowercase.)', 'Three capitals and the end mark. Is every subject capitalized?'],
        ['my aunt teaches spanish and science at lincoln middle school.', 'My aunt teaches Spanish and science at Lincoln Middle School.', 5, 'Capitals <i>M</i>, <i>Spanish</i> (a language), <i>Lincoln</i>, <i>Middle</i>, <i>School</i>. (<i>science</i> stays lowercase.)', 'Five capitals. Which school subject is a language?'],
        ['mars is smaller than earth', 'Mars is smaller than Earth.', 3, 'Capitals <i>Mars</i> and <i>Earth</i> (names of planets); period.', 'Two capitals and the end mark.'],
        ['no i have not seen the moon tonight', 'No, I have not seen the moon tonight.', 4, 'Capital <i>N</i>; comma after <i>No</i>; capital <i>I</i>; period. (<i>the moon</i> stays lowercase.)', 'Two capitals, a comma, and the end mark. Watch out for the moon!'],
        ['the girl in the red coat, won the race', 'The girl in the red coat won the race.', 3, 'Capital <i>T</i>; take out the comma between the subject (<i>the girl in the red coat</i>) and its verb (<i>won</i>); period.', 'A capital, a comma that does not belong, and the end mark.'],
        ['we built a castle with lego bricks', 'We built a castle with Lego bricks.', 3, 'Capitals <i>W</i> and <i>Lego</i> (a brand name); period. (<i>bricks</i> is a common noun.)', 'Two capitals and the end mark.'],
        ['the museum by the way opens at nine', 'The museum, by the way, opens at nine.', 4, 'Capital <i>T</i>; commas on both sides of <i>by the way</i>; period.', 'A capital, two commas around an interrupter, and the end mark.'],
        ['leo not ben scored the winning goal', 'Leo, not Ben, scored the winning goal.', 5, 'Capitals <i>Leo</i> and <i>Ben</i>; commas on both sides of <i>not Ben</i> (a contrast in the middle); period.', 'Two capitals, two commas around a contrast, and the end mark.'],
    ];
    const withBang = list => list.flatMap(s => /\.$/.test(s) ? [s, s.replace(/\.$/, '!')] : /!$/.test(s) ? [s, s.replace(/!$/, '.')] : [s]);

    LA.register({
        course: 'grammar',
        id: 11,
        goals: [
            'Capitalize proper nouns — people, places, days, months, holidays, languages — and know the tricky ones (seasons, <i>my mom</i>, directions).',
            'Capitalize titles correctly, and know when a title goes in <i>italics</i> and when it goes in "quotation marks."',
            'Use commas in a series, in dates and addresses, and in letter greetings and closings.',
            'Use commas after introductory words and clauses and to set off a person’s name in direct address.',
            'Put commas around interrupters, before tag questions and <i>not</i> contrasts — and leave out commas that do not belong.',
        ],
        reminder: 'Capitalize names of people, places, days, months, holidays, languages (not seasons). Titles: long works in italics, short works in "quotes." Commas: apples, pears, and plums · May 3, 2025, · Tulsa, Oklahoma, · Yes, Kim, you may go. · The trip, however, was canceled. No comma between subject and verb.',
        tutorial: [
            {
                h: 'Capital letters: names are special',
                html: `<p>Always capitalize the <b>first word of a sentence</b> and the word <b>I</b>. After that, the big rule is:</p>
                    <div class="la-rule">The NAME of one special person, place or thing gets a capital.</div>
                    <table><tr><th>Common noun (no capital)</th><th>Proper noun (capital!)</th></tr>
                    <tr><td>a girl, my dog</td><td>Maya, Pepper</td></tr>
                    <tr><td>a city, a state, a country</td><td>Chicago, Texas, Japan</td></tr>
                    <tr><td>a street, a river, a mountain, an ocean</td><td>Maple Street, the Nile River, Mount Hood, the Pacific Ocean</td></tr>
                    <tr><td>a school, a museum, a bridge</td><td>Lincoln Elementary School, the Field Museum, the Golden Gate Bridge</td></tr>
                    <tr><td>a day, a month, a holiday</td><td>Saturday, July, Thanksgiving, the Fourth of July</td></tr>
                    <tr><td>a language, a team</td><td>Spanish, English, the Tigers</td></tr></table>
                    <div class="la-tip">When a name has several words, capitalize each important word: <i>the <b>G</b>rand <b>C</b>anyon, <b>L</b>ake <b>M</b>ichigan, the <b>S</b>tatue of <b>L</b>iberty</i>.
                    Little words like <i>of</i> and <i>the</i> inside a name stay lowercase.</div>`,
            },
            {
                h: 'Tricky capitals',
                html: `<table><tr><th>Rule</th><th>Capital</th><th>No capital</th></tr>
                    <tr><td><b>Seasons</b> are never capitalized.</td><td>in July, on Monday</td><td>in summer, every fall</td></tr>
                    <tr><td><b>Family words</b> are capitalized only when used as a name.</td><td>Can <b>M</b>om come? Hi, <b>G</b>randpa!</td><td>my <b>m</b>om, her <b>g</b>randpa</td></tr>
                    <tr><td><b>Titles</b> are capitalized right before a name.</td><td><b>D</b>r. Patel, <b>A</b>unt Rosa, <b>C</b>oach Rivera</td><td>the <b>d</b>octor, my <b>a</b>unt, our <b>c</b>oach</td></tr>
                    <tr><td><b>Directions</b> are capitalized only when they name a region.</td><td>We live in the <b>S</b>outh.</td><td>Drive <b>s</b>outh for a mile.</td></tr>
                    <tr><td><b>School subjects</b> are not capitalized — except languages.</td><td>English, Spanish, French</td><td>math, science, history</td></tr>
                    <tr><td><b>Brand names</b> get a capital; the product after them does not.</td><td><b>L</b>ego bricks, <b>C</b>rayola crayons</td><td>bricks, crayons</td></tr>
                    <tr><td><b>History:</b> events, eras and documents are names.</td><td>the <b>C</b>ivil <b>W</b>ar, the <b>M</b>iddle <b>A</b>ges, the <b>C</b>onstitution</td><td>a war, a long time ago</td></tr>
                    <tr><td><b>Planets</b> are names — <i>Earth</i> too, when it means our planet.</td><td>Mars, Venus, <b>E</b>arth</td><td>dig in the <b>e</b>arth (soil); the <b>s</b>un, the <b>m</b>oon</td></tr>
                    <tr><td><b>Groups, awards, nationalities</b> are names.</td><td>the Red Cross, the Girl Scouts, the Nobel Prize, Korean, Italian</td><td>a club, a prize</td></tr>
                    <tr><td><b>Quotations and letters:</b> capitalize the first word of a quoted sentence and only the first word of a closing.</td><td>Dad said, "<b>W</b>e leave at noon." · <b>Y</b>ours truly,</td><td>Yours <b>t</b>ruly,</td></tr></table>
                    <div class="la-key"><b>The name test for family words:</b> can you swap in a real name? "Can <u>Mom</u> come?" → "Can <u>Maria</u> come?" ✔ → capital.
                    "My <u>mom</u> is here." → "My <u>Maria</u> is here." ✘ → no capital. Words like <i>my, your, our</i> are the giveaway.</div>
                    <div class="la-warn"><b>Common mistake:</b> "We go camping every <s>Summer</s>." Seasons are not names — <b>summer</b>.</div>`,
            },
            {
                h: 'Titles of books, songs and more',
                html: `<p><b>Capitalizing a title:</b> capitalize the <b>first</b> word, the <b>last</b> word, and every <b>important</b> word in between.
                    Keep these small words lowercase when they are in the middle:</p>
                    <div class="la-chips"><span>a</span><span>an</span><span>the</span><span>and</span><span>but</span><span>or</span><span>nor</span><span>for</span><span>of</span><span>in</span><span>on</span><span>at</span><span>to</span><span>by</span></div>
                    <p>Examples: <i>The Secret <b>of the</b> Old Lighthouse</i> · <i>A Dragon <b>in</b> My Backpack</i> · <i>My Dog Is <b>a</b> Superhero</i>
                    (<i>Is</i> is a verb, so it is important — capital!)</p>
                    <p><b>Marking a title:</b> big, whole works get <i>italics</i>; small parts or short works get "quotation marks."</p>
                    <div class="la-cols"><div><h4>Long works → <i>italics</i> (underline by hand)</h4><p>books, movies, magazines, newspapers, TV series, plays, albums</p><p><i>The Lost Key</i> (a book)</p></div>
                    <div><h4>Short works → "quotation marks"</h4><p>songs, poems, short stories, articles, chapters, TV episodes</p><p>"Rain on the Roof" (a song)</p></div></div>
                    <div class="la-tip"><b>Trick:</b> a short work could fit <i>inside</i> a long one — a chapter inside a book, a song on an album, an article in a magazine. Little ones get the little marks (" ").</div>
                    <div class="la-warn"><b>US style:</b> a period or comma at the end of a quoted title goes <b>inside</b> the closing quotation mark: My favorite poem is "The Silver Moon<b>.</b>"
                    A question mark that belongs to the whole sentence goes outside: Did you read "The Lost Key"<b>?</b></div>`,
            },
            {
                h: 'Commas in a series',
                html: `<p>A <b>series</b> is a list of three or more things. Put a comma after each item except the last. In this course we always use the
                    comma before <i>and</i> or <i>or</i> too (it is called the <b>serial comma</b>).</p>
                    <div class="la-rule">apples<b>,</b> pears<b>,</b> and plums</div>
                    <ul><li>For the picnic we packed sandwiches<b>,</b> apples<b>,</b> and juice.</li>
                    <li>The puppy jumped<b>,</b> barked<b>,</b> and rolled over.</li>
                    <li>Ava<b>,</b> Ben<b>,</b> and I went to the library.</li></ul>
                    <div class="la-warn"><b>No comma</b> before the first item (<s>We packed, sandwiches</s>), none after <i>and</i>, and none with only two items:
                    "salt and pepper" — no comma.</div>`,
            },
            {
                h: 'Commas in dates, places and letters',
                html: `<table><tr><th>Where</th><th>Comma rule</th><th>Example</th></tr>
                    <tr><td>Date</td><td>between the day and the year</td><td>May 3<b>,</b> 2025</td></tr>
                    <tr><td>Day of the week</td><td>between the weekday and the month</td><td>Tuesday<b>,</b> May 3</td></tr>
                    <tr><td>Place</td><td>between the city and the state or country</td><td>Tulsa<b>,</b> Oklahoma · Paris<b>,</b> France</td></tr>
                    <tr><td>Friendly letter</td><td>after the greeting and after the closing</td><td>Dear Grandma<b>,</b> · Your friend<b>,</b></td></tr></table>
                    <div class="la-key"><b>The "sandwich" rule:</b> when a full date or a city-and-state comes in the <b>middle</b> of a sentence, put a comma on <b>both</b> sides of the
                    year or state: "On May 3<b>,</b> 2025<b>,</b> we moved to Tulsa<b>,</b> Oklahoma<b>,</b> with our dog."</div>
                    <p>No comma between a month and a day (<i>May 3</i>) or a month and a year alone (<i>in May 2025</i>).</p>
                    <p><b>Letters:</b> capitalize the first word of the greeting and every name in it (<i>Dear Uncle Jamal,</i>). In the closing, capitalize only the
                    <b>first</b> word (<i>Your best friend,</i>).</p>`,
            },
            {
                h: 'Commas after introductions and with names',
                html: `<p><b>Introductory words.</b> Put a comma after <i>yes, no, well, oh</i> at the start of a sentence: "<b>Yes,</b> the library is open."</p>
                    <p><b>Introductory clauses and long phrases.</b> When a sentence starts with a dependent clause (Step 10) or a long phrase, put a comma after it:
                    "<b>When the bell rang,</b> we ran outside." · "<b>At the end of the day,</b> we cleaned our desks."</p>
                    <p><b>Direct address.</b> When you speak <i>to</i> someone by name, commas set the name off from the rest of the sentence:</p>
                    <ul><li><b>Kim,</b> please pass the salt. (name first)</li><li>Can you help me<b>, Dad</b>? (name last)</li><li>I think<b>, Maya,</b> that you are right. (name in the middle — two commas)</li></ul>
                    <div class="la-tip"><b>Talking to or talking about?</b> "Kim<b>,</b> is hungry" ✘ — here we talk <i>about</i> Kim, so no comma: "Kim is hungry."
                    "Kim<b>,</b> are you hungry?" ✔ — here we talk <i>to</i> Kim.</div>
                    <div class="la-warn">Never put a comma between a subject and its verb: "<s>The tall boy in the red hat, ran home.</s>"</div>`,
            },
            {
                h: 'More commas: extras, traps and clear meaning',
                html: `<p><b>Extras that interrupt.</b> Some words and phrases just break into a sentence: <i>however, of course, in fact, for example, by the way, I think, on the other hand</i>.
                    Lift them out and the sentence still works — so they get a comma on <b>both sides</b>, like a pair of hands holding them.</p>
                    <ul><li>The trip<b>,</b> however<b>,</b> was canceled.</li><li>The answer<b>,</b> I think<b>,</b> is seven.</li><li>I<b>,</b> too<b>,</b> was surprised. (<i>too</i> in the middle)</li></ul>
                    <table><tr><th>Also set off with a comma</th><th>Example</th></tr>
                    <tr><td>a <b>tag question</b> at the end</td><td>It's cold today<b>,</b> isn't it? · You can swim<b>,</b> can't you?</td></tr>
                    <tr><td>a <b>contrast</b> with <i>not</i></td><td>I ordered soup<b>,</b> not salad. · Leo<b>,</b> not Ben<b>,</b> scored the goal.</td></tr></table>
                    <div class="la-warn"><b>Comma traps — no comma here:</b><ul>
                    <li>between a subject and its verb: <s>The girl in the green coat, won.</s></li>
                    <li>between just <b>two</b> things joined by <i>and</i>: <s>apples, and pears</s></li>
                    <li>before the first item or after the last item of a list: <s>We need, eggs, flour, and sugar.</s></li>
                    <li>right <b>after</b> <i>and</i> or <i>but</i>: <s>…, but, it rained.</s> (the comma goes before)</li>
                    <li>between a month and a year alone: in May 2019</li></ul></div>
                    <div class="la-key"><b>Commas change meaning!</b> "Let's eat<b>,</b> Grandma." invites Grandma to dinner. "Let's eat Grandma." puts her <i>on</i> the dinner menu!
                    "Lily, my sister<b>,</b> is here." (Lily is my sister) · "Lily, my sister is here." (someone tells Lily that my sister came). Read your sentence both ways and keep the commas that say what you mean.</div>`,
            },
            {
                h: 'Putting it together: a proofreading routine',
                html: `<ol><li><b>Capitals:</b> first word, <i>I</i>, every name (people, pets, places, days, months, holidays, languages). Not seasons, not <i>my mom</i>, not plain directions.</li>
                    <li><b>Titles:</b> capitalize the important words; long works in italics, short works in quotation marks (period inside).</li>
                    <li><b>Lists:</b> a comma after each item, including before <i>and</i>.</li>
                    <li><b>Dates and places:</b> comma between day and year, city and state — and after them if the sentence keeps going.</li>
                    <li><b>Openers and names:</b> comma after yes/no/well and after an opening clause; commas around the name of someone you are talking to.</li>
                    <li><b>Extras and traps:</b> commas around interrupters, before tag questions and <i>not</i> contrasts — and no comma between a subject and its verb.</li></ol>
                    <div class="la-model">Dear Aunt Rosa,<br>On Saturday, June 14, 2025, our class visited Boston, Massachusetts. We saw the ships, the old church, and the park.
                    Well, my favorite part was the swan boats! Our guide sang a song called "Row, Row, Row Your Boat." Mom says we can visit you this fall.<br>Your niece,<br>Lena</div>`,
            },
        ],
        summary: [
            { topic: 'Capitals', points: ['Names of people, places, days, months, holidays, languages', 'Not seasons; not "my mom"; not plain directions', 'Titles before names: Dr. Patel, Aunt Rosa'] },
            { topic: 'Titles', points: ['Capitalize first, last and important words', 'Long works in italics; short works in "quotes"', 'Period inside the closing quotation mark'] },
            { topic: 'Commas in lists, dates, places', points: ['apples, pears, and plums', 'May 3, 2025, · Tulsa, Oklahoma,', 'Dear Grandma, · Your friend,'] },
            { topic: 'Commas with openers, names and extras', points: ['Yes, / Well, / When it rained,', 'Kim, please… / …, Dad? / I think, Maya, that…', 'The trip, however, was canceled. · It’s cold, isn’t it? · soup, not salad', 'No comma between subject and verb, or after and/but'] },
        ],
        examples: [
            { title: 'Capital or not?', q: '"My (Aunt / aunt) lives in Ohio." and "Is (Aunt / aunt) Rosa coming?"', steps: ['In the first sentence, <i>my</i> comes before <i>aunt</i> — it is not used as a name.', 'In the second, <i>Aunt</i> is a title right before the name Rosa.', 'Titles before names are part of the name.'], answer: '<b>my aunt</b> · <b>Aunt Rosa</b>' },
            { title: 'Rewrite with capitals', q: '"last spring dr. patel visited the grand canyon."', steps: ['First word: <i>Last</i>.', '<i>spring</i> is a season — no capital.', '<i>Dr. Patel</i> is a title + name; <i>Grand Canyon</i> is a place name.'], answer: '<b>Last spring Dr. Patel visited the Grand Canyon.</b>' },
            { title: 'Title capitals', q: 'Write the title correctly: "the secret of the old lighthouse"', steps: ['First word <i>The</i> — always capital.', '<i>of</i> and <i>the</i> are small words in the middle — lowercase.', '<i>Secret, Old, Lighthouse</i> are important words — capitals.'], answer: '<b>The Secret of the Old Lighthouse</b>' },
            { title: 'Italics or quotation marks?', q: 'How do you mark the title of a <b>song</b>? Of an <b>album</b>?', steps: ['A song is a short work — it fits inside an album.', 'Short works get quotation marks.', 'The album is the whole, long work — italics (underline by hand).'], answer: 'song → <b>"quotation marks"</b>; album → <b><i>italics</i></b>' },
            { title: 'Commas in a series', q: 'Add commas: "Please bring pencils crayons and glue."', steps: ['There are three items: pencils, crayons, glue.', 'Put a comma after each item except the last.', 'Keep the comma before <i>and</i> (serial comma).'], answer: '<b>Please bring pencils, crayons, and glue.</b>' },
            { title: 'Dates and places', q: 'Add commas: "On May 3 2025 we moved to Tulsa Oklahoma."', steps: ['Date: comma between the day and the year → May 3, 2025.', 'The sentence keeps going after the year, so add a comma after 2025 too.', 'Place: comma between city and state → Tulsa, Oklahoma.'], answer: '<b>On May 3, 2025, we moved to Tulsa, Oklahoma.</b>' },
            { title: 'Interrupters and tags', q: 'Add commas: "The museum by the way is closed on Mondays isn\'t it?"', steps: ['<i>by the way</i> interrupts — lift it out and the sentence still works.', 'An interrupter gets a comma on both sides: <i>The museum, by the way, is…</i>', '<i>isn\'t it?</i> is a tag question tacked onto the end — a comma goes before it.'], answer: '<b>The museum, by the way, is closed on Mondays, isn\'t it?</b>' },
            { title: 'Which meaning?', q: 'Which sentence tells Omar that the speaker\'s coach is calling: "Omar, my coach is calling." or "Omar, my coach, is calling."?', steps: ['In "Omar, my coach, is calling," <i>my coach</i> is set off on both sides — it renames Omar, so Omar IS the coach.', 'In "Omar, my coach is calling," only Omar\'s name is set off — we are talking <i>to</i> Omar.', 'The subject of <i>is calling</i> is then <i>my coach</i>.'], answer: '<b>Omar, my coach is calling.</b>' },
            { title: 'Openers and direct address', q: 'Add commas: "Yes Carlos you may go."', steps: ['<i>Yes</i> is an introductory word → comma after it.', 'We are speaking <i>to</i> Carlos — his name is set off with commas.', 'So there is a comma on each side of <i>Carlos</i>.'], answer: '<b>Yes, Carlos, you may go.</b>' },
        ],
        practice: [
            {
                id: 'cap-or-not', name: 'Capital or not?', level: 1,
                directions: 'Should the word in bold begin with a capital letter? Circle Yes or No.',
                gen(rng) {
                    const e = rng.pick(CAPQ);
                    const p = capParts(e);
                    return {
                        q: p.shown,
                        ans: LA.mc(null, p.yes ? 'Yes' : 'No', ['Yes', 'No'], { keepOrder: true, inline: true }),
                        hint: 'Is it the name of one special person, place, day, month, holiday, language, brand, event or planet — or a general word? Watch for seasons, directions, my/our, the sun and the moon.',
                        sol: `${p.yes ? `Yes — <b>${p.w}</b>.` : `No — <b>${p.w}</b>.`} ${WHY[e[1]]}`,
                    };
                },
            },
            {
                id: 'title-mark', name: 'Italics or quotation marks?', level: 1,
                directions: 'How should each title be written? Circle the letter.',
                gen(rng) {
                    const long = rng.bool();
                    const type = rng.pick(long ? LONG : SHORT);
                    const t = type === 'magazine' || type === 'newspaper' ? rng.pick(PERIODICALS) : type === 'TV series' ? rng.pick(SERIES) : rng.pick(TITLES);
                    return {
                        q: `the title of ${LA.an(type)} <b>${type}</b>: ${t}`,
                        ans: LA.mc(null, long ? MARKS[0] : MARKS[1], MARKS, { keepOrder: true }),
                        hint: 'Is it a whole, long work — or a short work that could fit inside a bigger one?',
                        sol: long ? `${LA.cap(LA.an(type))} ${type} is a long, whole work, so its title goes in italics: <i>${t}</i>.` : `${LA.cap(LA.an(type))} ${type} is a short work (it fits inside something bigger), so its title goes in quotation marks — "${t}" — not italics.`,
                    };
                },
            },
            {
                id: 'comma-why', name: 'Why the comma?', level: 1,
                directions: 'Why does each sentence need its comma or commas? Circle the letter.',
                gen(rng) {
                    const kind = rng.pick(['series', 'date', 'place', 'w', 'a', 'c', 'compound', 'i', 'tag', 'not']);
                    let s, topic = [];
                    if (kind === 'series') { const [f, pool] = rng.pick(LISTS); s = fillL(f, series(rng.sample(pool, 3))); }
                    else if (kind === 'date') s = makeDate(rng, rng.pick(['Our new library opened on {D}.', 'Our puppy was born on {D}.', 'The big storm came on {D}.'])).right;
                    else if (kind === 'place') s = makeDate(rng, rng.pick(['My aunt lives in {C}.', 'The postcard came from {C}.', 'Our team flew to {C}.'])).right;
                    else if (kind === 'compound') s = rng.pick(COMPOUND);
                    else if (['i', 'tag', 'not'].includes(kind)) { const e = rng.pick(INT.filter(x => (x[1] === 'too' ? 'i' : x[1]) === kind)); s = e[0]; topic = 'int-' + INT.indexOf(e); }
                    else { const e = rng.pick(CI.filter(x => x[1] === kind)); s = e[0]; topic = 'ci-' + CI.indexOf(e); }
                    const others = Object.keys(REASON).filter(k => k !== kind && !(CLASH[kind] || []).includes(k));
                    return {
                        q: `"${s}"`, topic,
                        ans: LA.mc(rng, REASON[kind], rng.sample(others, 2).map(k => REASON[k])),
                        hint: 'Look at the words right before and after each comma. A list? A date? A place? An opener? A name? Words that interrupt? A tag question?',
                        sol: `The comma is used <b>${REASON[kind]}</b>.`,
                    };
                },
            },
            {
                id: 'comma-clarity', name: 'Commas change the meaning', level: 1,
                directions: 'A comma can change what a sentence means. Circle the letter of the right answer.',
                gen(rng) {
                    const e = rng.pick(CLEAR);
                    const topic = 'clear-' + CLEAR.indexOf(e);
                    const side = rng.bool() ? 0 : 2;
                    const [sent, mean] = [e[side], e[side + 1]], [otherSent, otherMean] = [e[2 - side], e[3 - side]];
                    if (rng.bool()) {
                        return {
                            q: `What does this sentence mean? <b>${sent}</b>`, topic,
                            ans: LA.mc(rng, mean, [otherMean]),
                            hint: 'Look for the comma (or its absence). Is someone being spoken to, or is the name part of the action?',
                            sol: `“${sent}” means: ${mean} Compare “${otherSent}”, which means: ${otherMean}`,
                        };
                    }
                    return {
                        q: `Which sentence means this? <i>${mean}</i>`, topic,
                        ans: LA.mc(rng, sent, [otherSent], { exact: true }),
                        hint: 'The two sentences have the same words. Which one has the commas that match the meaning?',
                        sol: `“${sent}” means: ${mean} “${otherSent}” means: ${otherMean}`,
                    };
                },
            },
            {
                id: 'cap-fix', name: 'Fix the capitals', level: 2,
                directions: 'Rewrite each sentence with correct capital letters.',
                gen(rng) {
                    const s = rng.pick(CAPFIX);
                    const topic = 'capfix-' + CAPFIX.indexOf(s);
                    const caps = (s.match(/\b[A-Z][a-zA-Z.’']*/g) || []).map(w => /^(Dr|Mr|Ms|Mrs)\.$/.test(w) ? w : w.replace(/\.$/, ''));
                    return {
                        q: lowerAll(s), topic,
                        ans: LA.rewrite(s),
                        hint: 'Capitalize the first word, I, and every name: people, titles with names, places, days, months, holidays, languages, events, brands, planets. Not seasons, "my mom," or the sun and moon.',
                        sol: `Capitals: ${caps.map(w => `<b>${w}</b>`).join(', ')}. Every other word is a common word (or a season or direction) and stays lowercase.`,
                    };
                },
            },
            {
                id: 'title-cap', name: 'Capitalize the title', level: 2,
                directions: 'Write each title with correct capital letters. (Do not add quotation marks or underlining.)',
                gen(rng) {
                    const t = rng.pick(TITLES);
                    return {
                        q: `${t.toLowerCase()}`,
                        ans: LA.rewrite(t, [t], { lines: 1 }),
                        hint: 'First word, last word and important words get capitals. Small words (a, an, the, and, but, or, for, of, in, on, at, to, by) stay lowercase in the middle.',
                        sol: titleWhy(t),
                    };
                },
            },
            {
                id: 'title-quote', name: 'Quotation marks for titles', level: 2,
                directions: 'Rewrite each sentence. Put quotation marks around the title of the short work.',
                gen(rng) {
                    const [frame] = rng.pick(QFRAMES);
                    const t = rng.pick(TITLES);
                    const bare = cap(frame.replace('{T}', t));
                    const right = cap(quoteIt(frame, t));
                    return {
                        q: bare,
                        ans: LA.rewrite(right),
                        hint: /\{T\}[.,]/.test(frame) ? 'The title is at the end. In US style, where does the period go — inside or outside the closing quotation mark?' : 'Put the marks right before the first word and right after the last word of the title.',
                        sol: /\{T\}\./.test(frame) ? 'Short works go in quotation marks, and the period goes <b>inside</b> the closing mark (US style).' : /\{T\}\?/.test(frame) ? 'Short works go in quotation marks. The question mark belongs to the whole sentence, not to the title, so it stays outside.' : 'Short works (songs, poems, stories, articles, chapters) go in quotation marks.',
                    };
                },
            },
            {
                id: 'comma-series', name: 'Commas in a series', level: 2,
                directions: 'Rewrite each sentence, adding commas where they belong. Use a comma before "and."',
                gen(rng) {
                    const [frame, pool] = rng.pick(LISTS);
                    const items = rng.sample(pool, rng.bool(0.65) ? 3 : 4);
                    const right = fillL(frame, series(items));
                    return {
                        q: fillL(frame, noCommas(items)),
                        ans: LA.rewrite(right),
                        hint: `Find the items in the list (there are ${items.length}). Put a comma after each one except the last.`,
                        sol: `There are ${items.length} items, so a comma follows each item but the last — including the one before <i>and</i>.`,
                    };
                },
            },
            {
                id: 'comma-date-place', name: 'Commas in dates and places', level: 2,
                directions: 'Rewrite each sentence, adding commas where they belong.',
                gen(rng) {
                    const r = makeDate(rng, rng.pick(DFRAMES));
                    return { q: r.bare, ans: LA.rewrite(r.right), hint: 'Look for a full date (month day year), a weekday before a date, or a city and state. Does the sentence keep going after it?', sol: dateWhy(r) };
                },
            },
            {
                id: 'comma-intro-address', name: 'Commas with openers and names', level: 2,
                directions: 'Rewrite each sentence, adding commas where they belong.',
                gen(rng) {
                    const e = rng.pick(CI);
                    const [s, code] = e;
                    return {
                        topic: 'ci-' + CI.indexOf(e),
                        q: s.replace(/,/g, ''),
                        ans: LA.rewrite(s),
                        hint: 'Does it start with yes, no, well or oh? With a clause or long phrase? Is someone being spoken to by name?',
                        sol: `${LA.cap(ciWhy(code))}.`,
                    };
                },
            },
            {
                id: 'comma-interrupt', name: 'Commas around extras', level: 2,
                directions: 'Rewrite each sentence, adding commas for interrupters (however, of course, I think…), for tag questions, for contrasts with "not," and for "too" in the middle.',
                gen(rng) {
                    const e = rng.pick(INT);
                    const [s, k] = e;
                    return {
                        topic: 'int-' + INT.indexOf(e),
                        q: s.replace(/,/g, ''),
                        ans: LA.rewrite(s),
                        hint: INT_HINT[k],
                        sol: INT_SOL[k],
                    };
                },
            },
            {
                id: 'letter-parts', name: 'Letter greetings and closings', level: 2,
                directions: 'Write each friendly-letter greeting or closing correctly.',
                gen(rng) {
                    const [raw, right] = rng.pick(LETTER);
                    const greet = raw.startsWith('dear');
                    return {
                        q: raw,
                        ans: LA.rewrite(right, [right], { lines: 1 }),
                        hint: greet ? 'A greeting: capitalize Dear and every name or title. What mark ends a friendly-letter greeting?' : 'A closing: capitalize only the first word. What mark ends it?',
                        sol: greet ? 'Capitalize <i>Dear</i> and the name (titles and family names used as names, too), then end with a comma.' : 'In a closing, only the first word gets a capital, and a comma follows it.',
                    };
                },
            },
            {
                id: 'comma-correct', name: 'Which uses commas correctly?', level: 3,
                directions: 'Circle the letter of the sentence that uses commas correctly.',
                gen(rng) {
                    const kinds = rng.sample(['series', 'date', 'place', 'address', 'subject'], 3);
                    const make = (kind, good) => {
                        if (kind === 'series') {
                            const [f, pool] = rng.pick(LISTS); const it = rng.sample(pool, 3);
                            if (good) return fillL(f, series(it));
                            return rng.bool() && !f.startsWith('{L}') ? fillL(f, series(it)).replace(' ' + it[0], ', ' + it[0]) : fillL(f, `${it[0]}, ${it[1]}, and, ${it[2]}`);
                        }
                        if (kind === 'date') {
                            const r = makeDate(rng, rng.pick(['Our new library opened on {D}.', 'Our puppy was born on {D}.']));
                            return good ? r.right : r.right.replace(/(\w+) (\d+), (\d{4})/, '$1, $2 $3');
                        }
                        if (kind === 'place') {
                            const r = makeDate(rng, rng.pick(['{C}, is where my cousin was born.', 'The fair in {C}, starts in June.']));
                            return good ? r.right : r.right.replace(`${r.city}, ${r.state}`, `${r.city} ${r.state}`);
                        }
                        if (kind === 'address') {
                            const s = rng.pick(CI.filter(x => x[1] === 'a' && /^[A-Z][a-z.]+( [A-Z][a-z]+)?, /.test(x[0])))[0];
                            return good ? s : s.replace(/^([^,]+), (\S+) /, '$1 $2, ');
                        }
                        const subj = rng.pick([['The tall boy in the red hat', 'ran home.'], ['My best friend from camp', 'sent me a letter.'], ['The puppy with the spotted ears', 'chewed my shoe.'], ['Everyone in our class', 'loves the new playground.'], ['The old oak tree by the river', 'fell in the storm.']]);
                        return good ? `${subj[0]} ${subj[1]}` : `${subj[0]}, ${subj[1]}`;
                    };
                    const right = make(kinds[0], true);
                    const wrong = [make(kinds[1], false), make(kinds[2], false)];
                    const rule = { series: 'commas go only between the items in a list', date: 'the comma goes between the day and the year', place: 'a comma goes between the city and the state, and after the state', address: 'the comma goes right next to the name of the person spoken to', subject: 'never put a comma between a subject and its verb' };
                    return {
                        q: 'Which sentence uses commas correctly?',
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Check each comma: list items? day and year? city and state? a name being spoken to? And never between a subject and its verb.',
                        sol: `<b>${right}</b> is correct. The other two break a rule: ${rule[kinds[1]]}; ${rule[kinds[2]]}.`,
                    };
                },
            },
            {
                id: 'comma-extra', name: 'Take out the extra comma', level: 3,
                directions: 'Each sentence has ONE comma that does not belong. Rewrite the sentence without it. Keep the commas that are correct.',
                gen(rng) {
                    const e = rng.pick(EXTRA);
                    const [m, k] = e;
                    const wrong = m.replace('^,', ','), right = m.replace('^,', '');
                    const bad = m.split('^,')[0].split(' ').slice(-1)[0];
                    return {
                        q: wrong,
                        ans: LA.rewrite(right),
                        hint: 'Check each comma: between a subject and its verb? between just two things joined by <i>and</i>? before the first or after the last item? right after <i>and</i> or <i>but</i>? between a month and a year?',
                        sol: `Take out the comma after <b>${bad}</b>. ${EXTRA_WHY[k]}`,
                    };
                },
            },
            {
                id: 'dlr-edit', name: 'Correct the sentence', level: 3,
                directions: 'Each sentence has the number of mistakes shown in ( ). Rewrite it correctly. (Each missing capital, missing or extra comma, or missing end mark counts as one mistake; a missing pair of quotation marks counts as one.)',
                gen(rng) {
                    const [wrong, right, n, why, hint] = rng.pick(DLR);
                    return { q: `${wrong} <b>(${n} mistakes)</b>`, ans: LA.rewrite(right, withBang([right])), hint, sol: why };
                },
            },
        ],
        assignment: [
            ['cap-or-not', 5], ['title-mark', 3], ['comma-why', 4], ['comma-clarity', 3],
            ['cap-fix', 3], ['title-cap', 3], ['title-quote', 2], ['comma-series', 3], ['comma-date-place', 3], ['comma-intro-address', 3], ['comma-interrupt', 4], ['letter-parts', 2],
            ['comma-correct', 3], ['comma-extra', 3], ['dlr-edit', 6],
        ],
    });
})();
