from lib import *
async def m():
    for ad,tz in [('6 Amsterdam','Europe/Amsterdam'),('6b New York','America/New_York'),('6c Auckland','Pacific/Auckland')]:
        async with K(ad,390,844,tz=tz,ls=HZ) as k:
            await k.go('/',800);print((await k.t('#s-bugun')).replace('\n',' | '))
            await k.g.locator('[data-saat]').first.click();await k.w(400);print('  yerel:',(await k.t('#s-bugun')).replace('\n',' | '))
            await k.g.click('#tabs [data-t="maclar"]');await k.w(400);print('  ilk 4 satır:',await k.js("()=>[...document.querySelectorAll('.mrow')].slice(0,4).map(r=>r.innerText.replace(/\\n+/g,' '))"))
            await k.go('/',600);print('  yenileyince hatırladı mı:',await k.t('.saatc'))
            await k.g.locator('.tdm').first.click();await k.w(600);print('  maç sayfası saati',await k.t('.upk'),'| düğme var mı',await k.g.locator('.mpage .saatc').count())
            await k.g.click('[data-shr]');await k.w(200);await k.g.click('.shm [data-cal]');await k.w(300);print('  takvim',(await k.t('.copt.on')).replace('\n',' | '))
asyncio.run(m())
