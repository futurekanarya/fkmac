"""oylama: panel görünümü, kapanış, eşitlik, silinen hesap, kötü niyetli istekler"""
from lib import *
import random,subprocess,sqlite3,glob,time
from oy1 import giris
def db(q,*a):
    for f in glob.glob('/home/claude/turtest/site_td/.wrangler/state/v3/d1/miniflare-D1DatabaseObject/*.sqlite'):
        if 'metadata' in f:continue
        c=sqlite3.connect(f,timeout=10);r=c.execute(q,a).fetchall();c.commit();c.close();return r
OY="async([t,mid,o,og])=>{const r=await fetch('/api/oy/'+mid,{method:'POST',headers:{'content-type':'application/json',...(t?{authorization:'Bearer '+t}:{})},body:JSON.stringify({oyuncu:o})});return [r.status,await r.json()]}"
async def m():
    async with K('oy2',440,956,ls=HZ,dsf=2) as k:
        await k.go('/',900);L=(await k.js("async()=>(await fetch('/api/oy')).json()"))['acik'];mid=L[1]['mid'];ad=(await k.js("async m=>(await fetch('/api/oy/'+m)).json()",mid))['aday']
        print('hesapsız oy',await k.js(OY,[None,mid,ad[0],0]),'| sahte oturum',await k.js(OY,['a'*64,mid,ad[0],0]))
        T=[]
        for i in range(6):T.append(await giris(k,'uye%d_%d'%(i,random.randint(1,9999))))
        for i,t in enumerate(T):print(i,(await k.js(OY,[t,mid,ad[4] if i<3 else ad[9],0]))[0],end=' ')
        print('\naday olmayan',await k.js(OY,[T[0],mid,'Lionel Messi',0]),'| olmayan maç',await k.js(OY,[T[0],'999999',ad[0],0]),'| SQL',await k.js(OY,[T[0],mid,"x'); DROP TABLE oy;--",0]))
        import urllib.request
        try:
            q=urllib.request.Request(f'http://127.0.0.1:8820/api/oy/{mid}',data=json.dumps({'oyuncu':ad[0]}).encode(),headers={'content-type':'application/json','authorization':'Bearer '+T[0],'origin':'https://kotu.site'},method='POST');print(urllib.request.urlopen(q).status)
        except Exception as e:print('başka siteden istek →',e)
        g=await k.js("async m=>(await fetch('/api/oy/'+m)).json()",mid);print('ziyaretçinin gördüğü alanlar:',{a:(b if a!='aday' else len(b)) for a,b in g.items()})
        print('panel, anahtarsız →',await k.js("async t=>{const r=await fetch('/api/panel/oylar',{headers:{authorization:'Bearer '+t}});return [r.status,await r.text()]}",T[0]),'| eski yönetim adresi →',await k.js("async()=>(await fetch('/api/oy/yonetim',{headers:{'x-anahtar':'x'.repeat(20)}})).status"))
        # bir hesap silinsin
        print('hesap sil',await k.js("async t=>(await fetch('/api/hesap',{method:'DELETE',headers:{authorization:'Bearer '+t}})).status",T[5]))
        tok=subprocess.run(['python3','paneltok.py','site_td'],capture_output=True,text=True).stdout.strip();await k.js("t=>localStorage.setItem('fk_panel',t)",tok)
        await k.go('/panel/#oylar',1500);print('panel:',(await k.t('#ana')).replace('\n',' | ')[:520]);await k.g.locator('[data-oykim]').first.click();await k.w(300);print('kim kime:',(await k.t('.oykim')).replace('\n',' | ')[:400]);await k.g.screenshot(path='rp/oy_panel.png')
        # süre doldu: eşitlik
        db('UPDATE oylama SET kapanis=? WHERE mid=?',int(time.time())-5,mid)
        print('kapandıktan sonra oy:',await k.js(OY,[T[0],mid,ad[0],0]));await k.go(f'/mac/{mid}/',1300);print('sonuç (eşit):',(await k.t('#motm')).replace('\n',' | '));await k.g.screenshot(path='rp/oy_esit.png')
        m2=L[2]['mid'];a2=(await k.js("async m=>(await fetch('/api/oy/'+m)).json()",m2))['aday'];await k.js(OY,[T[1],m2,a2[10],0]);db('UPDATE oylama SET kapanis=? WHERE mid=?',int(time.time())-5,m2);await k.go(f'/mac/{m2}/',1300);print('sonuç:',(await k.t('#motm')).replace('\n',' | '));await k.g.screenshot(path='rp/oy_kazanan.png')
        m3=L[3]['mid'];db('UPDATE oylama SET kapanis=? WHERE mid=?',int(time.time())-5,m3);await k.go(f'/mac/{m3}/',1100);print('oysuz maç: kart var mı',await k.js("!!document.getElementById('motm')"))
        await k.go('/',1200);print('ana sayfa',(await k.t('#s-oy')).replace('\n',' | '));print('kazananlar',(await k.js("async()=>(await fetch('/api/oy')).json()"))['kazanan'])
        print('veritabanı:',db('SELECT mid,sonuc,n FROM oylama'))
if __name__=='__main__':asyncio.run(m())
