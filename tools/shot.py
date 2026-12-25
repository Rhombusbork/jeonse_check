"""Low-res screenshots of docs/ for scoring. Run: python3 tools/shot.py <out_prefix> [widths...] [--dark] [--end]  (--end: last screen, e.g. footer; --at=<selector>: scroll it to top)"""
import sys, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
args = [a for a in sys.argv[1:] if not a.startswith('--')]
out, widths, dark = args[0], [int(w) for w in args[1:]] or [360, 1280], '--dark' in sys.argv
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
H = functools.partial(Q, directory="docs")
srv = socketserver.TCPServer(("127.0.0.1", 0), H); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in widths:
        pg = b.new_page(viewport={"width": w, "height": 900}, device_scale_factor=1 if w < 800 else 0.5,
                        color_scheme="dark" if dark else "light")
        pg.goto(f"http://127.0.0.1:{port}/"); pg.wait_for_timeout(300)
        at = [a[5:] for a in sys.argv if a.startswith('--at=')]  # --at=<css selector>: scroll that element to the top
        if at: pg.evaluate('s => document.querySelector(s).scrollIntoView()', at[0]); pg.wait_for_timeout(100)
        if '--end' in sys.argv: pg.evaluate('window.scrollTo(0, document.body.scrollHeight)'); pg.wait_for_timeout(100)
        pg.screenshot(path=f"{out}_{w}{'_dark' if dark else ''}{'_end' if '--end' in sys.argv else ''}{'_at' if at else ''}.png", full_page=False, type="png")
        pg.close()
    b.close()
srv.shutdown()
