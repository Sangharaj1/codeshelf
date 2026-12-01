import type { Course } from "@/lib/types";

export const git: Course = {
  slug: "git",
  title: "Git & GitHub",
  glyph: "git",
  category: "Tools & Practice",
  level: "Beginner",
  blurb:
    "Version control is not optional. Learn it well enough to stop fearing it.",
  description:
    "Git records history, makes experiments safe and lets teams work on the same codebase without stepping on each other. This course covers the daily commands, branching, remotes and pull requests, plus how to undo almost anything.",
  tags: ["version-control", "collaboration", "github", "workflow"],
  outcomes: [
    "Commit meaningful changes and read the history",
    "Branch, merge and resolve conflicts without panic",
    "Collaborate through remotes, forks and pull requests",
    "Recover lost work and fix mistakes safely",
  ],
  lessons: [
    {
      slug: "basics",
      title: "The three areas",
      minutes: 14,
      summary: "Working directory, staging area and repository.",
      content: `Git stores snapshots of your project. Understanding three areas explains almost every command.

1. **Working directory** — the files you edit.
2. **Staging area (index)** — the changes you have marked for the next commit.
3. **Repository** — the committed history.

~~~bash
git init
git status
git add file.txt          # stage one file
git add .                 # stage everything in this directory
git commit -m "Add course outline"
git log --oneline --graph
~~~

## Configuration

~~~bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
~~~

## A commit should be one idea

A good commit message completes the sentence "when applied, this commit will…".

~~~
Add validation to the signup form
Fix off-by-one in pagination
Refactor course card into its own component
~~~

Avoid "fixes", "changes", "updates". Future you is searching this history for the reason something changed.

## Inspecting

~~~bash
git status
git diff                  # unstaged changes
git diff --staged         # what will be committed
git log --oneline -10
git show HEAD
git log --oneline -- path/to/file
~~~

## Ignoring files

~~~gitignore
node_modules/
.next/
.env
.DS_Store
*.log
~~~

\`.gitignore\` only affects untracked files. If a secret is already committed, removing it from the file is not enough — it stays in history, and the credential must be rotated.

## Cloning

~~~bash
git clone https://github.com/user/repo.git
cd repo
~~~

A clone includes the full history and a remote named \`origin\`.

> Commit early and often, in small logical pieces. There is no cost to many commits, and a large unreadable one is a permanent cost.

## What to notice

- The three areas — working directory, staging area, repository — explain almost every command you will type.
- \`git add\` stages a snapshot of the file as it is now; editing afterwards leaves the newer edit unstaged.
- \`.gitignore\` only affects untracked files, and a committed secret stays in history, so rotate it rather than deleting the line.
- A good message completes "when applied, this commit will…" — the history is a tool you will search later.

## Exercise

Initialise a repository, create a \`.gitignore\`, make three commits with meaningful messages, then inspect the history and the diff of each commit.`,
    },
    {
      slug: "branching",
      title: "Branching and merging",
      minutes: 18,
      summary: "Parallel work, fast-forwards and conflicts that make sense.",
      content: `A branch is a movable pointer to a commit. Creating one is instant and costs almost nothing.

~~~bash
git branch                  # list
git switch -c feature/search   # create and switch
git switch main
git branch -d feature/search   # delete a merged branch
~~~

## The daily loop

~~~bash
git switch -c feature/login
# edit, test
git add .
git commit -m "Add login form"
git switch main
git merge feature/login
~~~

A merge creates a merge commit when both branches advanced. If \`main\` did not move, Git performs a **fast-forward**.

## Merge versus rebase

- **Merge** preserves history exactly as it happened, including parallel lines.
- **Rebase** replays your commits on top of the target branch, producing a linear history with new commit hashes.

~~~bash
git switch feature/login
git rebase main
~~~

Never rebase a branch other people have pulled — rewritten hashes break their history. Rebase local branches; merge shared ones.

## Conflicts

A conflict happens when both branches changed the same lines. Git marks the file:

~~~
<<<<<<< HEAD
const timeout = 1000;
=======
const timeout = 2000;
>>>>>>> feature/login
~~~

Resolve by editing the file to the correct final content, delete the markers, then:

~~~bash
git add conflicted-file.js
git commit
~~~

\`git merge --abort\` returns to the state before the merge if you want to restart.

## Good branch hygiene

- One branch per feature or fix, short-lived.
- Pull the latest main before starting and before merging.
- Keep the diff reviewable — under a few hundred lines if possible.
- Delete the branch after merging.

## Stashing

~~~bash
git stash          # set aside uncommitted work
git stash list
git stash pop      # restore and remove
~~~

Useful for switching tasks, but long-lived stashes get forgotten. Commit to a scratch branch instead.

> Branch names are documentation: \`fix/duplicate-progress\` tells a reviewer what to expect; \`test2\` does not.

## What to notice

- A branch is a pointer to a commit, which is why creating and switching is instant and free.
- A merge fast-forwards when the target has not moved, and creates a merge commit only when both branches advanced.
- Rebase rewrites commit hashes, so rebase branches only you have pushed; merge branches others already pulled.
- A conflict is resolved by editing to the final content, deleting the markers, then \`git add\` and \`git commit\`.

## Exercise

Create a branch, change a line, commit, switch to main, change the same line differently, commit, then merge and resolve the conflict deliberately.`,
    },
    {
      slug: "remotes-and-prs",
      title: "Remotes and pull requests",
      minutes: 16,
      summary: "Sharing work, reviewing it and keeping branches in sync.",
      content: `## Remotes

~~~bash
git remote -v
git remote add origin https://github.com/user/repo.git
git push -u origin main
~~~

\`-u\` sets the upstream, so later \`git push\` and \`git pull\` need no arguments.

~~~bash
git fetch origin        # download, do not change your branch
git pull --rebase       # fetch and replay your work on top
git push
~~~

\`git fetch\` is always safe. \`git pull\` is fetch plus merge — inspect with \`git log HEAD..origin/main\` when unsure.

## The pull request flow

1. Branch from an up-to-date \`main\`.
2. Commit small, coherent changes.
3. Push the branch: \`git push -u origin feature/login\`.
4. Open a pull request with a description of the change and how you tested it.
5. Respond to review, push fixes to the same branch.
6. Merge (squash, merge commit or rebase — follow the repository's convention).
7. Delete the branch locally and remotely.

## Writing a reviewable PR

~~~markdown
## What
Adds email validation to the signup form.

## Why
Blank emails were reaching the database.

## How to test
1. Submit the form with "abc" — expect an inline error.
2. Submit "a@b.co" — expect a success message.
~~~

Small PRs get careful reviews. A 2000-line PR gets an approval and a prayer.

## Keeping a branch current

~~~bash
git switch main
git pull
git switch feature/login
git rebase main
git push --force-with-lease
~~~

\`--force-with-lease\` refuses to overwrite remote work you have not seen, unlike \`--force\`.

## Forks

On projects you cannot push to, fork the repository, push to your fork, and open a PR from your branch to upstream. Add the original as \`upstream\` to fetch updates.

## Protected branches

Most teams protect \`main\`: no direct pushes, required review, required CI checks. Respect the rules — the point is that main is always deployable.

> Pull before you start, pull before you push, and read the diff before you commit. Those three habits prevent most Git pain.

## What to notice

- \`git fetch\` downloads without touching your branch; \`git pull\` is fetch plus merge, which is why it can conflict.
- \`-u\` on the first push sets the upstream, so later \`git push\` and \`git pull\` need no arguments.
- \`--force-with-lease\` refuses to overwrite commits you have not seen, while \`--force\` happily does.
- A PR that states what changed, why, and how to test it gets a real review; a 2000-line PR gets an approval.

## Exercise

Push a branch to a remote, open a pull request against \`main\`, request a review from yourself, then update the branch after a rebase and confirm the PR history is linear.`,
    },
    {
      slug: "undo",
      title: "Undoing things safely",
      minutes: 17,
      summary: "Restore, revert, reset and reflog — the recovery toolkit.",
      content: `Almost nothing in Git is permanent, provided you know which command matches the situation.

## Unstage a file

~~~bash
git restore --staged file.txt
~~~

## Discard local changes to a file

~~~bash
git restore file.txt
~~~

This is destructive — the edits are gone with no commit. Check \`git diff\` first.

## Amend the last commit

~~~bash
git add forgotten.txt
git commit --amend --no-edit      # keep the message
git commit --amend -m "Better message"
~~~

Only amend commits you have not pushed. Amending rewrites the hash.

## Revert a published commit

~~~bash
git revert abc1234
~~~

Creates a new commit that undoes the change. This is the correct tool on shared branches: history stays intact and everyone can pull safely.

## Reset

~~~bash
git reset --soft HEAD~1     # undo the commit, keep changes staged
git reset HEAD~1            # undo the commit, keep changes unstaged
git reset --hard HEAD~1     # undo the commit and discard changes
~~~

\`--soft\` and default reset are recovery tools. \`--hard\` deletes work — never run it with uncommitted changes you have not saved.

## Reflog — the safety net

Git records every position HEAD has been in for about 90 days.

~~~bash
git reflog
git reset --hard HEAD@{3}
~~~

Lost a commit to a bad rebase or reset? \`git reflog\` almost always has it.

## Recovering a deleted branch

~~~bash
git branch recovered abc1234
~~~

Find the hash in the reflog, recreate the branch. Nothing is truly gone until garbage collection runs on unreachable objects.

## Cherry-pick

Copy one commit onto your current branch:

~~~bash
git cherry-pick abc1234
~~~

Useful for backporting a fix to a release branch. Overuse leads to duplicated commits and confusing history.

> Before any destructive command, run \`git status\` and \`git stash\` or commit. A checkpoint costs nothing; a lost day costs a lot.

## What to notice

- \`git restore --staged\` unstages a file, while \`git restore\` throws the edits away for good.
- \`git revert\` adds a commit that undoes a change, which is the safe tool once the commit is published.
- \`git reset --hard\` deletes work, and \`git reflog\` is the record that usually brings it back.
- Amend or rebase only commits you have not pushed, because both rewrite the hash others may already reference.

## Exercise

Make a commit, run \`git reset --hard HEAD~1\`, recover it with the reflog, then revert a different commit and confirm both the history and the file content.`,
    },
  ],
};
