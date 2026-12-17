# AssetRegistry.Api

**Purpose:** HTTP API over the Domain. Its OpenAPI document is the contract for the UI and the MCP server.

**Public surface:** `GET /health`.

**Invariants:**
- No business rule lives here; endpoints call the Domain.
- A contract change regenerates the clients; nobody hand-edits a generated client.
