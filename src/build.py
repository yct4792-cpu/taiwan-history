"""Run: python3 -I build.py (from anywhere). Writes the installable phone app into the repo root."""
import pathlib,re
from PIL import Image,ImageDraw
src=pathlib.Path(__file__).resolve().parent; out=src.parent
geo=(src/"geo.js").read_text()
html=(src/"template.html").read_text().replace("__GEO__",geo).replace("__CONTENT__",(src/"content.js").read_text())
app=out; app.mkdir(exist_ok=True)
tw=re.search(r'tw:"([^"]*)"',geo).group(1)
polys=[[tuple(map(float,p.split())) for p in sub.strip("MZ").split("L")] for sub in re.findall(r"M[^Z]*Z",tw)]
main=max(polys,key=len)
def icon(size,pad,name):
    s=1024; im=Image.new("RGB",(s,s),"#0f6e6a"); d=ImageDraw.Draw(im)
    xs=[p[0] for p in main]; ys=[p[1] for p in main]; w=max(xs)-min(xs); h=max(ys)-min(ys)
    k=s*(1-2*pad)/h; ox=(s-w*k)/2; oy=s*pad
    d.polygon([((x-min(xs))*k+ox,(y-min(ys))*k+oy) for x,y in main],fill="#f4f8f7")
    im.resize((size,size),Image.LANCZOS).save(app/name)
icon(192,.1,"icon-192.png"); icon(512,.1,"icon-512.png"); icon(512,.2,"icon-maskable.png"); icon(180,.1,"apple-touch-icon.png")
(app/"manifest.webmanifest").write_text('{"name":"台湾全史","short_name":"台湾全史","start_url":"./","scope":"./","display":"standalone","background_color":"#f4f8f7","theme_color":"#f4f8f7","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}')
(app/"sw.js").write_text('const C="tw-v1",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];\nself.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));\nself.addEventListener("activate",e=>e.waitUntil(clients.claim()));\nself.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});\n')
head='<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<link rel="icon" href="icon-192.png">'
sw='<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});</script>'
(app/"index.html").write_text(html.replace("<!--PWA-->",head).replace("<!--SW-->",sw))
print("built",len(html))
