from lib import *
import base64,subprocess
CAP="(()=>{window.__g=null;const o=HTMLCanvasElement.prototype.toBlob;HTMLCanvasElement.prototype.toBlob=function(...a){window.__g=this.toDataURL('image/jpeg',.9);return o.apply(this,a)};return 1})()"
async def m():
    for d,h in(('tr','2026-12-14'),('tr','2026-11-30'),('en','2026-12-14')):
        async with K(f'görsel {d} {h}',440,956,ls={**HZ,'fk_dil':d},dsf=1) as k:
            await k.go(f'/hafta/{h}/',1200);await k.js(CAP);await k.g.click('.hfb [data-gorsel="h"]');await k.w(2500);x=await k.js("window.__g");open(f'rp/st_{d}_{h}.jpg','wb').write(base64.b64decode(x.split(',')[1]))
    tok=subprocess.run(['python3','paneltok.py','site_td'],capture_output=True,text=True).stdout.strip()
    async with K('panel',440,956,ls={},dsf=1.5) as k:
        await k.go('/panel/',500);await k.js("t=>{try{localStorage.setItem('fk_panel',t)}catch(e){}}",tok);await k.go('/panel/#oylar',300);await k.g.reload();await k.w(1800);t=await k.t('#ana');i=t.find("Haftanın 11'i");print(t[i:i+900].replace('\n',' | '))
        b=k.g.locator('[data-oykim^="h2026"]').first
        if await b.count():await b.click();await k.w(300);await k.js("document.querySelector('.oykim11').closest('.kart').scrollIntoView();scrollBy(0,-70)");await k.g.screenshot(path='rp/pan11.png');print((await k.t('.oykim11')).replace('\n',' | ')[:400])
if __name__=="__main__":asyncio.run(m())
