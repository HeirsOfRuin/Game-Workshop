// Regrowth kill gate. node gate.mjs [runs=200] [dx=100] [--sections ash,dust] [--policies a,b]
// Prints, for each section and policy: grades, how runs failed, end-state axes,
// and which policy is best seed by seed. Every rate carries its standard error.

import { play } from './sim.js';
import { POLICIES, POLICY_NOTES } from './policies.js';
import { pct, summarize, noiseFloor } from './stats.js';
import { writeFileSync, mkdirSync } from 'node:fs';

const args = process.argv.slice(2);
const flag = (name, d) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : d; };
const pos = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const runs = +(pos[0] ?? 200), dx = +(pos[1] ?? 100);
const sections = flag('sections', 'ash,dust').split(',');
const policies = flag('policies', Object.keys(POLICIES).join(',')).split(',');
const tuning = JSON.parse(flag('tuning', '{}'));
const out = flag('out', null);

const rank = { restored: 2, holding: 1, failed: 0 };
const results = {};
const t0 = Date.now();
for (const sec of sections) {
  results[sec] = {};
  for (const pol of policies) {
    const rows = [];
    for (let s = 1; s <= runs; s++) {
      const w = play(sec, s, POLICIES[pol], { dx, tuning });
      rows.push({ seed: s, ...w.result });
    }
    results[sec][pol] = rows;
    process.stderr.write(`  ${sec} ${pol} done (${((Date.now() - t0) / 1000).toFixed(0)} s)\n`);
  }
}

const f2 = (v) => v.toFixed(2);
console.log(`\nRegrowth kill gate: ${runs} seeds a policy, grid spacing ${dx} m\n`);
for (const sec of sections) {
  console.log(`## ${sec.toUpperCase()}\n`);
  console.log('| Policy | Restored | Holding | Failed | of which bedrock | Cover | Lost ground | Groups | Year ended |');
  console.log('|---|---|---|---|---|---|---|---|---|');
  for (const pol of policies) {
    const r = results[sec][pol], n = r.length;
    const k = (g) => r.filter((x) => x.grade === g).length;
    const bed = r.filter((x) => x.why === 'bedrock').length;
    const cov = summarize(r.map((x) => x.cover)), lost = summarize(r.map((x) => x.lost));
    const grp = summarize(r.map((x) => x.groups)), yr = summarize(r.map((x) => x.year));
    console.log(`| ${pol} | ${pct(k('restored'), n)} | ${pct(k('holding'), n)} | ${pct(k('failed'), n)} | ${pct(bed, n)} | ${f2(cov.mean)} (p10 ${f2(cov.p10)}, p90 ${f2(cov.p90)}) | ${f2(lost.mean)} | ${grp.mean.toFixed(1)} | ${yr.mean.toFixed(1)} |`);
  }
  // Best policy seed by seed: highest grade, then cover. Ties share the win.
  const best = Object.fromEntries(policies.map((p) => [p, 0]));
  for (let s = 0; s < runs; s++) {
    const score = (p) => rank[results[sec][p][s].grade] * 10 + results[sec][p][s].cover;
    const top = Math.max(...policies.map(score));
    const winners = policies.filter((p) => score(p) === top);
    for (const p of winners) best[p] += 1 / winners.length;
  }
  console.log(`\nBest seed by seed (grade, then cover): ${policies.map((p) => `${p} ${(100 * best[p] / runs).toFixed(0)}%`).join(', ')}`);
  const rr = (p) => results[sec][p].filter((x) => x.grade === 'restored').length / runs;
  const top = [...policies].sort((a, b) => rr(b) - rr(a));
  if (top.length > 1) {
    console.log(`Top by restored rate: ${top[0]} ${(100 * rr(top[0])).toFixed(1)}% vs ${top[1]} ${(100 * rr(top[1])).toFixed(1)}%; noise floor ${noiseFloor(rr(top[0]), runs, rr(top[1]), runs).toFixed(1)} points\n`);
  }
}
console.log('Policies: ' + policies.map((p) => `${p} = ${POLICY_NOTES[p]}`).join('; '));
console.log(`\n${((Date.now() - t0) / 1000).toFixed(0)} s`);
if (out) {
  mkdirSync('out', { recursive: true });
  writeFileSync(out, JSON.stringify({ runs, dx, tuning, results }));
}
