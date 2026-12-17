# ADR-0002: Runtime stack

- Status: Proposed — to be accepted, changed or rejected by the architect
- Date: 2026-12-17

## Context

A small system that still has the shape of a real distributed one: a write model, an asynchronous change handler, logs, file storage.

## Decision (proposal)

- .NET 10 (LTS), minimal APIs, OpenAPI generated from the code
- MongoDB for assets and datasheets
- RabbitMQ for domain events between API and Worker
- Seq for structured logs
- S3-compatible object storage for attachments — RustFS locally (ADR-0003)
- Angular for the UI (version decided in its own task)
- Docker Compose for local infrastructure

## Consequences

Points for the architect to decide before VK tasks that depend on them:
- How an event is published reliably after a write (transactional outbox or not).
- What the Worker's read model is for.
- Where datasheet schemas live (code or data).
- ~~Which S3-compatible storage to run.~~ Decided in ADR-0003.
