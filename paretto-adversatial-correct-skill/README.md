<p align="center"><img src="logo.svg" width="120" alt="pareto-adversarial-correct logo"></p>

# pareto-adversarial-correct

A skill for Claude Code and Codex that stops repeated agent mistakes without reviewing every change. It reviews a sample, keeps only proven findings, and turns the few mistake classes that cost the most into checks that run on every change.

## The problem

Agents write more code than a person can review. Reviewing everything does not scale, and reviewing nothing lets the same mistakes return. A review costs time on every change. A check costs time once. This skill uses a small number of reviews to decide which checks to build.

## How it works

1. **Sample**: every commit touching a risky path, plus about 1 in N of the rest.
2. **Adversarial**: a fresh agent attacks each sampled commit. A finding counts only when a command fails because of it.
3. **Pareto**: findings are grouped into classes and ranked by total damage. At most 3 classes are picked.
4. **Correct**: with human approval, each picked class is made impossible through architecture, types, a lint or a test. The check must fail on the saved bad code.
5. The next round samples only new commits. A class that comes back is marked `fix-the-check`.

## Architecture

<p align="center"><img src="diagrams/architecture.svg" alt="architecture"></p>

## Features

* **Random slice**: finds mistakes in places nobody thought were risky, and is counted apart from the risky slice.
* **Repeatable sample**: the pick comes from a hash of the seed and the commit, so an agent cannot choose easy commits.
* **Proof gate**: a finding whose proof passes, or cannot run, is dropped.
* **Damage ranking**: 1 annoying, 3 wrong result, 9 money, data or security. Two money bugs beat ten typos.
* **Check gate**: a check that misses one past mistake, or fails for another reason, is refused.
* **Human approval**: a person approves rules, not every line of code. This is an instruction in `SKILL.md`, the script does not enforce it.

## Stack

* **Bash 3.2, git and awk**: `engine/loop.sh` runs on a stock macOS with nothing to install.

## Commands

| Command | What it does |
|---|---|
| `loop.sh init` | Creates `.correct/` in the target repo |
| `loop.sh sample <base>..<head> [--rate 10] [--seed 0]` | Picks the commits to review |
| `loop.sh pending` | Lists sampled commits not reviewed yet |
| `loop.sh add --commit --class --damage --file --proof --summary` | Runs the proof, saves the finding and the bad code |
| `loop.sh reviewed <commit>` | Marks a commit as reviewed, with or without findings |
| `loop.sh rank [--top 3]` | Ranks the classes and says what to do with each |
| `loop.sh prove --class --level --check --expect` | Runs the check against every saved bad file, keeps it when all are caught |
| `loop.sh check` | Runs every kept check, for CI or a `Stop` hook |
| `loop.sh status` | Counts per slice, findings and checks |

## Data

Everything lives in `.correct/` of the target repo and is committed, so the next round has history to rank.

| File | Content |
|---|---|
| `risky` | One regex over file paths |
| `sample.tsv` | Commit, slice, state |
| `findings.tsv` | Id, date, commit, slice, class, damage, file, proof, summary |
| `checks.tsv` | Class, level, command, date, past mistakes covered |
| `bad-code/<id>/` | The file as it was when the mistake was proven |

## Design decisions

* A class needs 2 findings, or 1 with damage 9, before it gets a check. A small one-off is `fix-only`.
* Classes are picked until they cover 80% of the open damage, or the `--top` limit is reached.
* Bad code is saved with a `.txt` ending so compilers and linters ignore it.
* `prove` swaps one file at a time in the working tree and restores it in a trap. Do not edit those files while it runs.

## Limits

* Bugs in commits outside the sample can get through.
* A finding holds one file. A mistake spread over many files needs one finding per file.
* Checks and proofs are shell commands stored in the repo, and `loop.sh check` runs them. Review changes to `.correct/checks.tsv` like code.

## How to run

```
./install.sh            asks for Claude, Codex or both
./install.sh claude     or codex, or both
./uninstall.sh both
```

Then in a repository: `/pareto-adversarial-correct` in Claude Code or `$pareto-adversarial-correct` in Codex.

## Scripts

| Script | What it does |
|---|---|
| `./scripts/build-all.sh` | Checks that every script parses |
| `./scripts/e2e-test.sh` | Runs the whole loop on a temporary git repo, plus install and uninstall |
| `./scripts/test-all.sh` | Runs both |

There is no `start-all.sh`, `stop-all.sh`, `status.sh` or `ui.sh` because the skill has no service and no UI.

## Credits

The correct step follows the idea of the `correct` skill from [pstack](https://github.com/cursor/plugins/tree/main/pstack).
