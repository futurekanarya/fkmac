from lib import *
async def m():
    async with K('küçük',360,640,ls={**HZ,'fk_yeni':'2026-12-15'},dsf=1) as k:
        await k.go('/',1800);await k.g.click('[data-ytur]');await k.w(800)
        for i in range(6):
            print('adım',i+1,await k.js("document.querySelector('#tur h3').innerText"))
            for j in range(5):
                print('  ',await k.js("(()=>{const b=document.querySelector('#tur .tbx').getBoundingClientRect(),e=document.querySelector('#tur .tsp').getBoundingClientRect();return [Math.round(scrollY),document.documentElement.scrollHeight,'kutu',Math.round(b.top),Math.round(b.bottom),'öğe',Math.round(e.top),Math.round(e.bottom)]})()"));await k.w(260)
            await k.g.screenshot(path=f'rp/yk_{i+1}.png')
            await k.js("document.querySelector('#tur [data-tur=\"ileri\"]').click()");await k.w(700)
asyncio.run(m())
