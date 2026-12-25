from lib import *
async def m():
    # 5) Hans: Almanca telefon, Berlin saati → İngilizce
    async with K('5 Hans',390,844,tz='Europe/Berlin',loc='de-DE') as k:
        await k.go('/',2200);f=[await k.snap('5a')]
        print('dil çubuğu:',(await k.t('#dilbar')).replace('\n',' | '),'| tur/pencere açık mı',await k.g.locator('#tur').count(),await k.g.locator('dialog[open]').count())
        await k.g.click('#dilbar [data-dil="en"]');await k.w(2500);print('lang',await k.js('document.documentElement.lang'),await k.g.title());f.append(await k.snap('5b'))
        if await k.g.locator('#tur').count():
            for i in range(10):
                b=k.g.locator('#tur [data-tur="ileri"],#tur [data-tur="bitir"]').first
                if not await b.count():break
                print('  tur:',(await k.t('#tur .tbx')).replace('\n',' / ')[:190]);await b.click();await k.w(450)
        await k.w(1500);print('yenilikler:',await k.js("()=>{const d=document.querySelector('dialog[open]');return d?d.innerText.replace(/\\n+/g,' | ').slice(0,700):null}"));f.append(await k.snap('5c'))
        if await k.g.locator('[data-ysonra]').count():await k.g.click('[data-ysonra]');await k.w(300);print('toast',await k.t('#fktoast'))
        print('saat düğmesi:',await k.js("()=>[...document.querySelectorAll('.saatc')].map(b=>b.innerText)"),'| maç',(await k.t('#s-bugun')).replace('\n',' | '))
        await k.g.locator('[data-saat]').first.click();await k.w(500);print('tıkladı:',(await k.t('#s-bugun')).replace('\n',' | '),'| toast',await k.t('#ftoast'));f.append(await k.snap('5d'))
        await k.go('/mac/356198/',900);print('maç sayfası:',(await k.t('#view')).replace('\n',' | ')[:900]);f.append(await k.snap('5e',full=True))
        print(f)
asyncio.run(m())
