#!/bin/sh
set -eu
: "${DATABASE_URL:?DATABASE_URL is required}"
: "${RESTIC_REPOSITORY:?RESTIC_REPOSITORY is required}"
: "${RESTIC_PASSWORD:?RESTIC_PASSWORD is required}"
timestamp="$(date -u +%Y%m%dT%H%M%SZ)"
dump="/tmp/bookstate-${timestamp}.dump"
trap 'rm -f "$dump"' EXIT
pg_dump --format=custom --no-owner --file="$dump" "$DATABASE_URL"
restic backup "$dump" --tag bookstate-postgres
restic forget --tag bookstate-postgres --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune
