import asyncio,re,json,sys,time
from playwright.async_api import async_playwright
import os;B='http://127.0.0.1:'+os.environ.get('PORT','8810')
LANG=sys.argv[1]; W=int(sys.argv[2]); OUT=sys.argv[3]
locs=[u.replace('https://fkmac.com','') for u in re.findall(r'<loc>([^<]+)</loc>',open(os.environ.get('SM','site/pub/sitemap.xml')).read())]
JS='''()=>{const r={};const de=document.documentElement;r.ov=de.scrollWidth-innerWidth;r.title=document.title;r.h1=[...document.querySelectorAll('h1')].filter(e=>e.offsetParent).map(e=>e.textContent.trim());
r.img=[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.offsetParent).map(i=>i.src);
const t=document.body.innerText;r.bad=(t.match(/undefined|NaN|\\[object|Infinity|\\bnull\\b/g)||[]);
const ids={};document.querySelectorAll('[id]').forEach(e=>ids[e.id]=(ids[e.id]||0)+1);r.dup=Object.entries(ids).filter(x=>x[1]>1).map(x=>x[0]);
r.noname=[...document.querySelectorAll('button,a,input,select,textarea')].filter(e=>e.offsetParent&&!(e.innerText||'').trim()&&!e.getAttribute('aria-label')&&!e.title&&!e.placeholder&&!(e.labels&&e.labels.length)&&!e.querySelector('img[alt]:not([alt=""])')).map(e=>e.outerHTML.slice(0,120));
r.out=[...document.querySelectorAll('#view *')].filter(e=>{if(!e.offsetParent||e.closest('.scroll,.chips,.tabs,.jump,.ctab,.fmr,.swrap,.hrs,.mbars,svg'))return false;const b=e.getBoundingClientRect();return b.width&&(b.right>innerWidth+1||b.left<-1)}).slice(0,4).map(e=>e.className+'|'+(e.innerText||'').slice(0,40));
r.len=t.length;r.view=document.getElementById('view')?document.getElementById('view').children.length:0;r.hata=[...document.querySelectorAll('body>div')].some(d=>/Sayfa yüklenemedi/.test(d.textContent));r.text=t;return r}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        res={};q=asyncio.Queue()
        for l in locs:q.put_nowait(l)
        async def w():
            c=await b.new_context(viewport={'width':W,'height':844 if W<800 else 900},device_scale_factor=1,is_mobile=W<800,has_touch=W<800,timezone_id='Europe/Istanbul',locale='tr-TR',reduced_motion='reduce')
            await c.add_init_script("try{localStorage.setItem('fk_tur','1');localStorage.setItem('fk_yeni','2026-12-15');localStorage.setItem('fk_dil','%s');localStorage.setItem('fk_dilsor','1')}catch(e){}"%LANG)
            pg=await c.new_page();errs=[]
            pg.on('pageerror',lambda e:errs.append('JS '+str(e)[:200]))
            pg.on('console',lambda m:errs.append('CON '+m.text[:200]) if m.type=='error' else None)
            pg.on('response',lambda r:errs.append(f'{r.status} {r.url}') if r.status>=400 else None)
            while not q.empty():
                l=q.get_nowait();errs.clear()
                try:
                    r=await pg.goto(B+l,wait_until='load',timeout=30000)
                    await pg.wait_for_function("()=>document.getElementById('view')&&document.getElementById('view').children.length>0",timeout=8000)
                    await pg.wait_for_timeout(120)
                    d=await pg.evaluate(JS);d['st']=r.status;d['err']=list(errs)
                except Exception as e:d={'ex':str(e)[:200],'err':list(errs)}
                res[l]=d
            await c.close()
        t=time.time();await asyncio.gather(*[w() for _ in range(3)])
        json.dump(res,open(OUT,'w'),ensure_ascii=False);print(len(res),'sayfa',round(time.time()-t),'sn')
        def show(k,f):
            L=[(l,f(d)) for l,d in res.items() if f(d)]
            print('##',k,len(L));[print('  ',l,str(v)[:260]) for l,v in L[:12]]
        show('exception',lambda d:d.get('ex'));show('hata',lambda d:d.get('err'));show('tasma',lambda d:d.get('ov',0)>0 and d['ov']);show('disari',lambda d:d.get('out'))
        show('kirik resim',lambda d:d.get('img'));show('undefined/NaN',lambda d:d.get('bad'));show('cift id',lambda d:d.get('dup'));show('isimsiz dugme',lambda d:d.get('noname'));show('h1 sayisi !=1',lambda d:d.get('h1') is not None and len(d['h1'])!=1 and d['h1'] or (d.get('h1')==[] and 'YOK'));show('durum',lambda d:d.get('st',200)!=200 and d['st'])
        await b.close()
asyncio.run(main())
