/* Homework: Making the Page Do Things — python/web-dom.html
   getElementById, textContent, .style.*, camelCase names, addEventListener("click"), script after the
   button, .value is text (Number()), createElement / appendChild, id vs class. */
(function () {
    'use strict';

    const IDS = ['title', 'note', 'out', 'label', 'msg', 'count', 'greeting', 'box'];
    const BTN = ['go', 'say', 'flip', 'add', 'press', 'start'];
    const BEFORE = ['Before', 'Change my words', 'Look at me', 'Waiting…', 'Nothing yet', 'Hello?', 'Old text', 'Click the button'];
    const AFTER = ['After!', 'Changed!', 'It worked!', 'You pressed it!', 'Done', 'Hello, world', 'New text', 'Surprise'];
    const COLOURS = ['crimson', 'seagreen', 'gold', 'navy', 'tomato', 'orchid', 'teal'];
    const NAMES = ['Maya', 'Sam', 'Omar', 'Priya', 'Theo', 'Zara'];
    const run = (src, extra = {}) => ({ src, ...extra });

    const CAMEL = [['background-color', 'backgroundColor'], ['font-size', 'fontSize'], ['font-weight', 'fontWeight'], ['border-radius', 'borderRadius'], ['text-align', 'textAlign'], ['border-color', 'borderColor'], ['margin-top', 'marginTop'], ['padding-left', 'paddingLeft'], ['line-height', 'lineHeight'], ['font-family', 'fontFamily'], ['border-width', 'borderWidth'], ['text-decoration', 'textDecoration'], ['border-style', 'borderStyle'], ['margin-left', 'marginLeft']];
    const ID_CLASS = [
        ['the one button JavaScript needs to find', 'id'], ['twenty warning paragraphs that all look the same', 'class'], ['the single paragraph where the answer will appear', 'id'],
        ['every card on the page, so they share one style', 'class'], ['the input box the script reads a name from', 'id'], ['all the links in the menu, styled alike', 'class'],
        ['the one heading the script changes when you click', 'id'], ['the six list items that should all be green', 'class'], ['the counter paragraph that shows the number of clicks', 'id'],
        ['a kind of thing that appears many times', 'class'], ['a name for exactly one element', 'id'], ['the lamp div that the Flip button switches on and off', 'id'],
        ['three buttons that should all be big and blue', 'class'], ['the one empty list that new items are added to', 'id'],
        ['the single lamp the script turns gold', 'id'], ['every photo on the page, so they all get a border', 'class'],
    ];
    const TF = [
        ['An <code>id</code> must be on exactly one element.', true, 'An id is a name; a class is a kind of thing.'],
        ['A <code>class</code> can be on many elements.', true, 'A class names a kind of thing, so it can be reused.'],
        ['<code>document.getElementById("title")</code> finds the element with <code>id="title"</code>.', true, 'That is how JavaScript reaches into the page.'],
        ['<code>.textContent</code> changes the words inside an element.', true, 'textContent is the text inside it.'],
        ['In JavaScript the CSS property <code>background-color</code> is written <code>background-color</code> too.', false, 'The hyphen would look like a minus sign, so it becomes backgroundColor.'],
        ['<code>.style.fontSize = "28px"</code> changes how big the text is.', true, 'Any CSS property can be set from code through .style.'],
        ['The <code>&lt;script&gt;</code> should come after the elements it looks for.', true, 'The browser reads top to bottom; an element below the script does not exist yet.'],
        ['If the script runs before the button exists, <code>getElementById</code> returns <code>null</code>.', true, 'The button is not on the page yet, so nothing is found.'],
        ['<code>.value</code> of an input is always text, even when someone types a number.', true, 'Type 5 and you get "5"; wrap it in Number(...) to do maths.'],
        ['<code>"5" + 3</code> gives <code>8</code>.', false, 'Text next to + joins: "53". Number("5") + 3 gives 8.'],
        ['<code>addEventListener("click", function () { … })</code> runs the function straight away.', false, 'The function waits and runs each time somebody clicks.'],
        ['<code>createElement</code> makes a new element and <code>appendChild</code> puts it on the page.', true, 'Until you append it, nobody can see it.'],
        ['A new element made with <code>createElement</code> is visible at once.', false, 'It is invisible until you appendChild it somewhere on the page.'],
        ['The function given to <code>addEventListener</code> runs once for every click.', true, 'Listen for a click; when one comes, run this.'],
        ['<code>.style.color</code> changes the background of an element.', false, 'color is the text colour; backgroundColor is the background.'],
        ['You can use a class when JavaScript needs to find one particular element.', false, 'Use an id for one particular element; a class may be on many.'],
        ['<code>Number("12")</code> turns the text "12" into the number 12.', true, 'That is how you do maths with what someone typed.'],
        ['A <code>let</code> counter kept outside the click function remembers its value between clicks.', true, 'The box lives on while the function runs again and again.'],
        ['The page loads showing the old text first, and the script changes it so fast you only see the new text.', true, 'The script runs as soon as the browser reaches it.'],
        ['<code>document.getElementById</code> needs the # in front of the id, like CSS.', false, 'Just the name: getElementById("title").'],
    ];

    const btnHtml = (bid, label, pid, text) => `<button id="${bid}">${label}</button>\n<p id="${pid}">${text}</p>`;

    HW.register({
        id: 'python/web-dom',
        subject: 'Web', icon: '🖱️', title: 'Making the Page Do Things',
        page: 'python/web-dom.html',
        color: '#6b3fa0',
        note: 'Where a question asks what the page says, write the exact words shown after the script (or the clicks) have run.',
        reminder: 'document.getElementById("name") finds one element. .textContent changes its words; .style.something its look (background-color becomes backgroundColor). addEventListener("click", …) runs code on each click. .value is always text — wrap it in Number(). Script after the things it looks for.',
        practice: [
            {
                id: 'camel', name: 'CSS names in JavaScript', level: 1,
                directions: 'In JavaScript a CSS name loses its hyphen and the next letter becomes a capital. Write the name asked for.',
                gen(rng) {
                    const [css, js] = rng.pick(CAMEL);
                    const kind = rng.int(0, 2);
                    if (kind === 0) return { q: `The CSS property is ${HW.c(css)}. How is it written after ${HW.c('.style.')} in JavaScript?`, topic: 'camel:' + css, ans: HW.text(js, [js], { exact: true, lines: 1 }), sol: `Drop the hyphen and capitalise the next letter: ${js}.` };
                    if (kind === 1) return { q: `JavaScript sets ${HW.c(`.style.${js}`)}. Which CSS property is that?`, topic: 'camel:' + css, ans: HW.text(css, [css], { exact: true, lines: 1 }), sol: `${js} is the CSS property ${css} with the hyphen removed.` };
                    const bad1 = `.style.${css}`, bad2 = `.style.${js.charAt(0).toUpperCase() + js.slice(1)}`, bad3 = `.style.${js.toLowerCase()}`;
                    return { q: `Which is the correct way to set ${HW.c(css)} from JavaScript?`, topic: 'camel:' + css, ans: HW.mc(rng, HW.c(`.style.${js}`), [HW.c(bad1), HW.c(bad2), HW.c(bad3)], { inline: true, exact: true }), sol: 'No hyphen, small first letter, capital where the hyphen was.' };
                },
            },
            {
                id: 'id-class', name: 'id or class?', level: 1,
                directions: 'An <code>id</code> names exactly one element; a <code>class</code> marks a kind of thing that can appear many times. Which would you use for …',
                gen(rng) {
                    const [scene, ans] = rng.pick(ID_CLASS);
                    const q = rng.pick([`… ${scene}?`, `You need to label ${scene}. id or class?`, `${HW.c('id')} or ${HW.c('class')} for ${scene}?`]);
                    return { q, topic: 'ic:' + scene.slice(0, 20), ans: HW.choice2(HW.c(ans), [HW.c('id'), HW.c('class')]), sol: ans === 'id' ? 'It is one particular element, so give it an id — that is what getElementById needs.' : 'It is a kind of thing on many elements, so a class is right.' };
                },
            },
            {
                id: 'which-code', name: 'Which line does it?', level: 1,
                directions: 'Choose the line of JavaScript that does the job.',
                gen(rng) {
                    const id = rng.pick(IDS), col = rng.pick(COLOURS), text = rng.pick(AFTER), size = rng.pick(['20px', '28px', '36px']);
                    const E = `document.getElementById("${id}")`;
                    const jobs = [
                        [`changes the words inside the element with id ${HW.c(id)} to ${HW.c(text)}`, `${E}.textContent = "${text}";`, 'textContent is the words inside the element.'],
                        [`turns the text of ${HW.c(id)} ${col}`, `${E}.style.color = "${col}";`, 'style.color sets the text colour.'],
                        [`gives ${HW.c(id)} a ${col} background`, `${E}.style.backgroundColor = "${col}";`, 'background-color becomes backgroundColor in JavaScript.'],
                        [`makes the text of ${HW.c(id)} ${size} big`, `${E}.style.fontSize = "${size}";`, 'font-size becomes fontSize.'],
                        [`finds the element with id ${HW.c(id)} and keeps it in a box called ${HW.c('el')}`, `const el = ${E};`, 'getElementById finds one element by its id.'],
                        [`reads what the user typed into the input with id ${HW.c(id)}`, `const typed = ${E}.value;`, 'An input carries what was typed in its .value.'],
                        [`runs some code every time the button with id ${HW.c(id)} is clicked`, `${E}.addEventListener("click", function () { … });`, 'addEventListener("click", …) says: when this is clicked, run this.'],
                        [`makes a new list item (not yet on the page)`, `const item = document.createElement("li");`, 'createElement makes it; appendChild puts it on the page.'],
                    ];
                    const k = rng.int(0, jobs.length - 1);
                    const wrong = rng.sample(jobs.filter((j, i) => i !== k).map(j => j[1]), 3);
                    return { q: `Which line ${jobs[k][0]}?`, topic: 'wc:' + k, ans: HW.mc(rng, HW.c(jobs[k][1]), wrong.map(HW.c)), sol: jobs[k][2] };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.25)) {
                        const [css, js] = rng.pick(CAMEL);
                        const wrongJs = rng.pick([css, js.charAt(0).toUpperCase() + js.slice(1), js.toLowerCase()]);
                        const claim = rng.bool() ? js : wrongJs;
                        return { q: `In JavaScript, the CSS property ${HW.c(css)} is written ${HW.c('.style.' + claim)}.`, topic: 'camel:' + css, ans: HW.tf(claim === js), sol: `Hyphen gone, next letter capitalised: ${js}.` };
                    }
                    const i = rng.int(0, TF.length - 1);
                    const [s, t, why] = TF[i];
                    return { q: s, topic: 'tf:' + i, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'page-shows', name: 'What does the page say?', level: 2,
                directions: 'The script runs as soon as the browser reaches it. What does the element asked about say afterwards?',
                gen(rng) {
                    const [id1, id2] = rng.sample(IDS, 2), [b1, b2] = rng.sample(BEFORE, 2), after = rng.pick(AFTER), name = rng.pick(NAMES), n = rng.int(2, 9);
                    const kind = rng.int(0, 3);
                    let html, script, askId, out, why;
                    if (kind === 0) { html = `<h1 id="${id1}">${b1}</h1>`; script = `document.getElementById("${id1}").textContent = "${after}";`; askId = id1; out = after; why = 'textContent replaces the words inside the element.'; }
                    else if (kind === 1) { html = `<p id="${id1}">${b1}</p>\n<p id="${id2}">${b2}</p>`; script = `document.getElementById("${id1}").textContent = "${after}";`; askId = rng.bool() ? id1 : id2; out = askId === id1 ? after : b2; why = askId === id1 ? `The script changes ${id1}, so it now says ${after}.` : `The script only touches ${id1}; ${id2} keeps its words.`; }
                    else if (kind === 2) { html = `<p id="${id1}">${b1}</p>`; script = `const name = "${name}";\ndocument.getElementById("${id1}").textContent = \`Hello, \${name}!\`;`; askId = id1; out = `Hello, ${name}!`; why = 'The template fills the hole with the name, and textContent shows the result.'; }
                    else { html = `<p id="${id1}">${b1}</p>\n<p id="${id2}">${b2}</p>`; script = `document.getElementById("${id1}").style.color = "${rng.pick(COLOURS)}";\ndocument.getElementById("${id2}").textContent = ${n} * 2;`; askId = rng.bool() ? id1 : id2; out = askId === id1 ? b1 : String(n * 2); why = askId === id1 ? `Only the colour of ${id1} changed; its words are the same.` : `${n} * 2 is worked out first, and textContent shows ${n * 2}.`; }
                    const src = `${html}\n\n<script>\n${script.split('\n').map(l => '    ' + l).join('\n')}\n</script>`;
                    return { q: `${HW.code(src)}What does the element with id ${HW.c(askId)} say after the script runs?`, topic: 'ps:' + kind, ans: HW.text(out, [out], { exact: true, lines: 1 }), sol: why, run: run(script, { html, expr: `document.getElementById("${askId}").textContent` }) };
                },
            },
            {
                id: 'click-count', name: 'After the clicks', level: 2,
                directions: 'Somebody clicks the button the number of times given. What does the paragraph say then?',
                gen(rng) {
                    const bid = rng.pick(BTN), pid = rng.pick(IDS), step = rng.pick([1, 1, 2, 5, 10]), start = rng.pick([0, 0, 10, 100]);
                    let clicks = rng.int(1, 6);
                    const kind = rng.int(0, 2);
                    if (kind === 1 && clicks === 1) clicks = 2;
                    let html, script, out, why;
                    if (kind === 0) { html = btnHtml(bid, 'Count', pid, String(start)); script = `let n = ${start};\ndocument.getElementById("${bid}").addEventListener("click", function () {\n    n = n + ${step};\n    document.getElementById("${pid}").textContent = n;\n});`; out = String(start + step * clicks); why = `n starts at ${start} and goes up by ${step} on each of the ${clicks} clicks: ${start + step * clicks}.`; }
                    else if (kind === 1) { html = btnHtml(bid, 'Click me', pid, 'Clicked 0 times'); script = `let clicks = 0;\ndocument.getElementById("${bid}").addEventListener("click", function () {\n    clicks = clicks + 1;\n    document.getElementById("${pid}").textContent = \`Clicked \${clicks} times\`;\n});`; out = `Clicked ${clicks} times`; why = `clicks goes up by one per click, and the template shows it: ${clicks}.`; }
                    else { const text = rng.pick(AFTER); html = btnHtml(bid, 'Press me', pid, ''); script = `document.getElementById("${bid}").addEventListener("click", function () {\n    document.getElementById("${pid}").textContent = "${text}";\n});`; out = text; why = `Every click sets the same words, so after ${clicks} click${clicks > 1 ? 's' : ''} it says ${text}.`; }
                    const src = `${html}\n\n<script>\n${script.split('\n').map(l => '    ' + l).join('\n')}\n</script>`;
                    return { q: `${HW.code(src)}After <b>${clicks}</b> click${clicks > 1 ? 's' : ''}, what does the paragraph say?`, topic: 'cc:' + kind, ans: HW.text(out, [out], { exact: true, lines: 1 }), sol: why, run: run(script, { html, clicks: { [bid]: clicks }, expr: `document.getElementById("${pid}").textContent` }) };
                },
            },
            {
                id: 'value-trap', name: 'What comes out of an input is text', level: 2,
                directions: 'The user types the value shown and clicks. What does the paragraph say? Remember: <code>.value</code> is text.',
                gen(rng) {
                    const typed = rng.int(2, 9), add = rng.int(1, 9), pid = rng.pick(IDS), bid = rng.pick(BTN);
                    const useNumber = rng.bool();
                    const expr = useNumber ? `Number(typed) + ${add}` : `typed + ${add}`;
                    const html = `<input id="n">\n<button id="${bid}">Go</button>\n<p id="${pid}"></p>`;
                    const script = `document.getElementById("${bid}").addEventListener("click", function () {\n    const typed = document.getElementById("n").value;\n    document.getElementById("${pid}").textContent = ${expr};\n});`;
                    const out = useNumber ? String(typed + add) : `${typed}${add}`;
                    const wrong = [...new Set([String(typed + add), `${typed}${add}`, String(typed * add), 'typed' + add])].filter(x => x !== out);
                    return { q: `${HW.code(`${html}\n\n<script>\n${script.split('\n').map(l => '    ' + l).join('\n')}\n</script>`)}The user types <b>${typed}</b> and clicks. What does the paragraph show?`, topic: 'vt:' + useNumber, ans: HW.mc(rng, out, rng.sample(wrong, 3), { inline: true }), sol: useNumber ? `Number("${typed}") is the number ${typed}, so + ${add} adds: ${typed + add}.` : `.value gives the text "${typed}", and text next to + joins: "${typed}${add}".`, run: run(script, { html, typed: { n: String(typed) }, clicks: { [bid]: 1 }, expr: `document.getElementById("${pid}").textContent` }) };
                },
            },
            {
                id: 'fix-dom', name: 'Fix the JavaScript', level: 2,
                directions: 'Each line has one mistake. Rewrite it correctly.',
                gen(rng) {
                    const id = rng.pick(IDS), col = rng.pick(COLOURS), text = rng.pick(AFTER), bid = rng.pick(BTN);
                    const kind = rng.int(0, 6);
                    let broken, fixed, why;
                    switch (kind) {
                        case 0: broken = `document.getElementByID("${id}").textContent = "${text}";`; fixed = `document.getElementById("${id}").textContent = "${text}";`; why = 'It is getElementById — capital I, small d.'; break;
                        case 1: broken = `document.getElementById("${id}").style.background-color = "${col}";`; fixed = `document.getElementById("${id}").style.backgroundColor = "${col}";`; why = 'In JavaScript the hyphen goes and the next letter is capitalised: backgroundColor.'; break;
                        case 2: broken = `document.getElementById("${id}").textcontent = "${text}";`; fixed = `document.getElementById("${id}").textContent = "${text}";`; why = 'textContent has a capital C.'; break;
                        case 3: broken = `document.getElementById("#${id}").textContent = "${text}";`; fixed = `document.getElementById("${id}").textContent = "${text}";`; why = 'getElementById takes just the name — no # like in CSS.'; break;
                        case 4: broken = `document.getElementById("${bid}").addEventListener(click, function () {`; fixed = `document.getElementById("${bid}").addEventListener("click", function () {`; why = 'The event name is text, so "click" needs quotes.'; break;
                        case 5: broken = `document.getElementById("${id}").style.fontsize = "28px";`; fixed = `document.getElementById("${id}").style.fontSize = "28px";`; why = 'font-size becomes fontSize with a capital S.'; break;
                        default: broken = `const value = document.getElementById("n").value;\ndocument.getElementById("${id}").textContent = value + value;   // typed 5, wanted 10`; fixed = `const value = Number(document.getElementById("n").value);\ndocument.getElementById("${id}").textContent = value + value;`; why = '.value is text, so "5" + "5" is "55"; wrap it in Number() first.'; break;
                    }
                    return { q: HW.code(broken), topic: 'fix:' + kind, ans: HW.rewrite(fixed, [fixed], { lines: fixed.includes('\n') ? 3 : 2 }), sol: why };
                },
            },
            {
                id: 'order', name: 'Script last', level: 2,
                directions: 'The browser reads the page top to bottom. Answer the question.',
                gen(rng) {
                    const bid = rng.pick(BTN), pid = rng.pick(IDS), text = rng.pick(AFTER);
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const src = `<script>\n    const button = document.getElementById("${bid}");\n</script>\n\n<button id="${bid}">Click here</button>`;
                        return { q: `${HW.code(src)}What is in the box ${HW.c('button')} after this runs?`, topic: 'ord:0', ans: HW.mc(rng, HW.c('null'), [HW.c('the button'), HW.c('"Click here"'), HW.c(`"${bid}"`)], { inline: true }), sol: 'The script runs before the button exists, so getElementById finds nothing: null.' };
                    }
                    if (kind === 1) {
                        return { q: `Where should the ${HW.c('<script>')} go so that ${HW.c(`getElementById("${pid}")`)} can find the paragraph?`, topic: 'ord:1', ans: HW.mc(rng, 'After the paragraph, at the bottom of the body', ['Before the paragraph, at the top of the body', 'It makes no difference', 'Inside the paragraph tag']), sol: 'The browser reads top to bottom; the paragraph must exist before the script looks for it.' };
                    }
                    const good = `<p id="${pid}">Before</p>\n<script>\n    document.getElementById("${pid}").textContent = "${text}";\n</script>`;
                    const bad = `<script>\n    document.getElementById("${pid}").textContent = "${text}";\n</script>\n<p id="${pid}">Before</p>`;
                    return { q: `Which version shows <b>${text}</b> on the page?`, topic: 'ord:2', ans: HW.mc(rng, HW.code(good), [HW.code(bad)]), sol: 'Only the version with the script after the paragraph works; in the other, the paragraph does not exist yet.' };
                },
            },
            {
                id: 'what-changes', name: 'What changes?', level: 2,
                directions: 'Read the line of JavaScript. What happens to the element?',
                gen(rng) {
                    const id = rng.pick(IDS), col = rng.pick(COLOURS), text = rng.pick(AFTER), size = rng.pick(['20px', '28px', '36px']);
                    const E = `document.getElementById("${id}")`;
                    const opts = [
                        [`${E}.style.color = "${col}";`, `Its text turns ${col}`, 'style.color is the colour of the words.'],
                        [`${E}.style.backgroundColor = "${col}";`, `Its background turns ${col}`, 'backgroundColor is the colour behind it.'],
                        [`${E}.textContent = "${text}";`, `Its words become “${text}”`, 'textContent replaces the words inside.'],
                        [`${E}.style.fontSize = "${size}";`, `Its text becomes ${size} big`, 'fontSize sets how big the text is.'],
                        [`${E}.style.fontWeight = "bold";`, 'Its text becomes bold', 'fontWeight: bold makes the text heavy.'],
                    ];
                    const k = rng.int(0, opts.length - 1);
                    return { q: HW.c(opts[k][0]), topic: 'wch:' + k, ans: HW.mc(rng, opts[k][1], opts.filter((o, i) => i !== k).map(o => o[1]).slice(0, 3)), sol: opts[k][2] };
                },
            },
            {
                id: 'bug-kind', name: 'Why does it not work?', level: 3,
                directions: 'Each page has one bug. Why does it not do what the programmer wanted?',
                gen(rng) {
                    const bid = rng.pick(BTN), pid = rng.pick(IDS), text = rng.pick(AFTER);
                    const ALL = ['The script runs before the button exists, so getElementById gives null', 'The id in the script does not match the id in the HTML', '.value is text, so + joins the digits instead of adding', 'The new element is created but never appended to the page', 'The CSS name still has its hyphen; it should be camelCase', 'The function never runs because it is not given to addEventListener'];
                    const kind = rng.int(0, 5);
                    const src = [
                        `<script>\n    document.getElementById("${bid}").addEventListener("click", function () {\n        document.getElementById("${pid}").textContent = "${text}";\n    });\n</script>\n<button id="${bid}">Go</button>\n<p id="${pid}"></p>`,
                        `<p id="${pid}">Before</p>\n<script>\n    document.getElementById("${pid.toUpperCase()}").textContent = "${text}";\n</script>`,
                        `<input id="n">\n<button id="${bid}">Double</button>\n<p id="${pid}"></p>\n<script>\n    document.getElementById("${bid}").addEventListener("click", function () {\n        const v = document.getElementById("n").value;\n        document.getElementById("${pid}").textContent = v + v;\n    });\n</script>`,
                        `<ul id="list"></ul>\n<script>\n    const item = document.createElement("li");\n    item.textContent = "${text}";\n</script>`,
                        `<p id="${pid}">Before</p>\n<script>\n    document.getElementById("${pid}").style.background-color = "gold";\n</script>`,
                        `<button id="${bid}">Go</button>\n<p id="${pid}"></p>\n<script>\n    function show() {\n        document.getElementById("${pid}").textContent = "${text}";\n    }\n</script>`,
                    ][kind];
                    const why = ['The browser reads top to bottom; move the script below the button.', `The HTML says id="${pid}" but the script looks for "${pid.toUpperCase()}" — ids must match exactly.`, 'Typing 5 gives "5", and "5" + "5" is "55"; wrap the value in Number().', 'createElement makes it, but only appendChild puts it on the page.', 'background-color must be written backgroundColor in JavaScript.', 'show is defined but nothing calls it — it needs addEventListener("click", show).'][kind];
                    return { q: HW.code(src), topic: 'bug:' + kind, ans: HW.mc(rng, ALL[kind], rng.sample(ALL.filter((x, i) => i !== kind), 3)), sol: why };
                },
            },
            {
                id: 'after-clicks', name: 'Trace the clicks', level: 3,
                directions: 'Trace what happens on each click. Write the answer asked for.',
                gen(rng) {
                    const bid = rng.pick(BTN), pid = rng.pick(IDS), clicks = rng.int(1, 7), [c1, c2] = rng.sample(COLOURS, 2);
                    const kind = rng.int(0, 2);
                    let html, script, out, why, expr;
                    if (kind === 0) {
                        html = `<button id="${bid}">Flip</button>\n<div id="lamp"></div>`;
                        script = `let on = false;\ndocument.getElementById("${bid}").addEventListener("click", function () {\n    on = !on;\n    document.getElementById("lamp").style.backgroundColor = on ? "${c1}" : "${c2}";\n});`;
                        out = clicks % 2 === 1 ? c1 : c2; expr = 'document.getElementById("lamp").style.backgroundColor';
                        why = `on flips on every click: after ${clicks} click${clicks > 1 ? 's' : ''} it is ${clicks % 2 === 1 ? 'true' : 'false'}, so the lamp is ${out}.`;
                        return { q: `${HW.code(`${html}\n\n<script>\n${script.split('\n').map(l => '    ' + l).join('\n')}\n</script>`)}After <b>${clicks}</b> click${clicks > 1 ? 's' : ''}, what colour is the lamp?`, topic: 'ac:' + kind, ans: HW.text(out), sol: why, run: run(script, { html, clicks: { [bid]: clicks }, expr }) };
                    }
                    if (kind === 1) {
                        const start = rng.int(3, 10), step = rng.int(1, 3);
                        html = btnHtml(bid, 'Down', pid, String(start));
                        script = `let n = ${start};\ndocument.getElementById("${bid}").addEventListener("click", function () {\n    if (n > 0) {\n        n = n - ${step};\n    }\n    document.getElementById("${pid}").textContent = n;\n});`;
                        let n = start; for (let i = 0; i < clicks; i++) if (n > 0) n -= step;
                        out = String(n); expr = `document.getElementById("${pid}").textContent`;
                        why = `n goes down by ${step} on each click while it is above 0: ${start} → ${out} after ${clicks} click${clicks > 1 ? 's' : ''}.`;
                        return { q: `${HW.code(`${html}\n\n<script>\n${script.split('\n').map(l => '    ' + l).join('\n')}\n</script>`)}After <b>${clicks}</b> click${clicks > 1 ? 's' : ''}, what does the paragraph say?`, topic: 'ac:' + kind, ans: HW.text(out), sol: why, run: run(script, { html, clicks: { [bid]: clicks }, expr }) };
                    }
                    html = `<button id="${bid}">Add a line</button>\n<ul id="list"></ul>`;
                    script = `let n = 0;\ndocument.getElementById("${bid}").addEventListener("click", function () {\n    n = n + 1;\n    const item = document.createElement("li");\n    item.textContent = \`Item number \${n}\`;\n    document.getElementById("list").appendChild(item);\n});`;
                    const askCount = rng.bool();
                    out = askCount ? String(clicks) : `Item number ${clicks}`; expr = askCount ? 'document.getElementById("list").children.length' : 'document.getElementById("list").children.at(-1).textContent';
                    why = askCount ? `Each click makes one li and appends it, so there are ${clicks}.` : `n is ${clicks} on the last click, so the last item says Item number ${clicks}.`;
                    return { q: `${HW.code(`${html}\n\n<script>\n${script.split('\n').map(l => '    ' + l).join('\n')}\n</script>`)}After <b>${clicks}</b> click${clicks > 1 ? 's' : ''}, ${askCount ? 'how many items are in the list?' : 'what does the last item in the list say?'}`, topic: 'ac:' + kind, ans: HW.text(out, [out], askCount ? {} : { exact: true, lines: 1 }), sol: why, run: run(script, { html, clicks: { [bid]: clicks }, expr }) };
                },
            },
            {
                id: 'write', name: 'Write the page', level: 3,
                directions: 'Write the HTML and the script in the box. Put the script after the elements it looks for.',
                gen(rng) {
                    const id = rng.pick(IDS), bid = rng.pick(BTN), text = rng.pick(AFTER), before = rng.pick(BEFORE), col = rng.pick(COLOURS);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `An h1 with ${HW.c(`id="${id}"`)} saying <b>${before}</b>, then a script that changes its words to <b>${text}</b>.`, topic: 'w:' + kind, ans: HW.open(HW.code(`<h1 id="${id}">${before}</h1>\n\n<script>\n    document.getElementById("${id}").textContent = "${text}";\n</script>`), ['id on the h1', 'getElementById with the same id', 'textContent set to the new words', 'Script after the h1'], { grid: true, lines: 5 }) };
                    if (kind === 1) return { q: `A paragraph with ${HW.c(`id="${id}"`)} and a script that turns its text ${col} and gives it a ${rng.pick(['gold', 'lightyellow', '#eee'])} background.`, topic: 'w:' + kind, ans: HW.open(HW.code(`<p id="${id}">${before}</p>\n\n<script>\n    const p = document.getElementById("${id}");\n    p.style.color = "${col}";\n    p.style.backgroundColor = "gold";\n</script>`), ['style.color', 'style.backgroundColor (camelCase)', 'Script after the paragraph'], { grid: true, lines: 6 }) };
                    if (kind === 2) return { q: `A button with ${HW.c(`id="${bid}"`)} and an empty paragraph with ${HW.c(`id="${id}"`)}. When the button is clicked, the paragraph should say <b>${text}</b>.`, topic: 'w:' + kind, ans: HW.open(HW.code(`<button id="${bid}">Press me</button>\n<p id="${id}"></p>\n\n<script>\n    document.getElementById("${bid}").addEventListener("click", function () {\n        document.getElementById("${id}").textContent = "${text}";\n    });\n</script>`), ['addEventListener("click", function () { … })', 'textContent set inside the function', 'Script last'], { grid: true, lines: 8 }) };
                    return { q: `A button and a paragraph showing <b>0</b>. Every click adds one to the number on the page. Keep the count in a ${HW.c('let')} outside the click function.`, topic: 'w:' + kind, ans: HW.open(HW.code(`<button id="${bid}">Count</button>\n<p id="${id}">0</p>\n\n<script>\n    let n = 0;\n    document.getElementById("${bid}").addEventListener("click", function () {\n        n = n + 1;\n        document.getElementById("${id}").textContent = n;\n    });\n</script>`), ['let n = 0 outside the function', 'n goes up inside the click function', 'textContent shows n'], { grid: true, lines: 9 }) };
                },
            },
        ],
        assignment: [['camel', 4], ['id-class', 3], ['which-code', 4], ['tf', 3], ['page-shows', 5], ['click-count', 4], ['value-trap', 3], ['fix-dom', 5], ['order', 3], ['what-changes', 3], ['bug-kind', 4], ['after-clicks', 5], ['write', 4]],
    });
})();
