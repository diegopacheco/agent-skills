#!/usr/bin/env bash
set -euo pipefail
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/common.sh"

port_up "$(service_port sample)" || fail "the sample is down, run ./scripts/start-all.sh first"
open "$(service_url sample)"
