---
name: bugfix
description: Fix a bug end to end in this repository - from a reported problem to a verified fix handed over for commit. Makes sure a VK task exists and is approved, creates the bugfix branch from integration, reproduces the bug with a failing test, lets the architect choose when several fixes exist, fixes it, runs verify and records the evidence in the task file. Use for "fix VK-<n>", "this is broken: ...", "reproduce and fix". For analysis without a fix use task-to-plan; for a review use pr-review.
---

# Bugfix

A bug is fixed when a test that failed because of it now passes, and `verify` is green. Everything else is a claim.

## 1. Context

Collect, asking only for what is missing:

- **Task.** `VK-<n>` of the bug. No task yet → draft it in English for the architect: title, *Observed*, *Expected*, *Steps to reproduce*, acceptance criteria (AC1: the reproduction no longer fails; AC2: no regression in `./verify.ps1`). Create it in Vikunja (workflow step 2); the architect sets `approved`. A bugfix follows the same workflow as any task (`AGENTS.md`): locate the bug while planning (step 3 below feeds the plan), and write the reproducing test and the fix only once the architect has set `plan-approved` — the `guard-approval` hook blocks edits under `src/` and `tests/` before that. For a small bug the plan can be a few lines.
- **Base and target.** Default `integration` for both. A fix needed on `master` is the architect's call.

## 2. Load and branch

1. `node --env-file=.env tools/export-task.mjs VK-<n>`; read the exported block, comments included.
2. `git status --porcelain` empty, then `git fetch origin`.
3. `git switch -c bugfix/<year>/VK<n>-<slug> origin/<base>` (slug: 3–5 words of the title, lowercase, hyphens).

## 3. Locate

Decide where the bug lives before writing any test: Domain rule, API (binding, validation, contract), persistence, Worker (event handling), or infrastructure. Use real evidence: the code path with `file:line`, Seq logs (`SEQ_URL`), read-only MongoDB queries through the MCP. Mark each claim [code], [run] or [assumed].

## 4. Reproduce (Red)

- Write the smallest test that fails **because of the bug**, at the lowest layer that shows it (a Domain test beats an API test; an API test beats a manual check).
- Name it after the expected behaviour, e.g. `Maintenance_date_before_installation_is_rejected`.
- Run only that test: `dotnet test --filter "FullyQualifiedName~<Name>"`. It must fail on the assertion, not on a typo or a broken fixture.
- Paste the failure under *Red evidence* in `docs/tasks/VK-<n>.md`.
- If you cannot make it fail, stop and report what you tried. A fix without a failing test is not a bugfix.

## 5. Choose the fix

One obvious fix → go on. Several (fix at the source vs. guard at the boundary, repair existing data or not) → present them to the architect with trade-offs and a recommendation, and wait. Existing data already wrong is never repaired by the agent: hand over a script for the architect to review and run.

## 6. Fix (Green)

Minimum change that makes the test pass, following the module README and `docs/agentic-patterns.md` (fail loudly, no defensive code for impossible cases). Then `./verify.ps1`; it must end with `VERIFY: PASS`. Paste the summary under *Green evidence*.

## 7. Record and hand over

- Fill *Criteria → tests*, *Files changed*, *Deviations from plan* and *Open questions* in the task file; update the README of any module whose invariants changed.
- Stop and hand over:

```powershell
git add <paths>
git commit -m "VK-<n>: fix <what was wrong>"
git push -u origin bugfix/<year>/VK<n>-<slug>
```

- After the push, offer `pr-review` on the branch and then `merge-to-integration`.
