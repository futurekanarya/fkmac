from lib import *
async def m():
    # 4) 16 yaşında oyuncu: karşılaştırma, link paylaşma, maç görseli, yatay telefon
    async with K('4 genç oyuncu',390,844,ls=HZ,perm=['clipboard-read','clipboard-write']) as k:
        await k.go('/oyuncu/toprak-kok/',900)
        await k.g.click('[data-kar]');await k.w(400);print('çubuk:',(await k.t('#kbar')).replace('\n',' | '),'| toast',await k.t('#ftoast'));f=[await k.snap('4a')]
        await k.go('/oyuncu/ayaz-ozbugutu/',900);await k.g.click('[data-kar]');await k.w(300)
        await k.g.click('[data-kgo]');await k.w(700);print(k.g.url);f.append(await k.snap('4b',full=True))
        print('tablo:',(await k.t('.kt')).replace('\n',' ').replace('\t','|')[:700])
        i=k.g.locator('#kadd')
        for n in ['Salih Küçükosmanoğlu','Galip Efe Aydın']:
            await k.g.locator('#kadd').fill(n);await k.w(500)
        print('4 oyuncu:',await k.g.locator('.kt thead td').count(),'ekleme kutusu',await k.g.locator('#kadd').count(),k.g.url);f.append(await k.snap('4c',full=True))
        await k.g.click('[data-kshare]');await k.w(300);u=await k.js('navigator.clipboard.readText()');print('link',u)
        await k.g.locator('[data-krm]').first.click();await k.w(400);print('çıkarınca',await k.g.locator('.kt thead td').count())
        await k.g.locator('#kadd').fill('Olmayan Kişi');await k.g.locator('#kadd').press('Enter');await k.js("document.getElementById('kadd').dispatchEvent(new Event('change',{bubbles:true}))");await k.w(200);print('geçersiz ad',await k.t('#ftoast'))
        await k.g.click('.card [data-kclr]');await k.w(400);print('temizle',k.g.url,(await k.t('#view')).replace('\n',' | ')[:220])
        # 5. oyuncu ekleme sınırı
        await k.js("localStorage.setItem('fk_kars_v1',JSON.stringify(['Toprak Kök','Ayaz Özbuğutu','Salih Küçükosmanoğlu','Galip Efe Aydın']))");await k.go('/oyuncu/alaettin-ekici/',800);await k.g.click('[data-kar]');await k.w(300);print('5. oyuncu',await k.t('#ftoast'))
        # bozuk/yabancı link
        await k.go('/karsilastir/?o=yok-boyle,toprak-kok,<script>',800);print('bozuk link:',(await k.t('#view')).replace('\n',' | ')[:200])
        # maç görseli: bitmiş, gelecek
        for mid in ['356201','356198','uyl4']:
            await k.go(f'/mac/{mid}/',900);await k.g.click('[data-shr]');await k.w(200)
            async with k.g.expect_download(timeout=15000) as d:await k.g.click('[data-gorsel="m"]')
            await (await d.value).save_as(f'p/4_{mid}.png');print('görsel',(await d.value).suggested_filename)
        print(f)
    async with K('4 yatay',844,390,ls=HZ) as k:
        await k.go('/',800);f=[await k.snap('4y1')];await k.go('/mac/356201/',800);f.append(await k.snap('4y2'));print('yatay taşma',await k.js('document.documentElement.scrollWidth-innerWidth'))
asyncio.run(m())
