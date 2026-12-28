"""County outlines as SVG paths, from the taiwan-atlas package (MIT; official county boundaries).
Run: npm pack taiwan-atlas, unpack, then: python3 -I geo.py <counties-10t.json> ../lib/tw-map.js"""
import json, sys, math
t = json.load(open(sys.argv[1]))
sx, sy = t["transform"]["scale"]; tx, ty = t["transform"]["translate"]
def arc(i):
    a = t["arcs"][i if i >= 0 else ~i]; x = y = 0; pts = []
    for dx, dy in a:
        x += dx; y += dy; pts.append((x * sx + tx, y * sy + ty))
    return pts if i >= 0 else pts[::-1]
def rings(g):
    polys = [g["arcs"]] if g["type"] == "Polygon" else g["arcs"]
    for p in polys:
        r = []
        for i in p[0]:
            r += arc(i)[1 if r else 0:]
        yield r
# frames: name -> (west, south, east, north, x0, y0, pixels per degree of latitude)
K = math.cos(math.radians(23.7))
FR = {"main": (119.25, 21.85, 122.08, 25.35, 0, 0, 160),
      "kinmen": (118.13, 24.36, 118.52, 24.56, 6, 8, 330),
      "matsu": (119.88, 25.93, 120.52, 26.40, 6, 100, 190)}
def proj(f, lon, lat):
    w, s, e, n, x0, y0, k = FR[f]
    return (x0 + (lon - w) * k * K, y0 + (n - lat) * k)
out = {}
for g in t["objects"]["counties"]["geometries"]:
    code = g["properties"]["COUNTYCODE"]
    f = "kinmen" if code == "09020" else "matsu" if code == "09007" else "main"
    w, s, e, n = FR[f][:4]
    d = []; best = None
    for r in rings(g):
        xs = [p[0] for p in r]; ys = [p[1] for p in r]
        cx, cy = sum(xs) / len(xs), sum(ys) / len(ys)
        if not (w <= cx <= e and s <= cy <= n):
            continue
        q = []; last = None
        for lon, lat in r:
            p = proj(f, lon, lat)
            if last is None or abs(p[0] - last[0]) + abs(p[1] - last[1]) > .9:
                q.append(p); last = p
        if len(q) < 4:
            continue
        a = area = 0; gx = gy = 0
        for i in range(len(q)):
            x1, y1 = q[i]; x2, y2 = q[(i + 1) % len(q)]
            c = x1 * y2 - x2 * y1; a += c; gx += (x1 + x2) * c; gy += (y1 + y2) * c
        if a and (best is None or abs(a) > best[0]):
            best = (abs(a), gx / (3 * a), gy / (3 * a))
        d.append("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in q) + "Z")
    out[code] = ["".join(d), round(best[1], 1), round(best[2], 1)]
boxes = {}
for f, (w, s, e, n, x0, y0, k) in FR.items():
    boxes[f] = [w, s, e, n, x0, y0, k]
open(sys.argv[2], "w").write("const TWMAP=" + json.dumps(out, separators=(",", ":")) + ";\nconst TWFR=" + json.dumps(boxes) + f";\nconst TWK={K:.5f};\n")
print(len(out), {k: (v[1], v[2]) for k, v in out.items()})
