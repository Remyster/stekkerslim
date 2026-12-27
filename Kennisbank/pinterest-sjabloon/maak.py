import sys
base='''<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;800;900&display=swap" rel=stylesheet><style>
*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;font-family:Outfit;color:#0B1628;background:%s;position:relative}
h1{font-weight:900;font-size:%spx;line-height:1;letter-spacing:-3px;padding:80px 70px 0}h1 mark{background:linear-gradient(transparent 62%%,#FFD23F 62%%,#FFD23F 94%%,transparent 94%%);color:inherit}
p{font-weight:600;font-size:50px;line-height:1.15;padding:28px 70px 0}svg{position:absolute;left:0;bottom:130px;width:1000px}
footer{position:absolute;bottom:0;left:0;right:0;height:130px;background:#0B1628;color:#fff;font-weight:800;font-size:46px;display:flex;align-items:center;justify-content:space-between;padding:0 70px}footer b{color:#00D17A}</style>
<h1>%s</h1><p>%s</p><svg viewBox="0 0 1000 %d">%s</svg><footer><span>%s</span><b>stekkerslim.nl</b></footer>'''
N='#0B1628';G='#00D17A';Y='#FFD23F'
def stop(x,y,s=1):return f'<g transform="translate({x} {y}) scale({s})"><rect width="170" height="170" rx="34" fill="#fff" stroke="{N}" stroke-width="9"/><circle cx="85" cy="85" r="56" fill="#E6ECE6" stroke="{N}" stroke-width="8"/><circle cx="62" cy="85" r="9" fill="{N}"/><circle cx="108" cy="85" r="9" fill="{N}"/></g>'
# 1 batterijen
hs=[230,300,370,440,520];cs=['#fff',G,Y,'#FF8A5B','#7CC7FF'];b=''
for i,(h,c) in enumerate(zip(hs,cs)):
  x=62+i*180;y=640-h
  b+=f'<rect x="{x}" y="{y}" width="150" height="{h}" rx="26" fill="{c}" stroke="{N}" stroke-width="9"/><rect x="{x+45}" y="{y-24}" width="60" height="24" rx="8" fill="{N}"/><text x="{x+75}" y="{y+h/2+36}" font-size="104" font-weight="900" text-anchor="middle" fill="{N}">{i+1}</text>'
b+=f'<rect y="640" width="1000" height="60" fill="{N}" opacity=".12"/>'
# 2 stekkers
s='';cols=[G,Y,'#FF8A5B']
for i,c in enumerate(cols):
  x=60+i*300
  s+=f'<g transform="translate({x} 190)"><rect width="280" height="330" rx="70" fill="#fff" stroke="{N}" stroke-width="10"/><circle cx="140" cy="150" r="92" fill="{c}" stroke="{N}" stroke-width="10"/><circle cx="104" cy="150" r="14" fill="{N}"/><circle cx="176" cy="150" r="14" fill="{N}"/><circle cx="140" cy="286" r="14" fill="{c}" stroke="{N}" stroke-width="6"/><text x="140" y="-34" font-size="150" font-weight="900" text-anchor="middle" fill="{N}">?</text></g>'
# 3 meter
m=f'<rect x="140" y="30" width="720" height="560" rx="60" fill="#fff" stroke="{N}" stroke-width="12"/><rect x="210" y="105" width="580" height="190" rx="28" fill="#DDF7EA" stroke="{N}" stroke-width="9"/><text x="500" y="245" font-size="130" font-weight="900" text-anchor="middle" fill="{N}">? watt</text><circle cx="500" cy="440" r="104" fill="{Y}" stroke="{N}" stroke-width="10"/><path d="M520 358 L450 452 H500 L480 526 L552 426 H502 Z" fill="{N}"/><path d="M60 250 q-34 70 0 140 M940 250 q34 70 0 140" fill="none" stroke="#FF5A4F" stroke-width="16" stroke-linecap="round"/>'
# 4 zon
z=f'<circle cx="800" cy="130" r="100" fill="{Y}" stroke="{N}" stroke-width="10"/>'
z+=f'<path d="M110 350 L450 110 L790 350 V660 H110 Z" fill="#fff" stroke="{N}" stroke-width="12" stroke-linejoin="round"/><path d="M60 372 L450 95 L840 372" fill="none" stroke="{N}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(505 105) rotate(35.4)"><rect width="300" height="54" y="-34" rx="8" fill="#2F7BFF" stroke="{N}" stroke-width="8"/><path d="M75 -34v54M150 -34v54M225 -34v54" stroke="{N}" stroke-width="6"/></g>'
z+=f'<rect x="200" y="400" width="210" height="230" rx="22" fill="#E8F4FF" stroke="{N}" stroke-width="9"/><circle cx="305" cy="530" r="68" fill="#7CC7FF" stroke="{N}" stroke-width="9"/><circle cx="240" cy="430" r="10" fill="{N}"/><circle cx="274" cy="430" r="10" fill="{G}"/><rect x="490" y="400" width="210" height="230" rx="22" fill="#F4F7F2" stroke="{N}" stroke-width="9"/><path d="M490 455H700M530 428H660" stroke="{N}" stroke-width="9"/><path d="M604 485l-48 62h36l-16 52 52-70h-38z" fill="{G}" stroke="{N}" stroke-width="5"/>'
P={'1-batterij':('#DDF7EA',122,'5 thuis&shy;batterijen <mark>met stekker</mark>','Welke past bij jouw huis?',700,b,'Bekijk de top 5'),
'2-stekker':('#FFF1C9',122,'Welke slimme stekker <mark>moet je hebben?</mark>','Wij zetten ze naast elkaar',620,s,'Bekijk de vergelijking'),
'3-sluipverbruik':('#FFE3DC',126,'Alles uit. <mark>Toch loopt</mark> je meter door?','Zo vind je de stroomvreter in 5 stappen',650,m,'Zoek mee'),
'4-zonnestroom':('#D9EEFF',112,'Zonne&shy;panelen? <mark>Gebruik je stroom zelf</mark>','7 stappen, zonder thuisbatterij',690,z,'Bekijk de 7 stappen')}
for k,v in P.items():open(k+'.html','w',encoding='utf-8').write(base%v)
