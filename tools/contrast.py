"""WCAG 2 + APCA contrast of style.css colour tokens (light + dark). Exit 1 on a fail.
APCA (SAPC 0.0.98G-4g, Bronze): body text Lc>=75, secondary/small text and button labels Lc>=60, UI borders Lc>=15."""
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
pairs=[('fg','bg',4.5),('muted','bg',4.5),('muted','card',4.5),('muted','chip',4.5),('accent','bg',4.5),('accent','card',4.5),('visited','bg',4.5),('visited','card',4.5),('accent-fg','accent',4.5),('bg','ok',4.5),('bg','no',4.5),('bg','muted',4.5),('fg','warn-bg',4.5),('fg','mark',4.5),('edge','bg',3),('edge','card',3),('edge','chip',2.5)]
bad=0
for name,b in zip(['light','dark'],blocks):
    t=toks(b)
    for a,c,need in pairs:
        v=r(t[a],t[c])
        if v<need: bad=1; print('contrast FAIL',name,a,'/',c,round(v,2),'<',need)
def Y(h):
    c=[(int(h[i:i+2],16)/255)**2.4 for i in (1,3,5)]
    return 0.2126729*c[0]+0.7151522*c[1]+0.0721750*c[2]
def apca(txt,bg):
    t,b=Y(txt),Y(bg); f=lambda y: y if y>=0.022 else y+(0.022-y)**1.414; t,b=f(t),f(b)
    if b>t: s=(b**0.56-t**0.57)*1.14; return 0 if s<0.1 else (s-0.027)*100
    s=(b**0.65-t**0.62)*1.14; return 0 if s>-0.1 else (s+0.027)*100
apairs=[('fg','bg',75),('fg','card',75),('fg','warn-bg',75),('fg','mark',75)]+[(a,c,60) for a,c,_ in pairs if a!='edge' and (a,c)!=('fg','bg')]+[('edge','bg',15),('edge','card',15)]
for name,b in zip(['light','dark'],blocks):
    t=toks(b)
    for a,c,need in apairs:
        v=abs(apca(t[a],t[c]))
        if v<need: bad=1; print('APCA FAIL',name,a,'/',c,round(v,1),'<',need)
sys.exit(bad)
