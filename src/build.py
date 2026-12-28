"""Run: python3 -I src/build.py  -> writes data.js from src/data/*.txt and src/strait.js, and bumps the cache version in sw.js."""
import json, pathlib, hashlib, re
src = pathlib.Path(__file__).resolve().parent; root = src.parent

def rows(name, fields):
    out = []
    for n, line in enumerate((src / "data" / name).read_text().splitlines(), 1):
        if not line.strip() or line.startswith("#"):
            continue
        v = line.split("|")
        assert len(v) == len(fields), f"{name}:{n}: {len(v)} fields, want {len(fields)}: {line[:60]}"
        out.append(dict(zip(fields, v)))
    return out

def nums(rs, *keys):
    for r in rs:
        for k in keys:
            r[k] = (float(r[k]) if "." in r[k] else int(r[k])) if r[k] else None
    return rs

D = {}
D["periods"] = nums(rows("periods.txt", "id g s e ap k zh en cz ce fz fe dz de hz he wz we".split()), "s", "e", "ap", "k")
D["events"] = nums(rows("events.txt", "y c zh en dz de f".split()), "y")
D["events"].sort(key=lambda r: r["y"])
D["rulers"] = nums(rows("rulers.txt", "r s e zh en b d nz ne".split()), "s", "e", "b", "d")
D["pres"] = nums(rows("pres.txt", "s e zh en b d party vz ve hz he nz ne".split()), "b", "d")
D["elections"] = [{"y": int(r["y"]), "c": [{"zh": a, "en": b, "v": float(c), "p": p} for a, b, c, p in (x.split(":") for x in r["c"].split(";"))]} for r in rows("elections.txt", "y t c".split())]
D["population"] = [[int(a), float(b)] for a, b in (l.split("|") for l in (src / "data/population.txt").read_text().split() if "|" in l)]
D["people"] = nums(rows("people.txt", "c zh en b d dz de".split()), "b", "d")
D["laws"] = nums(rows("laws.txt", "t y zh en dz de f".split()), "y")
D["world"] = nums(rows("world.txt", "y rz re zh en dz de".split()), "y")
D["rel"] = rows("rel.txt", "a b t zh en".split())
D["stories"] = nums(rows("stories.txt", "y zh en bz be".split()), "y")
D["places"] = nums(rows("places.txt", "oz oe nz ne lon lat mz me".split()), "lon", "lat")
D["counties"] = rows("counties.txt", "code zh en sz se rz re since wz we oz oe mz me".split())
for c in D["counties"]:
    c["since"] = int(c["since"])

(root / "data.js").write_text("const D=" + json.dumps(D, ensure_ascii=False, separators=(",", ":")) + ";\n" + (src / "strait.js").read_text())

files = ["index.html", "app.js", "data.js", "lib/tw-map.js", "lib/region.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"]
h = hashlib.md5(b"".join((root / f).read_bytes() for f in files if (root / f).exists())).hexdigest()[:8]
sw = (root / "sw.js").read_text()
(root / "sw.js").write_text(re.sub(r"const C = 'tw-[^']*';", f"const C = 'tw-{h}';", sw))
print({k: len(v) for k, v in D.items()})
