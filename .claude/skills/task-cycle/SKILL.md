---
name: task-cycle
description: Run the test-first cycle for one Vikunja task (VK-<n>) in this repository - check approval, export the task, write failing tests, implement, verify, record evidence, hand over, and re-export at close. Use whenever the architect asks to work on, start, continue, finish or close a VK task.
---

# Task cycle

The architect owns the plan, the approval and the commit. You own the export, red, green and the record.

## 1. Load

- Read `VK-<n>` from Vikunja (title, description, labels, comments).
- This is step 7 of the workflow (`AGENTS.md`). It needs both labels: `approved` (the task) and `plan-approved` (the plan in `docs/tasks/VK-<n>.md`). Either missing → **stop** and say which; no plan yet → offer `task-to-plan`. The `guard-approval` hook blocks edits under `src/` and `tests/` anyway.
- Work on the task branch `feature|bugfix/<year>/VK<n>-<slug>` from `integration`; create it if it does not exist.
- Follow the approved plan step by step; tick each step and add a line to its *Execution log*. A step that no longer fits the code → stop and ask, do not improvise.
- Run `node --env-file=.env tools/export-task.mjs VK-<n>`. Quote its output line.
- No Vikunja on this machine → read `docs/tasks/VK-<n>.md` instead; the exported block is the plan. Say that you worked from the export.
- Read the README of every module the plan names, and any ADR it references.

## 2. Red

- One or more tests per acceptance criterion. Name each test after the criterion it proves; fill the *Criteria → tests* table.
- Run only the new tests. They must **fail for the right reason** (assertion or missing member, not a typo or a broken fixture).
- Paste the relevant failing output under *Red evidence*.

## 3. Green

- Write the minimum code that passes. Follow the module README and `docs/agentic-patterns.md`.
- Run `./verify.ps1` (Windows) or `./verify.sh`. It must end with `VERIFY: PASS`.
- Paste the summary lines under *Green evidence*.

## 4. Record

In `docs/tasks/VK-<n>.md`, below the export markers (never inside them):
- *Files changed*: path + one line on why.
- *Deviations from plan*: anything done differently, and why. Empty is fine; omitted is not.
- *Open questions*: what the architect must decide.
- *Metrics*: fill "Agent finished".

Update the README of each module whose public surface or invariants changed.
If the Vikunja MCP is available, add a comment to the task with a 3-line summary and the path of the task file.

## 5. Hand over

Stop. Reply with: what changed (3–5 lines), the criteria → tests checklist, and the exact commands:

```bash
git add <paths>
git commit -m "VK-<n>: <imperative summary>"
```

Never run them yourself.

## 6. Close (only when the architect asks)

- Check the task is done in Vikunja. If not, say so and stop.
- Re-run the export: the file now carries the final status, every decision and every commit link.
- Fill the remaining *Metrics* from the architect's answers (iterations, approval date).
- Hand over `git add docs/tasks/VK-<n>.md` and `git commit -m "VK-<n>: close task record"`.
