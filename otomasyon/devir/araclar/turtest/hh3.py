from lib import *
from oy1 import giris
from oy2 import db
import json,random,re,subprocess,time
PH='2026-12-07'
def yama():
    for f,a,b in (('site_td/functions/api/h11/[[yol]].js','ILK = "2026-12-14"','ILK = "2026-12-07"'),('site_td/pub/app.js',"k<'2026-12-14'","k<'2026-12-07'"),('site_td/pub/app.en.js',"k<'2026-12-14'","k<'2026-12-07'")):
        s=open(f,encoding='utf8').read();assert a in s or b in s,(f,a);open(f,'w',encoding='utf8').write(s.replace(a,b))
async def m():
    yama();time.sleep(4)
    async with K('sonuç',440,956,ls=HZ,dsf=2) as k:
        await k.go('/',800)
        A=await k.js("(async()=>{const s=await(await fetch('/data.js')).text();const D=JSON.parse(s.match(/const DATA=([\\s\\S]*?);\\nconst /)[1]);const M=new Set(D.M.filter(m=>{const[g,a,y]=m.d.split('.');const t=Date.UTC(y,a-1,g);return m.fb!=null&&t>=Date.UTC(2026,11,7)&&t<Date.UTC(2026,11,14)}).map(m=>m.id));return[...new Set(D.A.filter(a=>M.has(a[0])&&a[7]).map(a=>a[1]))]})()");print('geçen hafta oynayan',len(A))
        db("delete from h11 where h=?",PH);db("delete from h11s where h=?",PH)
        for i in range(5):
            S=A[:];random.Random(i//2).shuffle(S);db("insert into h11 values(?,?,?,?)",PH,900+i,json.dumps({'KL':S[:1],'DF':S[1:5],'OS':S[5:8],'FV':S[8:11]},ensure_ascii=False),1766000000+i)
        await k.go('/hafta/'+PH+'/',1500);print((await k.t('#h11')).replace('\n',' | '));await k.js("document.getElementById('h11').scrollIntoView();scrollBy(0,-90)");await k.w(300);await k.g.screenshot(path='rp/h11_s.png')
        print('kayıt',db("select h,n,length(v) from h11s"))
        n=(await k.js("document.querySelector('#h11 [data-p]').dataset.p"));await k.g.locator('#h11 [data-p]').first.click();await k.w(1800);print(k.g.url,'→',(await k.t('#kmk .ktl')).replace('\n',' | ')[-520:])
        await k.js("document.querySelector('.kti.kmt').scrollIntoView({block:'center'})");await k.w(300);await k.g.screenshot(path='rp/km2.png')
    async with K('sonuç EN',360,740,ls={**HZ,'fk_dil':'en'},dsf=2) as k:
        await k.go('/hafta/',1500);print('EN:',(await k.t('#view')).replace('\n',' | ')[:1500]);print('yatay taşma',await k.js("document.documentElement.scrollWidth-innerWidth"));await k.g.screenshot(path='rp/en1.png',full_page=True)
        await k.g.click('[data-h11bas]');await k.w(400);await k.g.screenshot(path='rp/en2.png')
        await k.go('/mac/356198/',900);print('EN üç bilgi:',(await k.t('.uck')).replace('\n',' | '))
asyncio.run(m())
