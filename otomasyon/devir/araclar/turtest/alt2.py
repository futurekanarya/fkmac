from lib import *
L={**HZ,'fk_yeni':'2026-12-22'}
D="(()=>{const on=[...document.querySelectorAll('#alt .on')].map(b=>b.innerText),x=document.getElementById('hfx'),g=x?[...x.querySelectorAll('[data-g]')].filter(e=>e.offsetParent&&e.offsetHeight>5):[];const r=g.length?g[0].getBoundingClientRect().top:null;return {yol:location.pathname,secili:on,filtre:x&&x.dataset.f,ilk:g.length?g[0].innerText.split('\\n')[0].slice(0,30):'',ilkY:r&&Math.round(r),y:Math.round(scrollY),ustCubuk:!!document.querySelector('.hfc')?.offsetParent}})()"
async def m():
    async with K('telefon',440,956,ls=L,dsf=2) as k:
        await k.go('/',1500);print('açılış',await k.js(D));await k.g.screenshot(path='rp/al_1.png')
        for t in('son','fik','ist','tak','all'):
            await k.g.click(f'#alt [data-hf="{t}"]');await k.w(900);print(t,await k.js(D))
            if t in('son','ist'):await k.g.screenshot(path=f'rp/al_{t}.png')
        await k.js("scrollTo(0,2500)");await k.w(300);await k.g.click('#alt [data-hf="son"]');await k.w(900);print('aşağıdayken Sonuçlar',await k.js(D))
        await k.go('/mac/356198/',900);print('maç sayfası',await k.js(D));await k.g.screenshot(path='rp/al_mac.png');await k.g.click('#alt [data-hf="fik"]');await k.w(900);print('maçtan Fikstür',await k.js(D));await k.g.go_back();await k.w(900);print('tarayıcı geri',await k.js(D))
        await k.go('/u17/',900);print('U17',await k.js(D));await k.g.click('#alt [data-hf="all"]');await k.w(800);print('U17den Tümü',await k.js(D))
        await k.go('/oyuncu/toprak-kok/',900);await k.js("scrollTo(0,document.body.scrollHeight)");await k.w(500);b=await k.js("(()=>{const a=document.getElementById('alt').getBoundingClientRect(),f=[...document.querySelectorAll('.foot *')].filter(e=>e.offsetParent&&e.children.length===0&&e.innerText.trim()).pop().getBoundingClientRect();return [Math.round(a.top),Math.round(f.bottom),innerHeight]})()");print('altta: menü üstü, son yazının altı',b);await k.g.screenshot(path='rp/al_foot.png')
        await k.js("document.querySelector('[data-kar]').click()");await k.w(700);print('karşılaştırma çubuğu',await k.js("(()=>{const a=document.getElementById('kbar').getBoundingClientRect(),b=document.getElementById('alt').getBoundingClientRect();return [Math.round(a.top),Math.round(a.bottom),Math.round(b.top)]})()"));await k.g.screenshot(path='rp/al_kbar.png')
        await k.go('/',900);await k.g.click('#q');await k.w(300);print('arama açıkken menü',await k.js("getComputedStyle(document.getElementById('alt')).display"));await k.js("document.activeElement.blur()")
    for d in('tr','en'):
        for w in(320,360,390,760,768,1280):
            async with K(f'{d} {w}',w,800,ls={**L,'fk_dil':d},dsf=1,mob=w<700,ua=UAI if w<700 else None) as k:
                await k.go('/',700);print(d,w,await k.js("(()=>{const a=document.getElementById('alt'),g=getComputedStyle(a).display!=='none';return ['menü',g,'üst çubuk',!!document.querySelector('.hfc').offsetParent,'taşan',[...a.querySelectorAll('span')].filter(s=>s.scrollWidth>s.parentElement.clientWidth+1).map(s=>s.innerText),'yatay',document.documentElement.scrollWidth-innerWidth]})()"))
asyncio.run(m())
