#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LOOP="$ROOT/engine/loop.sh"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
PASS=0

ok() { PASS=$((PASS + 1)); echo "ok $PASS $1"; }
fail() { echo "FAILED: $1" >&2; printf '%s\n' "$OUT" >&2; exit 1; }
accepts() { local name="$1" want="$2"; shift 2; OUT="$("$@" 2>&1)" || fail "$name"; case "$OUT" in *"$want"*) ok "$name" ;; *) fail "$name" ;; esac; }
refuses() { local name="$1" want="$2"; shift 2; if OUT="$("$@" 2>&1)"; then fail "$name"; fi; case "$OUT" in *"$want"*) ok "$name" ;; *) fail "$name" ;; esac; }
commit() { git add src; git commit -qm "$1"; }

mkdir "$TMP/shop"
cd "$TMP/shop"
git init -q -b main
git config user.name tester
git config user.email tester@localhost
mkdir src
echo 'total=0' > src/cart.sh
commit base
BASE="$(git rev-parse HEAD)"
echo 'price=float' > src/price.sh; commit "price as float"; PRICE="$(git rev-parse HEAD)"
echo 'due=now' > src/loan.sh; commit "loan due date"; LOAN="$(git rev-parse HEAD)"
echo 'expires=now' > src/session.sh; commit "session expiry"; SESSION="$(git rev-parse HEAD)"
echo 'titel=cart' > src/label.sh; commit "cart label"; LABEL="$(git rev-parse HEAD)"

CLOCK='if grep -rn "=now" src; then echo "use the injected clock"; exit 1; fi'
MONEY='if grep -rn "=float" src; then echo "use cents"; exit 1; fi'
add() { "$LOOP" add --commit "$1" --class "$2" --damage "$3" --file "$4" --proof "$5" --summary "$6"; }

refuses "commands need init" "init first" "$LOOP" status
accepts "init creates the state" "created" "$LOOP" init
refuses "init never wipes findings" "already" "$LOOP" init
refuses "rate zero is refused" "whole number" "$LOOP" sample "$BASE..HEAD" --rate 0
accepts "risky commits are always sampled" "risky" "$LOOP" sample "$BASE..HEAD" --rate 1000000
[ "$("$LOOP" pending | wc -l | tr -d ' ')" = 1 ] || fail "only the risky commit is pending"
ok "commits outside the sample are not reviewed"
rm -rf .correct; "$LOOP" init > /dev/null
accepts "rate 1 samples every commit" "random" "$LOOP" sample "$BASE..HEAD" --rate 1
BEFORE="$(cat .correct/sample.tsv)"
"$LOOP" sample "$BASE..HEAD" --rate 1 > /dev/null
[ "$BEFORE" = "$(cat .correct/sample.tsv)" ] || fail "sampling twice"
ok "sampling twice does not duplicate commits"

refuses "a finding whose proof passes is dropped" "not proven" add "$LABEL" typo 1 src/label.sh true "invented"
refuses "a proof that cannot run proves nothing" "could not run" add "$LABEL" typo 1 src/label.sh no-such-command-here "invented"
[ ! -s .correct/findings.tsv ] || fail "dropped findings were recorded"
ok "dropped findings leave no trace"
accepts "a proven finding is saved" "F001 proven" add "$LOAN" wall-clock 3 src/loan.sh "$CLOCK" "due date reads the wall clock"
accepts "a second finding of the class is saved" "F002 proven" add "$SESSION" wall-clock 3 src/session.sh "$CLOCK" "expiry reads the wall clock"
accepts "a severe finding is saved" "F003 proven" add "$PRICE" float-money 9 src/price.sh "$MONEY" "price loses cents"
accepts "a small finding is saved" "F004 proven" add "$LABEL" typo 1 src/label.sh '! grep -q titel src/label.sh' "label typo"

accepts "one severe finding deserves a check" "correct       float-money" "$LOOP" rank
accepts "a repeated class deserves a check" "correct       wall-clock" "$LOOP" rank
accepts "a small one-off is only fixed" "fix-only      typo" "$LOOP" rank
accepts "top limits how many classes are corrected" "wait          wall-clock" "$LOOP" rank --top 1

refuses "a check that fails on the current code is refused" "fix the code first" "$LOOP" prove --class wall-clock --level lint --check "$CLOCK" --expect "injected clock"
echo 'due=clock' > src/loan.sh; echo 'expires=clock' > src/session.sh
refuses "a check that misses one past mistake is refused" "does not catch" "$LOOP" prove --class wall-clock --level lint --check 'if grep -n "=now" src/loan.sh; then echo "use the injected clock"; exit 1; fi' --expect "injected clock"
refuses "a check that fails for another reason is refused" "another reason" "$LOOP" prove --class wall-clock --level lint --check "$CLOCK" --expect "something else"
[ "$(cat src/loan.sh src/session.sh)" = "$(printf 'due=clock\nexpires=clock')" ] || fail "source was not restored"
ok "the fixed code is restored after a failed proof"
accepts "a check that catches every past mistake is kept" "2 of 2" "$LOOP" prove --class wall-clock --level lint --check "$CLOCK" --expect "injected clock"
[ "$(cat src/loan.sh src/session.sh)" = "$(printf 'due=clock\nexpires=clock')" ] || fail "source was not restored"
ok "the fixed code is restored after a proof"
accepts "checks pass on fixed code" "1/1 checks pass" "$LOOP" check
OUT="$("$LOOP" rank)"; case "$OUT" in *wall-clock*) fail "corrected class still ranked" ;; esac
ok "a corrected class leaves the ranking"

echo 'start=now' > src/loan.sh
refuses "the check stops the next repeat" "use the injected clock" "$LOOP" check
accepts "a finding outside the sample is allowed" "F005 proven" add "$BASE" wall-clock 3 src/loan.sh "$CLOCK" "found by the operator"
accepts "a repeat after a check means the check is weak" "fix-the-check wall-clock" "$LOOP" rank

"$LOOP" reviewed "$LOAN" > /dev/null
accepts "status counts each slice" "random: 3 sampled, 1 reviewed, 1 with findings" "$LOOP" status

export CLAUDE_SKILLS="$TMP/claude" CODEX_SKILLS="$TMP/codex"
"$ROOT/install.sh" both > /dev/null
for home in "$CLAUDE_SKILLS" "$CODEX_SKILLS"; do
  dest="$home/pareto-adversarial-correct"
  [ -f "$dest/SKILL.md" ] && [ -x "$dest/engine/loop.sh" ] && [ -f "$dest/references/reviewer.md" ] || fail "install in $home"
done
ok "install copies the skill for both agents"
"$ROOT/uninstall.sh" both > /dev/null
[ ! -e "$CLAUDE_SKILLS/pareto-adversarial-correct" ] && [ ! -e "$CODEX_SKILLS/pareto-adversarial-correct" ] || fail "uninstall"
ok "uninstall removes it from both agents"
echo "$PASS tests passed"
