import sys, os, json, re
src = sys.argv[1]; out = sys.argv[2]
os.makedirs(out, exist_ok=True)
story = ''.join(open(os.path.join(src, f)).read() + '\n' for f in ['story1.js', 'story2.js', 'story3.js'])
eng = open(os.path.join(src, 'engine.js')).read()
html = open(os.path.join(src, 'index.tpl.html')).read().replace('/*STORY*/', story).replace('/*ENGINE*/', eng)
open(os.path.join(out, 'index.html'), 'w').write(html)
ver = str(abs(hash(html)) % 10**8)
open(os.path.join(out, 'sw.js'), 'w').write(f"""const C='prozess-{ver}';const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();}});
self.addEventListener('fetch',e=>{{e.respondWith(caches.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request).then(n=>{{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n;}}).catch(()=>caches.match('index.html'))));}});
""")
json.dump({"name":"Der Prozess in Yartar","short_name":"Prozess","start_url":"./","scope":"./","display":"standalone","background_color":"#1a1720","theme_color":"#1a1720","lang":"de","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}, open(os.path.join(out,'manifest.json'),'w'), ensure_ascii=False, indent=1)
from PIL import Image, ImageDraw
for n in (192, 512):
    im = Image.new('RGB', (n, n), '#1a1720'); d = ImageDraw.Draw(im); k = n/100
    c='#e0b860'; w=int(3*k)
    d.line([(50*k,18*k),(50*k,84*k)], fill=c, width=w); d.line([(34*k,86*k),(66*k,86*k)], fill=c, width=w)
    d.line([(20*k,30*k),(80*k,30*k)], fill=c, width=w); d.ellipse([(46*k,13*k),(54*k,21*k)], fill=c)
    for x in (20, 80):
        d.line([(x*k,30*k),((x-12)*k,58*k)], fill='#ece6da', width=int(2*k)); d.line([(x*k,30*k),((x+12)*k,58*k)], fill='#ece6da', width=int(2*k))
        d.chord([((x-14)*k,48*k),((x+14)*k,68*k)], 0, 180, fill=c)
    d.ellipse([(74*k,4*k),(92*k,22*k)], fill='#f1ead8'); d.ellipse([(68*k,2*k),(86*k,20*k)], fill='#1a1720')
    im.save(os.path.join(out, f'icon-{n}.png'))
print('ok', len(html))
