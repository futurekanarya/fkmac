from lib import *
import random,subprocess
async def giris(k,ad):
    sub='oy%d'%random.randint(1,10**9)
    r=await k.js("async s=>{const r=await fetch('/api/hesap/giris',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({test:'turtest',sub:s})});return r.json()}",sub)
    t=r['token'];
    if ad:print('ad',await k.js("async([t,a])=>(await fetch('/api/hesap/profil',{method:'PUT',headers:{'content-type':'application/json',authorization:'Bearer '+t},body:JSON.stringify({ad:a})})).json()",[t,ad]))
    await k.js("t=>localStorage.setItem('fk_oturum',t)",t);return t
async def m():
    async with K('oy telefon',440,956,ls=HZ,dsf=2) as k:
        await k.go('/',1500);print('ana sayfa kartı:',(await k.t('#s-oy')).replace('\n',' | '));await k.g.screenshot(path='rp/oy_ana.png')
        await k.g.locator('[data-oymac]').first.click();await k.w(1500);print(k.g.url,'|',(await k.t('#motm')).replace('\n',' | ')[:420]);await k.g.screenshot(path='rp/oy_giris.png')
        await k.g.locator('[data-oygir]').first.click();await k.w(600);print('dokununca:',(await k.t('#panel')).replace('\n',' | ')[:110]);await k.g.click('[data-hkapat]')
        mid=await k.js("document.getElementById('motm').dataset.mid")
        await giris(k,None);await k.go('/mac/%s/'%mid,1200);print('adsız hesap:',(await k.t('#motm')).replace('\n',' | ')[:160])
        ad='test_%d'%random.randint(1,99999);await giris(k,ad);await k.go('/mac/%s/'%mid,1200);print('hesaplı:',(await k.t('#motm')).replace('\n',' | ')[:140])
        L=await k.js("[...document.querySelectorAll('[data-oyver]')].map(b=>b.dataset.oyver)");await k.g.locator('[data-oyver]').nth(4).click();await k.w(900);print('oy:',L[4],'→',(await k.t('.motp')),'| toast',await k.js("document.getElementById('fktoast').innerText"));await k.g.screenshot(path='rp/oy_verdi.png')
        await k.g.locator('[data-oyver]').nth(7).click();await k.w(900);print('değiştirdi:',await k.t('.motp'),await k.js("document.querySelectorAll('.motc.on').length"))
        print('taşan isim:',await k.js("[...document.querySelectorAll('.motc>b')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.innerText)"),'yazı',await k.js("[...new Set([...document.querySelectorAll('.motc>b')].map(b=>getComputedStyle(b).fontSize))]"))
        await k.go('/',1300);print('ana sayfa:',(await k.t('#s-oy')).replace('\n',' | '))
    async with K('oy en',360,740,ls={**HZ,'fk_dil':'en'},dsf=2) as k:
        await k.go('/',1300);print('EN:',(await k.t('#s-oy')).replace('\n',' | '));await k.g.locator('[data-oymac]').first.click();await k.w(1300);print((await k.t('#motm')).replace('\n',' | ')[:300]);print('taşan',await k.js("[...document.querySelectorAll('.motc>b')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.innerText)"),await k.js("document.documentElement.scrollWidth-innerWidth"));await k.g.screenshot(path='rp/oy_en.png')
if __name__=="__main__":asyncio.run(m())
