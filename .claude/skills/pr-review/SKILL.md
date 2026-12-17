---
name: pr-review
description: Review a pull request, a branch or the local diff of this repository against its task, its acceptance criteria and the repository's own rules (AGENTS.md, ADRs, docs/agentic-patterns.md, module READMEs). Reports findings ranked by severity; posts nothing to GitHub without the architect's yes, and never approves or merges. Use for "review PR <n>", "review my branch", "review before I push" or "check VK-<n> before the PR". Generic style and bug hunting stay with the built-in /code-review; this skill checks what only this repository's rules can catch.
---

# PR review

The question is not "is this code nice" but "does it do what the task asked, within this repository's rules, with the evidence to prove it".

## 1. Scope

In order of precedence:

1. **A pull request** (`PR 7`, a URL): `gh pr view <n> --json title,body,headRefName,baseRefName,files,commits` and `gh pr diff <n>`. Read a touched file as it is on the PR branch with `git show origin/<head>:<path>`, after `git fetch origin`.
2. **A branch**: `git diff origin/integration...<branch>` and `git log --format="%h %s" origin/integration..<branch>`.
3. **The local work**: `git diff` and `git status --porcelain`.

State the scope you reviewed in the first line of the report.

## 2. Intent

Find the task ID in the PR title, the branch name or the commit subjects. Read `docs/tasks/VK-<n>.md` on the reviewed side: acceptance criteria, implementation plan, evidence, deviations. If Vikunja is reachable, re-export first so comments are current. No task → that is itself a Blocker (`task-link` will fail).

## 3. Checks

Read the code itself, not only the hunks: open each touched file far enough to understand it.

1. **Criteria.** Every acceptance criterion has a test that asserts what the criterion says. Changes with no basis in the task are scope creep: a question, not automatically a finding.
2. **Evidence.** *Red evidence* fails for the right reason; *Green evidence* ends with `VERIFY: PASS` and matches the current code (re-run `./verify.ps1` when in doubt and say you did).
3. **Repository rules** (`AGENTS.md`): English everywhere; every commit subject `VK-<n>: …`; no accepted ADR edited; decisions written into the repo, not only in the PR.
4. **Architecture** (`docs/agentic-patterns.md`, ADRs): the Domain references nothing but the BCL; contracts change only through the OpenAPI document; module READMEs updated when a public surface or invariant changed.
5. **Failure handling**: swallowed exceptions, defensive code for impossible cases, errors that would be invisible in Seq.
6. **Names and data**: names that say what they hold; object initializers for literal data; no `Helper`/`Manager`.
7. **Tests**: test names read as the criterion; no test that passes whatever the code does.

## 4. Report

```
# Review <PR n | branch | local diff> — VK-<n>
Verdict: Ready for architect | Needs work

## What the change does
## Blockers
## Majors
## Minors
## Checked and clean
## Not verified
```

Each finding: `file:line`, the rule it breaks, the concrete consequence, the fix. Prefer few, certain findings over many guesses; mark the uncertain ones as questions.

## 5. PR comments (pull requests only)

Draft one comment per finding, in English, ready to post. Post nothing until the architect picks which ones; then post exactly those with `gh pr comment` or `gh api` (line comments). Never approve, request changes or merge: the review decision is the architect's.

## 6. Fixes

Only when asked, and only for findings the architect accepted: fix them on the branch following `task-cycle` (test first), run `./verify.ps1`, record them in the task file, and hand over the commit command.
