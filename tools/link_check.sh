#!/bin/sh
# Check every source URL in docs/data.js (network; not part of check.sh). Prints non-200 lines, exits 1 if any.
cd "$(dirname "$0")/.." || exit 1
jar=$(mktemp); out=$(mktemp)
grep -o 'https\?://[^" ]*' docs/data.js | sort -u | xargs -P 12 -I{} sh -c \
  'c=$(curl -s -L -c "$1" -b "$1" -m 20 -A "Mozilla/5.0" -o /dev/null -w "%{http_code}" "{}"); echo "$c {}"' _ "$jar" > "$out"
n=$(wc -l < "$out"); bad=$(grep -vc '^200 ' "$out")
grep -v '^200 ' "$out"; echo "links $n, not 200: $bad"
rm -f "$jar" "$out"; [ "$bad" -eq 0 ]
