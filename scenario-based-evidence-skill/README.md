<p align="center"><img src="logo.svg" width="120" alt="scenario-based-evidence-skill logo"></p>

# scenario-based-evidence-skill

A skill for Claude Code and Codex that finds bugs in a web app by using it like a person, and proves every fix. Each bug gets the same scenario run on two commits: the one before the fix, which must fail, and the fix, which must pass. The result is one HTML file with screens, recordings, the fix diff and the test output.

## What problem it solves

"Fixed" is easy to say. A new test that passes does not show that the bug was ever there, and a test that failed before may have failed for another reason. This skill refuses to write a report unless the scenario failed on the old commit, with the expected failure, and passed on the fix.

## How it works?

1. The agent fills `evidence/config.mjs` with the real commands of the project.
2. It writes user stories as scenarios in `scenarios/`, before reading how the code does it.
3. `evidence.sh check` runs them on the files as they are now.
4. The agent fixes each bug in its own commit and lists it in `evidence/bugs.mjs`.
5. `evidence.sh report` builds both commits of each fix in temporary copies, runs the scenario on both and records them.
6. It writes `evidences/<date>/index.html`, or stops and says what was not proven.

## Architecture

<p align="center"><img src="diagrams/architecture.svg" alt="Scenarios and config go to Base and Head, both go to the judge, and the judge lets the report be written"></p>

## Features

* **Base and Head**: the same steps on both commits, so the only difference is the fix.
* **Right reason only**: a missing button, a timeout or a mistake in the scenario is `Could not run`, never proof.
* **Open bugs**: a bug with no fix is shown as open, so the report is useful before the fix too.
* **Regression check**: every scenario also runs on the last version. A bug that came back makes the command fail.
* **One file**: styles, screens, videos and diffs are inside the HTML. It opens without a server.
* **Any web stack**: scenarios need no packages in the project, and the config is only commands.
* **Safe**: works on temporary copies and free ports, and never changes the working tree or the branch.
* **Progress**: prints `Progress x/y` at least every 10 seconds.

## Stack

* **Node.js 22.18 or newer**: runs the TypeScript engine with no build step.
* **Playwright**: drives headless Chromium, takes the screens and records the videos.
* **TypeScript**: strict types for the engine. Used only in development.

## Commands

| Command | What it does |
|---|---|
| `evidence.sh init` | Creates the config, the bug list and the shared actions. Keeps files that exist |
| `evidence.sh check [--only S01,S02]` | Runs the scenarios on the files as they are now |
| `evidence.sh report [--only S01] [--date 2026-12-30]` | Proves every bug and writes the report |

Fields and rules: [config](references/config.md), [finding scenarios](references/finding-scenarios.md), [writing scenarios](references/writing-scenarios.md).

## Design decisions

* **`run` and `check` are separate.** `run` does the steps and `check` has the promise. Only an `expect` that fails in `check` is a failure.
* **`failure` is required for each bug.** It is the text that must be in the failure on Base.
* **Dependencies are installed for each commit.** It is slower, but a fix that changes a dependency is tested with the right one.
* **The engine stays in the skill.** A project only gets its config, bugs, scenarios and reports.

## Limits

* Web apps only. No APIs, CLIs or native apps.
* One commit per fix. A squash or rebase removes the commit that the evidence needs.
* Each scenario runs once on each commit, so a bug that shows only sometimes can be missed.
* Reports have code and screens in them. Look before you publish one.

## Sample

[`sample/app`](sample/app) is a small app for trip expenses with 4 planted bugs, and [`sample/fixes`](sample/fixes) has the fix of 3 of them. The scripts turn both into a git repository in `.run/sample`, one commit per fix.

**The report.** Totals, filters by kind, and the first bug: removing one coffee removed both.

![Report](printscreens/01-report.png)

**Recording.** The whole scenario on the fix commit, in slow motion.

![Recording](printscreens/02-recording.png)

**Fix diff.** The code that fixed the bug.

![Fix diff](printscreens/03-fix-diff.png)

**Open bug.** `12,50` is stored as `12`. There is no fix, so only the last version is shown.

![Open bug](printscreens/04-open-bug-and-scenarios.png)

## How to run

```bash
./install.sh
```

It asks for Claude, Codex or both. `./install.sh claude`, `codex` or `both` skips the question, and `./uninstall.sh` removes it.

Then, in a repository: `/scenario-based-evidence-skill` in Claude Code or `$scenario-based-evidence-skill` in Codex.

## Scripts

All scripts live in `scripts/` and run from any directory of the repository. They are for working on the skill and are not installed with it.

| Script | What it does |
|---|---|
| `./scripts/setup.sh` | Installs dependencies and Chromium, and creates the sample repository |
| `./scripts/build-all.sh` | Type checks the engine |
| `./scripts/start-all.sh` | Starts the sample app and prints its full link |
| `./scripts/status.sh` | Shows the sample port as UP or DOWN |
| `./scripts/ui.sh` | Opens the sample app in the browser |
| `./scripts/stop-all.sh` | Stops the sample app |
| `./scripts/test-all.sh` | Runs the type check and every test, in about 90 seconds |
| `./scripts/unit-test.sh` | Runs the unit tests |
| `./scripts/e2e-test.sh` | Runs the engine on the sample, with every case it must refuse |
| `./scripts/sample-repo.sh` | Creates the sample repository again |
| `./scripts/sample-report.sh` | Writes the evidence report of the sample |
| `./scripts/printscreens.sh` | Writes the report and retakes the printscreens |

Ports are declared in `scripts/ports.env`.

```bash
./scripts/setup.sh
./scripts/build-all.sh
./scripts/start-all.sh
./scripts/status.sh
./scripts/ui.sh
./scripts/stop-all.sh
```
