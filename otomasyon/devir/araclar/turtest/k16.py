from lib import *
async def m():
    # 16) formlar: hata bildir, mevki, oyuncu, maç, kaldırma, soru, fotoğraf
    async with K('16 formlar',390,844,ls=HZ,dsf=1) as k:
        got=[]
        async def h(r):
            got.append(json.loads(r.request.post_data));await r.fulfill(status=200,content_type='application/json',body='{"ok":true}')
        await k.c.route('**/api/bildir',h);f=[]
        await k.go('/',700);await k.g.click('.flinks [data-rep]');await k.w(400);f.append(await k.snap('16a'))
        await k.g.click('#rpSend');await k.w(200);print('boş mesaj:',await k.t('#rpMsg'))
        await k.g.fill('#rpNote','Deneme <script>alert(1)</script> "tırnak" & 🎉');await k.g.select_option('#rpType','Öneri');await k.g.fill('#rpName','@deneme');await k.g.click('#rpSend');await k.w(700);print('genel:',got[-1]);print('teşekkür:',(await k.t('#panel')).replace('\n',' | ')[:200]);f.append(await k.snap('16b'));await k.g.click('#rpBack');await k.w(300)
        await k.go('/oyuncu/toprak-kok/',700);await k.g.locator('[data-rep^="pos"]').click();await k.w(300);print('mevki seçenekleri',await k.js("()=>[...document.querySelectorAll('#rpPos option')].map(o=>o.text+(o.selected?'*':''))"));await k.g.select_option('#rpPos','OS');await k.g.click('#rpSend');await k.w(500);print('mevki:',got[-1]['tur'],'|',got[-1]['konu'],'|',got[-1]['mesaj'].replace('\n',' / '))
        await k.go('/oyuncu/toprak-kok/',700);await k.g.locator('.phd [data-rep^="player"]').click();await k.w(300);await k.g.fill('#rpNote','x'*1600);print('en uzun mesaj',await k.js("document.getElementById('rpNote').value.length"));await k.g.click('#rpSend');await k.w(400);print('oyuncu:',got[-1]['tur'],len(got[-1]['mesaj']))
        await k.go('/mac/356201/',700);await k.g.locator('[data-rep^="match"]').last.click();await k.w(300);await k.g.fill('#rpNote','2. gol');await k.g.click('#rpSend');await k.w(400);print('maç:',got[-1]['tur'],'|',got[-1]['konu'])
        await k.go('/sss/?kaldir',1200);print('kaldırma sayfası:',(await k.t('#panel')).replace('\n',' | ')[:330]);f.append(await k.snap('16c'));await k.g.click('#rpSend');await k.w(200);print('adsız:',await k.t('#rpMsg'));await k.g.fill('#rpOy','Deneme Oyuncu')
        await k.js("document.querySelectorAll('[name=kal]').forEach(x=>x.checked=false)");await k.g.click('#rpSend');await k.w(200);print('seçimsiz:',await k.t('#rpMsg'));await k.g.locator('[name=kal]').nth(3).check();await k.g.click('#rpSend');await k.w(400);print('kaldırma:',got[-1])
        await k.go('/oyuncu/toprak-kok/',700);await k.g.locator('.kalp [data-rep]').click();await k.w(300);await k.g.click('#rpSend');await k.w(400);print('oyuncu sayfasından kaldırma:',got[-1]['konu'],'|',got[-1]['mesaj'].replace('\n',' / '))
        await k.go('/sss/',700);await k.g.click('.sssb [data-rep]');await k.w(300);await k.g.fill('#rpNote','soru');await k.g.click('#rpSend');await k.w(400);print('soru:',got[-1]['tur'],'|',(await k.t('#panel')).replace('\n',' | ')[:160])
        # bot tuzağı
        await k.go('/',600);await k.g.click('.flinks [data-rep]');await k.w(300);print('gizli alan görünür mü',await k.js("()=>{const r=document.querySelector('.hpot').getBoundingClientRect();return r.width+'x'+r.height+' '+getComputedStyle(document.querySelector('.hpot')).position+' x='+r.left}"))
        # fotoğrafsız oyuncu
        n=await k.js("()=>players('ALL').filter(p=>!PH[p.n]).map(p=>p.n)") if False else None
        print(f)
asyncio.run(m())
