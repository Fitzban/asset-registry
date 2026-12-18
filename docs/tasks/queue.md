# Execution queue

Step 4 of the workflow (`AGENTS.md`): the order in which open, approved tasks are executed. The agent revises it whenever a task is approved or closed; the architect confirms it. Dependencies come first.

Last revised: 2026-12-18 — **proposed, waiting for the architect's confirmation**. All open tasks VK-1 and VK-3 to VK-14 are approved; VK-2 is done.

## Order

| # | Task | Why here | Depends on |
|---|---|---|---|
| 1 | VK-1 Repository skeleton | Push the branch, open the first pull request to `integration`, close the record | — |
| 2 | VK-4 Publish the repository on GitHub | The first pull request makes `verify` and `task-link` run; only then can the rulesets require them | VK-1 |
| 3 | VK-3 Configure Claude Code and its development skills | Already built and committed; record the evidence and close | VK-1 |
| 4 | VK-14 Define the code architecture | Decides how features, modules and tests are laid out before the first line of domain code | — |
| 5 | VK-7 Model the asset and its two datasheets | First domain code; settles where datasheet schemas live (ADR-0002 open point) | VK-14 |
| 6 | VK-5 Write GitHub-friendly documentation | Needs one complete task record (VK-7) as the worked example the README links to | VK-7 |
| 7 | VK-8 Persist assets in MongoDB | | VK-7 |
| 8 | VK-9 Expose the asset API | | VK-8 |
| 9 | VK-10 Publish the asset-changed event | Starts with the outbox decision (new ADR, ADR-0002 open point) | VK-9 |
| 10 | VK-11 Handle the event in the Worker | | VK-10 |
| 11 | VK-12 Structured logs to Seq with a correlation id | The correlation id must cross the API → RabbitMQ → Worker path, so it follows VK-11 | VK-11 |
| 12 | VK-13 Run the API and the Worker in Docker Compose | Last piece of the running system | VK-9, VK-11 |
| 13 | VK-6 Domain, API and Worker (umbrella) | Closes when VK-7 to VK-13 are closed | VK-7 … VK-13 |

## Waiting for approval

| Task | Would join after | Why |
|---|---|---|
| VK-15 Pin the container image versions | VK-3 | Small and independent; makes the stack reproducible before domain work starts. Created 2026-12-18 at the architect's request (VK-1 open question) |

## Changes from the previous revision

- VK-14, VK-7 … VK-13 joined the queue (approved on 2026-12-18).
- VK-5 moved after VK-7: its acceptance criterion AC2 needs a complete task record to link to.
