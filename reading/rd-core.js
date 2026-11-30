/* Reading Room — shared code for the hub, the passage page and the printable page.
 *
 * Passages live in passages/level-N.js and register themselves with RD.add({...}).
 * Every page loads all five level files, so the catalog is the data itself.
 *
 * Passage format:
 *   RD.add({
 *     n: 1,                       // 1–50, unique
 *     slug: 'honeybees',          // lowercase-with-dashes, used in the PDF filename
 *     title: 'Busy Bees',
 *     genre: 'Science',           // see RD.genres
 *     icon: '🐝',
 *     skill: 'Main idea',         // the reading skill the questions focus on
 *     text: ['Paragraph 1…', 'Paragraph 2…'],   // plain text; <em>, <strong> allowed
 *     questions: [
 *       { type: 'mc', q: '…', choices: ['…', '…', '…', '…'], answer: 2, hint: '…', explain: '…' },
 *       { type: 'tf', q: '…', answer: false, hint: '…', explain: '…' },
 *       { type: 'short', q: '…', answer: 'model answer', accept: ['word'], hint: '…' },
 *     ],
 *   });
 *
 *  mc     answer is the index of the right choice.
 *  tf     answer is true or false.
 *  short  answer is shown by the Answer button. With `accept`, typed answers are
 *         checked against those words; without it the question is open-ended and
 *         the reader compares their own answer with the model answer.
 */
(function (root) {
    'use strict';

    const RD = {
        passages: {},
        levels: {
            1: { name: 'Level 1', grade: 'Grade 2', color: '#38a169' },
            2: { name: 'Level 2', grade: 'Grade 3', color: '#3182ce' },
            3: { name: 'Level 3', grade: 'Grade 4', color: '#805ad5' },
            4: { name: 'Level 4', grade: 'Grade 5', color: '#dd6b20' },
            5: { name: 'Level 5', grade: 'Grade 6', color: '#e53e3e' },
        },
        genres: ['Science', 'Nature', 'History', 'Biography', 'Fiction', 'Folktale', 'Geography', 'How-To', 'Technology', 'Arts', 'Sports', 'Health', 'Poetry'],
        files: [1, 2, 3, 4, 5].map(n => `passages/level-${n}.js`),

        add(p) { RD.passages[p.n] = p; },
        level(n) { return Math.ceil(n / 10); },
        list() { return Object.values(RD.passages).sort((a, b) => a.n - b.n); },
        pad2(n) { return String(n).padStart(2, '0'); },
        pdfFile(p) { return `pdf/reading-${RD.pad2(p.n)}-${p.slug}.pdf`; },
        letter(i) { return 'ABCDEF'[i]; },

        /** Lower-case, strip punctuation and extra spaces, so "The Moon!" matches "the moon". */
        norm(s) {
            return String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
        },
        /** Does a typed short answer match one of the accepted answers? */
        accepts(q, typed) {
            const t = RD.norm(typed);
            if (!t || !q.accept) return false;
            return q.accept.some(a => {
                const w = RD.norm(a);
                return t === w || (' ' + t + ' ').includes(' ' + w + ' ');
            });
        },
        /** The answer as text, for the Answer button and the answer key. */
        answerText(q) {
            if (q.type === 'mc') return `${RD.letter(q.answer)}. ${q.choices[q.answer]}`;
            if (q.type === 'tf') return q.answer ? 'True' : 'False';
            return q.answer;
        },

        /** Load every level file, then call done(). */
        loadAll(done) {
            let left = RD.files.length;
            for (const f of RD.files) {
                const s = document.createElement('script');
                s.src = f;
                s.onload = s.onerror = () => { if (--left === 0) done(); };
                document.head.appendChild(s);
            }
        },

        esc(s) {
            return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        },

        // Saved answers, so a reader can leave and come back.
        saved(n) {
            try { return JSON.parse(localStorage.getItem(`rd-${n}`)) || {}; } catch (e) { return {}; }
        },
        save(n, data) {
            try { localStorage.setItem(`rd-${n}`, JSON.stringify(data)); } catch (e) { /* private mode */ }
        },
    };

    if (typeof module !== 'undefined' && module.exports) module.exports = RD;
    else root.RD = RD;
})(this);
