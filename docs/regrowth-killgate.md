# Regrowth: kill gate

Stage 2 for `docs/regrowth-spec.md`. The model, the commands and how to rerun
everything are in `prototypes/regrowth/README.md`. Run 2026-12-19, three rounds.
Round 3 is the result; rounds 1 and 2 are kept below as the record.

## Verdict: passed (round 3)

Each section now demands its own plan, and the grass-shrub-tree recipe solves
neither. Two things are left open: one power (calming the wind) earns nothing on
either section, and the two sections are far apart in difficulty until you set a
win target.

| Gate (from the spec) | Round 3 result |
|---|---|
| Nature alone fails the Trial on most seeds | **Pass.** Ash 3.0% restored, Dust 0.0%. |
| Each section's plan is best at home and loses away | **Pass, both ways.** Ash's plan: 80.0% on Ash, 0.5% on Dust. Dust's plan: 36.0% on Dust, 5.0% on Ash. Every gap is 30 points or more against noise floors under 10. |
| The best simple policy differs by section | **Pass.** Ash: hold the front, 14.0%. Dust: reach the frontier, 25.0%. |
| The recipe (ground cover, shrubs, trees) wins both | **Pass: it wins neither.** 0.0% on Ash, 12.5% on Dust. |
| A win is reachable but not trivial | **Pass, pending your target.** Good play restores 80.0% (Ash) and 36.0% (Dust). Ash is far easier; that is a tuning job once you give the target. |
| Results hold at double the grid resolution | **Pass.** 0 of 18 restored rates move beyond noise at 50 m. Ash's erosion bias shrank from 1 to 2% of ground to 0.3 to 1.7%. |
| Nothing is decoration | **Pass, with one weak power.** Every rule and power changes the end state; replays are byte-identical. Calming the wind is worth nothing measurable to either plan. |

## Round 3 tables (200 seeds a policy, 100 m spacing)

Restored, holding and failed are grades at the end of the Trial; "bedrock" is a
section lost before it (more than 25% of its ground gone). ± is one standard
error. Cover is mean ground protection at the end (0 to 1).

### Ash

| Policy | Restored | Holding | Failed | Bedrock | Cover | Lost ground |
|---|---|---|---|---|---|---|
| Nature alone | 3.0% ±1.2 | 40.0% ±3.5 | 57.0% ±3.5 | 56.5% | 0.43 | 0.23 |
| The recipe | 0.0% ±0.5 | 15.0% ±2.5 | 85.0% ±2.5 | 84.0% | 0.41 | 0.25 |
| Hold the front | 14.0% ±2.5 | 70.5% ±3.2 | 15.5% ±2.6 | 11.5% | 0.48 | 0.16 |
| Reach the frontier | 8.5% ±2.0 | 85.0% ±2.5 | 6.5% ±1.7 | 6.5% | 0.50 | 0.17 |
| Trees first | 0.0% ±0.5 | 14.5% ±2.5 | 85.5% ±2.5 | 85.0% | 0.41 | 0.25 |
| Animals first | 8.0% ±1.9 | 68.5% ±3.3 | 23.5% ±3.0 | 21.5% | 0.50 | 0.18 |
| **Ash's plan** | **80.0% ±2.8** | 17.0% ±2.7 | 3.0% ±1.2 | 1.0% | 0.61 | 0.06 |
| Dust's plan, on Ash | 5.0% ±1.5 | 51.5% ±3.5 | 43.5% ±3.5 | 42.0% | 0.47 | 0.21 |

### Dust

| Policy | Restored | Holding | Failed | Bedrock | Cover | Lost ground |
|---|---|---|---|---|---|---|
| Nature alone | 0.0% ±0.5 | 39.5% ±3.5 | 60.5% ±3.5 | 38.0% | 0.34 | 0.17 |
| The recipe | 12.5% ±2.3 | 44.0% ±3.5 | 43.5% ±3.5 | 28.5% | 0.39 | 0.13 |
| Hold the front | 1.0% ±0.7 | 30.5% ±3.3 | 68.5% ±3.3 | 58.0% | 0.34 | 0.21 |
| Reach the frontier | 25.0% ±3.1 | 33.5% ±3.3 | 41.5% ±3.5 | 25.5% | 0.41 | 0.12 |
| Trees first | 0.0% ±0.5 | 38.0% ±3.4 | 62.0% ±3.4 | 42.0% | 0.33 | 0.17 |
| Animals first | 0.0% ±0.5 | 34.0% ±3.3 | 66.0% ±3.3 | 43.0% | 0.33 | 0.18 |
| **Dust's plan** | **36.0% ±3.4** | 28.5% ±3.2 | 35.5% ±3.4 | 21.5% | 0.48 | 0.12 |
| Ash's plan, on Dust | 0.5% ±0.5 | 24.0% ±3.0 | 75.5% ±3.0 | 66.0% | 0.34 | 0.23 |

### What each power is worth (each section's plan, one power removed)

| Power removed | Ash restored | Dust restored |
|---|---|---|
| None | 80.0% ±2.8 | 36.0% ±3.4 |
| Moving rain (both brush and holding back) | **46.5% ±3.5** | 37.0% ±3.4 (Dust's plan leaves rain alone) |
| Holding rain back only | **65.5% ±3.4** | 37.0% ±3.4 |
| Seed | **12.5% ±2.3** | **26.0% ±3.1** |
| Seed in patches instead of lines | 80.0% (Ash's plan uses patches) | **15.5% ±2.6** |
| Calling animals | 76.5% ±3.0 (end cover −0.058, real) | **28.0% ±3.2** |
| Calming the wind | 80.0% ±2.8 (nothing) | 36.0% (Dust's plan does not calm) |
| All powers | 3.0% ±1.2 | 0.0% ±0.5 |

### Grid resolution (same seeds, 100 m against 50 m)

| Section | Restored rates within noise | Paired change in end cover at 50 m | Paired change in lost ground at 50 m |
|---|---|---|---|
| Ash | 9 of 9 | +0.007 to +0.015 | −0.017 to +0.002 |
| Dust | 9 of 9 | +0.000 to +0.007 | −0.002 to −0.000 |

## What round 3 says

1. **The two sections now ask for different first moves.** Ash: nitrogen-fixers
   first, rain pulled off the steep ash in autumn. Dust: windbreaks laid as lines
   across the wind, rain left alone. Each plan loses away from home by 30 points
   or more.
2. **Rain earns its place, on Ash.** The Ash plan's first rain use (pulled onto
   the front every season) was worth nothing; six alternatives were tested on
   100 paired seeds. Pulling autumn rain off the steep bare ash onto gentle,
   growing ground raised Ash from 44% to 61%; pulling rain onto bare ground in
   spring dropped it to 26%. With that and holding spring rain for summer, rain is
   worth 33.5 points on Ash. On Dust no use of rain beat leaving it alone: on dry
   land the right answer is not to move it. That is a decision, not a dead power.
3. **Lines matter on Dust.** The same seed laid as patches instead of lines drops
   Dust's plan from 36.0% to 15.5%. Shelter switched off drops it to about 30%
   (40-seed check).
4. **Calling animals now matters.** Predators and long-distance seed birds come
   only when called: without calls Dust's plan falls from 36.0% to 28.0%.
5. **Steered wind has a real cost, and nothing yet pays for it.** Calming the
   young belts on Dust pushed wind onto open ground and cost 18 points on a
   40-seed check, so Dust's plan does not calm; on Ash calming the front in summer
   is worth nothing. The one power that is not best anywhere.
6. **Fire is Dust's main threat.** With fire switched off, Dust's plan restores
   93% (40-seed check). Dense grass after a good run burns at the Trial.
7. **Long-lived trees still never establish** within a section's 15 years.

## Open, for your decision

| # | Item | Recommendation |
|---|---|---|
| 1 | **Win target.** Good play restores 80% of Ash and 36% of Dust. Your other games aim at about 30% for strategic play. | Give a target per section, or one for all; Ash may be the tutorial section and stay easier. |
| 2 | **Calming the wind** earns nothing. Options: it also slows a fire's spread (a use in the fire season); or cut it and keep only turning the wind. | Try the fire use first; cut it if it still earns nothing. |
| 3 | **Fire on Dust** decides most losses. Grazers and predators are the only fuel control now. | Measure firebreaks (a line of bare or green ground) before adding a power. |

## Round 2 record (superseded by round 3)

Kept as measured, because round 3's changes answer it.

### Round 2 tables (200 seeds a policy, 100 m spacing)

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

### What round 2's numbers said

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

### Round 3 proposals (approved and built; see the top of this file)

| # | Change | Why | Recommendation |
|---|---|---|---|
| 1 | **Wind is steered, not made**, like rain: calming it in one place strengthens it elsewhere | Removes the free slider (finding 3) and makes windbreaks the only way to protect a wide area | Yes |
| 2 | **A line brush for seeding**: plant along a line across the wind, not in a blob | Windbreaks are lines; a blob of shrubs is fuel, not shelter (finding 2) | Yes |
| 3 | **Prairie shrubs hardier and faster; shelter reaches 10 to 20 heights downwind** | Belts must work inside a section's 15 years | Yes, then measure |
| 4 | **Rain also moves in time**: hold back part of a wet season for the dry one | Gives rain a good use on dry land (finding 4) | Worth trying; it changes the feel, so your call |
| 5 | **Some animals come only when called**: predators and long-distance seed birds | Makes the call a real decision (finding 5); wolves back in Yellowstone were brought back | Yes |
| 6 | Fix Ash's erosion grid bias (smooth the flow before it cuts) | The resolution test's one systematic gap | Yes, engine work |
| 7 | Dust's judgement: whether a restored prairie must have its windbreaks or shrubs | Finding 6. This one sets what "restored" means, so it is yours | Your call |

## How it got here (rounds 0 to 2)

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

**Round 3** (the tables at the top): the six approved changes (wind steered not
made, line seeding, hardier prairie shrubs and height-based shelter, rain held
back a season, predators and seed birds only when called, flow smoothed before it
cuts). Then two plan fixes found by checking the bots before the design: Dust's
plan plants its weakest belt each time and does not calm the wind (it had waited
for each belt to finish, and calming cost it 18 points); Ash's plan uses rain as
measured in finding 2. The first round-3 run, before those fixes, had Ash's plan
at 38.5% and Dust's at 10% (40 seeds).

Every tuned number is judgement, unsourced, in `prototypes/regrowth/sections.js`.

## Costs

200 seeds of 9 policies on one section: about 5 minutes on one core at 100 m,
about 25 minutes at 50 m (round 3's extra spreading made both about half again slower). `inert.mjs` about 30 seconds; `ablate.mjs` about 10 minutes.
