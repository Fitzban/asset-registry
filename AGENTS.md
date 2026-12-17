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
| **Architect (human)** | Writes the plan and acceptance criteria in Vikunja, approves it (label `approved`), accepts ADRs, reviews, commits, pushes, closes tasks | — |
| **Agent** | Exports the task, writes failing tests from the acceptance criteria, implements, runs `verify`, records the evidence, re-exports at close | Commits, pushes, merges, tags, writes to a database, changes an accepted ADR, starts a task without the `approved` label, edits the exported block of a task file |

## The task cycle (every change)

1. **Load.** Read `VK-<n>` in Vikunja. No `approved` label → stop and say so. Run `node --env-file=.env tools/export-task.mjs VK-<n>` to create or refresh `docs/tasks/VK-<n>.md`. Without Vikunja on this machine, work from the exported file.
2. **Red.** Write the tests for each acceptance criterion. Run them. Paste the failing output into the task file under *Red evidence*.
3. **Green.** Write the minimum code that makes them pass. Run `./verify.ps1` (or `./verify.sh`). Paste the summary under *Green evidence*.
4. **Record.** Fill *Criteria → tests*, *Files changed*, *Deviations from plan*, *Open questions*; update the README of every module touched.
5. **Hand over.** Stop. Give the architect the exact commit command, e.g. `git commit -m "VK-12: add maintenance sheet validation"`.
6. **Close** (when the architect asks, after marking the task done in Vikunja): re-run the export so the file carries the final status, decisions and commit links; fill *Metrics*. Hand over `git commit -m "VK-<n>: close task record"`.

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
