from lib import *
async def m():
    async with K('14 fotoğraf + ana ekran',390,844,ls=HZ,dsf=1) as k:
        await k.c.route('**/api/bildir',lambda r:r.fulfill(status=200,content_type='application/json',body='{"ok":true}'))
        await k.go('/u14/',700);await k.g.click('#tabs [data-t="kadro"]');await k.w(300)
        L=await k.js("()=>{const s=new Set();DATA.A.forEach(a=>{if(!PH[a[1]])s.add(a[1])});return [...s]}");print('fotoğrafsız oyuncu:',len(L),L[:40])
        s=await k.js("n=>slugOf(n)",L[0]) if False else None
        await k.g.fill('#q',L[0]);await k.w(200);await k.g.locator('#res [data-p]').first.click();await k.w(700);print(k.g.url);f=[await k.snap('14a')]
        await k.g.click('[data-fgon]');await k.w(300);print('gönder kapalı mı',await k.js("document.getElementById('fgSend').disabled"))
        await k.g.set_input_files('#fgIn','/home/claude/devtest/foto.jpg');await k.g.check('#fgOk');await k.w(200);f.append(await k.snap('14b'));await k.g.click('#fgSend');await k.w(1500);print('sonuç:',(await k.t('#panel')).replace('\n',' | ')[:200])
        await k.go('/sss/',700);print('SSS soru sayısı',await k.g.locator('.faq').count());await k.js("document.querySelectorAll('.faq').forEach(d=>d.open=true)");await k.w(200);f.append(await k.snap('14c',full=True))
        await k.g.locator('[data-a2hs]').first.click();await k.w(300);print('ana ekran:',(await k.t('#panel')).replace('\n',' | ')[:350])
        await k.go('/#fkb-5qy6tbfuu9',1600);print('iPhone bildirim penceresi:',(await k.t('#panel')).replace('\n',' | ')[:420])
        print(f)
    async with K('14b Android bildirim',412,915,ua=UAA,ls=HZ,dsf=1,perm=['notifications']) as k:
        await k.go('/#fkb-5qy6tbfuu9',1600);print('Android bildirim:',(await k.t('#panel')).replace('\n',' | ')[:700]);await k.g.locator('[name=bt]').first.check();await k.js("document.querySelectorAll('[name=bk]').forEach(x=>x.checked=false)");await k.g.click('[data-bilk]');await k.w(300);print('tür seçmeden',await k.t('#bst'))
asyncio.run(m())
