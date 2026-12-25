from lib import *
async def m():
    # 2) U14 oyuncusunun annesi: maç nerede, saat kaçta, takvime ekle
    async with K('2 anne',375,812,ls=HZ) as k:
        await k.go('/')
        await k.g.click('.cat[data-c="U14"]');await k.w(700);print('url',k.g.url,'|',await k.g.title())
        print('kart:',(await k.t('.nxc')).replace('\n',' | '))
        f=[await k.snap('2a')]
        await k.g.click('[data-yol]');await k.w(500);print('yol:',await k.js("()=>[...document.querySelectorAll('.yolo')].map(a=>a.innerText.trim()+' '+a.href)"));f.append(await k.snap('2b'))
        await k.g.click('[data-kapat]');await k.w(300);print('kapandı',await k.js("()=>!document.querySelector('dialog[open]')"))
        await k.g.click('[data-cal]');await k.w(500);print('takvim:',await k.js("()=>[...document.querySelectorAll('.copt')].map(a=>a.innerText.replace(/\\n/g,' ')+' → '+(a.href||'düğme'))"));f.append(await k.snap('2c'))
        async with k.g.expect_download() as d:await k.g.click('[data-ics]')
        dl=await d.value;p=await dl.path();s=open(p,encoding='utf-8').read();print('ics',dl.suggested_filename,'\n'+s)
        await k.g.click('#bk');await k.w(300)
        # maç sayfası
        await k.g.click('#tabs [data-t="maclar"]');await k.w(400);await k.g.locator('[data-up]').first.click();await k.w(700);print('maç',k.g.url,await k.g.title())
        f.append(await k.snap('2d',full=True))
        await k.g.click('[data-shr]');await k.w(300);print('paylaş menüsü',await k.js("()=>[...document.querySelectorAll('.shm button')].map(b=>b.innerText.trim())"))
        f.append(await k.snap('2e'))
        await k.g.click('.shm [data-cal]');await k.w(400);print('takvim penceresi',await k.g.locator('.copt').count())
        await k.g.keyboard.press('Escape');await k.w(300);print('Esc kapattı',await k.js("()=>!document.querySelector('dialog[open]')"))
        print('TFF linki',await k.js("()=>[...document.querySelectorAll('a[href*=\"tff.org\"]')].map(a=>a.innerText+' '+a.href)"))
        await k.g.click('[data-pback]');await k.w(600);print('geri',k.g.url,await k.js("()=>document.querySelector('.tab.on').innerText"))
        # soru isareti
        await k.g.click('[data-catinfo]');await k.w(400);print('kategori',(await k.t('#panel')).replace('\n',' | ')[:400]);f.append(await k.snap('2f'))
        print(f)
asyncio.run(m())
