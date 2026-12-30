#!/usr/bin/env bash
set -euo pipefail
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/common.sh"

require node
require git
npm install
npx playwright install chromium
sample_repo "$RUN/sample"
log "setup done"
