from lib import *
async def m():
    for w,h in [(360,740),(375,667),(390,844),(402,874),(430,932),(440,956)]:
        async with K(f'uyl {w}',w,h,ls=HZ,dsf=1) as k:
            r=[]
            for u in ('uyl1','uyl3'):
                await k.go(f'/mac/{u}/',500)
                r.append(await k.js("()=>[...document.querySelectorAll('.txsl *')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&(b.left<-1||b.right>innerWidth+1)}).map(e=>e.innerText.replace(/\\n/g,' ')+' @'+Math.round(e.getBoundingClientRect().left)).slice(0,3)"))
            await k.go('/',500)
            b=await k.js("()=>{const s=document.querySelector('#s-bugun');return s?[s.innerText.replace(/\\n+/g,' | ').slice(0,200),[...s.querySelectorAll('.tdn')].map(e=>getComputedStyle(e).fontSize)]:null}")
            print(w,'uyl1',r[0],'uyl3',r[1],'bugün kartı',b)
    async with K('ara',390,844,ls=HZ,dsf=1) as k:
        await k.go('/',600)
        for q in ['U17','u17','fenerbahçe','kasımpaşa','kasımpaşa u14','kök toprak','toprak','TOPRAK KOK','yigit']:
            i=await k.g.query_selector('.search input, input[type=search]');await i.fill('');await i.type(q,delay=10);await k.w(250)
            print(repr(q),'→',(await k.js("()=>{const r=document.querySelector('#rs')||document.querySelector('.search [role=listbox]')||document.querySelector('.search ul,.search .rs');return r&&!r.hidden?r.innerText.replace(/\\n+/g,' | ').slice(0,140):'(liste yok)'}")))
asyncio.run(m())
