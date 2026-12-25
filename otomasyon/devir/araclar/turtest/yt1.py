from lib import *
async def tur(k,ad,dil='tr'):
    await k.go('/',1800);print('pencere:',(await k.t('#panel')).replace('\n',' | ')[:620]);await k.g.screenshot(path=f'rp/yt_{ad}_0.png');await k.g.click('[data-ytur]');await k.w(900)
    for i in range(1,9):
        if not await k.js("!!document.getElementById('tur')"):break
        b=await k.js("(()=>{const t=document.querySelector('#tur .tbx').getBoundingClientRect(),s=document.querySelector('#tur .tsp').getBoundingClientRect();return {t:[t.left,t.top,t.right,t.bottom].map(Math.round),s:[s.left,s.top,s.right,s.bottom].map(Math.round),ort:t.right<=s.left||t.left>=s.right||t.bottom<=s.top||t.top>=s.bottom,h:innerHeight,w:innerWidth,url:location.pathname}})()")
        print(i,(await k.t('#tur .tbx')).replace('\n',' | '),b);await k.g.screenshot(path=f'rp/yt_{ad}_{i}.png')
        s=k.g.locator('#tur [data-tur="ileri"]')
        if await s.count():await s.click();await k.w(900)
        else:await k.g.locator('#tur [data-tur="bitir"]').click();await k.w(500)
    print('sonunda',k.g.url,'tur kapalı',not await k.js("!!document.getElementById('tur')"),'tekrar açılıyor mu',await k.js("localStorage.fk_yeni"))
async def m():
    L={**HZ,'fk_yeni':'2026-12-15'}
    async with K('tur telefon',440,956,ls=L,dsf=1.5) as k:await tur(k,'tr')
    async with K('tur en küçük',360,640,ls={**L,'fk_dil':'en'},dsf=1.5) as k:await tur(k,'en')
    async with K('tur pc',1440,900,ls={**L,'fk_takip_v1':'{"p":[],"t":["U17","U16"],"l":[]}'},dsf=1,mob=False,ua=None) as k:await tur(k,'pc')
if __name__=='__main__':asyncio.run(m())
