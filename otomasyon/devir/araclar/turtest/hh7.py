from lib import *
import base64
from hh6 import CAP
async def m():
    async with K('görsel',440,956,ls=HZ,dsf=1) as k:
        await k.go('/hafta/2026-11-30/',1200);await k.js(CAP);await k.g.click('.hfb [data-gorsel="h"]');await k.w(2500);x=await k.js("window.__g");open('rp/st2.jpg','wb').write(base64.b64decode(x.split(',')[1]))
        await k.go('/',1500);await k.g.screenshot(path='rp/ana440.png',full_page=True)
    async with K('pc',1440,900,ls=HZ,dsf=1,mob=False,ua=None) as k:
        await k.go('/',1500);await k.g.screenshot(path='rp/ana1440.png',full_page=True);await k.go('/mac/356198/',1200);await k.g.screenshot(path='rp/mac1440.png',full_page=True)
if __name__=='__main__':asyncio.run(m())
