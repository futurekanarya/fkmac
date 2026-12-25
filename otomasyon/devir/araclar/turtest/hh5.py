from lib import *
T="""(()=>{const w=innerWidth,o=[];document.querySelectorAll('#view *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>w+1||r.left<-1)&&getComputedStyle(e).position!=='absolute')o.push(e.className||e.tagName)});const k=[];document.querySelectorAll('.hfn,.hfgl b,.hfgl small,.kmr b,.hfp small,.big span,.ptn,.motk').forEach(e=>{if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')k.push(e.innerText)});return [document.documentElement.scrollWidth-w,[...new Set(o)].slice(0,8),[...new Set(k)].slice(0,12)]})()"""
C="""(()=>{const o=[];document.querySelectorAll('.hfs').forEach(s=>{const R=[...s.children].map(e=>{const g=document.createRange();g.selectNodeContents(e);return e.tagName==='SPAN'&&!e.classList.contains('img')?g.getBoundingClientRect():e.getBoundingClientRect()});for(let i=1;i<R.length;i++)if(R[i].left<R[i-1].right-1)o.push(s.innerText.replace(/\\n/g,' '))});return [...new Set(o)]})()"""
async def m():
    for d in ('tr','en'):
        for w in (320,360,390,440,768,1280):
            async with K(f'{d} {w}',w,900,ls={**HZ,'fk_dil':d,'fk_yeni':'2026-12-22'},dsf=1.5 if w<700 else 1,mob=w<700,ua=UAI if w<700 else None) as k:
                await k.go('/hafta/2026-12-07/',900);a=await k.js(T);b=await k.js(C);await k.go('/hafta/',1200);print(d,w,'önceki',a,b,'| son',await k.js(T),await k.js(C));k.err=[e for e in k.err if 'ERR_TUNNEL' not in e]
                if d=='tr' and w in(320,390,1280):await k.g.screenshot(path=f'rp/w{w}.png',full_page=True)
asyncio.run(m())
