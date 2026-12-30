---
name: scenario-based-evidence-skill
description: Finds bugs in a web app by using it like a person, and proves every fix. Writes user stories as Playwright scenarios, runs each one on the commit before the fix (must fail, for the expected reason) and on the fix commit (must pass), and writes one self-contained light-theme HTML report with screenshots, recordings, the fix diff and the test output. Use when the user runs /scenario-based-evidence-skill or asks for scenario based evidence, proof that a bug was real and is fixed, before and after evidence, base and head recordings, or an evidence report.
allowed-tools: [Bash, Read, Write, Edit, Glob, Grep, AskUserQuestion]
---

# Scenario Based Evidence

Answer one question for each bug: was it really there, and is it really gone?

The same scenario runs on two commits. **Base** is the parent of the fix and must fail. **Head** is the
fix and must pass. The engine refuses to write a report when that is not true.

## Requests

| Request | What to do |
|---|---|
| `/scenario-based-evidence-skill` | All steps below |
| `/scenario-based-evidence-skill bug <text>` | Steps 1, 3, 4, 5, 6 and 7 for that one bug, with `--only` |
| `/scenario-based-evidence-skill report` | Steps 6 and 7 only |

## Needs

* A web app in a git repository, Node.js 22.18 or newer, npm and tar.
* A start command that listens on the `PORT` it gets.
* APIs, CLIs and native apps are not covered. Say so and stop.

## Engine

`evidence.sh` is in the folder of this skill. Run it from the root of the app:

| Command | What it does |
|---|---|
| `evidence.sh init` | Creates `evidence/config.mjs`, `evidence/bugs.mjs` and `scenarios/actions.mjs`. Keeps files that exist |
| `evidence.sh check [--only S01,S02]` | Runs the scenarios on the files as they are now, committed or not |
| `evidence.sh report [--only S01] [--date 2026-12-30]` | Proves every bug and writes `evidences/<date>/index.html` |

Every run works on temporary copies on free ports. It never changes the working tree or the branch.
Never copy or edit the engine to make one project work. Use the config.

## Steps

1. **Set up.** Run `init` and fill `evidence/config.mjs` from the real files of the project. Read
   [references/config.md](references/config.md). Never guess a command.
2. **List user stories.** Read [references/finding-scenarios.md](references/finding-scenarios.md). Cover data loss first,
   then wrong results, security and friction.
3. **Write the scenarios.** One file per story. Read [references/writing-scenarios.md](references/writing-scenarios.md).
   Write what a person expects before reading how the code does it.
4. **Run `check`.** Keep the scenarios that pass, they show what was checked. For each one that fails, decide
   if the app or the scenario is wrong. `Could not run` is always a scenario or config problem.
5. **Fix.** One commit per bug, with only that fix. Run `check --only` before the commit. Add the bug to
   `evidence/bugs.mjs` with its fix commit. A bug that is not going to be fixed now goes in without `fix`, and
   the report shows it as open.
6. **Run `report`.** Read the reason when it refuses, and fix the cause.
7. **Look at the report.** Open it headless, take screenshots and read them. For each bug, the Base picture must
   show the problem to a person who has not read the code. If it does not, set `focus` or `viewport`.

## Rules

* Never change what a scenario expects just to make it pass. If the expectation was wrong, say so to the user.
* Never write `failure` before seeing the scenario fail. Copy it from the output of `check`.
* Never report a bug as fixed without a report that ran.
* If the user asked only to find bugs, do not fix them. Leave them open in the report.
* Commits follow git-gh-skill when it is installed: project name first, no Co-Authored-By lines, no rebase, no push.
  Rebase or squash also breaks the evidence, because the fix commit is gone.
* The report holds code, screens and test output. Commit `evidences/` or publish it only when the user asks. Use
  invented data in scenarios, never real names, keys or customer data.
* No comments in scenarios or config.
* The browser is always headless Chromium from Playwright, never the Chrome of the user.
* Print progress while it runs. The engine prints `Progress x/y` at least every 10 seconds, pass it on.

## Tell the user at the end

* Scenarios written, passed and failed, and bugs fixed and open, with exact numbers.
* The path of the report.
* What was not covered: stories not tried, and features with no scenario.
