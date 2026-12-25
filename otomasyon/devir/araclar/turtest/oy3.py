from lib import *
async def m():
    for w,h,d in [(320,640,'tr'),(440,956,'tr'),(1280,900,'en')]:
        async with K(f'oy3 {w}',w,h,mob=w<700,ua=UAI if w<700 else None,ls={**HZ,'fk_dil':d},dsf=1) as k:
            for mid in ('356201','320413'):
                await k.go(f'/mac/{mid}/',1300);print(w,mid,await k.js("(()=>{const s=document.getElementById('motm');if(!s)return 'yok';const b=s.getBoundingClientRect(),p=s.parentElement.previousElementSibling.getBoundingClientRect(),n=s.nextElementSibling.getBoundingClientRect();return [Math.round(b.top-p.bottom),Math.round(n.top-b.bottom),document.documentElement.scrollWidth-innerWidth,[...s.querySelectorAll('.motc>b,.motz b')].filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>x.innerText)]})()"))
            if w==1280:await k.g.screenshot(path='rp/oy_pc.png')
asyncio.run(m())
