/* Language Arts Academy — the lesson page: lesson.html?c=grammar&n=3
 * Add &debug=1 to lay every tab open and show samples of every practice
 * generator with its answer (handy when writing a lesson). */
(function () {
    'use strict';

    const params = new URLSearchParams(location.search);
    const course = params.get('c') || 'grammar';
    const id = Number(params.get('n')) || 1;
    const debug = params.has('debug');
    const $ = sel => document.querySelector(sel);
    const TABS = ['tutorial', 'examples', 'practice', 'assignment'];

    function fail(msg) {
        $('#la-subtitle').textContent = msg;
        $('#la-tabs').classList.add('la-hidden');
    }

    function start() {
        const C = LA.course(course), info = LA.info(course, id);
        if (!C || !info) return fail('That lesson does not exist.');
        document.documentElement.style.setProperty('--course', C.color);
        document.documentElement.style.setProperty('--course-soft', C.soft);
        document.title = `${C.title} Lesson ${id}: ${info.title} - Language Arts Academy - KidsLearn`;
        $('#la-title').textContent = `${info.icon} ${info.title}`;
        $('#la-kicker').textContent = `${C.icon} ${C.title} · Step ${id} of ${C.lessons.length} · Grades ${info.grade}`;
        $('#la-subtitle').textContent = info.blurb;
        $('#la-back').href = `course.html?c=${course}`;
        $('#la-back').textContent = `← Back to ${C.title}`;

        const prev = LA.info(course, id - 1), next = LA.info(course, id + 1);
        $('#la-nav').innerHTML =
            (prev ? `<a href="lesson.html?c=${course}&amp;n=${prev.id}">← Step ${prev.id}: ${prev.title}</a>` : '<span></span>') +
            (next ? `<a href="lesson.html?c=${course}&amp;n=${next.id}">Step ${next.id}: ${next.title} →</a>` : '<span></span>');

        const s = document.createElement('script');
        s.src = LA.lessonFile(course, id);
        s.onload = () => (LA.get(course, id) ? render(LA.get(course, id), info) : fail('This lesson could not be loaded.'));
        s.onerror = () => fail('This lesson is coming soon.');
        document.head.appendChild(s);
    }

    function render(lesson, info) {
        renderTutorial(lesson);
        renderExamples(lesson);
        renderAssignment(lesson, info);
        if (debug) renderDebug(lesson); else renderPractice(lesson);

        const tabs = document.querySelectorAll('.la-tab');
        const show = name => {
            tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
            TABS.forEach(k => $('#panel-' + k).classList.toggle('la-hidden', !debug && k !== name));
            if (name !== 'tutorial') LA.progress.set(course, id, { visited: true });
        };
        tabs.forEach(t => t.addEventListener('click', () => {
            show(t.dataset.tab);
            history.replaceState(null, '', '#' + t.dataset.tab);
        }));
        const want = location.hash.slice(1);
        show(TABS.includes(want) ? want : 'tutorial');
    }

    function wireGoto(el) {
        el.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => {
            document.querySelector(`.la-tab[data-tab="${b.dataset.goto}"]`).click();
            window.scrollTo({ top: $('#la-tabs').offsetTop - 10, behavior: 'smooth' });
        }));
    }

    // ── Tutorial ─────────────────────────────────────────────────────────
    function renderTutorial(lesson) {
        const el = $('#panel-tutorial');
        const goals = lesson.goals && lesson.goals.length
            ? `<section class="la-section la-goals"><h2>🎯 In this lesson you will…</h2><ul>${lesson.goals.map(g => `<li>${g}</li>`).join('')}</ul></section>` : '';
        el.innerHTML = goals + lesson.tutorial.map((sec, i) =>
            `<section class="la-section"><h2><span class="la-stepno">${i + 1}</span>${sec.h}</h2>${sec.html}</section>`).join('') +
            summaryHTML(lesson) +
            `<div class="la-actions"><button class="la-btn" data-goto="examples">Next: worked examples →</button></div>`;
        wireGoto(el);
    }

    function summaryHTML(lesson) {
        if (!lesson.summary || !lesson.summary.length) return '';
        return `<section class="la-section la-summary"><h2>🗺️ Remember</h2>
            <div class="la-map">${lesson.summary.map((t, i) => `
                <div class="la-map-row c${i % 4}">
                    <div class="la-map-topic">${t.topic}</div>
                    <ul class="la-map-points">${t.points.map(p => `<li>${p}</li>`).join('')}</ul>
                </div>`).join('')}
            </div></section>`;
    }

    // ── Examples ─────────────────────────────────────────────────────────
    function renderExamples(lesson) {
        const el = $('#panel-examples');
        el.innerHTML = lesson.examples.map((ex, i) => `
            <section class="la-section la-example">
                <h2>Example ${i + 1}${ex.title ? ': ' + ex.title : ''}</h2>
                ${ex.passage ? `<div class="la-passage">${ex.passage}</div>` : ''}
                <p class="la-q">${ex.q}</p>
                <div class="la-steps${debug ? '' : ' la-hidden'}">
                    ${ex.steps.map((st, k) => `<div class="${debug ? '' : 'la-hidden'}"><strong>Step ${k + 1}.</strong> ${st}</div>`).join('')}
                    <div class="la-answer${debug ? '' : ' la-hidden'}">Answer: ${ex.answer}</div>
                </div>
                <div class="la-actions">
                    <button class="la-btn" data-act="step">Show next step</button>
                    <button class="la-btn ghost" data-act="all">Show whole solution</button>
                </div>
            </section>`).join('') +
            `<div class="la-actions"><button class="la-btn" data-goto="practice">Next: practice →</button></div>`;
        el.querySelectorAll('.la-example').forEach(card => {
            const box = card.querySelector('.la-steps');
            const stepBtn = card.querySelector('[data-act="step"]');
            const reveal = all => {
                box.classList.remove('la-hidden');
                const hidden = [...box.children].filter(c => c.classList.contains('la-hidden'));
                (all ? hidden : hidden.slice(0, 1)).forEach(c => c.classList.remove('la-hidden'));
                if (all || hidden.length <= 1) {
                    stepBtn.disabled = true;
                    card.querySelector('[data-act="all"]').disabled = true;
                } else if (hidden.length === 2) stepBtn.textContent = 'Show the answer';
            };
            stepBtn.addEventListener('click', () => reveal(false));
            card.querySelector('[data-act="all"]').addEventListener('click', () => reveal(true));
        });
        wireGoto(el);
    }

    // ── Practice ─────────────────────────────────────────────────────────
    const levelLabel = { 1: '⭐ Warm-up', 2: '⭐⭐ Core', 3: '⭐⭐⭐ Challenge' };
    const speak = text => {
        if (!('speechSynthesis' in window)) return;
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US'; u.rate = 0.85;
        speechSynthesis.speak(u);
    };

    function renderPractice(lesson) {
        const el = $('#panel-practice');
        const best = LA.progress.get(course, id).best || 0;
        el.innerHTML = `
            <section class="la-section">
                <div class="la-practice-bar">
                    <label>Skill:
                        <select id="la-skill">
                            <option value="">Mixed — all skills</option>
                            ${lesson.practice.map(g => `<option value="${g.id}">${'⭐'.repeat(g.level || 2)} ${g.name}</option>`).join('')}
                        </select>
                    </label>
                    <span class="la-score">Score: <span id="la-right">0</span> / <span id="la-total">0</span>
                        <span class="la-streak" id="la-streak"></span></span>
                </div>
                <p class="la-howto">Type or pick your answer, then press <b>✓ Check</b>. Stuck? <b>💡 Hint</b> gives you a clue.
                   You get a second try. <b>👀 Answer</b> shows the answer and why.${best ? ` <span class="la-best">Your best streak: ${best} 🔥</span>` : ''}</p>
                <div id="la-card"></div>
            </section>`;
        const rng = LA.rng((Date.now() ^ (Math.random() * 2 ** 32)) >>> 0);
        const card = $('#la-card');
        const state = { right: 0, total: 0, streak: 0, recent: [] };

        function pickGen() {
            const skill = $('#la-skill').value;
            return skill ? lesson.practice.find(x => x.id === skill) : rng.pick(lesson.practice);
        }

        function next() {
            let g, p, key;
            for (let i = 0; i < 40; i++) {   // avoid repeating anything from the last few rounds
                g = pickGen();
                p = g.gen(rng);
                key = p.passage ? p.title + p.passage.slice(0, 60) : p.q;
                if (!state.recent.includes(key) && !LA.copiesExample(lesson, p)) break;
            }
            state.recent = [key, ...state.recent].slice(0, 12);
            const items = p.passage ? p.items : [p];
            card.innerHTML = `
                <span class="la-level">${levelLabel[g.level || 2]} · ${g.name}</span>
                ${g.directions ? `<div class="la-dir">${g.directions.replace(/\bCircle\b/g, 'Choose').replace(/\bcircle\b/g, 'choose')}</div>` : ''}
                ${p.passage ? `<div class="la-passage">${p.title ? `<h3>${p.title}</h3>` : ''}${p.passage}</div>` : ''}
                <div class="la-items">${items.map((it, i) => itemHTML(it, i, items.length > 1)).join('')}</div>
                <div class="la-actions"><button class="la-btn" id="la-next">${p.passage ? 'Next passage →' : 'Next question →'}</button></div>`;
            items.forEach((it, i) => wireItem(card.querySelector(`.la-item[data-i="${i}"]`), it));
            $('#la-next').addEventListener('click', () => { next(); card.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
            const first = card.querySelector('input, textarea');
            if (first && state.total > 0 && !p.passage) first.focus();
        }

        function itemHTML(it, i, numbered) {
            const a = it.ans;
            let input;
            if (a.kind === 'mc') {
                input = `<div class="la-choices${a.inline ? '' : ' stacked'}">${a.choices.map((c, k) =>
                    `<button class="la-choice" data-k="${k}"><b>${'ABCDEFGH'[k]}</b> <span>${c}</span></button>`).join('')}</div>`;
            } else if (a.kind === 'open') {
                input = `<textarea class="la-input open" rows="${Math.min(10, Math.max(3, a.lines))}" placeholder="Write your answer here…" aria-label="your answer"></textarea>`;
            } else if (a.wide || a.exact) {
                input = `<textarea class="la-input" rows="2" spellcheck="false" autocomplete="off" placeholder="Type your answer…" aria-label="your answer"></textarea>`;
            } else {
                input = `<input class="la-input" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Type your answer…" aria-label="your answer">`;
            }
            const hintBtn = it.hint ? '<button class="la-btn ghost" data-act="hint">💡 Hint</button>' : '';
            const sayBtn = it.say ? '<button class="la-btn ghost" data-act="say">🔊 Listen</button>' : '';
            const checkBtn = a.kind === 'open'
                ? '<button class="la-btn" data-act="show">📝 Compare with a sample</button>'
                : '<button class="la-btn" data-act="check">✓ Check</button><button class="la-btn ghost" data-act="show">👀 Answer</button>';
            return `
                <div class="la-item" data-i="${i}">
                    <div class="la-problem">${numbered ? `<span class="la-num">${i + 1}.</span> ` : ''}${it.q}</div>
                    ${input}
                    ${a.kind === 'set' ? '<p class="la-small">Separate your answers with commas.</p>' : ''}
                    ${a.kind === 'seq' ? '<p class="la-small">Write them in order, separated by commas.</p>' : ''}
                    <div class="la-hintbox la-hidden"></div>
                    <div class="la-feedback"></div>
                    <div class="la-steps la-hidden"></div>
                    <div class="la-actions">${sayBtn}${hintBtn}${checkBtn}</div>
                </div>`;
        }

        function wireItem(box, it) {
            const a = it.ans;
            let picked = null, tries = 0, done = false;
            const fb = box.querySelector('.la-feedback');
            const input = box.querySelector('.la-input');
            const btn = act => box.querySelector(`[data-act="${act}"]`);
            if (it.say) {
                btn('say').addEventListener('click', () => speak(it.say));
            }
            box.querySelectorAll('.la-choice').forEach(b => b.addEventListener('click', () => {
                if (done) return;
                picked = Number(b.dataset.k);
                box.querySelectorAll('.la-choice').forEach(x => x.classList.toggle('selected', x === b));
                box.querySelectorAll('.la-choice.wrong').forEach(x => x.classList.remove('wrong'));
            }));
            if (input && input.tagName === 'INPUT') input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
            if (input && input.tagName === 'TEXTAREA' && a.kind !== 'open') input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); check(); } });
            if (it.hint) btn('hint').addEventListener('click', () => {
                const h = box.querySelector('.la-hintbox');
                h.innerHTML = `💡 ${it.hint}`;
                h.classList.remove('la-hidden');
                btn('hint').disabled = true;
            });
            if (btn('check')) btn('check').addEventListener('click', check);
            btn('show').addEventListener('click', () => {
                if (a.kind !== 'open' && !done) { state.total++; state.streak = 0; score(); }
                reveal(a.kind === 'open');
            });

            function check() {
                if (done) return;
                let val;
                if (a.kind === 'mc') {
                    if (picked == null) return say('Pick an answer first.', 'bad');
                    val = picked;
                } else {
                    val = input.value;
                    if (!val.trim()) return say('Type an answer first.', 'bad');
                }
                tries++;
                if (LA.check(a, val)) {
                    state.total++; state.right++; state.streak++;
                    const bestNow = Math.max(state.streak, LA.progress.get(course, id).best || 0);
                    LA.progress.set(course, id, { best: bestNow, practiced: (LA.progress.get(course, id).practiced || 0) + 1 });
                    say(tries === 1 ? rng.pick(['🎉 Correct!', '🌟 Yes — well done!', '✅ Right on!', '👏 Excellent!']) : '✅ Got it on the second try!', 'good');
                    if (a.kind === 'mc') box.querySelector(`.la-choice[data-k="${picked}"]`).classList.add('right');
                    score();
                    reveal(false, true);
                } else if (tries === 1) {
                    const near = LA.nearMiss(a, val);
                    say(`Not quite. ${near || (it.hint ? 'Try again — or press 💡 Hint.' : 'Try once more.')}`, 'bad');
                    if (a.kind === 'mc') box.querySelector(`.la-choice[data-k="${picked}"]`).classList.add('wrong');
                } else {
                    state.total++; state.streak = 0;
                    say('Not this time — look at the answer below and see why.', 'bad');
                    if (a.kind === 'mc') box.querySelector(`.la-choice[data-k="${picked}"]`).classList.add('wrong');
                    score();
                    reveal(false);
                }
            }

            function say(msg, cls) { fb.textContent = msg; fb.className = 'la-feedback ' + cls; }

            function reveal(open, quiet) {
                done = !open;
                const sol = box.querySelector('.la-steps');
                if (open) {
                    sol.innerHTML = `<div class="la-answer">Sample answer:</div><div class="la-sample">${a.html}</div>` +
                        (a.checklist.length ? `<div class="la-check-title">Check your own answer — does it…</div>
                        <ul class="la-checklist">${a.checklist.map((c, k) => `<li><label><input type="checkbox" data-c="${k}"> ${c}</label></li>`).join('')}</ul>` : '') +
                        (it.sol ? `<div class="la-why">${it.sol}</div>` : '');
                } else {
                    sol.innerHTML = `<div class="la-answer">Answer: ${a.html}</div>${it.sol ? `<div class="la-why">${it.sol}</div>` : ''}`;
                    if (a.kind === 'mc') box.querySelectorAll('.la-choice').forEach(b => { if (Number(b.dataset.k) === a.index) b.classList.add('right'); });
                    box.querySelectorAll('[data-act="check"], [data-act="show"], [data-act="hint"]').forEach(b => { b.disabled = true; });
                    if (input) input.readOnly = true;
                }
                sol.classList.remove('la-hidden');
                if (quiet && !it.sol) sol.classList.add('la-hidden');
            }
        }

        function score() {
            $('#la-right').textContent = state.right;
            $('#la-total').textContent = state.total;
            $('#la-streak').textContent = state.streak >= 3 ? `🔥 ${state.streak} in a row` : '';
        }

        $('#la-skill').addEventListener('change', next);
        next();
    }

    // ── Assignment ───────────────────────────────────────────────────────
    function renderAssignment(lesson, info) {
        let count = '';
        try { count = LA.countItems(LA.buildAssignment(lesson, 1)); } catch (e) { count = ''; }
        $('#panel-assignment').innerHTML = `
            <section class="la-section">
                <h2>📄 Printable assignments</h2>
                <p><strong>${LA.ASSIGNMENT_SETS} different assignments</strong>${count ? ` of about <strong>${count} questions</strong> each` : ''} on
                   <em>${info.title}</em>. Each one goes from warm-up to challenge and has a full <strong>answer key</strong>
                   on the last pages. Every assignment has different questions — finish one, check it, then take the next.</p>
                <table class="la-sets">
                    ${Array.from({ length: LA.ASSIGNMENT_SETS }, (_, i) => i + 1).map(s => `
                    <tr><th>Assignment ${s}</th>
                        <td><a class="la-btn" href="${LA.pdfFile(course, lesson.id, s)}" download>⬇ PDF</a>
                            <a class="la-btn ghost" href="assignment.html?c=${course}&amp;n=${lesson.id}&amp;s=${s}" target="_blank" rel="noopener">Printable page</a></td></tr>`).join('')}
                </table>
                <div class="la-tip"><strong>How to use it:</strong> do Part A on your own, then check it with the key before
                   going on. Write full sentences where you see lines. If a Part C question beats you, read the answer and
                   the reason in the key, cover it up, and try it again tomorrow.</div>
            </section>`;
    }

    // ── Debug: samples of every generator ────────────────────────────────
    function renderDebug(lesson) {
        const el = $('#panel-practice');
        const rng = LA.rng(12345);
        const one = it => `<div class="la-problem">${it.q}</div>` +
            (it.ans.kind === 'mc' ? `<ol class="la-dbg-choices">${it.ans.choices.map((c, k) => `<li>${'ABCDEFGH'[k]}. ${c}</li>`).join('')}</ol>` : '') +
            `<div class="la-steps"><div class="la-answer">Answer: ${it.ans.html}</div>${it.hint ? `<div>💡 ${it.hint}</div>` : ''}${it.sol ? `<div class="la-why">${it.sol}</div>` : ''}</div>`;
        el.innerHTML = lesson.practice.map(g => {
            let html = `<section class="la-section"><h2>${g.id} — ${g.name} (level ${g.level || 2})</h2>`;
            for (let i = 0; i < (g.passage ? 1 : 3); i++) {
                const p = g.gen(rng);
                html += `<div class="la-dbg">${p.passage ? `<div class="la-passage"><h3>${p.title || ''}</h3>${p.passage}</div>${p.items.map(one).join('')}` : one(p)}</div>`;
            }
            return html + '</section>';
        }).join('');
    }

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
})();
