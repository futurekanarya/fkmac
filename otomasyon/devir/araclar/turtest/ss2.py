from lib import *
async def m():
    async with K('td tel',440,956,ls={**HZ,'fk_takip_v1':json.dumps({'p':['Toprak Kök'],'t':['U17'],'l':['U17']})},dsf=2) as k:
        await k.go('/',1300);await k.g.screenshot(path='rp/td_ana.png')
        await k.js("()=>{const e=document.querySelector('.tkn');e&&e.scrollIntoView({block:'start'});scrollBy(0,-130)}");await k.w(900);await k.g.screenshot(path='rp/td_takim.png')
    async with K('td pc',1440,900,mob=False,ua=None,ls={**HZ,'fk_takip_v1':json.dumps({'p':['Toprak Kök'],'t':['U17','U15'],'l':['U17']})},dsf=1) as k:
        await k.go('/',1300);await k.g.screenshot(path='rp/td_pc.png')
asyncio.run(m())
