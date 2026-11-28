---
name: maid
description: Проверь ветку и worktree завершённого T3-чата или чатов текущего проекта, сверь состояние с GitHub и предложи безопасную уборку. Удаляй только конкретные объекты из показанного списка после подтверждения пользователя.
---

# Maid

## 1. Choose the scope

In a worker chat, inspect its assignment, result, branch, and worktree; in a
Meta/Wayfinder chat, inspect recent workers in the same T3 project. Respect the
user's selection; other projects and machines stay outside scope unless requested.

Use `t3_thread_list` and read relevant chats through `t3_thread_read`, including
other chats sharing a candidate checkout, settled chats, and subagents. Paginate
as needed; disclose incomplete coverage. Match checkouts to actual repositories,
not just branch names. Use returned chat links in the report.

## 2. Verify candidates

Compare T3 metadata with `git worktree list --porcelain`. Refresh relevant remote
refs, verify repository identities, and inspect GitHub through PR tools or `gh`:

- The assignment is finished; no chat, process, queued/background work, dependent
  task, or open PR using this branch as head or base still needs it.
- Check local/remote tips, ahead/behind against upstream and delivery base, and
  unique commits. Verify delivery in fetched destination history with no later
  unmerged work. For squash/rebase, verify the local tip is the final merged PR
  head or its ancestor and the resulting merge commit is in destination history.
  Without a PR, require both assignment completion and commit inclusion.
- Preserve valuable staged, unstaged, untracked, ignored, and nested-repository
  files. Check stashes, locks, and unfinished Git operations. Only clearly
  reproducible outputs are disposable; unresolved material stays.

Keep default/protected branches, the primary worktree, and active workspaces.
Release the executing workspace through T3 before removal; changing cwd is
insufficient. If unavailable, defer cleanup to a coordinator after the worker stops.
Age or an idle chat never proves safety. Keep open PRs and unverified candidates.

## 3. Propose and wait

List **ready to remove** first: repository, chat/PR links, PR state, branch/SHA,
worktree path, ahead/behind counts, safety evidence, and exact actions. Specify
worktree, local branch, or both; remote deletion needs separate approval.
Then list **kept/unverified** with reasons.

Ask for approval of these exact targets/actions and stop. Invocation alone does
not approve deletion. If none qualify, report that without asking for approval.

## 4. Clean up approved targets

Recheck approved identities/SHAs, integration, files, and active consumers before
removal. Skip changed/unsafe targets; additions need approval. Use a retained
workspace in the correct repository.

Remove worktrees through Git; delete branches only when no checkout uses them.
Prefer `git branch -d`. For verified squash/rebase ancestry refusals, recheck
integration and checkout absence, then use the expected-SHA guard:
`git update-ref -d refs/heads/<branch> <approved-sha>`. Stop on other refusals;
never force-remove worktrees or recursively delete them.

Preserve stashes, chat history, other work, and unapproved remote refs. Leave PRs,
global prune/clean, worker launches, and chat status outside scope. Verify cleanup
and report removals, skips, failures, and pre-deletion SHAs in chat.
