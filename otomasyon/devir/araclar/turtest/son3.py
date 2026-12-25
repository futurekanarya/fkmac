from lib import *
async def m():
    async with K('ara',390,844,ls=HZ,dsf=1) as k:
        await k.go('/',900)
        print(await k.js("()=>[document.querySelectorAll('#q').length,document.querySelectorAll('#rs').length,[...document.querySelectorAll('.search')].map(e=>e.outerHTML.slice(0,300))]"))
        for q in ['U17','fenerbahçe','kasımpaşa','kasımpaşa u14','kök toprak','toprak','TOPRAK KOK','akıncı']:
            await k.g.click('#q');await k.g.fill('#q',q);await k.w(300)
            print(repr(q),'→',await k.js("()=>{const r=document.getElementById('res');return [r.hidden,r.innerText.replace(/\\n+/g,' | ').slice(0,150),document.getElementById('q').value]}"))
asyncio.run(m())
