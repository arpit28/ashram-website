#!/usr/bin/env bash
# PocketBase data backup for Hari Bol Mandir.
#
# Usage: ./scripts/backup.sh
# Optional env:
#   PB_DATA_DIR - PocketBase data directory (default: $(pwd)/.pb_data)
#   BACKUP_DIR  - where backups go (default: $(pwd)/backups)
#
# Schedule example (cron, daily at 3am):
#   0 3 * * * cd /path/to/haribol-mandir && ./scripts/backup.sh >> /var/log/haribol-backup.log 2>&1

set -euo pipefail

PB_DATA_DIR="${PB_DATA_DIR:-$(pwd)/.pb_data}"
BACKUP_DIR="${BACKUP_DIR:-$(pwd)/backups}"
STAMP="$(date +%Y%m%d-%H%M%S)"

if [ ! -d "$PB_DATA_DIR" ]; then
  echo "Backup: $PB_DATA_DIR not found. Set PB_DATA_DIR to the PocketBase data directory." >&2
  exit 1
fi

mkdir -p "$BACKUP_DIR"
DEST="$BACKUP_DIR/pb-data-$STAMP.tar.gz"

# A filesystem copy of the live SQLite db can be inconsistent while the
# server writes; PocketBase itself is single-writer, so a tar snapshot of
# the data dir is the safe, free, portable option. If PocketBase is stopped,
# this is a perfectly consistent backup.
tar -czf "$DEST" -C "$(dirname "$PB_DATA_DIR")" "$(basename "$PB_DATA_DIR")"

# Keep the last 7 backups
ls -1 "$BACKUP_DIR"/pb-data-*.tar.gz 2>/dev/null | sort | head -n -7 | xargs -r rm -f

echo "Backup created: $DEST"
