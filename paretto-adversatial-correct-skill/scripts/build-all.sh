#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
for script in "$ROOT"/*.sh "$ROOT"/engine/*.sh "$ROOT"/scripts/*.sh; do
  bash -n "$script"
done
echo "every script parses"
