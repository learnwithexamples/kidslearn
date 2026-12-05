/* Language Arts Academy — the printable assignment: assignment.html?c=grammar&n=3&s=2
 * The PDFs in assignments/ are this page printed by tools/build-assignments.mjs. */
(function () {
    'use strict';

    const params = new URLSearchParams(location.search);
    const course = params.get('c') || 'grammar';
    const id = Number(params.get('n')) || 1;
    const set = Math.min(Math.max(Number(params.get('s')) || 1, 1), LA.ASSIGNMENT_SETS);
    const sheet = document.getElementById('la-sheet');

    function start() {
        const C = LA.course(course), info = LA.info(course, id);
        if (!C || !info) { sheet.textContent = 'That lesson does not exist.'; return; }
        document.title = `${C.title} ${id} Assignment ${set} - ${info.title} - Language Arts Academy`;
        document.getElementById('la-back').href = `lesson.html?c=${course}&n=${id}#assignment`;
        document.getElementById('la-pdf').href = LA.pdfFile(course, id, set);
        const s = document.createElement('script');
        s.src = LA.lessonFile(course, id);
        s.onload = () => render(LA.get(course, id), C, info);
        s.onerror = () => { sheet.textContent = 'This lesson is not available yet.'; };
        document.head.appendChild(s);
    }

    const lines = n => `<div class="la-lines">${'<div class="ln"></div>'.repeat(n)}</div>`;

    function itemHTML(it) {
        const a = it.ans;
        let resp = '';
        if (a.kind === 'mc') {
            const short = !a.inline && a.choices.length >= 4 && a.choices.every(c => LA.tidy(c).length <= 48);
            resp = `<ol class="opts${a.inline ? ' inline' : short ? ' grid' : ''}">${a.choices.map((c, i) => `<li><span class="L">${'ABCDEFGH'[i]}</span> ${c}</li>`).join('')}</ol>`;
        } else if (a.kind === 'open') {
            resp = (a.organizer || '') + lines(a.lines);
        } else if (a.wide || a.exact || a.lines > 1) {
            resp = lines(a.lines);
        } else {
            resp = '<span class="la-ansline"></span>';
        }
        const inlineShort = a.kind === 'text' && !a.wide && !a.exact && a.lines <= 1;
        return `<div class="la-p${inlineShort ? ' short' : ''}${a.kind === 'open' ? ' open' : ''}"><span class="n">${it.n}.</span><div class="body"><div class="q">${it.q}</div>${resp}</div></div>`;
    }

    function keyHTML(it) {
        const a = it.ans;
        const ans = a.kind === 'open' ? `<span class="sample">Sample: ${a.html}</span>` : `<span class="a">${a.html}</span>`;
        return `<div class="k"><span class="n">${it.n}.</span><div>${ans}${it.sol ? `<span class="s">${it.sol}</span>` : ''}</div></div>`;
    }

    function render(lesson, C, info) {
        if (!lesson) { sheet.textContent = 'This lesson could not be loaded.'; return; }
        document.documentElement.style.setProperty('--course', C.color);
        const blocks = LA.buildAssignment(lesson, set);
        const total = LA.countItems(blocks);
        let html = `
            <div class="la-sheet-head">
                <div class="series">Language Arts Academy · ${C.title} · Step ${id} · Assignment ${set} of ${LA.ASSIGNMENT_SETS}</div>
                <h1>${info.icon} ${info.title}</h1>
            </div>
            <div class="la-sheet-meta"><span>Name:</span><span class="narrow">Date:</span><span class="narrow">Score: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; / ${total}</span></div>
            ${lesson.reminder ? `<div class="la-reminder"><b>Remember:</b> ${lesson.reminder}</div>` : ''}
            <p class="la-sheet-note">${lesson.assignmentNote || 'Read each question carefully. Write neatly on the lines, and use complete sentences where you see long lines.'} The answer key is at the end.</p>`;
        let level = 0, lastSkill = null;
        for (const b of blocks) {
            if (b.level !== level) {
                level = b.level;
                html += `<h2 class="la-part">${LA.levelNames[level]}</h2>`;
                lastSkill = null;
            }
            const g = lesson.practice.find(x => x.id === b.skill);
            if (b.skill !== lastSkill && g && g.directions) html += `<div class="la-directions">${g.directions}</div>`;
            lastSkill = b.skill;
            if (b.passage) {
                html += `<div class="la-pblock"><div class="la-passage">${b.title ? `<h3>${b.title}</h3>` : ''}${b.passage}</div>
                    ${b.items.map(itemHTML).join('')}</div>`;
            } else html += itemHTML(b);
        }
        const all = blocks.flatMap(b => (b.passage ? b.items : [b]));
        html += `
            <div class="la-key-page">
                <h2>Answer Key — ${C.title} Step ${id}: ${info.title} (Assignment ${set})</h2>
                <div class="la-key-list">${all.map(keyHTML).join('')}</div>
            </div>`;
        sheet.innerHTML = html;
        document.body.dataset.ready = '1';
    }

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
})();
