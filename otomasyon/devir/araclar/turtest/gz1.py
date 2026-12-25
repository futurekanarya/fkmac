from lib import *
from oy1 import giris
import random
A="(()=>{const t=document.body.innerText;return ['yönetici','admin','görebilir','can see'].filter(x=>t.includes(x))})()"
async def m():
    for dil,w in(('tr',440),('en',360)):
        async with K(f'{dil} {w}',w,956 if w>400 else 640,ls={**HZ,'fk_dil':dil,'fk_yeni':'2026-12-22'},dsf=1.5) as k:
            await k.go('/hafta/',1400);print(dil,'11 kartı:',(await k.t('#h11')).replace('\n',' | '),'| geçen kelime',await k.js(A));await k.g.screenshot(path=f'rp/gz_{dil}_1.png')
            await k.go('/',1300);await k.g.locator('[data-oymac]').first.click();await k.w(1300);print('  maçın oyuncusu:',(await k.t('#motm')).replace('\n',' | ')[-60:],'| geçen kelime',await k.js(A));await k.js("document.querySelector('#motm').scrollIntoView();scrollBy(0,-80)");await k.w(300);await k.g.screenshot(path=f'rp/gz_{dil}_2.png')
            print('  taşma',await k.js("document.documentElement.scrollWidth-innerWidth"));k.err=[e for e in k.err if 'ERR_TUNNEL' not in e]
    async with K('gizlilik',440,956,ls=HZ,dsf=1) as k:
        await k.g.goto(B+'/gizlilik/');await k.w(400);t=await k.js("document.body.innerText");i=t.find('Maçın oyuncusu');print(t[i:i+330])
asyncio.run(m())
