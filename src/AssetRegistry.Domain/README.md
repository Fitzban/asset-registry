# AssetRegistry.Domain

**Purpose:** the asset, its two datasheets and the events they raise.

**Public surface:** none yet — defined by the first task.

**Invariants:**
- References nothing but the .NET base class library.
- Every state change that other parts react to raises a domain event.
