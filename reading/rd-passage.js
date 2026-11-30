/* Reading Room — one passage with its questions: passage.html?n=7 */
(function () {
    'use strict';

    const n = Number(new URLSearchParams(location.search).get('n')) || 1;

    RD.loadAll(() => {
        const p = RD.passages[n];
        if (!p) {
            document.getElementById('rd-title').textContent = 'Passage not found';
            return;
        }
        const L = RD.levels[RD.level(n)];
        document.documentElement.style.setProperty('--lv', L.color);
        document.title = `${p.title} - Reading Room - KidsLearn`;
        document.getElementById('rd-title').textContent = `${p.icon} ${p.title}`;
        document.getElementById('rd-chips').innerHTML = `
            <span class="rd-chip lv">${L.name} · ${L.grade}</span>
            <span class="rd-chip">Passage ${n} of 50</span>
            <span class="rd-chip">${p.genre}</span>
            <span class="rd-chip">Skill: ${p.skill}</span>`;
        const prev = RD.passages[n - 1], next = RD.passages[n + 1];
        document.getElementById('rd-nav').innerHTML = `
            <span>${prev ? `<a href="?n=${n - 1}">← ${prev.icon} ${prev.title}</a>` : ''}</span>
            <span>${next ? `<a href="?n=${n + 1}">${next.title} ${next.icon} →</a>` : ''}</span>`;

        renderArticle(p);
        renderQuestions(p);
    });

    function renderArticle(p) {
        const art = document.getElementById('rd-article');
        if (p.genre === 'Poetry') art.classList.add('poem');
        art.innerHTML = `<h2>${p.title}</h2>` +
            p.text.map((t, i) => `<p><span class="pn">${i + 1}</span><span>${t}</span></p>`).join('');
    }

    function renderQuestions(p) {
        const box = document.getElementById('rd-questions');
        const state = Object.assign({ a: {}, r: {} }, RD.saved(n));
        const scored = p.questions.filter(q => q.type !== 'short' || q.accept).length;

        box.innerHTML = `
            <div class="rd-tools">
                <a class="rd-btn ghost small" href="${RD.pdfFile(p)}" download>⬇ Printable PDF</a>
                <a class="rd-btn ghost small" href="print.html?n=${n}" target="_blank">🖨 Print view</a>
            </div>
            <h2>Questions</h2>
            <p class="rd-howto">Look back at the passage as often as you like. The little numbers show the paragraph numbers.</p>
            ${p.questions.map((q, i) => questionHTML(q, i)).join('')}
            <div class="rd-score">
                <span id="rd-score"></span>
                <span>
                    <button class="rd-btn small" id="rd-check-all">✔ Check all</button>
                    <button class="rd-btn ghost small" id="rd-reset">↺ Start over</button>
                </span>
            </div>`;

        // Put back saved answers.
        p.questions.forEach((q, i) => {
            const v = state.a[i];
            if (v == null) return;
            const el = card(i);
            if (q.type === 'short') el.querySelector('textarea').value = v;
            else {
                const r = el.querySelector(`input[value="${v}"]`);
                if (r) { r.checked = true; r.closest('label').classList.add('sel'); }
            }
            if (state.r[i]) check(i, true);
        });
        score();

        box.addEventListener('change', e => {
            const c = e.target.closest('.rd-q');
            if (!c || e.target.type !== 'radio') return;
            c.querySelectorAll('label').forEach(l => l.classList.toggle('sel', l.contains(e.target)));
            store(+c.dataset.i, e.target.value);
        });
        box.addEventListener('input', e => {
            const c = e.target.closest('.rd-q');
            if (c && e.target.tagName === 'TEXTAREA') store(+c.dataset.i, e.target.value);
        });
        box.addEventListener('click', e => {
            const b = e.target.closest('button[data-act]');
            if (!b) return;
            const i = +b.closest('.rd-q').dataset.i;
            if (b.dataset.act === 'hint') reveal(i, 'hint', `💡 <b>Hint:</b> ${p.questions[i].hint}`);
            if (b.dataset.act === 'answer') showAnswer(i);
            if (b.dataset.act === 'check') check(i);
        });
        document.getElementById('rd-check-all').onclick = () => {
            p.questions.forEach((q, i) => { if (value(i) !== '') check(i); });
            const first = box.querySelector('.rd-q.wrong, .rd-q:not(.right):not(.checked)');
            if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };
        document.getElementById('rd-reset').onclick = () => {
            if (!confirm('Clear all your answers for this passage?')) return;
            RD.save(n, {});
            location.reload();
        };

        function card(i) { return box.querySelector(`.rd-q[data-i="${i}"]`); }

        function value(i) {
            const el = card(i);
            if (p.questions[i].type === 'short') return el.querySelector('textarea').value.trim();
            const r = el.querySelector('input:checked');
            return r ? r.value : '';
        }

        function store(i, v) {
            state.a[i] = v;
            delete state.r[i];
            const el = card(i);
            el.classList.remove('right', 'wrong', 'checked');
            el.querySelector('.rd-fb').innerHTML = '';
            save();
        }

        function reveal(i, kind, html) {
            const slot = card(i).querySelector(`.rd-${kind}`);
            slot.innerHTML = slot.innerHTML ? '' : `<div class="rd-reveal ${kind}">${html}</div>`;
        }

        function showAnswer(i) {
            const q = p.questions[i], el = card(i);
            const slot = el.querySelector('.rd-answer');
            if (slot.innerHTML) { slot.innerHTML = ''; el.querySelectorAll('.is-answer').forEach(l => l.classList.remove('is-answer')); return; }
            slot.innerHTML = `<div class="rd-reveal answer">👀 <b>${q.type === 'short' && !q.accept ? 'Sample answer' : 'Answer'}:</b> ${RD.answerText(q)}${q.explain ? `<br>${q.explain}` : ''}</div>`;
            if (q.type !== 'short') {
                const r = el.querySelector(`input[value="${q.type === 'mc' ? q.answer : String(q.answer)}"]`);
                if (r) r.closest('label').classList.add('is-answer');
            }
        }

        function check(i, quiet) {
            const q = p.questions[i], el = card(i), v = value(i);
            const fb = el.querySelector('.rd-fb');
            if (v === '') { fb.innerHTML = '<div class="rd-reveal fb-note">Write or choose an answer first.</div>'; return; }
            let result;
            if (q.type === 'mc') result = +v === q.answer ? 'right' : 'wrong';
            else if (q.type === 'tf') result = (v === 'true') === q.answer ? 'right' : 'wrong';
            else if (q.accept) result = RD.accepts(q, v) ? 'right' : 'wrong';
            else result = 'open';
            el.classList.remove('right', 'wrong');
            el.classList.add('checked');
            if (result !== 'open') el.classList.add(result);
            fb.innerHTML = {
                right: '<div class="rd-reveal fb-good">✓ Correct! Great reading.</div>',
                wrong: q.type === 'short'
                    ? '<div class="rd-reveal fb-bad">✗ That doesn\'t match yet. Look back at the passage, or try the hint.</div>'
                    : '<div class="rd-reveal fb-bad">✗ Not quite. Look back at the passage, or try the hint.</div>',
                open: '<div class="rd-reveal fb-note">📝 Thanks! There is more than one good answer here — press <b>Answer</b> to compare yours with ours.</div>',
            }[result];
            state.r[i] = result;
            if (!quiet) save();
            score();
        }

        function score() {
            const right = Object.values(state.r).filter(r => r === 'right').length;
            const checked = Object.keys(state.r).length;
            document.getElementById('rd-score').innerHTML =
                `Score: <b>${right} / ${scored}</b> &nbsp;·&nbsp; ${checked} of ${p.questions.length} checked`;
        }

        function save() {
            state.done = p.questions.every((q, i) => state.r[i]);
            RD.save(n, state);
        }
    }

    function questionHTML(q, i) {
        let input;
        if (q.type === 'mc') {
            input = `<div class="rd-opts">${q.choices.map((c, k) => `
                <label><input type="radio" name="q${i}" value="${k}"><span><b>${RD.letter(k)}.</b> ${c}</span></label>`).join('')}</div>`;
        } else if (q.type === 'tf') {
            input = `<div class="rd-opts tf">
                <label><input type="radio" name="q${i}" value="true"><span>True</span></label>
                <label><input type="radio" name="q${i}" value="false"><span>False</span></label></div>`;
        } else {
            input = `<textarea rows="${q.accept ? 1 : 3}" placeholder="${q.accept ? 'Type your answer…' : 'Write your answer in a sentence or two…'}"></textarea>`;
        }
        const q2 = q.type === 'tf' ? `True or false? ${q.q}` : q.q;
        return `
            <div class="rd-q" data-i="${i}">
                <div class="rd-q-text"><span class="n">${i + 1}.</span><span>${q2}</span></div>
                ${input}
                <div class="rd-q-actions">
                    <button class="rd-btn small" data-act="check">✔ Check</button>
                    <button class="rd-btn hint small" data-act="hint">💡 Hint</button>
                    <button class="rd-btn show small" data-act="answer">👀 Answer</button>
                </div>
                <div class="rd-fb"></div><div class="rd-hint"></div><div class="rd-answer"></div>
            </div>`;
    }
})();
