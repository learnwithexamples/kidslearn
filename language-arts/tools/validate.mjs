#!/usr/bin/env node
/* Checks Language Arts Academy lessons: structure, hundreds of runs of every
 * generator, that every answer can be checked, and that all assignment sheets build.
 *
 *   node language-arts/tools/validate.mjs                 # every lesson that exists
 *   node language-arts/tools/validate.mjs grammar         # one course
 *   node language-arts/tools/validate.mjs grammar 3 5     # some lessons
 *   node … --verbose                                      # print the size of each sheet
 */
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LA = require(path.join(dir, 'la-core.js'));
globalThis.LA = LA;

const argv = process.argv.slice(2);
const verbose = argv.includes('--verbose');
const courses = argv.filter(a => LA.courses[a]);
const nums = argv.filter(a => /^\d+$/.test(a)).map(Number);
const targets = [];
for (const c of (courses.length ? courses : LA.courseIds))
    for (let n = 1; n <= LA.courses[c].lessons.length; n++)
        if ((!nums.length || nums.includes(n)) && existsSync(path.join(dir, LA.lessonFile(c, n)))) targets.push([c, n]);

let errors = 0, warnings = 0;
const err = (k, m) => { errors++; console.log(`  ✗ ${k}: ${m}`); };
const warn = (k, m) => { warnings++; console.log(`  ⚠ ${k}: ${m}`); };
const RAW = /\\\(|\$\{|undefined|NaN|\[object Object\]/;

function checkItem(where, it, isExample) {
    if (!it || typeof it !== 'object') return err(where, 'item is not an object');
    if (typeof it.q !== 'string' || !it.q.trim()) err(where, 'missing q');
    if (!it.ans || !it.ans.kind) return err(where, 'missing ans');
    if (!isExample && !it.hint) warn(where, 'no hint');
    for (const f of ['q', 'hint', 'sol']) if (typeof it[f] === 'string' && RAW.test(it[f])) err(where, `${f} contains ${it[f].match(RAW)[0]}: ${it[f].slice(0, 90)}`);
    if (RAW.test(it.ans.html)) err(where, `answer html contains ${it.ans.html.match(RAW)[0]}`);
    const a = it.ans;
    if (a.kind === 'mc') {
        if (new Set(a.choices.map(c => a.exact ? LA.tidy(c) : LA.tidy(c).toLowerCase())).size !== a.choices.length) err(where, `duplicate choices: ${a.choices.join(' | ')}`);
        if (!LA.check(a, a.index)) err(where, 'mc answer does not check');
    } else if (a.kind === 'text') {
        if (!a.accept.length || a.accept.some(x => !x)) err(where, 'empty accepted answer');
        if (!LA.check(a, a.exact ? LA.tidy(a.html.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')) : a.html.replace(/&quot;/g, '"').replace(/&amp;/g, '&'))) err(where, `displayed answer "${a.html}" is not accepted by its own checker`);
    } else if (a.kind === 'set' || a.kind === 'seq') {
        if (!LA.check(a, a.items.join(', '))) err(where, 'set answer does not check');
    } else if (a.kind === 'open') {
        if (!a.html || a.html.length < 10) err(where, 'open answer needs a sample');
    } else err(where, `unknown answer kind ${a.kind}`);
}

for (const [c, n] of targets) {
    const key = LA.key(c, n);
    console.log(`${key}: ${LA.info(c, n).title}`);
    try { require(path.join(dir, LA.lessonFile(c, n))); } catch (e) { err(key, `does not load: ${e.stack.split('\n').slice(0, 3).join(' | ')}`); continue; }
    const L = LA.get(c, n);
    if (!L) { err(key, 'did not register (check course and id)'); continue; }
    if (!Array.isArray(L.tutorial) || L.tutorial.length < 4) err(key, 'tutorial needs at least 4 sections');
    for (const s of L.tutorial || []) if (!s.h || !s.html || s.html.length < 150) err(key, `thin tutorial section "${s.h}"`);
    if (!Array.isArray(L.examples) || L.examples.length < 4) err(key, 'needs at least 4 examples');
    for (const [i, ex] of (L.examples || []).entries()) if (!ex.q || !ex.steps || !ex.steps.length || !ex.answer) err(key, `example ${i + 1} incomplete`);
    if (!L.practice || L.practice.length < 6) err(key, 'needs at least 6 practice generators');
    const ids = new Set();
    const levels = new Set();
    for (const g of L.practice || []) {
        if (ids.has(g.id)) err(key, `duplicate generator id ${g.id}`);
        ids.add(g.id); levels.add(g.level || 2);
        if (!g.name || typeof g.gen !== 'function') { err(key, `generator ${g.id} incomplete`); continue; }
        const rng = LA.rng(42);
        const distinct = new Set();
        for (let i = 0; i < 300; i++) {
            let p;
            try { p = g.gen(rng); } catch (e) { err(`${key}/${g.id}`, `throws: ${e.message}`); break; }
            if (p.passage) {
                if (!p.items || !p.items.length) { err(`${key}/${g.id}`, 'passage without items'); break; }
                p.items.forEach((it, k) => checkItem(`${key}/${g.id}#${k + 1}`, it));
                distinct.add(p.title + p.passage.slice(0, 80));
            } else {
                checkItem(`${key}/${g.id}`, p);
                distinct.add(p.q + '|' + JSON.stringify(p.ans && p.ans.canon));
            }
            if (errors > 60) { console.log('Too many errors.'); process.exit(1); }
        }
        // Variety: count genuinely different items (tags stripped) in many runs. Aim for at least
        // twice the slots the 6 sheets need, so sheets never repeat and practice stays fresh.
        const variety = new Set();
        const vr = LA.rng(4242);
        for (let i = 0; i < 1500; i++) {
            let p; try { p = g.gen(vr); } catch (e) { break; }
            if (LA.copiesExample(L, p)) continue;   // the builder skips copies of worked examples
            variety.add(p.passage ? p.title + '|' + p.passage.replace(/<[^>]+>/g, '').slice(0, 200)
                : String(p.q).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ') + '|' + JSON.stringify(p.ans && p.ans.canon));
        }
        const need = (L.assignment || []).filter(([id]) => id === g.id).reduce((s, [, k]) => s + k, 0) * LA.ASSIGNMENT_SETS;
        if (need && variety.size < need) warn(`${key}/${g.id}`, `${variety.size} distinct items for ${need} slots across ${LA.ASSIGNMENT_SETS} sheets (repeats across sheets)`);
        else if (need && variety.size < 2 * need) warn(`${key}/${g.id}`, `thin: ${variety.size} distinct items for ${need} slots — aim for ${2 * need}+ so practice stays fresh`);
        if (verbose) console.log(`    ${g.id}: ${variety.size} distinct`);
    }
    if (!levels.has(1) || !levels.has(2) || !levels.has(3)) warn(key, `levels used: ${[...levels].join(',')} (want 1, 2 and 3)`);
    for (let s = 1; s <= LA.ASSIGNMENT_SETS; s++) {
        try {
            const sheet = LA.buildAssignment(L, s);
            const count = LA.countItems(sheet);
            if (count < 25) warn(key, `assignment ${s} has only ${count} items`);
            if (verbose) console.log(`    sheet ${s}: ${count} items`);
        } catch (e) { err(key, `assignment ${s}: ${e.message}`); }
    }
}
console.log(errors ? `\n${errors} error(s), ${warnings} warning(s).` : `\nOK — ${targets.length} lesson(s), ${warnings} warning(s).`);
process.exit(errors ? 1 : 0);
