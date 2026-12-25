from lib import *
async def m():
    # 9) 68 yaşında dede: iPad dikey + telefonda büyük yazı
    async with K('9 iPad',820,1180,ls=HZ,dsf=1) as k:
        await k.go('/',800);f=[await k.snap('9a')];await k.go('/u15/',800);f.append(await k.snap('9b'));await k.go('/mac/356201/',800);f.append(await k.snap('9c'))
        print('taşma',await k.js('document.documentElement.scrollWidth-innerWidth'))
    async with K('9 büyük yazı',390,844,ls=HZ,dsf=1) as k:
        for i,u in enumerate(['/','/u15/','/mac/356201/','/oyuncu/toprak-kok/']):
            await k.go(u,700);await k.g.add_style_tag(content='html{-webkit-text-size-adjust:140%!important;text-size-adjust:140%!important}');await k.w(500)
            print(u,'taşma',await k.js('document.documentElement.scrollWidth-innerWidth'));f.append(await k.snap(f'9z{i}'))
    # 10) klavye
    async with K('10 klavye',1280,800,ua=None,mob=False,ls=HZ,dsf=1) as k:
        await k.go('/',800);out=[]
        for i in range(34):
            await k.g.keyboard.press('Tab');out.append(await k.js("()=>{const e=document.activeElement,s=getComputedStyle(e);const r=e.getBoundingClientRect();return (e.innerText||e.getAttribute('aria-label')||e.placeholder||e.id||e.tagName).replace(/\\s+/g,' ').slice(0,28)+(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0||s.boxShadow!=='none'?'':' ⚠ODAKYOK')+(r.width?'':' ⚠GÖRÜNMEZ')}"))
        print(' → '.join(out))
        await k.js("scrollTo(0,0)");await k.g.focus('#q');await k.g.keyboard.type('toprak');await k.w(300);await k.g.keyboard.press('ArrowDown');await k.w(100);print('ok tuşu sonrası odak:',await k.js('document.activeElement.id||document.activeElement.innerText'));await k.g.keyboard.press('Enter');await k.w(600);print('Enter sonrası:',k.g.url)
        await k.g.keyboard.press('Tab');print('Tab →',await k.js('(document.activeElement.innerText||"").replace(/\\n/g," ")'));await k.g.keyboard.press('Enter');await k.w(700);print('Enter →',k.g.url)
        # pencere odağı
        await k.go('/u17/',700);await k.g.focus('[data-cal]');await k.g.keyboard.press('Enter');await k.w(400);print('pencerede odak',await k.js('document.activeElement.className+" "+document.activeElement.innerText'))
        L=[]
        for i in range(7):await k.g.keyboard.press('Tab');L.append(await k.js("()=>{const e=document.activeElement;return (document.querySelector('dialog').contains(e)?'':'DIŞARI ')+(e.innerText||e.tagName).slice(0,16).replace(/\\n/g,' ')}"))
        print(L);await k.g.keyboard.press('Escape');await k.w(300);print('kapanınca odak geri',await k.js('document.activeElement.outerHTML.slice(0,60)'))
        # Esc aramayı kapatıyor mu
        await k.g.focus('#q');await k.g.keyboard.type('sal');await k.w(200);await k.g.keyboard.press('Escape');await k.w(150);print('Esc aramayı kapattı mı',await k.js("document.getElementById('res').hidden+' '+document.getElementById('q').value"))
asyncio.run(m())
