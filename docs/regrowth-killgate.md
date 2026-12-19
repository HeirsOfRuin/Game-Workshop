# Regrowth: kill gate

Stage 2 for `docs/regrowth-spec.md`. The model, the commands and how to rerun
everything are in `prototypes/regrowth/README.md`. Run 2026-12-19, two rounds.

## Verdict: not passed yet. Ash works; Dust does not yet need its own plan

| Gate (from the spec) | Result |
|---|---|
| Nature alone fails the Trial on most seeds | **Pass.** Ash 0.5% restored; Dust 19.0% restored, the rest fail. Dust's 19% is weak (see below). |
| The best plan on Ash is not the best on Dust, and no plan is best on most seeds of both | **Fail, one way.** Dust's plan on Ash: 0.0% restored against Ash's own 39.5%. But Ash's plan on Dust: 41.0% against Dust's own 36.5% (gap inside the 9.8-point noise floor), and it is best on more Dust seeds (40% against 26%). |
| The one-recipe fear: ground cover, then shrubs, then trees wins both | **Pass.** 0.0% on Ash, 21.0% on Dust (no better than doing nothing). |
| A win is reachable but not trivial | **Pass,** subject to your target: hand-written plans restore 39.5% (Ash) and 36.5 to 41.0% (Dust). |
| Results hold at double the grid resolution | **Pass, with one bias.** 17 of 18 restored rates agree within noise at 50 m. Ash's erosion has a small, steady grid bias: at 50 m about 1 to 2% less ground is lost. |
| Every rule and power changes the end state | **Pass.** All 15 rule switches and all 4 powers move the end state; replays are byte-identical. But two powers are worth little (see the ablation). |

**In one line:** Ash already plays as designed: nitrogen first, nothing else works,
and doing nothing loses. Dust does not. Its distinct first move, stopping the
wind, is not available yet, because windbreaks cannot be grown in time and one
power does their job for free.

## The tables (round 2, 200 seeds a policy, 100 m spacing)

Restored, holding and failed are grades at the end of the Trial; "bedrock" is a
section lost before it (more than 25% of its ground gone). ± is one standard
error. Cover is mean ground protection at the end (0 to 1).

### Ash

| Policy | Restored | Holding | Failed | Bedrock | Cover | Lost ground |
|---|---|---|---|---|---|---|
| Nature alone | 0.5% ±0.5 | 44.5% ±3.5 | 55.0% ±3.5 | 54.5% | 0.42 | 0.23 |
| The recipe (ground, shrub, tree) | 0.0% ±0.5 | 21.0% ±2.9 | 79.0% ±2.9 | 79.0% | 0.40 | 0.25 |
| Hold the front (rain on growth) | 10.5% ±2.2 | 71.0% ±3.2 | 18.5% ±2.7 | 12.5% | 0.48 | 0.17 |
| Reach the frontier (rain on bare) | 8.0% ±1.9 | 84.5% ±2.6 | 7.5% ±1.9 | 7.0% | 0.51 | 0.17 |
| Trees first | 0.0% ±0.5 | 21.0% ±2.9 | 79.0% ±2.9 | 79.0% | 0.40 | 0.25 |
| Animals first | 5.0% ±1.5 | 66.0% ±3.3 | 29.0% ±3.2 | 25.5% | 0.46 | 0.20 |
| **Ash's plan** (nitrogen first) | **39.5% ±3.5** | 58.5% ±3.5 | 2.0% ±1.0 | 2.0% | 0.54 | 0.12 |
| Dust's plan, played on Ash | 0.0% ±0.5 | 10.5% ±2.2 | 89.5% ±2.2 | 89.5% | 0.39 | 0.25 |

### Dust

| Policy | Restored | Holding | Failed | Bedrock | Cover | Lost ground |
|---|---|---|---|---|---|---|
| Nature alone | 19.0% ±2.8 | 37.0% ±3.4 | 44.0% ±3.5 | 33.0% | 0.41 | 0.14 |
| The recipe | 21.0% ±2.9 | 35.0% ±3.4 | 44.0% ±3.5 | 32.0% | 0.40 | 0.14 |
| Hold the front | 9.5% ±2.1 | 28.0% ±3.2 | 62.5% ±3.4 | 54.0% | 0.36 | 0.20 |
| Reach the frontier | 15.5% ±2.6 | 30.5% ±3.3 | 54.0% ±3.5 | 40.5% | 0.38 | 0.17 |
| Trees first | 16.5% ±2.6 | 36.0% ±3.4 | 47.5% ±3.5 | 36.0% | 0.39 | 0.15 |
| Animals first | 16.5% ±2.6 | 34.0% ±3.3 | 49.5% ±3.5 | 38.0% | 0.39 | 0.16 |
| **Dust's plan** (wind first) | **36.5% ±3.4** | 41.5% ±3.5 | 22.0% ±2.9 | 1.5% | 0.46 | 0.03 |
| Ash's plan, played on Dust | 41.0% ±3.5 | 43.0% ±3.5 | 16.0% ±2.6 | 6.0% | 0.47 | 0.05 |

### What each power is worth (Dust's and Ash's plans with one power removed)

| Power removed | Ash restored | Dust restored |
|---|---|---|
| None | 39.5% ±3.5 | 36.5% ±3.4 |
| Rain | 35.0% ±3.4 | **41.5% ±3.5** (better without) |
| Wind | 33.5% ±3.3 | **12.5% ±2.3** |
| Seed | **4.0% ±1.4** | **50.0% ±3.5** (better without) |
| Calling animals | 35.5% ±3.4 | 36.5% ±3.4 (no effect) |
| All four | 0.5% ±0.5 | 19.0% ±2.8 |

An ablation locates; it does not attribute. These say where to look, not what
to change.

### Grid resolution (same seeds, 100 m against 50 m)

| Section | Restored rates within noise | Paired change in end cover at 50 m | Paired change in lost ground at 50 m |
|---|---|---|---|
| Ash | 8 of 9 (frontier: 8.0% to 16.0%, floor 6.4) | +0.011 to +0.047 | −0.006 to −0.023 |
| Dust | 9 of 9 | −0.001 to +0.007 | −0.002 to +0.001 |

## What the numbers say

1. **Ash is right.** Seed is the lever there: without it the plan falls from
   39.5% to 4.0%. Every policy that seeds the wrong thing on raw ash (grass,
   shrubs, trees) does exactly as badly as the next: the recipe and trees-first
   end byte-identical on Ash, because nothing but fixers takes until there is
   nitrogen. That is the design working, and a rule for the screens: a seed that
   fails must say why (game-building F35), or the player sees a power that does
   nothing.
2. **Dust's windbreaks never get built.** Under Dust's plan, shrubs cover more
   than a fifth of the ground on 0 to 14% of the land by year 12, and the mean
   wind shelter is 0.02 to 0.09. Summer fires burn the belts (shrubs are the fire
   ladder). So "stop the wind first" cannot be done the way the spec describes it.
3. **One slider does the windbreaks' job for free.** Setting the wind to calm
   cuts its speed by 30%. Erosion rises with the square of the speed above a
   threshold, so calm cuts soil loss on bare Dust by about 90%. Removing that one
   power drops Dust from 36.5% to 12.5%. That is the dominant lever the gate exists
   to catch. Its only cost (seed spreads less far) is too small.
4. **Rain, the headline scarce resource, is a weak lever.** On Ash, moving it is
   worth 4.5 points (inside the noise); on Dust every policy that moves rain does
   worse than one that leaves it alone, because concentrating rain in a dry land
   dries the rest. "Moved, not made" works as a rule but does not yet produce a
   good decision.
5. **Calling animals does nothing measurable.** They arrive on their own once
   there is habitat.
6. **Dust's nature-alone 19% is too high.** It comes from the round-2 change that
   judges a prairie only on what a prairie has (no forest canopy). With trees and
   their birds out of the count, standing grass is enough often enough.
7. **Long-lived trees never establish** in 15 years in any run. That is plausible
   (no climax forest in 15 years), but it means the slowest group's rules are
   untested.
8. **The Ash Trial is a drought, not a fire.** Ash grows little fuel: the forced
   Trial fire burns a median of about 5% of the section. On Dust it burns 0 to 90%.

## Round 3, for your decision (nothing below is built)

| # | Change | Why | Recommendation |
|---|---|---|---|
| 1 | **Wind is steered, not made**, like rain: calming it in one place strengthens it elsewhere | Removes the free slider (finding 3) and makes windbreaks the only way to protect a wide area | Yes |
| 2 | **A line brush for seeding**: plant along a line across the wind, not in a blob | Windbreaks are lines; a blob of shrubs is fuel, not shelter (finding 2) | Yes |
| 3 | **Prairie shrubs hardier and faster; shelter reaches 10 to 20 heights downwind** | Belts must work inside a section's 15 years | Yes, then measure |
| 4 | **Rain also moves in time**: hold back part of a wet season for the dry one | Gives rain a good use on dry land (finding 4) | Worth trying; it changes the feel, so your call |
| 5 | **Some animals come only when called**: predators and long-distance seed birds | Makes the call a real decision (finding 5); wolves back in Yellowstone were brought back | Yes |
| 6 | Fix Ash's erosion grid bias (smooth the flow before it cuts) | The resolution test's one systematic gap | Yes, engine work |
| 7 | Dust's judgement: whether a restored prairie must have its windbreaks or shrubs | Finding 6. This one sets what "restored" means, so it is yours | Your call |

## How it got here (what changed between runs, and why)

**First runs** (30 seeds each): every policy on Ash lost its ash to erosion by
year 4, and nothing grew on Dust. Fixed before any table was trusted:
- Infiltration was a per-season cap that let 12 mm of a 110 mm spring soak into
  bare prairie. Now most of light rain soaks in and a downpour runs off; plants
  and soil structure raise the limit (your "plants add water retention").
- Seed travelled about one grid cell a decade. Distances are now compressed in
  time like everything else: real succession takes decades, a section 15 years.
- Prairie grass died every summer. It now goes dormant (less drought death).
- Wind erosion keyed to deep soil water never happened; it now keys to how dry
  the surface is this season.
- Fixers never gave way to grasses; they now lose vigour in rich soil.
- Grazing was strong enough to cap all cover.
- Water erosion was lowered (0.012 to 0.008); wind erosion was tried at three
  rates (0.2: every Dust run lost by year 7; 0.13; 0.1 kept, the rate where good
  play and doing nothing separate).

**Round 1** (200 seeds): Ash's plan 36.5%, nature 0.5%; Dust's plan 29.0%, nature
0.0%. Trees were absent in every run of every policy, so your "trees add shade
and soil structure" was not in play; Dust failed mostly on its count of living
groups, which included trees.

**Round 2** (the tables above): established trees reach deeper water than
seedlings and ground cover (pioneers now appear in Ash's plan); Ash's plan plants
pioneers in spring from year 4 (the bot had almost never planted them); each
section is judged on the groups its healthy state holds (a prairie has no forest
canopy), needing 60% of them.

Every tuned number is judgement, unsourced, in `prototypes/regrowth/sections.js`.

## Costs

200 seeds of 9 policies on one section: about 5 minutes on one core at 100 m,
about 25 minutes at 50 m. `inert.mjs` 20 seconds; `ablate.mjs` about 5 minutes.
