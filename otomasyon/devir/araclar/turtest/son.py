from lib import *
async def m():
    async with K('doğrulama 440',440,956,ls=HZ,dsf=1) as k:
        await k.go('/mac/356201/',800);await k.g.focus('.skip');await k.g.keyboard.press('Enter');await k.w(1200);print('İçeriğe geç → gittiği adres:',k.g.url)
        W='''s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent).filter(e=>{const r=document.createRange();r.selectNodeContents(e);const y=new Set([...r.getClientRects()].filter(q=>q.width>2).map(q=>Math.round(q.top/6)));return y.size>1}).map(e=>e.innerText.replace(/\\n/g,' '))'''
        for c in ['u19','u17','u16','u15','u14']:
            await k.go(f'/{c}/',500);await k.g.click('#tabs [data-t="kadro"]');await k.w(300);L=await k.js(W,'.kad td b');print(c,'kadro tablosunda bölünen isim',len(L),L[:8])
        await k.go('/',700);print('Bir maçta en çok gol bölünen:',await k.js(W,'.bm .hsn b'));print('yeni katılanlar kesilen:',await k.js("()=>[...document.querySelectorAll('.tf small')].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+1).map(e=>e.innerText)"))
        await k.go('/oyuncu/miran-ares-arslan/',800);print('U15 oyuncusu dakika çubukları:',await k.js("()=>[...document.querySelectorAll('.mb')].map(b=>b.title+' '+b.querySelector('b').innerText)"))
        await k.go('/mac/uyl1/',800);print('440 px asist taşması:',await k.js("()=>[...document.querySelectorAll('.txsl span')].filter(e=>e.getBoundingClientRect().left<0).map(e=>e.innerText)"))
        await k.go('/mac/368825/',800);print('U15 Başakşehir sayfası:',(await k.t('#view')).replace('\n',' | ')[:650])
        for s in ['.btn:active','button:active',':active']:
            pass
    async with K('basma animasyonu',390,844,ls=HZ,dsf=1) as k:
        await k.go('/',600);print('css :active kuralları ana site:',await k.js("()=>{let n=[];for(const s of document.styleSheets){try{for(const r of s.cssRules)if(/:active/.test(r.selectorText||''))n.push(r.selectorText.slice(0,60)+' {'+r.style.cssText.slice(0,50)+'}')}catch(e){}}return n.slice(0,8)}"))
asyncio.run(m())
