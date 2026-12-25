from lib import *
async def m():
    async with K('11 yavaş telefon',360,640,ua=UAA,ls=HZ,dsf=2) as k:
        c=await k.c.new_cdp_session(k.g);await c.send('Network.enable')
        await c.send('Network.emulateNetworkConditions',{'offline':False,'latency':300,'downloadThroughput':750*1024/8*1.0,'uploadThroughput':250*1024/8})
        await c.send('Emulation.setCPUThrottlingRate',{'rate':4})
        rq=[];k.g.on('requestfinished',lambda r:rq.append(r))
        import time;t=time.time()
        await k.g.goto(B+'/',wait_until='commit');sh=[]
        for i,ms in enumerate([600,1500,3000,6000,9000,14000]):
            while (time.time()-t)*1000<ms:await k.w(50)
            s=await k.js("()=>{const v=document.getElementById('view');return [document.querySelector('.brand')?1:0,v?v.children.length:-1,document.body?document.body.innerText.length:0]}");sh.append(await k.snap(f'11_{i}'));print(ms,'ms',s)
        p=await k.js("()=>{const n=performance.getEntriesByType('navigation')[0],f=performance.getEntriesByName('first-contentful-paint')[0];return {ttfb:Math.round(n.responseStart),dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),fcp:f&&Math.round(f.startTime)}}");print(p,'istek',len(rq))
        b=0
        for r in rq:
            try:s=await r.sizes();b+=s['responseBodySize']
            except Exception:pass
        print('indirilen',round(b/1024),'KB')
asyncio.run(m())
