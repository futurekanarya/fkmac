import json,urllib.request,urllib.error,base64,time,sys
B='http://127.0.0.1:'+(sys.argv[1] if len(sys.argv)>1 else '8810')
def r(m,u,b=None,h=None,raw=None):
    d=raw if raw is not None else (json.dumps(b).encode() if b is not None else None)
    q=urllib.request.Request(B+u,data=d,method=m,headers={**({'content-type':'application/json'} if b is not None else {}),**(h or {})})
    try:
        x=urllib.request.urlopen(q,timeout=20);return x.status,x.read().decode('utf8','replace')[:160],dict(x.headers)
    except urllib.error.HTTPError as e:return e.code,e.read().decode('utf8','replace')[:160],dict(e.headers)
def p(ad,x):print(f'{ad:62}',x[0],x[1][:110].replace('\n',' '))
F={'authorization':'Bearer '+'a'*64};O={'origin':'https://kotu.example'}
print('--- PANEL')
for u,m,b in [('/api/panel/ben','GET',None),('/api/panel/durum','GET',None),('/api/panel/canli','POST',{'id':'356198','veri':{'s':[9,0]}}),('/api/panel/istek','POST',{'tur':'geri','id':'356201'}),('/api/panel/liste','GET',None)]:
    p('anahtarsız '+u,r(m,u,b));p('  sahte anahtar',r(m,u,b,F))
p("SQL enjeksiyonu anahtarda",r('GET','/api/panel/ben',None,{'authorization':"Bearer ' OR 1=1 --"}))
def jwt(h,b):
    e=lambda o:base64.urlsafe_b64encode(json.dumps(o).encode()).decode().rstrip('=');return e(h)+'.'+e(b)+'.'+base64.urlsafe_b64encode(b'x'*256).decode().rstrip('=')
yk={'aud':'1097890867763-78n1u5369ebec9u1b543g4pq75jptet4.apps.googleusercontent.com','iss':'accounts.google.com','exp':int(time.time())+999,'sub':'123'}
p('sahte Google girişi (alg none) panel',r('POST','/api/panel/giris',{'credential':jwt({'alg':'none'},yk)}))
p('sahte Google girişi (RS256 bozuk imza) panel',r('POST','/api/panel/giris',{'credential':jwt({'alg':'RS256','kid':'x'},yk)}))
p('panel test anahtarı denemesi',r('POST','/api/panel/giris',{'test':'turtest','sub':'1'}))
p('başka siteden istek (origin) panel',r('POST','/api/panel/canli',{'id':'356198','veri':None},O))
print('--- HESAP')
p('sahte Google girişi hesap',r('POST','/api/hesap/giris',{'credential':jwt({'alg':'HS256'},yk)}));p('yanlış test anahtarı',r('POST','/api/hesap/giris',{'test':'x','sub':'1'}))
a=json.loads(urllib.request.urlopen(urllib.request.Request(B+'/api/hesap/giris',data=json.dumps({'test':'turtest','sub':'gA'}).encode(),headers={'content-type':'application/json'})).read());b=json.loads(urllib.request.urlopen(urllib.request.Request(B+'/api/hesap/giris',data=json.dumps({'test':'turtest','sub':'gB'}).encode(),headers={'content-type':'application/json'})).read())
A={'authorization':'Bearer '+a['token']};BB={'authorization':'Bearer '+b['token']}
p('A: ad ver',r('PUT','/api/hesap/profil',{'ad':'guv_a','id':b.get('id',2),'uid':2},A));p('B aynı adı almaya çalışır',r('PUT','/api/hesap/profil',{'ad':'GUV_A'},BB));p('B kendi bilgisini okur (A görünüyor mu)',r('GET','/api/hesap/ben',None,BB))
p('takip: 10.000 öğe + HTML',r('PUT','/api/hesap/takip',{'p':['<img src=x onerror=alert(1)>']*3+['x'*500]+[str(i) for i in range(10000)],'t':['U99','U17'],'l':{'a':1}},A))
p('foto: html dosyası',r('PUT','/api/hesap/foto',None,{**A,'content-type':'image/webp'},raw=b'<html><script>alert(1)</script>'));p('foto: 200 KB',r('PUT','/api/hesap/foto',None,{**A,'content-type':'image/jpeg'},raw=b'\xff\xd8\xff'+b'0'*200000));p('foto: sahte jpeg başlığı + html',r('PUT','/api/hesap/foto',None,{**A,'content-type':'image/jpeg'},raw=b'\xff\xd8\xff<script>alert(1)</script>'))
p('çıkıştan sonra eski anahtar',(r('POST','/api/hesap/cikis',None,A),r('GET','/api/hesap/ben',None,A))[1]);r('DELETE','/api/hesap',None,BB)
print('--- FOTO ÖNERİ')
px='data:image/jpeg;base64,'+base64.b64encode(b'\xff\xd8\xff'+b'0'*1000).decode()
p('liste anahtarsız',r('GET','/api/foto-oneri'));p('liste yanlış anahtar',r('GET','/api/foto-oneri?anahtar=x'));p('izin yok',r('POST','/api/foto-oneri',{'oyuncu':'Toprak Kök','foto':px}));p('svg',r('POST','/api/foto-oneri',{'oyuncu':'Toprak Kök','foto':'data:image/svg+xml;base64,PHN2Zz4=','izin':True}));p('başka site',r('POST','/api/foto-oneri',{'oyuncu':'Toprak Kök','foto':px,'izin':True},O))
k=[r('POST','/api/foto-oneri',{'oyuncu':'Toprak Kök','foto':px,'izin':True})[0] for _ in range(7)];print('aynı oyuncu 7 kez:',k)
k=[r('POST','/api/foto-oneri',{'oyuncu':'uydurma isim %d'%i,'foto':'data:image/jpeg;base64,'+base64.b64encode(b'\xff\xd8\xff'+b'0'*590000).decode(),'izin':True})[0] for i in range(12)];print('UYDURMA isimlerle 12 × 576 KB:',k)
print('--- BİLDİRİM ABONELİĞİ')
G={'origin':B};sub=lambda h,i:{'sub':{'endpoint':f'https://{h}/fcm/send/{i}','keys':{'p256dh':'x'*80,'auth':'y'*20}},'p':{'t':['U17'],'k':['gol'],'s':None}}
p('kaynaksız istek',r('POST','/api/abone',sub('fcm.googleapis.com',1)));p('iç adrese yönlendirme denemesi (SSRF)',r('POST','/api/abone',sub('169.254.169.254',1),G));p('benzer alan adı',r('POST','/api/abone',sub('fcm.googleapis.com.kotu.example',1),G))
k=[r('POST','/api/abone',sub('fcm.googleapis.com','sahte%d'%i),G)[0] for i in range(15)];print('sahte 15 abonelik (tarayıcısız):',k);p('abone listesi anahtarsız',r('GET','/api/abone/liste'));p('silme anahtarsız',r('POST','/api/abone/sil',{'ids':['x']}))
for i in range(15):r('DELETE','/api/abone',{'endpoint':'https://fcm.googleapis.com/fcm/send/sahte%d'%i},G)
print('--- SAYFA BAŞLIKLARI')
for u in ['/','/u17/','/mac/356201/','/oyuncu/toprak-kok/','/api/canli','/takvim/u17.ics','/panel/','/sss/','/yok','/photos/toprak-kok.webp','/data.js']:
    x=r('GET',u);h={k.lower():v for k,v in x[2].items()};print(f'{u:26}',x[0],'CSP' if 'content-security-policy' in h else 'CSP YOK','nosniff' if h.get('x-content-type-options') else 'nosniff YOK','| cache',h.get('cache-control'),'| robots',h.get('x-robots-tag'))
