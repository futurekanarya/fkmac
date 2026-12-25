from lib import *
async def m():
    f=[]
    for ad,blk in [('data.js gelmezse','**/data.js*'),('app.js gelmezse','**/app.js*'),('uyl.js gelmezse','**/uyl.js*'),('kariyer.js gelmezse','**/kariyer.js*'),('api/canli 500','**/api/canli')]:
        async with K('12 '+ad,390,844,ls=HZ,dsf=1) as k:
            async def h(r):
                if 'canli' in blk and 'api' in blk:await r.fulfill(status=500,body='x')
                else:await r.abort()
            await k.g.route(blk,h);await k.go('/',7200)
            print(ad,'→ içerik',await k.js("()=>document.getElementById('view').children.length"),'| hata kutusu:',await k.js("()=>{const d=[...document.querySelectorAll('body>div')].find(d=>/yüklenemedi/.test(d.textContent));return d?d.textContent.replace(/\\n/g,' | ').slice(0,260):null}"));n='12_'+str(len(f));f.append(await k.snap(n))
    async with K('12 çevrimdışı',390,844,ls=HZ,dsf=1) as k:
        await k.go('/',900);await k.c.set_offline(True)
        await k.g.click('.cat[data-c="U16"]');await k.w(500);print('çevrimdışı gezinme',k.g.url,await k.js("()=>document.getElementById('view').children.length"))
        await k.g.locator('[data-m]').first.click();await k.w(600);print('maç',k.g.url,(await k.t('#view'))[:80].replace('\n',' '))
        await k.g.locator('[data-rep]').first.click();await k.w(300);await k.g.fill('#rpNote','deneme');await k.g.click('#rpSend');await k.w(900);print('form çevrimdışı:',(await k.t('#rpMsg')));f.append(await k.snap('12_f'))
        try:
            await k.g.goto(B+'/',timeout=5000)
        except Exception as e:print('yenileyince: tarayıcının çevrimdışı sayfası (',str(e)[:60],')')
    async with K('12 JS kapalı',390,844,ls=None,dsf=1,java_script_enabled=False) as k:
        await k.go('/',500);print('JS kapalı:',(await k.t('noscript'))[:120]);f.append(await k.snap('12_j'))
    print(f)
asyncio.run(m())
