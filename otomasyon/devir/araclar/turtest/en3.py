from lib import *
async def m():
    async with K('en',390,844,ls={**HZ,'fk_dil':'en','fk_yeni':'2026-12-22'},dsf=1) as k:
        await k.go('/mac/320413/',900);print(await k.t('.rsb'))
        await k.go('/mac/356198/',900);print([x for x in (await k.t('#view')).split('\n') if x in('Wins','Draws','Losses','Win','Draw','Loss')])
        # normal tur (ilk ziyaret)
    async with K('ilk ziyaret',390,844,ls={'fk_dil':'tr','fk_dilsor':'1'},dsf=1) as k:
        await k.go('/',2200)
        for i in range(12):
            if not await k.js("!!document.getElementById('tur')"):break
            print((await k.t('#tur .tbx')).replace('\n',' | ')[:70]);b=k.g.locator('#tur .btn.pri');await b.click();await k.w(500)
        await k.w(1300);print('sonra:',await k.js("document.querySelector('dialog[open] h3')?.innerText"))
asyncio.run(m())
