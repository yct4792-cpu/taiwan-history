"""Turn world-atlas 10m countries into small SVG paths. Run: python3 -I geo.py <countries-10m.json> <out geo.js>"""
import json,sys
t=json.load(open(sys.argv[1]))
sx,sy=t["transform"]["scale"]; tx,ty=t["transform"]["translate"]
def arc(i):
    a=t["arcs"][i if i>=0 else ~i]; x=y=0; pts=[]
    for dx,dy in a:
        x+=dx;y+=dy; pts.append((x*sx+tx,y*sy+ty))
    return pts if i>=0 else pts[::-1]
def rings(g):
    polys=[g["arcs"]] if g["type"]=="Polygon" else g["arcs"]
    for p in polys:
        r=[]
        for i in p[0]: r+=arc(i)[1 if r else 0:]
        yield r
G={g.get("id"):g for g in t["objects"]["countries"]["geometries"]}
def path(ids,box,k,tol):
    w,s,e,n=box; out=[]
    for c in ids:
        for r in rings(G[c]):
            xs=[p[0] for p in r];ys=[p[1] for p in r]
            if max(xs)<w or min(xs)>e or max(ys)<s or min(ys)>n: continue
            q=[];last=None
            for lon,lat in r:
                p=((min(max(lon,w-1),e+1)-w)*k*.92,(n-min(max(lat,s-1),n+1))*k)
                if last is None or abs(p[0]-last[0])+abs(p[1]-last[1])>tol: q.append(p); last=p
            if len(q)>2: out.append("M"+"L".join(f"{x:.1f} {y:.1f}" for x,y in q)+"Z")
    return "".join(out)
tw=path(["158"],(119.2,21.75,122.3,25.45),130,1.2)
reg=path(["158","156","392","608"],(116.5,19.5,124.5,27.5),50,1.5)
open(sys.argv[2],"w").write(f'const GEO={{tw:"{tw}",reg:"{reg}"}};\n')
print(len(tw),len(reg))
