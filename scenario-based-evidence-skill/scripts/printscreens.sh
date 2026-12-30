#!/usr/bin/env bash
set -euo pipefail
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/common.sh"

ensure_setup
mkdir -p printscreens
"$SCRIPTS/sample-report.sh"
node --disable-warning=ExperimentalWarning scripts/printscreens.ts
