from lib import *
async def m():
    for d in('tr','en'):
        for w in(320,360,390,440,1280):
            async with K(f'{d} {w}',w,900,ls={**HZ,'fk_dil':d,'fk_yeni':'2026-12-22'},dsf=2 if w<700 else 1,mob=w<700,ua=UAI if w<700 else None) as k:
                await k.go('/hafta/',1200);print(d,w,(await k.t('.hfp')).replace('\n',' '),'| taşan',await k.js("[...document.querySelectorAll('.hfp button')].filter(b=>[...b.children].some(e=>e.getBoundingClientRect().right>b.getBoundingClientRect().right-1||e.getBoundingClientRect().left<b.getBoundingClientRect().left+1)).length"));k.err=[e for e in k.err if 'ERR_TUNNEL' not in e]
                if (d,w) in(('tr',440),('tr',320),('en',390)):await k.g.locator('.hfp').screenshot(path=f'rp/ek_{d}{w}.png')
asyncio.run(m())
