# AssetRegistry.Worker

**Purpose:** hosts the one change handler: consumes asset change events from RabbitMQ.

**Public surface:** none yet.

**Invariants:**
- Handlers are idempotent: the same event delivered twice changes nothing the second time.
- A failing handler fails loudly (logged to Seq, message not silently dropped).
