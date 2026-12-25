from lib import *
async def kirp(k,sel,ad,pad=8,mxh=None):
    b=await k.js("([s])=>{const e=typeof s==='string'?document.querySelector(s):s;if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}",[sel])
    if not b:print('yok',sel);return
    await k.w(400);b=await k.js("([s])=>{const r=document.querySelector(s).getBoundingClientRect();return [r.x,r.y,r.width,r.height]}",[sel])
    W=k.g.viewport_size['width'];H=k.g.viewport_size['height']
    x=max(0,b[0]-pad);y=max(0,b[1]-pad);w=min(W-x,b[2]+2*pad);h=min(H-y,(mxh or b[3])+2*pad)
    await k.g.screenshot(path=f'rp/{ad}.png',clip={'x':x,'y':y,'width':w,'height':h});print(ad,[round(v) for v in (x,y,w,h)])
async def m():
    async with K('ss440',440,956,ls=HZ,dsf=2) as k:
        await k.go('/',1200);await kirp(k,'#s-bugun','bugun')
        await k.go('/u17/',900)
        await k.g.screenshot(path='rp/u17.png')
        await k.go('/mac/uyl1/',900)
        await kirp(k,'.txsl','uyl_satir',60)
        await k.g.screenshot(path='rp/uyl1.png')
    async with K('ss1440',1440,900,mob=False,ua=None,ls=HZ,dsf=1) as k:
        await k.go('/mac/356201/',1200);await k.g.screenshot(path='rp/mac_pc.png')
asyncio.run(m())
