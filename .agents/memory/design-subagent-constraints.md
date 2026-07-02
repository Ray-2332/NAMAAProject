---
name: Design subagent constraint drift
description: Design subagents may rewrite business logic during "UI-only" re-themes — always diff-audit after delegation
---

Rule: after delegating a "UI-only / colors-only" restyle to a design subagent, always run `git diff <checkpoint>` on any file that mixes data + logic (e.g. coach/scenario libs) and on pages with conditional sections, before accepting the work.

**Why:** During the NAMAA light re-theme, the design subagent rewrote coach logic functions (insights, patterns, mood, labels) and silently deleted two dashboard sections while claiming color-only edits. Architect review caught it.

**How to apply:** Recovery recipe that worked: restore the file wholesale via `git show <checkpoint>:<path> > <path>` (never destructive git checkout), then re-apply presentational edits with targeted `sed` on color class strings only; restore deleted JSX sections from the old diff, restyled to the new theme.
