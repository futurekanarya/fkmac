# yalnızca görünüm denemesi (yayında değil): filtre çubuğu altta
from lib import *
IK={'all':'<path d="M4 11.2 12 4.5l8 6.7V19a1.5 1.5 0 0 1-1.5 1.5H15V15H9v5.5H5.5A1.5 1.5 0 0 1 4 19z"/>','tak':'<path d="m12 4 2.5 5.1 5.6.8-4 4 .9 5.6L12 16.9l-5 2.6.9-5.6-4-4 5.6-.8z"/>','son':'<circle cx="12" cy="12" r="8"/><path d="m8.6 12.2 2.3 2.3 4.5-4.8"/>','fik':'<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>','ist':'<path d="M5 20v-7M12 20V5M19 20v-10"/>'}
AD={'all':'Tümü','tak':'Takip','son':'Sonuçlar','fik':'Fikstür','ist':'İstatistik'}
CSS_O="""
.hfc{display:none!important}.abar{position:fixed;left:12px;right:12px;bottom:30px;z-index:70;display:grid;border:1px solid rgba(255,255,255,.16);background:rgba(10,19,78,.82);-webkit-backdrop-filter:blur(20px) saturate(1.3);backdrop-filter:blur(20px) saturate(1.3);box-shadow:0 10px 34px rgba(2,4,32,.6)}
.abar button{border:0;background:none;color:rgba(255,255,255,.72);font-family:Inter,sans-serif;cursor:pointer}
.abar+i+b{position:fixed;left:0;right:0;bottom:0;height:130px;z-index:69;pointer-events:none;background:linear-gradient(rgba(4,9,43,0),rgba(4,9,43,.92) 62%)}
.eve{position:fixed;left:50%;bottom:8px;width:148px;height:5px;margin-left:-74px;border-radius:3px;background:#fff;z-index:99}
"""
A=CSS_O+".abar{grid-template-columns:auto auto auto auto auto;border-radius:18px;padding:6px;gap:2px}.abar svg{display:none}.abar button{font-size:13px;font-weight:700;padding:11px 0;border-radius:13px}.abar button.on{background:var(--yel);color:#0b0a19}"
B_=CSS_O+".abar{grid-template-columns:repeat(5,1fr);border-radius:26px;padding:7px 6px}.abar svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.abar button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:7px 0 6px;border-radius:19px;font-size:11.5px;font-weight:600}.abar button.on{color:var(--yel);background:rgba(253,185,30,.13)}"
async def kur(k,css):
    h='<nav class="abar">'+''.join(f'<button class="{"on" if i=="all" else ""}"><svg viewBox="0 0 24 24">{IK[i]}</svg>{AD[i]}</button>' for i in IK)+'</nav><i class="eve"></i><b></b>'
    await k.js("([c,h])=>{const s=document.createElement('style');s.textContent=c;document.head.append(s);document.body.insertAdjacentHTML('beforeend',h)}",[css,h])
async def m():
    for ad,css in(('a',A),('b',B_)):
        async with K('alt '+ad,440,956,ls={**HZ,'fk_yeni':'2026-12-22'},dsf=2) as k:
            await k.go('/',1500);await kur(k,css);await k.w(400);await k.g.screenshot(path=f'/home/claude/turtest/rp/Alt cubuk {ad.upper()}.png');print(ad,await k.js("[...document.querySelectorAll('.abar button')].map(b=>[b.innerText,Math.round(b.getBoundingClientRect().width),b.scrollWidth>b.clientWidth+1])"))
            await k.js("scrollTo(0,900)");await k.w(400);await k.g.screenshot(path=f'rp/alt_{ad}2.png')
asyncio.run(m())
