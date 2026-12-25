"""bildirim ayarları ve abonelik uç noktaları (test sitesi kopyası)"""
from lib import *
import sqlite3,glob,random
from oy2 import db
ENV="""
(()=>{const S={endpoint:'https://web.push.apple.com/'+(sessionStorage.ep=sessionStorage.ep||Math.random().toString(36).slice(2)),toJSON(){return{endpoint:this.endpoint,keys:{p256dh:'B'.repeat(80),auth:'a'.repeat(22)}}},unsubscribe:async()=>{window.__sub=null;return true}};
window.__sub=localStorage.__s?S:null;const reg={pushManager:{getSubscription:async()=>window.__sub,subscribe:async()=>{localStorage.__s=1;return window.__sub=S}}};
Object.defineProperty(navigator,'serviceWorker',{value:{register:async()=>reg,getRegistration:async()=>reg,ready:Promise.resolve(reg)}});window.PushManager=function(){};window.Notification=function(){};window.Notification.permission='default';window.Notification.requestPermission=async()=>'granted';Object.defineProperty(navigator,'standalone',{value:true})})()"""
async def m():
    async with K('bil',440,956,ls=HZ,dsf=2) as k:
        await k.c.add_init_script(ENV)
        await k.go('/',900);await k.js("()=>document.querySelector('[data-bilac]').click()");await k.w(400);print('takipsiz:',(await k.t('#panel')).replace('\n',' | ')[:900])
        await k.g.click('[data-bilk]');await k.w(200);print('boş kaydet →',await k.t('#bst'))
        await k.g.click('[data-hkapat]');await k.go('/oyuncu/toprak-kok/',700);await k.g.locator('[data-fol]').first.click();await k.w(300)
        await k.go('/',700);await k.js("()=>document.querySelector('[data-bilac]').click()");await k.w(400);print('işaretli:',await k.js("[...document.querySelectorAll('#panel input:checked')].map(x=>x.value)"));await k.g.locator('#panel section').nth(2).scroll_into_view_if_needed();await k.w(200);await k.g.screenshot(path='rp/bil.png')
        await k.g.click('[data-bilk]');await k.w(700);print('kaydetti, takım yok, yalnız oyuncu →',await k.js("[document.getElementById('fktoast').innerText,localStorage.fk_bil]"))
        print('veritabanı',db('SELECT prefs FROM bildirim ORDER BY olus DESC LIMIT 1'))
        await k.go('/oyuncu/galip-efe-aydin/',700);await k.g.locator('[data-fol]').first.click();await k.w(2200);print('yeni takipten sonra',db('SELECT prefs FROM bildirim ORDER BY son DESC LIMIT 1'))
        AB="async([e,p])=>{const r=await fetch('/api/abone',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sub:{endpoint:e,keys:{p256dh:'B'.repeat(80),auth:'a'.repeat(22)}},p})});return [r.status,await r.text()]}"
        ok={'t':['U17'],'k':['gol'],'s':None}
        for ad,e,p in [('kötü adres','https://kotu.site/x',ok),('http','http://web.push.apple.com/x',ok),('boş',"https://web.push.apple.com/a",{'t':[],'k':['gol']}),('oyuncu yok ama tür var',"https://web.push.apple.com/b",{'t':[],'k':['oyuncu'],'o':[]}),('html isim',"https://web.push.apple.com/c",{'t':['U17'],'k':['oyuncu'],'o':['<img src=x>','Toprak Kök','a'*90]})]:
            print(ad,'→',await k.js(AB,[e,p]))
        print('html ismi atıldı mı:',db("SELECT prefs FROM bildirim WHERE sub LIKE '%apple.com/c%'"))
        n=0
        for i in range(330):
            r=await k.js(AB,['https://web.push.apple.com/sel%d'%i,ok]);n+=r[0]==200
            if r[0]!=200:print('seri kayıtta',n,'kayıttan sonra →',r);break
        print('mevcut abone hâlâ güncelleyebiliyor mu:',await k.js(AB,['https://web.push.apple.com/c',ok]))
        db("DELETE FROM bildirim WHERE sub LIKE '%/sel%'")
        await k.js("()=>document.querySelector('[data-bilac]')?.click()");await k.w(300)
if __name__=='__main__':asyncio.run(m())
