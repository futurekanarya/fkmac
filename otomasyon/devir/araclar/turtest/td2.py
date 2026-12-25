from lib import *
import time,random
async def m():
    src=json.load(open('site_td/pub/oylama.json'))
    s=open('site_td/pub/data.js').read();i=s.index('{',s.index('const DATA'));D=json.JSONDecoder().raw_decode(s[i:])[0]
    ad=[a[1] for a in D['A'] if a[0]=='356201' and a[7]]
    def yaz(b):json.dump({'m':{'356201':{'b':b,'a':ad}}},open('site_td/pub/oylama.json','w'),ensure_ascii=False)
    yaz(int(time.time())+86000);await asyncio.sleep(1.5)
    async with K('T2 oylama',390,844,ls=HZ,dsf=1) as k:
        await k.go('/mac/356201/',1600);print('girişsiz:',(await k.t('#motm')).replace('\n',' | ')[:300]);f=[await k.snap('t2a')]
        print('girişsiz API oy:',await k.js("fetch('/api/oy/356201',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({oyuncu:'Toprak Kök'})}).then(r=>r.text())"))
        tok={}
        for n in ('a','b','c'):
            r=await k.js("async s=>{const r=await fetch('/api/hesap/giris',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({test:'turtest',sub:s})});return r.json()}",f'oy{n}{random.random()}');tok[n]=r['token']
        await k.js("t=>localStorage.setItem('fk_oturum',t)",tok['a']);await k.go('/mac/356201/',1600);print('girişli:',(await k.t('#motm')).replace('\n',' | ')[:220],'aday',await k.g.locator('[data-oyver]').count());f.append(await k.snap('t2b'))
        await k.g.click('[data-oyver="Toprak Kök"]');await k.w(700);print('oy 1:',(await k.t('#motm .note')));await k.g.click('[data-oyver="Ahmet Aydın"]');await k.w(700);print('oy değişti:',(await k.t('#motm .note')));f.append(await k.snap('t2c'))
        P="async ([t,o])=>{const r=await fetch('/api/oy/356201',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+t},body:JSON.stringify({oyuncu:o})});return r.status+' '+await r.text()}"
        print('aday olmayan:',await k.js(P,[tok['b'],'Alaettin Ekici']));print('b:',await k.js(P,[tok['b'],'Toprak Kök']));print('c:',await k.js(P,[tok['c'],'Toprak Kök']))
        print('açıkken kazanan sızıyor mu:',await k.js("fetch('/api/oy/356201').then(r=>r.json()).then(j=>JSON.stringify({acik:j.acik,kazanan:j.kazanan,benim:j.benim}))"));print('yönetim anahtarsız',await k.js("fetch('/api/oy/yonetim').then(r=>r.status)"))
        yaz(int(time.time())-10);await asyncio.sleep(1.5)
        await k.go('/mac/356201/',1600);print('kapandı:',(await k.t('#motm')).replace('\n',' | ')[:250]);f.append(await k.snap('t2d'));print('kapalıyken oy:',await k.js(P,[tok['b'],'Ahmet Aydın']))
        await k.go('/mac/356186/',1600);print('oy olmayan eski maç: kart görünür mü',await k.js("()=>{const e=document.getElementById('motm');return e?!e.hidden:false}"))
        await k.js("localStorage.setItem('fk_dil','en')");yaz(int(time.time())+3000);await asyncio.sleep(1.2);await k.go('/mac/356201/',1800);print('EN:',(await k.t('#motm')).replace('\n',' | ')[:230])
        print(f)
    json.dump(src,open('site_td/pub/oylama.json','w'),ensure_ascii=False,separators=(',',':'))
asyncio.run(m())
