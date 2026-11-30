#!/usr/bin/env node
/* Checks the passage data in reading/passages/.
 *
 *   node reading/tools/validate.mjs        # every level
 *   node reading/tools/validate.mjs 3      # just level 3 (passages 21–30)
 */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RD = require(path.join(dir, 'rd-core.js'));

const only = process.argv.slice(2).map(Number).filter(Boolean);
const levels = only.length ? only : [1, 2, 3, 4, 5];
const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);

for (const lv of levels) {
    const file = path.join(dir, `passages/level-${lv}.js`);
    let src;
    try { src = readFileSync(file, 'utf8'); } catch (e) { err(`level-${lv}.js`, 'missing'); continue; }
    const before = new Set(Object.keys(RD.passages));
    try { vm.runInNewContext(src, { RD }, { filename: file }); } catch (e) { err(`level-${lv}.js`, `does not run: ${e.message}`); continue; }
    const added = Object.keys(RD.passages).filter(k => !before.has(k)).map(Number).sort((a, b) => a - b);
    const want = Array.from({ length: 10 }, (_, i) => (lv - 1) * 10 + i + 1);
    const missing = want.filter(n => !added.includes(n));
    if (missing.length) err(`level-${lv}.js`, `missing passages ${missing.join(', ')}`);
    const extra = added.filter(n => !want.includes(n));
    if (extra.length) err(`level-${lv}.js`, `passages ${extra.join(', ')} do not belong in this level`);

    for (const n of added) {
        const p = RD.passages[n], at = `#${n}`;
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug || '')) err(at, `bad slug ${JSON.stringify(p.slug)}`);
        for (const k of ['title', 'icon', 'skill']) if (!p[k]) err(at, `no ${k}`);
        if (!RD.genres.includes(p.genre)) err(at, `genre ${JSON.stringify(p.genre)} is not one of ${RD.genres.join(', ')}`);
        if (!Array.isArray(p.text) || p.text.length < 3) { err(at, 'text needs at least 3 paragraphs'); continue; }
        const words = p.text.join(' ').replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length;
        const [lo, hi] = [[150, 340], [220, 420], [280, 500], [330, 580], [380, 680]][lv - 1];
        if (words < lo || words > hi) err(at, `${words} words; level ${lv} should be ${lo}–${hi}`);
        for (const t of p.text) {
            const tags = (t.match(/<\/?([a-z]+)/g) || []).map(x => x.replace(/[<\/]/g, ''));
            const bad = tags.filter(x => !['em', 'strong', 'br'].includes(x));
            if (bad.length) err(at, `paragraph uses <${bad[0]}>; only <em>, <strong>, <br> allowed`);
        }
        const qs = p.questions || [];
        if (qs.length < 6 || qs.length > 10) err(at, `${qs.length} questions; need 6–10`);
        const types = new Set(qs.map(q => q.type));
        for (const t of ['mc', 'short']) if (!types.has(t)) err(at, `no ${t} question`);
        if (!qs.some(q => q.type === 'short' && !q.accept)) err(at, 'needs at least one open-ended short question (no accept)');
        qs.forEach((q, i) => {
            const w = `${at} Q${i + 1}`;
            if (!q.q) err(w, 'no question text');
            if (!q.hint) err(w, 'no hint');
            if (q.type === 'mc') {
                if (!Array.isArray(q.choices) || q.choices.length < 3 || q.choices.length > 4) err(w, 'mc needs 3–4 choices');
                else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) err(w, `answer ${q.answer} is not a choice index`);
                else if (new Set(q.choices.map(RD.norm)).size !== q.choices.length) err(w, 'duplicate choices');
            } else if (q.type === 'tf') {
                if (typeof q.answer !== 'boolean') err(w, 'tf answer must be true or false');
            } else if (q.type === 'short') {
                if (typeof q.answer !== 'string' || !q.answer) err(w, 'short needs a model answer string');
                if (q.accept && (!Array.isArray(q.accept) || !q.accept.length)) err(w, 'accept must be a non-empty array');
                if (q.accept && !RD.accepts(q, q.answer)) err(w, `model answer ${JSON.stringify(q.answer)} is not matched by accept`);
            } else err(w, `unknown type ${JSON.stringify(q.type)}`);
        });
        const answers = qs.filter(q => q.type === 'mc').map(q => q.answer);
        if (answers.length >= 4 && new Set(answers).size === 1) err(at, `every mc answer is ${RD.letter(answers[0])}; vary them`);
    }
}

const slugs = Object.values(RD.passages).map(p => p.slug);
const dup = slugs.filter((s, i) => slugs.indexOf(s) !== i);
if (dup.length) err('all', `duplicate slugs: ${[...new Set(dup)].join(', ')}`);

console.log(`${Object.keys(RD.passages).length} passage(s) checked.`);
if (errors.length) { console.log(errors.map(e => '  ✗ ' + e).join('\n')); process.exit(1); }
console.log('All good.');
