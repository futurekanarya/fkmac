from lib import *
from oy1 import giris
from oy2 import db,OY
import random,subprocess,time,json
PG="async([t,b,o])=>{const r=await fetch('/api/panel/oy-gecersiz',{method:'POST',headers:{'content-type':'application/json',...(t?{authorization:'Bearer '+t}:{})},body:JSON.stringify(b)});let j={};try{j=await r.json()}catch(e){}return [r.status,j]}"
async def m():
    tok=subprocess.run(['python3','paneltok.py','site_td'],capture_output=True,text=True).stdout.strip()
    async with K('hazırlık',440,956,ls=HZ,dsf=1) as k:
        await k.go('/',800);L=(await k.js("async()=>(await fetch('/api/oy')).json()"))['acik'];mid=L[0]['mid'];ad=(await k.js("async m=>(await fetch('/api/oy/'+m)).json()",mid))['aday'];A,B_=ad[2],ad[7];db('delete from oy where mid=?',mid);db("delete from oyiptal")
        T=[]
        for i in range(5):
            t=await giris(k,'uye%d_%d'%(i,random.randint(1,99999)));T.append(t);r=await k.js(OY,[t,mid,A if i<3 else B_,0]);assert r[0]==200,r
        U=[x[0] for x in db('select uid from oy where mid=? order by uid',mid)];db('update uye set olus=olus-? where id in (?,?)',40*86400,U[3],U[4])
        print('maç',mid,A,'3 oy,',B_,'2 oy; hesaplar',U)
        k.err.clear()
        print('anahtarsız',await k.js(PG,[None,{'tur':'m','k':mid,'uid':U[0],'gec':True},0]),'| üye oturumuyla',await k.js(PG,[T[0],{'tur':'m','k':mid,'uid':U[0],'gec':True},0]),'| olmayan oy',await k.js(PG,[tok,{'tur':'m','k':mid,'uid':99999999,'gec':True},0]),'| bozuk',await k.js(PG,[tok,{'tur':'x','k':"1' or 1=1",'uid':'1','gec':True},0]))
        o=subprocess.run(['curl','-s','-X','POST','-H','authorization: Bearer '+tok,'-H','origin: https://kotu.example','-H','content-type: application/json','-d',json.dumps({'tur':'m','k':mid,'uid':U[0],'gec':True}),'http://127.0.0.1:8820/api/panel/oy-gecersiz'],capture_output=True,text=True).stdout;print('başka siteden',o,'| kayıt',db('select count(*) from oyiptal'));k.err.clear()
    async with K('panel',440,956,ls={'fk_panel':tok},dsf=2) as k:
        k.g.on('dialog',lambda d:(D.append(d.message),asyncio.ensure_future(d.accept())))
        D=[]
        kart=lambda:k.g.locator('.oyk',has=k.g.locator(f'[data-oykim="{mid}"]'))
        await k.go('/panel/#oylar',1500);await k.g.locator(f'[data-oykim="{mid}"]').click();await k.w(300);print((await kart().inner_text()).replace('\n',' | ')[:900])
        await kart().scroll_into_view_if_needed();await k.js("m=>{document.querySelector(`[data-oykim=\"${m}\"]`).closest('.oyk').scrollIntoView();scrollBy(0,-66)}",mid);await k.w(200);await k.g.screenshot(path='rp/gec_1.png')
        for u in U[:2]:
            await k.g.click(f'[data-oygec="m|{mid}|{u}"]');await k.w(700);print('  toast:',await k.js("[...document.querySelectorAll('body>*')].map(e=>e.innerText).filter(t=>/geçersiz sayıldı|geçerli$/.test(t)).pop()?.slice(-40)"))
        print('iki oy geçersiz:',(await kart().inner_text()).replace('\n',' | ')[:260]);await k.js("m=>{document.querySelector(`[data-oykim=\"${m}\"]`).closest('.oyk').scrollIntoView();scrollBy(0,-66)}",mid);await k.w(2600);await k.g.screenshot(path='rp/gec_2.png');print('açıkken onay sorusu:',D)
        # üye oyunu değiştirse de geçersiz kalır
        print('oyunu değiştirdi',await k.js(OY,[T[0],mid,B_,0]),db('select count(*) from oy where mid=? and uid not in (select uid from oyiptal where tur=? and k=?)',mid,'m',mid));await k.js(OY,[T[0],mid,A,0])
        db('update oylama set kapanis=? where mid=?',int(time.time())-3,mid);r=await k.js("async()=>(await fetch('/api/oy')).json()");print('kapandı, kazanan:',r['kazanan'].get(mid),db('select sonuc,n from oylama where mid=?',mid))
        await k.go('/',300);await k.go('/panel/#oylar',1300);await k.g.locator(f'[data-oykim="{mid}"]').click();await k.w(300)
        await k.g.click(f'[data-oygec="m|{mid}|{U[0]}"]');await k.w(900);print('bir oy geri alındı:',db('select sonuc,n from oylama where mid=?',mid),'| soru:',D[-1:]);print('  panelde:',(await kart().inner_text()).replace('\n',' | ')[:200])
        await k.g.click(f'[data-oygec="m|{mid}|{U[1]}"]');await k.w(900);print('ikinci de geri alındı:',db('select sonuc,n from oylama where mid=?',mid));r=await k.js("async m=>(await fetch('/api/oy/'+m)).json()",mid);print('  sitede:',r['kazanan'])
        # haftanın 11'i
        for h in('2026-12-14','2026-12-07'):
            q=db('select uid from h11 where h=?',h);u=q[0][0];once=db('select v,n from h11s where h=?',h);b=k.g.locator(f'[data-oykim="h{h}"]');await b.click();await k.w(300);print(h,'seçim',len(q),'sonuç',[(json.loads(x[0]).get('KL'),x[1]) for x in once]);await k.g.locator(f'[data-oygec="h|{h}|{u}"]').click();await k.w(900)
            print('   geçersiz sonrası sonuç',[(json.loads(x[0]).get('KL'),x[1]) for x in db('select v,n from h11s where h=?',h)],(await k.g.locator('.oyk',has=b).inner_text()).replace('\n',' | ')[:130]);await k.js("h=>{document.querySelector(`[data-oykim=\"h${h}\"]`).scrollIntoView();scrollBy(0,-66)}",h);await k.w(2500);await k.g.screenshot(path=f'rp/gec_{h}.png')
        print('kayıt defteri',db("select tur,ozet from panel_log where tur like 'oy-%' order by z desc limit 4"))
    for w in(320,360,1280):
        async with K(f'panel {w}',w,800,ls={'fk_panel':tok},dsf=1.5 if w<700 else 1,mob=w<700,ua=UAI if w<700 else None) as k:
            await k.go('/panel/#oylar',1300);await k.js("document.querySelectorAll('[data-oykim]').forEach(b=>0)")
            for i in range(await k.g.locator('[data-oykim]').count()):await k.g.locator('[data-oykim]').nth(i).click();await k.w(80)
            print(w,'taşma',await k.js("document.documentElement.scrollWidth-innerWidth"),'kesişen',await k.js("[...document.querySelectorAll('.oy1a')].filter(e=>{const a=e.children[0].getBoundingClientRect(),b=e.children[1].getBoundingClientRect();return a.right>b.left+1||b.right>innerWidth}).length"));await k.g.locator('.oykim').first.screenshot(path=f'rp/gec_w{w}.png')
asyncio.run(m())
