from lib import *
async def m():
    async with K('u15',440,956,ls=HZ,dsf=1) as k:
        await k.go('/mac/368825/',1200);t=await k.t('#view');i=t.lower().find('maç olayları');print(t[:200].replace('\n',' | '),'...',t[i:i+1100].replace('\n',' | '))
        for u in('/mac/359326/','/mac/356216/','/mac/365241/','/mac/368961/'):
            await k.go(u,700);t=await k.t('#view');print(u,t[:170].replace('\n',' | '))
asyncio.run(m())
