from lib import *
import os
async def m():
    async with K('kaleci',440,956,ls=HZ,dsf=1.5) as k:
        for n in('serhathan-bilgili','yagiz-ege-salci'):
            await k.go(f'/oyuncu/{n}/',900);t=await k.t('#view');i=t.find('Lig · 2026');print(n,t[i:i+190].replace('\n',' | '))
        await k.g.screenshot(path='rp/gk.png')
asyncio.run(m())
