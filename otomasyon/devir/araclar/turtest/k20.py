from lib import *
async def m():
    T=open('/tmp/ptok2').read().strip()
    async with K('20 yönetici',440,956,ls={**HZ,'fk_panel':T},dsf=1) as k:
        await k.go('/panel/',1200);print('liste:',(await k.t('#ana')).replace('\n',' | ')[:420]);f=[await k.snap('20a')]
        await k.g.click('[data-mac="356198"]');await k.w(400);print('maç:',(await k.t('#ana')).replace('\n',' | ')[:500]);f.append(await k.snap('20b'))
        # ilk 11
        await k.g.click('[data-sekme="ilk11"]');await k.w(300);f.append(await k.snap('20c'));print('ilk11:',(await k.t('#ic')).replace('\n',' | ')[:300])
        await k.g.click('[data-sekme="canli"]');await k.w(200)
        await k.g.click('[data-dur="bas"]');await k.w(500);print('başladı:',await k.t('#cdurum'),'|',(await k.t('.saat')).replace('\n',' '))
        await k.g.click('[data-golekle="0"]');await k.w(300);f.append(await k.snap('20d'));await k.g.locator('#oyl [data-oy="Galip Efe Aydın"]').click();await k.w(300);await k.g.locator('#oyl [data-oy="Sefa Çetinkaya"]').click();await k.w(600);print('gol:',await k.t('#cdurum'),(await k.t('.skor')).replace('\n',' '))
        r=await k.js("fetch('/api/canli',{cache:'no-store'}).then(r=>r.text())");print('site verisi',r[:200])
        await k.g.click('[data-kart="sarı"]');await k.w(300);await k.g.locator('#oyl [data-oy="Eyüp Çetinkaya"]').click();await k.w(500)
        await k.g.click('[data-kart="sarı"]');await k.w(300);await k.g.locator('#oyl [data-oy="Eyüp Çetinkaya"]').click();await k.w(500);print('ikinci sarı:',await k.js("()=>[...document.querySelectorAll('.olay')].map(e=>e.innerText.replace(/\\n/g,' '))"))
        await k.g.click('[data-golekle="1"]');await k.w(300);await k.g.click('#tm');await k.w(400)
        await k.g.click('[data-dur="iy"]');await k.w(400);print('devre:',await k.t('[data-dur="iy"]'))
        await k.g.click('[data-dur="y2"]');await k.w(400);print('2. yarı',(await k.t('.saat')).replace('\n',' '))
        await k.g.click('[data-geri]');await k.w(400);print('geri al →',await k.t('[data-dur="y2"]'));await k.g.click('[data-dur="y2"]');await k.w(300)
        await k.g.click('[data-dur="ms"]');await k.w(500);print('bitti:',(await k.t('#ic')).replace('\n',' | ')[:600]);f.append(await k.snap('20e'))
        await k.g.click('[data-bitir]');await k.w(600);f.append(await k.snap('20f'));print('kaydet penceresi:',await k.js("()=>{const a=document.querySelector('.alt,#alt,.sayfa,[role=dialog]');return (a||document.body).innerText.replace(/\\n+/g,' | ').slice(0,500)}"))
        # bağlantı kopunca
        await k.g.click('[data-kapat]') if await k.g.locator('[data-kapat]').count() else None
        await k.w(300);await k.c.set_offline(True);await k.g.click('[data-golekle="0"]');await k.w(300);await k.g.locator('#oyl [data-oy="Uras Gacemer"]').click();await k.w(300);await k.g.locator('#oyl [data-oy=""]').click();await k.w(700);print('çevrimdışı gol:',await k.t('#cdurum'),(await k.t('.skor')).replace('\n',' '));await k.c.set_offline(False);f.append(await k.snap('20g'))
        await k.g.reload();await k.w(1000);await k.g.click('[data-mac="356198"]');await k.w(400);print('yenileyince skor:',(await k.t('.skor')).replace('\n',' '))
        await k.g.click('[data-sifirla]');await k.w(500);print('kaldır penceresi / durum:',(await k.js("document.body.innerText")).replace('\n',' | ')[-300:])
        # oyuncular
        await k.go('/panel/',900);await k.g.click('[data-git="oyuncular"]');await k.w(400);await k.g.fill('#oara','toprak');await k.w(200);print('oyuncu arama',await k.g.locator('[data-oyuncu]').count());f.append(await k.snap('20h'))
        print(f)
asyncio.run(m())
