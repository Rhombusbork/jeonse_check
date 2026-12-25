"""WCAG contrast of style.css colour tokens (light + dark). Exit 1 on a fail."""
import re,sys
css=open('docs/style.css').read()
blocks=re.findall(r':root\s*\{([^}]*)\}',css)
def toks(b): return dict(re.findall(r'--([\w-]+):\s*(#[0-9a-fA-F]{6})',b))
def L(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def r(a,b):
    a,b=L(a),L(b); return (max(a,b)+0.05)/(min(a,b)+0.05)
pairs=[('fg','bg',4.5),('muted','bg',4.5),('muted','card',4.5),('muted','chip',4.5),('accent','bg',4.5),('accent','card',4.5),('accent-fg','accent',4.5),('bg','ok',4.5),('bg','no',4.5),('bg','muted',4.5),('fg','warn-bg',4.5),('edge','bg',3),('edge','card',3),('edge','chip',2.5)]
bad=0
for name,b in zip(['light','dark'],blocks):
    t=toks(b)
    for a,c,need in pairs:
        v=r(t[a],t[c])
        if v<need: bad=1; print('contrast FAIL',name,a,'/',c,round(v,2),'<',need)
sys.exit(bad)
