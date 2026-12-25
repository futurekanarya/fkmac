# kullanim: shot.py cikti.jpg yol [w] [h] [lang] [full] [scrollY] [eval]
import sys,asyncio
from playwright.async_api import async_playwright
a=sys.argv[1:]
import argparse
ap=argparse.ArgumentParser();ap.add_argument('out');ap.add_argument('url');ap.add_argument('--w',type=int,default=390);ap.add_argument('--h',type=int,default=844);ap.add_argument('--l',default='tr');ap.add_argument('--full',action='store_true');ap.add_argument('--y',type=int,default=0);ap.add_argument('--js',default='');ap.add_argument('--s',type=float,default=1.5);ap.add_argument('--tz',default='Europe/Istanbul');ap.add_argument('--wait',type=int,default=700);ap.add_argument('--sel',default='')
o=ap.parse_args()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':o.w,'height':o.h},device_scale_factor=o.s,timezone_id=o.tz,locale='tr-TR',reduced_motion='reduce')
        await c.add_init_script("try{localStorage.setItem('fk_tur','1');localStorage.setItem('fk_yeni','2026-12-15');localStorage.setItem('fk_dil','%s');localStorage.setItem('fk_dilsor','1')}catch(e){}"%o.l)
        g=await c.new_page();g.on('pageerror',lambda e:print('ERR',e))
        import os;await g.goto("http://127.0.0.1:"+os.environ.get("PORT","8810")+o.url);await g.wait_for_timeout(o.wait)
        if o.js: print(await g.evaluate(o.js));await g.wait_for_timeout(600)
        if o.y: await g.evaluate(f'scrollTo(0,{o.y})');await g.wait_for_timeout(400)
        if o.sel: await g.locator(o.sel).first.screenshot(path=o.out,type='jpeg',quality=75)
        else: await g.screenshot(path=o.out,type='jpeg',quality=75,full_page=o.full)
        await b.close()
asyncio.run(m())
