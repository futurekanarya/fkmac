from lib import *
from oy1 import giris
async def sec(k,n=99):
    # listelerden sırayla seç (sihirbaz akışı)
    A=[]
    for i in range(n):
        if not await k.js("document.getElementById('sheet').open"):break
        t=(await k.t('#panel .ph')).replace('\n',' ')
        b=k.g.locator('.h11l>.h11r:not(.on):not(:disabled)').nth(i%3);ad=await b.get_attribute('data-h11p');await b.click();await k.w(120);A.append((t,ad))
    return A
async def m():
    async with K('11 telefon',440,956,ls=HZ,dsf=2) as k:
        await k.go('/',1300);print('ana kart:',(await k.t('.hfkart')).replace('\n',' | '));await k.js("document.querySelector('.hfkart').scrollIntoView({block:'center'})");await k.w(200);await k.g.screenshot(path='rp/h11_0.png')
        await k.g.click('.hfkart');await k.w(1400);print(k.g.url);print((await k.t('#h11')).replace('\n',' | '));await k.g.screenshot(path='rp/h11_1.png')
        await k.g.click('[data-h11bas]');await k.w(400);await k.g.screenshot(path='rp/h11_2.png')
        A=await sec(k)
        for a in A:print('  ',a)
        await k.w(700);print((await k.t('#h11')).replace('\n',' | '));await k.g.screenshot(path='rp/h11_3.png')
        # dolu oyuncuya dokun: değiştir
        await k.g.locator('[data-h11yer="OS|1"]').click();await k.w(300);print('değiştir başlık:',(await k.t('#panel .ph')).replace('\n',' '));await k.g.locator('.h11l>.h11r:not(.on):not(:disabled)').nth(2).click();await k.w(400);print('OS:',await k.js("[...document.querySelectorAll('.h11p .prow')][2].innerText.replace(/\\n/g,' | ')"))
        await k.g.click('[data-h11gonder]');await k.w(500);print('hesapsız gönder →',(await k.t('#panel')).replace('\n',' | ')[:90]);await k.g.click('[data-hkapat]');await k.w(300)
        await k.g.reload();await k.w(1500);print('yenileyince taslak:',await k.js("document.querySelectorAll('.h11p .pt:not(.bos)').length"),(await k.t('.h11b')).replace('\n',' | '))
        await giris(k,'onbir_%d'%__import__('random').randint(1,99999));await k.g.reload();await k.w(1500);print((await k.t('.h11b')).replace('\n',' | '))
        await k.g.click('[data-h11gonder]');await k.w(900);print('gönderdi:',await k.t('.h11 .motp'),'|',await k.js("document.getElementById('fktoast').innerText"));await k.js("scrollTo(0,0)");await k.g.screenshot(path='rp/h11_4.png',full_page=False)
        print('taslak silindi mi:',await k.js("localStorage.getItem('fk_h11')"));await k.g.reload();await k.w(1500);print('sunucudan:',await k.t('.h11 .motp'),await k.js("document.querySelectorAll('.h11p .pt:not(.bos)').length"))
        print('taşan isim:',await k.js("[...document.querySelectorAll('.h11p .ptn')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.innerText)"),'yatay taşma',await k.js("document.documentElement.scrollWidth-innerWidth"))
        # görsel
        await k.js("(()=>{window.__g=null;const o=HTMLCanvasElement.prototype.toBlob;HTMLCanvasElement.prototype.toBlob=function(...a){window.__g=this.toDataURL('image/jpeg',.9);return o.apply(this,a)};return 1})()")
        await k.g.click('#h11 [data-gorsel="o"]');await k.w(2500);d=await k.js("window.__g");import base64;open('rp/h11_story.jpg','wb').write(base64.b64decode(d.split(',')[1])) if d else print('görsel yok')
        await k.js("window.__g=null");await k.js("document.querySelector('.gsheet button,.gz [data-gkapat]')?.click()");await k.w(300)
        await k.go('/hafta/',1400);print('/hafta/ →',(await k.t('.hfbt')).replace('\n',' '));await k.js("(()=>{window.__g=null;const o=HTMLCanvasElement.prototype.toBlob;HTMLCanvasElement.prototype.toBlob=function(...a){window.__g=this.toDataURL('image/jpeg',.9);return o.apply(this,a)};return 1})()")
        await k.g.click('.hfb [data-gorsel="h"]');await k.w(2500);d=await k.js("window.__g");open('rp/hafta_story.jpg','wb').write(base64.b64decode(d.split(',')[1])) if d else print('görsel yok')
asyncio.run(m())
