#!/usr/bin/env bash
# Security + behaviour check for docs/. Run before every commit. Exit 1 on any failure.
set -u
cd "$(dirname "$0")/.."
D=docs; fail=0
bad(){ echo "FAIL: $*"; fail=1; }
[ -d "$D" ] || { echo "SKIP: no docs/ yet"; exit 0; }
CSP="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; form-action 'none'; base-uri 'none'"
files=$(find "$D" -type f \( -name '*.html' -o -name '*.css' -o -name '*.js' \))
for f in $files; do
  grep -nEi "src=[\"']?https?://" "$f" && bad "$f: remote src"
  grep -nEi "<link[^>]*href=[\"']?(https?:)?//" "$f" && bad "$f: remote <link href>"
  grep -nEi "url\([\"' ]*(https?:)?//" "$f" && bad "$f: remote url()"
  grep -nE "@import" "$f" && bad "$f: @import"
  grep -nE "localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|importScripts|navigator\.serviceWorker|eval\(|new Function" "$f" && bad "$f: forbidden API"
  grep -nEi "<form|<iframe|<object|<embed|javascript:" "$f" && bad "$f: forbidden element/url"
done
for f in $(find "$D" -name '*.html'); do
  grep -qF "content=\"$CSP\"" "$f" || bad "$f: CSP meta missing or different"
  grep -qE '<meta name="referrer" content="no-referrer">' "$f" || bad "$f: referrer meta missing"
  grep -nEi "<script(\s[^>]*)?>" "$f" | grep -vEi "<script[^>]*\ssrc=" && bad "$f: inline <script>"
  grep -nEi "<style|\sstyle=" "$f" && bad "$f: inline style"
  grep -nEi "\son[a-z]+=" "$f" && bad "$f: inline event handler"
  # external links need rel="noopener noreferrer"
  grep -oEi "<a [^>]*href=[\"']https?://[^>]*>" "$f" | grep -vF 'rel="noopener noreferrer"' && bad "$f: external <a> without rel"
done
python3 tools/contrast.py || bad "colour contrast"
# node unit test of app.js pure functions
if [ -f "$D/app.js" ]; then node tools/test_app.js || bad "node test"; else bad "docs/app.js missing"; fi
# headless browser: no console errors (CSP etc.) and no request leaving the page
if python3 -c "import playwright" 2>/dev/null; then
  timeout 60 python3 tools/browser_check.py "$D" || bad "browser check"
else echo "SKIP: no playwright"; fi
[ $fail = 0 ] && echo "OK: check.sh passed" || exit 1
