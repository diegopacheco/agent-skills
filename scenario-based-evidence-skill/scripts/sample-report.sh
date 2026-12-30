#!/usr/bin/env bash
set -euo pipefail
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/common.sh"

ensure_setup
sample_repo "$RUN/sample"
cd "$RUN/sample"
"$ROOT/evidence.sh" report "$@"
