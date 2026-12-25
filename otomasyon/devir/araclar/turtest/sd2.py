from lib import *
P="(()=>{const h=q=>document.querySelector(q)?.offsetHeight||0;return ['sol',h('.hfsol'),'sağ',h('.hfsag'),'sırada',document.querySelector('.o5')?.parentElement.className]})()"
async def m():
    L={**HZ,'fk_yeni':'2026-12-22'}
    async with K('1280',1280,900,ls=L,dsf=1,mob=False,ua=None) as k:
        await k.go('/hafta/',1600);print('11 kurulmadan',await k.js(P));await k.g.screenshot(path='rp/sd1280.png',full_page=True)
        await k.go('/hafta/2026-12-07/',1000);print('eski hafta',await k.js(P))
    async with K('1280 kurulmuş',1280,900,ls={**L,'fk_h11':json.dumps({'h':'2026-12-14','v':{'KL':['Kuzey Sapaz'],'DF':['Doruk Özsaraç'],'OS':[],'FV':[]}})},dsf=1,mob=False,ua=None) as k:
        await k.go('/hafta/',1600);print('11 kurulunca',await k.js(P))
    async with K('440',440,956,ls=L,dsf=1.5) as k:
        await k.go('/hafta/',1400);print('telefonda sıra:',await k.js("[...document.querySelectorAll('#view .card h2')].map(e=>[Math.round(e.getBoundingClientRect().top+scrollY),e.childNodes[0].textContent.trim()]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])"))
asyncio.run(m())
