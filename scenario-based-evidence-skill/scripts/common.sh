#!/usr/bin/env bash
set -euo pipefail

SCRIPTS="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPTS/.." && pwd)"
RUN="$ROOT/.run"
LOGS="$RUN/logs"
mkdir -p "$LOGS"
cd "$ROOT"

log() {
  printf "%s\n" "$*"
}

fail() {
  printf "ERROR: %s\n" "$*" >&2
  exit 1
}

require() {
  command -v "$1" >/dev/null 2>&1 || fail "$1 is required but not installed"
}

service_names() {
  sed '/^$/d' "$SCRIPTS/ports.env" | cut -d= -f1
}

service_port() {
  awk -F= -v n="$1" '$1==n{print $2; exit}' "$SCRIPTS/ports.env"
}

service_url() {
  printf "http://localhost:%s\n" "$(service_port "$1")"
}

port_pid() {
  lsof -ti "tcp:$1" -sTCP:LISTEN 2>/dev/null | head -1 || true
}

port_up() {
  [ -n "$(port_pid "$1")" ]
}

pid_alive() {
  [ -f "$RUN/$1.pid" ] && kill -0 "$(cat "$RUN/$1.pid")" 2>/dev/null
}

wait_port() {
  local port state tries
  port="$1"
  state="$2"
  tries=30
  while [ "$tries" -gt 0 ]; do
    if port_up "$port"; then
      [ "$state" = "up" ] && return 0
    else
      [ "$state" = "down" ] && return 0
    fi
    sleep 1
    tries=$((tries - 1))
  done
  return 1
}

start_bg() {
  local name
  name="$1"
  shift
  if pid_alive "$name"; then
    log "$name already running"
    return 0
  fi
  "$@" >"$LOGS/$name.log" 2>&1 &
  echo $! >"$RUN/$name.pid"
}

stop_bg() {
  if pid_alive "$1"; then
    kill -TERM "$(cat "$RUN/$1.pid")"
    wait_port "$2" down || fail "$1 still listening on $2"
  fi
  rm -f "$RUN/$1.pid"
}

ensure_setup() {
  require node
  [ -d "$ROOT/node_modules" ] || "$SCRIPTS/setup.sh"
}
sample_repo() {
  local target patch id
  target="$1"
  rm -rf "$target"
  mkdir -p "$target"
  cp -R "$ROOT/sample/app/." "$target"
  (
    cd "$target"
    save() {
      git add -A
      git -c user.name=sample -c user.email=sample@localhost -c commit.gpgsign=false -c core.hooksPath=/dev/null commit -qm "$1"
    }
    git init -q -b main
    save "trip-money-feat-first version"
    git tag v1
    for patch in "$ROOT"/sample/fixes/*.patch; do
      id="$(basename "$patch" .patch)"
      git apply "$patch"
      save "trip-money-bug-$id"
      git tag "fix-$id"
    done
  )
}

ensure_sample() {
  [ -d "$RUN/sample/.git" ] || sample_repo "$RUN/sample"
}
