#!/usr/bin/env node
/* Builds reading/pdf/reading-NN-<slug>.pdf by printing print.html?n=NN in headless Chrome.
 *
 *   node reading/tools/build-pdfs.mjs              # all passages
 *   node reading/tools/build-pdfs.mjs 3 17 42      # just these
 *   node reading/tools/build-pdfs.mjs --level 2    # passages 11–20
 *
 * Needs Google Chrome (set CHROME=/path/to/chrome to override). Works offline.
 */
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, unlinkSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RD = require(path.join(dir, 'rd-core.js'));
for (const f of RD.files) {
    const file = path.join(dir, f);
    if (existsSync(file)) vm.runInNewContext(readFileSync(file, 'utf8'), { RD }, { filename: file });
}

const CHROME = process.env.CHROME || [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].find(existsSync);
if (!CHROME) { console.error('Google Chrome not found. Set CHROME=/path/to/chrome'); process.exit(1); }

const argv = process.argv.slice(2);
const li = argv.indexOf('--level');
let ids = argv.filter((a, i) => /^\d+$/.test(a) && i !== li + 1).map(Number);
if (li >= 0) { const lv = +argv[li + 1]; ids = ids.concat(RD.list().filter(p => RD.level(p.n) === lv).map(p => p.n)); }
if (!ids.length) ids = RD.list().map(p => p.n);

const outDir = path.join(dir, 'pdf');
mkdirSync(outDir, { recursive: true });

let failures = 0;
for (const n of ids) {
    const p = RD.passages[n];
    if (!p) { console.log(`✗ passage ${n} does not exist`); failures++; continue; }
    const out = path.join(dir, RD.pdfFile(p));
    // Drop any older PDF for this passage (e.g. after a slug change).
    for (const f of readdirSync(outDir)) if (f.startsWith(`reading-${RD.pad2(n)}-`) && path.join(outDir, f) !== out) unlinkSync(path.join(outDir, f));
    const profile = mkdtempSync(path.join(os.tmpdir(), 'rd-chrome-'));
    try {
        execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
            `--user-data-dir=${profile}`, '--allow-file-access-from-files', '--virtual-time-budget=10000',
            '--no-pdf-header-footer', `--print-to-pdf=${out}`, `${pathToFileURL(path.join(dir, 'print.html')).href}?n=${n}`],
        { stdio: 'ignore', timeout: 120000 });
    } catch (e) { /* checked below */ } finally { rmSync(profile, { recursive: true, force: true }); }
    if (!existsSync(out) || statSync(out).size < 10000) { console.log(`✗ ${n}: the PDF was not written`); failures++; continue; }
    console.log(`✓ ${path.relative(dir, out)} (${Math.round(statSync(out).size / 1024)} KB)`);
}
console.log(failures ? `\n${failures} problem(s).` : '\nDone.');
process.exit(failures ? 1 : 0);
