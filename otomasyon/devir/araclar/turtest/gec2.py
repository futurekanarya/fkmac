from lib import *
import subprocess
async def m():
    tok=subprocess.run(['python3','paneltok.py','site_td'],capture_output=True,text=True).stdout.strip()
    async with K('panel son',440,956,ls={'fk_panel':tok},dsf=1.5) as k:
        await k.go('/panel/#oylar',1500);await k.g.locator('[data-oykim]').first.click();await k.w(300);await k.js("document.querySelector('.oykim').scrollIntoView();scrollBy(0,-70)");await k.w(200);await k.g.screenshot(path='rp/gec_son.png',clip={'x':0,'y':0,'width':440,'height':520})
    async with K('gizlilik',440,956,ls=HZ,dsf=1) as k:
        await k.g.goto(B+'/gizlilik/');await k.w(400);t=await k.js("document.body.innerText");i=t.find('Kayıtlara');print(t[i:i+230])
asyncio.run(m())
