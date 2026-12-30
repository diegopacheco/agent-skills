#!/usr/bin/env bash
set -euo pipefail
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/common.sh"

ensure_setup
node --disable-warning=ExperimentalWarning --test "tests/unit/*.test.ts"
