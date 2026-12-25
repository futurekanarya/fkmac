from lib import *
async def m():
    # 7) gazeteci, geniş ekran
    async with K('7 gazeteci',2560,1300,ua=None,mob=False,ls=HZ,dsf=.6,perm=['clipboard-read','clipboard-write']) as k:
        await k.go('/',900);f=[await k.snap('7a')]
        # atlama menüsü
        for j in await k.js("()=>[...document.querySelectorAll('[data-jump]')].map(b=>b.dataset.jump)"):
            await k.js("scrollTo(0,0)");await k.w(150);await k.g.click(f'[data-jump="{j}"]');await k.w(900)
            print('atla',j,await k.js("id=>{const r=document.getElementById(id).getBoundingClientRect();return Math.round(r.top)+' / sayfa sonu '+(scrollY+innerHeight>=document.documentElement.scrollHeight-2)}",j))
        await k.js("scrollTo(0,0)")
        # yarış grafiği
        b=k.g.locator('.rck');n=await b.count();await b.nth(1).click();await b.nth(3).click();await k.w(300);print('seçili',await k.g.locator('.rck.on').count(),'/',n,'has-sel',await k.g.locator('.race.has-sel').count());await k.snap('7r',sel='#s-yaris')
        await k.g.click('[data-rsel=""]');await k.w(200);print('temizle',await k.g.locator('.rck.on').count())
        await k.g.click('[data-tfm]');await k.w(200);print('yeni katılanlar açık',await k.js("()=>[...document.querySelectorAll('.tfl .hs')].filter(e=>e.offsetParent).length"),await k.t('[data-tfm]'));await k.g.click('[data-tfm]');await k.w(200);print('kapalı',await k.js("()=>[...document.querySelectorAll('.tfl .hs')].filter(e=>e.offsetParent).length"),await k.t('[data-tfm]'))
        # oyuncu istatistikleri
        await k.g.click('#tabs [data-t="oyuncu"]');await k.w(400)
        for c in ['uyl','all','lig']:
            await k.g.click(f'[data-comp="{c}"]');await k.w(250);print('istatistik',c,await k.js("()=>[...document.querySelectorAll('.boards .card')].map(x=>x.querySelector('h2').innerText.replace(/\\n/g,' ')+': '+(x.querySelector('.row')||x).innerText.replace(/\\n/g,' ').slice(0,50))"))
        mo=k.g.locator('[data-more]');print('tümünü gör düğmesi',await mo.count());await mo.first.click();await k.w(300);print('satır',await k.js("()=>document.querySelector('.boards .card').querySelectorAll('.row').length"),await k.t('[data-more]'));f.append(await k.snap('7b'))
        # maçlar
        await k.g.click('#tabs [data-t="maclar"]');await k.w(400);f.append(await k.snap('7c'))
        for c in ['lig','uyl','all']:
            await k.g.click(f'[data-mcomp="{c}"]');await k.w(250);print('maç filtresi',c,await k.js("()=>document.querySelectorAll('.mrow').length"),(await k.t('.opc h2')).replace('\n',' '))
        await k.g.click('[data-allp]');await k.w(500);print('oynanan maçlar penceresi',await k.js("()=>document.querySelectorAll('.opall .mrow').length"));f.append(await k.snap('7d'))
        await k.g.locator('.opall .mrow').nth(3).click();await k.w(700);print('maça gitti',k.g.url);await k.g.click('[data-pback]');await k.w(600);print('geri',k.g.url,await k.t('.tab.on'),'kaydırma',await k.js('scrollY'))
        # puan durumu: 36 takım
        await k.g.click('#tabs [data-t="puan"]');await k.w(400);await k.g.click('[data-uylt]');await k.w(400);print('36 takım',await k.js("()=>document.querySelectorAll('dialog tbody tr').length"),(await k.t('dialog .note')));await k.g.keyboard.press('Escape');await k.w(300)
        await k.g.locator('.tbtn').first.click();await k.w(400);print('rakip penceresi',(await k.t('#panel')).replace('\n',' | ')[:300]);f.append(await k.snap('7e'))
        print(f)
asyncio.run(m())
