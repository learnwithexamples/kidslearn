/* Homework: Your First Web Page — python/web-html.html
   Tags and elements, the slash, h1–h6 and p, the page skeleton, nesting, comments. */
(function () {
    'use strict';

    // ── Content banks ────────────────────────────────────────────────────
    const TITLES = ['Dragons', 'My Week', 'Party', 'Secret Plans', 'Volcanoes', 'Our Garden', 'Space Rocks', 'The Big Race', 'Pancakes', 'Octopuses', 'Robots', 'Thunderstorms', 'My Pet Newt', 'Castles', 'Comets', 'The Lost Sock'];
    const SENTENCES = ['Dragons are large and usually on fire.', 'Bring cake.', 'I am building a web page.', 'They can fly.', 'Step one: learn HTML.', 'Swimming is on Monday.', 'The race starts at noon.', 'Nothing at all.', 'It works!', 'Mix the batter well.', 'Robots never sleep.', 'Look at the sky.', 'Newts like damp places.', 'Castles have thick walls.', 'The sock was under the bed.', 'Comets have tails.'];
    const NOTES = ['remember to add the date here', 'step two is a secret', 'fix the spelling later', 'ask Dad about the photo', 'this part is not finished', 'add more here tomorrow', 'written by me', 'check this with the teacher'];
    const SECTIONS = ['Monday', 'Tuesday', 'Wednesday', 'Why it is great', 'What they eat', 'Where they live', 'How to start', 'Fun facts', 'My favourites', 'The end'];
    const WORDS = ['this bit is bold', 'very important', 'do not forget', 'read this first', 'warning', 'best day ever', 'top secret', 'hot lava'];
    const HEADS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

    const ROLES = [
        ['h1', ['the biggest, most important heading', 'the name of the page, as a heading at the top', 'the main title heading of the page', 'the heading that should be used once, for the name of the page'], 'h1 is the biggest and most important heading — use it for the name of the page.'],
        ['h2', ['a big section heading, one size smaller than h1', 'the heading for a big section inside the page', 'a section heading that comes right under the page title in importance'], 'h2 is the heading for a big section inside the page.'],
        ['h3', ['a smaller heading inside an h2 section', 'a heading two sizes smaller than h1'], 'h3 is a smaller heading, for a part inside an h2 section.'],
        ['h6', ['the smallest heading of all', 'the least important of the six headings'], 'Headings go from h1 (biggest) down to h6 (smallest).'],
        ['p', ['ordinary writing', 'a paragraph of plain text', 'a few sentences of ordinary writing', 'normal text that is not a heading'], 'p is the tag for a paragraph of ordinary writing.'],
        ['title', ['the name that appears on the browser tab', 'the words shown on the tab, not on the page', 'the name of the page as the browser tab shows it'], 'The text inside title appears on the browser tab, not on the page.'],
        ['head', ['facts about the page that nobody sees', 'the part that holds the title and other facts about the page', 'the part of the skeleton where title goes'], 'head holds facts about the page, such as the title; visitors do not see it.'],
        ['body', ['everything you can actually see on the page', 'the part of the skeleton that holds the headings and paragraphs people see', 'the part where the visible content goes'], 'body holds everything you can see on the page.'],
        ['html', ['the one tag everything else lives inside', 'the tag that wraps the whole page, head and body together', 'the outermost tag of the page'], 'html is the tag the whole page lives inside.'],
    ];
    const ROLE_TEMPLATES = [
        d => `Which tag is used for ${d}? Write the tag name.`,
        d => `You need ${d}. Which tag do you write?`,
        d => `Name the tag for ${d}.`,
        d => `Which tag means “${d}”?`,
    ];

    const TF = [
        ['The browser already knows what a heading should look like — you only label it as a heading.', true, 'HTML labels pieces of a page; the browser decides how each label looks.'],
        ['Tags come in pairs: an opening tag and a closing tag.', true, 'An element is an opening tag, content and a closing tag.'],
        ['The closing tag has a slash: <code>&lt;/p&gt;</code>.', true, 'The slash is the whole difference between opening and closing.'],
        ['Anything between <code>&lt;!--</code> and <code>--&gt;</code> is skipped by the browser.', true, 'That is a comment — a note for humans, not for the browser.'],
        ['The text inside <code>&lt;title&gt;</code> appears on the browser tab, not on the page.', true, 'title lives in the head, and the head is never shown on the page.'],
        ['<code>&lt;body&gt;</code> holds everything you can see on the page.', true, 'body is the visible part; head is the facts about the page.'],
        ['<code>&lt;!DOCTYPE html&gt;</code> is the first line of a modern web page.', true, 'It says “this is a modern web page” and comes before everything else.'],
        ['Whatever opens last must close first.', true, 'Tags nest like Russian dolls — the inner one closes before the outer one.'],
        ['You should pick a heading by importance, not by the size you like.', true, 'Headings in order help screen readers and search engines understand the page.'],
        ['<code>&lt;h1&gt;</code> is the biggest heading.', true, 'h1 is the biggest and most important; h6 is the smallest.'],
        ['HTML is labelling, not programming.', true, 'You write the words, then label each piece so the browser knows what it is.'],
        ['There are six sizes of heading, h1 to h6.', true, 'h1 is the biggest and h6 the smallest.'],
        ['<code>&lt;h6&gt;</code> is the biggest heading.', false, 'h1 is the biggest; h6 is the smallest.'],
        ['Comments appear on the page for visitors to read.', false, 'The browser skips comments entirely — they are notes for the humans reading the code.'],
        ['<code>&lt;p&gt;</code> makes a heading.', false, 'p is for a paragraph of ordinary writing; headings are h1 to h6.'],
        ['The <code>&lt;head&gt;</code> holds the text people see on the page.', false, 'head holds facts about the page that nobody sees; body holds what you see.'],
        ['<code>&lt;!DOCTYPE html&gt;</code> is an ordinary tag with a closing tag.', false, 'It is not really a tag — you just say it first, and it never closes.'],
        ['Forgetting the slash in <code>&lt;/p&gt;</code> makes no difference to the page.', false, 'Without the slash the browser keeps waiting for the paragraph to end, and everything after joins in.'],
        ['<code>&lt;b&gt;&lt;i&gt;text&lt;/b&gt;&lt;/i&gt;</code> is nested correctly.', false, 'i opened last, so it must close first: <code>&lt;b&gt;&lt;i&gt;text&lt;/i&gt;&lt;/b&gt;</code>.'],
        ['You have to tell the browser to make an h1 big and bold.', false, 'You only say “this is a heading”; the browser already knows what headings look like.'],
        ['The browser shows the text inside <code>&lt;title&gt;</code> at the top of the page.', false, 'The title appears on the browser tab, not on the page.'],
        ['<code>&lt;body&gt;</code> goes inside <code>&lt;head&gt;</code>.', false, 'head and body sit side by side inside html; neither is inside the other.'],
        ['<code>&lt;/p&gt;</code> is an opening tag.', false, 'The slash makes it a closing tag.'],
        ['The browser skips whatever is written inside a comment, even if it contains tags.', true, 'Everything between <code>&lt;!--</code> and <code>--&gt;</code> is ignored.'],
    ];

    // Build small snippets.
    const esc = HW.esc;
    const el = (tag, text) => `<${tag}>${text}</${tag}>`;
    const skeleton = (title, inner) => `<!DOCTYPE html>\n<html>\n<head>\n    <title>${title}</title>\n</head>\n<body>\n    ${inner}\n</body>\n</html>`;

    HW.register({
        id: 'python/web-html',
        subject: 'Web', icon: '🌐', title: 'Your First Web Page',
        page: 'python/web-html.html',
        color: '#1a5490',
        reminder: 'An element is an opening tag, content and a closing tag with a slash. Every page has the same skeleton: doctype, html, head, body. Whatever opens last closes first.',
        practice: [
            {
                id: 'tag-parts', name: 'The parts of an element', level: 1,
                directions: 'Every element has an opening tag, content and a closing tag. Choose the right part.',
                gen(rng) {
                    const tag = rng.pick(['p', 'h1', 'h2', 'h3', 'strong', 'em', 'title']);
                    const text = rng.pick(tag === 'p' ? SENTENCES : [...TITLES, ...SECTIONS]);
                    if (rng.bool(0.35)) {
                        const t = rng.pick(['p', 'h1', 'h2', 'h3', 'h4', 'strong', 'em', 'title', 'body']);
                        const wrong = [HW.c(`<${t}>`), HW.c(`<${t}/>`), HW.c(`<\\${t}>`), HW.c(`</${rng.pick(HEADS.filter(h => h !== t))}>`)];
                        return { q: `Which closing tag ends the element that ${HW.c(`<${t}>`)} opened?`, topic: 'close:' + t, ans: HW.mc(rng, HW.c(`</${t}>`), wrong, { inline: true }), sol: `A closing tag is the same name with a slash right after the &lt;: ${HW.c(`</${t}>`)}.` };
                    }
                    const part = rng.pick(['opening tag', 'closing tag', 'content']);
                    const choices = [HW.c(`<${tag}>`), HW.c(`</${tag}>`), HW.c(text)];
                    const correct = part === 'opening tag' ? choices[0] : part === 'closing tag' ? choices[1] : choices[2];
                    const why = { 'opening tag': `${HW.c(`<${tag}>`)} says “${HW.an(tag)} ${tag} starts here” — no slash.`, 'closing tag': `${HW.c(`</${tag}>`)} has the slash, so it ends the element.`, content: 'The content is whatever sits between the opening and closing tags.' }[part];
                    return { q: `In ${HW.c(el(tag, text))}, which part is the ${part}?`, topic: 'part:' + part, ans: HW.mc(rng, correct, choices), sol: why };
                },
            },
            {
                id: 'which-tag', name: 'Which tag?', level: 1,
                directions: 'Write the name of the tag (for example <code>h2</code>).',
                gen(rng) {
                    const [tag, descs, why] = rng.pick(ROLES);
                    const d = rng.pick(descs);
                    return { q: rng.pick(ROLE_TEMPLATES)(d), topic: 'tag:' + tag, ans: HW.text(tag), sol: why };
                },
            },
            {
                id: 'heading-size', name: 'Six sizes of heading', level: 1,
                directions: 'Headings run from h1 (biggest and most important) to h6 (smallest). Choose one.',
                gen(rng) {
                    const [a, b] = rng.sample(HEADS, 2);
                    const bigger = HEADS.indexOf(a) < HEADS.indexOf(b) ? a : b;
                    const smaller = bigger === a ? b : a;
                    const kind = rng.pick(['bigger', 'smaller', 'more important', 'less important']);
                    const correct = /bigger|more/.test(kind) ? bigger : smaller;
                    const q = rng.pick([
                        `Which heading is ${kind}: ${HW.c(`<${a}>`)} or ${HW.c(`<${b}>`)}?`,
                        `A page has an ${HW.c(a)} and an ${HW.c(b)}. Which is the ${kind} heading?`,
                    ]);
                    return { q, topic: 'size:' + [a, b].sort().join(''), ans: HW.choice2(HW.c(correct), [HW.c(a), HW.c(b)]), sol: `Smaller number, bigger heading: ${bigger} is bigger and more important than ${smaller}.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.3)) {
                        const [a, b] = rng.sample(HEADS, 2);
                        const claimBigger = rng.bool();
                        const truth = (HEADS.indexOf(a) < HEADS.indexOf(b)) === claimBigger;
                        return { q: `${HW.c(`<${a}>`)} is ${claimBigger ? 'bigger' : 'smaller'} than ${HW.c(`<${b}>`)}.`, topic: 'size:' + [a, b].sort().join(''), ans: HW.tf(truth), sol: `h1 is the biggest and h6 the smallest, so ${a} is ${HEADS.indexOf(a) < HEADS.indexOf(b) ? 'bigger' : 'smaller'} than ${b}.` };
                    }
                    const i = rng.int(0, TF.length - 1);
                    const [s, t, why] = TF[i];
                    return { q: s, topic: 'tf:' + i, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'browser-shows', name: 'What does the browser show?', level: 2,
                directions: 'Write every line of text the browser shows on the page itself (not on the tab). Comments are never shown.',
                gen(rng) {
                    const title = rng.pick(TITLES), sec = rng.pick(SECTIONS), s = rng.pick(SENTENCES), s2 = rng.pick(SENTENCES.filter(x => x !== s)), note = rng.pick(NOTES);
                    const kind = rng.int(0, 4);
                    let src, shown, why;
                    if (kind === 0) { src = `${el('h1', title)}\n<!-- ${note} -->\n${el('p', s)}`; shown = `${title}\n${s}`; why = 'The comment is skipped; the heading and the paragraph are shown.'; }
                    else if (kind === 1) { src = `${el('h2', sec)}\n<!-- ${el('p', s2)} -->\n${el('p', s)}`; shown = `${sec}\n${s}`; why = 'The whole comment is skipped, even though it has a paragraph inside it.'; }
                    else if (kind === 2) { src = skeleton(title, el('h1', sec)); shown = sec; why = `“${title}” is the title, so it appears on the browser tab; only the body is shown on the page.`; }
                    else if (kind === 3) { src = `<!-- ${note} -->\n${el('p', s)}\n${el('p', s2)}`; shown = `${s}\n${s2}`; why = 'The comment at the top is skipped; both paragraphs are shown.'; }
                    else { src = `<!DOCTYPE html>\n<html>\n<head>\n    <title>${title}</title>\n</head>\n<body>\n    ${el('h1', sec)}\n    <!-- ${note} -->\n    ${el('p', s)}\n</body>\n</html>`; shown = `${sec}\n${s}`; why = `The title goes on the tab, the comment is skipped, and the body shows the heading and the paragraph.`; }
                    return { q: HW.code(src), ans: HW.text(shown, [shown], { exact: true, lines: shown.split('\n').length }), sol: why };
                },
            },
            {
                id: 'fix-tag', name: 'Fix the broken HTML', level: 2,
                directions: 'Each snippet has one mistake. Rewrite it correctly.',
                gen(rng) {
                    const h = rng.pick(['h1', 'h2', 'h3']), text = rng.pick([...TITLES, ...SECTIONS]), s = rng.pick(SENTENCES), w = rng.pick(WORDS), note = rng.pick(NOTES);
                    const inl = rng.pick(['strong', 'em']);
                    const kind = rng.int(0, 6);
                    let broken, fixed, why;
                    switch (kind) {
                        case 0: broken = `<p>${s}<p>`; fixed = `<p>${s}</p>`; why = 'The closing tag needs its slash, or the paragraph never ends.'; break;
                        case 1: broken = `<${h}>${text}</${rng.pick(HEADS.filter(x => x !== h))}>`; fixed = `<${h}>${text}</${h}>`; why = 'The closing tag must have the same name as the opening tag.'; break;
                        case 2: broken = `<p>Look, <${inl}>${w}</p></${inl}>`; fixed = `<p>Look, <${inl}>${w}</${inl}></p>`; why = `${HW.c(inl)} opened last, so it must close first — before ${HW.c('</p>')}.`; break;
                        case 3: broken = `<b><i>${w}</b></i>`; fixed = `<b><i>${w}</i></b>`; why = `Whatever opens last must close first: ${HW.c('</i>')} before ${HW.c('</b>')}.`; break;
                        case 4: broken = `</${h}>${text}</${h}>`; fixed = `<${h}>${text}</${h}>`; why = 'The opening tag has no slash; only the closing tag does.'; break;
                        case 5: broken = `<!-- ${note} ->\n<p>${s}</p>`; fixed = `<!-- ${note} -->\n<p>${s}</p>`; why = 'A comment ends with two dashes and a >: -->.'; break;
                        default: broken = `<${h}>${text}<${h}>\n<p>${s}</p>`; fixed = `<${h}>${text}</${h}>\n<p>${s}</p>`; why = `Without the slash, the second ${HW.c(`<${h}>`)} is read as another opening tag and the heading never ends.`; break;
                    }
                    return { q: HW.code(broken), topic: 'fix:' + kind, ans: HW.rewrite(fixed, [fixed], { lines: fixed.includes('\n') ? 3 : 2 }), sol: why };
                },
            },
            {
                id: 'skeleton', name: 'The skeleton', level: 2,
                directions: 'Every page shares the same skeleton. Answer the question about it.',
                gen(rng) {
                    const title = rng.pick(TITLES), heading = rng.pick(SECTIONS.concat(TITLES).filter(x => x !== title)), s = rng.pick(SENTENCES);
                    const kind = rng.int(0, 6);
                    if (kind === 0) {
                        const order = rng.pick([['!DOCTYPE html', 'html', 'head', 'body'], ['html', 'head', 'title', 'body'], ['html', 'head', 'body', 'h1']]);
                        const shuffled = rng.shuffle(order);
                        return { q: `Put these in the order they first appear in a page, top to bottom: ${shuffled.map(x => HW.c(x)).join(', ')}.`, topic: 'order', ans: HW.seq(order.map(x => x.replace('!DOCTYPE html', 'doctype'))), sol: 'Doctype first, then html wraps everything; head (with title) comes before body (with the headings).' };
                    }
                    if (kind === 1) {
                        const src = skeleton(title, el('h1', heading));
                        const tab = rng.bool();
                        return { q: `${HW.code(src)}What text appears ${tab ? 'on the browser tab' : 'on the page itself'}?`, topic: 'tab-page', ans: HW.text(tab ? title : heading, [tab ? title : heading], { exact: true, lines: 1 }), sol: tab ? 'The title in the head is the name on the browser tab.' : 'Only the body is shown on the page; the title goes on the tab.' };
                    }
                    if (kind === 2) {
                        const [tag, parent] = rng.pick([['title', 'head'], ['h1', 'body'], ['p', 'body'], ['head', 'html'], ['body', 'html']]);
                        const src = skeleton(title, `${el('h1', heading)}\n    ${el('p', s)}`);
                        return { q: `${HW.code(src)}Which tag is ${HW.c(`<${tag}>`)} directly inside?`, topic: 'inside:' + tag, ans: HW.text(parent), sol: `${tag} sits inside ${parent}${parent === 'html' ? ' — html wraps the whole page' : parent === 'head' ? ' — the head holds facts about the page' : ' — the body holds what you can see'}.` };
                    }
                    if (kind === 3) {
                        return { q: 'Which line must come first, before everything else, in a modern web page?', topic: 'doctype', ans: HW.mc(rng, HW.c('<!DOCTYPE html>'), [HW.c('<html>'), HW.c('<head>'), HW.c('<title>'), HW.c('<body>')], { inline: true }), sol: 'The doctype says “this is a modern web page” and is always said first.' };
                    }
                    if (kind === 4) {
                        const [tag, where] = rng.pick([['title', 'head'], ['h1', 'body'], ['p', 'body'], ['h2', 'body'], ['strong', 'body']]);
                        return { q: `Does ${HW.c(`<${tag}>`)} belong in the ${HW.c('<head>')} or the ${HW.c('<body>')}?`, topic: 'where:' + tag, ans: HW.choice2(HW.c(`<${where}>`), [HW.c('<head>'), HW.c('<body>')]), sol: where === 'head' ? 'The title is a fact about the page, so it goes in the head.' : `${tag} is something you can see, so it goes in the body.` };
                    }
                    if (kind === 5) {
                        const missing = rng.pick(['head', 'body', 'html', 'title']);
                        const src = skeleton(title, el('h1', heading)).split('\n').filter(l => !l.includes(`<${missing}>`) && !l.includes(`</${missing}>`)).join('\n');
                        return { q: `${HW.code(src)}Which tag is missing from this skeleton?`, topic: 'missing:' + missing, ans: HW.text(missing), sol: `A complete skeleton has doctype, html, head (with title) and body; ${missing} is not there.` };
                    }
                    const n = rng.int(2, 4);
                    const kinds = ['html', 'head', 'body', 'title', 'h1', 'p'];
                    const right = rng.pick([['html', 'head and body'], ['head', 'title'], ['body', 'the headings and paragraphs']]);
                    return { q: `Which tag holds ${right[1]}?`, topic: 'holds:' + right[0], ans: HW.mc(rng, HW.c(`<${right[0]}>`), rng.sample(kinds.filter(k => k !== right[0]), n).map(k => HW.c(`<${k}>`)), { inline: true }), sol: right[0] === 'html' ? 'Everything lives inside html.' : right[0] === 'head' ? 'The title is a fact about the page, so it lives in the head.' : 'Everything you can see lives in the body.' };
                },
            },
            {
                id: 'nesting', name: 'Nested the right way?', level: 2,
                directions: 'Tags nest like Russian dolls: whatever opens last must close first. Is the nesting correct or wrong?',
                gen(rng) {
                    const outer = rng.pick(['p', 'h1', 'h2', 'h3']), inner = rng.pick(['strong', 'em', 'b', 'i', 'mark']), w = rng.pick(WORDS), lead = rng.pick(['Look,', 'Note:', 'Remember,', 'Today', 'Yes,']);
                    const kind = rng.int(0, 3);
                    let src, ok, why;
                    if (kind === 0) { src = `<${outer}>${lead} <${inner}>${w}</${inner}></${outer}>`; ok = true; why = `${inner} opened last and closes first, then ${outer} closes. Correct.`; }
                    else if (kind === 1) { src = `<${outer}>${lead} <${inner}>${w}</${outer}></${inner}>`; ok = false; why = `${HW.c(inner)} opened last, so ${HW.c(`</${inner}>`)} must come before ${HW.c(`</${outer}>`)}.`; }
                    else if (kind === 2) { const [a, b] = rng.sample(['b', 'i', 'strong', 'em'], 2); src = `<${a}><${b}>${w}</${a}></${b}>`; ok = false; why = `${HW.c(b)} opened last, so ${HW.c(`</${b}>`)} must come first.`; }
                    else { const [a, b] = rng.sample(['b', 'i', 'strong', 'em'], 2); src = `<${a}><${b}>${w}</${b}></${a}>`; ok = true; why = `${b} opened last and closes first. Correct.`; }
                    return { q: HW.c(src), ans: HW.choice2(ok ? 'Correct' : 'Wrong', ['Correct', 'Wrong']), sol: why };
                },
            },
            {
                id: 'count', name: 'Count what the page shows', level: 2,
                directions: 'Count carefully — anything inside a comment is never shown.',
                gen(rng) {
                    const lines = [];
                    let ps = 0, hs = 0;
                    const n = rng.int(4, 6);
                    const used = new Set();
                    for (let i = 0; i < n; i++) {
                        const r = rng.next();
                        if (r < 0.4) { const s = rng.pick(SENTENCES.filter(x => !used.has(x))); used.add(s); lines.push(el('p', s)); ps++; }
                        else if (r < 0.7) { const t = rng.pick([...TITLES, ...SECTIONS].filter(x => !used.has(x))); used.add(t); lines.push(el(rng.pick(['h1', 'h2', 'h3']), t)); hs++; }
                        else if (r < 0.85) { const s = rng.pick(SENTENCES.filter(x => !used.has(x))); used.add(s); lines.push(`<!-- ${el('p', s)} -->`); }
                        else { const t = rng.pick([...TITLES, ...SECTIONS].filter(x => !used.has(x))); used.add(t); lines.push(`<!-- ${el('h2', t)} -->`); }
                    }
                    if (!lines.some(l => l.startsWith('<!--'))) { const s = rng.pick(SENTENCES.filter(x => !used.has(x))); lines.splice(rng.int(0, lines.length), 0, `<!-- ${el('p', s)} -->`); }
                    const askP = rng.bool();
                    const ans = askP ? ps : hs;
                    return { q: `${HW.code(lines.join('\n'))}How many ${askP ? 'paragraphs' : 'headings'} does the browser show?`, ans: HW.text(String(ans)), sol: `${ans} — anything inside a comment is skipped by the browser, so commented-out ${askP ? 'paragraphs' : 'headings'} do not count.` };
                },
            },
            {
                id: 'syntax', name: 'Which one is written correctly?', level: 2,
                directions: 'Choose the one that is written correctly.',
                gen(rng) {
                    const t = rng.pick(['h1', 'h2', 'h3', 'p', 'strong', 'em', 'title', 'body']), note = rng.pick(NOTES), s = rng.pick(SENTENCES);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: 'Which of these is a comment the browser skips?', topic: 'syn:comment', ans: HW.mc(rng, HW.c(`<!-- ${note} -->`), [HW.c(`// ${note}`), HW.c(`# ${note}`), HW.c(`<comment>${note}</comment>`)]), sol: `HTML comments go between ${HW.c('<!--')} and ${HW.c('-->')}.` };
                    if (kind === 1) return { q: `Which closing tag is correct for ${HW.c(`<${t}>`)}?`, topic: 'syn:close:' + t, ans: HW.mc(rng, HW.c(`</${t}>`), [HW.c(`<${t}/>`), HW.c(`<\\${t}>`), HW.c(`<${t}>`), HW.c(`<end ${t}>`)], { inline: true }), sol: 'A closing tag is the same name with a slash right after the <.' };
                    if (kind === 2) return { q: 'Which of these is a complete, correct element?', topic: 'syn:element', ans: HW.mc(rng, HW.c(`<p>${s}</p>`), [HW.c(`<p>${s}<p>`), HW.c(`<p>${s}</p`), HW.c(`</p>${s}<p>`)]), sol: 'Opening tag, content, closing tag with a slash — in that order.' };
                    return { q: `Which opening tag is written correctly for ${HW.an(t)} ${HW.c(t)} element?`, topic: 'syn:open:' + t, ans: HW.mc(rng, HW.c(`<${t}>`), [HW.c(`<${t}/>`), HW.c(`</${t}>`), HW.c(`(${t})`), HW.c(`<${t}`)], { inline: true }), sol: 'An opening tag is the name between < and >, with no slash.' };
                },
            },
            {
                id: 'spot-error', name: 'What is wrong?', level: 3,
                directions: 'Each snippet has exactly one mistake. What is it?',
                gen(rng) {
                    const h = rng.pick(['h1', 'h2', 'h3']), text = rng.pick([...TITLES, ...SECTIONS]), s = rng.pick(SENTENCES), w = rng.pick(WORDS), note = rng.pick(NOTES), title = rng.pick(TITLES), inl = rng.pick(['strong', 'em']);
                    const ALL = ['A closing tag is missing its slash', 'Two tags are nested the wrong way round', 'The opening and closing tag names do not match', 'The title is in the body instead of the head', 'The comment is never closed with -->', 'The doctype is not the first line'];
                    const kind = rng.int(0, 5);
                    let src;
                    switch (kind) {
                        case 0: src = `<${h}>${text}</${h}>\n<p>${s}<p>`; break;
                        case 1: src = `<${h}>${text}</${h}>\n<p>Look, <${inl}>${w}</p></${inl}>`; break;
                        case 2: src = `<${h}>${text}</${rng.pick(HEADS.filter(x => x !== h))}>\n<p>${s}</p>`; break;
                        case 3: src = `<!DOCTYPE html>\n<html>\n<head>\n</head>\n<body>\n    <title>${title}</title>\n    <${h}>${text}</${h}>\n</body>\n</html>`; break;
                        case 4: src = `<${h}>${text}</${h}>\n<!-- ${note}\n<p>${s}</p>`; break;
                        default: src = `<html>\n<!DOCTYPE html>\n<head>\n    <title>${title}</title>\n</head>\n<body>\n    <${h}>${text}</${h}>\n</body>\n</html>`; break;
                    }
                    const why = [`The second ${HW.c('<p>')} should be ${HW.c('</p>')}; without the slash the paragraph never ends.`, `${HW.c(inl)} opened last, so it must close first — before ${HW.c('</p>')}.`, `${HW.cap(HW.an(h))} ${HW.c(h)} must be closed by ${HW.c(`</${h}>`)}.`, 'title is a fact about the page, so it belongs in the head.', `A comment must end with ${HW.c('-->')}, or everything after it is swallowed.`, `${HW.c('<!DOCTYPE html>')} must be the very first line, before ${HW.c('<html>')}.`][kind];
                    return { q: HW.code(src), topic: 'err:' + kind, ans: HW.mc(rng, ALL[kind], rng.sample(ALL.filter((x, i) => i !== kind), 3)), sol: why };
                },
            },
            {
                id: 'write', name: 'Write the HTML', level: 3,
                directions: 'Write the HTML in the box. Close every tag.',
                gen(rng) {
                    const title = rng.pick(TITLES), sec = rng.pick(SECTIONS), s = rng.pick(SENTENCES), note = rng.pick(NOTES), w = rng.pick(WORDS);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `Write a heading that says <b>${title}</b> and a paragraph underneath saying <b>${s}</b>`, topic: 'w:' + kind, ans: HW.open(HW.code(`<h1>${title}</h1>\n<p>${s}</p>`), ['An h1 (or other heading) with the right words', 'A p with the sentence', 'Every tag closed with a slash'], { grid: true, lines: 3 }) };
                    if (kind === 1) return { q: `Write a complete page — doctype and all — whose title is <b>${title}</b> and whose body holds one h1 saying <b>${sec}</b>.`, topic: 'w:' + kind, ans: HW.open(HW.code(skeleton(title, el('h1', sec))), ['<!DOCTYPE html> first', 'html wrapping head and body', 'title inside head, h1 inside body', 'Every tag closed'], { grid: true, lines: 9 }) };
                    if (kind === 2) return { q: `Write an h2 saying <b>${sec}</b>, then a comment saying <i>${note}</i> that nobody will see on the page, then a paragraph saying <b>${s}</b>`, topic: 'w:' + kind, ans: HW.open(HW.code(`<h2>${sec}</h2>\n<!-- ${note} -->\n<p>${s}</p>`), ['h2 with the right words', 'A comment between <!-- and -->', 'A closed paragraph'], { grid: true, lines: 3 }) };
                    return { q: `Write an h1 saying <b>${title}</b> and a paragraph in which only the words <b>${w}</b> are wrapped in <code>&lt;strong&gt;</code> — inside the paragraph, not around it.`, topic: 'w:' + kind, ans: HW.open(HW.code(`<h1>${title}</h1>\n<p>Look, <strong>${w}</strong> and the rest is not.</p>`), ['h1 with the title', 'strong opened and closed inside the p', 'strong closes before p closes'], { grid: true, lines: 3 }) };
                },
            },
        ],
        assignment: [['tag-parts', 4], ['which-tag', 5], ['heading-size', 3], ['tf', 3], ['browser-shows', 4], ['fix-tag', 5], ['skeleton', 5], ['nesting', 4], ['count', 3], ['syntax', 4], ['spot-error', 6], ['write', 4]],
    });
})();
