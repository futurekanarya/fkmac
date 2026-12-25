from lib import *
async def m():
    async with K('hafta',440,956,ls=HZ,dsf=1.5) as k:
        await k.go('/',1300);print('ana kart:',(await k.t('.hfkart')).replace('\n',' | '));await k.g.click('.hfkart');await k.w(1200);print(k.g.url,await k.js('document.title'));print((await k.t('#view')).replace('\n',' | ')[:2600]);await k.g.screenshot(path='rp/hf1.png',full_page=True)
        await k.g.locator('.hfbt [data-hafta]').first.click();await k.w(500);print('önceki hafta:',k.g.url,(await k.t('.hfbt')).replace('\n',' '))
        await k.go('/oyuncu/toprak-kok/',900);print('taşlar:',(await k.t('#kmk')).replace('\n',' | ')[:900]);e=await k.js("(()=>{const e=document.getElementById('kmk');e.scrollIntoView({block:'start'});scrollBy(0,-90)})()");await k.w(400);await k.g.screenshot(path='rp/km1.png')
        ALL=await k.js("(()=>{const o={};for(const n of [...new Set(DATA.A.map(a=>a[1]))]){const r=0}return Object.keys(o).length})()")
        await k.go('/mac/356198/',900);print('üç bilgi U17:',(await k.t('.uck')).replace('\n',' | '));await k.js("document.querySelector('.uck').scrollIntoView({block:'center'})");await k.w(300);await k.g.screenshot(path='rp/uc1.png')
        for i in ['359253','320364','359237','365296','368978']:
            await k.go(f'/mac/{i}/',500);print(i,(await k.t('.uph')).replace('\n',' ')[:70],'→',(await k.js("document.querySelector('.uck')?.innerText.replace(/\\n/g,' | ')||'YOK'")))
asyncio.run(m())
