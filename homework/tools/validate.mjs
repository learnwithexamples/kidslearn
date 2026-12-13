#!/usr/bin/env node
/* Checks homework banks: structure, hundreds of runs of every generator, that every
 * answer can be checked, variety, and that all five sheets build with exactly 50 items.
 *
 *   node homework/tools/validate.mjs                   # every bank in banks/
 *   node homework/tools/validate.mjs grammar           # one subject folder
 *   node homework/tools/validate.mjs grammar/nouns     # one bank
 *   node … --verbose                                   # print the variety of each generator
 */
import { createRequire } from 'node:module';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(dir, '..');
const HW = require(path.join(dir, 'hw-core.js'));
globalThis.HW = HW;

const argv = process.argv.slice(2);
const verbose = argv.includes('--verbose');
const wanted = argv.filter(a => !a.startsWith('--'));

export function allBanks() {
    const out = [];
    const banks = path.join(dir, 'banks');
    if (!existsSync(banks)) return out;
    for (const subj of readdirSync(banks).sort()) {
        const d = path.join(banks, subj);
        if (!statSync(d).isDirectory()) continue;
        for (const f of readdirSync(d).sort()) if (f.endsWith('.js')) out.push(`${subj}/${f.slice(0, -3)}`);
    }
    return out;
}
const targets = allBanks().filter(id => !wanted.length || wanted.some(w => id === w || id.startsWith(w + '/')));
if (!targets.length) { console.log('No banks found.'); process.exit(1); }

let errors = 0, warnings = 0;
const err = (k, m) => { errors++; console.log(`  ✗ ${k}: ${m}`); };
const warn = (k, m) => { warnings++; console.log(`  ⚠ ${k}: ${m}`); };
const RAW = /\$\{|\bundefined\b|\bNaN\b|\[object Object\]/;

function checkItem(where, it) {
    if (!it || typeof it !== 'object') return err(where, 'item is not an object');
    if (typeof it.q !== 'string' || !it.q.trim()) err(where, 'missing q');
    if (!it.ans || !it.ans.kind) return err(where, 'missing ans');
    // Code blocks may legitimately show ${…}, undefined or NaN; prose may not.
    const prose = s => String(s).replace(/<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>/g, '');
    for (const f of ['q', 'sol']) if (typeof it[f] === 'string' && RAW.test(prose(it[f]))) err(where, `${f} contains ${prose(it[f]).match(RAW)[0]}: ${it[f].slice(0, 90)}`);
    if (RAW.test(prose(it.ans.html))) err(where, `answer html contains ${prose(it.ans.html).match(RAW)[0]}`);
    const a = it.ans;
    if (a.kind === 'mc') {
        if (a.choices.length < 2) err(where, 'mc needs at least 2 choices');
        if (new Set(a.choices.map(c => a.exact ? HW.tidy(c) : HW.tidy(c).toLowerCase())).size !== a.choices.length) err(where, `duplicate choices: ${a.choices.join(' | ')}`);
        if (!HW.check(a, a.index)) err(where, 'mc answer does not check');
    } else if (a.kind === 'text') {
        if (!a.accept.length || a.accept.some(x => !x)) err(where, 'empty accepted answer');
        const shown = HW.tidy(a.html);
        if (!HW.check(a, shown)) err(where, `displayed answer "${shown.slice(0, 60)}" is not accepted by its own checker`);
    } else if (a.kind === 'set' || a.kind === 'seq') {
        if (!HW.check(a, a.items.join(', '))) err(where, 'set answer does not check');
    } else if (a.kind === 'open') {
        if (!a.html || a.html.length < 10) err(where, 'open answer needs a sample');
    } else err(where, `unknown answer kind ${a.kind}`);
}

for (const id of targets) {
    console.log(id);
    try { require(path.join(dir, HW.bankFile(id))); } catch (e) { err(id, `does not load: ${e.stack.split('\n').slice(0, 3).join(' | ')}`); continue; }
    const B = HW.get(id);
    if (!B) { err(id, `did not register as "${id}" (check the id)`); continue; }
    if (!existsSync(path.join(repo, B.page))) err(id, `page "${B.page}" does not exist`);
    if (!B.practice || B.practice.length < 6) err(id, 'needs at least 6 generators');
    const ids = new Set(), levels = new Set();
    let total = 0;
    for (const g of B.practice || []) {
        if (ids.has(g.id)) err(id, `duplicate generator id ${g.id}`);
        ids.add(g.id); levels.add(g.level || 2);
        if (!g.name || typeof g.gen !== 'function') { err(id, `generator ${g.id} incomplete`); continue; }
        if (!g.directions) warn(`${id}/${g.id}`, 'no directions');
        const rng = HW.rng(42);
        for (let i = 0; i < 300; i++) {
            let p;
            try { p = g.gen(rng); } catch (e) { err(`${id}/${g.id}`, `throws: ${e.message}`); break; }
            if (p.passage) {
                if (!p.items || !p.items.length) { err(`${id}/${g.id}`, 'passage without items'); break; }
                p.items.forEach((it, k) => checkItem(`${id}/${g.id}#${k + 1}`, it));
            } else checkItem(`${id}/${g.id}`, p);
            if (errors > 60) { console.log('Too many errors.'); process.exit(1); }
        }
        // Variety: genuinely different items in many runs. Need at least twice the slots the
        // 5 sheets use, so sheets never repeat and the questions stay fresh.
        const variety = new Set();
        const vr = HW.rng(4242);
        for (let i = 0; i < 1500; i++) {
            let p; try { p = g.gen(vr); } catch (e) { break; }
            variety.add(p.passage ? p.title + '|' + HW.tidy(p.passage).slice(0, 200) : HW.tidy(p.q) + '|' + JSON.stringify(p.ans && p.ans.canon));
        }
        const count = (B.assignment || []).filter(([gid]) => gid === g.id).reduce((s, [, k]) => s + k, 0);
        if (!count) warn(`${id}/${g.id}`, 'not used by the assignment plan');
        const need = count * HW.SETS;
        if (need && variety.size < need) err(`${id}/${g.id}`, `${variety.size} distinct items for ${need} slots across ${HW.SETS} sheets (repeats across sheets)`);
        else if (need && variety.size < 2 * need) warn(`${id}/${g.id}`, `thin: ${variety.size} distinct items for ${need} slots — aim for ${2 * need}+`);
        if (verbose) console.log(`    ${g.id}: ${variety.size} distinct (${count} per sheet)`);
    }
    if (!levels.has(1) || !levels.has(2) || !levels.has(3)) err(id, `levels used: ${[...levels].join(',')} (need 1, 2 and 3)`);
    for (let s = 1; s <= HW.SETS; s++) {
        try {
            const sheet = HW.build(B, s);
            const count = HW.countItems(sheet);
            if (count !== HW.SIZE) err(id, `sheet ${s} has ${count} items, needs exactly ${HW.SIZE}`);
            if (JSON.stringify(sheet) !== JSON.stringify(HW.build(B, s))) err(id, `sheet ${s} is not deterministic — a generator uses Math.random()`);
            total += count;
        } catch (e) { err(id, `sheet ${s}: ${e.message}`); }
    }
    // Repeats across the five sheets.
    try {
        const seen = new Set(); let repeats = 0;
        for (let s = 1; s <= HW.SETS; s++) for (const p of HW.build(B, s)) { const k = HW.repeatKey(p); if (seen.has(k)) repeats++; seen.add(k); }
        if (repeats) warn(id, `${repeats} item(s) repeat an earlier sheet`);
        if (verbose) console.log(`    ${HW.SETS} sheets, ${total} items, ${repeats} repeats`);
    } catch (e) { /* reported above */ }
}
console.log(errors ? `\n${errors} error(s), ${warnings} warning(s).` : `\nOK — ${targets.length} bank(s), ${warnings} warning(s).`);
process.exit(errors ? 1 : 0);
