# Execution queue

Step 4 of the workflow (`AGENTS.md`): the order in which open, approved tasks are executed. The agent revises it whenever a task is approved or closed; the architect confirms it. Dependencies come first.

Last revised: 2026-12-17 — **proposed, waiting for the architect's confirmation**.

## Approved, in order

| # | Task | Why here | Depends on |
|---|---|---|---|
| 1 | VK-1 Repository skeleton | Everything builds on it; open items: rulesets, close record | — |
| 2 | VK-4 Publish the repository on GitHub | Closes together with VK-1 (push, rulesets, first green CI) | VK-1 |
| 3 | VK-3 Configure Claude Code and its development skills | Skills, hooks and the Vikunja MCP are in place; record and close | VK-1 |
| 4 | VK-5 Write GitHub-friendly documentation | Describes the workflow once it is stable | VK-3, VK-4 |
| 5 | VK-6 Create the Domain, API and Worker projects (umbrella) | Executed through its child tasks below | VK-14 |

## Waiting for approval

In the order they would join the queue:

| Task | Depends on |
|---|---|
| VK-14 Define the code architecture of an agent-oriented codebase | — (blocks VK-7) |
| VK-7 Model the asset and its two datasheets in the Domain | VK-14 |
| VK-8 Persist assets in MongoDB | VK-7 |
| VK-9 Expose the asset API with its OpenAPI document | VK-8 |
| VK-10 Publish the asset-changed event to RabbitMQ | VK-9 |
| VK-11 Handle the asset-changed event in the Worker | VK-10 |
| VK-12 Send structured logs to Seq with a correlation id | VK-11 |
| VK-13 Run the API and the Worker in Docker Compose | VK-9, VK-11 |
