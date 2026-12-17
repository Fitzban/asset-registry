# Agentic-oriented patterns

Rules for making this codebase easy and safe for an agent to work in — and for a human to review what the agent did. Each one exists because its absence costs something real.

1. **The repository is the only thing that carries.** Sessions forget, machines differ, the tracker runs on one PC. Plans, decisions, evidence and open questions are written into the repo in the same turn (`docs/tasks`, `docs/adr`, module READMEs).
2. **One gate.** `verify` is the only definition of "it works". The agent, the architect and CI run the same command, and the output ends with an unambiguous `VERIFY: PASS` / `FAIL`.
3. **Evidence, not claims.** "Verified" means a command ran and its output is quoted. Red before green is shown, not asserted.
4. **Rules that matter are enforced by configuration.** Permissions `deny`, the `guard-shell` hook, the `commit-msg` hook, the read-only database MCP. A rule that only lives in prose is a wish.
5. **Small, self-describing modules.** Each project has a README with purpose, public surface and invariants. An agent reads 40 lines instead of 4,000.
6. **Short root context.** `AGENTS.md` holds rules and pointers; detail lives in skills, module READMEs and docs, loaded when needed. One source, thin pointers per tool.
7. **Contracts are generated, not copied.** The OpenAPI document of the API is the contract for the frontend client and the MCP tools. Changing a contract means regenerating, never hand-editing.
8. **Domain without infrastructure.** `AssetRegistry.Domain` references nothing but the BCL, so its tests are fast and need no Docker — the red/green loop stays seconds long.
9. **Observable by the agent.** Structured logs go to Seq; the agent diagnoses from real logs and events, not from guesses.
10. **Names carry meaning.** Object initializers with property names for literal data; no positional rows of same-typed literals; no generic `Helper`/`Manager`.
11. **Fail loudly.** No swallowed exceptions, no defensive code for impossible cases. A hidden failure is one the agent cannot see either.
12. **Measured.** Every task records time to approval and review iterations, so the workflow is judged on data.
