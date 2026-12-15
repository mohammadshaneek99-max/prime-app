import base64, json, pathlib, subprocess, io, re
from PIL import Image
root=pathlib.Path(__file__).resolve().parent.parent; A=root/'app2'; A1=root/'app'; demo=root/'demo2'
subprocess.run(['npx','esbuild','app2/main.js','--bundle','--minify','--format=iife','--outfile=app2/bundle.js'],check=True,cwd=root)
b=(root/'proto2/build.py').read_text(); exec('fs=root/"node_modules/@fontsource"\n'+b[b.index('def ff'):b.index("h=(root")])
def du(p,q=86,maxw=None):
    p=pathlib.Path(p)
    if p.suffix=='.png' and 'img' in str(p.parent) and p.stem in ('popcorn','drink','burger','combo'):
        return 'data:image/png;base64,'+base64.b64encode(p.read_bytes()).decode()
    im=Image.open(p).convert('RGB')
    if maxw and im.width>maxw: im=im.resize((maxw,int(im.height*maxw/im.width)),Image.LANCZOS)
    bio=io.BytesIO(); im.save(bio,'JPEG',quality=q); return 'data:image/jpeg;base64,'+base64.b64encode(bio.getvalue()).decode()
IMG={k:du(A1/'img'/f'{k}.jpg') for k in ['lobby','floor2','corridor','diamond','hall','art_desert','art_planet','art_city']}
IMG.update({k:du(A1/'img'/f'{k}.png') for k in ['popcorn','drink','burger','combo']})
I2=A/'img2'
for k,f in {'lobby':'lobby_on.jpg','floor2':'floor2.jpg','corridor':'corridor.jpg','lobby_on':'lobby2_on.jpg','lobby_off':'lobby2_off.jpg','counter2':'counter.jpg'}.items():
    IMG[k]='data:image/jpeg;base64,'+base64.b64encode((I2/f).read_bytes()).decode()
G=A/'g'
IMG.update({'lobby':du(I2/'lobby2_on.jpg',84,1080),'floor2':du(G/'corridor.jpg',84),'corridor':du(G/'corridor.jpg',84),'hall':du(G/'hall.jpg',84),'diamond':du(G/'hall.jpg',84),'snackimg':du(G/'snacks.jpg',84),'living':du(G/'living.jpg',84)})
LAY=json.loads((I2/'layers2.json').read_text())
SIGNS=''.join(f'<img class="sg" data-g="{k.split("_")[0]}" alt="" src="data:image/png;base64,'+base64.b64encode((I2/f'sg2_{k}.png').read_bytes()).decode()+f'" style="left:{v[0]}%;top:{v[1]}%;width:{v[2]-v[0]}%;height:{v[3]-v[1]}%">' for k,v in LAY.items())
IMG['overview']=du(demo/'overview.png',88)
panos={p.stem:du(p,88) for p in sorted((demo/'pano').glob('*.jpg'))}
I={'search':'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>','bell':'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 'pin16':'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>','back':'<path d="M9 5l7 7-7 7"/>',
 'share':'<path d="M12 3v12M7 8l5-5 5 5M5 14v5h14v-5"/>','heart':'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
 'full':'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>','close':'<path d="M6 6l12 12M18 6L6 18"/>','wallet':'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/><path d="M6 6l9-3 2 3"/>',
 'home':'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>','ticket':'<path d="M4 7a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
 'card':'<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19M6 15h4"/>','user':'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 'gear':'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'}

I.update({'down':'<path d="M7 10l5 5 5-5"/>','play':'<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>','plus':'<path d="M12 5v14M5 12h14"/>',
 'tv':'<rect x="2.5" y="4.5" width="19" height="13" rx="2"/><path d="M8 21h8M12 17.5V21"/>','bag':'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 'star':'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>','users':'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.9.7 3.1 2.5 3.5 5.2"/>',
 'chev':'<path d="M9 6l6 6-6 6"/>','tag':'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>','download':'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
 'gift':'<rect x="3" y="8" width="18" height="13" rx="1.5"/><path d="M3 12h18M12 8v13M12 8C10 4 6 4 6 6.5S9 8 12 8c3 0 6-.5 6-1.5S14 4 12 8z"/>','pin':'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 'globe':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>','access':'<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M9 21l3-6.5 3 6.5"/>',
 'help':'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.2v.3"/>','film':'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7.5 4v16M16.5 4v16M3 9h4.5M3 15h4.5M16.5 9H21M16.5 15H21"/>',
 'phone':'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>','laptop':'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
 'apple':'<path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.9-.9-3.1-.8c-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6 0 0-2.4-.9-2.4-3.8zM14.1 5.8c.6-.8 1.1-1.8 1-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2-.5 2.7-1.3z" fill="currentColor" stroke="none"/>',
 'airplay':'<path d="M5 17H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-1"/><path d="M12 15l5 6H7z"/>','subs':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 13h4M13 13h4M7 16h7"/>',
 'speaker':'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>','playc':'<circle cx="12" cy="12" r="10"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/>'})
h=(A/'index.src.html').read_text()
ICON=lambda m:f'<svg class="i" viewBox="0 0 24 24">{I[m.group(1)]}</svg>'
h=re.sub(r'\{\{i:(\w+)\}\}',ICON,h)
fonts+=''.join(ff('Inter',f'inter/files/inter-latin-{w}-normal.woff2',w) for w in (400,500,600,700))
css=(A1/'base.css').read_text().replace('/*FONTS*/',fonts).replace('/*SHARED*/',(root/'proto2/shared.css').read_text())
css+='\n.ttoastX{position:absolute;top:calc(env(safe-area-inset-top,0px) + 108px);left:50%;transform:translate(-50%,-10px);padding:9px 16px;border-radius:14px;background:rgba(20,12,13,.92);border:1px solid rgba(255,255,255,.14);font-size:13px;opacity:0;transition:all .3s;z-index:90;pointer-events:none;white-space:nowrap}.ttoast.on{opacity:1;transform:translate(-50%,0)}\n#app{background:#0b0708}\n'
h=h.replace('/*BASE*/',css)
h=h.replace('{{signs}}',SIGNS)
for k,v in IMG.items(): h=h.replace('{{'+k+'}}',v)
h=h.replace('{{imgjson}}',json.dumps(IMG)).replace('{{seatsjson}}',(demo/'seats.json').read_text()).replace('{{panos}}',json.dumps(panos))
assert '{{' not in h, set(re.findall(r'\{\{[\w:]+\}\}',h))
js=re.sub(r'\{\{i:(\w+)\}\}',lambda m:ICON(m).replace('"','\\u0022'),(A/'bundle.js').read_text()).replace('</script','<\\/script')
h=h.replace('<script>/*APP*/</script>','<script>'+js+'</script>')
import hashlib,base64 as _b
AD=A/'a'; AD.mkdir(exist_ok=True)
for f in AD.glob('*'): f.unlink()
def _ext(m):
    data=_b.b64decode(m.group(2)); n=hashlib.sha1(data).hexdigest()[:14]+('.png' if m.group(1)=='png' else '.jpg')
    (AD/n).write_bytes(data); return 'a/'+n
h=re.sub(r'data:image/(jpeg|png);base64,([A-Za-z0-9+/=]+)',_ext,h)
out=A/'Prime-Cinemas-App-v2.html'; out.write_text(h); print(out.stat().st_size//1024,'KB')
