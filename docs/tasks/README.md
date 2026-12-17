# Tasks: Vikunja ↔ repository

**Problem:** the task tracker runs on one machine (Vikunja in Docker). Work happens on several machines, with several agents and sessions that remember nothing. Whatever lives only in the tracker or in a chat is lost on the next machine.

**Solution:** every task has a file `docs/tasks/VK-<n>.md` in the repository. It is the copy that travels with `git pull`.

| Lives in Vikunja (source) | Lives in the repo |
|---|---|
| Plan, acceptance criteria, decisions taken in comments, label `approved` | Exported copy of all of that, plus commit links |
| — | Red/green evidence, files changed, deviations, review, metrics |

## Conventions

- Vikunja project identifier: `VK`. Tasks are then `VK-1`, `VK-2`, … (Vikunja's own identifier, no custom numbering).
- Every commit message starts with `VK-<n>: ` — enforced by `.githooks/commit-msg` (`git config core.hooksPath .githooks` once per clone).
- A task can start only when it has the label **`approved`** in Vikunja. The architect sets it.
- Tasks, descriptions and comments in Vikunja are written in **English**: the export copies them into the repository as they are.

## Lifecycle

1. **Plan** (architect, Vikunja): description with goal, acceptance criteria, out of scope, risks. Label `approved`.
2. **Start** (agent): `node --env-file=.env tools/export-task.mjs VK-<n>` creates the file with the plan snapshot. Then the test-first cycle (`AGENTS.md`).
3. **Commit** (architect): `git commit -m "VK-<n>: …"`, as many as needed.
4. **Close** (architect marks the task done in Vikunja, then asks the agent to close it): the agent runs the export again — now with the final status, every decision and every commit link — and fills the metrics. The architect commits the record as `VK-<n>: close task record`.

On a machine without Vikunja, the exported file is the plan: read it, work, and leave the re-export for the machine that has Vikunja.
