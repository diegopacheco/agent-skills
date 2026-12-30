---
name: pareto-adversarial-correct
description: Stop repeated agent mistakes without reviewing every change. Samples commits (all risky ones plus a random slice), attacks them with a fresh adversarial reviewer, keeps only findings proven by a failing command, ranks the mistake classes by damage, and makes the top few impossible with a check proven on the real bad code. Use when the user runs /pareto-adversarial-correct or asks to sample reviews, scale code review, find repeated agent mistakes, or turn review findings into checks.
allowed-tools: [Bash, Read, Write, Edit, Glob, Grep, Agent]
---

# pareto-adversarial-correct

Reviewing every change does not scale. A review costs time on every change, a check costs time once. So review a sample, and use what it finds to decide which checks to build.

```
LOOP=<skill-dir>/engine/loop.sh
```

Run it from inside the target repository. State lives in `.correct/` and is committed, because it is the history the next round needs.

## Rules

* No proof, no finding. A proof is a command that fails on the current code because of the mistake.
* Rank by damage, never by how easy the fix is.
* A mistake seen once gets a fix and a test. A class gets a check when it was seen twice, or once with damage 9.
* At most 3 classes per round.
* A check is kept only when it fails on the saved bad code of every finding in its class, for the right reason.
* Run the whole round without asking for approval. The gates decide: the check passes on the current code and fails on every saved mistake. An exception to a check goes on the offending line with a reason.
* Follow git-gh-skill: own branch, small commits, merge only, never push.

## Round

### 0. Checks first
`$LOOP init` on the first run, then edit `.correct/risky`, one regex over file paths, to match the risky paths you find in the repo.
On later runs start with `$LOOP check`. Fix what fails before reviewing. Never spend review on what a check already catches.

### 1. Sample
`$LOOP sample <base>..<head> --rate 10`
Every commit touching a risky path is picked, plus about 1 in 10 of the rest. The same seed always gives the same sample. Commits seen before are not picked again. Do not swap commits you find boring.

### 2. Adversarial
For each line of `$LOOP pending`, start a fresh agent with `references/reviewer.md` and the commit. Never use the agent that wrote the change. Without subagents, start a new session.
Run each proof yourself, then record it before fixing anything, since `add` saves the bad code:
```
$LOOP add --commit <sha> --class <mistake-class> --damage 1|3|9 --file <path> --proof '<command that fails>' --summary '<one line>'
```
`not proven` means the finding is dropped. Do not argue with it.
Then `$LOOP reviewed <sha>`, also when nothing was found. A clean review is data too.
When the user corrects you in chat, record that with `add` as well. Read the classes in `.correct/findings.tsv` first and reuse a name when it is the same mistake.

### 3. Pareto
`$LOOP rank`

| Action | Do |
|---|---|
| `correct` | Make the class impossible in this round |
| `fix-the-check` | The class came back after its check. Repair the check or move it to a higher level |
| `fix-only` | Fix it and add a test, no new rule |
| `wait` | Fix the bug, leave the class for a later round |

RANDOM counts findings from the random slice. Risky code is reviewed more, so it always shows more findings. Use RANDOM to see what is common in the whole repo.

### 4. Correct
For each picked class use the highest level that works:

1. `architecture`: one owner, internals hidden, the wrong import does not compile.
2. `types`: the bad value cannot be built.
3. `lint`: a check whose error names what to use instead.
4. `test`: the behavior is asserted.

Fix the code, build the check, then prove it:
```
$LOOP prove --class <class> --level lint --check '<command>' --expect '<words in its error>'
```
It puts each saved bad file back, expects the check to fail with those words, and restores your file.
Add the rule and what enforces it to the rule table in `CLAUDE.md` or `AGENTS.md`.
Add `$LOOP check` to the CI of the repo when it has one, so the checks run without anyone asking.

### 5. Next round
`$LOOP status`. If the random slice is clean, use a larger `--rate` next time. If a bug escaped to the user, use a smaller one. Stop adding checks when the top class costs less than building and keeping its check. Keep the random slice running.

## Reply
The sample size and slices, findings proven and dropped, the ranking, each class corrected with its level and why a higher level did not work, and what was not reviewed.
