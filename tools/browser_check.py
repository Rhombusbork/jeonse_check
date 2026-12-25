"""Serve docs/ on localhost, open index.html headless, fail on console errors or non-local requests."""
import sys, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
root = sys.argv[1]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
H = functools.partial(Q, directory=root)
srv = socketserver.TCPServer(("127.0.0.1", 0), H); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
errs, remote = [], []
with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme in ("light", "dark"):
        pg = b.new_page(color_scheme=scheme, viewport={"width": 360, "height": 740})
        pg.on("console", lambda m: m.type in ("error", "warning") and errs.append(m.text))
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("request", lambda r: (r.url.startswith(f"http://127.0.0.1:{port}") or r.url.startswith(("data:", "blob:"))) or remote.append(r.url))
        pg.goto(f"http://127.0.0.1:{port}/index.html"); pg.wait_for_timeout(500)
        w = pg.evaluate("document.documentElement.scrollWidth")
        if w > 360: errs.append(f"horizontal scroll at 360px ({scheme}): {w}px")
        for sel in ["#sijeom", "#sarye", "#yeonseup", "#memo", "#chulcheo"]:
            if pg.query_selector(sel) is None: errs.append("missing section " + sel)
        n = pg.evaluate("[...document.querySelectorAll('a[href^=http]')].filter(a => a.rel !== 'noopener noreferrer' || a.target !== '_blank').length")
        if n: errs.append(f"{n} external links without rel/target")
        # memo masking works in the real page
        pg.fill("#memo-text", "임대인 900101-1234567")
        pg.wait_for_timeout(100)
        if not pg.is_visible("#memo-warn"): errs.append("memo warning not shown")
        pg.click("#memo-mask")
        if "1234567" in pg.input_value("#memo-text"): errs.append("mask failed")
        pg.close()
    b.close()
srv.shutdown()
for e in errs: print("browser:", e)
for r in remote: print("browser: remote request", r)
sys.exit(1 if errs or remote else 0)
