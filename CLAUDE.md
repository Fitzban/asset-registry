# CLAUDE.md

@AGENTS.md

## Claude Code specifics

Everything shared lives in `AGENTS.md` (imported above). This file adds only what is native to Claude Code. Keep it under 2 KB.

- **Skills** (`.claude/skills`), in the order a task meets them:
  - `task-to-plan VK-<n>`: gap analysis and implementation plan, no code.
  - `task-cycle VK-<n>`: the test-first cycle from `AGENTS.md`.
  - `bugfix VK-<n>`: reproduce with a failing test, then fix.
  - `pr-review <PR|branch>`: review against the task and the repository rules.
  - `merge-to-integration <branch>`: verify, then hand over the merge.
- **Subagent:** `reviewer` checks a finished task against its plan before the architect reviews it. It is read-only.
- **Hooks** (`.claude/hooks`): `guard-shell` blocks git state changes, shell file rewrites and destructive Docker commands; `guard-vikunja` blocks closing tasks and setting labels; `guard-approval` blocks edits under `src/` and `tests/` unless the branch's task has `approved` and `plan-approved`. If one blocks you, do not look for a workaround: tell the architect what you wanted to do and which step of the workflow is missing.
- **MCP:** Vikunja (tasks and their history) and MongoDB in read-only mode. Read the task from Vikunja first; the repo file `docs/tasks/VK-<n>.md` is the durable record.
- Use plan mode for anything that touches more than one project.
