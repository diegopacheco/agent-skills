#!/usr/bin/env bash
set -euo pipefail

NAME="prose-llm-talk"
TARGET="${1:-}"
CLAUDE_SKILLS="${CLAUDE_SKILLS:-$HOME/.claude/skills}"
CODEX_SKILLS="${CODEX_SKILLS:-$HOME/.codex/skills}"
AGY_SKILLS="${AGY_SKILLS:-$HOME/.gemini/antigravity/skills}"
CLAUDE_RULES="${CLAUDE_RULES:-$HOME/.claude/CLAUDE.md}"
CODEX_RULES="${CODEX_RULES:-$HOME/.codex/AGENTS.md}"
AGY_RULES="${AGY_RULES:-$HOME/.gemini/GEMINI.md}"

if [ -z "$TARGET" ]; then
  echo "$NAME uninstaller"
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

uninstall_skill() {
  dest="$1/$NAME"
  if [ -d "$dest" ]; then
    rm -rf "$dest"
    echo "removed $dest"
  else
    echo "not installed in $dest"
  fi
  if [ -f "$2" ]; then
    drop_rule "$1" "$2"
    echo "removed rule from $2"
  fi
}

case "$TARGET" in
  claude) uninstall_skill "$CLAUDE_SKILLS" "$CLAUDE_RULES" ;;
  codex) uninstall_skill "$CODEX_SKILLS" "$CODEX_RULES" ;;
  agy) uninstall_skill "$AGY_SKILLS" "$AGY_RULES" ;;
  all)
    uninstall_skill "$CLAUDE_SKILLS" "$CLAUDE_RULES"
    uninstall_skill "$CODEX_SKILLS" "$CODEX_RULES"
    uninstall_skill "$AGY_SKILLS" "$AGY_RULES"
    ;;
  *) echo "usage: uninstall.sh [claude|codex|agy|all]" >&2; exit 1 ;;
esac
