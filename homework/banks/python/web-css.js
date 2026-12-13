/* Homework: Colour & Style — python/web-css.html
   selector { property: value; }, <style> in the head, classes with a dot, colours (name / #hex / rgb),
   background, border, padding, margin, div and span. */
(function () {
    'use strict';

    const NAMES = ['crimson', 'tomato', 'seagreen', 'darkorange', 'gold', 'navy', 'teal', 'orchid', 'salmon', 'olive', 'skyblue', 'maroon'];
    const HEXES = ['#1a5490', '#2c6e49', '#eef6fb', '#c0392b', '#f4a261', '#264653', '#8e44ad', '#fdf6e3', '#333333', '#4a90d9'];
    const RGBS = ['rgb(46, 139, 87)', 'rgb(255, 99, 71)', 'rgb(26, 84, 144)', 'rgb(220, 20, 60)', 'rgb(0, 128, 128)', 'rgb(255, 215, 0)'];
    const PURE = [['#ff0000', 'rgb(255, 0, 0)', 'red', 'full red, no green, no blue'], ['#00ff00', 'rgb(0, 255, 0)', 'green', 'no red, full green, no blue'], ['#0000ff', 'rgb(0, 0, 255)', 'blue', 'no red, no green, full blue'], ['#000000', 'rgb(0, 0, 0)', 'black', 'no red, green or blue at all — no light is black'], ['#ffffff', 'rgb(255, 255, 255)', 'white', 'full red, green and blue — all the light together is white'], ['#ffff00', 'rgb(255, 255, 0)', 'yellow', 'full red and full green with no blue, which mix to yellow']];
    const TAG_SEL = ['h1', 'h2', 'p', 'body', 'div', 'span', 'li'];
    const CLASSES = ['warning', 'calm', 'card', 'box', 'shout', 'secret', 'good', 'bad', 'note', 'block'];
    const SIZES = ['12px', '14px', '18px', '20px', '24px', '28px', '32px', '40px'];
    const PX = [4, 6, 8, 10, 12, 14, 16, 18, 20, 24];
    const STYLES = ['solid', 'dashed', 'dotted'];
    const TEXTS = ['Dragon loose in the building', 'Dragon has been given a biscuit', 'An ordinary paragraph', 'Styled at last', 'Bright Ideas', 'This went well', 'This did not', 'Nicely boxed', 'The password is swordfish', 'Everything in here is grouped'];

    const PROPS = [
        ['color', ['the colour of the text', 'what colour the words are'], 'color sets the colour of the text itself.'],
        ['background', ['the colour behind an element', 'the colour filling the box behind the words'], 'background is the colour behind the element.'],
        ['font-size', ['how big the text is', 'the size of the letters'], 'font-size sets how big the text is, for example 18px.'],
        ['padding', ['breathing room inside the border', 'space between the words and their own border', 'space INSIDE the border'], 'padding is space inside the border, around the content.'],
        ['margin', ['space outside the border, pushing other things away', 'the gap that stops two boxes touching', 'space OUTSIDE the border'], 'margin is space outside the border that pushes other elements away.'],
        ['border', ['the line drawn around the edge of the box', 'the frame around an element: thickness, style, colour'], 'border draws a line around the box — thickness, style, colour.'],
        ['border-radius', ['how rounded the corners of a box are', 'how round the corners of the box are'], 'border-radius rounds off the corners.'],
        ['font-weight', ['how bold the text is', 'how heavy or bold the letters are'], 'font-weight: bold makes the text bold.'],
    ];
    const PROP_T = [d => `Which CSS property controls ${d}?`, d => `You want to change ${d}. Which property do you write?`, d => `Name the property for ${d}.`];
    const VALUE_FOR = { color: () => NAMES, background: () => [...NAMES, ...HEXES], 'font-size': () => SIZES, padding: () => PX.map(n => n + 'px'), margin: () => PX.map(n => n + 'px'), border: () => STYLES.map(s => `2px ${s} #333`), 'border-radius': () => ['6px', '8px', '10px', '12px'], 'font-weight': () => ['bold'] };

    const PAD_MARGIN = [
        ['The words are squashed right up against their own border.', 'padding'], ['Two boxes are touching each other and need a gap between them.', 'margin'],
        ['The text in a card needs breathing room before the border line.', 'padding'], ['A box should push the paragraph below it further away.', 'margin'],
        ['Inside the border, there is no space around the heading.', 'padding'], ['Outside the border, the card should keep its distance from the edge of the page.', 'margin'],
        ['The highlighted word touches the edges of its yellow background.', 'padding'], ['Two cards sit side by side with no gap at all.', 'margin'],
        ['The border hugs the words too tightly.', 'padding'], ['Everything else on the page should stay away from this box.', 'margin'],
    ];
    const DIV_SPAN = [
        ['a group of paragraphs you want to style all at once', 'div'], ['just two words in the middle of a sentence', 'span'], ['a card holding a heading and a paragraph', 'div'],
        ['one word in a paragraph that should be red', 'span'], ['a block that sits on its own lines and holds other elements', 'div'], ['a highlight on a password inside a sentence', 'span'],
        ['a section of the page you want to give a background', 'div'], ['a name inside a paragraph that should be bold', 'span'], ['a box around a whole list and its heading', 'div'], ['a few letters inside a heading in a different colour', 'span'],
        ['a price inside a sentence that should stand out in red', 'span'], ['a whole profile card: picture, name and paragraph together', 'div'], ['one date in the middle of a line of text', 'span'], ['three paragraphs that should move together as one block', 'div'],
    ];
    const TF = [
        ['CSS stands for Cascading Style Sheets.', true, 'That is the name — the sheets of rules that style a page.'],
        ['HTML says what something is; CSS says how it should look.', true, 'HTML labels; CSS styles.'],
        ['Your CSS rules go inside a <code>&lt;style&gt;</code> tag in the <code>&lt;head&gt;</code>.', true, 'Rules live in a style block up in the head.'],
        ['Writing <code>p { color: green; }</code> once turns every paragraph green.', true, 'One rule, every match — that is the point of CSS.'],
        ['In CSS a class selector starts with a dot.', true, 'The dot says “this is a class name, not a tag name”.'],
        ['In the HTML you write <code>class=".warning"</code>, with the dot.', false, 'The dot goes only in the CSS; in HTML it is class="warning".'],
        ['A class can be used on as many elements as you like.', true, 'Name a kind of thing once, then apply it wherever it belongs.'],
        ['padding is space outside the border.', false, 'padding is inside the border; margin is outside.'],
        ['margin is space outside the border that pushes other things away.', true, 'margin keeps other boxes at a distance.'],
        ['Every element is a rectangle, whether it looks like one or not.', true, 'That is why background, border, padding and margin work on everything.'],
        ['<code>div</code> and <code>span</code> have a meaning of their own, like <code>h1</code> does.', false, 'They are containers with no opinions — handy for grouping and styling.'],
        ['<code>span</code> sits inline, inside a sentence.', true, 'div is a block on its own lines; span is inline.'],
        ['A hex colour starts with # and gives red, green and blue in that order.', true, '#1a5490 means 1a red, 54 green, 90 blue.'],
        ['<code>rgb()</code> takes three numbers from 0 to 255.', true, 'Red, green and blue, each 0 to 255.'],
        ['About 140 colour names, like tomato and seagreen, work in CSS.', true, 'Names are the easiest way to start.'],
        ['A CSS rule is written <code>selector { property: value; }</code>.', true, 'Selector, then braces, then property: value.'],
        ['In <code>border: 3px solid crimson</code>, the order is thickness, style, colour.', true, 'Thickness, style, colour — in that order.'],
        ['<code>h1 { color: red; }</code> only colours the first h1 on the page.', false, 'A tag selector styles every matching element.'],
        ['A rule with the selector <code>.card</code> styles elements with <code>class="card"</code>.', true, 'The dot in CSS matches the class attribute in HTML.'],
        ['If two boxes touch, you need more padding.', false, 'Boxes touching is a margin problem; padding is for text squashed against its own border.'],
        ['The browser’s own default style is black text and blue links.', true, 'CSS is how you override that.'],
        ['In a rule, the property and value are separated by a colon.', true, 'color: crimson; — colon between, semicolon after.'],
    ];

    const rule = (sel, pairs) => `${sel} {\n${pairs.map(([p, v]) => `    ${p}: ${v};`).join('\n')}\n}`;
    const el = (tag, cls, text) => cls ? `<${tag} class="${cls}">${text}</${tag}>` : `<${tag}>${text}</${tag}>`;

    HW.register({
        id: 'python/web-css',
        subject: 'Web', icon: '🎨', title: 'Colour & Style',
        page: 'python/web-css.html',
        color: '#c0392b',
        reminder: 'A rule is selector { property: value; }. A tag selector (p) styles every one; a class (.name) styles the ones you choose. padding is inside the border, margin is outside it.',
        practice: [
            {
                id: 'rule-parts', name: 'Selector, property, value', level: 1,
                directions: 'Read the rule. Write the part asked for.',
                gen(rng) {
                    const sel = rng.bool() ? rng.pick(TAG_SEL) : '.' + rng.pick(CLASSES);
                    const prop = rng.pick(PROPS)[0];
                    const val = rng.pick(VALUE_FOR[prop]());
                    const part = rng.pick(['selector', 'property', 'value']);
                    const ans = part === 'selector' ? sel : part === 'property' ? prop : val;
                    const why = { selector: `The selector (${sel}) says which elements the rule is for${sel.startsWith('.') ? ' — the dot means a class' : ''}.`, property: `The property (${prop}) says what about them is being set.`, value: `The value (${val}) says how it should be.` }[part];
                    return { q: `${HW.code(rule(sel, [[prop, val]]))}What is the ${part}?`, topic: 'part:' + part, ans: HW.text(ans, [ans, ans.replace(/^\./, '')], { exact: true, lines: 1 }), sol: why };
                },
            },
            {
                id: 'which-property', name: 'Which property?', level: 1,
                directions: 'Write the CSS property (for example <code>font-size</code>).',
                gen(rng) {
                    const [prop, descs, why] = rng.pick(PROPS);
                    return { q: rng.pick(PROP_T)(rng.pick(descs)), topic: 'prop:' + prop, ans: HW.text(prop, [prop, prop.replace('-', ' '), prop.replace('-', '')]), sol: why };
                },
            },
            {
                id: 'colours', name: 'Three ways to name a colour', level: 1,
                directions: 'Colours can be names, #hex codes, or rgb(). Answer the question.',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const which = rng.int(0, 2);
                        const v = [rng.pick(NAMES), rng.pick(HEXES), rng.pick(RGBS)][which];
                        return { q: `${HW.c(v)} is a colour written as …`, topic: 'ck:' + which, ans: HW.mc(rng, ['a name', 'a hex code', 'rgb()'][which], ['a name', 'a hex code', 'rgb()'], { keepOrder: true, inline: true }), sol: ['About 140 colour names exist, and this is one of them.', 'A hex code is # followed by red, green and blue.', 'rgb() gives three numbers from 0 to 255.'][which] };
                    }
                    if (kind === 1) {
                        const [hex, rgb, name, desc] = rng.pick(PURE);
                        const code = rng.bool() ? hex : rgb;
                        return { q: `Which colour is ${HW.c(code)}?`, topic: 'pure:' + name, ans: HW.mc(rng, name, rng.sample(PURE.map(p => p[2]).filter(n => n !== name), 3), { inline: true }), sol: `Red, green, blue in order: ${desc} — so ${name}.` };
                    }
                    if (kind === 2) {
                        const hex = rng.pick(HEXES.filter(h => h !== '#333333'));
                        const which = rng.int(0, 2);
                        const pair = hex.slice(1 + which * 2, 3 + which * 2);
                        return { q: `In ${HW.c(hex)}, which two characters give the amount of ${['red', 'green', 'blue'][which]}?`, topic: 'hexpair', ans: HW.text(pair, [pair], { exact: true, lines: 1 }), sol: `After the # come red, green, blue — two characters each: ${hex.slice(1, 3)} red, ${hex.slice(3, 5)} green, ${hex.slice(5, 7)} blue.` };
                    }
                    const [hex, rgb, name] = rng.pick(PURE);
                    const useHex = rng.bool();
                    const correct = useHex ? hex : rgb;
                    const wrong = PURE.filter(p => p[2] !== name).map(p => useHex ? p[0] : p[1]);
                    return { q: `Which ${useHex ? 'hex code' : 'rgb() value'} is pure ${name}?`, topic: 'pure:' + name, ans: HW.mc(rng, HW.c(correct), rng.sample(wrong, 3).map(HW.c), { inline: true }), sol: `${name} is ${correct}: ${useHex ? 'ff is the most and 00 is none' : '255 is the most and 0 is none'} of each of red, green and blue.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    const r = rng.next();
                    if (r < 0.2) {
                        const cls = rng.pick(CLASSES), tag = rng.pick(['p', 'h2', 'div']);
                        const dot = rng.bool();
                        return { q: `The rule ${HW.c(`${dot ? '.' : ''}${cls} { color: crimson; }`)} styles ${HW.c(`<${tag} class="${cls}">`)}.`, topic: 'tfcls:' + cls, ans: HW.tf(dot), sol: dot ? 'The dot means a class, so it matches class="' + cls + '" on any tag.' : `Without the dot, CSS looks for a tag called ${HW.c(`<${cls}>`)}, which does not exist — the rule needs ${HW.c('.' + cls)}.` };
                    }
                    if (r < 0.35) {
                        const n = rng.pick(PX), inside = rng.bool(), prop = rng.bool() ? 'padding' : 'margin';
                        return { q: `${HW.c(`${prop}: ${n}px;`)} puts ${n} pixels of space ${inside ? 'inside' : 'outside'} the border.`, topic: 'tfpm', ans: HW.tf((prop === 'padding') === inside), sol: 'padding is inside the border; margin is outside it.' };
                    }
                    const i = rng.int(0, TF.length - 1);
                    const [s, t, why] = TF[i];
                    return { q: s, topic: 'tf:' + i, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'selector-match', name: 'How many does the rule style?', level: 2,
                directions: 'A tag selector styles every element with that tag; a class selector styles every element with that class. How many elements does the rule change?',
                gen(rng) {
                    const cls = rng.pick(CLASSES), other = rng.pick(CLASSES.filter(c => c !== cls));
                    const texts = rng.shuffle(TEXTS);
                    const n = rng.int(4, 5);
                    const lines = [];
                    for (let i = 0; i < n; i++) {
                        const tag = rng.pick(['p', 'p', 'h2', 'div']);
                        const c = rng.bool(0.45) ? cls : rng.bool(0.4) ? other : '';
                        lines.push(el(tag, c, texts[i]));
                    }
                    const byClass = rng.bool();
                    const sel = byClass ? '.' + cls : rng.pick(['p', 'h2', 'div']);
                    const count = lines.filter(l => byClass ? l.includes(`class="${cls}"`) : l.startsWith(`<${sel}`)).length;
                    const prop = rng.pick(['color', 'background']), val = rng.pick(NAMES);
                    return { q: `${HW.code(`<style>\n    ${sel} { ${prop}: ${val}; }\n</style>\n\n${lines.join('\n')}`)}How many elements turn ${val}?`, ans: HW.text(String(count)), sol: byClass ? `${count}: the dot means a class, so only elements with class="${cls}" match — whatever their tag.` : `${count}: a tag selector matches every ${HW.c(`<${sel}>`)}, with or without a class.` };
                },
            },
            {
                id: 'class-syntax', name: 'Dot or no dot?', level: 2,
                directions: 'In CSS a class name has a dot in front; in HTML it does not. Choose the correct one.',
                gen(rng) {
                    const cls = rng.pick(CLASSES), tag = rng.pick(['p', 'h2', 'div', 'span']), text = rng.pick(TEXTS), val = rng.pick(NAMES);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `The HTML says ${HW.c(`<${tag} class="${cls}">`)}. Which CSS selector picks it?`, topic: 'cs:' + kind, ans: HW.mc(rng, HW.c('.' + cls), [HW.c(cls), HW.c('#' + cls), HW.c('class.' + cls), HW.c(`<${cls}>`)], { inline: true }), sol: 'The dot means “this is a class name, not a tag name”.' };
                    if (kind === 1) return { q: `The CSS has a rule for ${HW.c(`.${cls}`)}. Which HTML uses it?`, topic: 'cs:' + kind, ans: HW.mc(rng, HW.c(`<${tag} class="${cls}">${text}</${tag}>`), [HW.c(`<${tag} class=".${cls}">${text}</${tag}>`), HW.c(`<${cls}>${text}</${cls}>`), HW.c(`<${tag}.${cls}>${text}</${tag}>`)]), sol: 'In HTML you write class="name" with no dot; the dot is only for CSS.' };
                    if (kind === 2) return { q: `Which rule makes every ${HW.c(`<${tag}>`)} on the page ${val}, whether or not it has a class?`, topic: 'cs:' + kind, ans: HW.mc(rng, HW.c(`${tag} { color: ${val}; }`), [HW.c(`.${tag} { color: ${val}; }`), HW.c(`<${tag}> { color: ${val}; }`), HW.c(`${tag}: color ${val};`)]), sol: 'A tag selector is just the tag name, no dot and no angle brackets.' };
                    return { q: `Which rule is written correctly?`, topic: 'cs:' + kind, ans: HW.mc(rng, HW.c(`.${cls} { color: ${val}; }`), [HW.c(`.${cls} { color = ${val}; }`), HW.c(`.${cls} ( color: ${val}; )`), HW.c(`.${cls} { color ${val} }`)]), sol: 'Braces around the rule, a colon between property and value, a semicolon after.' };
                },
            },
            {
                id: 'padding-margin', name: 'Padding or margin?', level: 2,
                directions: 'padding is inside the border; margin is outside it. Choose or write the answer.',
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const [scene, ans] = rng.pick(PAD_MARGIN);
                        return { q: `${scene} Which property fixes it?`, topic: 'pm:' + scene.slice(0, 20), ans: HW.choice2(HW.c(ans), [HW.c('padding'), HW.c('margin')]), sol: ans === 'padding' ? 'Text squashed against its own border is a padding problem — space inside.' : 'Boxes too close to other things is a margin problem — space outside.' };
                    }
                    const cls = rng.pick(CLASSES), pad = rng.pick(PX), mar = rng.pick(PX.filter(x => x !== pad)), bw = rng.pick([1, 2, 3, 4]);
                    const inside = rng.bool();
                    const src = rule('.' + cls, rng.shuffle([['padding', pad + 'px'], ['margin', mar + 'px'], ['border', `${bw}px solid #333`]]));
                    return { q: `${HW.code(src)}How much space is there ${inside ? 'inside the border, between the border and the words' : 'outside the border, pushing other elements away'}?`, topic: 'pmnum', ans: HW.text(`${inside ? pad : mar}px`, [`${inside ? pad : mar}px`, String(inside ? pad : mar), `${inside ? pad : mar} px`, `${inside ? pad : mar} pixels`]), sol: inside ? `padding is the space inside the border: ${pad}px.` : `margin is the space outside the border: ${mar}px.` };
                },
            },
            {
                id: 'border', name: 'Read the border', level: 2,
                directions: '<code>border</code> takes thickness, style and colour, in that order. Read the rule and answer.',
                gen(rng) {
                    const sel = rng.bool() ? '.' + rng.pick(CLASSES) : rng.pick(['div', 'p', 'h2']);
                    const w = rng.pick([1, 2, 3, 4, 5, 6]), st = rng.pick(STYLES), col = rng.pick([...NAMES, ...HEXES.filter(h => h !== '#eef6fb' && h !== '#fdf6e3')]);
                    const which = rng.int(0, 2);
                    const q = [`How thick is the border?`, `What style is the border line (solid, dashed or dotted)?`, `What colour is the border?`][which];
                    const ans = [`${w}px`, st, col][which];
                    return { q: `${HW.code(rule(sel, [['border', `${w}px ${st} ${col}`], ['padding', rng.pick(PX) + 'px']]))}${q}`, topic: 'border:' + which, ans: HW.text(ans, which === 0 ? [ans, String(w), `${w} px`, `${w} pixels`] : [ans]), sol: `border is thickness, style, colour: ${w}px ${st} ${col}.` };
                },
            },
            {
                id: 'div-span', name: 'div or span?', level: 2,
                directions: '<code>div</code> is a block on its own lines; <code>span</code> is inline, inside a sentence. Which container would you use?',
                gen(rng) {
                    const [scene, ans] = rng.pick(DIV_SPAN);
                    const q = rng.pick([`You need a container for ${scene}.`, `Which tag would you wrap around ${scene}?`, `To style ${scene}, which container do you use?`]);
                    return { q, topic: 'ds:' + scene.slice(0, 20), ans: HW.choice2(HW.c(ans), [HW.c('div'), HW.c('span')]), sol: ans === 'div' ? 'A div is a block that groups whole elements on its own lines.' : 'A span is inline — it wraps a few words inside a sentence.' };
                },
            },
            {
                id: 'fix-css', name: 'Fix the broken CSS', level: 2,
                directions: 'Each rule has one mistake. Rewrite it correctly.',
                gen(rng) {
                    const cls = rng.pick(CLASSES), tag = rng.pick(['h1', 'p', 'h2']), val = rng.pick(NAMES), size = rng.pick(SIZES), pad = rng.pick(PX);
                    const kind = rng.int(0, 6);
                    let broken, fixed, why;
                    switch (kind) {
                        case 0: broken = `${tag} { color = ${val}; }`; fixed = `${tag} { color: ${val}; }`; why = 'Property and value are separated by a colon, not an equals sign.'; break;
                        case 1: broken = `${cls} { color: ${val}; }\n\n<p class="${cls}">Hello</p>`; fixed = `.${cls} { color: ${val}; }\n\n<p class="${cls}">Hello</p>`; why = 'A class selector needs the dot in front, or CSS looks for a tag called ' + cls + '.'; break;
                        case 2: broken = `${tag} { colour: ${val}; }`; fixed = `${tag} { color: ${val}; }`; why = 'CSS spells it the American way: color.'; break;
                        case 3: broken = `${tag} { color: ${val} font-size: ${size}; }`; fixed = `${tag} { color: ${val}; font-size: ${size}; }`; why = 'Each property: value pair ends with a semicolon.'; break;
                        case 4: broken = `.${cls} ( background: ${val}; padding: ${pad}px; )`; fixed = `.${cls} { background: ${val}; padding: ${pad}px; }`; why = 'A rule uses curly braces { }, not round brackets.'; break;
                        case 5: broken = `.${cls} { color: ${val}; }\n\n<p class=".${cls}">Hello</p>`; fixed = `.${cls} { color: ${val}; }\n\n<p class="${cls}">Hello</p>`; why = 'The dot goes in the CSS only; in HTML it is class="' + cls + '".'; break;
                        default: broken = `${tag} { font size: ${size}; }`; fixed = `${tag} { font-size: ${size}; }`; why = 'The property is font-size, with a hyphen.'; break;
                    }
                    return { q: HW.code(broken), topic: 'fix:' + kind, ans: HW.rewrite(fixed, [fixed], { lines: fixed.includes('\n') ? 3 : 2 }), sol: why };
                },
            },
            {
                id: 'what-colour', name: 'What colour is it?', level: 3,
                directions: 'Read the style block and the HTML. What colour is the text asked about? (With no rule, the browser uses its default: black.)',
                gen(rng) {
                    const cls = rng.pick(CLASSES), c1 = rng.pick(NAMES), c2 = rng.pick(NAMES.filter(c => c !== c1));
                    const tagRuleFor = rng.pick(['p', 'h2']);
                    const texts = rng.shuffle(TEXTS);
                    // Elements: the tag-rule element (no class), a differently tagged element with the class, a plain div.
                    const otherTag = tagRuleFor === 'p' ? 'h2' : 'p';
                    const items = rng.shuffle([
                        { html: el(tagRuleFor, '', texts[0]), colour: c1, name: tagRuleFor === 'p' ? 'the paragraph with no class' : 'the heading with no class', why: `The ${tagRuleFor} rule styles every ${HW.c(`<${tagRuleFor}>`)}, so it is ${c1}.` },
                        { html: el(otherTag, cls, texts[1]), colour: c2, name: `the <code>${otherTag}</code> with <code>class="${cls}"</code>`, why: `.${cls} matches class="${cls}", so it is ${c2}.` },
                        { html: el('div', '', texts[2]), colour: 'black', name: 'the <code>div</code>', why: 'No rule matches the div, so it keeps the browser’s default: black.' },
                    ]);
                    const pick = rng.pick(items);
                    const style = rng.shuffle([`    ${tagRuleFor} { color: ${c1}; }`, `    .${cls} { color: ${c2}; }`]).join('\n');
                    return { q: `${HW.code(`<style>\n${style}\n</style>\n\n${items.map(i => i.html).join('\n')}`)}What colour is the text of ${pick.name}?`, topic: 'wc:' + pick.colour, ans: HW.text(pick.colour, pick.colour === 'black' ? ['black', 'default', 'the default', 'black the default', 'default black'] : [pick.colour]), sol: pick.why };
                },
            },
            {
                id: 'write', name: 'Write the CSS', level: 3,
                directions: 'Write the CSS (and HTML where asked) in the box.',
                gen(rng) {
                    const cls = rng.pick(CLASSES), c1 = rng.pick(NAMES), c2 = rng.pick(NAMES.filter(c => c !== c1)), hex = rng.pick(HEXES), size = rng.pick(SIZES), pad = rng.pick(PX), tag = rng.pick(['h1', 'h2', 'p']), text = rng.pick(TEXTS);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `Write a rule that makes every ${HW.c(tag)} ${c1} with a font size of ${size}.`, topic: 'w:' + kind, ans: HW.open(HW.code(rule(tag, [['color', c1], ['font-size', size]])), [`Selector ${tag}, no dot`, 'color and font-size each with a colon and a semicolon', 'Curly braces'], { grid: true, lines: 4 }) };
                    if (kind === 1) return { q: `Write a class called <b>${cls}</b> with ${c1} text on ${HW.an(c2)} ${c2} background and ${pad}px of padding — then one paragraph that uses it.`, topic: 'w:' + kind, ans: HW.open(HW.code(`${rule('.' + cls, [['color', c1], ['background', c2], ['padding', pad + 'px']])}\n\n<p class="${cls}">${text}</p>`), ['.' + cls + ' with the dot in the CSS', 'class="' + cls + '" with no dot in the HTML', 'color, background and padding'], { grid: true, lines: 7 }) };
                    if (kind === 2) { const bw = rng.pick([2, 3]); return { q: `Write a <b>.card</b> rule with a background of ${HW.c(hex)}, a ${bw}px solid border, ${pad}px padding and rounded corners.`, topic: 'w:' + kind, ans: HW.open(HW.code(rule('.card', [['background', hex], ['border', `${bw}px solid #1a5490`], ['padding', pad + 'px'], ['border-radius', '10px']])), ['background, border (thickness style colour), padding, border-radius', 'Every line ends with a semicolon'], { grid: true, lines: 6 }) }; }
                    return { q: `Write a paragraph saying <b>${text}</b> in which only the last word has ${HW.an(c1)} ${c1} background — use a <code>&lt;span&gt;</code> with a class, and write the CSS rule for it.`, topic: 'w:' + kind, ans: HW.open(HW.code(`<style>\n    .${cls} { background: ${c1}; }\n</style>\n<p>${text.split(' ').slice(0, -1).join(' ')} <span class="${cls}">${text.split(' ').slice(-1)[0]}</span></p>`), ['A span around only the last word', 'A class on the span, with the dot only in the CSS', 'background set in the rule'], { grid: true, lines: 5 }) };
                },
            },
        ],
        assignment: [['rule-parts', 5], ['which-property', 4], ['colours', 4], ['tf', 3], ['selector-match', 4], ['class-syntax', 4], ['padding-margin', 4], ['border', 3], ['div-span', 3], ['fix-css', 6], ['what-colour', 6], ['write', 4]],
    });
})();
