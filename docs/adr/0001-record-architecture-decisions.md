# ADR-0001: Record architecture decisions

- Status: Proposed
- Date: 2026-12-17

## Context

Decisions taken in conversation with an agent disappear with the session. Agents then re-open settled questions or contradict them.

## Decision

Every architecture decision is an ADR in `docs/adr/`, numbered, written from `_TEMPLATE.md`. The architect accepts it (`Status: Accepted`). Agents may propose ADRs; they never edit an accepted one — a change is a new ADR that supersedes it.

## Consequences

The agent reads the ADRs that a task references and can tell a mistake from a decision. Reversing a decision costs one new file.
