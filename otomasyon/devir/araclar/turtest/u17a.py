from lib import *
async def m():
    async with K('U17 maç',440,956,ls=HZ,dsf=1.5) as k:
        await k.go('/mac/356198/',1200);t=await k.t('#view');i=t.find('Maç olayları');i=i if i>=0 else t.find('MAÇ OLAYLARI');print(t[max(0,i-60):i+900].replace('\n',' | '));await k.g.screenshot(path='rp/u17.png',full_page=True)
        for n in('sefa-cetinkaya','bartu-gacemer','onur-akova','yagiz-ege-salci','nazim-demir-akinci'):
            await k.go(f'/oyuncu/{n}/',700);t=await k.t('#view');i=t.find('Son maçlar');print(n,'→',t[i:i+170].replace('\n',' | '))
asyncio.run(m())
