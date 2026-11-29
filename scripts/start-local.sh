#!/usr/bin/env bash
set -u

project_root=$(CDPATH= cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd) || exit 1
url='http://127.0.0.1:5180'
log_file="${TMPDIR:-/tmp}/c24-careers-vite-5180.log"

for command_name in node curl lsof nohup; do
  command -v "$command_name" >/dev/null 2>&1 || {
    printf 'Required command missing: %s\n' "$command_name" >&2
    exit 1
  }
done

fetch_page() {
  curl --noproxy '*' --silent --fail --max-time 1 "$url/" 2>/dev/null
}

is_careers() {
  case "$1" in
    *'<title>Cars24 Careers</title>'*) return 0 ;;
    *) return 1 ;;
  esac
}

if page=$(fetch_page); then
  if is_careers "$page"; then
    printf 'Cars24 Careers is already ready: %s\nLog: %s\n' "$url" "$log_file"
    exit 0
  fi
  printf 'Port 5180 serves another app. No process was stopped.\n' >&2
  exit 1
fi

if lsof -nP -iTCP:5180 -sTCP:LISTEN >/dev/null 2>&1; then
  printf 'Port 5180 is occupied but did not return Cars24 Careers. No process was stopped.\n' >&2
  exit 1
fi

if [[ ! -f "$project_root/node_modules/vite/bin/vite.js" ]]; then
  printf 'Vite is missing. Run npm ci in %s, then retry.\n' "$project_root" >&2
  exit 1
fi

cd -- "$project_root" || exit 1
nohup node "$project_root/node_modules/vite/bin/vite.js" --host 127.0.0.1 --port 5180 --strictPort \
  </dev/null >"$log_file" 2>&1 &
server_pid=$!

# Reserve the last second of the five-second window for a pending HTTP request.
deadline=$((SECONDS + 4))
while (( SECONDS < deadline )); do
  if page=$(fetch_page) && is_careers "$page"; then
    printf 'Cars24 Careers is ready: %s\nLog: %s\n' "$url" "$log_file"
    exit 0
  fi
  kill -0 "$server_pid" 2>/dev/null || break
  if (( SECONDS < deadline )); then sleep 0.1; fi
done

# Only clean up the child this invocation created; never stop an existing server.
kill "$server_pid" 2>/dev/null || true
wait "$server_pid" 2>/dev/null || true
printf 'Cars24 Careers did not become ready. Log: %s\n' "$log_file" >&2
tail -30 "$log_file" >&2
exit 1
