# Asset Registry — an agentic-oriented reference project

A deliberately small .NET 10 system — one asset type, two datasheets, one change handler, MongoDB, RabbitMQ, Seq and S3-compatible object storage — built to show **how a senior engineer and an AI coding agent work together** on a codebase that has the shape of a real distributed system.

- **The architect plans.** Every change starts as a Vikunja task with acceptance criteria, approved by a human.
- **The agent tests first.** It writes failing tests from the criteria, shows them failing, then implements until one gate — `verify` — passes.
- **The architect validates and commits.** The agent never commits; the configuration makes sure of it.
- **The repository carries everything.** Each task is exported to `docs/tasks/VK-<n>.md` with its plan, decisions and commit links, so any machine — and any agent — can pick up the work from a `git pull`.

## Quick start

```powershell
copy .env.example .env                 # then set the values
git config core.hooksPath .githooks    # task ID required in every commit
docker compose up -d                   # mongo, rabbitmq, seq, rustfs, vikunja
./verify.ps1                           # must print VERIFY: PASS
```

Requirements: .NET 10 SDK, Node.js 20.6+ (task export and Claude Code hook), Docker, a Vikunja instance (2.x) with project identifier `VK` and an API token.

If another stack on your machine already uses the standard ports (27017, 5672, 15672, 5341, 9000, 9001), set the `*_PORT` variables in `.env` (listed in `.env.example`) and keep `MONGODB_URI` and `SEQ_URL` in step.

## How the workflow is enforced

| Rule | Enforced by |
|---|---|
| Every commit belongs to a task (locally) | `.githooks/commit-msg` |
| Nothing reaches `master` or `integration` without a task ID | `.github/workflows/task-link.yml`, required status check in the rulesets on `master` and `integration` (pull requests only, no direct push) |
| The agent never changes git state, rewrites files through the shell or drops data volumes | `.claude/settings.json` (`deny`) + `.claude/hooks/guard-shell.mjs` |
| The agent never writes to the database | MongoDB MCP in `--readOnly` mode |
| "It works" has one meaning | `verify.ps1` / `verify.sh`, the same in CI |
| Work survives the machine | `tools/export-task.mjs` → `docs/tasks/` |

## Where to read next

- `AGENTS.md` — the rules every agent follows (Claude Code imports it from `CLAUDE.md`)
- `docs/tasks/README.md` — the Vikunja ↔ repository design
- `docs/agentic-patterns.md` — what makes a codebase agent-friendly
- `docs/adr/` — architecture decisions

## Vikunja MCP

`.mcp.json` runs [`@aimbitgmbh/vikunja-mcp`](https://github.com/aimbitgmbh/vikunja-mcp) (pinned version, Vikunja 2.6+ API). Claude Code expands `${VIKUNJA_URL}` and `${VIKUNJA_TOKEN}` from the environment of the shell that starts it, not from `.env`: set them as environment variables first (the same holds for `${MONGODB_URI}`). The token needs, at least, read and update on tasks, read and create on task comments, and read on projects.

## Provenance

Written from scratch for this repository. It contains no code, data or text from any third-party or client codebase.

## License

MIT
