---
name: merge-to-integration
description: Bring a feature or bugfix branch into integration safely - check the branch, run verify on it, hand the architect the merge commands, then verify the merged result and hand over the commit and push (or the pull request). The agent never merges, commits or pushes itself. Use when the architect asks to "merge <branch> into integration", "bring VK-<n> into integration" or to prepare the integration merge.
---

# Merge to integration

**Argument:** a branch (`feature/2026/VK12-maintenance-sheet`) or a task ID (`VK-12`). A task ID is resolved with `git branch --list "*/VK12-*"` and `git branch -r --list "*/VK12-*"`; zero or several matches → ask. The target is **always `integration`**.

**Who does what.** Merging, committing and pushing change git state, which is the architect's job (`AGENTS.md`; the `guard-shell` hook blocks them anyway). You check, verify and hand over exact commands. You never run `git merge`, `git commit` or `git push`, and you do not look for a way around the hook.

Stop at the first failure and report it.

## 1. Pre-flight (agent)

1. `git status --porcelain` is empty. Otherwise list the files and stop: do not stash, reset or discard.
2. `git fetch origin`.
3. The branch name follows `feature|bugfix/<year>/VK<n>-<slug>`.
4. Every commit to bring in has a task ID: `git log --format="%h %s" origin/integration..<branch>`. A subject without `VK-<n>:` is a Blocker (CI's `task-link` would reject it).
5. The task record `docs/tasks/VK-<n>.md` on the branch has *Green evidence* ending in `VERIFY: PASS`. Missing → stop.
6. `git switch <branch>` and run `./verify.ps1`. It must end with `VERIFY: PASS`; quote the summary.
7. Name the files both sides changed, so the architect knows where conflicts can appear:
   `git diff --name-only $(git merge-base origin/integration <branch>) origin/integration` intersected with the same list for `<branch>`.

## 2. Hand over the merge (architect)

While the rulesets on `integration` allow direct pushes, give:

```powershell
git switch integration
git pull --no-rebase
git merge --no-commit --no-ff <branch>
```

Once `integration` accepts pull requests only, give instead the pull request (the architect runs it or asks you to):

```powershell
gh pr create --base integration --head <branch> --title "VK-<n>: <summary>" --body-file docs/tasks/VK-<n>.md
```

Then stop and wait for the architect to say the merge is in progress (or the PR is open).

## 3. Verify the merge (agent)

1. `git status`: a merge in progress, on `integration`. Conflicts → list them (`git diff --name-only --diff-filter=U`) and stop. The architect resolves conflicts; you may propose a resolution per file, as a diff in chat.
2. Run `./verify.ps1` on the merged tree; quote the summary. A failure → report the first errors with `file:line` and which side they come from; offer `git merge --abort` as the architect's option, do not run it.

## 4. Hand over the commit (architect)

Only after `VERIFY: PASS` on the merged tree:

```powershell
git commit --no-edit
git push origin integration
```

## 5. Report

Branch merged, verify result on the branch and on the merge, files changed on both sides, and the commands still to run. Say plainly: "not merged, not committed, not pushed by the agent".
