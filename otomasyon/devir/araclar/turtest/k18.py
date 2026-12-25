from lib import *
async def m():
    # 18) rakip taraftar: arama → takım → maç → geri/ileri
    async with K('18 rakip taraftar',390,844,ua=UAA,ls=HZ,dsf=1) as k:
        await k.go('/',700);await k.g.fill('#q','galatasaray');await k.w(200);await k.g.locator('#res [data-opp]').first.click();await k.w(400);print('takım penceresi:',(await k.t('#panel')).replace('\n',' | ')[:330])
        await k.g.locator('.orow').first.click();await k.w(700);print('maç',k.g.url);await k.g.go_back();await k.w(600);print('tarayıcı geri',k.g.url,await k.js("!!document.querySelector('dialog[open]')"));await k.g.go_forward();await k.w(600);print('ileri',k.g.url,await k.g.title())
        # derin gezinme ve geri zinciri
        await k.go('/',600);yol=[]
        await k.g.click('.cat[data-c="U16"]');await k.w(400);await k.g.click('#tabs [data-t="maclar"]');await k.w(300);await k.js('scrollTo(0,900)');await k.w(200);y=await k.js('scrollY')
        await k.g.locator('.mrow[data-m]').nth(4).click();await k.w(600);yol.append(k.g.url[-14:]);await k.g.locator('.pt').first.click();await k.w(600);yol.append(k.g.url[-30:]);await k.g.locator('.pmt tr[data-m]').nth(1).click();await k.w(600);yol.append(k.g.url[-14:])
        print('zincir',yol);L=[]
        for i in range(3):await k.g.click('[data-pback]');await k.w(700);L.append(k.g.url.replace(B,'')+' '+str(await k.js("(document.querySelector('.tab.on')||{}).innerText||''"))+' y='+str(await k.js('scrollY')))
        print('geri geri geri:',L,'(başlangıç y=',y,')')
        # tarayıcı geri tuşuyla aynı zincir
        await k.go('/u15/',600);await k.g.click('#tabs [data-t="puan"]');await k.w(300);await k.g.click('.tbtn');await k.w(300);await k.g.locator('.orow').first.click();await k.w(600);await k.g.go_back();await k.w(700);print('tarayıcı geri → sekme:',await k.t('.tab.on'),k.g.url)
        # sekme adresi paylaşılabiliyor mu
        await k.go('/u15/',500);await k.g.click('#tabs [data-t="kadro"]');await k.w(300);print('kadro sekmesinin adresi:',k.g.url,'| yenileyince:',end=' ');await k.g.reload();await k.w(500);print(await k.t('.tab.on'))
    # 19) çerez/depolama kapalı + dış alanlar engelli
    async with K('19 gizli mod',390,844,ls=None,dsf=1) as k:
        await k.c.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new DOMException('denied','SecurityError')}})")
        await k.go('/',1800);print('depolama kapalı → içerik',await k.js("document.getElementById('view').children.length"),'| tur',await k.g.locator('#tur').count(),'| pencere',await k.g.locator('dialog[open]').count())
        for i in range(12):
            b=k.g.locator('#tur [data-tur="gec"],[data-ykes]').first
            if await b.count():await b.click();await k.w(900)
            else:break
        await k.go('/u17/',900);await k.g.click('#hfol [data-fol]');await k.w(300);print('takip',await k.t('#hfol'));await k.go('/',1500);print('her açılışta tur çıkıyor mu:',await k.g.locator('#tur').count())
asyncio.run(m())
