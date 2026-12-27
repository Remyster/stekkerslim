import sys
src,out=sys.argv[1:3]
open(out,'w',encoding='utf-8').write(f'''<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;800;900&display=swap" rel=stylesheet><style>
*{{margin:0;box-sizing:border-box}}body{{width:1000px;height:1500px;overflow:hidden;font-family:Outfit;color:#0B1628;background:#FFF1C9;position:relative}}
h1{{font-weight:900;font-size:122px;line-height:1;letter-spacing:-3px;padding:62px 60px 0}}mark{{background:linear-gradient(transparent 62%,#FFD23F 62%,#FFD23F 94%,transparent 94%);color:inherit}}
p{{font-weight:600;font-size:48px;padding:22px 60px 0}}
.f{{position:absolute;top:440px;left:0;width:1000px;height:930px;background:url({src}) 0 -545px/1000px 1500px;filter:brightness(1.16) saturate(1.1)}}
footer{{position:absolute;bottom:0;left:0;right:0;height:130px;background:#0B1628;color:#fff;font-weight:800;font-size:46px;display:flex;align-items:center;justify-content:space-between;padding:0 60px}}b{{color:#00D17A}}</style>
<h1>Stook jij alleen <mark>voor de kat?</mark></h1><p>Zo zet je de verwarming slim lager</p><div class=f></div><footer><span>Bekijk hoe het werkt</span><b>stekkerslim.nl</b></footer>''')
