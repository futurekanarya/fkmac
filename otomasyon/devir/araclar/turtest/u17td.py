from lib import *
async def m():
    async with K('td',440,956,ls=HZ,dsf=1.5) as k:
        await k.go('/hafta/',1300);t=await k.t('#view');print(t[:1500].replace('\n',' | '));await k.g.screenshot(path='rp/u17hf.png',full_page=True)
        await k.go('/',1200);t=await k.t('#view');i=t.find('Maçın oyuncusu');print('ANA',t[max(0,i-120):i+420].replace('\n',' | ') if i>=0 else 'oy kartı yok')
        await k.go('/mac/356198/',1300);t=await k.t('#view');i=t.find('oyuncusu');print('MAÇ',t[max(0,i-100):i+500].replace('\n',' | '))
asyncio.run(m())
