#!/usr/bin/env bash
set -euo pipefail
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/common.sh"

sample_repo "${1:-$RUN/sample}"
log "sample repository ready"
