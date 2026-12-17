# ADR-0003: RustFS as local S3-compatible storage

- Status: Accepted
- Date: 2026-12-17

## Context

Attachments on the maintenance sheet need S3-compatible object storage. The storage first planned in ADR-0002 stopped being published as a container image, so `docker compose up` failed. The project needs a replacement that:

- runs as one container in Docker Compose, configured only through environment variables (like the rest of the stack);
- has a web console, to show stored objects during reviews and demos;
- is actively maintained and permissively licensed.

The application talks to storage only through the S3 API (AWS SDK for .NET), so the product behind it can change without touching the code.

## Decision

Run **RustFS** (`rustfs/rustfs`, Apache 2.0) as the local S3-compatible storage: S3 API on port 9000, console on port 9001, credentials from `RUSTFS_ACCESS_KEY` / `RUSTFS_SECRET_KEY` in `.env`, data in the named volume `rustfs-data`.

## Consequences

- Same operating model as the other services: one container, environment variables, one named volume, no init container.
- RustFS is young (1.0 released September 2026). Accepted because it is used for local development only and the code depends only on the S3 API.
- Tests and code must not use anything RustFS-specific; if a task needs an S3 feature, check RustFS supports it and record the result in the task file.
- The image tag is `latest` for now; pin a version once the attachments task proves which one works.

## Alternatives considered

- **SeaweedFS** (Apache 2.0): the most mature option and actively released. Lost on setup: credentials come from a JSON configuration file instead of environment variables. First fallback if RustFS causes problems.
- **Garage** (AGPL v3): mature and light, but a single node still needs a configuration file plus layout, bucket and key commands at startup, which means an init container.
- **Versity S3 Gateway**: simple file-system-backed gateway; less widely used, not evaluated further.
