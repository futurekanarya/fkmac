import asyncio,os,sys,json
from playwright.async_api import async_playwright
PORT=os.environ.get('PORT','8810');B='http://127.0.0.1:'+PORT
UAI='Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
UAA='Mozilla/5.0 (Linux; Android 16; Pixel 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36'
class K:
    def __init__(s,ad,w=390,h=844,ua=UAI,mob=True,tz='Europe/Istanbul',loc='tr-TR',ls=None,dsf=1.5,rm='no-preference',perm=None,**kw):
        s.ad=ad;s.a=dict(viewport={'width':w,'height':h},device_scale_factor=dsf,is_mobile=mob,has_touch=mob,timezone_id=tz,locale=loc,reduced_motion=rm,**kw)
        if ua:s.a['user_agent']=ua
        if perm:s.a['permissions']=perm
        s.ls=ls;s.err=[];s.n=0
    async def __aenter__(s):
        s.p=await async_playwright().start();s.b=await s.p.chromium.launch();s.c=await s.b.new_context(**s.a)
        if s.ls is not None:
            await s.c.add_init_script("try{if(!sessionStorage.__k){sessionStorage.__k=1;const o=%s;for(const k in o)localStorage.setItem(k,o[k])}}catch(e){}"%json.dumps(s.ls))
        s.g=await s.c.new_page();s.bag(s.g);return s
    def bag(s,g):
        g.on('pageerror',lambda e:s.err.append('JS '+str(e)[:200]))
        g.on('console',lambda m:s.err.append('CON '+m.text[:160]) if m.type=='error' and 'yigit-pandir' not in m.text and '404 (Not Found)' not in m.text else None)
        g.on('response',lambda r:s.err.append(f'{r.status} {r.url}') if r.status>=400 and 'yigit-pandir' not in r.url else None)
    async def __aexit__(s,*a):
        print(f'[{s.ad}] hatalar:',s.err or 'yok');await s.b.close();await s.p.stop()
    async def go(s,u,w=600):await s.g.goto(B+u);await s.g.wait_for_timeout(w)
    async def snap(s,n,full=False,sel=None):
        f=f'p/{n}.jpg'
        if sel:await s.g.locator(sel).first.screenshot(path=f,type='jpeg',quality=70)
        else:await s.g.screenshot(path=f,type='jpeg',quality=70,full_page=full)
        return f
    async def t(s,sel):return (await s.g.locator(sel).first.inner_text()).strip()
    async def w(s,ms=400):await s.g.wait_for_timeout(ms)
    async def js(s,x,*a):return await s.g.evaluate(x,*a)
HZ={'fk_tur':'1','fk_yeni':'2026-12-22','fk_dil':'tr','fk_dilsor':'1'}
