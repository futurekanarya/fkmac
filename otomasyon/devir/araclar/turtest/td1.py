from lib import *
import datetime
async def m():
    f=[]
    async with K('T1 ana sayfa yenilikleri',390,844,ls=HZ,dsf=1) as k:
        await k.go('/',1200);await k.g.click('[data-ssa]');await k.w(400);print('skor şeridi açık:',await k.g.locator('.ssk').count(),'kart |',(await k.t('.ssk')).replace('\n',' | ')[:200]);f.append(await k.snap('t1a'))
        print('şerit alt düğme:',await k.js("()=>{const p=document.querySelector('.ssp');return [...p.querySelectorAll(':scope > button, .ssp > .btn, .ssp .lnk')].map(b=>b.innerText+' '+[...b.attributes].map(a=>a.name+'='+a.value).join(',').slice(0,80))}"))
        await k.g.locator('.ssk').first.click();await k.w(700);print('karttan maça:',k.g.url);await k.g.click('[data-pback]');await k.w(700);print('geri: şerit açık mı',await k.g.locator('.ssp:not([hidden])').count(),'kaydırma',await k.js('scrollY'))
        for h in ['tak','son','fik','ist','all']:
            await k.g.click(f'[data-hf="{h}"]');await k.w(250);print('filtre',h,await k.js("()=>[...document.querySelectorAll('#hfx > section,#hfx > div,#hfx .card,#hfx .tks')].filter(e=>e.offsetParent&&e.querySelector('h2,.tkh')).map(e=>(e.querySelector('h2,.tkh')||e).innerText.split('\\n')[0]).filter((x,i,a)=>a.indexOf(x)===i)"));f.append(await k.snap('t1_'+h))
        # takım seç
        await k.g.click('[data-hf="tak"]');await k.w(200);await k.g.click('.tkb [data-fol="t|U17"]');await k.w(500);print('U17 seçildi:',(await k.t('.tks')).replace('\n',' | ')[:300])
        await k.g.click('[data-tke]');await k.w(300)
        for t in ['U15','U14','U16','U19']:await k.g.click(f'.tked [data-fol="t|{t}"]');await k.w(250)
        print('5 takım kart sayısı',await k.g.locator('.tkc').count());f.append(await k.snap('t1_5',full=True));await k.g.click('.tked [data-fol="t|U15"]');await k.w(250);print('U15 kaldırıldı →',await k.g.locator('.tkc').count());await k.g.click('[data-tke]');await k.w(250);print('Tamam → düzenle kapandı',await k.js("()=>{const e=document.querySelector('.tked');return !e||e.hidden}"))
        await k.g.reload();await k.w(900);print('yenileyince kart',await k.g.locator('.tkc').count(),'filtre',await k.t('.hfc .on'))
        # kapsül yapışkan
        await k.js('scrollTo(0,1200)');await k.w(300);print('filtre yapışkan mı',await k.js("()=>{const h=document.querySelector('.hfc');const r=h.getBoundingClientRect();return Math.round(r.top)+' '+h.className}"));f.append(await k.snap('t1_y'))
        # gol yarışı oyuncu seç
        await k.g.click('[data-rtg]');await k.w(300);print('oyuncu seç:',await k.g.locator('.rck').count(),await k.js("()=>!document.querySelector('.rsp').hidden"));await k.g.locator('.rck').first.click();await k.w(300);print('seçim sonrası açık kaldı mı',await k.js("()=>!document.querySelector('.rsp').hidden"),await k.g.locator('.rck.on').count())
        # kaleci tabloları
        await k.g.click('#tabs [data-t="oyuncu"]');await k.w(500);print('kaleci tabloları:',await k.js("()=>[...document.querySelectorAll('.gkb')].map(e=>e.innerText.replace(/\\n/g,' ').slice(0,190))"))
        print(f)
asyncio.run(m())
