/* Homework: Text, Lists & Links — python/web-html-text.html
   strong/em/mark, ul/ol/li, <a href>, two kinds of address, <img src alt>, <br> and <hr>, collapsed whitespace. */
(function () {
    'use strict';

    const SHOP = ['Milk', 'Eggs', 'Bread', 'Cheese', 'Apples', 'Pears', 'Rice', 'Soap', 'Carrots', 'Honey', 'Dragon food', 'Butter'];
    const STEPS = [
        ['Put bread in the toaster', 'Wait', 'Eat it'], ['Wake up', 'Write some HTML', 'Rule the world'], ['Open the box', 'Read the rules', 'Deal the cards'],
        ['Fill the kettle', 'Boil the water', 'Pour it over the tea bag'], ['Crack the eggs', 'Whisk them', 'Cook them in the pan'], ['Put on socks', 'Put on shoes', 'Tie the laces'],
    ];
    const STRONG_LINES = [['Never', 'feed a dragon after midnight.'], ['Always', 'close your tags.'], ['Careful', 'the lava is hot.'], ['Stop', 'at the red light.'], ['Quietly', 'the newt escaped again.'], ['Wow', 'what a storm that was.']];
    const SENTENCES = ['Never feed a dragon after midnight.', 'Always close your tags.', 'The password is swordfish.', 'Pears are better than apples.', 'The newt escaped again.', 'Toast is the best breakfast.', 'Please do not touch the lava.', 'The race starts at noon.'];
    const NAMES = ['Ada', 'Maya', 'Sam', 'Omar', 'Priya', 'Theo', 'Zara', 'Felix'];
    const LINK_TEXTS = ['octopuses', 'my other page', 'Her website', 'Visit Example', 'another page in this folder', 'read more', 'the recipe', 'KidsLearn'];
    const FULL_URLS = ['https://example.com', 'https://example.com/fish', 'https://example.org/newts', 'https://example.com/recipes/toast', 'https://example.net/about'];
    const FILES = ['about.html', 'html.html', 'recipes.html', 'index.html', 'page2.html', 'contact.html', 'dragons.html', 'newts.html'];
    const PICS = [['cat.jpg', 'A ginger cat asleep on a keyboard'], ['ada.jpg', 'A portrait of Ada'], ['newt.png', 'A newt on a wet rock'], ['toast.jpg', 'Two slices of golden toast'], ['moon.png', 'The full moon over a hill'], ['bike.jpg', 'A red bike leaning on a fence'], ['dog.png', 'A dog carrying a stick']];
    const esc = HW.esc;

    const ROLES = [
        ['strong', ['important words — and a screen reader says them with more force', 'words that are important, not just bold-looking'], 'strong marks important words; it changes the meaning, not only the look.'],
        ['em', ['words said with emphasis', 'a word you would stress when reading aloud'], 'em marks emphasis; a screen reader reads it with more force.'],
        ['mark', ['highlighted text, as if with a highlighter pen', 'words highlighted in yellow'], 'mark highlights text like a highlighter pen.'],
        ['ul', ['a bulleted list, where order does not matter', 'the list tag for bullet points', 'an unordered list'], 'ul is an unordered list — bullets, because the order does not matter.'],
        ['ol', ['a numbered list, where order matters', 'a list of numbered steps', 'an ordered list'], 'ol is an ordered list — the browser numbers the items for you.'],
        ['li', ['one item inside a list', 'each single item of a ul or ol'], 'li is a list item; it goes inside ul or ol.'],
        ['a', ['a link to another page', 'a link — the anchor that built the internet'], 'a (for anchor) makes a link; href says where it goes.'],
        ['img', ['a picture', 'an image, with src and alt'], 'img shows a picture; it has no closing tag and needs src and alt.'],
        ['br', ['a line break inside a paragraph', 'a new line without a new paragraph'], 'br is a line break; it has nothing inside it.'],
        ['hr', ['a horizontal rule — a line that divides one part from the next', 'a dividing line across the page'], 'hr draws a horizontal rule to divide one part from the next.'],
    ];
    const ROLE_T = [d => `Which tag is used for ${d}? Write the tag name.`, d => `You want ${d}. Which tag?`, d => `Name the tag for ${d}.`];

    const ATTRS = [
        ['href', ['tells the browser where a link goes', 'holds the address of a link', 'stands for “hypertext reference”'], 'href holds the address the link goes to.'],
        ['src', ['tells the browser which picture file to show', 'holds the file name of an image'], 'src (source) names the picture file.'],
        ['alt', ['describes a picture for anyone who cannot see it', 'is shown instead of a picture that fails to load', 'is read out by a screen reader instead of the picture'], 'alt describes the picture for anyone who cannot see it.'],
        ['width', ['sets how wide a picture is shown'], 'width sets how wide the picture appears.'],
    ];

    const ORDERED = [['the steps of a recipe', 'A recipe'], ['instructions for building a model', 'Instructions'], ['your top three films, best first', 'A ranking'], ['the steps to tie your shoes', 'Steps'], ['the finishing order of a race', 'A finishing order'], ['the stages of a journey, one after another', 'Stages in order'], ['how to make toast, step by step', 'Step-by-step'], ['the days of your trip, first to last', 'A day-by-day plan'], ['the rounds of a quiz, in the order they are played', 'Rounds in order']];
    const UNORDERED = [['a shopping list', 'A shopping list'], ['the ingredients you need', 'Ingredients'], ['things to pack for a trip', 'Packing'], ['your friends’ names', 'Names'], ['animals you saw at the zoo', 'Animals'], ['colours you like', 'Colours'], ['the toppings a pizza can have', 'Toppings'], ['words that rhyme with cat', 'Rhymes'], ['clubs you could join', 'Clubs']];

    const TF = [
        ['<code>&lt;strong&gt;</code> and <code>&lt;em&gt;</code> change the meaning, not just the look.', true, 'A screen reader reads them with more force, so a blind visitor hears what you meant.'],
        ['<code>&lt;b&gt;</code> and <code>&lt;i&gt;</code> only change how the text looks.', true, 'They exist, but they carry no meaning.'],
        ['You type the bullets and numbers of a list yourself.', false, 'You say “this is a list”; the browser draws the bullets and counts for you.'],
        ['Adding an item in the middle of an <code>&lt;ol&gt;</code> renumbers everything below it.', true, 'The browser counts the items for you.'],
        ['<code>&lt;img&gt;</code> has no closing tag.', true, 'There is nothing to put inside a picture.'],
        ['<code>alt</code> is optional and can be left out.', false, 'alt describes the picture for anyone who cannot see it — every professional writes one.'],
        ['Pressing Enter twenty times in your HTML gives twenty blank lines on the page.', false, 'The browser collapses all runs of whitespace into one space.'],
        ['<code>&lt;br&gt;</code> makes a new line without starting a new paragraph.', true, 'br is a line break.'],
        ['<code>&lt;hr&gt;</code> draws a line that divides one part from the next.', true, 'hr is a horizontal rule.'],
        ['<code>&lt;a&gt;</code> stands for “anchor”.', true, 'The anchor tag makes a link.'],
        ['An attribute value goes in quotes inside the opening tag.', true, 'Attributes live in the opening tag, values in quotes.'],
        ['<code>href="about.html"</code> points to a file sitting next to this page.', true, 'A bare name means a file in the same folder.'],
        ['A link address starting <code>https://</code> can go anywhere on the web.', true, 'A full address goes anywhere; a bare file name stays in this folder.'],
        ['<code>&lt;li&gt;</code> can be used on its own without a list around it.', false, 'li is a list item; it goes inside ul or ol.'],
        ['<code>&lt;ul&gt;</code> makes a numbered list.', false, 'ul is unordered (bullets); ol is ordered (numbers).'],
        ['If a picture file cannot be found, the browser shows the <code>alt</code> text instead.', true, 'That is the first reason to write an alt.'],
        ['The words between <code>&lt;a&gt;</code> and <code>&lt;/a&gt;</code> are the words you click.', true, 'The content of the link is what the visitor clicks.'],
        ['<code>&lt;mark&gt;</code> highlights text.', true, 'mark is the highlighter pen.'],
        ['<code>&lt;ol&gt;</code> is for lists where the order does not matter.', false, 'ol is ordered — for lists where order matters, like steps.'],
        ['<code>&lt;img&gt;</code> needs <code>&lt;/img&gt;</code> to close it.', false, 'img has no closing tag.'],
        ['The browser shows a run of ten spaces as one space.', true, 'The browser collapses all runs of whitespace.'],
        ['<code>src</code> tells the browser where a link goes.', false, 'src is for pictures; href is where a link goes.'],
    ];

    const ul = items => `<ul>\n${items.map(i => `    <li>${i}</li>`).join('\n')}\n</ul>`;
    const ol = items => `<ol>\n${items.map(i => `    <li>${i}</li>`).join('\n')}\n</ol>`;

    HW.register({
        id: 'python/web-html-text',
        subject: 'Web', icon: '🔗', title: 'Text, Lists & Links',
        page: 'python/web-html-text.html',
        color: '#1a5490',
        reminder: 'ul + li for bullets, ol + li when the order matters. <a href="…"> makes a link. <img src="…" alt="…"> has no closing tag and always needs alt. The browser ignores your Enter key — use <br> or a new paragraph.',
        practice: [
            {
                id: 'which-tag', name: 'Which tag?', level: 1,
                directions: 'Write the name of the tag (for example <code>li</code>).',
                gen(rng) {
                    const [tag, descs, why] = rng.pick(ROLES);
                    return { q: rng.pick(ROLE_T)(rng.pick(descs)), topic: 'tag:' + tag, ans: HW.text(tag), sol: why };
                },
            },
            {
                id: 'ul-or-ol', name: 'Bullets or numbers?', level: 1,
                directions: 'Would you use <code>ul</code> (bullets, order does not matter) or <code>ol</code> (numbers, order matters)?',
                gen(rng) {
                    const ordered = rng.bool();
                    const [d, label] = rng.pick(ordered ? ORDERED : UNORDERED);
                    const q = rng.pick([`A list of ${d}.`, `You are writing ${d} as a list. Which list tag?`, `Which list tag would you use for ${d}?`]);
                    return { q, topic: 'list:' + label, ans: HW.choice2(HW.c(ordered ? 'ol' : 'ul'), [HW.c('ul'), HW.c('ol')]), sol: ordered ? 'The order matters, so it is an ordered list: ol.' : 'The order does not matter, so it is an unordered list: ul.' };
                },
            },
            {
                id: 'attribute', name: 'Attributes', level: 1,
                directions: 'Attributes go in the opening tag. Answer the question about them.',
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const [name, descs, why] = rng.pick(ATTRS);
                        return { q: `Which attribute ${rng.pick(descs)}?`, topic: 'attr:' + name, ans: HW.text(name), sol: why };
                    }
                    if (kind === 1) {
                        const url = rng.pick([...FULL_URLS, ...FILES]), text = rng.pick(LINK_TEXTS);
                        const part = rng.pick(['attribute name', 'attribute value', 'words you click']);
                        const correct = part === 'attribute name' ? HW.c('href') : part === 'attribute value' ? HW.c(url) : HW.c(text);
                        return { q: `In ${HW.c(`<a href="${url}">${text}</a>`)}, which part is the ${part}?`, topic: 'apart:' + part, ans: HW.mc(rng, correct, [HW.c('href'), HW.c(url), HW.c(text), HW.c('a')]), sol: { 'attribute name': 'href is the attribute — “hypertext reference”.', 'attribute value': 'The value is the address in quotes.', 'words you click': `The content between ${HW.c('<a>')} and ${HW.c('</a>')} is what the visitor clicks.` }[part] };
                    }
                    const [file, alt] = rng.pick(PICS);
                    const part = rng.pick(['file name of the picture', 'description for people who cannot see it']);
                    const correct = part.startsWith('file') ? HW.c(file) : HW.c(alt);
                    return { q: `In ${HW.c(`<img src="${file}" alt="${alt}">`)}, which part is the ${part}?`, topic: 'ipart:' + part, ans: HW.mc(rng, correct, [HW.c(file), HW.c(alt), HW.c('img'), HW.c('src')]), sol: part.startsWith('file') ? 'src names the picture file.' : 'alt describes the picture for anyone who cannot see it.' };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.3)) {
                        const full = rng.bool(), claimFull = rng.bool();
                        const url = full ? rng.pick(FULL_URLS) : rng.pick(FILES);
                        return { q: `${HW.c(`href="${url}"`)} points to ${claimFull ? 'a page somewhere else on the web' : 'a file sitting next to this page'}.`, topic: 'addr:' + url, ans: HW.tf(full === claimFull), sol: full ? 'A full address starting https:// goes anywhere on the web.' : 'A bare file name means a file in the same folder as this page.' };
                    }
                    const i = rng.int(0, TF.length - 1);
                    const [s, t, why] = TF[i];
                    return { q: s, topic: 'tf:' + i, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'lines-shown', name: 'How many lines?', level: 2,
                directions: 'The browser collapses line breaks and spaces you type; only <code>&lt;br&gt;</code> and new paragraphs make new lines. How many lines of text does the browser show?',
                gen(rng) {
                    const parts = rng.sample(['Roses are red', 'Violets are blue', 'Sugar is sweet', 'And so are you', 'Toast is hot', 'Tea is wet', 'Newts are small', 'The end'], rng.int(2, 4));
                    const kind = rng.int(0, 3);
                    let src, n;
                    if (kind === 0) { src = `<p>${parts.join('\n')}</p>`; n = 1; }
                    else if (kind === 1) { src = `<p>${parts.join('<br>')}</p>`; n = parts.length; }
                    else if (kind === 2) { src = parts.map(p => `<p>${p}</p>`).join('\n'); n = parts.length; }
                    else { const k = rng.int(1, parts.length - 1); src = `<p>${parts.slice(0, k).join('\n\n')}<br>${parts.slice(k).join('   ')}</p>`; n = 2; }
                    const why = ['Enter does nothing — all the typed line breaks collapse into one space, so it is one line.', 'Each <br> starts a new line.', 'Each paragraph starts on its own line.', 'Only the <br> makes a new line; the typed blank lines and spaces collapse.'][kind];
                    return { q: HW.code(src), topic: 'lines:' + kind, ans: HW.text(String(n)), sol: `${n}: ${why}` };
                },
            },
            {
                id: 'ol-number', name: 'The browser counts for you', level: 2,
                directions: 'Look at the numbered list and answer.',
                gen(rng) {
                    const items = rng.sample(SHOP, rng.int(3, 5));
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const i = rng.int(0, items.length - 1);
                        return { q: `${HW.code(ol(items))}What number does the browser put in front of <b>${items[i]}</b>?`, ans: HW.text(String(i + 1)), sol: `The browser numbers the items 1, 2, 3 … in order; ${items[i]} is item ${i + 1}.` };
                    }
                    if (kind === 1) {
                        const extra = rng.pick(SHOP.filter(x => !items.includes(x)));
                        const after = rng.int(0, items.length - 2);
                        const target = items[items.length - 1];
                        return { q: `${HW.code(ol(items))}You add ${HW.c(`<li>${extra}</li>`)} right after <b>${items[after]}</b>. What number does <b>${target}</b> get now?`, ans: HW.text(String(items.length + 1)), sol: `Everything below the new item renumbers itself — ${target} moves from ${items.length} to ${items.length + 1}.` };
                    }
                    return { q: `${HW.code(ul(items))}What does the browser put in front of <b>${items[rng.int(0, items.length - 1)]}</b>?`, ans: HW.mc(rng, 'a bullet', ['the number 1', `the number ${items.length}`, 'nothing'], { inline: true }), sol: 'ul is an unordered list, so every item gets a bullet.' };
                },
            },
            {
                id: 'address-kind', name: 'Two kinds of address', level: 2,
                directions: 'Where does this link go — anywhere on the web, or a file sitting next to this page?',
                gen(rng) {
                    const full = rng.bool();
                    const url = full ? rng.pick(FULL_URLS) : rng.pick(FILES);
                    const text = rng.pick(LINK_TEXTS);
                    const q = rng.pick([`${HW.c(`<a href="${url}">${text}</a>`)}`, `A link has ${HW.c(`href="${url}"`)}.`]);
                    return { q, topic: 'addr:' + url, ans: HW.choice2(full ? 'Anywhere on the web' : 'A file next to this page', ['Anywhere on the web', 'A file next to this page']), sol: full ? 'A full address starting https:// goes anywhere on the web.' : 'A bare file name means a file in the same folder as this page.' };
                },
            },
            {
                id: 'fix-html', name: 'Fix the broken HTML', level: 2,
                directions: 'Each snippet has one mistake. Rewrite it correctly.',
                gen(rng) {
                    const items = rng.sample(SHOP, 2), url = rng.pick(FULL_URLS), text = rng.pick(LINK_TEXTS), [file, alt] = rng.pick(PICS), [w, rest] = rng.pick(STRONG_LINES);
                    const kind = rng.int(0, 6);
                    let broken, fixed, why;
                    switch (kind) {
                        case 0: broken = `<ul>\n    <li>${items[0]}\n    <li>${items[1]}</li>\n</ul>`; fixed = `<ul>\n    <li>${items[0]}</li>\n    <li>${items[1]}</li>\n</ul>`; why = 'Every li needs its closing tag.'; break;
                        case 1: broken = `<a href=${url}>${text}</a>`; fixed = `<a href="${url}">${text}</a>`; why = 'Attribute values always go in quotes.'; break;
                        case 2: broken = `<a>${text}</a>`; fixed = `<a href="${url}">${text}</a>`; why = 'A link needs href to say where it goes (any address will do here).'; break;
                        case 3: broken = `<p>${items[0]}:</p>\n<img src="${file}" alt="${alt}"></img>`; fixed = `<p>${items[0]}:</p>\n<img src="${file}" alt="${alt}">`; why = 'img has no closing tag — there is nothing to put inside it.'; break;
                        case 4: broken = `<ol>\n    <li>${items[0]}</li>\n    <li>${items[1]}</li>\n</ul>`; fixed = `<ol>\n    <li>${items[0]}</li>\n    <li>${items[1]}</li>\n</ol>`; why = `A list opened with ${HW.c('<ol>')} must be closed with ${HW.c('</ol>')}.`; break;
                        case 5: broken = `<p><strong>${w}</p></strong> ${rest}`; fixed = `<p><strong>${w}</strong> ${rest}</p>`; why = 'strong opened last, so it closes first — and the whole sentence belongs inside the p.'; break;
                        default: broken = `<p>${items[1]}:</p>\n<img src="${file}">`; fixed = `<p>${items[1]}:</p>\n<img src="${file}" alt="${alt}">`; why = 'alt is not optional — it describes the picture for anyone who cannot see it.'; break;
                    }
                    return { q: HW.code(broken), topic: 'fix:' + kind, ans: HW.rewrite(fixed, [fixed], { lines: fixed.includes('\n') ? 4 : 2 }), sol: why };
                },
            },
            {
                id: 'read-link', name: 'Read the link', level: 2,
                directions: 'Read the HTML and answer.',
                gen(rng) {
                    const url = rng.pick([...FULL_URLS, ...FILES]), text = rng.pick(LINK_TEXTS), lead = rng.pick(['Go and read about', 'Or visit', 'I am learning at', 'Click']);
                    const src = `<p>${lead} <a href="${url}">${text}</a>.</p>`;
                    const kind = rng.int(0, 2);
                    if (kind === 0) return { q: `${HW.code(src)}Which words can the visitor click?`, ans: HW.text(text, [text], { exact: true, lines: 1 }), sol: `Only the content between ${HW.c('<a>')} and ${HW.c('</a>')} is the clickable link.` };
                    if (kind === 1) return { q: `${HW.code(src)}Where does the link take you when clicked?`, ans: HW.text(url, [url], { exact: true, lines: 1 }), sol: 'The href value is the address the link goes to.' };
                    const shown = `${lead} ${text}.`;
                    return { q: `${HW.code(src)}What text does the browser show for this paragraph?`, ans: HW.text(shown, [shown], { exact: true, lines: 1 }), sol: 'Tags and the href address are not shown — only the words, with the link text underlined.' };
                },
            },
            {
                id: 'spot-error', name: 'What is wrong?', level: 3,
                directions: 'Each snippet has exactly one mistake. What is it?',
                gen(rng) {
                    const items = rng.sample(SHOP, 3), url = rng.pick(FULL_URLS), text = rng.pick(LINK_TEXTS), [file, alt] = rng.pick(PICS);
                    const ALL = ['A list item has no closing tag', 'The list is opened with one tag and closed with another', 'The attribute value is missing its quotes', 'The picture has no alt', 'img has a closing tag, but it should not', 'The li items are not inside a list tag'];
                    const kind = rng.int(0, 5);
                    const src = [
                        `<ul>\n    <li>${items[0]}</li>\n    <li>${items[1]}\n    <li>${items[2]}</li>\n</ul>`,
                        `<ol>\n    <li>${items[0]}</li>\n    <li>${items[1]}</li>\n</ul>`,
                        `<p>See <a href=${url}>${text}</a>.</p>`,
                        `<img src="${file}" width="120">`,
                        `<img src="${file}" alt="${alt}"></img>`,
                        `<li>${items[0]}</li>\n<li>${items[1]}</li>\n<li>${items[2]}</li>`,
                    ][kind];
                    const why = [`The second li (${items[1]}) is never closed.`, `A list opened with ${HW.c('<ol>')} must close with ${HW.c('</ol>')}.`, 'Attribute values always go in quotes.', 'alt describes the picture for anyone who cannot see it — every img needs one.', 'img has nothing inside it, so it never has a closing tag.', 'li items must sit inside a ul or an ol.'][kind];
                    return { q: HW.code(src), topic: 'err:' + kind, ans: HW.mc(rng, ALL[kind], rng.sample(ALL.filter((x, i) => i !== kind), 3)), sol: why };
                },
            },
            {
                id: 'write', name: 'Write the HTML', level: 3,
                directions: 'Write the HTML in the box. Close every tag that needs closing.',
                gen(rng) {
                    const items = rng.sample(SHOP, 3), steps = rng.pick(STEPS), url = rng.pick(FULL_URLS), file = rng.pick(FILES), text = rng.pick(LINK_TEXTS), [pic, alt] = rng.pick(PICS), name = rng.pick(NAMES);
                    const kind = rng.int(0, 4);
                    if (kind === 0) return { q: `Write a bulleted list with three items: <b>${items.join('</b>, <b>')}</b>.`, topic: 'w:' + kind, ans: HW.open(HW.code(ul(items)), ['ul around the list', 'Three li items, each closed', 'No typed bullets'], { grid: true, lines: 5 }) };
                    if (kind === 1) return { q: `Write a numbered list of these steps, in this order: <b>${steps.join('</b>, <b>')}</b>.`, topic: 'w:' + kind, ans: HW.open(HW.code(ol(steps)), ['ol, because order matters', 'Three li items, each closed', 'No typed numbers'], { grid: true, lines: 5 }) };
                    if (kind === 2) { const target = rng.bool() ? url : file; return { q: `Write a paragraph that says <b>Read more at ${text}.</b> — with the words <b>${text}</b> being a link to ${HW.c(target)}.`, topic: 'w:' + kind, ans: HW.open(HW.code(`<p>Read more at <a href="${target}">${text}</a>.</p>`), ['a tag inside the paragraph', 'href with the address in quotes', 'Only the link words between <a> and </a>'], { grid: true, lines: 2 }) }; }
                    if (kind === 3) return { q: `Write the tag that shows the picture file <b>${pic}</b> with the description <i>${alt}</i>.`, topic: 'w:' + kind, ans: HW.open(HW.code(`<img src="${pic}" alt="${alt}">`), ['img with no closing tag', 'src with the file name', 'alt with the description'], { grid: true, lines: 2 }) };
                    return { q: `Write a tiny profile for <b>${name}</b>: an h1 with the name, a one-sentence paragraph, a horizontal rule, and a link to ${HW.c(url)}.`, topic: 'w:' + kind, ans: HW.open(HW.code(`<h1>${name}</h1>\n<p>Likes newts and toast.</p>\n<hr>\n<a href="${url}">${rng.pick(['My website', 'Read more'])}</a>`), ['h1, p and a all closed', 'hr with nothing inside it', 'href in quotes'], { grid: true, lines: 5 }) };
                },
            },
        ],
        assignment: [['which-tag', 5], ['ul-or-ol', 5], ['attribute', 3], ['tf', 3], ['lines-shown', 5], ['ol-number', 4], ['address-kind', 4], ['fix-html', 7], ['read-link', 5], ['spot-error', 5], ['write', 4]],
    });
})();
