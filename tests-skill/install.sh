#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NAME="tests-skill"
TARGET="${1:-}"
CLAUDE_SKILLS="${CLAUDE_SKILLS:-$HOME/.claude/skills}"
CODEX_SKILLS="${CODEX_SKILLS:-$HOME/.codex/skills}"
AGY_SKILLS="${AGY_SKILLS:-$HOME/.gemini/antigravity/skills}"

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

install_skill() {
  dest="$1/$NAME"
  rm -rf "$dest"
  mkdir -p "$dest"
  cp "$ROOT/SKILL.md" "$ROOT/principles.md" "$dest/"
  cp -R "$ROOT/layers" "$ROOT/types" "$ROOT/stacks" "$dest/"
  echo "installed $NAME to $dest"
}

case "$TARGET" in
  claude) install_skill "$CLAUDE_SKILLS" ;;
  codex) install_skill "$CODEX_SKILLS" ;;
  agy) install_skill "$AGY_SKILLS" ;;
  all)
    install_skill "$CLAUDE_SKILLS"
    install_skill "$CODEX_SKILLS"
    install_skill "$AGY_SKILLS"
    ;;
  *) echo "usage: install.sh [claude|codex|agy|all]" >&2; exit 1 ;;
esac
