#!/usr/bin/env bash
set -euo pipefail

SKILL="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
[ -d "$SKILL/node_modules/@playwright/test" ] || (cd "$SKILL" && npm install --omit=dev && npx playwright install chromium)
exec node --disable-warning=ExperimentalWarning "$SKILL/engine/cli.ts" "$@"
