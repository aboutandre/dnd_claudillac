import sys, os, json, re
src = sys.argv[1]; out = sys.argv[2]
os.makedirs(out, exist_ok=True)
story = ''.join(open(os.path.join(src, f)).read() + '\n' for f in ['story1.js', 'story2.js', 'story3.js'])
eng = open(os.path.join(src, 'engine.js')).read()
html = open(os.path.join(src, 'index.tpl.html')).read().replace('/*STORY*/', story).replace('/*ENGINE*/', eng)
open(os.path.join(out, 'index.html'), 'w').write(html)
ver = str(abs(hash(html)) % 10**8)
open(os.path.join(out, 'sw.js'), 'w').write(f"""const C='yartar-{ver}';const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();}});
self.addEventListener('fetch',e=>{{e.respondWith(caches.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request).then(n=>{{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n;}}).catch(()=>caches.match('index.html'))));}});
""")
json.dump({"name":"Yartar – Die Gezeitenuhr","short_name":"Yartar","start_url":"./","scope":"./","display":"standalone","background_color":"#0f2226","theme_color":"#0f2226","lang":"de","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}, open(os.path.join(out,'manifest.json'),'w'), ensure_ascii=False, indent=1)
from PIL import Image, ImageDraw
for n in (192, 512):
    im = Image.new('RGB', (n, n), '#0f2226'); d = ImageDraw.Draw(im); k = n/100
    d.polygon([(32*k,92*k),(32*k,30*k),(50*k,12*k),(68*k,30*k),(68*k,92*k)], outline='#5fd3bb', width=int(3*k))
    d.ellipse([(39*k,27*k),(61*k,49*k)], outline='#5fd3bb', width=int(3*k)); d.line([(50*k,38*k),(50*k,30*k)], fill='#e9ecef', width=int(3*k)); d.line([(50*k,38*k),(44*k,41*k)], fill='#e9ecef', width=int(3*k))
    d.ellipse([(72*k,8*k),(90*k,26*k)], fill='#e9ecef'); d.ellipse([(76*k,6*k),(94*k,24*k)], fill='#0f2226')
    for i in range(3): d.arc([((8+i*28)*k,86*k),((36+i*28)*k,100*k)], 180, 360, fill='#5fd3bb', width=int(2*k))
    im.save(os.path.join(out, f'icon-{n}.png'))
print('ok', len(html))
