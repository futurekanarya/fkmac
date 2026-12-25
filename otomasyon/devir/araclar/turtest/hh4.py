from lib import *
async def m():
    async with K('oyuncu',440,956,ls=HZ,dsf=2) as k:
        await k.go('/oyuncu/miran-ares-arslan/',2000);print((await k.t('#kmk .ktl')).replace('\n',' | ')[-300:]);await k.js("[...document.querySelectorAll('.kti.kmt')].pop().scrollIntoView({block:'center'})");await k.w(300);await k.g.screenshot(path='rp/km2.png')
        await k.go('/oyuncu/toprak-kok/',1500);await k.js("document.querySelector('.kti.kmt').scrollIntoView({block:'center'})");await k.w(300);await k.g.screenshot(path='rp/km3.png')
asyncio.run(m())
