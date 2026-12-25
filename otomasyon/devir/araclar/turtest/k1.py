from lib import *
async def m():
    async with K('1 ilk gelen',440,956) as k:
        await k.go('/',1800)
        fs=[await k.snap('1a')]
        i=0
        while await k.g.locator('#tur').count() and i<12:
            i+=1
            t=await k.t('#tur .tbx');print(i,'|',t.replace('\n',' / ')[:230])
            r=await k.js("()=>{const s=document.querySelector('#tur .tsp').getBoundingClientRect(),b=document.querySelector('#tur .tbx').getBoundingClientRect();return {sp:[s.left,s.top,s.width,s.height].map(Math.round),bx:[b.left,b.top,b.right,b.bottom].map(Math.round),vh:innerHeight,vw:innerWidth}}");print('   ',r)
            if i in(2,4,5,7,8):fs.append(await k.snap('1t%d'%i))
            b=k.g.locator('#tur [data-tur="ileri"],#tur [data-tur="bitir"]').first
            await b.click();await k.w(700)
        await k.w(1500);print('tur bitti; açık pencere:',await k.js("()=>{const d=document.querySelector('dialog[open]');return d?d.innerText.slice(0,300):null}"))
        fs.append(await k.snap('1y'))
        await k.g.click('[data-ykes]');await k.w(1200);print('keşfet →',k.g.url,await k.g.title());fs.append(await k.snap('1k'))
        await k.go('/',1500);print('ikinci açılış pencere/tur:',await k.g.locator('dialog[open]').count(),await k.g.locator('#tur').count())
        print(fs)
asyncio.run(m())
