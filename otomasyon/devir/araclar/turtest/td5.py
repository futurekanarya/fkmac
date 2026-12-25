from lib import *
async def m():
    J='''()=>{const o=[...document.querySelectorAll('#view *')].filter(e=>{if(!e.offsetParent||e.closest('.scroll,.chips,.tabs,.jump,.ctab,.fmr,.swrap,.hrs,.mbars,.ssx,.ssks,.tkx,.hfc,svg'))return false;const b=e.getBoundingClientRect();return b.width&&(b.right>innerWidth+1||b.left<-1)}).slice(0,3).map(e=>e.className);const c=[...document.querySelectorAll('#view b,#view small,#view span')].filter(e=>e.offsetParent&&!e.children.length&&getComputedStyle(e).overflow!=='visible'&&e.scrollWidth>e.clientWidth+1).slice(0,5).map(e=>e.innerText);return [document.documentElement.scrollWidth-innerWidth,o,c]}'''
    for w,h in [(320,640),(360,740),(430,932),(600,900),(768,1024),(1024,768),(1280,800),(1920,1080)]:
        for t in ([],['U17'],['U19','U17','U16','U15','U14']):
            for d in ('tr','en'):
                async with K('x',w,h,ua=UAA if w<700 else None,mob=w<700,ls={**HZ,'fk_dil':d,'fk_takip_v1':json.dumps({'p':['Toprak Kök'],'t':t,'l':['U17','UYL']})},dsf=1,rm='reduce') as k:
                    import io,contextlib
                    await k.go('/',900);r=await k.js(J);await k.g.click('[data-ssa]');await k.w(150);r2=await k.js(J)
                    if r[0]>0 or r[1] or r2[0]>0 or r2[1] or (r[2] and d=='tr' and len(t)!=1) or k.err:print(w,len(t),d,r,r2[:2],k.err[:2])
                    if d=='tr' and ((w,len(t)) in [(320,1),(768,5),(1024,5)]):await k.snap(f't5_{w}')
asyncio.run(m())
