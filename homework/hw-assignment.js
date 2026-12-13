/* KidsLearn Homework — the printable sheet: assignment.html?p=grammar/nouns&s=2
 * The PDFs in pdf/ are this page printed by tools/build.mjs. */
(function () {
    'use strict';

    const params = new URLSearchParams(location.search);
    const id = params.get('p') || '';
    const set = Math.min(Math.max(Number(params.get('s')) || 1, 1), HW.SETS);
    const sheet = document.getElementById('hw-sheet');

    function start() {
        if (!HW.validId(id)) { sheet.textContent = 'That homework does not exist.'; return; }
        const s = document.createElement('script');
        s.src = HW.bankFile(id);
        s.onload = () => render(HW.get(id));
        s.onerror = () => { sheet.textContent = 'This homework is not available yet.'; };
        document.head.appendChild(s);
    }

    const lines = n => `<div class="hw-lines">${'<div class="ln"></div>'.repeat(n)}</div>`;
    const box = n => `<div class="hw-codebox" style="height:${(0.3 * n).toFixed(2)}in"></div>`;

    function itemHTML(it) {
        const a = it.ans;
        let resp = '';
        if (a.kind === 'mc') {
            const short = !a.inline && a.choices.length >= 4 && a.choices.every(c => HW.tidy(c).length <= 48 && !/<pre/.test(c));
            resp = `<ol class="opts${a.inline ? ' inline' : short ? ' grid' : ''}">${a.choices.map((c, i) => `<li><span class="L">${'ABCDEFGH'[i]}</span> <span class="ch">${c}</span></li>`).join('')}</ol>`;
        } else if (a.kind === 'open') {
            resp = (a.organizer || '') + (a.grid ? box(a.lines) : lines(a.lines));
        } else if (a.wide || a.exact || a.lines > 1) {
            resp = lines(a.lines);
        } else {
            resp = '<span class="hw-ansline"></span>';
        }
        const inlineShort = a.kind === 'text' && !a.wide && !a.exact && a.lines <= 1 && !/<pre/.test(it.q);
        return `<div class="hw-p${inlineShort ? ' short' : ''}"><span class="n">${it.n}.</span><div class="body"><div class="q">${it.q}</div>${resp}</div></div>`;
    }

    function keyHTML(it) {
        const a = it.ans;
        const ans = a.kind === 'open' ? `<span class="sample">Sample: ${a.html}</span>` : `<span class="a">${a.html}</span>`;
        return `<div class="k"><span class="n">${it.n}.</span><div>${ans}${it.sol ? `<span class="s">${it.sol}</span>` : ''}</div></div>`;
    }

    function render(bank) {
        if (!bank) { sheet.textContent = 'This homework could not be loaded.'; return; }
        document.title = `${bank.title} - Homework ${set} - KidsLearn ${bank.subject}`;
        document.getElementById('hw-back').href = `../${bank.page}`;
        document.getElementById('hw-pdf').href = HW.pdfFile(id, set);
        if (bank.color) document.documentElement.style.setProperty('--hw', bank.color);
        const blocks = HW.build(bank, set);
        const total = HW.countItems(blocks);
        let html = `
            <div class="hw-sheet-head">
                <div class="series">KidsLearn · ${bank.subject} · Homework ${set} of ${HW.SETS}</div>
                <h1>${bank.icon ? bank.icon + ' ' : ''}${bank.title}</h1>
            </div>
            <div class="hw-sheet-meta"><span>Name:</span><span class="narrow">Date:</span><span class="narrow">Score: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; / ${total}</span></div>
            ${bank.reminder ? `<div class="hw-reminder"><b>Remember:</b> ${bank.reminder}</div>` : ''}
            <p class="hw-sheet-note">${bank.note || 'Read each question carefully and write neatly. Use complete sentences where you see long lines.'} The answer key is at the end.</p>`;
        let level = 0, lastSkill = null;
        for (const b of blocks) {
            if (b.level !== level) {
                level = b.level;
                html += `<h2 class="hw-part">${HW.levelNames[level]}</h2>`;
                lastSkill = null;
            }
            const g = bank.practice.find(x => x.id === b.skill);
            if (b.skill !== lastSkill && g && g.directions) html += `<div class="hw-directions">${g.directions}</div>`;
            lastSkill = b.skill;
            if (b.passage) {
                html += `<div class="hw-pblock"><div class="hw-passage">${b.title ? `<h3>${b.title}</h3>` : ''}${b.passage}</div>${b.items.map(itemHTML).join('')}</div>`;
            } else html += itemHTML(b);
        }
        const all = blocks.flatMap(b => (b.passage ? b.items : [b]));
        html += `
            <div class="hw-key-page">
                <h2>Answer Key — ${bank.title} (Homework ${set})</h2>
                <div class="hw-key-list">${all.map(keyHTML).join('')}</div>
            </div>`;
        sheet.innerHTML = html;
        document.body.dataset.ready = '1';
    }

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
})();
