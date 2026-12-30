#!/usr/bin/env bash
set -euo pipefail

STATE=".correct"
SAMPLE="$STATE/sample.tsv"
FINDINGS="$STATE/findings.tsv"
CHECKS="$STATE/checks.tsv"
BAD="$STATE/bad-code"
RISKY="$STATE/risky"
DEFAULT_RISKY='auth|login|passw|token|secret|crypt|pay|money|billing|invoice|price|migration|schema|\.sql$|openapi|mutex|concurren'
TAB="$(printf '\t')"

die() { echo "loop: $*" >&2; exit 1; }

cd "$(git rev-parse --show-toplevel 2>/dev/null || echo /nonexistent)" 2>/dev/null || die "not a git repository"

ready() { [ -f "$FINDINGS" ] || die "run loop.sh init first"; }

flat() { printf '%s' "$1" | tr '\t\n' '  '; }

sha() { git rev-parse --verify -q "$1^{commit}" || die "no such commit $1"; }

is_number() { case "$1" in ''|*[!0-9]*|0*) return 1 ;; esac; }

run() {
  OUT="$(bash -c "$1" 2>&1)" && CODE=0 || CODE=$?
  case "$CODE" in 126|127) printf '%s\n' "$OUT" >&2; die "command could not run: $1" ;; esac
}

cmd_init() {
  [ ! -f "$FINDINGS" ] || die "already initialized, see loop.sh status"
  mkdir -p "$BAD"
  : > "$SAMPLE"; : > "$FINDINGS"; : > "$CHECKS"
  printf '%s\n' "$DEFAULT_RISKY" > "$RISKY"
  echo "created $STATE/, edit $RISKY to match the risky paths of this repo"
}

cmd_sample() {
  ready
  local range="" rate=10 seed=0 commits commit slice pick
  while [ $# -gt 0 ]; do
    case "$1" in
      --rate) rate="$2"; shift 2 ;;
      --seed) seed="$2"; shift 2 ;;
      *) range="$1"; shift ;;
    esac
  done
  [ -n "$range" ] || die "usage: loop.sh sample <base>..<head> [--rate 10] [--seed 0]"
  is_number "$rate" || die "--rate must be a whole number above 0"
  commits="$(git rev-list --no-merges --reverse "$range")" || die "bad range $range"
  for commit in $commits; do
    grep -q "^$commit$TAB" "$SAMPLE" && continue
    if git show --format= --name-only "$commit" | grep -Eiqf "$RISKY"; then
      slice=risky
    else
      pick="$(printf '%s%s' "$seed" "$commit" | git hash-object --stdin | cut -c1-7)"
      if [ $((16#$pick % rate)) -eq 0 ]; then slice=random; else slice=skipped; fi
    fi
    if [ "$slice" = skipped ]; then
      printf '%s\t%s\t%s\n' "$commit" "$slice" "-" >> "$SAMPLE"
    else
      printf '%s\t%s\t%s\n' "$commit" "$slice" "pending" >> "$SAMPLE"
    fi
  done
  cmd_pending
}

cmd_pending() {
  ready
  local commit slice state
  while IFS="$TAB" read -r commit slice state; do
    [ "$state" = pending ] || continue
    echo "$slice $(git log -1 --format='%h %s' "$commit")"
  done < "$SAMPLE"
}

cmd_reviewed() {
  ready
  [ $# -eq 1 ] || die "usage: loop.sh reviewed <commit>"
  local commit tmp
  commit="$(sha "$1")"
  grep -q "^$commit$TAB.*$TAB" "$SAMPLE" || die "$1 is not in the sample"
  tmp="$(mktemp)"
  awk -F'\t' -v OFS='\t' -v c="$commit" '$1==c{$3="reviewed"} {print}' "$SAMPLE" > "$tmp"
  mv "$tmp" "$SAMPLE"
  echo "reviewed $1"
}

cmd_add() {
  ready
  local commit="" class="" damage="" path="" proof="" summary="" slice id
  while [ $# -gt 0 ]; do
    case "$1" in
      --commit) commit="$2" ;;
      --class) class="$2" ;;
      --damage) damage="$2" ;;
      --file) path="$2" ;;
      --proof) proof="$2" ;;
      --summary) summary="$2" ;;
      *) die "unknown option $1" ;;
    esac
    shift 2
  done
  [ -n "$commit" ] && [ -n "$class" ] && [ -n "$path" ] && [ -n "$proof" ] && [ -n "$summary" ] || die "add needs --commit --class --damage --file --proof --summary"
  case "$class" in *[!a-z0-9-]*) die "--class is lowercase words with dashes, like raw-money-float" ;; esac
  case "$damage" in 1|3|9) ;; *) die "--damage is 1 (annoying), 3 (wrong result) or 9 (money, data or security)" ;; esac
  case "$path" in /*|*..*) die "--file is a path inside the repo" ;; esac
  [ -f "$path" ] || die "no such file $path"
  commit="$(sha "$commit")"
  slice="$(awk -F'\t' -v c="$commit" '$1==c{print $2}' "$SAMPLE")"
  [ -n "$slice" ] || slice=operator
  run "$proof"
  [ "$CODE" -ne 0 ] || die "not proven: the proof passes on the current code, so nothing is broken. Finding dropped"
  id="$(printf 'F%03d' $(( $(wc -l < "$FINDINGS") + 1 )))"
  mkdir -p "$BAD/$id/$(dirname "$path")"
  cp "$path" "$BAD/$id/$path.txt"
  printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$id" "$(date '+%Y-%m-%d')" "$commit" "$slice" "$class" "$damage" "$path" "$(flat "$proof")" "$(flat "$summary")" >> "$FINDINGS"
  echo "$id proven, bad code saved in $BAD/$id/"
}

cmd_rank() {
  ready
  local top=3
  [ "${1:-}" != --top ] || top="${2:-}"
  is_number "$top" || die "--top must be a whole number above 0"
  [ -s "$FINDINGS" ] || { echo "no findings yet"; return; }
  awk -F'\t' '
    FILENAME==ARGV[1] { covered[$1]=$5; next }
    { seen[$5]++; if (($5 in covered) && seen[$5] <= covered[$5]) next
      n[$5]++; sum[$5]+=$6; if ($6>max[$5]) max[$5]=$6
      if ($4=="random") rnd[$5]++ }
    END { for (c in n) printf "%d\t%s\t%d\t%d\t%d\t%s\n", sum[c], c, n[c], max[c], rnd[c], (c in covered ? "repeat" : "new") }
  ' "$CHECKS" "$FINDINGS" | sort -t "$TAB" -k1,1nr -k2,2 | awk -F'\t' -v top="$top" '
    { row[NR]=$0; total+=$1 }
    END {
      if (!NR) { print "every class has a check"; exit }
      printf "%-13s %-28s %8s %6s %5s %6s %6s\n", "ACTION", "CLASS", "FINDINGS", "DAMAGE", "SHARE", "TOTAL", "RANDOM"
      for (i=1; i<=NR; i++) {
        split(row[i], f, "\t"); before=run; run+=f[1]
        action="wait"
        if (f[3]<2 && f[4]<9 && f[6]=="new") action="fix-only"
        else if (picked<top && before<0.8*total) { action=(f[6]=="repeat" ? "fix-the-check" : "correct"); picked++ }
        printf "%-13s %-28s %8d %6d %4d%% %5d%% %6d\n", action, f[2], f[3], f[1], 100*f[1]/total, 100*run/total, f[5]
      }
    }'
}

restore() {
  [ -n "${TARGET:-}" ] || return 0
  if [ -n "$BACKUP" ]; then cp "$BACKUP" "$TARGET"; rm -f "$BACKUP"; else rm -f "$TARGET"; fi
  TARGET=""
}

cmd_prove() {
  ready
  local class="" level="" check="" expect="" id path count=0 tmp
  while [ $# -gt 0 ]; do
    case "$1" in
      --class) class="$2" ;;
      --level) level="$2" ;;
      --check) check="$2" ;;
      --expect) expect="$2" ;;
      *) die "unknown option $1" ;;
    esac
    shift 2
  done
  [ -n "$class" ] && [ -n "$check" ] && [ -n "$expect" ] || die "prove needs --class --level --check --expect"
  case "$level" in architecture|types|lint|test) ;; *) die "--level is architecture, types, lint or test" ;; esac
  run "$check"
  [ "$CODE" -eq 0 ] || { printf '%s\n' "$OUT" >&2; die "the check fails on the current code, fix the code first"; }
  TARGET=""; BACKUP=""
  trap restore EXIT
  trap 'exit 130' INT TERM
  while IFS="$TAB" read -r id path; do
    BACKUP=""
    if [ -f "$path" ]; then BACKUP="$(mktemp)"; cp "$path" "$BACKUP"; fi
    mkdir -p "$(dirname "$path")"
    TARGET="$path"
    cp "$BAD/$id/$path.txt" "$path"
    run "$check"
    restore
    [ "$CODE" -ne 0 ] || die "the check passes with the bad code of $id, it does not catch the mistake"
    printf '%s' "$OUT" | grep -qF -- "$expect" || { printf '%s\n' "$OUT" >&2; die "the check failed on $id for another reason, '$expect' is not in its output"; }
    count=$((count + 1))
    echo "caught $id $path"
  done < <(awk -F'\t' -v OFS='\t' -v c="$class" '$5==c{print $1, $7}' "$FINDINGS")
  [ "$count" -gt 0 ] || die "no findings in class $class"
  tmp="$(mktemp)"
  awk -F'\t' -v c="$class" '$1!=c' "$CHECKS" > "$tmp"
  printf '%s\t%s\t%s\t%s\t%s\n' "$class" "$level" "$(flat "$check")" "$(date '+%Y-%m-%d')" "$count" >> "$tmp"
  mv "$tmp" "$CHECKS"
  echo "$class is corrected at level $level, $count of $count past mistakes caught"
}

cmd_check() {
  ready
  local class level check date count failed=0 total=0
  while IFS="$TAB" read -r class level check date count; do
    total=$((total + 1))
    run "$check" < /dev/null
    if [ "$CODE" -eq 0 ]; then echo "pass $class"; else echo "FAIL $class"; printf '%s\n' "$OUT"; failed=$((failed + 1)); fi
  done < "$CHECKS"
  echo "$((total - failed))/$total checks pass"
  [ "$failed" -eq 0 ]
}

cmd_status() {
  ready
  awk -F'\t' '
    FILENAME==ARGV[1] { hit[$3]=1; next }
    { n[$2]++; if ($3=="reviewed") { r[$2]++; if ($1 in hit) h[$2]++ } }
    END {
      split("risky random", s, " ")
      for (i=1; i<=2; i++) printf "%s: %d sampled, %d reviewed, %d with findings\n", s[i], n[s[i]], r[s[i]], h[s[i]]
      printf "skipped: %d\n", n["skipped"]
    }' "$FINDINGS" "$SAMPLE"
  echo "findings: $(wc -l < "$FINDINGS" | tr -d ' '), checks: $(wc -l < "$CHECKS" | tr -d ' ')"
}

case "${1:-}" in
  init|sample|pending|reviewed|add|rank|prove|check|status) c="$1"; shift; "cmd_$c" "$@" ;;
  *) echo "usage: loop.sh init|sample|pending|reviewed|add|rank|prove|check|status" >&2; exit 1 ;;
esac
