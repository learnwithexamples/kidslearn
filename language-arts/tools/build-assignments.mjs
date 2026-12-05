#!/usr/bin/env node
/* Builds the downloadable assignment PDFs by printing assignment.html in headless Chrome.
 *
 *   node language-arts/tools/build-assignments.mjs                 # every lesson that exists
 *   node language-arts/tools/build-assignments.mjs grammar 3       # one lesson (all sheets)
 *   node … grammar 3 --set 1,2                                     # some sheets only
 *   node … grammar 3 --no-pdf --preview /some/dir                  # PNG previews of sheet 1 + the lesson page
 */
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import os from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(dir, '..');
const LA = require(path.join(dir, 'la-core.js'));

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
const sets = st >= 0 ? argv[st + 1].split(',').map(Number) : Array.from({ length: LA.ASSIGNMENT_SETS }, (_, i) => i + 1);
const courses = argv.filter(a => LA.courses[a]);
const nums = argv.filter((a, i) => /^\d+$/.test(a) && !(st >= 0 && i === st + 1)).map(Number);
const targets = [];
for (const c of (courses.length ? courses : LA.courseIds))
    for (let n = 1; n <= LA.courses[c].lessons.length; n++)
        if ((!nums.length || nums.includes(n)) && existsSync(path.join(dir, LA.lessonFile(c, n)))) targets.push([c, n]);

function chrome(extra, url) {
    const profile = mkdtempSync(path.join(os.tmpdir(), 'la-chrome-'));
    try {
        return execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
            `--user-data-dir=${profile}`, '--allow-file-access-from-files', '--virtual-time-budget=10000', ...extra, url],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 256 * 1024 * 1024, timeout: 300000 });
    } finally { rmSync(profile, { recursive: true, force: true }); }
}
const url = (page, q) => `${pathToFileURL(path.join(dir, page)).href}?${q}`;
function toPng(pdf, prefix) {
    const py = [path.join(repo, '.venv/bin/python3'), 'python3'].find(p => p === 'python3' || existsSync(p));
    execFileSync(py, ['-c', `
import sys, fitz
doc = fitz.open(sys.argv[1])
for i, page in enumerate(doc):
    page.get_pixmap(dpi=70).save(f"{sys.argv[2]}-p{i + 1:02d}.png")
print(f"    {len(doc)} page(s) -> {sys.argv[2]}-pNN.png")
`, pdf, prefix], { stdio: 'inherit' });
}

let failures = 0;
if (previewDir) mkdirSync(previewDir, { recursive: true });
for (const [c, n] of targets) {
    console.log(`${LA.key(c, n)}: ${LA.info(c, n).title}`);
    mkdirSync(path.join(dir, 'assignments', c), { recursive: true });
    for (const s of sets) {
        const u = url('assignment.html', `c=${c}&n=${n}&s=${s}`);
        const dom = chrome(['--dump-dom'], u);
        if (!dom.includes('data-ready="1"')) { console.log(`  ✗ sheet ${s} did not render`); failures++; continue; }
        const name = path.basename(LA.pdfFile(c, n, s));
        const out = noPdf ? path.join(previewDir || os.tmpdir(), name) : path.join(dir, LA.pdfFile(c, n, s));
        chrome(['--no-pdf-header-footer', `--print-to-pdf=${out}`], u);
        if (!existsSync(out) || statSync(out).size < 10000) { console.log(`  ✗ sheet ${s}: the PDF was not written`); failures++; continue; }
        console.log(`  ✓ ${path.relative(repo, out)} (${Math.round(statSync(out).size / 1024)} KB)`);
        if (previewDir && s === sets[0]) toPng(out, path.join(previewDir, name.replace(/\.pdf$/, '')));
    }
    if (previewDir) {
        const dbg = path.join(previewDir, `${LA.key(c, n)}-page.pdf`);
        chrome(['--no-pdf-header-footer', `--print-to-pdf=${dbg}`], url('lesson.html', `c=${c}&n=${n}&debug=1`));
        toPng(dbg, path.join(previewDir, `${LA.key(c, n)}-page`));
    }
}
console.log(failures ? `\n${failures} problem(s).` : '\nDone.');
process.exit(failures ? 1 : 0);
