#!/usr/bin/env node
/* Builds the homework PDFs by printing assignment.html in headless Chrome.
 *
 *   node homework/tools/build.mjs                       # every bank
 *   node homework/tools/build.mjs grammar               # one subject
 *   node homework/tools/build.mjs grammar/nouns         # one bank (all 5 sheets)
 *   node … grammar/nouns --set 1,2                      # some sheets only
 *   node … grammar/nouns --no-pdf --preview /some/dir   # PNG previews instead of PDFs
 *   node … --check                                      # after building: look for empty pages, raw code, missing keys
 */
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import os from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(dir, '..');
const HW = require(path.join(dir, 'hw-core.js'));

const CHROME = process.env.CHROME || [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome', '/usr/bin/chromium',
].find(existsSync);
if (!CHROME) { console.error('Google Chrome not found. Set CHROME=/path/to/chrome'); process.exit(1); }

const argv = process.argv.slice(2);
const pv = argv.indexOf('--preview');
const previewDir = pv >= 0 ? path.resolve(argv[pv + 1]) : null;
const noPdf = argv.includes('--no-pdf');
const st = argv.indexOf('--set');
const sets = st >= 0 ? argv[st + 1].split(',').map(Number) : Array.from({ length: HW.SETS }, (_, i) => i + 1);
const skip = new Set([pv >= 0 ? pv + 1 : -1, st >= 0 ? st + 1 : -1]);
const wanted = argv.filter((a, i) => !a.startsWith('--') && !skip.has(i));

function allBanks() {
    const out = [];
    for (const subj of readdirSync(path.join(dir, 'banks')).sort()) {
        const d = path.join(dir, 'banks', subj);
        if (!statSync(d).isDirectory()) continue;
        for (const f of readdirSync(d).sort()) if (f.endsWith('.js')) out.push(`${subj}/${f.slice(0, -3)}`);
    }
    return out;
}
const targets = allBanks().filter(id => !wanted.length || wanted.some(w => id === w || id.startsWith(w + '/')));

function chrome(extra, url) {
    const profile = mkdtempSync(path.join(os.tmpdir(), 'hw-chrome-'));
    try {
        return execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
            `--user-data-dir=${profile}`, '--allow-file-access-from-files', '--virtual-time-budget=10000', ...extra, url],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 256 * 1024 * 1024, timeout: 300000 });
    } finally { rmSync(profile, { recursive: true, force: true }); }
}
const PY = [path.join(repo, '.venv/bin/python3'), 'python3'].find(p => p === 'python3' || existsSync(p));
function toPng(pdf, prefix) {
    execFileSync(PY, ['-c', `
import sys, fitz
doc = fitz.open(sys.argv[1])
for i, page in enumerate(doc):
    page.get_pixmap(dpi=70).save(f"{sys.argv[2]}-p{i + 1:02d}.png")
print(f"    {len(doc)} page(s) -> {sys.argv[2]}-pNN.png")
`, pdf, prefix], { stdio: 'inherit' });
}
/** Render the sheet once in the DOM and report anything that looks broken. */
function checkDom(label, url) {
    const html = chrome(['--dump-dom'], url);
    const problems = [];
    if (!/data-ready="1"/.test(html)) problems.push('the sheet did not finish rendering');
    const prose = html.replace(/<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>/g, '');
    const m = prose.match(/\$\{|\bundefined\b|\bNaN\b|\[object Object\]/);
    if (m) problems.push(`raw code in the page: ${m[0]}`);
    if (!/hw-key-page/.test(html)) problems.push('no answer key');
    if (problems.length) { console.log(`  ✗ ${label}: ${problems.join('; ')}`); return 1; }
    return 0;
}

if (argv.includes('--check')) {
    // Scan the built PDFs: text-free pages, missing keys, raw code.
    const files = [];
    for (const id of targets) for (const s of sets) { const f = path.join(dir, HW.pdfFile(id, s)); if (existsSync(f)) files.push(f); }
    execFileSync(PY, ['-c', `
import sys, fitz, re
files = sys.argv[1:]
pages = blank = nokey = raw = 0
for f in files:
    doc = fitz.open(f)
    pages += len(doc)
    texts = [p.get_text() for p in doc]
    for i, t in enumerate(texts):
        if len(t.strip()) < 20: blank += 1; print('  blank page', i + 1, 'in', f)
    if not any('Answer Key' in t for t in texts): nokey += 1; print('  no key in', f)
    if any(re.search(r'\\[object Object\\]|\\bundefined\\b.*\\bundefined\\b.*\\bundefined\\b', t) for t in texts): raw += 1; print('  raw code in', f)
print(f"{len(files)} pdfs {pages} pages; text-free pages {blank}; without key {nokey}; raw code {raw}")
`, ...files], { stdio: 'inherit' });
    process.exit(0);
}

let failures = 0;
if (previewDir) mkdirSync(previewDir, { recursive: true });
for (const id of targets) {
    console.log(id);
    for (const set of sets) {
        const url = `${pathToFileURL(path.join(dir, 'assignment.html')).href}?p=${id}&s=${set}`;
        failures += checkDom(`sheet ${set}`, url);
        const rel = HW.pdfFile(id, set);
        const out = noPdf ? path.join(previewDir || os.tmpdir(), path.basename(rel)) : path.join(dir, rel);
        mkdirSync(path.dirname(out), { recursive: true });
        chrome(['--no-pdf-header-footer', `--print-to-pdf=${out}`], url);
        if (!existsSync(out) || statSync(out).size < 15000) { console.log(`  ✗ sheet ${set}: the PDF was not written`); failures++; continue; }
        console.log(`  ✓ ${path.relative(repo, out)} (${Math.round(statSync(out).size / 1024)} KB)`);
        if (previewDir) toPng(out, path.join(previewDir, path.basename(rel, '.pdf')));
    }
}
console.log(failures ? `\n${failures} problem(s).` : '\nAll PDFs built.');
process.exit(failures ? 1 : 0);
