"""Round-4 scripted gates (website rubric A): axe light/dark, widths, keyboard walk, Lighthouse mobile+desktop.
Usage: python3 tools/score_gates.py [docs_dir]  -> prints FAIL lines, writes 채점/gates_last.txt, exit 1 on any fail."""
import sys, os, json, glob, threading, functools, http.server, socketserver, subprocess
from playwright.sync_api import sync_playwright
root = sys.argv[1] if len(sys.argv) > 1 else "docs"
T = os.path.expanduser("~/.cache/jeonse_tools")
AXE = open(f"{T}/node_modules/axe-core/axe.min.js").read()
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(Q, directory=root))
port = srv.server_address[1]; url = f"http://127.0.0.1:{port}/index.html"
threading.Thread(target=srv.serve_forever, daemon=True).start()
out, fails = [], []
def log(s, bad=False):
    out.append(("FAIL: " if bad else "ok: ") + s)
    if bad: fails.append(s)
with sync_playwright() as p:
    b = p.chromium.launch(); chrome = p.chromium.executable_path
    for scheme in ("light", "dark"):
        ctx = b.new_context(color_scheme=scheme, bypass_csp=True, viewport={"width": 1280, "height": 900})
        pg = ctx.new_page(); pg.goto(url); pg.wait_for_timeout(300)
        pg.add_script_tag(content=AXE)
        r = pg.evaluate("axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})")
        v = r["violations"]
        log(f"axe {scheme}: {len(v)} violations" + "".join(f"\n   - {x['id']} ({x['impact']}) x{len(x['nodes'])}: {x['nodes'][0]['target']}" for x in v), bool(v))
        ctx.close()
    for w in (320, 360, 768, 1280):
        pg = b.new_page(viewport={"width": w, "height": 800}); pg.goto(url); pg.wait_for_timeout(200)
        sw = pg.evaluate("document.documentElement.scrollWidth")
        clip = pg.evaluate("""[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);
          return e.scrollWidth>e.clientWidth+1 && s.overflowX!=='auto' && s.overflowX!=='scroll' && s.overflowX!=='hidden' && e.clientWidth>0 && !['TEXTAREA','SELECT','INPUT'].includes(e.tagName)}).slice(0,5).map(e=>e.tagName+'.'+e.className+'#'+e.id)""")
        log(f"width {w}: scrollWidth {sw}" + (f", overflowing {clip}" if clip else ""), sw > w or bool(clip))
        pg.close()
    pg = b.new_page(viewport={"width": 1280, "height": 900}); pg.goto(url); pg.wait_for_timeout(200)
    n_ctrl = pg.evaluate("[...document.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex]:not([tabindex=\"-1\"])')].filter(e=>e.checkVisibility() && !e.disabled && e.tabIndex>=0).length")
    seen, nofocus, prev = set(), [], None
    for i in range(n_ctrl + 5):
        pg.keyboard.press("Tab")
        info = pg.evaluate("""(()=>{const e=document.activeElement; if(!e||e===document.body) return null;
          const s=getComputedStyle(e); const vis=(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0)||s.boxShadow!=='none';
          const r=e.getBoundingClientRect(); return {k:e.tagName+'|'+(e.id||e.textContent.trim().slice(0,20))+'|'+Math.round(r.top+scrollY), vis, h:r.height, w:r.width}})()""")
        if info is None: continue
        seen.add(info["k"])
        if not info["vis"]: nofocus.append(info["k"])
    log(f"keyboard: reached {len(seen)}/{n_ctrl} controls" , len(seen) < n_ctrl)
    log(f"focus visible: {len(nofocus)} without ring {nofocus[:5]}", bool(nofocus))
    small = pg.evaluate("[...document.querySelectorAll('a[href],button,input,select,textarea,summary')].filter(e=>e.checkVisibility()).map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>(r.width<24||r.height<24) && getComputedStyle(e).display!=='inline').slice(0,8).map(([e,r])=>e.tagName+':'+(e.id||e.textContent.trim().slice(0,15))+' '+Math.round(r.width)+'x'+Math.round(r.height))")
    log(f"target size 24px (non-inline): {len(small)} small {small}", bool(small))
    # WCAG 2.2 manual items made scriptable (B4): 1.4.12 text spacing, 1.4.4 user font size 200%, deep link #case-N opens
    SPACING = "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p,li,dd{margin-bottom:2em!important}"
    for name, css in (("1.4.12 text spacing", SPACING), ("1.4.4 user font 200%", "html{font-size:200%!important}")):
        for w in (320, 1280):
            ctx = b.new_context(bypass_csp=True, viewport={"width": w, "height": 800}); pg = ctx.new_page(); pg.goto(url); pg.wait_for_timeout(200)
            base = pg.evaluate("parseFloat(getComputedStyle(document.body).fontSize)")
            pg.add_style_tag(content=css); pg.wait_for_timeout(100)
            fs = pg.evaluate("parseFloat(getComputedStyle(document.body).fontSize)")
            sw = pg.evaluate("document.documentElement.scrollWidth")
            clip = pg.evaluate("""[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);
              return e.checkVisibility() && ((e.scrollWidth>e.clientWidth+1 && s.overflowX!=='visible' && s.overflowX!=='auto') || (e.scrollHeight>e.clientHeight+1 && s.overflowY==='hidden')) && !['TEXTAREA'].includes(e.tagName) && !e.classList.contains('sr')}).slice(0,5).map(e=>e.tagName+'.'+e.className)""")
            grew = name.startswith("1.4.12") or fs >= base * 1.9
            log(f"{name} @{w}: scrollWidth {sw}, body font {base:.0f}->{fs:.0f}px, clipped {clip}", sw > w or bool(clip) or not grew)
            ctx.close()
    pg = b.new_page(viewport={"width": 1280, "height": 900}); pg.goto(url.replace("index.html", "index.html#case-3")); pg.wait_for_timeout(300)
    op = pg.evaluate("document.getElementById('case-3') && document.getElementById('case-3').open")
    log(f"deep link #case-3 opens its card: {op}", not op)
    b.close()
    # WebKit (Safari engine): page errors / CSP console errors, widths, one tab + toggle interaction
    try:
        # No sudo here: WebKit's missing system libs are unpacked (apt-get download + dpkg -x) into ~/.cache/jeonse_tools/wkdeps,
        # and ~/.cache/jeonse_tools/wk/pw_run.sh is a copy of Playwright's launcher whose MiniBrowser wrapper adds that lib dir.
        wkexe = f"{T}/wk/pw_run.sh"
        os.environ["PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS"] = "1"
        wk = p.webkit.launch(executable_path=wkexe) if os.path.exists(wkexe) else p.webkit.launch()
        for w in (360, 1280):
            errs = []
            pg = wk.new_page(viewport={"width": w, "height": 800})
            pg.on("pageerror", lambda e: errs.append(str(e)[:120]))
            pg.on("console", lambda m: m.type == "error" and errs.append(m.text[:120]))
            pg.goto(url); pg.wait_for_timeout(300)
            sw = pg.evaluate("document.documentElement.scrollWidth")
            tabs = pg.locator('[role="tab"]')
            ok_tab = True
            if tabs.count() > 1:
                tabs.nth(1).click(); pg.wait_for_timeout(100)
                ok_tab = tabs.nth(1).get_attribute("aria-selected") == "true"
            log(f"webkit {w}: scrollWidth {sw}, errors {errs[:3]}, tab click {'ok' if ok_tab else 'BROKEN'}", sw > w or bool(errs) or not ok_tab)
            pg.close()
        wk.close()
    except Exception as e:
        log(f"webkit: could not run ({str(e)[:200]})", True)
lh = f"{T}/node_modules/.bin/lighthouse"
import tempfile, time, socket
tmp = tempfile.mkdtemp(prefix="lh_")
with socket.socket() as so: so.bind(("127.0.0.1", 0)); dport = so.getsockname()[1]
# chrome-launcher treats WSL as Windows, so start Chromium here and attach with --port
cp = subprocess.Popen([chrome, "--headless=new", "--no-sandbox", f"--remote-debugging-port={dport}", f"--user-data-dir={tmp}/prof", "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(2)
try:
  for preset in ("mobile", "desktop"):
    rep = f"{tmp}/lh_{preset}.json"
    args = [lh, url, "--quiet", "--output=json", f"--output-path={rep}", f"--port={dport}"]
    if preset == "desktop": args.append("--preset=desktop")
    r = subprocess.run(args, timeout=100, capture_output=True, text=True)
    if not os.path.exists(rep): log(f"lighthouse {preset}: no report ({r.stderr[-300:]})", True); continue
    j = json.load(open(rep)); c = j["categories"]; a = j["audits"]
    sc = {k: round(c[k]["score"] * 100) for k in ("performance", "accessibility", "best-practices", "seo")}
    lcp = a["largest-contentful-paint"]["numericValue"] / 1000; cls = a["cumulative-layout-shift"]["numericValue"]; tbt = a["total-blocking-time"]["numericValue"]
    skip = {"largest-contentful-paint","first-contentful-paint","speed-index","interactive","total-blocking-time","cumulative-layout-shift","max-potential-fid"}
    low = [x["id"] for x in a.values() if x.get("score") is not None and x["score"] < 1 and x.get("scoreDisplayMode") in ("binary", "numeric") and x["id"] not in skip]
    # Known exception: Lighthouse fetches robots.txt from inside the page; our fixed CSP (connect-src 'none') blocks it,
    # and on GitHub Pages robots.txt sits at the domain root we don't own. Count SEO as passed when that is the only miss.
    seo_miss = [r["id"] for r in c["seo"]["auditRefs"] if r["weight"] > 0 and a[r["id"]]["score"] not in (1, None)]
    if seo_miss == ["robots-txt"] and "CSP" in (a["robots-txt"].get("explanation") or ""): sc["seo"] = f"{sc['seo']} (robots-txt CSP exception)"
    nums = [v for v in sc.values() if isinstance(v, int)]
    bad = min(nums) < 95 or lcp > 2.5 or cls > 0.1 or tbt > 200
    log(f"lighthouse {preset}: {sc} LCP {lcp:.2f}s CLS {cls:.3f} TBT {tbt:.0f}ms; audits<1: {low[:10]}", bad)
finally:
  cp.terminate()
srv.shutdown()
txt = "\n".join(out); print(txt)
open("채점/gates_last.txt", "w").write(txt + "\n")
sys.exit(1 if fails else 0)
