# Tasks: Vikunja ↔ repository

**Problem:** the task tracker runs on one machine (Vikunja in Docker). Work happens on several machines, with several agents and sessions that remember nothing. Whatever lives only in the tracker or in a chat is lost on the next machine.

**Solution:** every task has a file `docs/tasks/VK-<n>.md` in the repository. It is the copy that travels with `git pull`.

| Lives in Vikunja (source) | Lives in the repo |
|---|---|
| Task, acceptance criteria, decisions taken in comments, labels `approved` and `plan-approved` | Exported copy of all of that, plus commit links |
| — | Implementation plan, red/green evidence, files changed, deviations, review, metrics |
| — | Execution order of the open tasks: `queue.md` |

## Conventions

- Vikunja project identifier: `VK`. Tasks are then `VK-1`, `VK-2`, … (Vikunja's own identifier, no custom numbering).
- Every commit message starts with `VK-<n>: ` — enforced by `.githooks/commit-msg` (`git config core.hooksPath .githooks` once per clone).
- Two labels, both set by the architect only: **`approved`** (the task is worth doing as written) and **`plan-approved`** (the implementation plan in `VK-<n>.md` is the one to execute). A plan needs `approved`; code needs both.
- Tasks, descriptions and comments in Vikunja are written in **English**, and only with content that may be public: the export copies them into the repository as they are.

## Lifecycle

The nine steps, who does each and what enforces it, are in `AGENTS.md` (*Workflow*). In terms of this file:

1. **Task** (agent creates, architect approves): Vikunja description with goal, acceptance criteria, out of scope, dependencies.
2. **Plan** (agent writes, architect approves): `task-to-plan` exports the task and writes *Implementation plan* below the export block, revised until `plan-approved`.
3. **Execute** (agent): `task-cycle` fills the evidence sections; the architect commits `VK-<n>: …`, as many times as needed.
4. **Close** (architect marks the task done in Vikunja, then asks the agent): the agent runs the export again — now with the final status, every decision and every commit link — and fills the metrics. The architect commits the record as `VK-<n>: close task record`.

On a machine without Vikunja, the exported file is the plan: read it, work, and leave the re-export for the machine that has Vikunja.
