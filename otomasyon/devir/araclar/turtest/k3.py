from lib import *
async def m():
    # 3) baba (Android): oğlunu ara, takip et, paylaş, görsel, hata bildir
    async with K('3 baba',412,915,ua=UAA,ls=HZ,perm=['clipboard-read','clipboard-write']) as k:
        await k.go('/')
        q=k.g.locator('#q')
        for t in ['s','salih','SALİH KÜÇÜK','kucukosman','küçükosmanoğlu salih','ozbugutu','İstanbul','istanbulspor','galata','U17','fenerbahçe','kasımpaşa u14','xyzq','<b>x','    ','2-0','ışık']:
            await q.fill(t);await k.w(150)
            r=await k.js("()=>{const r=document.getElementById('res');return r.hidden?'(kapalı)':r.innerText.replace(/\\n+/g,' | ').slice(0,230)}");print(repr(t),'→',r)
        await q.fill('salih');await k.w(200);f=[await k.snap('3a')]
        await k.g.locator('#res [data-p]').first.click();await k.w(800);print(k.g.url,await k.g.title())
        f.append(await k.snap('3b',full=True))
        await k.g.click('[data-fol]');await k.w(300);print('takip',await k.t('[data-fol]'),'| ls',await k.js("localStorage.fk_takip_v1"));f.append(await k.snap('3c'))
        await k.g.click('[data-pshare]');await k.w(300);print('paylaş',await k.js("navigator.clipboard.readText()"),'| bildirim:',await k.t('#ftoast'))
        async with k.g.expect_download(timeout=15000) as d:await k.g.click('[data-gorsel="p"]')
        dl=await d.value;await dl.save_as('p/3g.png');print('görsel',dl.suggested_filename)
        await k.g.click('.bl');await k.w(700);print('ana sayfa',k.g.url,'| takip kartı:',(await k.t('.fcard')).replace('\n',' | '));f.append(await k.snap('3d'))
        # takım ve lig takip
        for c in ['U14','U16','U19']:
            await k.g.click(f'.cat[data-c="{c}"]');await k.w(400);await k.g.click('#hfol [data-fol]');await k.w(200)
        await k.g.click('#tabs [data-t="puan"]');await k.w(300)
        for i in range(2):await k.g.locator('#view [data-fol]').nth(i).click();await k.w(150)
        await k.g.click('.bl');await k.w(700);print('takip kartı 2:',(await k.t('.fcard')).replace('\n',' | ')[:900]);await k.snap('3e',sel='.fcard')
        print(f)
asyncio.run(m())
