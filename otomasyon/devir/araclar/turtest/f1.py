from lib import *
async def m():
    for w,h in [(320,640),(375,667),(440,956),(1280,800)]:
        for d in ('tr','en'):
            async with K(f'f1 {w} {d}',w,h,mob=w<700,ua=UAI if w<700 else None,ls={**HZ,'fk_dil':d},dsf=2 if w<700 else 1) as k:
                await k.go('/u17/',700);await k.g.click('#tabs [data-t="maclar"]');await k.w(500)
                r=await k.js("()=>[...document.querySelectorAll('.ert')].map(e=>{const s=getComputedStyle(e),b=e.getBoundingClientRect(),c=e.closest('.mrow').getBoundingClientRect();return [e.innerText.replace(/\\n/g,'/'),s.color,Math.round(b.width),Math.round(b.height),b.left>=c.left-1&&b.right<=c.right+1]}).slice(0,2)")
                nn=(await k.js("()=>1"));await k.g.screenshot(path=f'rp/f1_{w}_{d}.png')
                await k.go('/mac/356198/',500);up=await k.js("()=>{const e=document.querySelector('.upn');return [e.innerText,getComputedStyle(e).color]}")
                await k.go('/u17/',500);n2=await k.t('.nn')
                await k.go('/mac/359253/',500);await k.g.click('[data-yol]');await k.w(400);L=await k.js("()=>[...document.querySelectorAll('.yolo')].map(a=>decodeURIComponent(a.href))")
                print(w,d,r,up,n2,L if w==440 else len(L), 'yatay taşma',await k.js("()=>document.documentElement.scrollWidth-innerWidth"))
                if w==440:await k.g.screenshot(path=f'rp/f1_yol_{d}.png')
asyncio.run(m())
