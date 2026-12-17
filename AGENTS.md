# AGENTS.md

Canonical instructions for every coding agent working in this repository.
Tool-specific files (`CLAUDE.md`, Copilot, Codex…) import or point to this file and add only what is native to their tool. **One source, thin pointers** — never duplicate a rule across files.

## What this project is

Asset Registry: a small, deliberately agentic-oriented reference project.
A content type (`Asset`) with two datasheets (`TechnicalSheet`, `MaintenanceSheet`), one change handler, a .NET 10 backend, MongoDB, RabbitMQ, Seq and S3-compatible object storage on Docker.
The code is the vehicle. The point is the **workflow**: a human architect plans, the agent tests first and implements, the human validates and commits — and the repository alone carries everything to the next machine.

## Roles

| Who | Does | Never does |
|---|---|---|
| **Architect (human)** | Brings ideas, approves tasks (label `approved`) and plans (label `plan-approved`), accepts ADRs, reviews code, commits, pushes, merges, closes tasks | — |
| **Agent** | Discusses ideas, writes tasks, keeps the execution order, writes and revises plans, executes approved plans test-first, records the evidence | Commits, pushes, merges, tags, sets labels, closes or deletes tasks, writes to a database, changes an accepted ADR, edits the exported block of a task file, writes code without both approvals |

## Workflow (every change)

| # | Step | Who | Enforced by |
|---|---|---|---|
| 1 | **Idea.** The architect describes an idea; we discuss it until goal and scope are clear. | Both | — |
| 2 | **Task.** The agent creates `VK-<n>` in Vikunja, in English: goal, acceptance criteria, out of scope, dependencies. No labels. | Agent | Labels are denied to the agent (`settings.json`, `guard-vikunja`) |
| 3 | **Approve the task.** The architect adds `approved`. | Architect | same |
| 4 | **Order.** The agent revises the execution order of the approved, open tasks in `docs/tasks/queue.md` (dependencies first) and the architect confirms it. | Agent → Architect | — |
| 5 | **Plan request.** The architect starts `task-to-plan VK-<n>`. | Architect | — |
| 6 | **Plan loop.** The agent writes the plan into `docs/tasks/VK-<n>.md`; the architect reviews; the agent revises. Repeat until the architect adds `plan-approved` in Vikunja. | Both | Labels are denied to the agent |
| 7 | **Execute.** The agent runs `task-cycle VK-<n>` on `feature\|bugfix/<year>/VK<n>-<slug>`: export, Red, Green, `verify`, record, hand over the commit command. | Agent | `guard-approval`: no edit under `src/` or `tests/` unless the branch's task has `approved` and `plan-approved` |
| 8 | **Review and commit.** The architect reviews the code (optionally after `pr-review`) and, if approved, commits. | Architect | `settings.json` deny + `guard-shell` block git state changes |
| 9 | **Close.** The architect closes the task in Vikunja; on request the agent re-exports the record and hands over `git commit -m "VK-<n>: close task record"`. | Architect | Closing and deleting tasks are denied to the agent |

The agent never skips a step: no plan without an approved task, no code without an approved plan, no commit by the agent ever. When a step is blocked, say which approval is missing and stop.

"Done" means the architect said so. "Verified" means `verify` was run and its output is quoted. If something was not run, write **not verified** in those words.

Details and the reason for this design: `docs/tasks/README.md`.

## Hard rules

- **English only**, everywhere in the repository: code, identifiers, comments, tests and test names, documentation, ADRs, task records, commit messages and PR titles. If a task in Vikunja is written in another language, translate it in the task record and flag it under *Open questions*.
- Every commit message starts with the task ID: `VK-<n>: …` (enforced by `.githooks/commit-msg`).
- Never commit, push, merge, rebase, tag, stash or reset. Read-only git (`status`, `diff`, `log`, `show`, `blame`) is fine.
- Never write to a database. Read-only queries are fine; for a write, hand the architect the script.
- Never edit files through shell redirection or `Set-Content`/`Out-File`; use the editor tools (encoding safety). Repository scripts in `tools/` are the exception.
- Never edit an `Accepted` ADR. Propose a new ADR that supersedes it.
- A decision, finding or answered question goes into the repo **in the same turn** (task file, ADR or module README). Nothing lives only in a chat or only in Vikunja.
- No defensive code for impossible cases; never swallow an exception to keep something running.
- Claims are narrow and verifiable: say which paths you searched, which command you ran.

## Commands

```powershell
./verify.ps1                                        # format check + build (warnings as errors) + tests. The single gate.
docker compose up -d                                # infrastructure: mongo, rabbitmq, seq, rustfs, vikunja
node --env-file=.env tools/export-task.mjs VK-<n>   # Vikunja task -> docs/tasks/VK-<n>.md
dotnet test --filter "FullyQualifiedName~<Name>"    # one test while iterating
```

## Branches

- `master`: released state. `integration`: where finished tasks meet; it starts from `master`.
- Work branches start from `integration`: `feature/<year>/VK<n>-<slug>` or `bugfix/<year>/VK<n>-<slug>` (e.g. `feature/2026/VK1-infrastructure`).
- Branches reach `integration` and `master` only through the architect (merge or pull request); the agent prepares and verifies, never merges.

## Layout

```
src/AssetRegistry.Domain     # entities, datasheets, domain events. No infrastructure references.
src/AssetRegistry.Api        # HTTP API (minimal APIs). OpenAPI is the contract.
src/AssetRegistry.Worker     # consumes domain events from RabbitMQ (the one change handler)
tests/*                      # xUnit; one test project per src project
tools/                       # repository scripts (task export)
docs/adr                     # architecture decisions (architect accepts)
docs/tasks                   # one file per Vikunja task: exported plan + evidence + review
```

Each module has a short `README.md`: purpose, public surface, invariants. Read it before touching the module; keep it current.

## Where to look

- Conventions for agent-friendly code: `docs/agentic-patterns.md`
- Task record format: `docs/tasks/_TEMPLATE.md`
- Decisions: `docs/adr/`
