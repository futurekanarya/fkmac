from lib import *
async def m():
    async with K('gizlilik sayfası',440,956,ls=HZ,dsf=1.5) as k:
        await k.g.goto(B+'/gizlilik/');await k.w(500);t=await k.js("document.body.innerText");i=t.find('Maçın oyuncusu');print(t[i:i+420]);print('taşma',await k.js("document.documentElement.scrollWidth-innerWidth"))
    for d in('tr','en'):
        async with K('pencere '+d,390,844,ls={**HZ,'fk_dil':d,'fk_yeni':'2026-12-22'},dsf=1) as k:
            await k.go('/',900);await k.g.click('#hbtn');await k.w(500);await k.g.locator('[data-gizlilik]').first.click();await k.w(400);t=await k.t('#panel');i=t.find('Maçın oyuncusu' if d=='tr' else 'Player of the match');print(d,t[i:i+400].replace('\n',' '));k.err=[e for e in k.err if 'ERR_TUNNEL' not in e]
asyncio.run(m())
