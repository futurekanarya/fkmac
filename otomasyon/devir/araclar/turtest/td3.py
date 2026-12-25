from lib import *
async def m():
    async with K('T3 İngilizce',390,844,ls={**HZ,'fk_dil':'en'},dsf=1,tz='Europe/London') as k:
        await k.go('/',1300);await k.g.click('[data-ssa]');await k.w(300);print('ana:',(await k.js("document.querySelector('.ssr').innerText+' ## '+document.querySelector('.hfc').innerText+' ## '+document.querySelector('.tkb').innerText+' ## '+document.querySelector('.foot').innerText")).replace('\n',' | ')[:900])
        await k.g.click('.tkb [data-fol="t|U17"]');await k.w(400);await k.g.click('[data-tke]');await k.w(200);print('takım kartı:',(await k.t('.tks')).replace('\n',' | ')[:400])
        await k.g.click('[data-hf="fik"]');await k.w(200);print('fikstür:',(await k.t('.fkl')).replace('\n',' | ')[:300])
        await k.g.click('[data-rtg]') if await k.g.locator('[data-rtg]').is_visible() else None
        await k.g.click('#tabs [data-t="oyuncu"]');await k.w(400);print('kaleci:',await k.js("()=>[...document.querySelectorAll('.gkb')].map(e=>e.innerText.replace(/\\n/g,' ').slice(0,120))"))
        await k.go('/',800);await k.g.click('[data-bilac]');await k.w(500);print('bildirim iPhone EN:',(await k.t('#panel')).replace('\n',' | ')[:500])
        await k.g.keyboard.press('Escape');await k.go('/#oyyonetim',1300);print('oy yönetim:',await k.js("()=>{const d=document.querySelector('dialog[open]');return d?d.innerText.replace(/\\n+/g,' | ').slice(0,300):null}"))
        await k.g.click('[data-gizlilik]') if await k.g.locator('[data-gizlilik]').count() else None
    async with K('T3 Android bildirim',412,915,ua=UAA,ls=HZ,dsf=1) as k:
        await k.go('/',900);await k.g.click('.foot [data-bilac]');await k.w(500);t=(await k.t('#panel')).replace('\n',' | ');print('Android TR bildirim:',t[-900:]);await k.snap('t3b',full=True)
asyncio.run(m())
