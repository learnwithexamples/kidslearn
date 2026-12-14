#!/usr/bin/env node
/* Builds one PDF per Vocabulary from Classical Roots book with every word in it:
 * lesson by lesson (root, pronunciation, part of speech, definition, example),
 * then an alphabetical index.  Words come from data/vocabulary-data.js.
 *
 *   node spelling/classical-roots/tools/build-word-pdfs.mjs            # every book
 *   node spelling/classical-roots/tools/build-word-pdfs.mjs book-a     # just these
 *
 * Writes spelling/classical-roots/pdf/<book>-words.pdf.  Needs Google Chrome.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import os from 'node:os';
import path from 'node:path';

const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(here, '..', '..');
const src = readFileSync(path.join(repo, 'data', 'vocabulary-data.js'), 'utf8');
const data = new Function(`${src}\n;return vocabularyData;`)();

const CHROME = process.env.CHROME || [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].find(existsSync);
if (!CHROME) { console.error('Google Chrome not found. Set CHROME=/path/to/chrome'); process.exit(1); }

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const levelText = lv => (/^grade/i.test(lv) ? lv.replace(/^grade/i, 'Grade') : `${lv} level`);

function bookHTML(id, book) {
    let n = 0;
    const index = [];
    const lessons = book.lessons.map(lesson => {
        const roots = (lesson.roots || []).map(r => {
            // Some books only have the words so far: list them compactly instead of an empty table.
            if ((r.words || []).every(w => !w.definition)) {
                const items = (r.words || []).map(w => { n++; index.push({ word: w.word, lesson: lesson.number }); return `<div><span>${n}</span> ${esc(w.word)}</div>`; }).join('');
                return `${r.root ? `<div class="root"><span class="rt">${esc(r.root)}</span></div>` : ''}<div class="plain">${items}</div>`;
            }
            const rows = (r.words || []).map(w => {
                n++;
                index.push({ word: w.word, lesson: lesson.number });
                return `<tr>
                    <td class="n">${n}</td>
                    <td class="w"><b>${esc(w.word)}</b>${w.pronunciation ? `<div class="pr">${esc(w.pronunciation)}</div>` : ''}${w.partOfSpeech ? `<div class="pos">${esc(w.partOfSpeech)}</div>` : ''}</td>
                    <td class="d">${esc(w.definition)}${w.example ? `<div class="ex">${esc(w.example)}</div>` : ''}</td>
                </tr>`;
            }).join('');
            return `<div class="root"><span class="rt">${esc(r.root).replace(/\s+,/g, ",")}</span>${r.origin ? ` <span class="or">(${esc(r.origin)})</span>` : ''}${r.meaning ? ` — ${esc(r.meaning)}` : ''}</div>
                <table>${rows}</table>`;
        }).join('');
        const count = (lesson.roots || []).reduce((s, r) => s + (r.words || []).length, 0);
        return `<section class="lesson"><h2>Lesson ${lesson.number}${lesson.title ? `: ${esc(lesson.title)}` : ''} <span class="cnt">${count} words</span></h2>${roots}</section>`;
    }).join('');
    index.sort((a, b) => a.word.localeCompare(b.word, 'en', { sensitivity: 'base' }));
    const idx = index.map(e => `<div><b>${esc(e.word)}</b> <span>${e.lesson}</span></div>`).join('');
    return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${esc(book.title)} Word List - Vocabulary from Classical Roots</title>
<style>
    @page { size: letter; margin: 0.55in 0.55in 0.6in; }
    body { font-family: Georgia, 'Times New Roman', serif; color: #1f2933; font-size: 10.5pt; line-height: 1.35; margin: 0; }
    .head { border-bottom: 2.5px solid #2d3748; padding-bottom: 8px; margin-bottom: 14px; }
    .series { font: 600 8.5pt Helvetica, Arial, sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: #5a6575; }
    h1 { font-size: 22pt; margin: 4px 0 2px; }
    .sub { font: 10pt Helvetica, Arial, sans-serif; color: #5a6575; }
    h2 { font: bold 13pt Helvetica, Arial, sans-serif; color: #2b3a8c; margin: 18px 0 6px; padding: 5px 8px; background: #eef1fb; border-left: 4px solid #5a67d8; break-after: avoid; }
    h2 .cnt { float: right; font-weight: normal; font-size: 9pt; color: #5a6575; margin-top: 3px; }
    .root { font: 10pt Helvetica, Arial, sans-serif; margin: 6px 0 4px; break-after: avoid; }
    .rt { font-weight: bold; letter-spacing: 0.06em; }
    .or { color: #5a6575; }
    table { width: 100%; border-collapse: collapse; }
    tr { break-inside: avoid; }
    td { vertical-align: top; padding: 5px 6px; border-bottom: 1px solid #dde2ea; }
    td.n { width: 26px; color: #8a94a3; font: 9pt Helvetica, Arial, sans-serif; text-align: right; padding-right: 8px; }
    td.w { width: 30%; }
    td.w b { font-size: 11.5pt; }
    .pr { font: 8.5pt Helvetica, Arial, sans-serif; color: #5a6575; }
    .pos { font-style: italic; font-size: 9pt; color: #5a6575; }
    .ex { font-style: italic; color: #4a5563; margin-top: 2px; font-size: 9.5pt; }
    .plain { columns: 3; column-gap: 22px; font-size: 11.5pt; margin: 4px 0 6px; }
    .plain div { padding: 3px 0; border-bottom: 1px solid #dde2ea; break-inside: avoid; font-weight: bold; }
    .plain span { display: inline-block; width: 26px; color: #8a94a3; font: 9pt Helvetica, Arial, sans-serif; text-align: right; margin-right: 6px; font-weight: normal; }
    .index { break-before: page; }
    .index h2 { margin-top: 0; }
    .cols { columns: 3; column-gap: 22px; font-size: 10pt; }
    .cols div { break-inside: avoid; padding: 1px 0; border-bottom: 1px dotted #dde2ea; display: flex; justify-content: space-between; }
    .cols span { color: #5a6575; font: 9pt Helvetica, Arial, sans-serif; }
</style></head><body>
<div class="head">
    <div class="series">KidsLearn · Vocabulary from Classical Roots · Word List</div>
    <h1>${esc(book.title)} — All Words</h1>
    <div class="sub">${esc(levelText(book.level || ''))} · ${book.lessons.length} lessons · ${n} words</div>
</div>
${lessons}
<section class="index"><h2>Alphabetical Index <span class="cnt">word · lesson</span></h2><div class="cols">${idx}</div></section>
</body></html>`;
}

const want = process.argv.slice(2);
const ids = want.length ? want : Object.keys(data.books);
const outDir = path.join(here, 'pdf');
mkdirSync(outDir, { recursive: true });
const tmp = mkdtempSync(path.join(os.tmpdir(), 'cr-words-'));
let failures = 0;
try {
    for (const id of ids) {
        const book = data.books[id];
        if (!book) { console.log(`✗ ${id}: no such book`); failures++; continue; }
        const html = path.join(tmp, `${id}.html`), out = path.join(outDir, `${id}-words.pdf`);
        writeFileSync(html, bookHTML(id, book));
        const profile = mkdtempSync(path.join(os.tmpdir(), 'cr-chrome-'));
        try {
            execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${profile}`,
                '--no-pdf-header-footer', `--print-to-pdf=${out}`, pathToFileURL(html).href], { stdio: 'ignore', timeout: 120000 });
        } finally { rmSync(profile, { recursive: true, force: true }); }
        if (!existsSync(out) || statSync(out).size < 5000) { console.log(`✗ ${id}: the PDF was not written`); failures++; continue; }
        console.log(`✓ ${path.relative(repo, out)} (${Math.round(statSync(out).size / 1024)} KB)`);
    }
} finally { rmSync(tmp, { recursive: true, force: true }); }
process.exit(failures ? 1 : 0);
