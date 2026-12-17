# Implementation plan format

The section goes into `docs/tasks/VK-<n>.md`, below the export markers, right after the export block. Keep every heading; write "None" rather than dropping one, so the reader knows it was considered.

```markdown
## Implementation plan

Status: DRAFT (revision <n>) | BLOCKED (Q1 blocks steps 3-4) | READY FOR APPROVAL | IN PROGRESS | DONE
Approval: the `plan-approved` label in Vikunja, set by the architect only (see the export block above)
Analyzed: <date>, branch <name> at <short hash>
Branch for the work: feature/<year>/VK<n>-<slug> (or bugfix/...) from integration

### How to execute
1. Read this section, then every file under *Read first*, before writing code.
2. BLOCKED → ask the architect the open questions before the blocked steps.
3. Compare the code with the baseline (`git log <hash>..HEAD -- <files>`). If a file or symbol no longer
   matches, stop and say so instead of improvising.
4. Follow `task-cycle`: tests first (Red), then code (Green), then `./verify.ps1`.
5. Tick each step and add a line to the *Execution log*.
6. Stay in scope: report anything else, do not fix it.

### Requirements
| ID | Requirement | Criterion | Source (description / comment, who, when) |

### Out of scope
- <item> — why

### Read first
- <path> — what to take from it

### Constraints
Rules that apply, copied as text (AGENTS.md hard rules, ADRs, module invariants).

### Current behaviour
What the code does today, with file:line and symbols. Each claim marked [code], [run] or [assumed].

### Gap analysis
| ID | Today | Missing / risk | Step |

### Decisions
| Decision | Chosen | By | Why |

### Open questions
Q1. <question> — recommendation: <...> — blocks: step <n>

### Steps
#### [ ] Step 1 — <imperative title>
- Covers: R1
- Files: <path> (`Type.Member`), shaped like <existing type>
- Change: rules, signatures, edge cases (no full implementations)
- Check: <command or observation> → <expected result>

### Tests
| Test (Class.Method) | Given | Then | Covers |

Run: `dotnet test --filter "FullyQualifiedName~<Name>"`, then `./verify.ps1`.

### Definition of done
- [ ] Every step ticked, every check green
- [ ] `./verify.ps1` ends with `VERIFY: PASS`, output in *Green evidence*
- [ ] Module READMEs updated: <which, or None>

### Execution log
(date — step — result or deviation)
```
