from lib import *
async def m():
    T=open('/tmp/ptok2').read().strip()
    async with K('20b yönetici',440,956,ls={**HZ,'fk_panel':T},dsf=1) as k:
        await k.go('/panel/',1200);await k.g.click('[data-mac="356198"]');await k.w(300);print(k.g.url);await k.g.reload();await k.w(1300);print('yenileyince ekran:',(await k.t('#ana')).replace('\n',' | ')[:260],k.g.url)
        print('panel token ls',bool(await k.js("localStorage.fk_panel")))
        if await k.g.locator('.skor').count():print('skor',(await k.t('.skor')).replace('\n',' '))
        await k.g.click('[data-sifirla]');await k.w(500);print('kaldır:',(await k.js("document.body.innerText")).replace('\n',' | ')[-260:]);f=[await k.snap('20g2')]
        for s in ['[data-sifirla]','[data-evet]','#evet']:
            if await k.g.locator(s).count():print('var',s)
        print(await k.js("fetch('/api/canli',{cache:'no-store'}).then(r=>r.text())"))
        await k.go('/panel/',900)
        if await k.g.locator('[data-git="liste"]').count():await k.g.locator('[data-git="liste"]').first.click();await k.w(300)
        await k.g.click('[data-git="oyuncular"]');await k.w(400);await k.g.fill('#oara','toprak');await k.w(200);print('oyuncu arama',await k.g.locator('[data-oyuncu]').count());f.append(await k.snap('20h'))
asyncio.run(m())
