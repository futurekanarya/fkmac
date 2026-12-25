# butun kategori x sekme ekran goruntusu + kontrol
import asyncio,sys,json
from playwright.async_api import async_playwright
B='http://127.0.0.1:%s'%(sys.argv[4] if len(sys.argv)>4 else '8810');L=sys.argv[1];W=int(sys.argv[2]);D=sys.argv[3]
import os;os.makedirs(D,exist_ok=True)
JS='''()=>{const r={};const de=document.documentElement;r.ov=de.scrollWidth-innerWidth;const t=document.body.innerText;r.bad=t.match(/undefined|NaN|\\[object|Infinity/g)||[];
r.out=[...document.querySelectorAll('#view *')].filter(e=>{if(!e.offsetParent||e.closest('.scroll,.chips,.tabs,.jump,.ctab,.fmr,.swrap,.hrs,.mbars,svg'))return false;const b=e.getBoundingClientRect();return b.width&&(b.right>innerWidth+1||b.left<-1)}).slice(0,4).map(e=>e.className+'|'+(e.innerText||'').slice(0,40));
r.clip=[...document.querySelectorAll('#view *')].filter(e=>{if(!e.offsetParent||e.children.length)return false;const s=getComputedStyle(e);return s.overflow!=='visible'&&e.scrollWidth>e.clientWidth+1&&(e.innerText||'').trim()}).slice(0,8).map(e=>(e.className||e.tagName)+'|'+(e.innerText||'').slice(0,40));
r.small=[...document.querySelectorAll('button,a')].filter(e=>e.offsetParent).filter(e=>{const b=e.getBoundingClientRect();return b.width&&(b.height<24||b.width<24)}).map(e=>(e.className||e.tagName)+'|'+(e.innerText||e.getAttribute('aria-label')||'').slice(0,25)+'|'+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height));
r.h=de.scrollHeight;r.text=t;return r}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':W,'height':844 if W<800 else 900},device_scale_factor=1,is_mobile=W<800,has_touch=W<800,timezone_id='Europe/Istanbul',locale='tr-TR',reduced_motion='reduce')
        await c.add_init_script("try{localStorage.setItem('fk_tur','1');localStorage.setItem('fk_yeni','2026-12-15');localStorage.setItem('fk_dil','%s');localStorage.setItem('fk_dilsor','1')}catch(e){}"%L)
        g=await c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));R={}
        for cat in ['ALL','U19','U17','U16','U15','U14']:
            await g.goto(B+('/' if cat=='ALL' else '/'+cat.lower()+'/'));await g.wait_for_timeout(500)
            for t in ['genel','puan','maclar','kadro','oyuncu','takim']:
                x=g.locator(f'#tabs [data-t="{t}"]')
                if not await x.count():
                    continue
                await x.click();await g.wait_for_timeout(350)
                # tembel resimler icin kaydir
                h=await g.evaluate('document.documentElement.scrollHeight')
                for y in range(0,h,700):
                    await g.evaluate(f'scrollTo(0,{y})');await g.wait_for_timeout(25)
                await g.evaluate('scrollTo(0,0)');await g.wait_for_timeout(120)
                r=await g.evaluate(JS);R[cat+'-'+t]=r
                await g.screenshot(path=f'{D}/{cat}-{t}.jpg',type='jpeg',quality=60,full_page=True)
                print(cat,t,'h',r['h'],'ov',r['ov'],'out',r['out'],'bad',r['bad'],'clip',r['clip'][:5],'small',len(r['small']))
        print('ERR',er);json.dump(R,open(D+'/r.json','w'),ensure_ascii=False)
        await b.close()
asyncio.run(main())
