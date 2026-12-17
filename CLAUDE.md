# CLAUDE.md

@AGENTS.md

## Claude Code specifics

Everything shared lives in `AGENTS.md` (imported above). This file adds only what is native to Claude Code. Keep it under 2 KB.

- **Skill:** `task-cycle` runs the cycle from `AGENTS.md` for one task (`/task-cycle VK-<n>`).
- **Subagent:** `reviewer` checks a finished task against its plan before the architect reviews it. It is read-only.
- **Hooks:** `.claude/hooks/guard-shell.mjs` blocks git state changes, shell file rewrites and destructive Docker commands. If it blocks you, do not look for a workaround: tell the architect what you wanted to run and why.
- **MCP:** Vikunja (tasks and their history) and MongoDB in read-only mode. Read the task from Vikunja first; the repo file `docs/tasks/VK-<n>.md` is the durable record.
- Use plan mode for anything that touches more than one project.
