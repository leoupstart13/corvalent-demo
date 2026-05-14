# Customer branch handoff

How to push work from `u13-ai-foundation` to a customer's remote without leaking Upstart13 IP. Implements [AIDE-3](https://upstart13.atlassian.net/browse/AIDE-3).

## TL;DR

1. Add the customer remote: `git remote add <remote-name> <url>`.
2. In Claude Code: `/push-to-customer <remote-name> [target-branch]`.
3. Never run raw `git push <customer-remote> …`. The pre-push hook will refuse it.

## What counts as Upstart13 IP

The authoritative list lives at [`.upstart13/ip-manifest.txt`](../.upstart13/ip-manifest.txt). Currently:

- `.claude/` — custom hooks, slash commands, fixes KB, settings, progress log
- `CLAUDE.md` — engineering rules, SDK corrections, version constraints
- `AGENTS.md` — internal project structure
- `docs/design-system/` — the design system (IP)
- `docs/system-design.md` — internal architecture notes
- `docs/proposals/` — internal proposals (if present)
- `.upstart13/`, `.githooks/`, `docs/handoff-customer-branch.md` — the AIDE-3 IP-protection infrastructure itself

When new IP paths are introduced, add them to the manifest in the same PR.

## How the controls fit together

**Primary path — the slash command.** `/push-to-customer` creates (or resets) a `customer-export/<remote-name>` branch from your current HEAD, removes every manifest path with `git rm`, appends those paths to `.gitignore` on the export branch (so re-merging `develop` can't re-introduce them), commits, and pushes to the customer remote. After the push you're returned to your source branch. The export branch is disposable — re-run the command after changes on `develop` and it refreshes.

**Backstop — the pre-push hook.** [`.githooks/pre-push`](../.githooks/pre-push) runs on every `git push`. It allowlists Upstart13-owned remotes (`github.com/Upstart13-com/*` and `github.com/upstart13/*`) and blocks any push to any other remote that carries a manifest path in the pushed tree. This catches the two common mistakes: engineers who forget to use `/push-to-customer`, and automation that shells out to `git push` directly.

**Installation.** `npm install` runs `prepare`, which sets `core.hooksPath` to `.githooks` in the clone. First time working in a fresh clone, run `npm install` (or `git config core.hooksPath .githooks` manually) so the hook is active.

## Procedure

### First-time setup for a customer engagement

```bash
# 1. Make sure hooks are active in your clone.
npm install                       # or: git config core.hooksPath .githooks

# 2. Add the customer remote.
git remote add meridian git@github.com:meridian-health/aide.git

# 3. Verify the backstop by attempting a raw push (expected: blocked).
git push meridian develop         # → refused by pre-push hook
```

### Every customer push

```bash
# In Claude Code:
/push-to-customer meridian main
```

The command will:

- confirm working tree is clean,
- refuse to proceed if the remote is an Upstart13 remote,
- show you the manifest paths it's about to strip and ask before pushing,
- create/refresh `customer-export/meridian`,
- detect whether the target branch on the customer remote already exists:
  - **First push** to an empty/unused target branch: uses `git push --force`.
  - **Subsequent updates**: `git fetch` first, then `git push --force-with-lease` so we never silently overwrite customer-side work.
- return you to your source branch.

### Adding a new IP path

1. Open a PR that adds the new file/directory.
2. In the same PR, append the path to `.upstart13/ip-manifest.txt`.
3. If a customer remote is already live, re-run `/push-to-customer` once the PR merges so the new path is excluded there too.

### Auditing an existing customer remote

If you suspect IP may already have leaked to a customer remote:

```bash
# Fetch the customer-side history without pulling it into any local branch.
git fetch <customer-remote>

# Check which manifest paths exist in the customer-side default branch.
for p in $(grep -v '^\s*#' .upstart13/ip-manifest.txt | grep -v '^\s*$'); do
  if git ls-tree -r --name-only <customer-remote>/<branch> -- "$p" 2>/dev/null | grep -q .; then
    echo "LEAKED: $p"
  fi
done
```

If anything is reported as `LEAKED`, clean up with `git filter-repo` (run against a fresh clone, push `--force-with-lease` to the customer remote, and coordinate with the customer before rewriting history on their side).

## Override — emergencies only

`git push --no-verify` bypasses the hook. This is an accident-prevention mechanism, not a security boundary; do not rely on it, and do not use it to "get past" the block without understanding what's in the tree. If you think the hook is wrong, fix the manifest.

## Known limitations

- The pre-push hook is a **client-side** control. A fresh clone that never ran `npm install` will not enforce it. The slash command is your primary line of defense; the hook is the secondary one.
- The hook fires only when git reaches the pre-push phase. If the remote URL is unreachable or auth fails before the hook runs, the error is a network error, not a hook block. Either way, the push does not complete — the hook is a defense-in-depth layer, not the only barrier.
- If multiple engineers push to the same customer remote from different clones, coordinate — `--force-with-lease` on updates will refuse a push that would overwrite someone else's recent commit, which is the safe outcome but means you'll need to rebase.

## Verified end-to-end (2026-04-24)

- `/push-to-customer`-flow pushed a stripped tree to `Upstart13-com/aide-customer-sim`; GitHub API confirmed zero IP paths reached the remote.
- Pre-push hook blocked a raw `git push` to `Raymond-Marrero/aide-customer-sim-host` (a simulated non-Upstart13 remote) with exit 1 and listed the five reachable IP paths before any network commit.
