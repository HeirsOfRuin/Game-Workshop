// File-size check. node tools/size-check.mjs [--max=3000] [--warn=2500] [dirs...]
//
// Big files rot fast when an agent writes them: edits land in the wrong one of
// three near-identical blocks, and whole-file rewrites quietly drop things.
// Fails on any source file over --max lines; names every file over --warn so it
// is split BEFORE the next feature goes in, not after. Counts .js .mjs .ts .tsx
// .jsx .css under src/ (or the dirs given); skips node_modules, dist, out,
// release and generated files (a first line containing "generated").
//
// The last line is the verdict, and it is printed whether it passes or fails:
// a check that exits 0 without printing its verdict proved nothing.

import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => Number(args.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d);
const MAX = opt('max', 3000), WARN = Math.min(opt('warn', 2500), MAX);
const dirs = args.filter((a) => !a.startsWith('--'));
if (!dirs.length) dirs.push('src');
const SKIP = new Set(['node_modules', 'dist', 'out', 'release', '.git']);
const EXT = /\.(m?js|tsx?|jsx|css)$/;

async function walk(d) {
  const out = [];
  let names;
  try { names = await readdir(d); } catch { return out; }
  for (const n of names) {
    if (SKIP.has(n)) continue;
    const p = join(d, n);
    if ((await stat(p)).isDirectory()) out.push(...await walk(p));
    else if (EXT.test(n)) out.push(p);
  }
  return out;
}

const rows = [];
let counted = 0;
for (const d of dirs) for (const f of await walk(d)) {
  const text = await readFile(f, 'utf8');
  if (/generated/i.test(text.slice(0, text.indexOf('\n') + 1))) continue;
  counted++;
  const lines = text.split('\n').length;
  if (lines > WARN) rows.push([lines, relative('.', f)]);
}
rows.sort((a, b) => b[0] - a[0]);
let over = 0;
for (const [n, f] of rows) {
  if (n > MAX) { over++; console.log(`!! ${f}: ${n} lines (limit ${MAX}): split it`); }
  else console.log(`-- ${f}: ${n} lines (within ${MAX - n} of the limit): split before adding to it`);
}
if (!counted) { console.log(`size-check: FAIL, no source files found under ${dirs.join(', ')}`); process.exit(1); }
console.log(`size-check: ${over ? 'FAIL' : 'ok'}, ${counted} files, ${over} over the ${MAX}-line limit, ${rows.length - over} more within ${MAX - WARN} lines of it`);
process.exit(over ? 1 : 0);
