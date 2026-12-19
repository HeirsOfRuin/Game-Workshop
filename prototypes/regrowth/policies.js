// Regrowth kill gate: fixed policies. Each answers every power every season:
// where the rain goes, how the wind is steered, what seed goes where, which animal
// is called. They read the same suitability function the rules use.

import { GROUPS } from './sections.js';
import { spread, suitability, preview, isLost } from './sim.js';

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);

function totalCover(w) {
  const c = w.cover, a = new Float64Array(w.N);
  for (let i = 0; i < w.N; i++) a[i] = clamp(c.G[i] + c.F[i] + 0.6 * c.S[i] + 0.5 * (c.P[i] + c.L[i]));
  return a;
}

function argmax(w, score) {
  let best = -Infinity, k = 0;
  for (let i = 0; i < w.N; i++) if (score[i] > best) { best = score[i]; k = i; }
  return { x: w.X[k], y: w.Y[k], k };
}

// Where growth is densest (the front), smoothed over 300 m.
export function frontPoint(w) { return argmax(w, spread(w, totalCover(w), 300)); }

// The biggest bare stretch that is not yet lost, smoothed over 400 m.
export function barePoint(w) {
  const tc = totalCover(w), s = new Float64Array(w.N);
  for (let i = 0; i < w.N; i++) s[i] = isLost(w, i) ? 0 : 1 - tc[i];
  return argmax(w, spread(w, s, 400));
}

// Bare ground most at risk: recent erosion, slope and wind exposure, on ground
// that is not yet lost.
export function riskPoint(w) {
  const tc = totalCover(w), s = new Float64Array(w.N);
  for (let i = 0; i < w.N; i++) {
    s[i] = isLost(w, i) ? 0 : (1 - tc[i]) * (w.eroded[i] + 0.02 * w.slope[i] + 0.002 * (1 - w.shelter[i]));
  }
  return argmax(w, spread(w, s, 300));
}

// The group most likely to take at point k, from a list.
function bestGroup(w, k, allowed = GROUPS) {
  let best = null, bv = 0;
  for (const g of allowed) {
    const v = suitability(w, g, k).est;
    if (v > bv) { bv = v; best = g; }
  }
  return best;
}

const meanOf = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const growing = (w) => w.season !== 3;

export const POLICIES = {
  nature: () => null,

  // Ground cover, then shrubs, then trees, aimed at the biggest bare stretch.
  recipe(w) {
    const p = barePoint(w);
    const g = w.year <= 3 ? 'G' : w.year <= 7 ? 'S' : (w.season % 2 ? 'L' : 'P');
    return { rain: { x: p.x, y: p.y, r: 600, k: 0.3 }, wind: { turn: 0, band: 1 },
      seed: growing(w) ? { g, ...p } : null, call: null };
  },

  // All the rain the brush can move goes onto established growth.
  holdFront(w) {
    const p = frontPoint(w);
    const g = bestGroup(w, p.k);
    return { rain: { x: p.x, y: p.y, r: 500, k: 0.5 }, wind: { turn: 0, band: 1 },
      seed: g && growing(w) ? { g, x: p.x, y: p.y } : null, call: null };
  },

  // All the rain the brush can move goes onto the bare ground most at risk.
  frontier(w) {
    const p = riskPoint(w);
    const g = bestGroup(w, p.k);
    return { rain: { x: p.x, y: p.y, r: 600, k: 0.5 }, wind: { turn: 0, band: 1 },
      seed: g && growing(w) ? { g, x: p.x, y: p.y } : null, call: null };
  },

  // Trees from season one: pioneers, then long-lived trees from year 4.
  treesFirst(w) {
    const p = barePoint(w);
    const g = w.year >= 4 && w.season % 2 ? 'L' : 'P';
    return { rain: { x: p.x, y: p.y, r: 600, k: 0.3 }, wind: { turn: 0, band: 1 },
      seed: growing(w) ? { g, ...p } : null, call: null };
  },

  // Call animals as early as habitat allows; seed ground cover at the front.
  animalsFirst(w) {
    const p = frontPoint(w);
    const a = w.animals;
    let call = null;
    for (const k of ['pol', 'brd', 'grz', 'prd']) if (a[k] < 0.3) { call = { a: k, x: p.x, y: p.y }; break; }
    const g = bestGroup(w, p.k, ['G', 'F']);
    return { rain: { x: p.x, y: p.y, r: 500, k: 0.3 }, wind: { turn: 0, band: 1 },
      seed: g && growing(w) ? { g, x: p.x, y: p.y } : null, call };
  },

  // A sensible mixed policy, written for each section.
  reasoned(w) { return w.sectionId === 'ash' ? reasonedAsh(w) : reasonedDust(w); },

  // The cross test: each section's plan played on both sections. If one plan
  // wins both, the sections do not demand different first moves.
  ashPlan(w) { return reasonedAsh(w); },
  dustPlan(w) { return reasonedDust(w); },
};

// Ash: nitrogen first. Fixers onto the bare slopes most at risk; rain pulled off
// the steep bare ash onto growth that can drink it; ground cover follows the
// nitrogen; shrubs for perches; pioneers once there is structure; birds once there
// are perches; grazers only with predators to follow.
function reasonedAsh(w) {
  const front = frontPoint(w), risk = riskPoint(w);
  const nitHere = w.nit[front.k];
  let seed = null;
  if (growing(w)) {
    if (w.year <= 2) seed = { g: 'F', x: risk.x, y: risk.y };
    else {
      // Spring from year 4: pioneer trees wherever they would take at the front.
      const treesNow = w.year >= 4 && w.season === 0 && suitability(w, 'P', front.k).est > 0.3;
      const order = nitHere < 0.15 ? ['F'] : treesNow ? ['P'] : w.season === 2 ? ['S', 'G'] : ['G', 'S', 'F'];
      const g = bestGroup(w, front.k, order) || 'F';
      seed = { g, x: g === 'F' ? risk.x : front.x, y: g === 'F' ? risk.y : front.y };
    }
  }
  const a = w.animals;
  let call = null;
  if (a.pol < 0.3) call = { a: 'pol' };
  else if (a.brd < 0.3) call = { a: 'brd' };
  else if (w.year >= 7 && a.grz < 0.3) call = { a: 'grz' };
  else if (a.grz > 0.2 && a.prd < 0.3) call = { a: 'prd' };
  const band = w.season === 1 ? 0 : 1;
  return { rain: { x: front.x, y: front.y, r: 700, k: 0.4 }, wind: { turn: 0, band }, seed, call };
}

// Dust: wind first. Shrub belts across the wind on the upwind side, rain and snow
// onto them; ground cover in their lee; calm the wind in the growing seasons;
// grazers and predators before the Trial to keep fuel down.
function reasonedDust(w) {
  const a = w.animals;
  // The upwind belt: the west third, at the stretch with least shelter.
  const s = new Float64Array(w.N);
  for (let i = 0; i < w.N; i++) s[i] = isLost(w, i) ? 0 : (w.X[i] < w.sec.W * (0.15 + 0.08 * Math.min(w.year, 8)) ? 1 : 0) * (1 - w.shelter[i]);
  const belt = argmax(w, spread(w, s, 300));
  const lee = barePoint(w);
  let seed = null;
  if (growing(w)) {
    if (w.season === 2 || (w.year <= 3 && w.season === 0)) seed = { g: 'S', x: belt.x, y: belt.y };
    else seed = { g: w.year >= 5 && w.season === 0 ? 'P' : 'G', x: w.year >= 5 && w.season === 0 ? belt.x : lee.x, y: w.year >= 5 && w.season === 0 ? belt.y : lee.y };
  }
  let call = null;
  if (a.pol < 0.3) call = { a: 'pol' };
  else if (w.year >= 4 && a.brd < 0.3) call = { a: 'brd' };
  else if (w.year >= 6 && a.grz < 0.3) call = { a: 'grz' };
  else if (a.grz > 0.2 && a.prd < 0.3) call = { a: 'prd' };
  const band = w.season === 2 ? 1 : 0;
  const target = w.season === 3 ? belt : (w.year <= 4 ? belt : lee);
  return { rain: { x: target.x, y: target.y, r: 600, k: 0.5 }, wind: { turn: 0, band }, seed, call };
}

export const POLICY_NOTES = {
  nature: 'Nothing',
  recipe: 'Ground cover, then shrubs, then trees, everywhere',
  holdFront: 'All rain on established growth',
  frontier: 'All rain on bare ground most at risk',
  treesFirst: 'Trees from season one',
  animalsFirst: 'Animals as early as habitat allows',
  reasoned: 'A mixed policy written for each section',
  ashPlan: "Ash's plan (nitrogen first), played anywhere",
  dustPlan: "Dust's plan (wind first), played anywhere",
};

export { preview, meanOf };
