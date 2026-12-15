import base64, pathlib, re
root=pathlib.Path(__file__).resolve().parent.parent; fs=root/'node_modules/@fontsource'; ph=root/'ph'
def ff(fam,path,w=400):
    b=base64.b64encode((fs/path).read_bytes()).decode()
    return f"@font-face{{font-family:{fam};font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2')}}"
fonts=''.join([ff('Plex',f'ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-{w}-normal.woff2',w) for w in (400,500,700)]+
 [ff('PlexL',f'ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-latin-{w}-normal.woff2',w) for w in (400,500,700)]+
 [ff('Oswald','oswald/files/oswald-latin-500-normal.woff2',500),ff('Oswald','oswald/files/oswald-latin-700-normal.woff2',700),
  ff('Bebas','bebas-neue/files/bebas-neue-latin-400-normal.woff2'),ff('Mich','michroma/files/michroma-latin-400-normal.woff2')])
h=(root/'proto2/index.src.html').read_text()
h=h.replace('/*FONTS*/',fonts).replace('/*SHARED*/',(root/'proto2/shared.css').read_text())
names={'map_std':'map_std.jpg','map_dia':'map_dia.jpg','dia_portrait':'dia_portrait.jpg',**{f'v{i}':f'v{i}.jpg' for i in (1,2,3,4,6,7,8)}}
for k,f in names.items():
    h=h.replace('{{'+k+'}}','data:image/jpeg;base64,'+base64.b64encode((ph/f).read_bytes()).decode())
assert '{{' not in h, re.findall(r'\{\{\w+\}\}',h)
out=root/'proto2/Prime-Seat-Booking-v3.html'; out.write_text(h); print(out.stat().st_size//1024,'KB')
