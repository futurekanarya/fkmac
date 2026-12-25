from lib import *
async def m():
    # 8) scout: kadro sıralama, milli takım, kariyer, kaleci istatistiği
    async with K('8 scout',1366,768,ua=None,mob=False,ls=HZ,dsf=1) as k:
        await k.go('/u17/',800);await k.g.click('#tabs [data-t="kadro"]');await k.w(400)
        S='''()=>[...document.querySelectorAll('.kad tbody')].map(b=>[...b.querySelectorAll('tr[data-p]')].map(r=>[...r.cells].slice(0,6).map(c=>c.innerText.trim())))'''
        for s in ['n','mp','xi','min','g','k','no']:
            await k.g.click(f'[data-sort="{s}"]');await k.w(200);r=await k.js(S);ix={'no':0,'n':1,'mp':2,'xi':3,'min':4,'g':5}.get(s)
            y=await k.js("()=>document.querySelector('th[aria-sort]').getAttribute('aria-sort')+' '+document.querySelector('th[aria-sort]').innerText.trim()")
            if ix is not None:print('sırala',s,y,[[x[ix] for x in b][:6] for b in r])
            else:print('sırala',s,y,await k.js("()=>[...document.querySelectorAll('.kad tbody')].map(b=>[...b.querySelectorAll('tr[data-p]')].slice(0,5).map(r=>r.cells[6].querySelectorAll('.yc').length+'s'+r.cells[6].querySelectorAll('.rcd').length+'k'))"))
        await k.g.click('[data-sort="min"]');await k.w(100);await k.g.click('[data-sort="min"]');await k.w(200);print('ters çevrildi',await k.js("()=>document.querySelector('th[aria-sort]').getAttribute('aria-sort')"))
        f=[await k.snap('8a')]
        # kadro satırına klavyeyle ulaşılıyor mu
        print('kadro satırı odaklanabilir mi',await k.js("()=>{const r=document.querySelector('.kad tr[data-p]');return r.tabIndex+' role='+r.getAttribute('role')+' düğme='+r.querySelectorAll('button').length}"))
        await k.g.locator('.kad tr[data-p]').nth(2).click();await k.w(700);print('oyuncu',k.g.url)
        # kaleci
        await k.go('/oyuncu/kuzey-sapaz/',800);print('kaleci:',(await k.js("()=>[...document.querySelectorAll('.ppn[data-pp=l] .big')].map(b=>b.innerText.replace(/\\n+/g,' '))")));f.append(await k.snap('8b',full=True))
        # milli takım
        for s in ['emin-eren-sayar','kuzey-sapaz']:
            await k.go(f'/oyuncu/{s}/',800)
            if await k.g.locator('[data-pt=m]').count():
                await k.g.locator('[data-pt=m]').first.click();await k.w(300);print('milli',s,(await k.js("()=>[...document.querySelectorAll('.ppn[data-pp=m]')].filter(e=>!e.hidden).map(e=>e.innerText.replace(/\\s+/g,' ').slice(0,420))")))
        await k.go('/oyuncu/emin-eren-sayar/',800);await k.g.locator('[data-pt=m]').nth(1).click();await k.w(300);f.append(await k.snap('8c',full=True))
        print(f)
asyncio.run(m())
