#!/usr/bin/env bash
# Activate one already-uploaded, locally verified build. Called with archive,
# expected SHA-256, and phase. No npm install and no public/ overlay.
set -euo pipefail
ARCHIVE="$1"
EXPECTED="$2"
PHASE="$3"
[[ "$ARCHIVE" =~ ^/tmp/triveni-week56-[a-z0-9-]+\.tar\.gz$ ]]
[[ "$PHASE" =~ ^phase[0-9]+$ ]]
APP=/home/ubuntu/triveni
RELEASE="/home/ubuntu/triveni-week56-${PHASE}-$(date -u +%Y%m%dT%H%M%SZ)"
ACTIVATING=0
FILES=(.next src next.config.mjs package.json package-lock.json scripts)
printf '%s  %s\n' "$EXPECTED" "$ARCHIVE" | sha256sum --check --status
mkdir -p "$RELEASE/stage" "$RELEASE/backup"
tar -xzf "$ARCHIVE" -C "$RELEASE/stage"
test -s "$RELEASE/stage/.next/BUILD_ID"
test -s "$RELEASE/stage/.next/required-server-files.json"
test -f "$APP/public/favicon.ico"
test -d "$APP/node_modules/next"
# Retain existing maintenance scripts; the archive adds the two build guards.
mkdir -p "$RELEASE/stage/scripts"
cp -an "$APP/scripts/." "$RELEASE/stage/scripts/"
NEW_ID=$(cat "$RELEASE/stage/.next/BUILD_ID")
# Preserve immutable hashed assets for browsers with the preceding HTML open.
cp -an "$APP/.next/static/." "$RELEASE/stage/.next/static/"
rollback() {
  local code=$?
  trap - ERR
  if [ "$ACTIVATING" = 1 ]; then
    echo "Release failed; restoring $RELEASE/backup" >&2
    pm2 stop triveni || true
    for name in "${FILES[@]}"; do
      if [ -e "$RELEASE/backup/$name" ]; then
        [ ! -e "$APP/$name" ] || mv "$APP/$name" "$RELEASE/failed-${name#.}"
        mv "$RELEASE/backup/$name" "$APP/$name"
      fi
    done
    pm2 restart triveni || true
  fi
  exit "$code"
}
trap rollback ERR
ACTIVATING=1
pm2 stop triveni
for name in "${FILES[@]}"; do
  mv "$APP/$name" "$RELEASE/backup/$name"
  mv "$RELEASE/stage/$name" "$APP/$name"
done
pm2 restart triveni
for route in / /llms.txt /distance/delhi-to-agra /toll-cost/delhi-to-haridwar /trip-cost/agra-to-delhi /images/sightseeing/Agra/Taj_mahal.jpg; do
  curl --fail --silent --show-error --retry 12 --retry-connrefused --retry-delay 2 --max-time 15 "http://127.0.0.1:3000$route" -o /dev/null
done
test "$(cat "$APP/.next/BUILD_ID")" = "$NEW_ID"
ACTIVATING=0
printf 'DEPLOYED phase=%s build=%s backup=%s\n' "$PHASE" "$NEW_ID" "$RELEASE/backup"
pm2 status triveni
