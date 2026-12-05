#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NAME="prose-llm-talk"
TARGET="${1:-}"
CLAUDE_SKILLS="${CLAUDE_SKILLS:-$HOME/.claude/skills}"
CODEX_SKILLS="${CODEX_SKILLS:-$HOME/.codex/skills}"
AGY_SKILLS="${AGY_SKILLS:-$HOME/.gemini/antigravity/skills}"
CLAUDE_RULES="${CLAUDE_RULES:-$HOME/.claude/CLAUDE.md}"
CODEX_RULES="${CODEX_RULES:-$HOME/.codex/AGENTS.md}"
AGY_RULES="${AGY_RULES:-$HOME/.gemini/GEMINI.md}"

if [ -z "$TARGET" ]; then
  echo "$NAME installer"
  echo ""
  echo "1) Global Claude ($CLAUDE_SKILLS/$NAME)"
  echo "2) Global Codex ($CODEX_SKILLS/$NAME)"
  echo "3) Global Antigravity ($AGY_SKILLS/$NAME)"
  echo "4) All"
  echo ""
  read -r -p "Choose an option [1-4]: " choice
  case "$choice" in
    1) TARGET=claude ;;
    2) TARGET=codex ;;
    3) TARGET=agy ;;
    4) TARGET=all ;;
    *) echo "invalid option: $choice" >&2; exit 1 ;;
  esac
fi

rule_line() {
  echo "* Always follow the $NAME skill in every reply. Read $1/$NAME/SKILL.md at the start of every session."
}

drop_rule() {
  [ -f "$2" ] || return 0
  grep -vxF "$(rule_line "$1")" "$2" > "$2.tmp" || true
  cat "$2.tmp" > "$2"
  rm "$2.tmp"
}

add_rule() {
  drop_rule "$1" "$2"
  mkdir -p "$(dirname "$2")"
  if [ -s "$2" ] && [ -n "$(tail -c1 "$2")" ]; then
    echo "" >> "$2"
  fi
  rule_line "$1" >> "$2"
  echo "added rule to $2"
}

install_skill() {
  dest="$1/$NAME"
  rm -rf "$dest"
  mkdir -p "$dest"
  cp "$ROOT/SKILL.md" "$dest/"
  echo "installed $NAME to $dest"
  add_rule "$1" "$2"
}

case "$TARGET" in
  claude) install_skill "$CLAUDE_SKILLS" "$CLAUDE_RULES" ;;
  codex) install_skill "$CODEX_SKILLS" "$CODEX_RULES" ;;
  agy) install_skill "$AGY_SKILLS" "$AGY_RULES" ;;
  all)
    install_skill "$CLAUDE_SKILLS" "$CLAUDE_RULES"
    install_skill "$CODEX_SKILLS" "$CODEX_RULES"
    install_skill "$AGY_SKILLS" "$AGY_RULES"
    ;;
  *) echo "usage: install.sh [claude|codex|agy|all]" >&2; exit 1 ;;
esac
