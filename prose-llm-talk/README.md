# prose-llm-talk

A skill that tells the agent how to talk to you: progress as x/y every 20 seconds, simple and direct wording, no LLM cliches, and the same eight-part summary after every task.

## How it Works

1. `install.sh` copies `SKILL.md` to the global skills folder of Claude Code, Codex or Antigravity.
2. It also adds one line to the global rules file of that agent, telling it to read the skill at the start of every session.
3. That line is what makes the rules apply to every reply. Without it a skill only loads when its description matches the task.
4. You can also call it by name: `be direct`, `be simple`, `use my prose`, `use my prose skill`, `use my direct skill`.
5. `uninstall.sh` removes the skill folder and that one line, and leaves the rest of the rules file as it was.

## Architecture

![architecture](diagrams/architecture.svg)

## Features

* Progress x/y: the agent prints `Progress x/y: <what is happening now>` before and after every tool call, so you are never left more than 20 seconds without news.
* Progress table: with more than 10 items, or a batch of features or bug fixes, it prints a table with one row per feature or request, its status and its own x/y.
* Simple and direct: answer first, short sentences, full file paths, no hedging, no repeating the question.
* Banned list: words like `load-bearing`, `delve`, `leverage`, `robust` and `seamless`, each with a plain replacement, plus no double dashes, em dashes, arrows or emojis.
* Task summary: eight fixed headings after every task, and one final summary when a request had several tasks.
* Request table: every reply that finishes a task ends with a table of every feature or request you asked for in the session, its status and whether it is done.
* Nothing skipped in silence: a heading with nothing to say prints `none`, so "not finished or not touched" always shows up.

## Task summary headings

| # | Heading | What goes there |
|---|---|---|
| 1 | What it does | What you can do now that you could not do before |
| 2 | How it works | The main steps and the files that matter |
| 3 | Pros | What is good about the solution |
| 4 | Cons | What is bad, slow, costly or risky |
| 5 | Not finished or not touched | What is not done, skipped, left alone or not verified, with the reason |
| 6 | What could be improved | The next changes worth making |
| 7 | Corner cases covered | Each case and the check that proves it |
| 8 | Corner cases not covered | Each case that will break or was never tried |

## Stack

* Markdown: the skill is one `SKILL.md` file, readable by Claude Code, Codex and Antigravity.
* Bash: `install.sh` and `uninstall.sh` use only `cp`, `grep`, `cat` and `rm`, with no dependencies.

## Install

```bash
./install.sh          # asks: claude, codex, agy or all
./install.sh claude
./install.sh codex
./install.sh agy
./install.sh all
```

## Uninstall

```bash
./uninstall.sh        # asks: claude, codex, agy or all
./uninstall.sh claude
./uninstall.sh codex
./uninstall.sh agy
./uninstall.sh all
```

| Target | Skill folder | Rules file that gets one line |
|---|---|---|
| `claude` | `~/.claude/skills/prose-llm-talk` | `~/.claude/CLAUDE.md` |
| `codex` | `~/.codex/skills/prose-llm-talk` | `~/.codex/AGENTS.md` |
| `agy` | `~/.gemini/antigravity/skills/prose-llm-talk` | `~/.gemini/GEMINI.md` |

Every path can be changed with an environment variable: `CLAUDE_SKILLS`, `CODEX_SKILLS`, `AGY_SKILLS`, `CLAUDE_RULES`, `CODEX_RULES`, `AGY_RULES`.

## Limits

* An agent has no timer. It prints progress between tool calls, so the 20 seconds is a rule it follows, not a guarantee.
* Running `install.sh` twice keeps a single rule line in the rules file.

## Layout

- `SKILL.md`: the rules for progress, wording, banned words, the task summary and the request table
- `install.sh`: installs the skill and the rule line for Claude Code, Codex, Antigravity or all
- `uninstall.sh`: removes the skill and the rule line
- `diagrams/architecture.svg`: the diagram above
