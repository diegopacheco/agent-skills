#!/usr/bin/env bash
set -euo pipefail
source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/common.sh"

ensure_setup
ensure_sample
port="$(service_port sample)"
port_up "$port" && ! pid_alive sample && fail "port $port is used by another program"
export PORT="$port"
cd "$RUN/sample"
start_bg sample node src/server.mjs
wait_port "$port" up || fail "sample did not open port $port, see .run/logs/sample.log"
log "sample: $(service_url sample)"
