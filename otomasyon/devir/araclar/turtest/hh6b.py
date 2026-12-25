from lib import *
import base64,subprocess
CAP="(()=>{window.__g=null;const o=HTMLCanvasElement.prototype.toBlob;HTMLCanvasElement.prototype.toBlob=function(...a){window.__g=this.toDataURL('image/jpeg',.9);return o.apply(this,a)};return 1})()"
async def m():
    tok=subprocess.run(['python3','paneltok.py','site_td'],capture_output=True,text=True).stdout.strip()
    async with K('panel',440,956,ls={},dsf=1.5) as k:
        await k.go('/sss/',500);await k.js("t=>{try{localStorage.setItem('fk_panel',t)}catch(e){}}",tok);await k.go('/panel/#oylar',1800);t=await k.t('#ana');i=t.find("Haftanın 11'i");print(t[i:i+900].replace('\n',' | '))
        b=k.g.locator('[data-oykim^="h2026"]').first
        if await b.count():await b.click();await k.w(300);await k.js("document.querySelector('.oykim11').closest('.kart').scrollIntoView();scrollBy(0,-70)");await k.g.screenshot(path='rp/pan11.png');print((await k.t('.oykim11')).replace('\n',' | ')[:400])
asyncio.run(m())
