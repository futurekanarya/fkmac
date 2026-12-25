# panel, güvenlik, kapanış ve sonuç, EN, genişlikler
from lib import *
from oy1 import giris
from oy2 import db
import subprocess,random,json
API="async([t,h,b,m])=>{const r=await fetch('/api/h11/'+h,{method:m||'POST',headers:{'content-type':'application/json',...(t?{authorization:'Bearer '+t}:{})},body:(m||'POST')==='POST'?JSON.stringify(b):undefined});let j={};try{j=await r.json()}catch(e){}return [r.status,j]}"
H='2026-12-14'
async def m():
    async with K('api',440,956,ls=HZ,dsf=1) as k:
        await k.go('/',700);r=(await k.js(API,[None,H,None,'GET']))[1];A=list(r['aday']);print('aday',len(A),'acik',r['acik'],'giris',r['giris'])
        v={'KL':A[:1],'DF':A[1:5],'OS':A[5:8],'FV':A[8:11]}
        k.err.clear()
        print('hesapsız',await k.js(API,[None,H,v]),'| sahte',await k.js(API,['b'*64,H,v]))
        t0=await giris(k,None);print('adsız',await k.js(API,[t0,H,v]))
        T=[]
        for i in range(6):T.append(await giris(k,'h11_%d_%d'%(i,random.randint(1,99999))))
        t=T[0];bad=dict(v,DF=A[1:4]);print('eksik',await k.js(API,[t,H,bad]),'| aynı oyuncu iki yerde',await k.js(API,[t,H,dict(v,OS=[A[1],A[6],A[7]])]),'| yabancı',await k.js(API,[t,H,dict(v,KL=['Başka Biri'])]),'| proto',await k.js(API,[t,H,dict(v,KL=['constructor'])]),'| boş',await k.js(API,[t,H,None]))
        print('eski hafta',await k.js(API,[t,'2026-11-30',v]),'| gelecek',await k.js(API,[t,'2026-12-21',v]),'| salı',await k.js(API,[t,'2026-12-15',v]),'| sql',await k.js(API,[t,"1' OR 1=1",v]))
        print('eski hafta GET',await k.js(API,[None,'2020-01-06',None,'GET']),'satır:',db("select count(*) from h11s"))
        o=subprocess.run(['curl','-s','-X','POST','-H','authorization: Bearer '+t,'-H','origin: https://kotu.example','-H','content-type: application/json','-d',json.dumps(v),'http://127.0.0.1:8820/api/h11/'+H],capture_output=True,text=True).stdout;print('başka site',o)
        for i,x in enumerate(T):
            S=A[:];random.Random(i//2).shuffle(S);w={'KL':S[:1],'DF':S[1:5],'OS':S[5:8],'FV':S[8:11]};r=await k.js(API,[x,H,w]);assert r[0]==200,r
        r=await k.js(API,[T[0],H,None,'GET']);print('kendi seçimi görünüyor',bool(r[1]['benim']),'| toplam',db("select count(*) from h11 where h=?",H))
        k.err.clear()
asyncio.run(m())
