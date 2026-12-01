# {{NAME}}: working rules

{{DESCRIPTION}}

This file is read at the start of every session, so it stays short: what the
game is, how the author works, the hard rules. Decisions, measurements and
history live in `docs/` and are read when the work touches them. (Colony of
Adalia's sessions began by reading about 100 KB of docs before any work; the
fix was to split what is in force from what is history.)

## Read first, every session
1. `docs/STATUS.md`: what was just done, what waits on the author, what is next.
2. `docs/SPEC.md`: the design, the decisions in force and the **Rejected**
   list. Do not re-propose anything on it.
3. Whatever else the work touches: `docs/DESIGN.md` (architecture, as built),
   `docs/KILLGATE.md` (what the numbers showed, open faults), a `FRAME-*.md`.

## Who you are working for
- The author designs and plays; they do not read the code. Answer first, in
  plain words: what changed in the game, not which functions moved.
- Ask when the decision is the author's: look, balance, story, what goes in.
  Do the obvious engineering yourself.
- Show, do not claim: screenshots for anything visual, tests and numbers (with
  run counts) for the rest. Say which checks ran, what you could not check, and
  what did not reproduce.

## Hard rules
- Built with the HeirsOfRuin game-building skills (`Game-Workshop/skills/`).
  Read `game-building/SKILL.md` before writing game logic. Skipping a stage is
  allowed; skipping it silently is not.
- Every commit runs `npm run check` first. Read each check's verdict line, not
  only its exit code. Stage files by name, never `git add -A`.
- Update `docs/STATUS.md` in the same commit: add what was done, delete what is
  no longer true, keep it under about 40 lines.
- A bug fix comes with a test that fails on the old code and passes on the new.
  To prove it, copy the fix aside and restore the old file; never `git stash`.
- Change only what was asked. A fault seen in passing goes in STATUS.md as an
  open item, not into the diff.
- Saves are contracts: versioned, migrated, a fixture for every shipped version.
- Decisions and rejections go in the SPEC's dated tables with the author's
  words quoted. Only the author makes a rule; a preference said once about one
  thing is not a rule about everything.
- Scratch files are `tools/_*.mjs` or `*.tmp.*` and are never committed.
  `dist/`, `out/`, `release/` are output and never committed.
- Do not open a pull request unless the author asks.

## Running and testing
- `npm run check`: everything that must be green before a commit.
- (Add the gate, the bot batch and which check goes with which kind of change.)

## Traps and lessons
<!-- One or two lines each, added when something cost a round of fixes:
     what happened, and the rule that stops it happening again. -->

Write for a reader who was not there: plain words, the failure behind each
rule, the number that was measured. If this file contradicts what the author
says now, the author wins; update this file.
