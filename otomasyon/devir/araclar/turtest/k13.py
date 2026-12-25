from lib import *
import random
async def m():
    sub='u%d'%random.randint(1,10**9)
    async with K('13 üye telefon',390,844,ls=HZ,dsf=1) as k, K('13 üye bilgisayar',1280,800,ua=None,mob=False,ls=HZ,dsf=1) as d:
        await k.go('/',700);await k.g.click('#hbtn');await k.w(1500);print('giriş penceresi:',(await k.t('#panel')).replace('\n',' | ')[:420]);f=[await k.snap('13a')]
        await k.g.click('[data-hkapat]')
        # telefonda önce hesapsız takip
        await k.go('/u16/',500);await k.g.click('#hfol [data-fol]');await k.w(200)
        r=await k.js("async s=>{const r=await fetch('/api/hesap/giris',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({test:'turtest',sub:s,takip:JSON.parse(localStorage.fk_takip_v1)})});return r.json()}",sub)
        print('giriş',r['ok'],'yeni',r['yeni'],r['uye']);tok=r['token']
        await k.js("t=>localStorage.setItem('fk_oturum',t)",tok);await k.go('/',900);print('düğme',await k.js("document.getElementById('hbtn').innerText+' / '+document.getElementById('hbtn').title"))
        await k.g.click('#hbtn');await k.w(400);print('hesap:',(await k.t('#panel')).replace('\n',' | ')[:600]);f.append(await k.snap('13b'))
        await k.g.click('button[data-hadi]');await k.w(300)
        for a in ['ab','çok uzun bir kullanıcı adı','<b>x</b>','Ali Veli','ali_1907']:
            await k.g.fill('#hadi',a);await k.g.click('#hadk');await k.w(500);print('ad',repr(a),'→',(await k.t('#hst')) if await k.g.locator('#hadi').count() else 'KABUL')
        # fotoğraf
        async with k.g.expect_file_chooser() as fc:await k.g.locator('[data-hfoto]').first.click()
        await (await fc.value).set_files('/home/claude/devtest/foto.jpg');await k.w(900);f.append(await k.snap('13c'));await k.g.evaluate("()=>{const z=document.getElementById('fkz');z.value=2;z.dispatchEvent(new Event('input'))}")
        await k.g.click('#fkk');await k.w(1200);print('foto',await k.js("!!document.querySelector('.havb img')"),await k.t('#ftoast'));f.append(await k.snap('13d'))
        # yanlış dosya
        async with k.g.expect_file_chooser() as fc:await k.g.locator('[data-hfoto]').first.click()
        await (await fc.value).set_files({'name':'x.txt','mimeType':'text/plain','buffer':b'merhaba'});await k.w(400);print('txt dosyası →',await k.t('#ftoast'))
        await k.g.click('[data-hkapat]')
        # bilgisayarda aynı hesap
        await d.go('/',300);r2=await d.js("async s=>{const r=await fetch('/api/hesap/giris',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({test:'turtest',sub:s,takip:{p:['Toprak Kök'],t:[],l:[]}})});return r.json()}",sub);await d.js("t=>localStorage.setItem('fk_oturum',t)",r2['token']);await d.go('/',1000);print('bilgisayar:',await d.t('#hbtn'),'|',(await d.t('.fcard h2')).replace('\n',' '),await d.js("localStorage.fk_takip_v1"));f.append(await d.snap('13e'))
        # telefonda takip değiştir, bilgisayarda gör
        await k.go('/oyuncu/ayaz-ozbugutu/',800);await k.g.click('[data-fol]');await k.w(1200);await d.go('/',900);print('eşitleme bilgisayarda:',await d.js("localStorage.fk_takip_v1"))
        # aynı anda açık sayfada: bilgisayar eski listeyi yazıyor mu
        # çıkış
        await k.g.click('#hbtn');await k.w(300);await k.g.click('[data-hcikis]');await k.w(700);print('çıkış',await k.t('#ftoast'),'| ls oturum',await k.js("localStorage.fk_oturum||null"),'| takip kaldı',await k.js("localStorage.fk_takip_v1"))
        # hesap sil
        await d.g.click('#hbtn');await d.w(300);await d.g.click('[data-hsil]');await d.w(200);print('sil 1:',await d.t('[data-hsil]'));await d.g.click('[data-hsil]');await d.w(700);print('sil 2:',await d.t('#ftoast'))
        x=await d.js("async t=>{const r=await fetch('/api/hesap/ben',{headers:{authorization:'Bearer '+t}});return r.status}",r2['token']);print('silinen hesabın anahtarı:',x)
        print(f)
asyncio.run(m())
