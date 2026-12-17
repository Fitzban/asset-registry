# Backlog proposal

A starting point for the architect to turn into Vikunja tasks — rewrite, split or drop freely. Numbers are only an order; Vikunja assigns the real IDs.

1. **Asset and its two datasheets** in the Domain: creation rules, what each sheet holds, invariants. Event raised when a sheet changes.
2. **Persistence** of assets in MongoDB (repository behind an interface the Domain owns).
3. **API**: create, read, update an asset and its sheets; OpenAPI document published.
4. **Publish the change event** to RabbitMQ after a successful write (decision from ADR-0002 on reliability first).
5. **The one handler** in the Worker: consume the event, do one visible thing (e.g. update a per-asset change history).
6. **Structured logging** to Seq across API and Worker, with a correlation id from request to handler.
7. **Attachments** on the maintenance sheet, stored in S3-compatible storage (RustFS locally, ADR-0003).
8. **UI** in Angular: list, detail with the two sheets, edit.
9. **MCP server** over the API: list, read and update assets by talking to Claude.
10. **API and Worker in Docker Compose**, one command to run everything.
