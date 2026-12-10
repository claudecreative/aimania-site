from playwright.sync_api import sync_playwright
S='IG_SRC/'
CSS='''*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1440px;position:relative;overflow:hidden;font-feature-settings:'palt';-webkit-font-smoothing:antialiased}
.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.wm{position:absolute;left:64px;bottom:60px;color:#fff;font-family:'Inter Display';font-weight:300;font-size:22px;letter-spacing:.5em;text-shadow:0 1px 8px rgba(0,0,0,.35)}
.wm.d{color:#2a2730;text-shadow:none}
.c{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 110px}
.eb{font-family:'Inter Display';font-weight:400;font-size:24px;letter-spacing:.45em;display:flex;align-items:center;gap:20px}
.eb:before{content:"";width:48px;height:1.5px;background:currentColor}
.h{font-family:'Noto Serif CJK JP';font-weight:500;font-size:104px;line-height:1.35;letter-spacing:.06em;margin-top:40px}
.s{font-family:'Noto Sans CJK JP';font-weight:300;font-size:32px;line-height:1.9;letter-spacing:.1em;margin-top:44px}
.lg{position:absolute;right:64px;bottom:52px;font-family:'Montserrat';font-weight:800;font-size:34px;line-height:.9;letter-spacing:.02em;text-align:left}
.st{display:flex;gap:28px;align-items:baseline;margin-top:30px;font-family:'Noto Sans CJK JP';font-weight:400;font-size:36px;letter-spacing:.08em}
.st b{font-family:'Inter Display';font-weight:200;font-size:72px;width:70px}
'''
def photo(src,pos='50% 50%',dark=False,extra=''):
    return f'<img class="ph" src="file://{S}{src}" style="object-position:{pos}">{extra}<div class="wm{" d" if dark else ""}">GRANI — HAIR MILK</div>'
def card(bg,fg,eb,h,s,lgc):
    return f'<div style="position:absolute;inset:0;background:{bg}"></div><div class="c" style="color:{fg}"><div class="eb">{eb}</div><div class="h">{h}</div><div class="s">{s}</div></div><div class="lg" style="color:{lgc}">GRA<br>NI</div>'
T={
'01':photo('0921.jpg','50% 40%'),
'02':card('#E8669F','#fff','HEAT × CARE','熱を、<br>味方に。','ドライヤーの熱で、<br>まとまる髪へ。','#fff'),
'03':photo('3157.jpg','50% 50%',True),
'04':photo('2999.jpg','50% 55%',True),
'05':photo('2457.jpg','50% 30%'),
'06':card('#8F8A88','#fff','OIL → MILK','いま、<br>ミルク。','重くならない、<br>素髪みたいなまとまり。','#fff'),
'07':'<div style="position:absolute;inset:0;background:#F3F0EC"></div><div class="c" style="color:#2a2730"><div class="eb" style="color:#E8669F">HOW TO</div><div class="h" style="font-size:84px">濡れ髪に、<br>これだけ。</div><div style="margin-top:56px"><div class="st"><b>1</b>タオルドライ</div><div class="st"><b>2</b>毛先中心になじませる</div><div class="st"><b>3</b>ドライヤーで乾かす</div></div></div><div class="lg" style="color:#E8669F">GRA<br>NI</div>',
'08':photo('1093.jpg','50% 30%'),
'09':photo('3054.jpg','50% 50%',True),
'10':photo('2230.jpg','50% 40%'),
'11':photo('3050_1.jpg','50% 50%',True,'<div class="c" style="color:#2a2730;justify-content:flex-start;padding-top:150px"><div class="eb" style="color:#E8669F">INGREDIENTS</div><div class="h" style="font-size:64px;margin-top:36px">トステア®<br>γ-ドコサラクトン</div><div class="s" style="font-size:28px">シルキーモイストな、<br>ミルクのテクスチャー。</div></div>'),
'12':photo('0442.jpg','30% 50%'),
}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1440})
    for k,v in T.items():
        open('/home/claude/ig/t.html','w').write(f'<html><head><meta charset=utf-8><style>{CSS}</style></head><body>{v}</body></html>'); pg.goto('file:///home/claude/ig/t.html'); pg.wait_for_timeout(500)
        pg.screenshot(path=f'/home/claude/ig/p{k}.jpg',type='jpeg',quality=92)
    b.close()
from PIL import Image
o=Image.new('RGB',(3*360+8,4*480+12),'white')
for i,k in enumerate(T):
    im=Image.open(f'/home/claude/ig/p{k}.jpg').resize((360,480)); o.paste(im,((i%3)*364,(i//3)*484))
o.save('/home/claude/ig/grid_preview.jpg',quality=88)
